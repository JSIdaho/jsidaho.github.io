/* Security Awareness notices. No exercises, forms, or external network requests. */
window.SECURITY_AWARENESS_NOTICES = [
  {
    "id": "1password-backend-security-incident",
    "title": "1Password — Backend Security Incident",
    "country": "United States (affected service environment)",
    "published": "Dec. 17, 2026",
    "summary": "In November 2026, an attacker compromised a backend service and copied some U.S. customer account records. 1Password reports that encrypted vault contents were not accessed.",
    "risk": "Exposed contact details may be used in targeted scams.",
    "actions": [
      "Verify unexpected invitations and recovery emails independently.",
      "Never disclose your Account Password or Secret Key.",
      "Follow official guidance; no account update is required for this incident."
    ],
    "vaultDiagram": true,
    "sources": [
      {
        "label": "1Password — Official incident investigation, Dec. 17, 2026",
        "url": "https://1password.com/blog/security-incident-root-cause-remediation-nov-2026"
      },
      {
        "label": "1Password — Initial customer notice, Nov. 25, 2026",
        "url": "https://1password.com/blog/update-on-nov-2026-security-incident"
      }
    ]
  },
  {
    "id": "unsupported-ios-mobile-banking",
    "addedAt": "2026-12-27T04:36:50.841Z",
    "addedBy": "manual",
    "title": "Unsupported Mobile OS",
    "country": "Japan",
    "published": "December 2026",
    "summary": "Unsupported devices may lose banking app access. iPhone 7 cannot run iOS 16 or later.",
    "risk": "Service disruption and credential exposure.",
    "illustration": {
      "name": "Docomo SMTB Net Bank",
      "device": "Company-issued iPhone 7",
      "status": "App authentication unavailable",
      "reason": "PC transfer blocked: app-based two-factor authentication required.",
      "warning": "Arrange an approved device replacement before support ends.",
      "outcome": "Never bypass two-factor authentication.",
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
        "date": "Below iOS 18: phased from Dec. 24; iOS 18–18.7.6: from Dec. 28, 2026",
        "detail": "PC transfers requiring app-based two-factor authentication cannot be completed without the app."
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
function vaultDiagram(){const f=el('figure','figure');const panel=el('div','vault-visual');panel.style.cssText='border:1px solid #d8e4ec;border-radius:16px;padding:16px;background:#f1f6fb;color:#17324b;display:grid;gap:12px';const make=(label,detail,status,tone,icon)=>{const card=el('div','');card.style.cssText='background:#fff;border:1px solid '+tone+';border-radius:12px;padding:13px;display:grid;grid-template-columns:48px 1fr;gap:12px;align-items:center';const mark=el('div','',icon);mark.setAttribute('aria-hidden','true');mark.style.cssText='height:48px;width:48px;border-radius:12px;display:grid;place-items:center;background:'+tone+';font-size:26px';const copy=el('div','');const title=el('strong','',label);title.style.cssText='display:block;font-size:15px';const description=el('div','',detail);description.style.cssText='font-size:12px;color:#506478;line-height:1.4;margin-top:3px';const state=el('div','',status);state.style.cssText='font-size:12px;font-weight:800;margin-top:5px;color:'+(status==='EXPOSED'?'#a33d2e':'#176845');copy.append(title,description,state);card.append(mark,copy);return card;};panel.append(make('Account records','Names, emails and account metadata','EXPOSED','#f8d9cf','⚠'),make('Encrypted password vault','Passwords, stored secrets and keys','NOT ACCESSED','#d8f0e1','🔒'));f.append(panel,el('figcaption','caption','Illustration: account metadata and the encrypted vault are separate.'));return f;}
function render(n){const article=el('article','notice');article.id=n.id;const meta=el('div','notice-meta');meta.append(el('span','','Country / region: '+n.country));article.append(meta,el('h2','',n.title));if(n.published)article.append(el('p','published',n.published));const grid=el('div','notice-grid');const copy=el('div','copy');copy.append(el('p','',n.summary));if(n.facts?.length){if(n.factsHeading)copy.append(el('h3','',n.factsHeading));const facts=el('div','bank-facts');for(const f of n.facts){const row=el('div','bank-fact');row.append(el('strong','',f.name),el('span','',f.value),el('small','',f.date));if(f.detail)row.append(el('small','',f.detail));facts.append(row);}copy.append(facts);}const risk=el('section','risk');risk.append(el('h3','','Risk'),el('p','',n.risk));copy.append(risk,el('h3','','What you should do'));const list=el('ul','actions');for(const item of n.actions||[])list.append(el('li','',item));copy.append(list);grid.append(copy);if(n.vaultDiagram)grid.append(vaultDiagram());else if(n.illustration)grid.append(illustration(n.illustration));else grid.style.gridTemplateColumns='1fr';article.append(grid);if(n.sources?.length){const area=el('section','source-area');area.append(el('h3','','Sources'));const links=el('ul','source-list');for(const src of n.sources){if(!/^https:\/\//i.test(src.url))continue;const a=el('a','',src.label);a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';const li=el('li');li.append(a);links.append(li);}area.append(links);article.append(area);}return article;}
root.replaceChildren(...window.SECURITY_AWARENESS_NOTICES.map(render));
})();
