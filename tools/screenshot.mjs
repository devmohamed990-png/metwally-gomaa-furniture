// Full-page screenshot helper: node tools/screenshot.mjs <page> <lang> <theme> <width> <out>
import puppeteer from 'puppeteer-core';
const [,, path='index.html', lang='en', theme='light', width='1366', out='tools/screens/shot.png'] = process.argv;
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const p=await b.newPage(); const w=+width;
await p.setViewport({width:w,height:w<500?844:900,isMobile:w<500,hasTouch:w<500});
await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme}]);
await p.evaluateOnNewDocument((l)=>{Object.defineProperty(navigator,'languages',{get:()=>[l]});sessionStorage.setItem('introSeen','1');},lang);
const errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///D:/Frontend/'+path,{waitUntil:'networkidle0'});
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){window.scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,110));}window.scrollTo({top:0,behavior:'instant'});await new Promise(r=>setTimeout(r,1800));});
await p.screenshot({path:out,fullPage:true}); console.log(errs); await b.close();
