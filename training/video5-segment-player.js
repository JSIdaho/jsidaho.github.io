(()=>{"use strict";
const v=document.getElementById("level-video");
if(!v||!v.dataset.playlist)return;
const playlist=new URL(v.dataset.playlist,location.href);
const mime='video/mp4; codecs="avc1.64001f, mp4a.40.2"';
const load=async url=>{const r=await fetch(url);if(!r.ok)throw new Error("Video segment: "+r.status);return r};
const manifest=async()=>{const txt=await(await load(playlist)).text(), lines=txt.split(/\r?\n/), init=txt.match(/#EXT-X-MAP:URI="([^"]+)"/);
if(!init)throw new Error("Missing video init");const parts=lines.filter(l=>l.trim()&&!l.startsWith("#")).map(l=>new URL(l.trim(),playlist));
return [new URL(init[1],playlist),...parts]};
const append=(sb,bytes)=>new Promise((resolve,reject)=>{const done=()=>{sb.removeEventListener("error",bad);resolve()};const bad=()=>{sb.removeEventListener("updateend",done);reject(new Error("Video append failed"))};sb.addEventListener("updateend",done,{once:true});sb.addEventListener("error",bad,{once:true});try{sb.appendBuffer(bytes)}catch(e){sb.removeEventListener("updateend",done);sb.removeEventListener("error",bad);reject(e)}});
let fallbackStarted=false;
async function fallback(){if(fallbackStarted)return;fallbackStarted=true;try{const files=await manifest(),data=[];for(const f of files)data.push(await(await load(f)).arrayBuffer());const autoplay=!v.paused;v.src=URL.createObjectURL(new Blob(data,{type:"video/mp4"}));if(autoplay)v.play().catch(()=>{})}catch(e){console.error("Video unavailable",e)}}
if(v.canPlayType("application/vnd.apple.mpegurl")){v.addEventListener("error",fallback,{once:true});v.src=playlist.href;return}
if(!window.MediaSource||!MediaSource.isTypeSupported(mime)){fallback();return}
const ms=new MediaSource();v.src=URL.createObjectURL(ms);
ms.addEventListener("sourceopen",async()=>{try{const sb=ms.addSourceBuffer(mime);for(const url of await manifest()){await append(sb,await(await load(url)).arrayBuffer())}if(ms.readyState==="open")ms.endOfStream()}catch(e){console.error("Segmented playback failed",e);fallback()}},{once:true});
})();
