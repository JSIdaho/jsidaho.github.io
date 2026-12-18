/* Public training simulations: discourage copying without changing input or scoring. */
(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = 'html, body, body * { -webkit-user-select:none; user-select:none; -webkit-touch-callout:none; } input, textarea, [contenteditable="true"] { -webkit-user-select:text; user-select:text; } @media print { html, body {height:0!important;overflow:hidden!important;background:#fff!important} body>* {display:none!important} }';
  document.head.append(style);
  const editable = target => !!target?.closest?.('input,textarea,[contenteditable="true"]');
  const cancel = e => { e.preventDefault(); };
  for (const type of ['contextmenu','copy','cut','dragstart']) document.addEventListener(type,cancel,true);
  document.addEventListener('selectstart', e => { if (!editable(e.target)) e.preventDefault(); }, true);
  document.addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const key = e.key.toLowerCase();
    if (['c','x','p','s'].includes(key) || (key === 'a' && !editable(e.target))) {
      e.preventDefault(); e.stopPropagation();
    }
  }, true);
})();
