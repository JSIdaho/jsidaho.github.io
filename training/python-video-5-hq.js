(()=> {
  "use strict";
  const video=document.getElementById("level-video");
  if(!video) return;
  const play=video.previousElementSibling?.querySelector(".training-play");
  if(!play) return;
  const sizes=[9000000,9000000,9000000,9000000,8907958];
  const urls=sizes.map((_,i)=>"video-parts/python-video-5-hq-v27.part-"+String(i+1).padStart(2,"0")+".mp4");
  let loading=false,ready=false,objectUrl=null;
  const setButton=(label,disabled)=>{play.textContent=label;play.setAttribute("aria-label",label);play.disabled=disabled};
  // Reconstruct the verified v28 MP4 from the original parts and the small v28 correction.
  async function correctedVideo(pieces){
    const response=await fetch("video-parts/python-video-5-hq-v28-title-patch.txt");
    if(!response.ok)throw new Error("Introduction title update unavailable");
    const decoded=atob((await response.text()).trim());
    const patch=Uint8Array.from(decoded,c=>c.charCodeAt(0));
    const view=new DataView(patch.buffer);
    if(patch.byteLength!==520021||view.getUint32(0,true)!==0x31504456)throw new Error("Invalid title update");
    const length=view.getUint32(4,true),count=view.getUint32(8,true),literalLength=view.getUint32(12,true),literalStart=16+count*9;
    if(length!==44776495||literalStart+literalLength!==patch.byteLength)throw new Error("Incomplete title update");
    const original=new Uint8Array(sizes.reduce((a,b)=>a+b,0));
    let offset=0;for(const piece of pieces){original.set(new Uint8Array(piece),offset);offset+=piece.byteLength}
    const output=new Uint8Array(length);offset=0;
    for(let i=0;i<count;i++){
      const p=16+i*9,type=view.getUint8(p),start=view.getUint32(p+1,true),n=view.getUint32(p+5,true);
      const source=type===0?original:type===1?patch.subarray(literalStart):null;
      if(!source||start+n>source.length||offset+n>output.length)throw new Error("Invalid title update range");
      output.set(source.subarray(start,start+n),offset);offset+=n;
    }
    if(offset!==output.length)throw new Error("Incomplete updated video");
    return output;
  }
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
      const updated=await correctedVideo(pieces);
      objectUrl=URL.createObjectURL(new Blob([updated],{type:"video/mp4"}));
      video.src=objectUrl;video.controls=true;video.load();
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