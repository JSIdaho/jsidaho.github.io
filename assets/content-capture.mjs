import * as pdfjs from '/pdf-viewer/vendor/pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc='/pdf-viewer/vendor/pdf.worker.min.mjs';
const queue=[], active=new Set(), cache=new Map();
const MAX=2;
const io=new IntersectionObserver(entries=>{
 for(const e of entries) if(e.isIntersecting){io.unobserve(e.target);queue.push(e.target)}
 pump();
},{rootMargin:'100px'});
function scan(){for(const el of document.querySelectorAll('[data-content-pdf]:not([data-capture-seen])')){el.dataset.captureSeen='true';io.observe(el)}}
function pump(){while(active.size<MAX&&queue.length){let el=queue.shift();if(!el.isConnected)continue;active.add(el);render(el).finally(()=>{active.delete(el);pump()})}}
async function render(el){
 const url=new URL(el.dataset.contentPdf,location.href);
 if(url.origin!==location.origin)return;
 const key=url.href+'|'+(el.dataset.contentRevision||'');
 try {
  if(cache.has(key)){show(el,cache.get(key));return}
  let task=pdfjs.getDocument({url:url.href,disableAutoFetch:true,disableStream:true,rangeChunkSize:262144,isEvalSupported:false,useWasm:false,standardFontDataUrl:'/pdf-viewer/vendor/standard_fonts/',cMapUrl:'/pdf-viewer/vendor/cmaps/',cMapPacked:true});
  const timeout=setTimeout(()=>{task.destroy().catch(()=>{})},25000);
  try {
   const pdf=await task.promise;
   const page=await pdf.getPage(pdf.numPages>1?2:1);
   const full=page.getViewport({scale:1});
   const scale=384/full.width;
   const viewport=page.getViewport({scale});
   const canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
   await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
   const crop=document.createElement('canvas');crop.width=320;crop.height=180;
   const ctx=crop.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,320,180);
   let w=canvas.width,h=Math.min(canvas.height,w*9/16),y=Math.min(Math.round(canvas.height*.075),Math.max(0,canvas.height-h));
   ctx.drawImage(canvas,0,y,w,h,0,0,320,180);
   const data=crop.toDataURL('image/jpeg',.9);cache.set(key,data);show(el,data);
  }finally{clearTimeout(timeout);await task.destroy().catch(()=>{})}
 }catch(e){el.classList.add('capture-unavailable');console.warn('Thumbnail preview unavailable',url.pathname,e)}
}
function show(el,src){if(!el.isConnected)return;const image=document.createElement('img');image.src=src;image.alt='';image.width=320;image.height=180;image.decoding='async';image.draggable=false;el.replaceChildren(image);el.classList.add('content-captured')}
// Live miniature of real HTML material. Disable navigation, script analytics and any external origins; show only the selected content.
async function htmlPreview(el){
 const url=new URL(el.dataset.contentHtml,location.href);if(url.origin!==location.origin)return;
 try{
  const response=await fetch(url,{credentials:'same-origin'});if(!response.ok)throw new Error('Preview unavailable');
  const doc=new DOMParser().parseFromString(await response.text(),'text/html');
  for(const node of doc.querySelectorAll('script[src]')){const u=new URL(node.getAttribute('src'),url);if(u.origin!==location.origin||/analytics|portfolio-nav|copy-protection/.test(u.pathname))node.remove();else node.src=u.href;}
  for(const node of doc.querySelectorAll('link[href]')){const u=new URL(node.getAttribute('href'),url);if(u.origin!==location.origin||node.rel!=='stylesheet')node.remove();else node.href=u.href;}
  const base=doc.createElement('base');base.href=url.href;doc.head.prepend(base);
  const style=doc.createElement('style');
  const selector=el.dataset.captureSelector;style.textContent='html,body{overflow:hidden!important;margin:0!important}body{pointer-events:none!important}';
  doc.head.append(style);
  const script=doc.createElement('script');script.textContent=`window.addEventListener('load',()=>{const node=document.querySelector(${JSON.stringify(selector)});if(!node)return;const r=node.getBoundingClientRect();document.body.style.transformOrigin='0 0';document.body.style.transform='translate('+(-r.left)+'px,'+(-r.top)+'px)';});`;
  doc.body.append(script);
  const iframe=document.createElement('iframe');iframe.title='Material preview';iframe.tabIndex=-1;iframe.setAttribute('sandbox','allow-scripts');iframe.setAttribute('aria-hidden','true');iframe.referrerPolicy='no-referrer';iframe.style.cssText='border:0;pointer-events:none;position:absolute;left:0;top:0;width:960px;height:700px;transform:scale(.13333333);transform-origin:top left;background:white;';
  iframe.srcdoc='<!doctype html>'+doc.documentElement.outerHTML;el.replaceChildren(iframe);el.classList.add('content-captured');
 }catch(e){console.warn('HTML preview unavailable',e)}
}
function scanHtml(){for(const el of document.querySelectorAll('[data-content-html]:not([data-capture-seen])')){el.dataset.captureSeen='true';htmlPreview(el)}}
new MutationObserver(()=>{scan();scanHtml()}).observe(document.body,{subtree:true,childList:true});scan();scanHtml();
