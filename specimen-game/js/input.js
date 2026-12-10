// ---------- input ----------
function act(){audio();if(state==='title'){MP.mode=null;state='play';return true}
 if(state==='result'){backToTitle();return true}
 if(state==='dead'&&MP.mode==='surv'){if(survOver())backToTitle();return true}
 if(state==='lobby'){if(MP.st==='lobby'){MP.ready=!MP.ready;sendPresence(true)}return true}
 if(state==='dead'){restart();state='play';return true}
 if(state==='win'){total=0;for(const k in UP)UP[k]=0;load(0,4);state='play';return true}return false}
function pos(e){const r=cv.getBoundingClientRect();ptr.sx=(e.clientX-r.left)/r.width*W;ptr.sy=(e.clientY-r.top)/r.height*H;ptr.x=ptr.sx+camX;ptr.y=ptr.sy;ptr.seen=true;ptr.touch=e.pointerType!=='mouse'}
function btns(e){if(e.pointerType==='mouse'){GI.mouse=!!(e.buttons&3);GI.both=(e.buttons&3)===3}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pos(e);if(state==='upgrade'){pickCard(cardAt(ptr.sx,ptr.sy));return}
 if(state==='title'){const m=menuAt(ptr.sx,ptr.sy);if(m===1){openLobby('race');return}if(m===2){openLobby('surv');return}}
 if(state==='lobby'){lobbyClick();return}if(act())return;if(e.pointerType==='mouse')btns(e);else ptr.down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{pos(e);btns(e);if(UPG&&UPG.pick<0)UPG.hov=cardAt(ptr.sx,ptr.sy)});
cv.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')btns(e);else ptr.down=false});
cv.addEventListener('pointercancel',()=>{ptr.down=false;GI.mouse=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(e.target&&e.target.tagName==='INPUT')return;
 if(state==='lobby'){e.preventDefault();if(k==='escape'){if(MP.st==='menu'||MP.st==='lobby')backToTitle();else{hideCode();MP.st='menu'}}else if(MP.st==='menu'&&k==='1')createRoom();else if(MP.st==='menu'&&k==='2')joinPrompt();else if(MP.st==='lobby'&&k===' '&&MP.mode!=='pending'){MP.ready=!MP.ready;sendPresence(true)}return}if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();audio();
 if(state==='upgrade'){if(k>='1'&&k<='3')pickCard(+k-1);return}
 if(state==='title'&&k==='2'){openLobby('race');return}if(state==='title'&&k==='3'){openLobby('surv');return}if(state==='title'&&k==='1'){act();return}
 if((state==='lobby'||state==='result')&&k==='escape'){if(state==='lobby'||MP.st!=='dead'||survOver())backToTitle();return}
 if(state!=='play'&&(k===' '||k==='enter')){act();return}K[k]=true;if(e.repeat)return;
 if(k===' ')GI.key=true;if(k==='e'||k==='shift')roar();if(k==='f')possess();if(k==='q')whip();if(k==='x')spit();if(k==='g')quillBurst();if(k==='z')pounce();if(k==='b')brood();if(k==='r'&&state==='play'&&MP.mode!=='surv')restart()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();K[k]=false;if(k===' ')GI.key=false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;ptr.down=false;GI.mouse=GI.key=GI.btn=GI.vtx=false});
const bG=document.getElementById('bGrab');bG.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(!act())GI.btn=true});
for(const ev of['pointerup','pointerleave','pointercancel'])bG.addEventListener(ev,()=>{GI.btn=false});
for(const b of document.querySelectorAll('.bar button'))b.addEventListener('contextmenu',e=>e.preventDefault());
document.getElementById('bRoar').addEventListener('click',()=>{if(!act())roar()});
document.getElementById('bPos').addEventListener('click',()=>{if(!act())possess()});
document.getElementById('bWhip').addEventListener('click',()=>whip());document.getElementById('bQuill').addEventListener('click',()=>quillBurst());document.getElementById('bPounce').addEventListener('click',()=>pounce());document.getElementById('bBrood').addEventListener('click',()=>brood());
{const v=document.getElementById('bVortex');v.addEventListener('pointerdown',e=>{e.preventDefault();GI.vtx=true});for(const ev of['pointerup','pointerleave','pointercancel'])v.addEventListener(ev,()=>{GI.vtx=false})}
document.getElementById('bRip').addEventListener('pointerdown',e=>{e.preventDefault();GI.rip=true});document.getElementById('bAcid').addEventListener('click',()=>spit());
document.getElementById('bRe').addEventListener('click',()=>{audio();if(state==='play')restart();else act()});
