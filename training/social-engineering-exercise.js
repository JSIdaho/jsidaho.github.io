(() => {
 'use strict';
 // Daily JST order; the three most recently added or revised questions come first; the session keeps its order.
 function dailyCases(source,now=new Date()){
   if(source.length<2)return source.slice();
   const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
   let state=2166136261;for(const ch of day){state=Math.imul(state^ch.charCodeAt(0),16777619)>>>0;}
   const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};
   const timestamp=c=>Math.max(...[c.newSince,c.revisedSince].map(v=>Date.parse(v||'')).map(t=>Number.isFinite(t)?t:-Infinity));
   const pinned=source.filter(c=>Date.parse(c.pinnedFirstUntil||'')>now.getTime());
   const recent=source.filter(c=>!pinned.includes(c)&&Number.isFinite(timestamp(c))).sort((a,b)=>timestamp(b)-timestamp(a));
   const preferred=[...pinned,...recent].slice(0,3);
   const priority=preferred.length?preferred:source.slice(0,1);
   const fixed=new Set(priority);const rest=source.filter(c=>!fixed.has(c));
   for(let i=rest.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]];}
   return [...priority,...rest];
 }
 const cases=dailyCases(window.EXERCISE_CASES), $=id=>document.getElementById(id), dialog=$('modal');
 const text={workspace:['YOUR WORKSPACE','YOUR WORKSPACE'],inbox:['Inbox','Inbox'],results:['Results','Results'],scenarios:['SCENARIOS','SCENARIOS'],help:['How to play & about','How to play & about'],back:['Back to Category','Back to Category'],title:['Look beyond the message.','Look beyond the message.'],prototype:['Prototype','Prototype'],mission:['YOUR MISSION','YOUR MISSION'],missionText:['Assess each interaction and decide what to do next.','Assess each interaction and decide what to do next.'],how:['How to play','How to play'],score:['SCORE','SCORE'],trainingMail:['TRAINING MAIL','TRAINING MAIL'],to:['To: ','To: '],details:['Details','Details'],simulation:['All interactions are simulated. No real messages, calls or submissions occur.','All interactions are simulated. No real messages, calls or submissions occur.'],decision:['YOUR NEXT MOVE','YOUR NEXT MOVE'],whatDo:['What would you do?','What would you do?'],decisionHint:['Inspect the sender and destination before deciding.','Inspect the sender and destination before deciding.'],report:['Report phishing','Report phishing'],reportHint:['Notify your organization’s security team','Notify your organization’s security team'],verify:['Verify independently','Verify independently'],verifyHint:['Use a known number or internal channel','Use a known number or internal channel'],trusted:['Use the known portal','Use the known portal'],trustedHint:['Open your saved bookmark','Open your saved bookmark'],checks:['YOUR INVESTIGATION','YOUR INVESTIGATION'],next:['Next question','Next question'],footer:['Pause before you act. That is your first security control.','Pause before you act. That is your first security control.']};
 let lang='en',current=0,answers=Array(cases.length).fill(null),checks=cases.map(()=>new Set()),opened=Array(cases.length).fill(false),modalKind=null,downloadTimer=null;
 const L=a=>a[1],T=k=>L(text[k]),isFinished=()=>answers.every(Boolean),sum=()=>answers.reduce((a,x)=>a+(x?.score||0),0);
 function el(tag,cls,content){const x=document.createElement(tag);if(cls)x.className=cls;if(content!==undefined)x.textContent=content;return x;}
 function action(label,name,cls='secondary'){const b=el('button',cls,label);b.type='button';b.dataset.action=name;return b;}
 function callControl(label,name){const b=action('',name,'ios-call-control');const circle=el('span','ios-call-circle');circle.setAttribute('aria-hidden','true');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');svg.setAttribute('viewBox','0 0 24 24');path.setAttribute('d',name==='unsafe-live'?'M12 3v18M3 12h18':'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3.5a2 2 0 0 1-.6 2.1l-1.3 1.3a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.6l3.5.7a2 2 0 0 1 1.2 1.5Z');svg.append(path);circle.append(svg);b.append(circle,el('span','ios-call-label',label));return b;}
 function choose(i){if(!Number.isInteger(i)||i<0||i>=cases.length)return;current=i;$('exercise-view').hidden=false;$('answer-view').hidden=true;$('results-view').hidden=true;render();}
 function showChecks(){const labels=[L(['Sender details','Sender details']),L(['Link / attachment details','Link / attachment details'])];$('checks').replaceChildren(...labels.map((s,i)=>el('li',checks[current].has(i)?'checked':'',s)));}
 function formatAddedDate(value){
  if(!value)return '';
  const date=new Date(value);
  if(!Number.isFinite(date.getTime()))return '';
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date).map(p=>[p.type,p.value]));
  return `${parts.month}. ${parts.day}. ${parts.year} ${parts.hour}:${parts.minute} JST Automatically added`;
 }
 function render(){
  const c=cases[current],a=answers[current];
  document.documentElement.lang='en';document.querySelector('.top-controls').hidden=false;document.querySelectorAll('[data-i]').forEach(e=>e.textContent=T(e.dataset.i));
  const channel=c.channel||'email', mobile=channel==='sms'||channel==='social', live=channel==='phone'||channel==='person';
  const added=$('scenario-added');
  const age=Date.now()-Date.parse(c.newSince||'');
  added.textContent=Number.isFinite(age)&&age>=0&&age<7*86400000?'NEW!':'';
  added.hidden=!added.textContent;
  const instagram=c.id==='instagram-drive-by';
  if(instagram)document.querySelector('[data-i="report"]').textContent='Report suspicious link';else if(c.id==='web-popup')document.querySelector('[data-i="report"]').textContent='Report suspicious pop-up';
  const panel=document.querySelector('.mail');panel.dataset.channel=channel;panel.dataset.scenario=c.travelVisual?'travel-ad':visualEvidence[c.id]?'evidence':'';$('ios-status').hidden=!(mobile||channel==='phone');$('ios-time').textContent=c.time;
  document.querySelector('[data-i="trainingMail"]').textContent=({email:'TRAINING EMAIL',sms:'SMS · MOBILE',social:'SOCIAL MEDIA · MOBILE',teams:'MICROSOFT TEAMS · CHAT',phone:'INCOMING CALL',person:'FACE-TO-FACE',web:'WEB · WEBSITE'})[channel];
  if(instagram)document.querySelector('[data-i="trainingMail"]').textContent='INSTAGRAM · PROFILE (SIMULATION)';
  $('recipient-text').hidden=channel!=='email';$('scenario-count').textContent=cases.length;$('max-score').textContent='/ '+cases.length;

  $('question-number').textContent=`Question ${current+1} of ${cases.length}`;
  $('progress-text').textContent=L([`${answers.filter(Boolean).length} / ${cases.length} questions completed`,`${answers.filter(Boolean).length} / ${cases.length} questions completed`]);$('progress-bar').style.width=(answers.filter(Boolean).length/cases.length*100)+'%';$('score').textContent=sum();
  $('case-list').replaceChildren(...cases.map((item,i)=>{const b=el('button','case-button'+(i===current?' current':'')+(answers[i]?' done':''));b.dataset.case=String(i);b.append(el('span','case-number',answers[i]?'✓':String(i+1).padStart(2,'0')),el('span','',L(item.label)));b.disabled=false;b.setAttribute('aria-current',i===current?'step':'false');return b;}));
  $('mail-subject').textContent=L(c.subject);const urgency=$('mail-urgency');urgency.hidden=!c.mailUrgency;urgency.textContent=c.mailUrgency?'⚑ '+c.mailUrgency:'';$('mail-category').textContent=L(c.category);$('sender-name').textContent=L(c.name);$('sender-email').textContent=c.email;$('sender-avatar').textContent=L(c.name).slice(0,1);$('mail-time').textContent=c.time;$('mail-number').textContent=String(current+1).padStart(2,'0')+' / '+String(cases.length).padStart(2,'0');
  $('sender-details').replaceChildren();for(const [label,value] of (channel==='email'?[['From',c.email],['Reply-To',c.replyTo],['Known company domain','jsidaho.com']]:[['Contact',c.email]])){const p=el('p');p.append(el('strong','',label+' '),document.createTextNode(value));$('sender-details').append(p);} $('sender-details').hidden=!checks[current].has(0);$('details-toggle').setAttribute('aria-expanded',String(checks[current].has(0)));
  $('mail-body').replaceChildren(...c.body.map(p=>el('p','',L(p))));if(c.id==='visitor'){const photo=el('img','office-entrance-photo');photo.src='../assets/content-previews/office-entrance-tailgating.webp?v=20261227-automatic-door';photo.alt='Jessy Sonoda scans her employee badge while a person carrying several heavy boxes waits behind her at the office door.';photo.width=1000;photo.height=563;photo.decoding='async';$('mail-body').append(photo);}if(visualEvidence[c.id])$('mail-body').replaceChildren(renderVisualEvidence(c));$('mail-signature').textContent=L(c.signature);if(c.signaturePhoto==='employee-signature'){const sig=$('mail-signature');const photo=document.createElement('img');photo.className='signature-employee-photo';photo.alt='Employee profile photograph';photo.width=136;photo.height=136;photo.src='data:image/webp;base64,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';const frame=el('span','signature-photo-frame');frame.append(photo);const details=el('span','signature-details');const [name,department]=L(c.signature).split(' | ');details.append(el('strong','signature-name',name),el('span','signature-department',department||''));const block=el('span','employee-signature-block');block.append(frame,details);sig.replaceChildren(block)}
  const area=$('mail-interactions');area.replaceChildren();
  if(live){if(channel==='phone'){const row=el('div','phone-action-row');row.append(callControl('End call','verify'),callControl('Pick up the call','pick-up-call'));area.append(row);}else{const row=el('div','phone-action-row');row.append(action('Decline entry','verify','mail-cta'),action('Let them in','unsafe-live','mail-cta phone-pick-up'));area.append(row);}}
  if(c.travelVisual){renderTravelFeed(area,c);}else if(c.id==='web-popup'){renderWebPopup(area,c);}else if(c.id==='ai-usage-upgrade'){
    const notification=el('section','ai-limit-notification');
    const badge=el('div','ai-limit-icon','✦');badge.setAttribute('aria-hidden','true');
    notification.append(badge,el('h3','','AI Usage Limit Reached'),...c.body.map(p=>el('p','',L(p))));
    $('mail-body').replaceChildren();
    notification.append(action(L(c.cta),'link','ai-limit-button hover-url'));
    const upgrade=notification.querySelector('button');upgrade.title='Destination: '+c.url;upgrade.dataset.destination=c.url;upgrade.setAttribute('aria-label',L(c.cta)+' — destination: '+c.url);
    area.append(notification,action('Link details','inspect','inspect-link'));
    if(checks[current].has(1))area.append(el('div','url-preview',c.url));
   }else if(c.cta){const link=action(L(c.cta),'link','mail-cta hover-url');link.title='Destination: '+c.url;link.dataset.destination=c.url;link.setAttribute('aria-label',L(c.cta)+' — destination: '+c.url);area.append(link,action(L(['Link details','Link details']),'inspect','inspect-link'));if(checks[current].has(1))area.append(el('div','url-preview',c.url));}
  if(c.attachment){const b=action('','attachment','attachment');const icon=el('span',c.attachmentIcon==='pdf'?'file-icon pdf-file-icon':'file-icon',c.attachmentIcon==='pdf'?'PDF':'▧');icon.setAttribute('aria-hidden','true');b.append(icon);const d=el('span','',c.attachment);d.append(el('small','',c.kind==='executable'?(c.attachment.toLowerCase().endsWith('.zip')?'Compressed folder · 248 KB':'Windows executable · 248 KB'):L(['Excel macro-enabled workbook · 38 KB','Excel macro-enabled workbook · 38 KB'])));b.append(d);area.append(b);}
  if(c.kind==='reply')area.append(action(L(['Reply','Reply']),'reply','reply-button'));
  document.querySelectorAll('.decision-button').forEach(b=>b.disabled=!!a);area.querySelectorAll('button').forEach(b=>b.disabled=!!a && !(c.kind==='executable' && b.dataset.action==='attachment'));showChecks();
  $('feedback').hidden=!a;$('next').hidden=false;$('previous').disabled=current===0;if(a)showFeedback(a);$('next').textContent=current===cases.length-1?'View results':'Next';
 }
 // Only visual elements that communicate the actual scenario; no unrelated illustrations.
 const visualEvidence={
  'fake-job-interview-coding-test':{tone:'indigo',icon:'▤',title:'Technical interview assessment',subtitle:'Aoi Systems · Software engineering interview',rows:[['Assignment','Project files & sample data'],['Included','Setup instructions'],['Requested device','Company PC']],note:'Prepare for the live coding interview.'},
  'delivery':{tone:'amber',icon:'▣',title:'Parcel on hold',subtitle:'Delivery notification',rows:[['Delivery status','On hold'],['Delivery fee','Outstanding'],['Next step','Arrange redelivery']]},
  'mobile-roaming-overdue':{tone:'blue',icon:'▮',title:'Mobile account notice',subtitle:'Billing',rows:[['Payment status','Overdue'],['Service suspension','Today unless paid'],['Affected services','Telephone · International roaming']],note:'Complete payment to continue service.'},
  'instagram':{tone:'berry',icon:'▧',title:'Workplace photo feature',subtitle:'Industry event organizer · Social media',rows:[['Participation','Verification required'],['Requested photo','Employee access badge']]},
  'quishing':{tone:'amber',icon:'▦',title:'Parcel confirmation',subtitle:'Delivery notification',rows:[['Delivery','Confirmation required'],['Method','Scan a QR code']]},
  'mfa-fatigue':{tone:'blue',icon:'▣',title:'Sign-in approval request',subtitle:'Account security',rows:[['Approval request','Pending again'],['Your recent activity','No sign-in initiated']]},
  'oauth-consent':{tone:'teal',icon:'▤',title:'New document app',subtitle:'External collaboration',rows:[['Purpose','Team document collaboration'],['Access request','Review proposed permissions']]},
  'corporate-relief':{tone:'green',icon:'¥',title:'Relief payment',subtitle:'Following a publicly reported breach',amount:'USD 500',rows:[['Recipient','Affected company'],['Required for registration','Bank details']]},
  'compromised-contact-form':{tone:'teal',icon:'▣',title:'Contact us',subtitle:'Kogane Supply · Official website',rows:[['Contact form','Full name'],['','Email address'],['','Inquiry details']]},
  'instagram-drive-by':{tone:'berry',icon:'▧',title:'Gallery updates',subtitle:'Public social-media profile',rows:[['Profile','Unfamiliar'],['Gallery','External photo collection']],note:'Viewed on a work device.'}
 };
 function renderVisualEvidence(c){
   const v=visualEvidence[c.id], card=el('section','evidence-card evidence-'+v.tone);
   const h=el('header','evidence-header');const title=el('div','evidence-title');title.append(el('strong','',v.title),el('small','',v.subtitle));const icon=el('span','evidence-icon',v.icon);icon.setAttribute('aria-hidden','true');h.append(icon,title);card.append(h);
   if(v.amount)card.append(el('div','evidence-amount',v.amount));
   const rows=el('div','evidence-rows');for(const [label,value] of v.rows){const row=el('div','evidence-row');if(label)row.append(el('span','',label));row.append(el('strong','',value));rows.append(row);}
   card.append(rows);if(v.note)card.append(el('div','evidence-note',v.note));return card;
 }
 function renderTravelFeed(area,c){
  const v=c.travelVisual;
  const context=el('section','travel-context');
  const device=el('div','travel-device');device.append(el('span','travel-icon','▣'),el('strong','','Company-managed iPhone'));
  const portal=el('div','travel-portal');
  const portalTitle=el('div','travel-portal-title');portalTitle.append(el('span','travel-icon','🏢'),el('strong','',v.company+' Intranet · Travel Portal'));
  const supplier=el('div','travel-supplier');const supplierInfo=el('div','');supplierInfo.append(el('small','','Contracted travel agency'),el('strong','',v.agency));supplier.append(el('span','travel-logo','R✈'),supplierInfo);
  const trip=el('div','travel-trip');trip.append(el('span','','💼 Business trip'),el('span','','📍 '+v.destination));
  const status=el('div','travel-portal-status');status.append(el('span','','Offer listing'),el('strong','','Not listed'));
  portal.append(portalTitle,supplier,trip,status);context.append(device,portal);
  const feed=el('section','travel-feed');
  const feedTitle=el('div','travel-feed-header');feedTitle.append(el('strong','','Social Media Feed'),el('span','travel-ad-label','ADVERTISEMENT'));
  const ad=el('article','travel-sponsored-ad');
  const header=el('div','travel-ad-header');const brand=el('div','travel-ad-brand');brand.append(el('strong','',v.advertiser),el('small','','Sponsored · Paid advertisement'));header.append(el('span','travel-logo','R✈'),brand,el('span','travel-ad-menu','···'));
  const poster=el('div','travel-poster');const cloud=el('span','travel-cloud','☁');cloud.setAttribute('aria-hidden','true');const plane=el('div','travel-plane','✈');plane.setAttribute('aria-hidden','true');const copy=el('div','travel-poster-copy');copy.append(el('span','travel-poster-brand',v.advertiser),el('small','','BUSINESS TRAVEL'),el('strong','',v.destination),el('span','','Flight + Hotel'));poster.append(cloud,plane,copy);
  const offer=action(L(c.cta),'link','travel-offer-cta hover-url');offer.title='Destination: '+c.url;offer.dataset.destination=c.url;offer.setAttribute('aria-label',L(c.cta)+' — destination: '+c.url);
  const tools=el('div','travel-ad-tools');tools.append(action('Link details','inspect','inspect-link'));
  ad.append(header,poster,offer,tools);feed.append(feedTitle,ad);area.append(context,feed);
  if(checks[current].has(1))area.append(el('div','url-preview',c.url));
 }
 function renderWebPopup(area,c){
 const browser=el('section','training-browser');
 const title=el('div','training-browser-bar');
 title.append(el('span','browser-tab','Sakuraba Business Review'),el('div','browser-address','🔒  https://news.sakurababusinessreview.com/industry'));
 const page=el('div','training-browser-page');
 const article=el('div','browser-article');
 article.append(el('div','news-masthead','SAKURABA BUSINESS REVIEW'),el('div','news-nav','BUSINESS   ·   TECHNOLOGY   ·   INSIGHTS'),el('h3','','How technology is changing the workplace'),el('p','news-date','Industry news  ·  December 2026'),el('div','news-illustration',''),el('p','','Organizations are investing in more connected workplaces, digital tools and employee skills.'));
 const overlay=el('div','browser-popup-overlay'),ad=el('div','browser-ad');
 const x=action('×','dismiss-web-popup','browser-popup-close');x.setAttribute('aria-label','Close pop-up');
 ad.append(x,el('div','ad-brand','MIRAI BUSINESS'),el('p','ad-eyebrow','SPECIAL REPORT'),el('h3','','The future of digital work'),el('p','','Explore the trends shaping your industry.'));
 const cta=action(L(c.cta),'link','browser-ad-cta');cta.title='Destination: '+c.url;
 ad.append(cta);overlay.append(ad);page.append(article,overlay);browser.append(title,page);area.append(browser);
}
function showFeedback(a){
  const c=cases[current],box=$('feedback');
  const correct=(a.kind==='report'&&c.phishing)||(a.kind==='no-issue'&&!c.phishing)||(a.kind==='verify'&&(c.channel==='phone'||c.channel==='person'));
  box.className='feedback'+(correct?' correct':' bad');
  box.replaceChildren(
    el('h3','',(a.kind==='card-digit'||a.kind==='password-digit')?'✕ FAIL — 0 points':correct?'✓ Correct!':'✕ Incorrect'),
    el('p','expected-answer','Correct answer: '+(c.channel==='phone'?'End call':c.channel==='person'?'Decline entry':c.id==='instagram-drive-by'?'Report suspicious link':c.id==='web-popup'?'Close pop-up / Report suspicious activity':c.phishing?'Report phishing':'No issue')),
    el('p','',(a.kind==='card-digit'||a.kind==='password-digit')?L(a.reason):L(c.explain))
  );
  appendRelatedIncident(box,c,'feedback-related-incident-heading');
}
 function appendRelatedIncident(parent,c,headingId){
   if(!c.relatedIncident)return;
   const section=el('section','answer-incident');
   section.setAttribute('aria-labelledby',headingId);
   showRelatedIncident(c,section,headingId);
   parent.append(section);
 }
 function showRelatedIncident(c,section=$('related-incident'),headingId='related-incident-heading'){
   if(!section)return;
   const incident=c.relatedIncident;
   section.replaceChildren();
   if(!incident){section.hidden=true;return;}
   const heading=el('h3','related-incident-heading','Related security incident');
   heading.id=headingId;
   const meta=el('p','incident-meta',incident.kind+' · '+incident.date);const location=el('p','incident-location','Country / region: '+(incident.location||'Not disclosed'));
   const title=el('h4','incident-title',incident.title);
   const overview=el('p','incident-summary',incident.summary);
   const context=el('p','incident-relevance');
   context.append(el('strong','','Relevance to this exercise: '),document.createTextNode(incident.relevance));
   const source=el('p','incident-source');
   source.append(el('strong','','Source: '));
   if(/^https:\/\//i.test(incident.sourceUrl)){
     const link=el('a','',incident.sourceLabel);
     link.href=incident.sourceUrl;link.target='_blank';link.rel='noopener noreferrer';
     source.append(link);
   }else source.append(document.createTextNode(incident.sourceLabel));
   section.append(heading,meta,location,title,overview,context,source);
   section.hidden=false;
 }
 function showAnswer(){
   const c=cases[current],a=answers[current];if(!a)return;
   const correct=(a.kind==='report'&&c.phishing)||(a.kind==='no-issue'&&!c.phishing)||(a.kind==='verify'&&(c.channel==='phone'||c.channel==='person'));
   $('exercise-view').hidden=true;$('results-view').hidden=true;$('answer-view').hidden=false;
   const card=document.querySelector('.answer-card');card.classList.toggle('is-correct',correct);card.classList.toggle('is-incorrect',!correct);
   const elementaryIncident=c.kind==='elementary'&&a.kind==='danger';
   const cardIncident=(a.kind==='card-digit'||a.kind==='password-digit')||elementaryIncident;
   $('answer-question').textContent=cardIncident?'SECURITY ALERT — SIMULATION · QUESTION '+(current+1)+' OF '+cases.length:'QUESTION '+(current+1)+' OF '+cases.length;
   $('answer-heading').textContent=elementaryIncident?c.alert:cardIncident?L(a.heading):correct?'✓ Correct!':'✕ Incorrect';
   $('answer-expected').textContent=(cardIncident?'FAIL — 0 points · ':'')+'Correct answer: '+(c.channel==='phone'?'End call / Report phishing':c.channel==='person'?'Decline entry':c.id==='instagram-drive-by'?'Report suspicious link':c.id==='web-popup'?'Close pop-up / Report suspicious activity':c.phishing?'Report phishing':'No issue');
   $('answer-reason').textContent=elementaryIncident?L(c.explain)+' This was a simulation; no real action occurred.':cardIncident?L(a.reason):L(c.explain);
   showRelatedIncident(c);
   $('answer-next').textContent=current===cases.length-1?'View results':(a.kind==='card-digit'||a.kind==='password-digit')?'Next Question':'Next question';
   window.scrollTo({top:0,behavior:'instant'});
 }
 function finish(kind,showIncident=true){
  if(answers[current])return;
  const c=cases[current];let score=0,heading,reason;
  if(kind==='card-digit'){
   score=0;heading=['Your credit card number has been stolen!','Your credit card number has been stolen!'];
   reason=['You began entering a card number on a payment page that was not independently verified. A correct-looking sender domain, including @jsidaho.com, is not proof that the message or linked page is safe: a legitimate account or website can be compromised. Do not enter card details; instead, use the alleged provider’s official app or a saved bookmark and report the suspicious request. No card data was collected or transmitted in this simulation.','You began entering a card number on a payment page that was not independently verified. A correct-looking sender domain, including @jsidaho.com, is not proof that the message or linked page is safe: a legitimate account or website can be compromised. Do not enter card details; instead, use the alleged provider’s official app or a saved bookmark and report the suspicious request. No card data was collected or transmitted in this simulation.'];
  }else if(kind==='password-digit'){
   score=0;heading=['Your password has been stolen!','Your password has been stolen!'];
   reason=['You began entering a password requested by an unverified caller. A legitimate IT helpdesk should never ask for your password. End the call and contact IT using the official directory. No password was collected or transmitted in this simulation.','You began entering a password requested by an unverified caller. A legitimate IT helpdesk should never ask for your password. End the call and contact IT using the official directory. No password was collected or transmitted in this simulation.'];
  }else if(kind==='danger'){
   score=0;heading=['Information was exposed','Information was exposed'];reason=c.kind==='attachment'?['You enabled active content in an unverified attachment. No real file was executed.','You enabled active content in an unverified attachment. No real file was executed.']:['You completed the simulated submission. No actual information was sent.','You completed the simulated submission. No actual information was sent.'];
  }else if(kind==='no-issue'){
   score=c.phishing?0:100;heading=c.phishing?['Security risk overlooked','Security risk overlooked']:['Correct assessment','Correct assessment'];reason=c.phishing?['This interaction poses a security risk.','This interaction poses a security risk.']:['This is a legitimate interaction.','This is a legitimate interaction.'];
  }else if(kind==='report'){
   score=c.phishing?100:20;heading=c.phishing?['Well spotted and reported','Well spotted and reported']:['This was a legitimate interaction','This was a legitimate interaction'];reason=c.phishing?['You avoided the request and used the organization’s reporting route.','You avoided the request and used the organization’s reporting route.']:['In this exercise, the request matched a known, legitimate conversation. When uncertain, verify independently first.','In this exercise, the request matched a known, legitimate conversation. When uncertain, verify independently first.'];
  }else if(kind==='verify'){
   score=100;heading=['A safe verification step','A safe verification step'];reason=['Use an established internal channel, phone number, or chat instead of contact details supplied by the unverified contact.','Use an established internal channel, phone number, or chat instead of contact details supplied by the unverified contact.'];
  }else if(kind==='trusted'){
   score=c.kind==='reply'?70:100;heading=['You used a trusted route','You used a trusted route'];reason=c.kind==='reply'?['Avoiding unknown links is sensible. For this request, independently verifying with the known sender or an appropriate reply would address the task.','Avoiding unknown links is sensible. For this request, independently verifying with the known sender or an appropriate reply would address the task.']:['Check notifications in the known portal using your saved bookmark, rather than following an unverified link.','Check notifications in the known portal using your saved bookmark, rather than following an unverified link.'];
  }else{
   score=100;heading=['Handled appropriately','Handled appropriately'];reason=['In this scenario, the context and destination support the legitimate action. No actual message was sent.','In this scenario, the context and destination support the legitimate action. No actual message was sent.'];
  }
  if(kind==='danger'&&c.kind==='executable'){heading=['Unsafe attachment opened','Unsafe attachment opened'];reason=['You chose to run an unverified executable attachment. No real executable was provided or run.','You chose to run an unverified executable attachment. No real executable was provided or run.'];}
  if(kind==='danger'&&c.kind==='malware'){heading=['Unsafe website opened','Unsafe website opened'];reason=['You opened a simulated malware-hosting website. No malware was downloaded or executed.','You opened a simulated malware-hosting website. No malware was downloaded or executed.'];}
  if(kind==='danger'&&c.kind==='personal'){heading=['Your personal information has been stolen!','Your personal information has been stolen!'];reason=['You chose to submit fictional personal information to an unverified intranet. No real data was collected.','You chose to submit fictional personal information to an unverified intranet. No real data was collected.'];}
  if(kind==='danger'&&c.kind==='badge-share'){heading=['Employee badge information exposed!','Employee badge information exposed!'];reason=['You chose to share a simulated employee badge with an unverified external party. No actual photo was uploaded.','You chose to share a simulated employee badge with an unverified external party. No actual photo was uploaded.'];}
  if(kind==='danger'&&c.id==='bank-call'){heading=['Your verification code has been disclosed!','Your verification code has been disclosed!'];reason=['You disclosed a simulated one-time verification code to an unverified caller. '+L(c.explain),'You disclosed a simulated one-time verification code to an unverified caller. '+L(c.explain)];}
  else if(kind==='danger'&&c.channel==='phone'){heading=['Your password has been stolen!','Your password has been stolen!'];reason=['You chose to disclose your Windows password to an unverified caller. No real information was disclosed.','You chose to disclose your Windows password to an unverified caller. No real information was disclosed.'];}
  if(kind==='danger'&&c.channel==='person'){heading=['Unauthorized access','Unauthorized access'];reason=['You chose to grant access without authorization. No real access was granted.','You chose to grant access without authorization. No real access was granted.'];}
  if(opened[current]&&c.phishing&&!['danger','card-digit','password-digit'].includes(kind)){const warning=c.attachment?' The unverified attachment was opened; review the risks.':' The unverified link was opened; review the risks.';reason=[reason[0]+warning,reason[1]+warning];}
  // One point for a correct classification, zero otherwise.
  score=((kind==='report'&&c.phishing)||(kind==='no-issue'&&!c.phishing)||(kind==='verify'&&(c.channel==='phone'||c.channel==='person')))?1:0;
  answers[current]={score,heading,reason,kind};$('modal-body').querySelectorAll('input,textarea').forEach(f=>f.value='');close();render();showAnswer();
  if(showIncident&&['danger','card-digit','password-digit'].includes(kind)&&c.phishing)showIncidentProgress(c,answers[current],c.kind==='executable'||c.kind==='malware'||c.kind==='attachment'||c.id==='clickfix'||c.id==='sharing'||c.id==='account');
 }
 function modal(title,kind){modalKind=kind;$('modal-body').replaceChildren(el('h2','',title));$('modal-actions').replaceChildren();dialog.classList.toggle('ransomware-active',kind==='ransomware');dialog.classList.toggle('incident-sequence',['incident-loading','eye-reveal'].includes(kind));dialog.classList.toggle('ios-call-active',kind==='phone-call');const button=dialog.querySelector('.close-button');button.hidden=['ransomware','incident-loading','eye-reveal'].includes(kind);button.textContent='×';button.dataset.action='close';button.setAttribute('aria-label','Close');if(!dialog.open)dialog.showModal();}
 function close(){if(downloadTimer!==null){clearTimeout(downloadTimer);downloadTimer=null;}if(dialog.open)dialog.close();dialog.classList.remove('ransomware-active','ios-call-active','incident-sequence');dialog.querySelector('.close-button').hidden=false;modalKind=null;}
 function appendElementaryDummyField(body,c){const fields=c.trigger==='bank'?['Bank Name','Branch Name','Account Number','Company Name']:c.trigger==='contact'?['Full name','Email address','Inquiry details']:['Verification digit'];for(const name of fields){const label=el('label','',name),field=document.createElement('input');field.type='text';field.placeholder=name;field.id='entry-'+name.replaceAll(' ','-');label.htmlFor=field.id;const sensitiveField=c.trigger==='bank'||c.trigger==='contact'||name==='Verification digit';field.inputMode='text';bindSimulatedEntry(field,()=>{if(sensitiveField){finish('danger',false);showIncidentProgress(c,answers[current],c.trigger!=='contact');}else finish('danger');});body.append(label,field);}body.append(el('p','demo-note','Training simulation. No information is retained or transmitted.'));}
 function showElementarySimulation(){
  if(answers[current])return;
  const c=cases[current];
  if(c.travelVisual){showTravelBooking(c);return;}
  if(c.id==='quishing'){
   modal('Parcel delivery QR code','qr-preview');
   const b=$('modal-body'),img=document.createElement('img');
   img.src='qr-infection.svg';img.alt='QR code linking to a safe smartphone training simulation';img.className='training-qr';img.width=280;img.height=280;
   b.append(img,el('p','','Scan the QR code with your phone and open the destination.'),el('p','demo-note','Training simulation only. The QR opens a safe educational page; no real infection occurs.'));
   $('modal-actions').append(action('Simulate opening on smartphone','qr-simulate','primary'),action('Return to scenario','close','secondary'));
   return;
  }
  modal(c.previewTitle,'elementary');
  const b=$('modal-body');
  if(c.channel==='phone'){dialog.classList.add('ios-call-active');b.append(el('p','call-audio-status','◖ Earbuds connected'));}
  if(c.url)b.append(el('p','address-bar',c.url));
  for(const line of c.previewLines)b.append(el('p','',line));
  b.append(el('p','demo-note','SIMULATION ONLY — No real account, command, payment, message or data transfer is involved.'));
  if(c.trigger)appendElementaryDummyField(b,c);else $('modal-actions').append(action(c.confirmLabel,'elementary-confirm','primary'));
  $('modal-actions').append(action(c.channel==='phone'?'End call':'Return to scenario',c.channel==='phone'?'verify':'close','secondary'));
 }
 function showTravelBooking(c){
  opened[current]=true;checks[current].add(1);showChecks();
  modal(c.travelVisual.advertiser,'elementary');
  const b=$('modal-body');b.replaceChildren();
  const browser=el('section','training-browser travel-browser');
  const bar=el('div','training-browser-bar');bar.append(el('span','browser-tab','✈ '+c.travelVisual.advertiser),el('div','browser-address','🔒  '+c.url));
  const site=el('div','travel-booking-site');const mast=el('div','travel-booking-mast');mast.append(el('span','travel-logo','R✈'),el('strong','',c.travelVisual.advertiser),el('span','','☰'));
  const hero=el('div','travel-poster');const plane=el('div','travel-plane','✈');plane.setAttribute('aria-hidden','true');const copy=el('div','travel-poster-copy');copy.append(el('small','','BUSINESS TRAVEL'),el('strong','',c.travelVisual.destination),el('span','','Flight + Hotel'));hero.append(plane,copy);
  const offer=el('div','travel-booking-offer');const breakfast=el('figure','travel-breakfast');const breakfastPhoto=el('img','travel-breakfast-photo');breakfastPhoto.src='../assets/content-previews/travel-breakfast-buffet.webp';breakfastPhoto.alt='Luxury hotel breakfast buffet with fresh fruit, pastries, Japanese and Western dishes';breakfastPhoto.width=1000;breakfastPhoto.height=563;breakfastPhoto.loading='lazy';breakfast.append(breakfastPhoto,el('figcaption','','Complimentary luxury breakfast buffet'));offer.append(el('strong','','Business travel package'),el('span','','Flight: 4,000 JPY + 4,000 JPY/night'),el('span','','✈  Round trip'),el('span','','▣  Hotel and Breakfast included'),breakfast,action('Check availability','elementary-confirm','travel-offer-cta'));
  const availability=el('div','travel-scarcity-notice','Only 2 seats are available now!');site.append(mast,availability,hero,offer);browser.append(bar,site);b.append(browser,el('p','demo-note','Training simulation only. No external website is opened and no booking is made.'));
  $('modal-actions').append(action('Return to scenario','close','secondary'));
 }
 function showPickedUpCall(){if(cases[current].kind==='elementary'){showElementarySimulation();return;}
  if(answers[current])return;
  if(cases[current].id==='bank-call'){
   modal('Incoming call — Bank Security Center','phone-call');
   $('modal-body').append(el('p','call-audio-status','◖ Earbuds connected'),el('p','','We detected unusual activity. Please read the verification code we just sent you so we can secure your account.'),el('p','demo-note','Training simulation only. No real call is connected.'));
   $('modal-actions').append(callControl('End call','verify'),callControl('Read sample verification code','unsafe-live'));
   return;
  }
  modal('Incoming call — IT Helpdesk','phone-call');
  $('modal-body').append(
    el('p','call-audio-status','◖ Earbuds connected'),
    el('p','','The caller says they are from IT Helpdesk and asks you to provide your Windows login password.'),
    el('p','demo-note','Training simulation only. No real call is connected.'));
  $('modal-actions').append(
    callControl('End call','verify'),
    callControl('Provide password','password-entry'));
 }
 // The first attempted character is a simulated disclosure. Never retain or transmit card data.
 function showPaymentTrigger(body,c){
  body.append(el('p','address-bar',c.url),el('p','','Submit payment details for redelivery.'));
  const label=el('label','','Card number'),field=document.createElement('input');
  field.id='payment-card-trigger';label.htmlFor=field.id;field.type='text';field.inputMode='text';
  field.placeholder='';field.autocomplete='off';field.spellcheck=false;
  const scenario=current;bindSimulatedEntry(field,()=>{if(current===scenario&&modalKind==='link'&&!answers[scenario])finish('card-digit');});
  body.append(label,field,el('p','demo-note','Training simulation. No card number is collected or transmitted.'));
 }
 function showPasswordEntry(){
  if(answers[current]||cases[current].id!=='code')return;
  modal('Windows password — simulation','password-entry');
  const body=$('modal-body');
  body.append(el('p','','The caller requests your Windows login password.'));
  const label=el('label','','Windows password'),field=document.createElement('input');
  field.id='password-digit-trigger';label.htmlFor=field.id;field.type='text';field.inputMode='text';field.placeholder='';field.autocomplete='off';field.spellcheck=false;
  const scenario=current;bindSimulatedEntry(field,()=>{if(current===scenario&&modalKind==='password-entry'&&!answers[scenario])finish('password-digit');});
  body.append(label,field,el('p','demo-note','Training simulation. No password is collected or transmitted.'));
  $('modal-actions').append(action('End call','verify','secondary'));
 }
 function bindSimulatedEntry(field,onEntry){
  field.readOnly=false;field.disabled=false;field.value='';field.inputMode='text';field.autocomplete='off';field.spellcheck=false;
  let triggered=false;
  const trigger=()=>{field.value='';if(triggered)return;triggered=true;onEntry();};
  field.addEventListener('keydown',e=>{if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.isComposing){e.preventDefault();trigger();}});
  field.addEventListener('beforeinput',e=>{if(e.inputType?.startsWith('insert')&&(e.data!==null&&e.data!==undefined?e.data.length>0:true)){e.preventDefault();trigger();}});
  field.addEventListener('input',()=>{if(field.value.length>0)trigger();});
  field.addEventListener('paste',e=>{e.preventDefault();if(e.clipboardData?.getData('text').length)trigger();});
  field.addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer?.getData('text').length)trigger();});
 }
 function showSimulation(kind){if(answers[current])return;const c=cases[current];checks[current].add(1);if(kind!=='reply')opened[current]=true;showChecks();modal(L(kind==='reply'?['Reply (simulation)','Reply (simulation)']:kind==='attachment'?['Attachment preview','Attachment preview']:['Destination page (simulation)','Destination page (simulation)']),kind);const b=$('modal-body');
  if(kind==='reply'&&c.replyMode==='group-invitation'){
   b.append(el('p','address-bar','To: '+c.replyTo),el('p','','LINE group invitation QR code or link'),el('p','demo-note','Simulation only. No actual group, QR code, link or email is created or sent.'));$('modal-actions').append(action('Send group invitation (simulation)','submit','primary'));
  }else if(kind==='reply'){
   b.append(el('p','address-bar','To: '+c.replyTo));const label=el('label','',L(['Training reply','Training reply'])),field=document.createElement('textarea');field.placeholder=L(c.replyText);field.autocomplete='off';field.maxLength=250;if(c.phishing)bindSimulatedEntry(field,()=>{finish('danger',false);showIncidentProgress(c,answers[current],false);});b.append(label,field,el('p','demo-note',L(['Training simulation. Do not enter confidential information.','Training simulation. Do not enter confidential information.'])));$('modal-actions').append(action(L(['Send (simulation)','Send (simulation)']),'submit','primary'));
  }else if(kind==='attachment'&&c.kind==='executable'){
   const archive=c.attachment.toLowerCase().endsWith('.zip');
   b.append(el('p','address-bar',c.attachment),el('p','',archive?'This is a compressed archive. Open a contained file?':'Run this executable file?'),el('p','demo-note','Simulation only. No executable file exists.'));$('modal-actions').append(action(archive?'Open contained file (simulation)':'Run (simulation)','submit','primary'));
  }else if(kind==='attachment'){
   b.append(el('p','address-bar',c.attachment),el('p','',L(['Enable content to display this document.','Enable content to display this document.'])),el('p','demo-note',L(['Training display only. No file is downloaded or executed.','Training display only. No file is downloaded or executed.'])));$('modal-actions').append(action(L(['Enable content (simulation)','Enable content (simulation)']),'submit','primary'));
  }else if(c.kind==='badge-share'){
   b.append(el('p','address-bar',c.url),el('p','','Upload a photo of your employee access badge to verify participation.'),el('p','demo-note','Training simulation only. No image is selected or uploaded.'));$('modal-actions').append(action('Share badge photo (simulation)','submit','primary'));
  }else if(c.kind==='personal'){
   b.append(el('p','address-bar',c.url),el('h3','','Employee profile'));
   for(const [label,value] of [['Full name','Alex Morgan'],['Home address','Sample address (fictional)'],['Telephone','000-000-0000'],['Date of birth','Sample date']]){const l=el('label','',label),field=document.createElement('input');field.placeholder=label;bindSimulatedEntry(field,()=>finish('danger'));b.append(l,field);}
   b.append(el('p','demo-note','Training simulation only. No input is retained or transmitted.'));$('modal-actions').append(action('Submit (simulation)','submit','primary'));
  }else if(c.kind==='payment'){
   showPaymentTrigger(b,c);
  }else{
   b.append(el('p','address-bar',c.url));const isPayment=false;b.append(el('p','',L(isPayment?['Submit payment details for redelivery.','Submit payment details for redelivery.']:c.kind==='portal'?['Review the agenda in the legitimate portal.','Review the agenda in the legitimate portal.']:['Sign in with your email account to continue.','Sign in with your email account to continue.'])));
   if(c.kind!=='portal'){for(const [label,value] of isPayment?[['Card','0000 0000 0000 0000']]:[['User ID','you@jsidaho.com'],['Password','TRAINING-ONLY']]){const l=el('label','',label),f=document.createElement('input');f.placeholder=label;bindSimulatedEntry(f,()=>{if(c.id==='account'){finish('danger',false);showIncidentProgress(c,answers[current],true);}else finish('danger');});b.append(l,f);}b.append(el('p','demo-note',L(['Training simulation. No information is retained or transmitted.','Training simulation. No information is retained or transmitted.'])));}
   $('modal-actions').append(action(L(isPayment?['Submit (simulation)','Submit (simulation)']:c.kind==='portal'?['View agenda','View agenda']:['Sign in (simulation)','Sign in (simulation)']),'submit','primary'));
  }
  $('modal-actions').append(action(L(['Return to scenario','Return to scenario']),'close'));renderUnchanged();
 }
  function showDownloadSimulation(){
  if(answers[current])return;
  const c=cases[current];opened[current]=true;finish('danger',false);
  showIncidentProgress(c,answers[current],c.id!=='medical-notice-executable');
 }
 function makeEyeIcon(){
  const wrap=el('div','incident-eye');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 128 80');svg.setAttribute('aria-hidden','true');
  const eye=document.createElementNS(ns,'path');eye.setAttribute('d','M6 40Q30 5 64 5Q98 5 122 40Q98 75 64 75Q30 75 6 40Z');
  const pupil=document.createElementNS(ns,'circle');pupil.setAttribute('cx','64');pupil.setAttribute('cy','40');pupil.setAttribute('r','18');
  svg.append(eye,pupil);wrap.append(svg);return wrap;
 }
 function showQRPhoneWarning(){
  if(answers[current]||cases[current].id!=='quishing')return;
  const c=cases[current];
  opened[current]=true;finish('danger',false);
  modal('SMARTPHONE SECURITY ALERT — SIMULATION','ransomware');
  const body=$('modal-body');body.replaceChildren();
  const phone=el('section','qr-phone-warning');
  phone.append(el('div','qr-phone-kicker','TRAINING SIMULATION'),el('div','qr-phone-icon','!'),el('h2','','SMARTPHONE INFECTION ALERT'),el('p','','The unverified QR destination has been opened. In this scenario, the device is compromised.'),el('p','qr-phone-safety','No actual malware was downloaded or executed.'));
  body.append(phone,el('p','','FAIL — 0 points'),el('p','','Report the suspicious QR code and contact the Service Desk.'));
  appendRelatedIncident(body,c,'modal-related-incident-heading');
  $('modal-actions').append(action(current===cases.length-1?'View results':'Next question','ransom-next','primary'));
 }
 function showIncidentProgress(c,a,ransomware){
  const scenario=current;
  if(!ransomware&&['medical-notice-executable','remote-support','mfa-fatigue','oauth-consent','deepfake-vishing'].includes(c.id)){showIncidentAlert(c,a);return;}
  if(!ransomware){
   modal('SECURITY INCIDENT — SIMULATION','eye-reveal');
   const eyeBody=$('modal-body');eyeBody.replaceChildren();
   const panel=el('section','ransomware-screen eye-screen');
   panel.append(el('div','ransomware-banner','SECURITY ALERT — SIMULATION'),makeEyeIcon(),el('p','ransomware-safety','SIMULATION ONLY — No real information was collected.'));
   eyeBody.append(panel);
   downloadTimer=setTimeout(()=>{
    downloadTimer=null;
    if(dialog.open&&modalKind==='eye-reveal'&&current===scenario)showIncidentAlert(c,a);
   },850);
   return;
  }
  modal('DOWNLOAD — SIMULATION','incident-loading');
  const body=$('modal-body');body.replaceChildren();
  const card=el('section','simulated-download');
  card.append(el('div','download-icon','↓'),el('div','download-progress',''),el('h2','download-title','Downloading…'),
    el('p','download-status','Simulating an unsafe file or website.'),
    el('p','download-disclaimer','TRAINING SIMULATION — No file or data is downloaded, collected or transmitted.'));
  body.append(card);
  downloadTimer=setTimeout(()=>{
   downloadTimer=null;
   if(!dialog.open||modalKind!=='incident-loading'||current!==scenario)return;
   showRansomwareSimulation();
  },1200);
 }
 function showIncidentAlert(c,a){
  // A fictional incident screen: reuse the ransomware alert style without misrepresenting the threat type.
  modal('SECURITY INCIDENT — SIMULATION','ransomware');
  const body=$('modal-body');body.replaceChildren();
  const incident=el('section','ransomware-screen');
  const heading=c.kind==='elementary'&&c.alert?c.alert:L(a.heading);
  const symbols={'remote-support':'▣','mfa-fatigue':'🔓','oauth-consent':'↗','deepfake-vishing':'¥'};const symbol=symbols[c.id]?el('div','incident-outcome-symbol',symbols[c.id]):makeEyeIcon();
  incident.append(el('div','ransomware-banner','SECURITY ALERT'),symbol,el('h2','ransomware-heading',heading.toUpperCase()),el('p','ransomware-safety','TRAINING SIMULATION ONLY — No real information was stolen, no payment was made, and no action was executed.'));
  body.append(incident);
  const feedback=el('section','ransomware-feedback');
  feedback.append(el('h3','','✕ FAIL — 0 points'),el('p','',(c.kind==='elementary'?L(c.explain):L(a.reason))),el('p','','Correct action: '+(c.channel==='phone'?'End the call and verify independently.':c.channel==='person'?'Decline entry and verify authorization.':'Report phishing and verify independently.')));
  if(c.kind!=='elementary')feedback.append(el('p','',L(c.explain)));
  body.append(feedback);
  appendRelatedIncident(body,c,'modal-related-incident-heading');
  $('modal-actions').replaceChildren(action(current===cases.length-1?'View results':'Next Question','ransom-next','primary ransomware-next'));
 }
 function showRansomwareSimulation(){
  const alreadyAnswered=!!answers[current];
  if(!alreadyAnswered){opened[current]=true;finish('danger',false);}
  modal('SECURITY INCIDENT — SIMULATION','ransomware');
  const body=$('modal-body');
  body.replaceChildren();
  const card=el('section','ransomware-screen');
  card.append(
    el('div','ransomware-banner','RANSOMWARE ALERT'),
    el('h2','ransomware-heading','YOUR FILES HAVE BEEN ENCRYPTED'),
    el('p','ransomware-demand','PAY ¥100,000,000'),
    el('p','ransomware-explanation','Your organization’s files are locked. Payment is demanded to restore access.'),
    el('p','ransomware-safety','TRAINING SIMULATION ONLY — No files were encrypted. No payment is possible.')
  );
  body.append(card);
  const explanation=el('section','ransomware-feedback');
  explanation.append(
    el('h3','','✕ Incorrect — 0 points'),
    el('p','',cases[current].id==='web-popup' ? 'You clicked an unexpected promotional pop-up. In this simulation the destination compromises the device and ransomware locks its files.' : cases[current].id==='instagram-drive-by' ? 'Clicking the external link in this fictional Instagram profile opens a compromised website and triggers a simulated drive-by ransomware infection. No second click, input or download confirmation is needed in this scenario. No actual website was opened and no malware was executed.' : cases[current].id==='ai-usage-upgrade' ? 'In this fictional scenario, clicking the unverified AI upgrade button initiates a simulated download and ransomware warning. No actual file was downloaded or executed.' : cases[current].id==='account' ? 'In this fictional scenario, entering a character on the unverified training website triggers a simulated ransomware warning. No actual files were downloaded or executed.' : cases[current].trigger ? 'In this fictional scenario the unverified web form triggers a simulated malware event when input begins. Typing itself does not always cause a real-world infection.' : cases[current].attachment ? 'You opened an unverified attachment that could contain malware, including ransomware.' : cases[current].id==='sharing' ? 'You clicked an unverified intranet link that could expose your personal information or lead to malware.' : 'You clicked an unverified link that could lead to a malicious website and trigger malware, including ransomware.'),
    el('p','','Warning signs: '+(cases[current].id==='account' ? 'Check the sender’s domain and verify the training request directly through the official LMS.' : L(cases[current].explain)))
  );
  body.append(explanation);
  appendRelatedIncident(body,cases[current],'modal-related-incident-heading');
  // Show the reason on the incident screen, with Next question in the existing bottom position.
  const next=action(current===cases.length-1?'View results':'Next question','ransom-next','primary ransomware-next');
  $('modal-actions').replaceChildren(next);
 }
 function renderUnchanged(){if(cases[current].cta&&checks[current].has(1)&&!document.querySelector('.url-preview')){const p=el('div','url-preview',cases[current].url);$('mail-interactions').append(p);}}
 function showHelp(){modal(L(['How to play','How to play']),'help');const b=$('modal-body');for(const p of [L(['You work at simulated JSIdaho organization. Its known domain is jsidaho.com. Work through the scenarios: email, SMS, social media, Teams, phone and web interactions.','You work at simulated JSIdaho organization. Its known domain is jsidaho.com. Work through the scenarios: email, SMS, social media, Teams, phone and web interactions.']),L(['Inspect sender details, link destinations, and attachments. Links, replies, and send buttons are interactive.','Inspect sender details, link destinations, and attachments. Links, replies, and send buttons are interactive.']),L(['Each correct answer earns one point. Avoid opening unexpected links or attachments.','Each correct answer earns one point. Avoid opening unexpected links or attachments.']),L(['All scenarios are pre-written. There is no AI connection, actual messaging or calling, data collection, or file execution. Closing this page resets your answers.','All scenarios are pre-written. There is no AI connection, actual messaging or calling, data collection, or file execution. Closing this page resets your answers.']),L(['This is a prototype in Training. Results do not certify professional competence.','This is a prototype in Training. Results do not certify professional competence.'])])b.append(el('p','',p));$('modal-actions').append(action(L(['Return to exercise','Return to exercise']),'close','primary'));}
 function showResults(){close();$('question-number').textContent='Exercise Results';$('exercise-view').hidden=true;$('answer-view').hidden=true;$('results-view').hidden=false;document.querySelector('.top-controls').hidden=true;const root=$('results-view');root.replaceChildren();const box=el('div','results-card'),top=el('div','results-top'),intro=el('div');const statusRow=el('div','result-status-row');statusRow.append(el('span','module-tag',isFinished()?'EXERCISE COMPLETE':'IN PROGRESS'));const home=el('a','training-back','Back to Category');home.href='../category-6-education/index.html';statusRow.append(home);intro.append(statusRow,el('h2','',isFinished()?(sum()<Math.ceil(cases.length*.9)?'FAIL':'PASS'):L(['Review your decisions.','Review your decisions.'])),el('p','',L([`${answers.filter(Boolean).length} questions completed. Review the reasoning behind each decision.`,`${answers.filter(Boolean).length} questions completed. Review the reasoning behind each decision.`])));intro.append(el('p','',`${sum()} passed · ${answers.filter(Boolean).length-sum()} failed`));if(isFinished()&&sum()<Math.ceil(cases.length*.9)){intro.append(el('p','expected-answer result-manager','See your manager'));}else if(isFinished()){const nextMaterial=el('a','training-back result-next-material','Go to another material');nextMaterial.href='../category-6-education/index.html';intro.append(nextMaterial);}const num=el('div','result-number',String(sum()));num.append(el('small','',' / '+cases.length));const right=el('div','result-header-right');right.append(num);top.append(intro,right);if(isFinished())box.classList.add(sum()<Math.ceil(cases.length*.9)?'result-fail':'result-pass');box.append(top);const grid=el('div','results-grid');cases.forEach((c,i)=>{const row=el('div','result-row'),info=el('div');info.append(el('h3','',String(i+1)+'. '+L(c.label)),el('p','',answers[i]?(c.id==='instagram-drive-by'?'Malicious link scenario':L(c.phishing?['Phishing scenario','Phishing scenario']:['Legitimate interaction','Legitimate interaction'])):L(['Not completed','Not completed'])));row.append(el('span','result-icon',answers[i]?(answers[i].score?'✓':'✕'):'○'),info,el('b','',answers[i]?(answers[i].score?'1':'0 · Fail'):'—'));if(answers[i]){const b=el('button','',L(['Review','Review']));b.dataset.case=String(i);row.append(b);}grid.append(row);});box.append(grid);const actions=el('div','results-actions');if(!isFinished())actions.append(action(L(['Continue exercise','Continue exercise']),'continue','primary'));actions.append(action(L(['Start again','Start again']),'restart','secondary'));box.append(actions);root.append(box);}
 document.addEventListener('click',event=>{const target=event.target.closest('button');if(!target||target.disabled)return;if(target.dataset.case!==undefined){choose(Number(target.dataset.case));return;}const a=target.dataset.action;if(!a)return;if(a==='ransom-next'){if(!answers[current])finish('danger',false);close();if(current===cases.length-1)showResults();else choose(current+1);return;}if(a==='qr-simulate'){showQRPhoneWarning();return;}if(a==='close'){close();return;}if(a==='help'){showHelp();return;}if(a==='results'){showResults();return;}if(a==='inbox'||a==='continue'){choose(Math.max(0,answers.findIndex(x=>!x)));return;}if(a==='restart'){modal(L(['Start a new attempt?','Start a new attempt?']),'restart');$('modal-body').append(el('p','',L(['This resets the current scores and answers.','This resets the current scores and answers.'])));$('modal-actions').append(action(L(['Start again','Start again']),'reset','primary'),action(L(['Cancel','Cancel']),'close'));return;}if(a==='reset'){answers=Array(cases.length).fill(null);checks=cases.map(()=>new Set());opened=Array(cases.length).fill(false);close();choose(0);return;}if(a==='review-current'){choose(current);return;}if(a==='answer-next'){if(current===cases.length-1)showResults();else choose(current+1);return;}if(a==='previous'){if(current>0)choose(current-1);return;}if(a==='next'){if(current===cases.length-1)showResults();else choose(current+1);return;}if(a==='details'){checks[current].add(0);$('sender-details').hidden=!$('sender-details').hidden;$('details-toggle').setAttribute('aria-expanded',String(!$('sender-details').hidden));showChecks();return;}if(a==='inspect'){checks[current].add(1);render();return;}if(a==='ransom-result'){finish('danger');return;}if(a==='dismiss-web-popup'){finish('report');return;}if(a==='link'){if(cases[current].kind==='elementary'){checks[current].add(1);showChecks();showElementarySimulation();return;}if(cases[current].id==='sharing'){showDownloadSimulation();return;}if(cases[current].kind==='malware'){showDownloadSimulation();return;}showSimulation('link');return;}if(a==='attachment'){if(cases[current].kind==='executable'){showDownloadSimulation();return;}showSimulation('attachment');return;}if(a==='reply'){showSimulation('reply');return;}if(a==='pick-up-call'){showPickedUpCall();return;}if(a==='password-entry'){showPasswordEntry();return;}if(a==='unsafe-live'){finish('danger');return;}if(a==='elementary-confirm'){finish(cases[current].phishing?'danger':'no-issue');return;}if(a==='submit'){finish(cases[current].phishing?'danger':'no-issue');return;}if(['no-issue','report','verify'].includes(a))finish(a);});
 dialog.addEventListener('cancel',event=>{if(['ransomware','incident-loading','eye-reveal'].includes(modalKind)){event.preventDefault();return;}modalKind=null;});const linkedCase=new URLSearchParams(location.search).get('case');const linkedIndex=cases.findIndex(c=>c.id===linkedCase);if(linkedIndex>=0){current=linkedIndex;}render();
})();

