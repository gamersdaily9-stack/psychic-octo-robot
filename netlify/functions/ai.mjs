
export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const API_KEY = process.env.GEMINI_API_KEY;

    if (!API_KEY) {
      throw new Error("GEMINI_API_KEY is missing in Netlify settings.");
    }

    const { mode, prompt, history = [], document = "" } =
      JSON.parse(event.body || "{}");

    if (!prompt || !prompt.trim()) {
      throw new Error("Please enter a prompt.");
    }

    const isImage = mode === "image";
    const model = isImage
      ? "gemini-3.1-flash-image"
      : "gemini-2.5-flash";

    let userPrompt = prompt;

    if (mode === "writer") {
      userPrompt = "Act as a professional AI writer. Help with this request:\n" + prompt;
    } else if (mode === "code") {
      userPrompt = "Act as an expert coding assistant. Explain clearly and provide correct code:\n" + prompt;
    } else if (mode === "pdf") {
      userPrompt = "Answer using this PDF text:\n" +
        document.slice(0, 80000) +
        "\n\nQuestion: " + prompt;
    }

    const contents = isImage
      ? [{ role: "user", parts: [{ text: "Generate an image: " + prompt }] }]
      : [
          ...history.slice(-12).map(item => ({
            role: item.role === "model" ? "model" : "user",
            parts: [{ text: item.text || "" }]
          })),
          { role: "user", parts: [{ text: userPrompt }] }
        ];

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          ...(isImage ? {
            generationConfig: {
              responseModalities: ["TEXT", "IMAGE"]
            }
          } : {})
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error?.message || "Gemini API request failed."
      );
    }

    const parts = data.candidates?.[0]?.content?.parts || [];

    const text = parts
      .filter(part => part.text)
      .map(part => part.text)
      .join("\n");

    const image = parts.find(part => part.inlineData)?.inlineData?.data;

    if (isImage) {
      if (!image) throw new Error("No image was returned. Try another prompt.");
      return {
        statusCode: 200,
        body: JSON.stringify({ text: text || "Image generated!", image })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ text: text || "No response received." })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
