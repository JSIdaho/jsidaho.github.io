/* Public cumulative visitor counts on content pages and cards. No home category counts, form values, credentials, query strings or referrers. */
(() => {
'use strict';
if(window.__jsPortfolioAnalytics)return;window.__jsPortfolioAnalytics=true;
const endpoint='https://jsidaho.goatcounter.com',allowed=new Set(["category-1-business-law/BL_04_Personal_Information_Protection_APPI_2022_JS.pdf","category-2-itil/ITIL_02_ITIL4_Business_Hotel_JS.pdf","category-2-itil/ITIL_04_ITIL_v3_Process_Mapping.pdf","category-2-itil/ITIL_14_ITIL_2011_47_Case_Studies.pdf","category-3-governance/GOV_01_BCP_and_Risk_Management.pdf","category-3-governance/GOV_05_Six_Sigma_DMADV.pdf","category-3-governance/GOV_13_PRINCE2_Project_Methodology.pdf","category-3-governance/GOV_AI_Acceptable_Use_Policy_JS_EN.pdf","category-3-governance/GOV_Business_Continuity_Incident_Response_Procedure_JS_EN.pdf","category-3-governance/GOV_Cybersecurity_Policy_JS_EN.pdf","category-3-governance/GOV_Internal_Audit_Procedure_JS_EN.pdf","category-3-governance/GOV_Risk_Governance_Policy_JS_EN.pdf","category-3-governance/GOV_Third_Party_Management_Procedure_JS_EN.pdf","category-3-governance/GOV_Training_and_Awareness_Policy_JS_EN.pdf","category-4-cybersecurity-audit/CA_02_JIS_Q_27002_2024_vs_2014.pdf","category-4-cybersecurity-audit/CA_03_NIST_SP_800-171_Rev3.pdf","category-4-cybersecurity-audit/CA_05_PCI_DSS_Security_Policy_Study_JS.pdf","category-4-cybersecurity-audit/CA_06_ISO27001_2022_vs_2013.pdf","category-4-cybersecurity-audit/CA_10_FISC_PCI_DSS_Mapping.pdf","category-4-cybersecurity-audit/CA_12_ISMS_Cloud_PIMS_PCI_DSS_Mapping.pdf","category-4-cybersecurity-audit/GOV_01_BCMS_Audit_Report_JS.pdf","category-4-cybersecurity-audit/GOV_11_BCMS_PCI_DSS_Mapping.pdf","category-4-cybersecurity-audit/ITIL_07_SMS_Audit_Notes.pdf","category-4-cybersecurity-audit/ITIL_09_ISO20000_PCI_DSS_Mapping.pdf","category-5-culture/CUL_Henry_James_Cultural_Comparison_JS.pdf","category-6-economics/EC_03_Global_Supply_Chain_Privacy_JS.pdf"]),cache=new Map(),pending=[];
const decode=s=>{try{return decodeURIComponent(s)}catch{return s}};
function pdfPath(url){if(url.origin!==location.origin)return null;if(url.pathname==='/pdf-viewer/index.html'){const f=url.searchParams.get('file');return allowed.has(f)?'/'+f:null}const p=decode(url.pathname).replace(/^\//,'');return allowed.has(p)?'/'+p:null}
function normalize(p){if(p==='/index.html')return '/';return p.endsWith('/')&&p!=='/'?p+'index.html':p}
const current=new URL(location.href),pagePath=pdfPath(current)||normalize(current.pathname);
const ownerPreference='portfolio:exclude-own-visits';
let localExclusion=false,preferenceSaved=true;
function readExclusion(){try{return localExclusion||localStorage.getItem(ownerPreference)==='1'}catch(_){return localExclusion}}
function setExclusion(value){localExclusion=value;try{if(value)localStorage.setItem(ownerPreference,'1');else localStorage.removeItem(ownerPreference);preferenceSaved=true}catch(_){preferenceSaved=false}}
function readOwnerLink(){if(location.hash==='#exclude-my-visits'){setExclusion(true);return true}if(location.hash==='#include-my-visits'){setExclusion(false);return true}return false}
readOwnerLink();
function showOwnerStatus(){
 const footer=document.querySelector('#home-view>footer');if(!footer)return;
 let status=document.getElementById('owner-visit-status');
 if(!readExclusion()){status?.remove();return}
 if(!status){status=document.createElement('span');status.id='owner-visit-status';status.setAttribute('role','status');status.style.cssText='display:inline-block;margin-left:16px;font-size:12px';footer.append(status)}
 status.textContent=preferenceSaved?'Your visits are excluded on this browser.':'Your visits are excluded for this page only; browser storage is unavailable.';
}
window.addEventListener('hashchange',()=>{if(readOwnerLink()){showOwnerStatus();if(!readExclusion()&&!tracker.isConnected)location.reload()}});

const strictPage=/^\/training\/(security-awareness|social-engineering-exercise|secure-coding-challenge|ai-training|awareness-training)\.html$/.test(pagePath)||['/knowledge-base.html','/rag-development-plan.html','/privacy-policy.html'].includes(pagePath);
const pixels=new Set();
function pixel(event){
 if(readExclusion()||navigator.doNotTrack==='1'||navigator.globalPrivacyControl===true||navigator.webdriver)return;
 const u=new URL(endpoint+'/count');u.searchParams.set('p',event.path);if(event.event)u.searchParams.set('e','1');u.searchParams.set('rnd',String(Date.now()));
 const img=new Image();img.referrerPolicy='no-referrer';pixels.add(img);img.onload=img.onerror=()=>pixels.delete(img);img.src=u.href;
}
window.goatcounter={no_events:true,path:()=>pagePath,referrer:''};
const tracker=document.createElement('script');tracker.src='https://gc.zgo.at/count.js';tracker.async=true;tracker.dataset.goatcounter=endpoint+'/count';
tracker.addEventListener('load',()=>{for(const event of pending.splice(0))send(event)});
function send(event){if(readExclusion())return;if(strictPage){pixel(event);return;}if(typeof window.goatcounter.count!=='function'){pending.push(event);return}try{window.goatcounter.count(event)}catch(_){}}
if(!readExclusion()){if(strictPage)pixel({path:pagePath});else document.head.append(tracker);}
function resource(link){
 if(!link||(link.dataset.resourceOpen!=='true'&&link.textContent.trim()!=='Open'))return null;let url;try{url=new URL(link.href,location.href)}catch{return null}if(url.origin!==location.origin)return null;
 const file=pdfPath(url);if(file&&url.pathname==='/pdf-viewer/index.html')return {key:file,link,kind:'pdf'};
 if(/\.pdf$/i.test(url.pathname))return {key:'file-open:'+decode(url.pathname),link,kind:'download'};
 if(url.pathname==='/bia-template.html')return {key:url.pathname,link,kind:'page'};
 if(/\.(pptx?|xlsx)$/i.test(url.pathname))return {key:'file-open:'+decode(url.pathname),link,kind:'download'};
 return null;
}
document.addEventListener('click',event=>{if(event.button!==0)return;const link=event.target.closest?.('a'),item=resource(link);if(!item||!link.closest('#document-list'))return;if(item.kind==='download')send({path:item.key,title:link.closest('.item')?.querySelector('h3')?.textContent||'',event:true,no_session:true,referrer:''})});


/* An existing counter key is reused wherever possible. Missing paths have no recorded visits. */
function countFor(key){
 if(!cache.has(key)){
  const url=endpoint+'/counter/'+encodeURIComponent(key)+'.json';
  cache.set(key,fetch(url,{credentials:'omit',referrerPolicy:'no-referrer'})
   .then(async response=>{
    if(response.status===404)return '0';
    if(!response.ok)throw new Error('Counter unavailable');
    const data=await response.json(),value=String(data.count??'');
    if(!/^\d[\d,.\s]*$/.test(value))throw new Error('Invalid counter');
    return value;
   }).catch(()=>null));
 }
 return cache.get(key);
}
function addCount(container,key,label='Visitors'){
 if(!container||!key)return;
 let count=container.querySelector(':scope > .portfolio-view-count');
 if(count?.dataset.counterKey===key)return;
 if(!count)count=document.createElement('small');
 count.dataset.counterKey=key;
 count.className='portfolio-view-count';
 count.style.cssText='display:inline-block;white-space:nowrap;font-size:12px;font-weight:500;line-height:1.4;opacity:.85;font-variant-numeric:tabular-nums';
 count.textContent=label+': —';
 count.title='Cumulative recorded visits; counts are not unique lifetime individuals.';
 // Keep the visitor count immediately before a paired card speaker control.
 const speaker=container.querySelector(':scope > .card-audio-toggle');
 if(!count.isConnected){if(speaker)container.insertBefore(count,speaker);else container.append(count);}
 countFor(key).then(value=>{if(count.dataset.counterKey!==key)return;count.textContent=label+': '+(value??'—');if(value===null)count.title='Visit count temporarily unavailable.'});
}
function decoratePage(){
 if(pagePath==='/')return; // Homepage categories and homepage remain unchanged.
 const header=document.querySelector('main > header, .site-head, .topbar, .page-header, header')||document.querySelector('main')||document.body;
 if(!header)return;
 addCount(header,pagePath,'Visitors');
}
function decorateResources(){
 const list=document.querySelector('#document-list');
 if(!list)return;
 for(const card of list.querySelectorAll('.item')){
  const item=Array.from(card.querySelectorAll('a[href]')).map(resource).find(Boolean);
  if(item)addCount(card.querySelector('.item-top')||card,item.key);
 }
}
const cards=[
 ['.awareness-video-card:not(.tokyo-vlog-card)','awareness-video-1','Awareness Training'],
 ['.fde-video-card','fde','AI Training & Exams - Responsible AI'],
 ['.study-tour-video-card','study-tour','ISO27001 Lead Implementation Exam Tour'],
 ['.secure-coding-card','secure-coding','Python Application Development - Step by Step'],
 ['.social-engineering-card','social-engineering','Social Engineering Training'],
 ['.pci-quiz-card','pci-dss','PCI DSS 4.0.1 Training'],
 ['.security-awareness-card','security-awareness','Security Awareness'],
 ['.tokyo-vlog-card','tokyo-vlog','Tokyo, JAPAN — Chestnut Cream Cake with Rum']
];
const counted=new Set(),entries=new Map();
let selectedVideo=null;
function track(item){
 if(!item||counted.has(item.key)||readExclusion())return;
 counted.add(item.key);
 send({path:item.key,title:item.title,event:true,referrer:''});
}
function decorateEducation(){
 for(const [selector,id,title] of cards){
  for(const card of document.querySelectorAll('.level-card'+selector)){
   const top=card.querySelector('.level-top');if(!top)continue;
   const key=id==='awareness-video-1'?'/training/awareness-training.html':'education-view:'+id,item={key,title};
   addCount(top,key,'Visitors');
   if(entries.has(card))continue;
   entries.set(card,item);
   const video=card.querySelector('video');
   if(video){
    video.addEventListener('playing',()=>track(item));
    card.addEventListener('click',()=>{selectedVideo=item},true);
   }else if(id!=='fde'&&id!=='awareness-video-1'){
    card.querySelectorAll('a[href]').forEach(a=>{a.addEventListener('click',()=>track(item));a.addEventListener('auxclick',e=>{if(e.button===1)track(item)})});
   }
  }
 }
}
function modalItem(){
 const title=document.querySelector('#awareness-modal-title')?.textContent?.trim().toLowerCase()||'';
 if(title){
  for(const item of entries.values()){
   if(item.title.toLowerCase()===title)return item;
   if(item.key==='/training/awareness-training.html'&&/ransomware/.test(title))return {key:'awareness-video:topic-1',title:'No. 1 — Ransomware'};
   if((item.key.endsWith(':fde')&&/responsible ai|forward deployed/.test(title))||(item.key.endsWith(':study-tour')&&/iso\s*27001|singapore/.test(title))||(item.key.endsWith(':tokyo-vlog')&&/chestnut|tokyo/.test(title)))return item;
  }
 }
 return selectedVideo;
}
const player=document.querySelector('#awareness-modal video');
if(player){
 const modal=player.closest('#awareness-modal');
 const refreshModalCount=()=>{
  if(!modal?.open)return;
  const item=modalItem();
  if(item){const area=modal.querySelector('.video-capstone-purpose')||modal.querySelector('.awareness-modal-head');addCount(area,item.key);const label=area?.querySelector('.portfolio-view-count');if(label)label.style.marginInlineStart='6px';}
 };
 player.addEventListener('playing',()=>{track(modalItem());refreshModalCount()});
 const heading=modal?.querySelector('#awareness-modal-title');
 if(heading)new MutationObserver(refreshModalCount).observe(heading,{childList:true,subtree:true,characterData:true});
 if(modal)new MutationObserver(refreshModalCount).observe(modal,{attributes:true,attributeFilter:['open']});
}
const nativeLink=document.querySelector('#awareness-modal .native-video-link');
// Smartphone fullscreen uses the same playing event; opening the player alone is not a video view.
const seenNotices=new WeakSet();
const noticeObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue;const card=entry.target.closest('article.notice[id]');if(!card)continue;
  track({key:'notice-view:'+card.id,title:'Security awareness notice'});
  noticeObserver.unobserve(entry.target);
 }
},{threshold:0.25}):null;
function decorateNotices(){
 for(const card of document.querySelectorAll('#notices article.notice[id]')){
  if(!/^[a-z0-9-]{1,120}$/.test(card.id))continue;
  const key='notice-view:'+card.id;
  addCount(card.querySelector('.notice-meta')||card,key,'Visitors');
  if(!seenNotices.has(card)){seenNotices.add(card);const heading=card.querySelector('h2');if(heading)noticeObserver?.observe(heading);}
 }
}
function trainingVideoItem(panel){
 if(pagePath==='/training/awareness-training.html'){
  const selected=document.querySelector('.awareness-number-switcher [data-topic][aria-current="page"]');
  const topic=selected?.dataset.topic||'1';
  if(!/^[1-9]$|^10$/.test(topic))return null;
  return {key:'awareness-video:topic-'+topic,title:panel.querySelector('h2')?.textContent||'Awareness Training No. '+topic};
 }
 if(pagePath==='/training/ai-training.html')return panel.id==='level-video-panel'?{key:'education-view:fde',title:'AI Training & Exams - Responsible AI'}:{key:'ai-training-video:'+panel.id,title:panel.querySelector('h2,h3')?.textContent||'AI Training video'};
 return {key:'secure-coding-video:'+panel.id,title:panel.querySelector('h2,h3')?.textContent||'Secure Coding Training video'};
}
function decorateTrainingVideos(){
 for(const panel of document.querySelectorAll('.level-video-panel[id]')){
  if(!/^[a-z0-9-]{1,80}$/.test(panel.id))continue;
  const item=trainingVideoItem(panel);if(!item)continue;
  addCount(panel.querySelector('.training-video-controls')||panel,item.key,'Visitors');
  if(entries.has(panel))continue;
  entries.set(panel,item);
  panel.querySelector('video')?.addEventListener('playing',()=>track(trainingVideoItem(panel)));
 }
}
const topicSwitcher=document.querySelector('.awareness-number-switcher');
if(topicSwitcher)new MutationObserver(decorateTrainingVideos).observe(topicSwitcher,{subtree:true,attributes:true,attributeFilter:['aria-current']});
decoratePage();decorateResources();decorateEducation();decorateNotices();decorateTrainingVideos();showOwnerStatus();
const noticesRoot=document.querySelector('#notices');if(noticesRoot)new MutationObserver(decorateNotices).observe(noticesRoot,{childList:true,subtree:true});
const documentList=document.querySelector('#document-list');
if(documentList)new MutationObserver(decorateResources).observe(documentList,{childList:true,subtree:true});
})();

/* Portfolio media policy: hide download UI on all present and dynamically inserted video players. */
(()=>{"use strict";const apply=v=>{if(!v.matches("video"))return;const tokens=new Set((v.getAttribute("controlslist")||"").split(/\s+/).filter(Boolean));if(!tokens.has("nodownload")){tokens.add("nodownload");v.setAttribute("controlslist",Array.from(tokens).join(" "));}};const scan=root=>{if(root.nodeType===1&&root.matches("video"))apply(root);root.querySelectorAll?.("video").forEach(apply);};scan(document);document.addEventListener("contextmenu",e=>{if(e.target.closest?.("video"))e.preventDefault();},true);new MutationObserver(records=>{for(const record of records){if(record.type==="attributes")apply(record.target);else for(const node of record.addedNodes)scan(node);}}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["controlslist"]});})();
