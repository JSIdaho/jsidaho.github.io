(()=> {
  "use strict";
  const v=document.getElementById("level-video"), b=document.getElementById("smartphone-video");
  if(!v||!b)return;
  const close=document.createElement("button");
  close.type="button"; close.className="smartphone-video-exit"; close.hidden=true;
  close.textContent="Exit full screen"; close.setAttribute("aria-label","Exit full screen");
  document.body.appendChild(close);
  const sync=()=>{b.disabled=v.readyState<1};
  for(const event of ["loadedmetadata","canplay","emptied","error"])v.addEventListener(event,sync);
  sync();
  function exitExpanded(){
    v.classList.remove("smartphone-video-expanded");
    document.body.classList.remove("smartphone-view-active");
    close.hidden=true;
    b.focus();
  }
  function expand(){
    v.classList.add("smartphone-video-expanded");
    document.body.classList.add("smartphone-view-active");
    close.hidden=false;
    close.focus();
  }
  close.addEventListener("click",exitExpanded);
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&!close.hidden)exitExpanded();
  });
  b.addEventListener("click",()=>{
    if(v.readyState<1)return;
    // Invoke native fullscreen directly within the user's tap, especially for iOS Safari.
    if(typeof v.webkitEnterFullscreen==="function"&&v.webkitSupportsFullscreen){
      try{v.webkitEnterFullscreen()}catch{expand()}
    }else if(typeof v.requestFullscreen==="function"&&document.fullscreenEnabled!==false){
      try{Promise.resolve(v.requestFullscreen()).catch(expand)}catch{expand()}
    }else if(typeof v.webkitRequestFullscreen==="function"){
      try{v.webkitRequestFullscreen()}catch{expand()}
    }else{expand()}
    v.play().catch(()=>{});
  });
})();