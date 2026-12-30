(()=>{"use strict";
const prefix="portfolio:audio:", master=prefix+"All site audio";
const read=key=>{try{const own=localStorage.getItem(key);return own===null?localStorage.getItem(master)==="on":own==="on"}catch{return false}};
const save=(key,on)=>{try{localStorage.setItem(key,on?"on":"off")}catch{}};
for(const [id,title] of [["level-video","AI Training & Exams - Responsible AI"]]){
 const v=document.getElementById(id);if(!v)continue;
 const row=v.previousElementSibling,speaker=row?.querySelector(".training-speaker"),play=row?.querySelector(".training-play");
 if(!speaker||!play)continue;
 const key=prefix+title;const query=new URLSearchParams(location.search);const incoming=query.get("sound");if(incoming==="on"||incoming==="off"){save(key,incoming==="on");const url=new URL(location.href);url.searchParams.delete("sound");history.replaceState(history.state,"",url)}else{try{const previous=localStorage.getItem(prefix+"AI Training 1 - Responsible AI");if(localStorage.getItem(key)===null&&previous!==null)localStorage.setItem(key,previous)}catch{}}let enabled=read(key);
 const reflect=()=>{speaker.setAttribute("aria-pressed",String(enabled));speaker.setAttribute("aria-label",(enabled?"Turn audio off: ":"Turn audio on: ")+title);speaker.title=enabled?"Sound on — click to mute":"Sound off — click to unmute";speaker.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/>'+(enabled?'<path d="M15 9a4 4 0 0 1 0 6M18 5a9 9 0 0 1 0 14"/>':'<path d="m16 9 5 6m0-6-5 6"/>')+'</svg>'};
 const use=on=>{enabled=on;if(on&&v.volume===0)v.volume=1;v.muted=!on;reflect()};
 use(enabled);
 speaker.addEventListener("click",()=>{use(!enabled);save(key,enabled)});
 v.addEventListener("volumechange",()=>{const on=!v.muted&&v.volume>0;if(on!==enabled){enabled=on;save(key,on);reflect()}});
 const sync=()=>{const paused=v.paused||v.ended;play.textContent=paused?"Play":"Pause";play.setAttribute("aria-label",paused?"Play video":"Pause video")};
 play.addEventListener("click",()=>{if(v.paused||v.ended)v.play().catch(()=>{sync();document.getElementById("ai-playback-status").hidden=false});else v.pause()});
 v.addEventListener("error",()=>{document.getElementById("ai-playback-status").hidden=false});v.addEventListener("playing",()=>{document.getElementById("ai-playback-status").hidden=true});
 for(const evt of ["play","pause","ended","emptied"])v.addEventListener(evt,sync);sync();
 addEventListener("storage",e=>{if(e.key===key||e.key===master)use(read(key))});
}
})();