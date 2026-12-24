/* Public visit counters. No form values, credentials, or query strings are collected. */
(() => {
'use strict';
if(window.__jsPortfolioAnalytics)return;window.__jsPortfolioAnalytics=true;
const endpoint='https://jsidaho.goatcounter.com',allowed=new Set(["category-1-business-law/BL_04_Personal_Information_Protection_APPI_2022_JS.pdf","category-2-itil/ITIL_02_ITIL4_Business_Hotel_JS.pdf","category-2-itil/ITIL_04_ITIL_v3_Process_Mapping.pdf","category-2-itil/ITIL_14_ITIL_2011_47_Case_Studies.pdf","category-3-governance/GOV_01_BCP_and_Risk_Management.pdf","category-3-governance/GOV_05_Six_Sigma_DMADV.pdf","category-3-governance/GOV_13_PRINCE2_Project_Methodology.pdf","category-3-governance/GOV_AI_Acceptable_Use_Policy_JS_EN.pdf","category-3-governance/GOV_Business_Continuity_Incident_Response_Procedure_JS_EN.pdf","category-3-governance/GOV_Cybersecurity_Policy_JS_EN.pdf","category-3-governance/GOV_Internal_Audit_Procedure_JS_EN.pdf","category-3-governance/GOV_Risk_Governance_Policy_JS_EN.pdf","category-3-governance/GOV_Third_Party_Management_Procedure_JS_EN.pdf","category-3-governance/GOV_Training_and_Awareness_Policy_JS_EN.pdf","category-4-cybersecurity-audit/CA_02_JIS_Q_27002_2024_vs_2014.pdf","category-4-cybersecurity-audit/CA_03_NIST_SP_800-171_Rev3.pdf","category-4-cybersecurity-audit/CA_05_PCI_DSS_Security_Policy_Study_JS.pdf","category-4-cybersecurity-audit/CA_06_ISO27001_2022_vs_2013.pdf","category-4-cybersecurity-audit/CA_10_FISC_PCI_DSS_Mapping.pdf","category-4-cybersecurity-audit/CA_12_ISMS_Cloud_PIMS_PCI_DSS_Mapping.pdf","category-4-cybersecurity-audit/GOV_01_BCMS_Audit_Report_JS.pdf","category-4-cybersecurity-audit/GOV_11_BCMS_PCI_DSS_Mapping.pdf","category-4-cybersecurity-audit/ITIL_07_SMS_Audit_Notes.pdf","category-4-cybersecurity-audit/ITIL_09_ISO20000_PCI_DSS_Mapping.pdf","category-5-culture/CUL_Henry_James_Cultural_Comparison_JS.pdf","category-6-economics/EC_03_Global_Supply_Chain_Privacy_JS.pdf"]),cache=new Map(),pending=[];
const decode=s=>{try{return decodeURIComponent(s)}catch{return s}};
function pdfPath(url){if(url.origin!==location.origin)return null;if(url.pathname==='/pdf-viewer/index.html'){const f=url.searchParams.get('file');return allowed.has(f)?'/'+f:null}const p=decode(url.pathname).replace(/^\//,'');return allowed.has(p)?'/'+p:null}
function normalize(p){if(p==='/index.html')return '/';return p.endsWith('/')&&p!=='/'?p+'index.html':p}
const current=new URL(location.href),pagePath=pdfPath(current)||normalize(current.pathname);
window.goatcounter={no_events:true,path:()=>pagePath,referrer:''};
const tracker=document.createElement('script');tracker.src='https://gc.zgo.at/count.js';tracker.async=true;tracker.dataset.goatcounter=endpoint+'/count';
tracker.addEventListener('load',()=>{for(const event of pending.splice(0))send(event)});
function send(event){if(typeof window.goatcounter.count!=='function'){pending.push(event);return}try{window.goatcounter.count(event)}catch(_){}}
document.head.append(tracker);
function resource(link){
 if(!link||(link.dataset.resourceOpen!=='true'&&link.textContent.trim()!=='Open'))return null;let url;try{url=new URL(link.href,location.href)}catch{return null}if(url.origin!==location.origin)return null;
 const file=pdfPath(url);if(file)return {key:file,link,kind:'pdf'};
 if(url.pathname==='/bia-template.html')return {key:url.pathname,link,kind:'page'};
 if(/\.(pptx?|xlsx)$/i.test(url.pathname))return {key:'file-open:'+decode(url.pathname),link,kind:'download'};
 return null;
}
async function readCount(key){if(!cache.has(key))cache.set(key,(async()=>{try{const r=await fetch(endpoint+'/counter/'+encodeURIComponent(key)+'.json',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)});if(!r.ok)return null;const n=(await r.json()).count;return typeof n==='string'||typeof n==='number'?String(n):null}catch{return null}})());return cache.get(key)}
function display(counter,key,label){counter.textContent=label+': —';counter.title='Visits reported by GoatCounter. Counts can be delayed, and browsers that block analytics may not be included.';readCount(key).then(n=>{if(n!==null)counter.textContent=label+': '+n;else counter.title+=' The public count is not available yet.'})}
function showPageCount(){if(document.getElementById('page-user-count'))return;const c=document.createElement('p');c.id='page-user-count';c.style.cssText='text-align:center;font-size:12px;font-weight:400;line-height:1.5;margin:8px 0;color:var(--muted,#596373)';const header=current.pathname==='/pdf-viewer/index.html'?document.querySelector('header'):null,main=document.querySelector('main')||document.body,footer=main.querySelector('footer')||document.querySelector('footer');(header||footer||main).append(c);display(c,pagePath,'Visitors')}
function decorate(){document.querySelectorAll('#document-list .item').forEach(card=>{if(card.querySelector('.file-open-count'))return;const item=Array.from(card.querySelectorAll('a')).map(resource).find(Boolean),top=card.querySelector('.item-top');if(!item||!top)return;const c=document.createElement('span');c.className='file-open-count';c.style.cssText='font-size:12px;color:var(--muted,#596373);font-weight:400';top.append(c);display(c,item.key,item.kind==='download'?'Opens':'Visitors')})}
document.addEventListener('click',event=>{if(event.button!==0)return;const link=event.target.closest?.('a'),item=resource(link);if(!item||!link.closest('#document-list'))return;if(item.kind==='download')send({path:item.key,title:link.closest('.item')?.querySelector('h3')?.textContent||'',event:true,no_session:true,referrer:''})});

/* Education cards: track actual opens/plays, not page impressions. */
function decorateEducation(){
 const cards=[
  ['awareness-video-card','awareness-video-1','Ransomware Training'],
  ['fde-video-card','fde','AI Training 1 - Responsible AI'],
  ['study-tour-video-card','study-tour','ISO27001 Lead Implementation Exam Tour'],
  ['social-engineering-card','social-engineering','Social Engineering Training'],
  ['pci-quiz-card','pci-dss','PCI DSS 4.0.1 Training']
 ];
 const counted=new Set(),entries=new Map();
 function track(item){
  if(!item||counted.has(item.key))return;
  counted.add(item.key);
  send({path:item.key,title:item.title,event:true,referrer:''});
 }
 for(const [className,id,title] of cards){
  const card=document.querySelector('.level-card.'+className),top=card?.querySelector('.level-top');
  if(!top)continue;
  const key='education-view:'+id,item={key,title};
  entries.set(card,item);
  const c=document.createElement('span');
  c.className='education-view-count';
  c.style.cssText='font-size:12px;color:var(--muted,#596373);font-weight:400;white-space:nowrap;margin-left:auto';
  top.append(c);display(c,key,'Viewers');
  card.querySelector('video')?.addEventListener('playing',()=>track(item));
  if(!card.querySelector('video')){
   card.querySelectorAll('a[href]').forEach(a=>{a.addEventListener('click',()=>track(item));a.addEventListener('auxclick',e=>{if(e.button===1)track(item)})});
  }
 }
 const player=document.querySelector('#awareness-modal video');
 if(player)player.addEventListener('playing',()=>{
  // The enlarged player shares the source with the selected thumbnail.
  const src=player.getAttribute('src');
  if(!src)return;
  for(const [card,item] of entries)if(card.querySelector('video')?.getAttribute('src')===src){track(item);break;}
 });
}
decorateEducation();

showPageCount();const list=document.getElementById('document-list');if(list){new MutationObserver(decorate).observe(list,{childList:true});decorate()}
})();
