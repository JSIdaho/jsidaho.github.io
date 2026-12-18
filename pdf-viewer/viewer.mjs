import * as pdfjs from './vendor/pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.min.mjs', import.meta.url).href;
const folders = Object.freeze({
 'category-1-business-law':'category-1.html',
 'category-2-itil':'category-2.html',
 'category-3-governance':'category-3.html',
 'category-4-cybersecurity-audit':'category-4.html',
 'category-5-culture':'category-5.html',
 'category-6-economics':'category-6.html',
 'category-6-education':'category-6-education/index.html',
 'category-6':'category-6.html'
});
const $ = id => document.getElementById(id);
const controls=['previous','number','next','zoom-in','zoom-out','fit'];
const base=new URL('../',location.href);
const requested = new URLSearchParams(location.search).get('file') || '';
const pilotFile = 'category-1-business-law/BL_04_Personal_Information_Protection_APPI_2022_JS.pdf';
const valid = value => {
 const parts = value.split('/');
 return parts.length===2 && Object.hasOwn(folders,parts[0]) && /^[A-Za-z0-9_. -]+\.pdf$/i.test(parts[1]) && !parts[1].startsWith('.');
};
const viewerURL = (file, hash='#page=1') => {
 const url=new URL('pdf-viewer/index.html',base);
 url.searchParams.set('file',file);url.hash=hash;return url.href;
};
const relativeToBase = url => {
 if(url.origin===base.origin && url.pathname.startsWith(base.pathname))return decodeURIComponent(url.pathname.slice(base.pathname.length));
 if(url.origin==='https://jsidaho.github.io' && url.pathname.startsWith('/'))return decodeURIComponent(url.pathname.slice(1));
 return null;
};
function safeLink(raw){
 try{
   const url=new URL(raw,base);
   if(!['https:','http:','mailto:'].includes(url.protocol))return null;
   const relative=relativeToBase(url);
   if(relative!==null){
     if(relative===pilotFile)return viewerURL(relative,url.hash||'#page=1');
     if(/\.html$/i.test(relative) && !relative.includes('..'))return new URL(relative+url.search+url.hash,base).href;
   }
   return url.href;
 }catch{return null;}
}
for(const event of ['contextmenu','copy','cut','selectstart','dragstart'])document.addEventListener(event,e=>e.preventDefault(),true);
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&['p','s','c','x','a'].includes(e.key.toLowerCase())){e.preventDefault();e.stopPropagation();}
},true);
let pdf=null, current=1, scale=1, fitWidth=true, generation=0, task=null;
const pageFromHash=()=>Number(new URLSearchParams(location.hash.slice(1)).get('page'))||1;
const clamp=page=>Math.min(pdf.numPages,Math.max(1,Math.trunc(Number(page)||1)));
function updateControls(){
 $('number').value=current;$('number').max=pdf.numPages;$('total').textContent='/ '+pdf.numPages;
 $('previous').disabled=current<=1;$('next').disabled=current>=pdf.numPages;
 for(const id of ['number','zoom-in','zoom-out','fit'])$(id).disabled=false;
}
async function followDestination(dest){
 try{const target=typeof dest==='string'?await pdf.getDestination(dest):dest;if(!Array.isArray(target))return;
 const i=typeof target[0]==='number'?target[0]:await pdf.getPageIndex(target[0]);go(i+1);}catch{}
}
function go(page){if(!pdf)return;current=clamp(page);if(location.hash!=='#page='+current)history.replaceState(null,'','#page='+current);guardedRender();}
async function render(){
 const token=++generation;
 if(task){task.cancel();try{await task.promise;}catch{}task=null;}
 updateControls();$('status').textContent='Loading page '+current+'…';
 const page=await pdf.getPage(current);if(token!==generation)return;
 const original=page.getViewport({scale:1});
 if(fitWidth)scale=Math.min(2,Math.max(.15,($('reading').clientWidth-28)/original.width));
 const vp=page.getViewport({scale});
 const ratio=Math.min(2,devicePixelRatio||1,Math.sqrt(16000000/(vp.width*vp.height)));
 const canvas=$('canvas'); canvas.width=Math.ceil(vp.width*ratio);canvas.height=Math.ceil(vp.height*ratio);
 canvas.style.width=vp.width+'px';canvas.style.height=vp.height+'px';
 canvas.setAttribute('aria-label','Page '+current+' of '+pdf.numPages);
 $('page').hidden=false;
 $('links').replaceChildren();
 task=page.render({canvasContext:canvas.getContext('2d',{alpha:false}),viewport:vp,transform:ratio===1?null:[ratio,0,0,ratio,0,0]});
 try{await task.promise;}catch(e){if(e.name==='RenderingCancelledException')return;throw e;}
 if(token!==generation)return;task=null;
 const annotations=await page.getAnnotations({intent:'display'});if(token!==generation)return;
 for(const annotation of annotations){
   if(annotation.subtype!=='Link'||!Array.isArray(annotation.rect))continue;
   const link=annotation.url?safeLink(annotation.url):null;
   if(!link&&!annotation.dest)continue;
   const el=document.createElement(link?'a':'button');
   if(link){el.href=link;const u=new URL(link);if(u.origin!==location.origin){el.target='_blank';el.rel='noopener noreferrer';}}
   else{el.type='button';el.addEventListener('click',()=>followDestination(annotation.dest));}
   el.setAttribute('aria-label',annotation.title||annotation.contents||'Document link');
   const [x1,y1,x2,y2]=vp.convertToViewportRectangle(annotation.rect);
   Object.assign(el.style,{left:Math.min(x1,x2)+'px',top:Math.min(y1,y2)+'px',width:Math.abs(x2-x1)+'px',height:Math.abs(y2-y1)+'px'});
   $('links').append(el);
 }
 $('status').textContent='View only · '+Math.round(scale*100)+'%';
}
function reportError(error){console.error(error);$('status').textContent='Unable to display this document. Please return to the category page.';for(const id of controls)$(id).disabled=true;}
function guardedRender(){render().catch(reportError);}
function zoom(factor){fitWidth=false;scale=Math.max(.15,Math.min(4,scale*factor));guardedRender();}
$('previous').addEventListener('click',()=>go(current-1));
$('next').addEventListener('click',()=>go(current+1));
$('number').addEventListener('change',()=>go($('number').value));
$('number').addEventListener('keydown',e=>{if(e.key==='Enter')go($('number').value);});
$('zoom-in').addEventListener('click',()=>zoom(1.25));
$('zoom-out').addEventListener('click',()=>zoom(.8));
$('fit').addEventListener('click',()=>{fitWidth=true;guardedRender();});
window.addEventListener('hashchange',()=>go(pageFromHash()));
let resizeTimer;window.addEventListener('resize',()=>{if(!pdf||!fitWidth)return;clearTimeout(resizeTimer);resizeTimer=setTimeout(guardedRender,200);});
(async()=>{
 if(requested!==pilotFile||!valid(requested))throw new Error('Invalid document');
 const [folder,name]=requested.split('/');
 $('back').href=new URL(folders[folder],base).href;
 $('title').textContent=name.replace(/\.pdf$/i,'').replaceAll('_',' ');
 document.title=$('title').textContent+' | J.S.';
 const documentURL=new URL(folder+'/'+encodeURIComponent(name),base);
 documentURL.searchParams.set('v','20261218-readonly');
 const source=documentURL.href;
 const fontURL=new URL('./vendor/standard_fonts/',import.meta.url).href;
 pdf=await pdfjs.getDocument({url:source,docBaseUrl:source,isEvalSupported:false,standardFontDataUrl:fontURL,useWasm:false}).promise;
 current=clamp(pageFromHash());await render();
})().catch(reportError);
