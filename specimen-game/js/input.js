// ---------- input ----------
function act(){audio();if(state==='title'){MP.mode=null;startIntro();return true}
 if(state==='intro'){skipIntro();return true}
 if(state==='result'){backToTitle();return true}
 if(state==='dead'&&MP.mode==='surv'){if(survOver())backToTitle();return true}
 if(state==='lobby'){if(MP.st==='lobby'){MP.ready=!MP.ready;sendPresence(true)}return true}
 if(state==='dead'){restart();state='play';return true}
 if(state==='win'){total=0;for(const k in UP)UP[k]=0;load(0,4);state='play';return true}return false}
function pos(e){const r=cv.getBoundingClientRect();ptr.sx=(e.clientX-r.left)/r.width*W;ptr.sy=(e.clientY-r.top)/r.height*H;ptr.x=ptr.sx+camX;ptr.y=ptr.sy;ptr.seen=true;ptr.touch=e.pointerType!=='mouse'}
function btns(e){if(e.pointerType==='mouse'){GI.mouse=!!(e.buttons&3);GI.both=(e.buttons&3)===3}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pos(e);audio();if(state==='editor'){edDown(e);return}if(state==='bossintro'){skipBossIntro();return}if(state==='news'){newsAny();return}if(CS){skipCS();return}if(state==='intro'){skipIntro();return}if(state==='perks'){perkClick();return}if(state==='upgrade'){pickCard(cardAt(ptr.sx,ptr.sy));return}
 if(state==='title'){titleClick();return}if(state==='pause'){pauseClick();return}if(state==='note'||state==='map'){state='play';return}
 if(state==='lobby'){lobbyClick();return}if(act())return;if(e.pointerType==='mouse')btns(e);else ptr.down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{pos(e);btns(e);if(state==='editor'){edMove();return}if((state==='title'||state==='pause')&&TP==='how')controlsHover();else if(state==='title')menuHover();if(UPG&&UPG.pick<0)UPG.hov=cardAt(ptr.sx,ptr.sy);if(state==='perks'){const a=perkAt(ptr.sx,ptr.sy);if(a)PK.sel=a}});
cv.addEventListener('pointerup',e=>{if(state==='editor')edUp();if(e.pointerType==='mouse')btns(e);else ptr.down=false});
cv.addEventListener('pointercancel',()=>{ptr.down=false;GI.mouse=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{const raw=e.key.toLowerCase();let k=raw;if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;if(KB.listen&&(state==='title'||state==='pause')){e.preventDefault();if(!e.repeat)bindCapture(raw);return}if(state==='editor'){e.preventDefault();if(!e.repeat)edKey(k);return}if(state==='bossintro'){e.preventDefault();if(!e.repeat)skipBossIntro();return}if(state==='news'){e.preventDefault();if(!e.repeat)newsAny();return}if(state==='dead'&&L&&L.arena&&k==='escape'){backToTitle();return}if(CS){e.preventDefault();if(!e.repeat)skipCS();return}if(state==='intro'){e.preventDefault();if(!e.repeat)skipIntro();return}
 if(!PADEV&&!['title','lobby','pause','upgrade'].includes(state)){k=transKey(raw);if(k==null){e.preventDefault();return}}
 if(k==='v'&&!e.repeat){toggleVoices();return}
 if(state==='lobby'){e.preventDefault();if(k==='escape'){if(MP.st==='menu'||MP.st==='lobby')backToTitle();else{hideCode();MP.st='menu'}}else if(MP.st==='menu'&&k==='1')createRoom();else if(MP.st==='menu'&&k==='2')joinPrompt();else if(k==='b'&&(MP.st==='menu'||(MP.st==='lobby'&&MP.mode!=='pending'&&!rivalsHere().length)))startBot();else if(MP.st==='lobby'&&k===' '&&MP.mode!=='pending'){MP.ready=!MP.ready;sendPresence(true)}return}if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();audio();
 if(state==='perks'){e.preventDefault();perkKey(k);return}
 if(k==='tab'){e.preventDefault();if(state==='play')openPerks();return}
 if(state==='upgrade'){if(k>='1'&&k<='3')pickCard(+k-1);return}
 if(state==='title'){e.preventDefault();titleKey(k);return}
 if(state==='pause'){e.preventDefault();pauseKey(k);return}
 if(state==='note'){e.preventDefault();if(!e.repeat)state='play';return}
 if(state==='map'){e.preventDefault();if(!e.repeat&&(k==='m'||k==='escape'))state='play';return}
 if(k==='m'&&state==='play'&&!e.repeat){openMap();return}
 if(k==='escape'&&state==='play'){pauseOpen();return}
 if((state==='lobby'||state==='result')&&k==='escape'){if(state==='lobby'||MP.st!=='dead'||survOver())backToTitle();return}
 if(state!=='play'&&(k===' '||k==='enter')){act();return}K[k]=true;if(e.repeat)return;
 if(k===' ')GI.key=true;if(k==='e')useAbility();if(k==='g')cocoonKey();if(k==='z')lureDown();if(k==='s'&&state==='play')hideKey();if(k==='q')wheelDown();if(k==='f')possess();if(k==='x'&&state==='play')splitKey();if(k==='r'&&state==='play'&&MP.mode!=='surv'&&MP.mode!=='hunt')restart()});
addEventListener('keyup',e=>{const raw=e.key.toLowerCase(),k=PADEV?raw:transKey(raw);if(k==null)return;K[k]=false;if(k===' ')GI.key=false;if(k==='q')wheelUp();if(k==='z')lureUp()});
cv.addEventListener('wheel',e=>{if(state!=='play')return;e.preventDefault();abCycle(e.deltaY>0?1:-1)},{passive:false});
addEventListener('blur',()=>{for(const k in K)K[k]=false;ptr.down=false;GI.mouse=GI.key=GI.btn=false;AB.down=false;AB.wheel=false});
const bG=document.getElementById('bGrab');bG.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(!act())GI.btn=true});
for(const ev of['pointerup','pointerleave','pointercancel'])bG.addEventListener(ev,()=>{GI.btn=false});
for(const b of document.querySelectorAll('.bar button'))b.addEventListener('contextmenu',e=>e.preventDefault());
document.getElementById('bPos').addEventListener('click',()=>{if(!act())possess()});
document.getElementById('bPerk').addEventListener('click',()=>{if(state==='perks')closePerks();else openPerks()});
document.getElementById('bRip').addEventListener('pointerdown',e=>{e.preventDefault();GI.rip=true});
{const b=document.getElementById('bAbil');b.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(!act())abDown()});for(const ev of['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,()=>abUp())}
document.getElementById('bRe').addEventListener('click',()=>{audio();if(state==='play')restart();else act()});
