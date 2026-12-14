// ---------- rebindable keys ----------
// Every gameplay key can be moved. The rest of the game still thinks in the
// default keys: a physical key press is translated to the default key of the
// action it is bound to before anything else sees it. Esc (pause), Enter and
// the arrow keys are fixed. Bindings are saved with the other settings.
const KACT=[['up','w','CLIMB · UP'],['left','a','CRAWL LEFT'],['down','s','DOWN · HIDE'],['right','d','CRAWL RIGHT'],['grab',' ','TENTACLE'],['ability','e','ABILITY · INFLATE'],
 ['wheel','q','ABILITY WHEEL'],['possess','f','POSSESS · BURST OUT'],['rip','c','RIP IN HALF'],['cocoon','g','COCOON'],['lure','z','KNOCK · HOLD: MIMIC'],['split','x','SPLIT · SWITCH'],
 ['map','m','FLOOR MAP'],['perks','tab','MUTATIONS (SURFACE)'],['voices','v','VOICES ON / OFF'],['restart','r','RESTART FLOOR']];
const KDEF=Object.fromEntries(KACT.map(a=>[a[0],a[1]]));
const KRESERVED=['escape','enter','arrowup','arrowdown','arrowleft','arrowright','meta','os','contextmenu','dead','unidentified','process'];
let KB={sel:0,listen:false,msg:'',msgT:0},KMAP=null,PADEV=false;
const bindOf=a=>(META.binds&&META.binds[a])||KDEF[a];
function keyName(k){if(k===' ')return'SPACE';if(k==='control')return'CTRL';if(k==='capslock')return'CAPS';if(k==='backspace')return'BKSP';return(k||'?').toUpperCase()}
const kn=a=>keyName(bindOf(a));
const kt=s=>s.replace(/\{(\w+)\}/g,(m,a)=>KDEF[a]!=null?kn(a):m);
function moveKeys(){const k=['up','left','down','right'].map(kn);return k.every(x=>x.length===1)?k.join(''):k.join('/')}
function buildKMap(){KMAP={};for(const[a,d]of KACT)KMAP[bindOf(a)]=d}
// a physical key becomes the default key of its action; a default key whose action moved elsewhere is ignored
function transKey(k){if(!KMAP)buildKMap();if(KMAP[k]!=null)return KMAP[k];for(const[a,d]of KACT)if(d===k&&bindOf(a)!==k)return null;return k}
function setBind(a,k){if(!META.binds)META.binds={};const old=bindOf(a);for(const[b]of KACT)if(b!==a&&bindOf(b)===k){META.binds[b]=old;KB.msg=KACT.find(x=>x[0]===b)[2]+' MOVED TO '+keyName(old);KB.msgT=2.4}
 META.binds[a]=k;for(const x in META.binds)if(META.binds[x]===KDEF[x])delete META.binds[x];buildKMap();saveMeta();for(const x in K)K[x]=false}
function resetBinds(){META.binds={};buildKMap();saveMeta();KB.msg='ALL KEYS RESET';KB.msgT=2;if(ac)sfx.squelch(.8)}
// ---------- the controls page (title menu and pause menu) ----------
const KROWS=KACT.length+1;
function krow(i){if(i===KACT.length)return{x:W/2-110,y:212,w:220,h:14};const c=i<8?0:1,r=i%8;return{x:22+c*222,y:68+r*18,w:214,h:16}}
function controlsKey(k){if(KB.listen){bindCapture(k);return true}
 if(k==='escape')return false;
 if(k==='arrowup'||k==='w'){KB.sel=KB.sel===KACT.length?7:(KB.sel%8===0?Math.min(KB.sel+7,KACT.length-1):KB.sel-1);mSfx('move');return true}
 if(k==='arrowdown'||k==='s'){KB.sel=KB.sel===KACT.length?0:(KB.sel%8===7||KB.sel===KACT.length-1?KACT.length:KB.sel+1);mSfx('move');return true}
 if(k==='arrowleft'||k==='a'||k==='arrowright'||k==='d'){if(KB.sel<KACT.length){KB.sel=KB.sel<8?Math.min(KB.sel+8,KACT.length-1):KB.sel-8;mSfx('move')}return true}
 if(k==='enter'||k===' '){if(KB.sel===KACT.length)resetBinds();else{KB.listen=true;mSfx('go')}return true}
 if(k==='delete'||k==='backspace'){if(KB.sel<KACT.length){const a=KACT[KB.sel][0];setBind(a,KDEF[a]);mSfx('back')}return true}
 return false}
function bindCapture(k){KB.listen=false;if(k==='escape'){mSfx('back');return}if(KRESERVED.includes(k)){KB.msg=keyName(k)+' IS RESERVED';KB.msgT=2;mSfx('back');return}
 setBind(KACT[KB.sel][0],k);mSfx('go')}
function controlsHover(){if(KB.listen||ptr.touch)return;for(let i=0;i<KROWS;i++){const r=krow(i);if(ptr.sx>=r.x&&ptr.sx<=r.x+r.w&&ptr.sy>=r.y&&ptr.sy<=r.y+r.h){if(KB.sel!==i){KB.sel=i;mSfx('move')}return}}}
function controlsClick(){if(KB.listen){KB.listen=false;return true}for(let i=0;i<KROWS;i++){const r=krow(i);if(ptr.sx>=r.x&&ptr.sx<=r.x+r.w&&ptr.sy>=r.y&&ptr.sy<=r.y+r.h){KB.sel=i;if(i===KACT.length)resetBinds();else{KB.listen=true;mSfx('go')}return true}}return false}
function keycap(s,x,y,on,warn){g.font='9px "Share Tech Mono",monospace';const w=Math.max(16,g.measureText(s).width+10);g.fillStyle=warn?'#5a0e1c':on?'#2a0a10':'#1a0a0c';g.fillRect(x-w,y,w,12);g.fillStyle=warn?'#ff6b7a':on?'#c42a3a':'#5a2a30';g.fillRect(x-w,y+11,w,1);
 g.strokeStyle=warn?'#ff8f9b':on?'#ff8f9b':'#6a3a40';g.lineWidth=1;g.strokeRect(x-w+.5,y+.5,w-1,11);txt(s,x-w/2,y+2,warn?'#fff':on?'#fff4ec':'#e0c0b8',9)}
function drawControls(){pageFrame('CONTROLS');const custom=META.binds&&Object.keys(META.binds).length;
 KACT.forEach(([a,d,l],i)=>{const r=krow(i),on=i===KB.sel,lis=on&&KB.listen,ch=bindOf(a)!==d;if(on)fleshSlab(r.x,r.y,r.w,r.h,1);else{g.fillStyle='rgba(30,6,10,.55)';g.fillRect(r.x,r.y,r.w,r.h)}
  txt(l,r.x+6,r.y+4,on?'#fff4ec':'#cfa8a0',8,'left');if(ch)txt('●',r.x+r.w-4,r.y+5,'#ffb24a',5,'right');
  keycap(lis?((time*2|0)%2?'PRESS A KEY':'...'):kn(a),r.x+r.w-(ch?10:3),r.y+2,on,lis)});
 const rr=krow(KACT.length),on=KB.sel===KACT.length;if(on)fleshSlab(rr.x,rr.y,rr.w,rr.h,1);else{g.fillStyle='rgba(30,6,10,.55)';g.fillRect(rr.x,rr.y,rr.w,rr.h)}txt(custom?'RESET ALL TO DEFAULTS':'ALL KEYS ARE DEFAULT',W/2,rr.y+3,on?'#fff4ec':custom?'#ffb24a':'#7a5a56',9);
 if(KB.msgT>0)KB.msgT-=1/60;txt(KB.listen?'PRESS THE NEW KEY · ESC CANCELS':KB.msgT>0?KB.msg:'CLICK OR ENTER: CHANGE · DEL: BACK TO DEFAULT · ARROWS: MOVE',W/2,230,KB.listen||KB.msgT>0?'#ffe066':'#c9a49c',8);
 txt('FIXED: ESC PAUSE · ARROW KEYS ALSO CRAWL · HOLD THE MOUSE TO REACH',W/2,239,'#8a6a66',7);
 txt('PAD: RT TENTACLE · A ABILITY · B POSSESS · X RIP · Y SPLIT · LB WHEEL · RB LURE · LT COCOON',W/2,246,'#8a6a66',6)}
