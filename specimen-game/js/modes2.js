// ---------- New Game+, the Pit (endless arena), best-run ghosts, floor select ----------
const ngp=()=>(RUN&&RUN.ngp)||0;
function startNGP(){if(!META.ngUP){msg='FINISH THE CAMPAIGN TO UNLOCK NEW GAME+';msgT=2;return}audio();MP.mode=null;for(const k in UP)UP[k]=0;Object.assign(UP,META.ngUP);total=0;WI.planet=0;newRun();RUN.ngp=(META.ngc||0)+1;
 load(0,10);state='play';saveRun();msg='NEW GAME+ '+RUN.ngp+' · YOUR MUTATIONS REMAIN';msgT=3.5}
function startFloor(i){audio();MP.mode=null;for(const k in UP)UP[k]=0;total=0;WI.planet=0;newRun();RUN.practice=true;load(i,4+Math.floor(i*1.3));state='play';msg='FLOOR SELECT · '+LV[i].name;msgT=3}
// harder floors in NG+: extra guards and armed staff
function ngpExtras(){if(!ngp()||L.city||MP.mode||L.custom||L.tut||L.arena)return;const n=Math.min(5,1+ngp());for(let i=0;i<n;i++){const p=floorSpot(200);if(p){const h=mkHum(p.x,p.y,'g');h.dir=Math.random()<.5?-1:1;hum.push(h)}}
 for(const h of hum)if(h.t==='s'&&!h.arm&&Math.random()<.2)armOne(h)}
function floorSpot(minD){for(let i=0;i<300;i++){const tx=1+Math.random()*(COLS-2)|0,ty=2+Math.random()*(ROWS-4)|0;if(map[ty][tx]!=='.'||map[ty-1][tx]!=='.'||map[ty+1][tx]!=='#')continue;const x=tx*T+6;if(P&&Math.hypot(x-P.x,(ty+1)*T-P.y)<(minD||0))continue;return{x,y:(ty+1)*T-5.6,tx,ty}}return null}
{const _pe=playEnding;playEnding=function(then){META.ngUP={...UP};META.ngc=Math.max(META.ngc||0,ngp());saveMeta();unlock('ngplus');return _pe(then)}}
{const _mf=maybeFlashback;maybeFlashback=function(){const had=!MP.mode&&FB[lvi]&&!RUN.fb[lvi];_mf();if(had){META.films=META.films||{};META.films['fb'+lvi]=1;saveMeta()}}}
// ---------- the Pit ----------
let ARENA=null;
const ARENAL=(()=>{const m=genFloor(4242,60,{theme:'reactor',guards:0,drones:0,acid:.08,grates:.1,vents:.25,start:true,startBand:2});
 return{name:'THE PIT · ENDLESS',quota:9999,cols:60,map:m.map(r=>r.join('').replace(/[sgfzkmTXHK]/g,'.')),theme:'reactor',arena:true,amb:'#3e3a4c',lampc:'rgba(255,170,150,.45)'}})();
function startArena(){audio();MP.mode=null;for(const k in UP)UP[k]=0;total=0;newRun();load(0,8,ARENAL);state='play'}
function arenaInit(){ARENA={wave:0,st:'pre',t:3.5,q:[],qt:0,best:META.arena||0};msg='THE PIT · SURVIVE THE WAVES';msgT=3}
const arenaLeft=()=>hum.filter(h=>!h.dead&&h.ar).length+ARENA.q.length+bosses.filter(b=>!b.dead&&!b.broken&&b.ar).length;
function startWave(n){const A=ARENA;A.wave=n;A.st='fight';A.q=[];const N=3+n*2;
 for(let i=0;i<N;i++){const r=Math.random();let t='s';if(n>=2&&r<.22+n*.025)t='g';else if(n>=3&&r<.32+n*.02)t='k';else if(n>=4&&r<.42+n*.015)t='f';else if(n>=6&&r<.52)t='z';A.q.push(t)}
 if(n%5===0)A.q.push('B'+['warden','mech','subj'][((n/5)-1)%3]);if(n>=6)for(let i=0;i<Math.floor((n-4)/2);i++)A.q.push('T');
 A.qt=.6;msg='WAVE '+n;msgT=2.4;if(ac)sfx.horn();shake=Math.max(shake,3)}
function spawnArena(t){const p=floorSpot(150);if(!p)return;for(let k=0;k<8;k++)steam.push({x:p.x,y:p.y-4,vx:(Math.random()-.5)*40,vy:-30,r:2,t:0,T:.7});
 if(t==='T'){tur.push({x:p.x,y:p.y-40,cd:1.5,a:1.57,dead:false,bob:Math.random()*6,hp:2});return}
 if(t[0]==='B'){const k=t.slice(1),D=BDEF[k],b=spawnBoss(k,p.x,p.y+5.6-D.hh-.5,false);b.ar=true;b.awake=true;b.max=b.hp=Math.round(D.hp*(1+ARENA.wave*.04));bossEntrance(b);return}
 const h=mkHum(p.x,p.y,t);h.ar=true;h.alert=t==='s'?0:1.5;if(t!=='s')h.inv={x:P.x,y:P.y,t:12};if(t==='s'&&Math.random()<.2+ARENA.wave*.02)armOne(h);hum.push(h)}
function updArena(dt){if(!L.arena||!ARENA||state!=='play')return;const A=ARENA;
 if(A.st==='pre'||A.st==='rest'){A.t-=dt;if(A.st==='rest'&&P.bio<P.max&&Math.random()<dt*2)P.bio++;if(A.t<=0)startWave(A.wave+1);return}
 A.qt-=dt;if(A.q.length&&A.qt<=0){A.qt=.45;spawnArena(A.q.shift())}
 for(const h of hum)if(h.ar&&!h.dead&&h.t!=='s'&&!h.inv&&Math.random()<dt*.5)h.inv={x:P.x,y:P.y,t:8};
 if(!arenaLeft()){A.st='rest';A.t=5;P.bio+=3;P.pulse=1;msg='WAVE '+A.wave+' CLEARED';msgT=2.4;if(ac)sfx.clear();if(A.wave>(META.arena||0)){META.arena=A.wave;saveMeta()}if(A.wave>=10)unlock('arena10');
  if(A.wave%3===0&&chamber){chamber.used=false;msg+=' · UPGRADE CHAMBER RECHARGED'}}}
function arenaHud(){const A=ARENA;if(!A)return'';return A.st==='fight'?'WAVE '+A.wave+' · '+arenaLeft()+' LEFT':A.st==='pre'?'GET READY':'NEXT WAVE IN '+Math.ceil(A.t)}
function drawArenaDead(){g.fillStyle='rgba(30,0,6,.78)';g.fillRect(0,0,W,H);txt('EATEN BY THE PIT',W/2,74,'#ff6b7a',46,'center','Teko,sans-serif');
 txt('YOU LASTED '+Math.max(0,(ARENA?ARENA.wave:1)-1)+' WAVES · BEST '+(META.arena||0),W/2,130,'#e9d8d0',14);txt('CLICK TO GO AGAIN · ESC FOR THE MENU',W/2,160,'#ffb24a',12)}
// ---------- best-run ghost ----------
let GHOST={rec:[],t:0,play:null};const GH_DT=.125;
const ghostOK=()=>!(MP.mode||L.city||L.set||L.custom||L.arena||L.tut||L.hunt);
function ghostInit(){GHOST={rec:[],t:0,play:null};if(!ghostOK()||META.ghost===false)return;const all=store.get('specimen-ghost-v1')||{};GHOST.play=all[lvi]||null}
function ghostRec(dt){if(state!=='play'||!P||!ghostOK())return;GHOST.t+=dt;if(GHOST.t>=GH_DT){GHOST.t-=GH_DT;if(GHOST.rec.length<27000)GHOST.rec.push(Math.round(P.x),Math.round(P.y),Math.round(P.R))}}
function ghostSave(){if(!ghostOK()||GHOST.rec.length<6)return;const all=store.get('specimen-ghost-v1')||{};all[lvi]=GHOST.rec;store.set('specimen-ghost-v1',all)}
function drawGhostRun(){const p=GHOST.play;if(!p||p.length<6||state!=='play'||META.ghost===false)return;const n=p.length/3,f=Math.min(n-1,(L.ft||0)/GH_DT),i=Math.floor(f),k=f-i,a=i*3,b=Math.min(n-1,i+1)*3;
 const x=p[a]+(p[b]-p[a])*k,y=p[a+1]+(p[b+1]-p[a+1])*k;if(Math.abs(wd(x,P.x))>W)return;g.globalAlpha=f>=n-1?.18:.32;drawGhost(x,y,{R:p[a+2],fa:-1.57,m:'blob'},['#d6f0ff','#5f8fb8','#16263a'],'');g.globalAlpha=1;
 txt('BEST RUN',x,y-p[a+2]-14,'rgba(200,230,255,.55)',8)}
function updModes2(dt){updArena(dt);ghostRec(dt);updSpits(dt);updTutorial(dt)}
// floor setup that has to wait until everything exists
function postLoad(){armStaff();ngpExtras();ghostInit();if(L.arena)arenaInit();if(L.tut)tutInit();else TUT=null;
 if(!L.city&&!MP.mode&&!L.arena&&!L.tut&&!L.custom)PAT=4+Math.random()*4}
