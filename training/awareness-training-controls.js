(()=>{"use strict";
const prefix="portfolio:audio:", master=prefix+"All site audio";
const read=key=>{try{const own=localStorage.getItem(key);return own===null?localStorage.getItem(master)==="on":own==="on"}catch{return false}};
const save=(key,on)=>{try{localStorage.setItem(key,on?"on":"off")}catch{}};
for(const [id,title] of [["level-video","Awareness Training"]]){
 const v=document.getElementById(id);if(!v)continue;
 const row=v.previousElementSibling,speaker=row?.querySelector(".training-speaker"),play=row?.querySelector(".training-play");
 if(!speaker||!play)continue;
 const key=prefix+title;const query=new URLSearchParams(location.search);const incoming=query.get("sound");if(incoming==="on"||incoming==="off"){save(key,incoming==="on");const url=new URL(location.href);url.searchParams.delete("sound");history.replaceState(history.state,"",url)}else{try{const previous=localStorage.getItem(prefix+"Ransomware Training");if(localStorage.getItem(key)===null&&previous!==null)localStorage.setItem(key,previous)}catch{}}let enabled=read(key);
 const reflect=()=>{speaker.setAttribute("aria-pressed",String(enabled));speaker.setAttribute("aria-label",(enabled?"Turn audio off: ":"Turn audio on: ")+title);speaker.title=enabled?"Sound on — click to mute":"Sound off — click to unmute";speaker.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/>'+(enabled?'<path d="M15 9a4 4 0 0 1 0 6M18 5a9 9 0 0 1 0 14"/>':'<path d="m16 9 5 6m0-6-5 6"/>')+'</svg>'};
 const use=on=>{enabled=on;if(on&&v.volume===0)v.volume=1;v.muted=!on;reflect()};
 use(enabled);
 speaker.addEventListener("click",()=>{use(!enabled);save(key,enabled)});
 v.addEventListener("volumechange",()=>{const on=!v.muted&&v.volume>0;if(on!==enabled){enabled=on;save(key,on);reflect()}});
 const sync=()=>{const paused=v.paused||v.ended;play.textContent=paused?"Play":"Pause";play.setAttribute("aria-label",paused?"Play video":"Pause video")};
 play.addEventListener("click",()=>{if(v.paused||v.ended)v.play().catch(()=>{sync();document.getElementById("awareness-playback-status").hidden=false});else v.pause()});
 v.addEventListener("error",()=>{document.getElementById("awareness-playback-status").hidden=false});v.addEventListener("playing",()=>{document.getElementById("awareness-playback-status").hidden=true});
 for(const evt of ["play","pause","ended","emptied"])v.addEventListener(evt,sync);sync();

 // The existing player serves each published topic; unpublished topics stay disabled.
 const published={
  1:{title:"Ransomware",src:"video-direct/awareness-video-1-device-removed.mp4"},
  2:{title:"Laptop Theft in a Cafeteria",playlist:"video-direct/awareness-video-2-laptop-theft-final/index.m3u8"}
 };
 const topicButtons=[...document.querySelectorAll(".awareness-number-switcher [data-topic]")];
 const status=document.getElementById("awareness-playback-status");
 const heading=row.querySelector("h2");
 let current=1, generation=0, objectURL=null;
 const mime='video/mp4; codecs="avc1.4d401f, mp4a.40.2"';
 function releaseURL(){if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null;}}
 async function switchSource(t){
  const token=++generation;
  v.pause();v.removeAttribute("src");v.load();releaseURL();
  if(t.src){v.src=t.src;v.load();return;}
  const playlist=new URL(t.playlist,location.href);
  const get=async u=>{const r=await fetch(u);if(!r.ok)throw Error("Video segment unavailable: "+r.status);return r};
  const manifest=async()=>{const txt=await(await get(playlist)).text();const init=txt.match(/#EXT-X-MAP:URI="([^"]+)"/);if(!init)throw Error("Video initialization missing");return [new URL(init[1],playlist),...txt.split(/\r?\n/).filter(x=>x.trim()&&!x.startsWith("#")).map(x=>new URL(x.trim(),playlist))]};
  async function fallback(){
   if(token!==generation)return;
   try{const files=await manifest();const data=await Promise.all(files.map(async f=>(await get(f)).arrayBuffer()));
    if(token!==generation)return;const autoplay=!v.paused;releaseURL();objectURL=URL.createObjectURL(new Blob(data,{type:"video/mp4"}));v.src=objectURL;v.load();status.hidden=true;if(autoplay)v.play().catch(()=>{});
   }catch(e){if(token===generation)status.hidden=false;}
  }
  if(v.canPlayType("application/vnd.apple.mpegurl")){
   v.addEventListener("error",()=>{if(token===generation)fallback();},{once:true});
   v.src=playlist.href;v.load();return;
  }
  if(!window.MediaSource||!MediaSource.isTypeSupported(mime)){fallback();return;}
  const ms=new MediaSource();objectURL=URL.createObjectURL(ms);v.src=objectURL;
  ms.addEventListener("sourceopen",async()=>{
   try{const sb=ms.addSourceBuffer(mime);
    for(const f of await manifest()){
     if(token!==generation)return;
     const bytes=await(await get(f)).arrayBuffer();if(token!==generation)return;
     await new Promise((resolve,reject)=>{const done=()=>{sb.removeEventListener("error",fail);resolve();};const fail=()=>{sb.removeEventListener("updateend",done);reject(Error("Segment append failed"));};sb.addEventListener("updateend",done,{once:true});sb.addEventListener("error",fail,{once:true});sb.appendBuffer(bytes);});
    }
    if(token===generation&&ms.readyState==="open")ms.endOfStream();
   }catch(e){if(token===generation)fallback();}
  },{once:true});
 }
 function selectTopic(n,updateURL=true){
  const t=published[n];if(!t)return;
  if(n!==current){current=n;switchSource(t);}
  heading.textContent="No. "+n+" — "+t.title;
  v.setAttribute("aria-label","Awareness Training — "+t.title);
  v.parentElement.setAttribute("aria-label",t.title+" awareness training");
  status.hidden=true;
  for(const button of topicButtons){
   const selected=Number(button.dataset.topic)===n;
   if(selected)button.setAttribute("aria-current","page");else button.removeAttribute("aria-current");
   button.querySelector("strong").textContent=(selected?"▶ ":"")+"No. "+button.dataset.topic;
  }
  if(updateURL){const url=new URL(location.href);if(n===1)url.searchParams.delete("topic");else url.searchParams.set("topic",String(n));history.replaceState(history.state,"",url);}
 }
 for(const button of topicButtons)button.addEventListener("click",()=>selectTopic(Number(button.dataset.topic)));
 selectTopic(query.get("topic")==="2"||location.hash==="#topic-2"?2:1,false);
 addEventListener("storage",e=>{if(e.key===key||e.key===master)use(read(key))});
}
})();