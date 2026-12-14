// ---------- start ----------
{const fs=document.getElementById('fs');fs.addEventListener('click',()=>{try{const d=document;if(d.fullscreenElement)d.exitFullscreen();else d.documentElement.requestFullscreen().catch(()=>{})}catch(e){}});
 document.addEventListener('fullscreenchange',()=>{fs.textContent=document.fullscreenElement?'Exit full screen':'Full screen'})}
load(0,4);
let last=0;function loop(t){const dt=Math.min(.033,(t-last)/1000||0);last=t;padPoll();tickCine(dt);update(dt*slowK());draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
