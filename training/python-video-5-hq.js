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
  // Reconstruct the verified v30 MP4 from the original parts and the v30 video corrections.
  async function correctedVideoV30(pieces){
    const blocks=await Promise.all(["video-parts/python-video-5-hq-v30-patch-01.txt","video-parts/python-video-5-hq-v30-patch-02.txt","video-parts/python-video-5-hq-v30-patch-03.txt","video-parts/python-video-5-hq-v30-patch-04.txt","video-parts/python-video-5-hq-v30-patch-05.txt","video-parts/python-video-5-hq-v30-patch-06.txt","video-parts/python-video-5-hq-v30-patch-07.txt"].map(async (url)=>{const response=await fetch(url);if(!response.ok)throw new Error("Updated video part unavailable");return (await response.text()).trim();}));
    const decoded=atob(blocks.join(""));
    const patch=Uint8Array.from(decoded,c=>c.charCodeAt(0));
    const view=new DataView(patch.buffer);
    if(patch.byteLength!==2602442||view.getUint32(0,true)!==0x31504456)throw new Error("Invalid title update");
    const length=view.getUint32(4,true),count=view.getUint32(8,true),literalLength=view.getUint32(12,true),literalStart=16+count*9;
    if(length!==40873393||literalStart+literalLength!==patch.byteLength)throw new Error("Incomplete title update");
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
  async function correctedVideoV31(pieces){
    const blocks=await Promise.all(["video-parts/python-video-5-hq-v31-patch-01.txt","video-parts/python-video-5-hq-v31-patch-02.txt","video-parts/python-video-5-hq-v31-patch-03.txt"].map(async (url)=>{const response=await fetch(url);if(!response.ok)throw new Error("Updated video part unavailable");return (await response.text()).trim();}));
    const decoded=atob(blocks.join(""));
    const patch=Uint8Array.from(decoded,c=>c.charCodeAt(0));
    const view=new DataView(patch.buffer);
    if(patch.byteLength!==920626||view.getUint32(0,true)!==0x31504456)throw new Error("Invalid title update");
    const length=view.getUint32(4,true),count=view.getUint32(8,true),literalLength=view.getUint32(12,true),literalStart=16+count*9;
    if(length!==40996212||literalStart+literalLength!==patch.byteLength)throw new Error("Incomplete title update");
    const original=await correctedVideoV30(pieces);
    let offset=0;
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
  async function correctedVideoV32(pieces){
    const blocks=await Promise.all(["video-parts/python-video-5-hq-v32-patch-01.txt","video-parts/python-video-5-hq-v32-patch-02.txt","video-parts/python-video-5-hq-v32-patch-03.txt","video-parts/python-video-5-hq-v32-patch-04.txt","video-parts/python-video-5-hq-v32-patch-05.txt","video-parts/python-video-5-hq-v32-patch-06.txt","video-parts/python-video-5-hq-v32-patch-07.txt","video-parts/python-video-5-hq-v32-patch-08.txt","video-parts/python-video-5-hq-v32-patch-09.txt","video-parts/python-video-5-hq-v32-patch-10.txt","video-parts/python-video-5-hq-v32-patch-11.txt","video-parts/python-video-5-hq-v32-patch-12.txt","video-parts/python-video-5-hq-v32-patch-13.txt","video-parts/python-video-5-hq-v32-patch-14.txt","video-parts/python-video-5-hq-v32-patch-15.txt"].map(async (url)=>{const response=await fetch(url);if(!response.ok)throw new Error("Updated video part unavailable");return (await response.text()).trim();}));
    const decoded=atob(blocks.join(""));
    const patch=Uint8Array.from(decoded,c=>c.charCodeAt(0));
    const view=new DataView(patch.buffer);
    if(patch.byteLength!==6589469||view.getUint32(0,true)!==0x31504456)throw new Error("Invalid title update");
    const length=view.getUint32(4,true),count=view.getUint32(8,true),literalLength=view.getUint32(12,true),literalStart=16+count*9;
    if(length!==38959538||literalStart+literalLength!==patch.byteLength)throw new Error("Incomplete title update");
    const original=await correctedVideoV31(pieces);
    let offset=0;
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
  async function correctedVideo(pieces){
    const blocks=await Promise.all(["video-parts/python-video-5-hq-v35-patch-01.txt","video-parts/python-video-5-hq-v35-patch-02.txt","video-parts/python-video-5-hq-v35-patch-03.txt","video-parts/python-video-5-hq-v35-patch-04.txt","video-parts/python-video-5-hq-v35-patch-05.txt","video-parts/python-video-5-hq-v35-patch-06.txt","video-parts/python-video-5-hq-v35-patch-07.txt"].map(async (url)=>{const response=await fetch(url);if(!response.ok)throw new Error("Updated video part unavailable");return (await response.text()).trim();}));
    const decoded=atob(blocks.join(""));
    const patch=Uint8Array.from(decoded,c=>c.charCodeAt(0));
    const view=new DataView(patch.buffer);
    if(patch.byteLength!==2881897||view.getUint32(0,true)!==0x31504456)throw new Error("Invalid title update");
    const length=view.getUint32(4,true),count=view.getUint32(8,true),literalLength=view.getUint32(12,true),literalStart=16+count*9;
    if(length!==37759060||literalStart+literalLength!==patch.byteLength)throw new Error("Incomplete title update");
    const original=await correctedVideoV32(pieces);
    let offset=0;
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