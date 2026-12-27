/* Public aggregate visit counts; detailed analytics remain private. No form values, credentials, or query strings are collected. */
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

window.goatcounter={no_events:true,path:()=>pagePath,referrer:''};
const tracker=document.createElement('script');tracker.src='https://gc.zgo.at/count.js';tracker.async=true;tracker.dataset.goatcounter=endpoint+'/count';
tracker.addEventListener('load',()=>{for(const event of pending.splice(0))send(event)});
function send(event){if(readExclusion())return;if(typeof window.goatcounter.count!=='function'){pending.push(event);return}try{window.goatcounter.count(event)}catch(_){}}
if(!readExclusion())document.head.append(tracker);
function resource(link){
 if(!link||(link.dataset.resourceOpen!=='true'&&link.textContent.trim()!=='Open'))return null;let url;try{url=new URL(link.href,location.href)}catch{return null}if(url.origin!==location.origin)return null;
 const file=pdfPath(url);if(file)return {key:file,link,kind:'pdf'};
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
function addCount(container,key,label='Views'){
 if(!container||!key||container.querySelector(':scope > .portfolio-view-count'))return;
 const count=document.createElement('span');
 count.className='portfolio-view-count';
 count.style.cssText='display:inline-block;white-space:nowrap;font-size:12px;font-weight:500;line-height:1.4;opacity:.85;font-variant-numeric:tabular-nums';
 count.textContent=label+': —';
 count.title='Cumulative recorded visits; counts are not unique lifetime individuals.';
 container.append(count);
 countFor(key).then(value=>{count.textContent=label+': '+(value??'—');if(value===null)count.title='Visit count temporarily unavailable.'});
}
function decorateCategoryLinks(){
 for(const link of document.querySelectorAll('#home-view .categories>a.category[href]')){
  const url=new URL(link.href,location.href);
  if(url.origin!==location.origin)continue;
  addCount(link,normalize(url.pathname),'Visits');
 }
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
 ['.awareness-video-card:not(.tokyo-vlog-card)','awareness-video-1','Ransomware Training'],
 ['.fde-video-card','fde','AI Training 1 - Responsible AI'],
 ['.study-tour-video-card','study-tour','ISO27001 Lead Implementation Exam Tour'],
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
   const key='education-view:'+id,item={key,title};
   addCount(top,key,id==='awareness-video-1'?'Views (legacy)':'Views');
   if(id==='awareness-video-1'){const mark=top.querySelector('.portfolio-view-count');if(mark)mark.title='Historical ransomware and Tokyo vlog views may have been combined; new views are separately tracked.'}
   if(entries.has(card))continue;
   entries.set(card,item);
   const video=card.querySelector('video');
   if(video){
    video.addEventListener('playing',()=>track(item));
    card.addEventListener('click',()=>{selectedVideo=item},true);
   }else{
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
   if((item.key.endsWith(':awareness-video-1')&&/ransomware/.test(title))||(item.key.endsWith(':fde')&&/responsible ai|forward deployed/.test(title))||(item.key.endsWith(':study-tour')&&/iso\s*27001|singapore/.test(title))||(item.key.endsWith(':tokyo-vlog')&&/chestnut|tokyo/.test(title)))return item;
  }
 }
 return selectedVideo;
}
const player=document.querySelector('#awareness-modal video');
if(player)player.addEventListener('playing',()=>track(modalItem()));
const nativeLink=document.querySelector('#awareness-modal .native-video-link');
if(nativeLink){nativeLink.addEventListener('click',()=>track(modalItem()));nativeLink.addEventListener('auxclick',e=>{if(e.button===1)track(modalItem())})}
decorateCategoryLinks();decorateResources();decorateEducation();showOwnerStatus();
const documentList=document.querySelector('#document-list');
if(documentList)new MutationObserver(decorateResources).observe(documentList,{childList:true,subtree:true});
})();
