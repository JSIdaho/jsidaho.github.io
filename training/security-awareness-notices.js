/* Security Awareness notices. No exercises, forms, or external network requests. */
window.SECURITY_AWARENESS_NOTICES = [
  {
    "id": "gmo-desktop-cloud-service-closure",
    "title": "Cloud Service Shutdown After a Cyberattack",
    "country": "Japan",
    "published": "Dec. 25, 2026",
    "summary": "Following unauthorized access to its Onamae.com Desktop Cloud service, GMO Internet announced on Dec. 24 that the service would be permanently discontinued because safe restoration was not feasible. The Japan Times reported the decision on Dec. 25.",
    "risk": "Availability and business continuity: a cyberattack can permanently disrupt a cloud service and make customer data inaccessible, even after incident response work begins. Reliance on a single service provider can amplify operational disruption.",
    "actions": [
      "Maintain independent backups of critical business data and test restoration regularly.",
      "Establish a documented cloud provider exit strategy and alternative service arrangements.",
      "Report service interruptions to the Service Desk and use only approved replacement services."
    ],
    "cloudClosureDiagram": true,
    "newUntil": "2027-01-01T00:00:00+09:00",
    "sources": [
      {
        "label": "The Japan Times — Dec. 25, 2026 (English)",
        "url": "https://www.japantimes.co.jp/business/2026/12/25/companies/gmo-cloud-service-shutdown/"
      },
      {
        "label": "Onamae.com — Official service termination notice, Dec. 24, 2026 (Japanese)",
        "url": "https://www.onamae.com/news/article/11744/"
      }
    ]
  },
  {
    "id": "japan-post-bank-remittance-data-breach",
    "title": "Japan Post Bank — International Remittance Data Breach",
    "country": "Japan",
    "published": "Dec. 25, 2026",
    "summary": "Japan Post Bank confirmed unauthorized access to its online international remittance service. Customer information was exposed, and the service was temporarily suspended on Dec. 24. As of Dec. 25, 379 senders and 360 recipients were confirmed affected; the investigation is ongoing.",
    "risk": "Confidentiality and availability risks: exposed personal and banking details may be used for targeted phishing. The bank reported no unauthorized international transfers or impact on other banking services as of Dec. 25; app-based authentication is required for the affected service.",
    "actions": [
      "Do not open links or attachments in unsolicited emails or SMS claiming to be from the bank.",
      "Check account activity through official banking channels and report suspicious transactions immediately.",
      "Follow official service updates and use only bank-approved authentication methods."
    ],
    "remittanceDiagram": true,
    "newUntil": "2027-01-01T00:00:00+09:00",
    "sources": [
      {
        "label": "Japan Post Bank — Official announcement, Dec. 25, 2026 (Japanese)",
        "url": "https://www.jp-bank.japanpost.jp/news/2026/news_id002656.html"
      },
      {
        "label": "Japan Post Bank — Official press release, Dec. 25, 2026 (Japanese)",
        "url": "https://www.jp-bank.japanpost.jp/aboutus/press/2026/pdf/pr26122501.pdf"
      }
    ]
  },
  {
    "id": "unsupported-ios-mobile-banking",
    "addedAt": "2026-12-27T04:36:50.841Z",
    "addedBy": "manual",
    "title": "Unsupported Mobile OS",
    "country": "Japan",
    "published": "Dec. 23, 2026",
    "summary": "Unsupported devices may lose banking app access. iPhone 7 cannot run iOS 16 or later. On Dec. 23, Docomo SMTB Net Bank raised its minimum supported version to iOS 18.7.7.",
    "risk": "Availability risk: Unsupported devices may lose access to banking services. At Docomo SMTB Net Bank, users who cannot complete the required app-based multi-factor authentication (MFA) cannot complete bank transfers that require it, even from a PC. The bank account itself is not suspended; bank-approved alternatives may be available.",
    "illustration": {
      "name": "Docomo SMTB Net Bank",
      "device": "Company-issued iPhone 7",
      "status": "App authentication unavailable",
      "reason": "PC bank transfer blocked: required app-based multi-factor authentication (MFA) cannot be completed.",
      "warning": "Arrange an approved device replacement before support ends.",
      "outcome": "Never bypass multi-factor authentication.",
      "caption": "Illustration only."
    },
    "actions": [
      "Replace unsupported devices early. For company devices, contact the Service Desk.",
      "Use only bank-approved authentication methods.",
      "If fraud is suspected, contact the bank and Service Desk immediately."
    ],
    "sources": [
      {
        "label": "Mizuho Bank — app support",
        "url": "https://www.mizuhobank.co.jp/oshirase/direct_app_info.html"
      },
      {
        "label": "Docomo SMTB Net Bank — revised app support notice",
        "url": "https://tneobank.netbk.co.jp/contents/company/info/2026/1222_006827.html"
      },
      {
        "label": "Docomo SMTB Net Bank — official recovery options",
        "url": "https://help.netbk.co.jp/faq_detail.html?id=8026"
      },
      {
        "label": "Apple — iOS 16 compatible devices",
        "url": "https://support.apple.com/ja-jp/103267"
      },
      {
        "label": "Docomo SMTB Net Bank — Smart Authentication NEO transaction approval",
        "url": "https://www.netbk.co.jp/contents/lineup/smartauth-neo/deal-approval/"
      }
    ],
    "factsHeading": "Examples in Japan",
    "facts": [
      {
        "name": "Mizuho Bank",
        "value": "iOS 16 or later",
        "date": "Dec. 12, 2026"
      },
      {
        "name": "Docomo SMTB Net Bank",
        "value": "iOS 18.7.7 or later",
        "date": "Below iOS 18: phased from Dec. 24, 17:00 JST; iOS 18–18.7.6: from Dec. 28, 10:00 JST.",
        "detail": "Smart Authentication NEO: without the registered app, transfers requiring app-based MFA cannot be completed, including on a PC."
      }
    ]
  },
  {
    "id": "tower-records-online-data-breach",
    "title": "Tower Records Online — Data Breach",
    "country": "Japan",
    "published": "Nov. 30, 2026 (updated report)",
    "summary": "Tower Records detected unauthorized access to its online store on Nov. 19. The reported scope rose to about 13.1 million records, including login data with password hashes and some former members’ information.",
    "risk": "Weak or reused passwords may still put other accounts at risk.",
    "actions": [
      "Change any reused passwords on other services.",
      "Use a unique password and MFA where available.",
      "Verify breach notifications via official channels."
    ],
    "breachDiagram": true,
    "sources": [
      {
        "label": "Monthly Net Hanbai — Updated breach scope (Japanese)",
        "url": "https://nethanbai.co.jp/archives/18331"
      },
      {
        "label": "Impress Watch — Initial report (Japanese)",
        "url": "https://www.watch.impress.co.jp/docs/news/2158821.html"
      }
    ]
  }
];
(() => {
'use strict';
const root=document.getElementById('notices');
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
function added(n){if(!n.addedAt)return '';const d=new Date(n.addedAt);if(!Number.isFinite(d.getTime()))return '';const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d).map(v=>[v.type,v.value]));return p.month+'. '+p.day+'. '+p.year+' '+p.hour+':'+p.minute+' JST '+(n.addedBy==='automatic'?'Automatically added':'Manually added');}
function illustration(v){const f=el('figure','figure');const phone=el('div','device');const status=el('div','device-status');const island=el('span','device-island');island.setAttribute('aria-hidden','true');const indicators=el('span','device-indicators');indicators.innerHTML='5G <svg viewBox="0 0 41 13" aria-hidden="true"><rect x="0" y="9" width="3" height="3" rx=".6"/><rect x="5" y="6" width="3" height="6" rx=".6"/><rect x="10" y="3" width="3" height="9" rx=".6"/><rect x="15" y="0" width="3" height="12" rx=".6"/><rect x="23" y="1" width="15" height="11" rx="2" fill="none" stroke="currentColor"/><rect x="25" y="3" width="11" height="7" rx="1"/><rect x="39" y="4" width="2" height="5" rx="1"/></svg>';status.append(el('span','','9:41'),island,indicators);const head=el('div','bank-head',v.name);const b=el('div','device-body');b.append(el('p','device-label',v.device));const box=el('div','device-box');box.append(el('strong','',v.status),el('p','',v.reason));const msg=el('div','device-message');msg.append(el('strong','','Security precaution'),el('p','',v.warning));b.append(box,msg,el('div','device-alert',v.outcome));phone.append(status,head,b,el('div','home-line'));f.append(phone,el('figcaption','caption',v.caption));return f;}
function breachDiagram(){const f=el('figure','figure');const panel=el('div','breach-visual');panel.style.cssText='border:1px solid #d8e4ec;border-radius:16px;padding:16px;background:#f1f6fb;color:#17324b;display:grid;gap:9px';const card=(label,detail,tone,icon)=>{const c=el('div','');c.style.cssText='background:#fff;border:1px solid '+tone+';border-radius:12px;padding:12px;display:grid;grid-template-columns:46px 1fr;gap:12px;align-items:center';const mark=el('div','',icon);mark.setAttribute('aria-hidden','true');mark.style.cssText='width:46px;height:46px;background:'+tone+';border-radius:10px;display:grid;place-items:center;font-size:24px';const b=el('div','');const h=el('strong','',label);h.style.cssText='display:block;font-size:15px';const d=el('div','',detail);d.style.cssText='font-size:12px;color:#506478;line-height:1.4;margin-top:3px';b.append(h,d);c.append(mark,b);return c;};const arrow=el('div','','↓  If the same password is reused');arrow.style.cssText='text-align:center;font-size:12px;color:#a45516;font-weight:750';const number=el('div','','13.1 million records affected');number.style.cssText='color:#9e3526;font-weight:800;font-size:18px;text-align:center';panel.append(number,card('Online store database','Email addresses, member IDs and password hashes','#f8d9cf','⚠'),arrow,card('Other online accounts','Risk of unauthorized sign-in','#fff0c6','🔑'));f.append(panel,el('figcaption','caption','Illustration: hashed passwords do not eliminate password-reuse risk.'));return f;}
function remittanceDiagram(){const f=el('figure','figure');const panel=el('div','breach-visual');panel.style.cssText='border:1px solid #d8e4ec;border-radius:16px;padding:16px;background:#f1f6fb;color:#17324b;display:grid;gap:9px';const card=(icon,label,detail,tone)=>{const c=el('div','');c.style.cssText='background:#fff;border:1px solid '+tone+';border-left:5px solid '+tone+';border-radius:12px;padding:12px;display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center';const m=el('span','',icon);m.setAttribute('aria-hidden','true');m.style.cssText='font-size:23px;text-align:center';const body=el('div','');const h=el('strong','',label);h.style.cssText='display:block;font-size:14px;line-height:1.3';const d=el('div','',detail);d.style.cssText='font-size:12px;line-height:1.4;color:#506478;margin-top:4px';body.append(h,d);c.append(m,body);return c;};panel.append(card('⚠','Data exposed','379 senders and 360 recipients confirmed affected','#eed0c8'),card('🔒','App authentication required','No unauthorized international transfers reported as of Dec. 25','#c7e4d8'),card('⏸','Service suspended','International remittance website unavailable from Dec. 24','#efdca9'));f.append(panel,el('figcaption','caption','Reported status as of Dec. 25, 2026.'));return f;}
function cloudClosureDiagram(){const f=el('figure','figure');const panel=el('div','breach-visual');panel.style.cssText='border:1px solid #d8e4ec;border-radius:16px;padding:16px;background:#f1f6fb;color:#17324b;display:grid;gap:9px';const step=(icon,title,detail,tone)=>{const c=el('div','');c.style.cssText='background:#fff;border:1px solid '+tone+';border-left:5px solid '+tone+';border-radius:12px;padding:12px;display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:center';const symbol=el('span','',icon);symbol.setAttribute('aria-hidden','true');symbol.style.cssText='font-size:23px;text-align:center';const copy=el('div','');const h=el('strong','',title);h.style.cssText='display:block;font-size:14px;line-height:1.3';const p=el('div','',detail);p.style.cssText='font-size:12px;line-height:1.4;color:#506478;margin-top:4px';copy.append(h,p);c.append(symbol,copy);return c;};panel.append(step('☁','Cloud service attacked','Unauthorized access','#eed0c8'),step('⏸','Service permanently closed','Dec. 24, 2026','#efdca9'),step('💾','Business continuity','Independent backups and exit plan','#c7e4d8'));f.append(panel,el('figcaption','caption','Illustration: cloud service resilience and recovery planning.'));return f;}
const notices=window.SECURITY_AWARENESS_NOTICES;
function render(n,i){const article=el('article','notice');article.id=n.id;const meta=el('div','notice-meta');meta.append(el('span','','Country / region: '+n.country));const nav=el('nav','notice-nav');nav.setAttribute('aria-label','Security news navigation');const controls=el('div','notice-nav-controls');if(n.newUntil&&Date.now()<Date.parse(n.newUntil))controls.append(el('span','added','NEW!'));const prev=el('button','notice-nav-button','‹ Previous');prev.type='button';prev.disabled=i===0;prev.dataset.direction='previous';prev.addEventListener('click',()=>showNotice(i-1,'previous',true));const next=el('button','notice-nav-button','Next ›');next.type='button';next.disabled=i===notices.length-1;next.dataset.direction='next';next.addEventListener('click',()=>showNotice(i+1,'next',true));controls.append(prev,next);const home=el('a','notice-home','Back to Category Home');home.href='../category-6-education/index.html';nav.append(controls,home);meta.append(nav);article.append(meta,el('h2','',n.title));if(n.published)article.append(el('p','published',n.published));const grid=el('div','notice-grid');const copy=el('div','copy');copy.append(el('p','',n.summary));if(n.facts?.length){if(n.factsHeading)copy.append(el('h3','',n.factsHeading));const facts=el('div','bank-facts');for(const f of n.facts){const row=el('div','bank-fact');row.append(el('strong','',f.name),el('span','',f.value),el('small','',f.date));if(f.detail)row.append(el('small','',f.detail));facts.append(row);}copy.append(facts);}const risk=el('section','risk');risk.append(el('h3','','Risk'),el('p','',n.risk));copy.append(risk,el('h3','','What you should do'));const list=el('ul','actions');for(const item of n.actions||[])list.append(el('li','',item));copy.append(list);grid.append(copy);if(n.cloudClosureDiagram)grid.append(cloudClosureDiagram());else if(n.remittanceDiagram)grid.append(remittanceDiagram());else if(n.breachDiagram)grid.append(breachDiagram());else if(n.illustration)grid.append(illustration(n.illustration));else grid.style.gridTemplateColumns='1fr';article.append(grid);if(n.sources?.length){const area=el('section','source-area');area.append(el('h3','','Sources'));const links=el('ul','source-list');for(const src of n.sources){if(!/^https:\/\//i.test(src.url))continue;const a=el('a','',src.label);a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';const li=el('li');li.append(a);links.append(li);}area.append(links);article.append(area);}return article;}
const cards=notices.map(render);root.replaceChildren(...cards);
function indexFromHash(){try{const id=decodeURIComponent(location.hash.slice(1));const i=notices.findIndex(n=>n.id===id);return i<0?0:i;}catch{return 0;}}
function showNotice(index,direction,updateHash){if(index<0||index>=cards.length)return;cards.forEach((card,i)=>{card.hidden=i!==index;});if(updateHash){try{history.replaceState(null,'','#'+encodeURIComponent(notices[index].id));}catch{}const card=cards[index];const target=card.querySelector('button[data-direction="'+direction+'"]:not(:disabled)')||card.querySelector('button:not(:disabled)');if(target)target.focus({preventScroll:true});card.scrollIntoView({block:'start',behavior:'instant'});}}
showNotice(indexFromHash(),'next',false);window.addEventListener('hashchange',()=>showNotice(indexFromHash(),'next',false));
})();
