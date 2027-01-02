/* Highlight only new archive entries added after the initial reset, for 48 hours. */
(() => {
  'use strict';
  const resetThrough = Date.parse('2027-01-02T08:09:16.000Z');
  const duration = 48 * 60 * 60 * 1000;
  const latestByYear = new Map();
  for (const notice of window.SECURITY_AWARENESS_NOTICES || []) {
    if (!document.getElementById(notice.id)?.classList.contains('notice')) continue;
    const year = Number(String(notice.releaseSortDate || '').slice(0, 4));
    const added = Date.parse(notice.addedAt);
    if (!Number.isFinite(year) || year < 1 || !Number.isFinite(added) || added <= resetThrough) continue;
    const bucket = Math.max(year, 2000);
    latestByYear.set(bucket, Math.max(latestByYear.get(bucket) || 0, added));
  }
  function refresh() {
    const now = Date.now();
    for (const counter of document.querySelectorAll('.awareness-year-count')) {
      const year = Number(counter.id.replace('awareness-year-count-', ''));
      const added = latestByYear.get(year);
      counter.classList.toggle('has-new-cases', Number.isFinite(added) && added <= now && now - added < duration);
    }
  }
  refresh();
  window.setInterval(refresh, 60000);
  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', refresh);
})();
