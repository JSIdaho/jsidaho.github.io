(()=> {
  "use strict";
  const video=document.getElementById("level-video");
  if(!video) return;
  const play=video.previousElementSibling?.querySelector(".training-play");
  if(!play) return;
  const sizes=[9000000,9000000,9000000,9000000,9000000,9000000,31447];
  const urls=sizes.map((_,i)=>"video-parts/python-video-5-jerimi-soma-20261230.part-"+String(i+1).padStart(2,"0")+".mp4");
  let loading=false,ready=false,objectUrl=null;
  const setButton=(label,disabled)=>{play.textContent=label;play.setAttribute("aria-label",label);play.disabled=disabled};
  async function load(){
    if(loading||ready)return;
    loading=true;setButton("Loading video…",true);
    try{
      const pieces=await Promise.all(urls.map(async(url,i)=>{
        const response=await fetch(url);
        if(!response.ok)throw new Error("Video part "+(i+1)+" unavailable");
        const bytes=await response.arrayBuffer();
        if(bytes.byteLength!==sizes[i])throw new Error("Video part "+(i+1)+" incomplete");
        return bytes;
      }));
      objectUrl=URL.createObjectURL(new Blob(pieces,{type:"video/mp4"}));
      video.src=objectUrl;video.controls=true;video.setAttribute('controlslist','nodownload');video.load();
      ready=true;setButton("Play",false);
    }catch(error){
      console.error("Introduction video could not load",error);
      setButton("Retry video",false);
    }finally{loading=false}
  }
  play.addEventListener("click",event=>{
    if(!ready){event.preventDefault();load()}
  });
  addEventListener("pagehide",event=>{if(!event.persisted&&objectUrl)URL.revokeObjectURL(objectUrl)});
  load();
})();