// node capture.mjs <file.html> <outDir>  — screenshots every [data-cap] element at 2x
import fs from 'node:fs'; import { spawn } from 'node:child_process'; import path from 'node:path';
const [,, file, outDir] = process.argv;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new','--disable-gpu','--hide-scrollbars','--remote-debugging-port=9333',`--user-data-dir=${path.resolve('_tools/.chrome-profile')}`,'about:blank'], {stdio:'ignore'});
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target; for (let i=0;i<40;i++){ try{ const r=await fetch('http://127.0.0.1:9333/json/list'); const l=await r.json(); target=l.find(t=>t.type==='page'); if(target) break;}catch{} await sleep(250); }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
let id=0; const pend=new Map(); ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id&&pend.has(m.id)){pend.get(m.id)(m.result||m); pend.delete(m.id);} };
const send=(method,params={})=>new Promise(r=>{const i=++id; pend.set(i,r); ws.send(JSON.stringify({id:i,method,params}));});
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:2,mobile:false});
await send('Page.navigate',{url:'file://'+path.resolve(file)+'?static'}); await sleep(5000);
const ev = await send('Runtime.evaluate',{expression:`(()=>{document.querySelectorAll('.capgrid').forEach(e=>e.style.display='grid');if(location.search.includes('static')){document.querySelectorAll('html,body,section,header,.sec').forEach(e=>{if(!e.matches('.wall-wrap'))e.style.background='transparent'})};document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));return JSON.stringify([...document.querySelectorAll('[data-cap]')].map(e=>{const r=e.getBoundingClientRect();return {n:e.dataset.cap,x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height}}))})()`,returnByValue:true});
await sleep(1500);
const items = JSON.parse(ev.result.value);
fs.mkdirSync(outDir,{recursive:true});
for (const it of items){ const s=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:it.x,y:it.y,width:it.w,height:it.h,scale:1}}); fs.writeFileSync(path.join(outDir,it.n+'.png'),Buffer.from(s.data,'base64')); console.log(it.n,Math.round(it.w),'x',Math.round(it.h)); }
ws.close(); chrome.kill();
