/* Security Awareness notices. No exercises, forms, or external network requests. */
window.SECURITY_AWARENESS_NOTICES = [
  {
    "id": "unsupported-ios-mobile-banking",
    "addedAt": "2026-12-27T04:36:50.841Z",
    "addedBy": "manual",
    "title": "Mizuho Bank / Docomo SMTB Net Bank — older iOS",
    "country": "Japan",
    "published": "December 2026",
    "summary": "Company-issued iPhone 7 cannot run iOS 16 or later.",
    "risk": "Unofficial authentication workarounds may expose banking credentials and lead to unauthorized withdrawals. Older iOS alone does not cause withdrawals.",
    "illustration": {
      "name": "Mobile banking",
      "device": "Company-issued iPhone 7",
      "status": "Operating system not supported",
      "reason": "App access or authentication may be unavailable.",
      "warning": "Use an approved device.",
      "outcome": "Never bypass two-factor authentication.",
      "caption": "Illustration only."
    },
    "actions": [
      "Contact the Service Desk for an approved device replacement.",
      "Use only bank-approved authentication methods; never bypass two-factor authentication.",
      "If fraud is suspected, contact the bank and Service Desk immediately."
    ],
    "sources": [
      {
        "label": "Mizuho Bank — app support",
        "url": "https://www.mizuhobank.co.jp/oshirase/direct_app_info.html"
      },
      {
        "label": "Docomo SMTB Net Bank — supported OS",
        "url": "https://www.netbk.co.jp/contents/lineup/sp-app/os-version.html"
      },
      {
        "label": "Apple — iOS 16 compatible devices",
        "url": "https://support.apple.com/ja-jp/103267"
      },
      {
        "label": "Japanese Bankers Association — phishing prevention",
        "url": "https://www.zenginkyo.or.jp/hanzai/15300"
      }
    ],
    "facts": [
      {
        "name": "Mizuho Bank",
        "value": "iOS 16 or later",
        "date": "Dec. 12, 2026"
      },
      {
        "name": "Docomo SMTB Net Bank",
        "value": "iOS 18 or later",
        "date": "As of Dec. 25, 2026"
      }
    ]
  }
];
(() => {
'use strict';
const root=document.getElementById('notices');
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
function added(n){if(!n.addedAt)return '';const d=new Date(n.addedAt);if(!Number.isFinite(d.getTime()))return '';const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d).map(v=>[v.type,v.value]));return p.month+'. '+p.day+'. '+p.year+' '+p.hour+':'+p.minute+' JST '+(n.addedBy==='automatic'?'Automatically added':'Manually added');}
function illustration(v){const f=el('figure','figure');const phone=el('div','device');const status=el('div','device-status');status.append(el('span','','10:15'),el('span','','LTE · ▰'));const head=el('div','bank-head',v.name);const b=el('div','device-body');b.append(el('p','device-label',v.device));const box=el('div','device-box');box.append(el('strong','',v.status),el('p','',v.reason));const msg=el('div','device-message');msg.append(el('strong','','Security precaution'),el('p','',v.warning));b.append(box,msg,el('div','device-alert',v.outcome));phone.append(status,head,b,el('div','home-line'));f.append(phone,el('figcaption','caption',v.caption));return f;}
function render(n){const article=el('article','notice');article.id=n.id;const meta=el('div','notice-meta');meta.append(el('span','','Country / region: '+n.country));const stamp=added(n);if(stamp)meta.append(el('span','added',stamp));article.append(meta,el('h2','',n.title));if(n.published)article.append(el('p','published',n.published));const grid=el('div','notice-grid');const copy=el('div','copy');copy.append(el('p','',n.summary));if(n.facts?.length){const facts=el('div','bank-facts');for(const f of n.facts){const row=el('div','bank-fact');row.append(el('strong','',f.name),el('span','',f.value),el('small','',f.date));facts.append(row);}copy.append(facts);}const risk=el('section','risk');risk.append(el('h3','','Risk'),el('p','',n.risk));copy.append(risk,el('h3','','What you should do'));const list=el('ul','actions');for(const item of n.actions||[])list.append(el('li','',item));copy.append(list);grid.append(copy);if(n.illustration)grid.append(illustration(n.illustration));else grid.style.gridTemplateColumns='1fr';article.append(grid);if(n.sources?.length){const area=el('section','source-area');area.append(el('h3','','Sources'));const links=el('ul','source-list');for(const src of n.sources){if(!/^https:\/\//i.test(src.url))continue;const a=el('a','',src.label);a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';const li=el('li');li.append(a);links.append(li);}area.append(links);article.append(area);}return article;}
root.replaceChildren(...window.SECURITY_AWARENESS_NOTICES.map(render));
})();
