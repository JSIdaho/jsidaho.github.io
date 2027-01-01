/* Shared per-video audio preferences for video cards, Latest Updates and homepage. */
(() => {
  'use strict';
  const prefix = 'portfolio:audio:';
  const masterTitle = 'All site audio';
  const masterKey = prefix + masterTitle;
  const memory = new Map();
  const controls = new Map();
  const homepage = !!document.querySelector('#home-view');
  const keyFor = title => prefix + title.trim();
  const read = title => {
    // Every homepage visit starts muted; only explicit user actions change this page's state.
    if (homepage) return memory.has(title) ? memory.get(title) === true : title !== masterTitle ? read(masterTitle) : false;
    try { const value = localStorage.getItem(keyFor(title)); if (value !== null) return value === 'on'; } catch (_) {}
    if (memory.has(title)) return memory.get(title) === true;
    if (title !== masterTitle) return read(masterTitle);
    return false;
  };
  const write = (title, enabled) => {
    if (title === masterTitle) {
      memory.clear();
      try { for (let i=localStorage.length-1;i>=0;i--) {const k=localStorage.key(i); if(k?.startsWith(prefix)&&k!==masterKey)localStorage.removeItem(k);} } catch (_) {}
    }
    memory.set(title, enabled);
    try { localStorage.setItem(keyFor(title), enabled ? 'on' : 'off'); } catch (_) {}
    if (title===masterTitle) { for(const [name, listeners] of controls) for(const sync of listeners) sync(read(name)); }
    else for (const sync of controls.get(title) || []) sync(enabled);
  };
  const register = (title, sync) => {
    if (!controls.has(title)) controls.set(title, new Set());
    controls.get(title).add(sync); sync(read(title));
    return () => controls.get(title)?.delete(sync);
  };
  const style = document.createElement('style');
  style.textContent = '.card-audio-toggle{flex:none;display:inline-grid;place-items:center;width:30px;height:30px;padding:5px;border:1px solid currentColor;border-radius:5px;background:transparent;color:inherit;opacity:.85;cursor:pointer;line-height:0}.card-audio-toggle:hover,.card-audio-toggle[aria-pressed="true"]{opacity:1}.card-audio-toggle:focus-visible{outline:2px solid #b59c69;outline-offset:2px}.card-audio-toggle svg{display:block;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.level-top .card-audio-toggle{margin-left:auto;color:#526579}.recent-updates li.has-audio-toggle{position:relative;padding-right:36px}.recent-updates li.has-audio-toggle>.card-audio-toggle{position:absolute;right:6px;top:50%;transform:translateY(-50%);color:inherit}.capstone-audio-row{display:flex;justify-content:flex-end;margin-top:4px} .capstone-audio-row .card-audio-toggle{color:inherit}.audio-master-header{position:relative}.site-master-audio{position:absolute;right:0;top:0;z-index:2;display:flex;align-items:center;gap:5px}.site-master-audio .card-audio-toggle{width:34px;height:34px}.site-master-audio .audio-label{font:600 11px/1.2 system-ui,sans-serif;color:inherit}@media(max-width:540px){.site-master-audio{position:static;justify-content:flex-end;margin-bottom:4px}}';
  style.textContent += '.modal-audio-row{display:flex;justify-content:flex-end;align-items:center;gap:8px;margin:0 0 9px}.modal-audio-row .video-category-top{margin:0}.modal-audio-row .card-audio-toggle{width:32px;height:32px;color:#f4f1eb;border-color:#d8c49d;background:#101c31}.modal-audio-row .card-audio-toggle:focus-visible{outline-color:#d8c49d}@media(max-width:760px),(max-width:1024px) and (max-height:500px) and (pointer:coarse){.awareness-modal .modal-audio-row{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);left:calc(env(safe-area-inset-left,0px) + 8px);right:calc(env(safe-area-inset-right,0px) + 60px);z-index:4;justify-content:flex-start;margin:0;pointer-events:none}.modal-audio-row>*{pointer-events:auto}.modal-audio-row .card-audio-toggle{width:44px;height:44px;background:rgba(0,0,0,.60)}.modal-audio-row .video-category-top{background:rgba(0,0,0,.60)}}';
  style.textContent += '.modal-audio-row{flex-wrap:wrap}.modal-play-button{flex:none;min-height:32px;padding:5px 12px;border:1px solid #d8c49d;border-radius:5px;background:#101c31;color:#f4f1eb;font:600 12px/1.2 system-ui,sans-serif;cursor:pointer}.modal-play-button:focus-visible{outline:2px solid #d8c49d;outline-offset:2px}@media(max-width:760px),(max-width:1024px) and (max-height:500px) and (pointer:coarse){.modal-play-button{min-height:44px;background:rgba(0,0,0,.60)}}';
  style.textContent += 'header .category-home-row.audio-master-home-row{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}header .audio-master-home-row>.site-master-audio{position:static;flex:none;margin:0;padding:0;justify-content:flex-start}';
  document.head.append(style);
  const createToggle = (title, action=()=>{}) => {
    const b = document.createElement('button'); b.type='button'; b.className='card-audio-toggle';
    const reflect = enabled => {
      b.setAttribute('aria-pressed', String(enabled));
      b.setAttribute('aria-label', (enabled?'Turn audio off: ':'Turn audio on: ') + title);
      b.title = enabled ? 'Sound on — click to mute' : 'Sound off — click to unmute';
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/>' + (enabled ? '<path d="M15 9a4 4 0 0 1 0 6M18 5a9 9 0 0 1 0 14"/>' : '<path d="m16 9 5 6m0-6-5 6"/>') + '</svg>';
      action(enabled);
    };
    b.audioUnregister = register(title, reflect);
    b.addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); write(title, !read(title)); });
    return b;
  };
  const header = document.querySelector('#home-view > header, main > header');
  if (header) {
    header.classList.add('audio-master-header');
    const master = document.createElement('div'); master.className='site-master-audio';
    const label = document.createElement('span'); label.className='audio-label'; label.textContent='All sound';
    const toggle = createToggle(masterTitle);
    const homeRow = header.querySelector('.category-home-row');
    const home = homeRow?.querySelector('a.home');
    if (home) {
      homeRow.classList.add('audio-master-home-row');
      master.append(toggle, label);
      home.after(master);
    } else {
      master.append(label, toggle);
      header.prepend(master);
    }
  }
  const isAudible = card => !!card?.querySelector('video') || !!card?.classList.contains('fde-video-card') || !!card?.classList.contains('secure-coding-card') || !!card?.querySelector('a[href*="/training/awareness-training.html"]');
  const activeTitle = () => document.querySelector('#awareness-modal[open] h2')?.textContent.trim();
  const modalPlayer = document.querySelector('#awareness-modal video');
  for (const card of document.querySelectorAll('.level-card')) {
    if (!isAudible(card)) continue;
    const video = card.querySelector('video'), top = card.querySelector('.level-top'), title = card.querySelector('h2')?.textContent.trim();
    if (!title || !top) continue;
    const query = new URLSearchParams(location.search);
    if (query.get('video') === title && ['on','off'].includes(query.get('sound'))) write(title, query.get('sound')==='on');
    const toggle = createToggle(title, enabled => {
      if (video) video.muted = !enabled;
      if (modalPlayer && activeTitle() === title) {
        if (enabled && modalPlayer.volume === 0) modalPlayer.volume = 1;
        modalPlayer.muted = !enabled;
      }
    });
    if (card.classList.contains('secure-coding-card')) {
      // The two Secure Coding players retain their existing preference keys.
      toggle.addEventListener('click', () => {
        const enabled = read(title);
        write('Python Application Development - Step by Step', enabled);
        write('Python Application Development - Level 1 completion', enabled);
      });
    }
    top.append(toggle);
  }
  // Consume incoming sound preference once so later in-page changes survive a reload.
  const incoming = new URL(location.href);
  if (controls.has(incoming.searchParams.get('video')) && incoming.searchParams.has('sound')) {
    incoming.searchParams.delete('sound');
    history.replaceState(history.state,'',incoming);
  }
  // The enlarged player has its own toggle next to Back to Category Top.
  // It uses the same per-title setting as the card and the global control.
  const modal = modalPlayer?.closest('dialog');
  if (modal) {
    const back = modal.querySelector('.video-category-top');
    const heading = modal.querySelector('h2');
    if (back && heading) {
      const row = document.createElement('div');
      row.className='modal-audio-row';
      const playButton = document.createElement('button');
      playButton.type='button'; playButton.className='modal-play-button';
      const syncPlayback = () => {
        const paused=modalPlayer.paused || modalPlayer.ended;
        playButton.textContent=paused?'Play':'Pause';
        playButton.setAttribute('aria-label',paused?'Play video':'Pause video');
      };
      playButton.addEventListener('click', () => {
        if (!modal.open) return;
        if (modalPlayer.paused || modalPlayer.ended) modalPlayer.play().catch(()=>{syncPlayback();modalPlayer.dispatchEvent(new Event('portfolio-play-error'));});
        else modalPlayer.pause();
      });
      for (const event of ['play','pause','ended','emptied']) modalPlayer.addEventListener(event,syncPlayback);
      syncPlayback();
      back.before(row); row.append(playButton,back);
      let button=null, current=null;
      const refresh = () => {
        const title=activeTitle();
        const audible=title && controls.has(title);
        if (current === (audible ? title : null)) return;
        button?.audioUnregister?.(); button?.remove();
        button=null; current=audible ? title : null;
        if (!current) return;
        button=createToggle(current);
        row.prepend(button);
        const enabled=read(current);
        if(enabled && modalPlayer.volume===0) modalPlayer.volume=1;
        modalPlayer.muted=!enabled;
      };
      new MutationObserver(refresh).observe(modal,{attributes:true,attributeFilter:['open']});
      new MutationObserver(refresh).observe(heading,{childList:true,subtree:true,characterData:true});
      refresh();
    }
  }
  if (modalPlayer) modalPlayer.addEventListener('volumechange', () => {
    const title = activeTitle();
    if (title && controls.has(title)) {
      const enabled = !modalPlayer.muted && modalPlayer.volume > 0;
      if (read(title) !== enabled) write(title, enabled);
    }
  });
  for (const video of document.querySelectorAll('.capstone-video > video')) {
    const title = video.getAttribute('aria-label') || 'Capstone overview';
    const row = document.createElement('div'); row.className='capstone-audio-row';
    row.append(createToggle(title, enabled => { if (enabled && video.volume===0) video.volume=1; video.muted=!enabled; }));
    video.after(row);
    video.addEventListener('volumechange', () => { const enabled=!video.muted && video.volume>0; if(read(title)!==enabled)write(title,enabled); });
  }
  const latest=document.querySelector('#recent-updates-list');
  if (latest) {
    let active=[];
    const decorate = () => {
      for (const button of active) button.audioUnregister?.();
      active=[];
      for (const li of latest.children) {
        const link=li.querySelector('a[href]'); if (!link) continue;
        const url=new URL(link.href,location.href), title=url.searchParams.get('video');
        if (!title) continue;
        li.classList.add('has-audio-toggle');
        li.querySelector('.card-audio-toggle')?.remove();
        const button=createToggle(title, enabled=>{url.searchParams.set('sound',enabled?'on':'off');link.href=url.href;});
        li.append(button); active.push(button);
      }
    };
    decorate();
    new MutationObserver(decorate).observe(latest,{childList:true});
  }
  addEventListener('pageshow', event => {
    if (homepage && event.persisted) { memory.clear(); for (const [name,listeners] of controls) for (const sync of listeners) sync(read(name)); }
  });
  addEventListener('storage', event => {
    if (!event.key?.startsWith(prefix)) return;
    const title = event.key.slice(prefix.length);
    if (event.newValue===null) memory.delete(title); else memory.set(title,event.newValue==='on');
    if(title===masterTitle) {for(const [name,listeners] of controls)for(const sync of listeners)sync(read(name));}
    else for (const sync of controls.get(title) || []) sync(read(title));
  });
})();
