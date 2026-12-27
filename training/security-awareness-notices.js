/* Security Awareness notices. No exercises, forms, or external network requests. */
window.SECURITY_AWARENESS_NOTICES = [
  {
    "id": "unsupported-ios-mobile-banking",
    "addedAt": "2026-12-27T04:36:50.841Z",
    "addedBy": "manual",
    "title": "Mizuho Bank — app support for older iOS versions ended",
    "country": "Japan",
    "published": "December 12, 2026 (Mizuho Bank app support ended)",
    "summary": "A bank may end app support for older operating systems, making its mobile app or an app-based authentication method unavailable. On December 12, 2026, Mizuho Bank ended app support for iOS 15 and earlier and Android 9 and earlier. It directs affected customers to update their OS or use its official browser-based service with an appropriate one-time password card for transfers.",
    "risk": "An attacker may exploit the interruption as a pretext for a fraudulent authentication notice. An unsupported iOS version alone does not cause unauthorized withdrawals; disclosing banking authentication information to an unverified party may lead to unauthorized transactions.",
    "illustration": {
      "name": "Mizuho Bank",
      "device": "Company-issued iPhone 7",
      "status": "Banking app unavailable",
      "reason": "iOS 15 and earlier are no longer supported by the app.",
      "warning": "Use only the bank’s approved authentication alternatives. Never bypass two-factor authentication.",
      "outcome": "Potential consequence: unauthorized withdrawal.",
      "caption": "Illustrative company-issued iPhone 7. This is not an actual bank app screenshot or a report of an unauthorized withdrawal."
    },
    "actions": [
      "Contact the Service Desk when a company-issued device can no longer meet the bank’s app requirements. Arrange an approved update or replacement.",
      "Confirm supported authentication methods with the bank through an independently verified official channel. Do not bypass two-factor authentication.",
      "Never follow unsolicited messages requesting banking credentials or verification codes. Do not install unapproved software or use an unauthorized device.",
      "If unauthorized withdrawals or account compromise are suspected, contact the bank immediately via its official fraud-reporting channel and notify the Service Desk."
    ],
    "sources": [
      {
        "label": "Mizuho Bank — end of app support for iOS 15 and earlier",
        "url": "https://www.mizuhobank.co.jp/oshirase/direct_app_info.html"
      },
      {
        "label": "Japanese Bankers Association — phishing prevention",
        "url": "https://www.zenginkyo.or.jp/hanzai/15300"
      },
      {
        "label": "Apple — iOS 15.8 security content (including iPhone 7)",
        "url": "https://support.apple.com/ja-jp/109032"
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
function render(n){const article=el('article','notice');article.id=n.id;const meta=el('div','notice-meta');meta.append(el('span','','Country / region: '+n.country));const stamp=added(n);if(stamp)meta.append(el('span','added',stamp));article.append(meta,el('h2','',n.title));if(n.published)article.append(el('p','published',n.published));const grid=el('div','notice-grid');const copy=el('div','copy');copy.append(el('p','',n.summary));const risk=el('section','risk');risk.append(el('h3','','Risk'),el('p','',n.risk));copy.append(risk,el('h3','','What you should do'));const list=el('ul','actions');for(const item of n.actions||[])list.append(el('li','',item));copy.append(list);grid.append(copy);if(n.illustration)grid.append(illustration(n.illustration));else grid.style.gridTemplateColumns='1fr';article.append(grid);if(n.sources?.length){const area=el('section','source-area');area.append(el('h3','','Sources'));const links=el('ul','source-list');for(const src of n.sources){if(!/^https:\/\//i.test(src.url))continue;const a=el('a','',src.label);a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';const li=el('li');li.append(a);links.append(li);}area.append(links);article.append(area);}return article;}
root.replaceChildren(...window.SECURITY_AWARENESS_NOTICES.map(render));
})();
