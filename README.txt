ZENO AI — ANDROID SETUP GUIDE

WHAT'S INCLUDED
- Mobile-friendly ZENO website
- AI chat, writing and coding assistant
- PDF text extraction (up to 30 pages, text-based PDFs)
- Browser voice input/output (Chrome support required)
- Image generation endpoint (requires compatible Gemini API model access)

IMPORTANT SECURITY
Your Gemini API key belongs ONLY in Netlify environment variables. Never paste it into index.html, app.js, GitHub files, or a public message.

STEP 1 — CREATE AN AI KEY
1. Open https://aistudio.google.com/
2. Sign in with Google.
3. Open Get API key / API keys and create a key.
4. Copy it privately. Do not share it.

STEP 2 — PUT THESE FILES ON GITHUB USING ANDROID
1. Open https://github.com/ in Chrome and sign in/create an account.
2. Create a new repository named zeno-ai. Public is easiest for this starter (the secret key is NOT in these files).
3. Open the repository, choose Add file > Upload files.
4. Upload index.html, style.css, app.js, netlify.toml, README.txt and the netlify folder (including functions/ai.mjs).
5. Commit the files.

If GitHub mobile upload makes folder upload difficult, create the folders netlify and functions in GitHub's Add file > Create new file flow, then create netlify/functions/ai.mjs and paste its contents from this package.

STEP 3 — DEPLOY ON NETLIFY
1. Open https://app.netlify.com/ and sign in.
2. Choose Add new project / Import an existing project.
3. Connect GitHub and select zeno-ai.
4. Deploy. Publish directory is . and functions directory is netlify/functions (netlify.toml sets these automatically).

STEP 4 — ADD YOUR SECRET KEY
1. In Netlify, open your ZENO site.
2. Go to Project configuration > Environment variables.
3. Add variable:
   Key: GEMINI_API_KEY
   Value: paste your Google AI Studio API key
4. Save, then trigger a new deploy.

STEP 5 — TEST
Open your Netlify site URL:
- Ask a question in AI Chat.
- Try AI Writer and Coding Assistant.
- Upload a text-based PDF and ask a question.
- Try voice input in Chrome and speech playback.
- Try Image Studio. Image generation depends on current model availability, API access and account limits. If it returns an error, check the current image model in Google AI Studio docs.

COST & LIMITS
Netlify and Google AI Studio may have free tiers/quotas, but terms and limits can change. Requests can incur charges depending on model, region, billing and usage. Set usage limits/budget alerts where available. Add abuse protection/rate limiting before sharing publicly.

KNOWN LIMITATIONS
- PDF reader extracts selectable text, not scanned page images. Scanned PDFs need OCR.
- Browser voice uses device speech recognition/synthesis; browser/language support varies.
- This starter has no login, saved chat history, database, or per-user quotas.
- The image API model identifier may not be enabled for every account/region; verify current image generation API documentation.
- Do not use this as a medical, legal or financial authority.
