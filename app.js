const $=s=>document.querySelector(s);let tool='chat',history=[];
const configs={
 chat:['AI CHAT','Ask ZENO','A helpful assistant for your questions.','Message ZENO...'],
 writer:['AI WRITER','Create with words','Draft, rewrite, polish or brainstorm.','What would you like to write?'],
 image:['IMAGE STUDIO','Imagine it. Create it.','Describe an image you want to generate.','Describe your image...'],
 voice:['VOICE ASSISTANT','Talk to ZENO','Use your device microphone or listen to replies.','Tap the microphone or type a message...'],
 code:['CODING ASSISTANT','Build and debug','Explain code, find bugs and learn programming.','Describe your coding problem...'],
 pdf:['PDF READER','Ask your document','Upload a PDF, then ask questions about its contents.','Ask something about your PDF...']
};
function choose(t){tool=t;history=[];document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.tool===t));$('#welcome').classList.add('hidden');$('#panel').classList.remove('hidden');let c=configs[t];$('#eyebrow').textContent=c[0];$('#title').textContent=c[1];$('#desc').textContent=c[2];$('#prompt').placeholder=c[3];$('#chatArea').innerHTML='';$('#extra').innerHTML='';$('#composer').style.display='flex';
if(t==='image')$('#extra').innerHTML='<span class="smallnote">Image generation uses the configured image model.</span>';
if(t==='voice')$('#extra').innerHTML='<button class="clear" id="listen">🎙 Start voice input</button><button class="clear" id="speak">🔊 Read latest answer</button>';
if(t==='pdf')$('#extra').innerHTML='<input type="file" id="pdfFile" accept="application/pdf"><span id="pdfStatus" class="smallnote">Choose a PDF file from your phone.</span>';
if(t==='image')$('#prompt').placeholder='Example: a cinematic futuristic city at night...';
if(t==='voice'){$('#listen').onclick=listen;$('#speak').onclick=()=>speak([...document.querySelectorAll('.ai')].pop()?.textContent||'No answer yet.');}
if(t==='pdf')$('#pdfFile').onchange=readPDF;
}
document.querySelectorAll('[data-tool]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.tool)));
function add(text,who){let d=document.createElement('div');d.className='msg '+who;d.textContent=text;$('#chatArea').append(d);$('#chatArea').scrollTop=$('#chatArea').scrollHeight;return d}
async function send(){let text=$('#prompt').value.trim();if(!text)return;$('#prompt').value='';add(text,'user');let wait=add('ZENO is thinking…','ai');$('#send').disabled=true;
try{
 if(tool==='image'){let r=await fetch('/.netlify/functions/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode:'image',prompt:text})});let j=await r.json();if(!r.ok)throw Error(j.error||'Image generation failed');wait.textContent=j.text||'Image generated.';if(j.image){let img=document.createElement('img');img.className='result-image';img.src='data:image/png;base64,'+j.image;wait.append(img)}}
 else {let payload={mode:tool,prompt:text,history:history.slice(-12)};if(tool==='pdf'&&window.pdfText)payload.document=window.pdfText;let r=await fetch('/.netlify/functions/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});let j=await r.json();if(!r.ok)throw Error(j.error||'Request failed');wait.textContent=j.text||'No text response.';history.push({role:'user',text},{role:'model',text:j.text||''});}
}catch(e){wait.textContent='Error: '+e.message+' — check your API key and deployment settings.'}
$('#send').disabled=false}
$('#send').onclick=send;$('#prompt').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}});
$('#clear').onclick=()=>{$('#chatArea').innerHTML='';history=[]};
function listen(){let SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){alert('Voice input is not supported in this browser. Try Chrome.');return}let rec=new SR();rec.lang='en-IN';rec.onresult=e=>{$('#prompt').value=e.results[0][0].transcript};rec.start()}
function speak(t){if(!t)return;let u=new SpeechSynthesisUtterance(t);u.lang='en-IN';speechSynthesis.speak(u)}
async function readPDF(e){let f=e.target.files[0];if(!f)return;$('#pdfStatus').textContent='Reading PDF…';try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';let doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;let text='';for(let p=1;p<=Math.min(doc.numPages,30);p++){let page=await doc.getPage(p);let content=await page.getTextContent();text+=content.items.map(x=>x.str).join(' ')+'\\n'}window.pdfText=text;$('#pdfStatus').textContent=`Loaded ${doc.numPages} pages. Ask a question below.`}catch(err){$('#pdfStatus').textContent='Could not read this PDF. It may be scanned or password-protected.'}}
