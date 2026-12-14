/* Public page analytics and per-file Open counters. No credentials belong here. */
(() => {
  'use strict';
  const endpoint = 'https://jsidaho.goatcounter.com';
  const cache = new Map();
  const pending = [];
  const pagePath = location.pathname === '/index.html' ? '/' : location.pathname;
  window.goatcounter = {no_events: true, no_session: true, path: () => pagePath, referrer: ''};
  const tracker = document.createElement('script');
  tracker.src = 'https://gc.zgo.at/count.js';
  tracker.async = true;
  tracker.dataset.goatcounter = endpoint + '/count';
  tracker.addEventListener('load', () => {
    for (const event of pending.splice(0)) send(event);
  });
  function send(event) {
    if (typeof window.goatcounter.count !== 'function') { pending.push(event); return; }
    try { window.goatcounter.count(event); } catch (_) { /* Never block a document. */ }
  }
  document.head.append(tracker);
  function resource(link) {
    if (!link || link.textContent.trim() !== 'Open') return null;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return null;
    if (!/\.(pdf|pptx?|xlsx)$/i.test(url.pathname) && url.pathname !== '/bia-template.html') return null;
    return {key: 'file-open:' + decodeURIComponent(url.pathname), link};
  }
  async function readCount(key) {
    if (!cache.has(key)) cache.set(key, (async () => {
      try {
        const response = await fetch(endpoint + '/counter/' + encodeURIComponent(key) + '.json', {
          credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(8000)
        });
        if (!response.ok) return null;
        const value = (await response.json()).count;
        return typeof value === 'string' || typeof value === 'number' ? String(value) : null;
      } catch (_) { return null; }
    })());
    return cache.get(key);
  }
  function showPageCount() {
    if (document.getElementById('page-user-count')) return;
    const counter = document.createElement('p');
    counter.id = 'page-user-count';
    counter.style.cssText = 'text-align:center;font-size:12px;font-weight:400;line-height:1.5;margin:8px 0;color:var(--muted,#596373)';
    counter.textContent = 'Users: —';
    counter.title = 'Visits to this page, including repeat visits. Counts may take up to four hours to update.';
    const main = document.querySelector('main') || document.body;
    const footer = main.querySelector('footer');
    (footer || main).append(counter);
    readCount(pagePath).then(value => {
      if (value !== null) counter.textContent = 'Users: ' + value;
      else counter.title += ' The public count is not available yet.';
    });
  }
  showPageCount();
  function decorate() {
    document.querySelectorAll('#document-list .item').forEach(card => {
      if (card.querySelector('.file-open-count')) return;
      const item = Array.from(card.querySelectorAll('a')).map(resource).find(Boolean);
      if (!item) return;
      const counter = document.createElement('span');
      counter.className = 'file-open-count';
      counter.style.cssText = 'font-size:12px;color:var(--muted,#596373);font-weight:400';
      counter.textContent = 'Users: —';
      counter.title = 'Clicks on Open from this website since analytics was enabled. Direct PDF visits are excluded. Counts may take up to four hours to update.';
      card.querySelector('.item-top').append(counter);
      readCount(item.key).then(value => {
        if (value !== null) counter.textContent = 'Users: ' + value;
        else counter.title += ' The public count is not available yet.';
      });
    });
  }
  document.addEventListener('click', event => {
    if (event.button !== 0) return;
    const link = event.target.closest('a');
    const item = resource(link);
    if (!item || !link.closest('#document-list')) return;
    send({path: item.key, title: link.closest('.item').querySelector('h3').textContent,
      event: true, no_session: true, referrer: ''});
  });
  const list = document.getElementById('document-list');
  if (list) { new MutationObserver(decorate).observe(list, {childList:true}); decorate(); }
})();
