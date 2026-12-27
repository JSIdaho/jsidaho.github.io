/* Normalize explicit return links only. */
(()=>{'use strict';
function style(el){if(!el||el.classList.contains('portfolio-back-overlay'))return;const text=el.textContent.trim().replace(/^←\s*/,'').replace(/^\[\s*|\s*\]$/g,'').replace(/\s+/g,' ');let label=null;if(/^Back to Category(?: Home| Top)?$/i.test(text))label='Back to Category';else if(/^Back to Home$/i.test(text))label='Back to Home';if(!label)return;try{if(el.tagName==='A'){const url=new URL(el.href,location.href);if(url.origin===location.origin&&/^\/(?:index\.html)?$/.test(url.pathname)&&el.id!=='back')label='Back to Home'}}catch{}if(el.textContent!==label)el.textContent=label;el.classList.add('portfolio-back')}
function scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches?.('a,button'))style(root);root.querySelectorAll?.('a,button').forEach(style)}
scan(document);new MutationObserver(records=>{for(const r of records){if(r.target?.closest?.('a,button'))style(r.target.closest('a,button'));for(const n of r.addedNodes)scan(n)}}).observe(document.body,{childList:true,subtree:true});
})();
