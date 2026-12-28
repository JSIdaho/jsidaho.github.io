/* Normalize explicit return links only. */
(()=>{'use strict';
function style(el){if(!el||el.classList.contains('portfolio-back-overlay')||el.classList.contains('quiz-category-return'))return;const text=el.textContent.trim().replace(/^←\s*/,'').replace(/^\[\s*|\s*\]$/g,'').replace(/\s+/g,' ');let label=null;if(/^Back to Category(?: Home| Top)?$/i.test(text))label='Back to Category';else if(/^Back to Home$/i.test(text))label='Back to Home';if(!label)return;try{if(el.tagName==='A'){const url=new URL(el.href,location.href);if(url.origin===location.origin&&/^\/(?:index\.html)?$/.test(url.pathname)&&el.id!=='back')label='Back to Home'}}catch{}if(el.textContent!==label)el.textContent=label;el.classList.add('portfolio-back')}
function scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches?.('a,button'))style(root);root.querySelectorAll?.('a,button').forEach(style)}
scan(document);new MutationObserver(records=>{for(const r of records){if(r.target?.closest?.('a,button'))style(r.target.closest('a,button'));for(const n of r.addedNodes)scan(n)}}).observe(document.body,{childList:true,subtree:true});
})();

/* Keep the category return beside Next Question on training answer/incident screens. */
(()=>{
 const next=document.getElementById('answer-next');
 const actions=document.getElementById('modal-actions');
 if(!next||!actions)return;
 const category='../category-6-education/index.html';
 const style=document.createElement('style');
 style.textContent='#answer-view .answer-navigation{grid-template-columns:repeat(3,minmax(0,1fr))} #answer-view .answer-navigation>.quiz-category-return,#modal-actions>.quiz-category-return{min-height:36px!important;min-width:0!important;white-space:normal!important;align-self:stretch;line-height:1.25!important} #modal-actions:has(>.quiz-category-return){display:flex;align-items:stretch;justify-content:flex-end;flex-wrap:wrap;gap:8px} @media(max-width:650px){#answer-view .answer-navigation{grid-template-columns:repeat(2,minmax(0,1fr))} #answer-view .answer-navigation>[data-action="review-current"]{grid-column:1/-1}}';
 document.head.append(style);
 function returnLink(existing){
  const link=existing||document.createElement('a');
  link.className='portfolio-back quiz-category-return';
  link.href=category;
  link.textContent='Back to Category Home';
  return link;
 }
 const existing=document.querySelector('#answer-view .answer-category-top');
 next.insertAdjacentElement('afterend',returnLink(existing));
 function syncModal(){
  const button=actions.querySelector('button[data-action="ransom-next"]');
  const link=actions.querySelector('.quiz-category-return');
  if(button&&!link)button.insertAdjacentElement('afterend',returnLink());
  else if(!button&&link)link.remove();
 }
 syncModal();
 new MutationObserver(syncModal).observe(actions,{childList:true});
})();
