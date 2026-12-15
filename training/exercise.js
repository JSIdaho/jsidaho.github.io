(() => {
 'use strict';
 const cases=window.EXERCISE_CASES, $=id=>document.getElementById(id), dialog=$('modal');
 const text={workspace:['YOUR WORKSPACE','YOUR WORKSPACE'],inbox:['Inbox','Inbox'],results:['Results','Results'],scenarios:['SCENARIOS','SCENARIOS'],help:['How to play & about','How to play & about'],back:['Back to Category','Back to Category'],title:['Look beyond the message.','Look beyond the message.'],prototype:['Prototype','Prototype'],mission:['YOUR MISSION','YOUR MISSION'],missionText:['Assess each interaction and decide what to do next.','Assess each interaction and decide what to do next.'],how:['How to play','How to play'],score:['SCORE','SCORE'],trainingMail:['TRAINING MAIL','TRAINING MAIL'],to:['To: ','To: '],details:['Details','Details'],simulation:['All interactions are simulated. No real messages, calls or submissions occur.','All interactions are simulated. No real messages, calls or submissions occur.'],decision:['YOUR NEXT MOVE','YOUR NEXT MOVE'],whatDo:['What would you do?','What would you do?'],decisionHint:['Inspect the sender and destination before deciding.','Inspect the sender and destination before deciding.'],report:['Report phishing','Report phishing'],reportHint:['Notify your organization’s security team','Notify your organization’s security team'],verify:['Verify independently','Verify independently'],verifyHint:['Use a known number or internal channel','Use a known number or internal channel'],trusted:['Use the known portal','Use the known portal'],trustedHint:['Open your saved bookmark','Open your saved bookmark'],checks:['YOUR INVESTIGATION','YOUR INVESTIGATION'],next:['Next question','Next question'],footer:['Pause before you act. That is your first security control.','Pause before you act. That is your first security control.']};
 let lang='en',current=0,answers=Array(cases.length).fill(null),checks=cases.map(()=>new Set()),opened=Array(cases.length).fill(false),modalKind=null,downloadTimer=null;
 const L=a=>a[1],T=k=>L(text[k]),isFinished=()=>answers.every(Boolean),sum=()=>answers.reduce((a,x)=>a+(x?.score||0),0);
 function el(tag,cls,content){const x=document.createElement(tag);if(cls)x.className=cls;if(content!==undefined)x.textContent=content;return x;}
 function action(label,name,cls='secondary'){const b=el('button',cls,label);b.type='button';b.dataset.action=name;return b;}
 function choose(i){if(i>answers.findIndex(x=>!x)&&!isFinished())return;current=i;$('exercise-view').hidden=false;$('answer-view').hidden=true;$('results-view').hidden=true;render();}
 function showChecks(){const labels=[L(['Sender details','Sender details']),L(['Link / attachment details','Link / attachment details'])];$('checks').replaceChildren(...labels.map((s,i)=>el('li',checks[current].has(i)?'checked':'',s)));}
 function render(){
  const c=cases[current],a=answers[current];
  document.documentElement.lang='en';document.querySelectorAll('[data-i]').forEach(e=>e.textContent=T(e.dataset.i));
  const channel=c.channel||'email', mobile=channel==='sms'||channel==='social', live=channel==='phone'||channel==='person';
  const panel=document.querySelector('.mail');panel.dataset.channel=channel;
  document.querySelector('[data-i="trainingMail"]').textContent=({email:'TRAINING EMAIL',sms:'SMS · MOBILE',social:'SOCIAL MEDIA · MOBILE',teams:'MICROSOFT TEAMS · CHAT',phone:'INCOMING CALL',person:'FACE-TO-FACE'})[channel];
  $('recipient-text').hidden=channel!=='email';$('scenario-count').textContent=cases.length;$('max-score').textContent='/ '+cases.length;

  $('question-number').textContent=`Question ${current+1} of ${cases.length}`;
  $('progress-text').textContent=L([`${answers.filter(Boolean).length} / ${cases.length} questions completed`,`${answers.filter(Boolean).length} / ${cases.length} questions completed`]);$('progress-bar').style.width=(answers.filter(Boolean).length/cases.length*100)+'%';$('score').textContent=sum();
  $('case-list').replaceChildren(...cases.map((item,i)=>{const b=el('button','case-button'+(i===current?' current':'')+(answers[i]?' done':''));b.dataset.case=String(i);b.append(el('span','case-number',answers[i]?'✓':String(i+1).padStart(2,'0')),el('span','',L(item.label)));b.disabled=!answers[i]&&i!==answers.findIndex(x=>!x);b.setAttribute('aria-current',i===current?'step':'false');return b;}));
  $('mail-subject').textContent=L(c.subject);$('mail-category').textContent=L(c.category);$('sender-name').textContent=L(c.name);$('sender-email').textContent=c.email;$('sender-avatar').textContent=L(c.name).slice(0,1);$('mail-time').textContent=c.time;$('mail-number').textContent=String(current+1).padStart(2,'0')+' / '+String(cases.length).padStart(2,'0');
  $('sender-details').replaceChildren();for(const [label,value] of (channel==='email'?[['From',c.email],['Reply-To',c.replyTo],['Known company domain','jsidaho.com']]:[['Contact',c.email]])){const p=el('p');p.append(el('strong','',label+' '),document.createTextNode(value));$('sender-details').append(p);} $('sender-details').hidden=!checks[current].has(0);$('details-toggle').setAttribute('aria-expanded',String(checks[current].has(0)));
  $('mail-body').replaceChildren(...c.body.map(p=>el('p','',L(p))));$('mail-signature').textContent=L(c.signature);
  const area=$('mail-interactions');area.replaceChildren();
  if(live){if(channel==='phone'){const row=el('div','phone-action-row');row.append(action('End call','verify','mail-cta'),action('Pick up the call','pick-up-call','mail-cta phone-pick-up'));area.append(row);}else{const row=el('div','phone-action-row');row.append(action('Decline entry','verify','mail-cta'),action('Let them in','unsafe-live','mail-cta phone-pick-up'));area.append(row);}}
  if(c.cta){const link=action(L(c.cta),'link','mail-cta hover-url');link.title='Destination: '+c.url;link.dataset.destination=c.url;link.setAttribute('aria-label',L(c.cta)+' — destination: '+c.url);area.append(link,action(L(['Link details','Link details']),'inspect','inspect-link'));if(checks[current].has(1))area.append(el('div','url-preview',c.url));}
  if(c.attachment){const b=action('','attachment','attachment');b.append(el('span','file-icon','▧'));const d=el('span','',c.attachment);d.append(el('small','',c.kind==='executable'?'Compressed folder · 248 KB':L(['Excel macro-enabled workbook · 38 KB','Excel macro-enabled workbook · 38 KB'])));b.append(d);area.append(b);}
  if(c.kind==='reply')area.append(action(L(['Reply','Reply']),'reply','reply-button'));
  document.querySelectorAll('.decision-button').forEach(b=>b.disabled=!!a);area.querySelectorAll('button').forEach(b=>b.disabled=!!a && !(c.kind==='executable' && b.dataset.action==='attachment'));showChecks();
  $('feedback').hidden=!a;$('next').hidden=!a;$('previous').disabled=current===0;if(a)showFeedback(a);$('next').textContent=current===cases.length-1?L(['View results','View results']):T('next');
 }
 function showFeedback(a){
  const c=cases[current],box=$('feedback');
  const correct=(a.kind==='report'&&c.phishing)||(a.kind==='no-issue'&&!c.phishing)||(a.kind==='verify'&&(c.channel==='phone'||c.channel==='person'));
  box.className='feedback'+(correct?' correct':' bad');
  box.replaceChildren(
    el('h3','',correct?'✓ Correct!':'✕ Incorrect'),
    el('p','expected-answer','Correct answer: '+(c.channel==='phone'?'End call':c.channel==='person'?'Decline entry':c.phishing?'Report phishing':'No issue')),
    el('p','',L(c.explain))
  );
}
 function showAnswer(){
   const c=cases[current],a=answers[current];if(!a)return;
   const correct=(a.kind==='report'&&c.phishing)||(a.kind==='no-issue'&&!c.phishing)||(a.kind==='verify'&&(c.channel==='phone'||c.channel==='person'));
   $('exercise-view').hidden=true;$('results-view').hidden=true;$('answer-view').hidden=false;
   const card=document.querySelector('.answer-card');card.classList.toggle('is-correct',correct);card.classList.toggle('is-incorrect',!correct);
   $('answer-question').textContent='QUESTION '+(current+1)+' OF '+cases.length;
   $('answer-heading').textContent=correct?'✓ Correct!':'✕ Incorrect';
   $('answer-expected').textContent='Correct answer: '+(c.phishing?'Report phishing':'No issue');
   $('answer-reason').textContent=L(c.explain);
   $('answer-next').textContent=current===cases.length-1?'View results':'Next question';
   window.scrollTo({top:0,behavior:'instant'});
 }
 function finish(kind){
  if(answers[current])return;
  const c=cases[current];let score=0,heading,reason;
  if(kind==='danger'){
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
  if(kind==='danger'&&c.kind==='personal'){heading=['Personal information exposed','Personal information exposed'];reason=['You chose to submit fictional personal information to an unverified intranet. No real data was collected.','You chose to submit fictional personal information to an unverified intranet. No real data was collected.'];}
  if(kind==='danger'&&c.channel==='phone'){heading=['Unsafe disclosure','Unsafe disclosure'];reason=['You chose to disclose your Windows password to an unverified caller. No real information was disclosed.','You chose to disclose your Windows password to an unverified caller. No real information was disclosed.'];}
  if(kind==='danger'&&c.channel==='person'){heading=['Unauthorized access','Unauthorized access'];reason=['You chose to grant access without authorization. No real access was granted.','You chose to grant access without authorization. No real access was granted.'];}
  if(opened[current]&&c.phishing&&kind!=='danger'){reason=[reason[0]+' The unverified link or attachment was opened; review the risks.',reason[1]+' The unverified link or attachment was opened; review the risks.'];}
  // One point for a correct classification, zero otherwise.
  score=((kind==='report'&&c.phishing)||(kind==='no-issue'&&!c.phishing))?1:0;
  answers[current]={score,heading,reason,kind};close();render();showAnswer();
 }
 function modal(title,kind){modalKind=kind;$('modal-body').replaceChildren(el('h2','',title));$('modal-actions').replaceChildren();dialog.classList.toggle('ransomware-active',kind==='ransomware');const button=dialog.querySelector('.close-button');button.hidden=kind==='ransomware';button.textContent='×';button.dataset.action='close';button.setAttribute('aria-label','Close');if(!dialog.open)dialog.showModal();}
 function close(){if(downloadTimer!==null){clearTimeout(downloadTimer);downloadTimer=null;}if(dialog.open)dialog.close();dialog.classList.remove('ransomware-active');dialog.querySelector('.close-button').hidden=false;modalKind=null;}
 function showPickedUpCall(){
  if(answers[current])return;
  modal('Incoming call — IT Helpdesk','phone-call');
  $('modal-body').append(
    el('p','','The caller says they are from IT Helpdesk and asks you to provide your Windows login password.'),
    el('p','demo-note','Training simulation only. No real call is connected.'));
  $('modal-actions').append(
    action('End call','verify','primary'),
    action('Provide password','unsafe-live','secondary'));
 }
 function showSimulation(kind){if(answers[current])return;const c=cases[current];checks[current].add(1);if(kind!=='reply')opened[current]=true;showChecks();modal(L(kind==='reply'?['Reply (simulation)','Reply (simulation)']:kind==='attachment'?['Attachment preview','Attachment preview']:['Destination page (simulation)','Destination page (simulation)']),kind);const b=$('modal-body');
  if(kind==='reply'){
   b.append(el('p','address-bar','To: '+c.replyTo));const label=el('label','',L(['Training reply','Training reply'])),field=document.createElement('textarea');field.readOnly=true;field.value=L(c.replyText);b.append(label,field,el('p','demo-note',L(['This is a prepared sample. You cannot enter personal data or a real password.','This is a prepared sample. You cannot enter personal data or a real password.'])));$('modal-actions').append(action(L(['Send (simulation)','Send (simulation)']),'submit','primary'));
  }else if(kind==='attachment'&&c.kind==='executable'){
   b.append(el('p','address-bar',c.attachment),el('p','','Open this file?'),el('p','demo-note','Simulation only. No executable file exists.'));$('modal-actions').append(action('Run (simulation)','submit','primary'));
  }else if(kind==='attachment'){
   b.append(el('p','address-bar',c.attachment),el('p','',L(['Enable content to display this document.','Enable content to display this document.'])),el('p','demo-note',L(['Training display only. No file is downloaded or executed.','Training display only. No file is downloaded or executed.'])));$('modal-actions').append(action(L(['Enable content (simulation)','Enable content (simulation)']),'submit','primary'));
  }else if(c.kind==='personal'){
   b.append(el('p','address-bar',c.url),el('h3','','Employee profile'));
   for(const [label,value] of [['Full name','Alex Example'],['Home address','Sample address (fictional)'],['Telephone','000-000-0000'],['Date of birth','Sample date']]){const l=el('label','',label),field=document.createElement('input');field.readOnly=true;field.value=value;field.autocomplete='off';b.append(l,field);}
   b.append(el('p','demo-note','Training data only. No personal information can be entered or transmitted.'));$('modal-actions').append(action('Submit (simulation)','submit','primary'));
  }else{
   b.append(el('p','address-bar',c.url));const isPayment=c.kind==='payment';b.append(el('p','',L(isPayment?['Submit payment details for redelivery.','Submit payment details for redelivery.']:c.kind==='portal'?['Review the agenda in the legitimate portal.','Review the agenda in the legitimate portal.']:['Sign in with your email account to continue.','Sign in with your email account to continue.'])));
   if(c.kind!=='portal'){for(const [label,value] of isPayment?[['Card','0000 0000 0000 0000 (DEMO)']]:[['User ID','you@jsidaho.com'],['Password','TRAINING-ONLY']]){const l=el('label','',label),f=document.createElement('input');f.readOnly=true;f.value=value;f.autocomplete='off';b.append(l,f);}b.append(el('p','demo-note',L(['The values are fixed training data. Real credentials cannot be entered.','The values are fixed training data. Real credentials cannot be entered.'])));}
   $('modal-actions').append(action(L(isPayment?['Submit (simulation)','Submit (simulation)']:c.kind==='portal'?['View agenda','View agenda']:['Sign in (simulation)','Sign in (simulation)']),'submit','primary'));
  }
  $('modal-actions').append(action(L(['Return to scenario','Return to scenario']),'close'));renderUnchanged();
 }
  function showDownloadSimulation(){
   const c=cases[current];
   const fileName=c.kind==='executable'?c.attachment:c.id==='account'?'training_update.exe':'attendance_update.exe';
   modal('DOWNLOAD — SIMULATION','download-simulation');
   $('modal-body').replaceChildren();
   const card=el('section','simulated-download');
   card.append(el('div','download-icon','↓'),el('div','download-progress',''),el('h2','download-title','Downloading…'),
     el('p','download-file',fileName),el('p','download-status','Opening downloaded file…'),
     el('p','download-disclaimer','TRAINING SIMULATION — No file was downloaded or executed.'));
   $('modal-body').append(card);
   $('modal-actions').append(action('Return to email','close','secondary'));
   downloadTimer=setTimeout(()=>{
     downloadTimer=null;
     if(dialog.open&&modalKind==='download-simulation')showRansomwareSimulation();
   },2200);
 }
 function showRansomwareSimulation(){
  const alreadyAnswered=!!answers[current];
  if(!alreadyAnswered)opened[current]=true;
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
    el('p','','You opened an unverified link or attachment. A malicious site or file can trigger malware, including ransomware.'),
    el('p','','Warning signs: '+L(cases[current].explain))
  );
  body.append(explanation);
  // Show the reason on the incident screen, with Next question in the existing bottom position.
  const next=action(current===cases.length-1?'View results':'Next question','ransom-next','primary ransomware-next');
  $('modal-actions').replaceChildren(next);
 }
 function renderUnchanged(){if(cases[current].cta&&checks[current].has(1)&&!document.querySelector('.url-preview')){const p=el('div','url-preview',cases[current].url);$('mail-interactions').append(p);}}
 function showHelp(){modal(L(['How to play','How to play']),'help');const b=$('modal-body');for(const p of [L(['You work at simulated JSIdaho organization. Its known domain is jsidaho.com. Work through ten scenarios: email, SMS, social media, Teams, phone and in-person interactions.','You work at simulated JSIdaho organization. Its known domain is jsidaho.com. Work through ten scenarios: email, SMS, social media, Teams, phone and in-person interactions.']),L(['Inspect sender details, link destinations, and attachments. Links, replies, and send buttons are interactive.','Inspect sender details, link destinations, and attachments. Links, replies, and send buttons are interactive.']),L(['Each correct answer earns one point. Avoid opening unexpected links or attachments.','Each correct answer earns one point. Avoid opening unexpected links or attachments.']),L(['All scenarios are pre-written. There is no AI connection, actual messaging or calling, data collection, or file execution. Closing this page resets your answers.','All scenarios are pre-written. There is no AI connection, actual messaging or calling, data collection, or file execution. Closing this page resets your answers.']),L(['This is a prototype in Education. Results do not certify professional competence.','This is a prototype in Education. Results do not certify professional competence.'])])b.append(el('p','',p));$('modal-actions').append(action(L(['Return to exercise','Return to exercise']),'close','primary'));}
 function showResults(){close();$('question-number').textContent='Exercise Results';$('exercise-view').hidden=true;$('answer-view').hidden=true;$('results-view').hidden=false;const root=$('results-view');root.replaceChildren();const box=el('div','results-card'),top=el('div','results-top'),intro=el('div');intro.append(el('span','module-tag',isFinished()?'EXERCISE COMPLETE':'IN PROGRESS'),el('h2','',isFinished()?(sum()<=8?'FAIL':'PASS'):L(['Review your decisions.','Review your decisions.'])),el('p','',L([`${answers.filter(Boolean).length} questions completed. Review the reasoning behind each decision.`,`${answers.filter(Boolean).length} questions completed. Review the reasoning behind each decision.`])));const num=el('div','result-number',String(sum()));num.append(el('small','',' / '+cases.length));top.append(intro,num);if(isFinished())box.classList.add(sum()<=8?'result-fail':'result-pass');box.append(top);const grid=el('div','results-grid');cases.forEach((c,i)=>{const row=el('div','result-row'),info=el('div');info.append(el('h3','',String(i+1)+'. '+L(c.label)),el('p','',answers[i]?L(c.phishing?['Phishing scenario','Phishing scenario']:['Legitimate interaction','Legitimate interaction']):L(['Not completed','Not completed'])));row.append(el('span','result-icon',answers[i]?'✓':'○'),info,el('b','',answers[i]?String(answers[i].score):'—'));if(answers[i]){const b=el('button','',L(['Review','Review']));b.dataset.case=String(i);row.append(b);}grid.append(row);});box.append(grid);const actions=el('div','results-actions');if(!isFinished())actions.append(action(L(['Continue exercise','Continue exercise']),'continue','primary'));actions.append(action(L(['Start again','Start again']),'restart','secondary'));const home=el('a','secondary results-category-home','Back to Category Home');home.href='../category-6-education/index.html';actions.append(home);box.append(actions);root.append(box);}
 document.addEventListener('click',event=>{const target=event.target.closest('button');if(!target||target.disabled)return;if(target.dataset.case!==undefined){choose(Number(target.dataset.case));return;}const a=target.dataset.action;if(!a)return;if(a==='ransom-next'){if(!answers[current])finish('danger');if(current===cases.length-1)showResults();else choose(current+1);return;}if(a==='close'){close();return;}if(a==='help'){showHelp();return;}if(a==='results'){showResults();return;}if(a==='inbox'||a==='continue'){choose(Math.max(0,answers.findIndex(x=>!x)));return;}if(a==='restart'){modal(L(['Start a new attempt?','Start a new attempt?']),'restart');$('modal-body').append(el('p','',L(['This resets the current scores and answers.','This resets the current scores and answers.'])));$('modal-actions').append(action(L(['Start again','Start again']),'reset','primary'),action(L(['Cancel','Cancel']),'close'));return;}if(a==='reset'){answers=Array(cases.length).fill(null);checks=cases.map(()=>new Set());opened=Array(cases.length).fill(false);close();choose(0);return;}if(a==='review-current'){choose(current);return;}if(a==='answer-next'){if(current===cases.length-1)showResults();else choose(current+1);return;}if(a==='previous'){if(current>0)choose(current-1);return;}if(a==='next'){if(current===cases.length-1)showResults();else choose(current+1);return;}if(a==='details'){checks[current].add(0);$('sender-details').hidden=!$('sender-details').hidden;$('details-toggle').setAttribute('aria-expanded',String(!$('sender-details').hidden));showChecks();return;}if(a==='inspect'){checks[current].add(1);render();return;}if(a==='ransom-result'){finish('danger');return;}if(a==='link'){if(cases[current].id==='sharing'){showRansomwareSimulation();return;}if(cases[current].kind==='malware'||cases[current].id==='account'){showDownloadSimulation();return;}showSimulation('link');return;}if(a==='attachment'){if(cases[current].kind==='executable'){showDownloadSimulation();return;}showSimulation('attachment');return;}if(a==='reply'){showSimulation('reply');return;}if(a==='pick-up-call'){showPickedUpCall();return;}if(a==='unsafe-live'){finish('danger');return;}if(a==='submit'){finish(cases[current].phishing?'danger':'legitimate');return;}if(['no-issue','report','verify'].includes(a))finish(a);});
 dialog.addEventListener('cancel',()=>{modalKind=null;});render();
})();
