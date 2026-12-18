import * as pdfjs from './pdfjs/pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc=new URL('./pdfjs/pdf.worker.min.mjs',import.meta.url).href;
const el=id=>document.getElementById(id), pages=el('pages'), status=el('status'), input=el('pageInput');
const filename=new URLSearchParams(location.search).get('file')||'';
const allowed=/^category-[1-6][a-z0-9-]*\/[a-zA-Z0-9_. -]+\.pdf$/i;
const file=allowed.test(filename)?new URL(filename,location.href):null;
const category=filename.match(/^category-([1-6])/i)?.[1];
if(category) el('back').href='category-'+category+'.html';
document.title=filename.split('/').pop()?.replace(/\.pdf$/i,'').replaceAll('_',' ')||'Document viewer';
for(const event of ['contextmenu','copy','cut','selectstart','dragstart']) document.addEventListener(event,e=>{if(e.target!==input)e.preventDefault();},true);
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['c','a','x'].includes(e.key.toLowerCase())&&e.target!==input)e.preventDefault();},true);
let pdf, items=[], zoom=1, current=1, observer, scrollFrame=0;
const baseWidth=()=>Math.max(280,document.documentElement.clientWidth-29);
function scale(item){return baseWidth()/item.viewport.width*zoom;}
function setSize(item){const v=item.page.getViewport({scale:scale(item)});item.node.style.width=v.width+'px';item.node.style.height=v.height+'px';}
function go(n){if(!items.length)return;n=Math.max(1,Math.min(items.length,Math.trunc(+n)||1));current=n;input.value=n;items[n-1].node.scrollIntoView({block:'start',behavior:'instant'});updateControls();history.replaceState(null,'','#page='+n);}
function updateControls(){el('prev').disabled=current<=1;el('next').disabled=current>=items.length;}
function updateCurrent(){let best=0,dist=Infinity;for(let i=0;i<items.length;i++){const r=items[i].node.getBoundingClientRect();if(r.bottom<65)continue;const delta=Math.abs(r.top-65);if(delta<dist){dist=delta;best=i;}}current=best+1;if(document.activeElement!==input)input.value=current;updateControls();}
window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;updateCurrent();});},{passive:true});
function linkUrl(uri){try{const u=new URL(uri,location.href);if(!['http:','https:','mailto:'].includes(u.protocol))return null;if(u.hostname==='jsidaho.github.io'||u.origin===location.origin){const relative=u.pathname.split('/').filter(Boolean).join('/');if(allowed.test(relative))return 'pdf-viewer.html?file='+encodeURIComponent(relative)+u.hash;if(/^(category-[1-6]\.html|under-preparation\.html|index\.html)$/.test(relative)||/^category-[1-6][a-z0-9-]*\/[a-z0-9-]+\.html$/i.test(relative))return relative+u.search+u.hash;}return u.href;}catch{return null;}}
async function render(item){if(item.busy||item.drawn)return;item.busy=true;let revision=item.revision;try{
  const viewport=item.page.getViewport({scale:scale(item)}), ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(14000000/(viewport.width*viewport.height)));
  const canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width*ratio);canvas.height=Math.ceil(viewport.height*ratio);
  await item.page.render({canvas,canvasContext:canvas.getContext('2d'),viewport,transform:ratio===1?null:[ratio,0,0,ratio,0,0]}).promise;
  const annotations=await item.page.getAnnotations({intent:'display'});
  if(item.revision!==revision||!item.visible)return;
  item.node.replaceChildren(canvas);
  for(const annotation of annotations){if(annotation.subtype!=='Link'||!annotation.rect)continue;
    const link=document.createElement('a'), r=viewport.convertToViewportRectangle(annotation.rect);
    Object.assign(link.style,{left:Math.min(r[0],r[2])+'px',top:Math.min(r[1],r[3])+'px',width:Math.abs(r[0]-r[2])+'px',height:Math.abs(r[1]-r[3])+'px'});
    link.className='link';link.setAttribute('aria-label',annotation.url?'Open reference link':'Go to linked page');
    if(annotation.dest){link.href='#';link.addEventListener('click',async e=>{e.preventDefault();let d=typeof annotation.dest==='string'?await pdf.getDestination(annotation.dest):annotation.dest;if(!d)return;let idx=typeof d[0]==='number'?d[0]:await pdf.getPageIndex(d[0]);go(idx+1);});}
    else if(annotation.url){const href=linkUrl(annotation.url);if(!href)continue;link.href=href;}
    else continue; item.node.appendChild(link);
  }item.drawn=true;
}catch(err){console.error(err);item.node.textContent='Page could not be rendered.';}finally{item.busy=false;if(item.visible&&!item.drawn&&item.revision!==revision)render(item);}}
function resize(next){zoom=Math.max(.5,Math.min(3,next));const n=current;for(const item of items){item.revision++;item.drawn=false;item.node.replaceChildren();setSize(item);if(item.visible)render(item);}go(n);}
el('prev').onclick=()=>go(current-1);el('next').onclick=()=>go(current+1);
input.addEventListener('change',()=>go(input.value));input.addEventListener('keydown',e=>{if(e.key==='Enter'){go(input.value);input.blur();}});
el('minus').onclick=()=>resize(zoom/1.2);el('plus').onclick=()=>resize(zoom*1.2);el('fit').onclick=()=>resize(1);
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>resize(zoom),180);});
try{
 if(!file)throw Error('Invalid document address.');
 pdf=await pdfjs.getDocument({url:file.href,isEvalSupported:false,standardFontDataUrl:new URL('./pdfjs/standard_fonts/',import.meta.url).href,wasmUrl:new URL('./pdfjs/wasm/',import.meta.url).href}).promise;
 el('count').textContent='/ '+pdf.numPages; input.max=pdf.numPages;
 for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i),node=document.createElement('section');node.className='page';node.setAttribute('aria-label','Page '+i);const item={page,node,viewport:page.getViewport({scale:1}),revision:0,visible:false,drawn:false,busy:false};items.push(item);setSize(item);pages.append(node);}
 observer=new IntersectionObserver(entries=>{for(const entry of entries){const item=items[+entry.target.dataset.index];item.visible=entry.isIntersecting;if(item.visible)render(item);else{item.revision++;item.drawn=false;item.node.replaceChildren();}}},{rootMargin:'700px 0px'});
 items.forEach((item,i)=>{item.node.dataset.index=i;observer.observe(item.node);});
 status.textContent='';go(Number(location.hash.match(/page=(\d+)/)?.[1])||1);
}catch(err){status.textContent='Unable to open this document. Please return to the category and try again.';console.error(err);}
