// ---------- props: things to throw, smash, hide in, flood and electrify ----------
// Barrels, crates, lockers, specimen tanks and water pipes are real objects
// (their art is painted once into a little sprite by the decor painters).
// Grab a loose object with the tentacle and let go mid-swing to throw it.
// Red barrels explode, green ones spill acid. Torn-off grates, doors and
// cameras become throwables too. Burst pipes flood the room; a snapped power
// cable electrifies any water it touches.
let OBJ=[],SPOTS=[],PEND=[],FLOODS=[],ELEC={set:null,t:0,re:0},BOOMFX=[],ZAPFX=[],BSRC=null,BIGHINT=0;
function initProps(){OBJ=[];SPOTS=[];PEND=[];FLOODS=[];ELEC={set:null,t:0,re:0};BOOMFX=[];ZAPFX=[]}
const DYNP={barrel:1,crate:1,locker:1,tank:1,bigtank:1,cryopod:1,pipe:1};
const PSZ={barrel:[1,1],crate:[1,1],locker:[1,2],tank:[1,2],bigtank:[2,3],cryopod:[1,2],pipe:[1,3],box:[1,3],hvent:[1,1]};
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// map characters a level (or the level editor) can use to place props directly
const PTILE={R:['barrel',.1],U:['crate',.5],J:['locker',.5],Y:['tank',.1],P:['pipe',.5],E:['box',.5],Z:['hvent',.5]};
function propTile(c,x,y,row){const p=PTILE[c];if(!p)return false;PEND.push([p[0],x,y,p[1]]);row[x]='.';return true}
function paintXBarrel(b,x,y){b.fillStyle='#a3261c';b.fillRect(x+2,y-12,8,12);b.fillStyle='#6a140e';b.fillRect(x+2,y-12,2,12);b.fillRect(x+2,y-9,8,1);b.fillRect(x+2,y-4,8,1);b.fillStyle='#d9d6cc';b.fillRect(x+3,y-12,6,1);
 b.fillStyle='#f0c040';b.beginPath();b.moveTo(x+6,y-8.5);b.lineTo(x+8.6,y-4.8);b.lineTo(x+3.4,y-4.8);b.fill();b.fillStyle='#a3261c';b.fillRect(x+5.5,y-7,1,1.4)}
function paintTBarrel(b,x,y){b.fillStyle='#3a7a3a';b.fillRect(x+2,y-12,8,12);b.fillStyle='#22502a';b.fillRect(x+2,y-12,2,12);b.fillRect(x+2,y-9,8,1);b.fillRect(x+2,y-4,8,1);
 b.strokeStyle='#d8ff9a';b.lineWidth=.8;b.beginPath();b.arc(x+6,y-6.5,1.8,0,7);b.stroke();b.fillStyle='rgba(140,255,80,.6)';b.fillRect(x+8,y-12,1,4)}
function addProp(k,x,y,r){let o;const cx=x+6;
 if(k==='barrel')o={x:cx,y:y-6,hw:4,hh:6,dyn:true,hp:r<.3?1:2,xb:r<.3};
 else if(k==='crate')o={x:cx,y:y-4,hw:5,hh:4,dyn:true,hp:2.5};
 else if(k==='locker')o={x:cx,y:y-11.5,hw:5,hh:11.5,spot:true,fy:y};
 else if(k==='hvent')o={x:cx,y:y-3.5,hw:5,hh:3.5,spot:true,fy:y};
 else if(k==='tank'||k==='cryopod')o={x:cx,y:y-11.5,hw:5,hh:11,hp:1.4,spec:k==='tank'?(r<.5?2:0):(r<.4?3:0)};
 else if(k==='bigtank')o={x:x+12,y:y-17,hw:10,hh:16,hp:2.2,spec:4};
 else if(k==='pipe')o={x:cx,y:y-17,hw:3,hh:17,hp:1.2};
 else o={x:cx,y:y-26,hw:4,hh:4,hp:.8,fy:y};
 Object.assign(o,{k,vx:0,vy:0,rot:0,vr:0,rest:true,held:false,dead:false,age:0,sh:0,hc:0,r});OBJ.push(o);if(o.spot)SPOTS.push(o);return o}
// paint a decor prop into its own sprite so it can move or break later
function propDecor(b,x,y,r,k,w,hh){if(k==='box'||k==='hvent')return addProp(k,x,y,r);
 const c=mkc(w*T+8,hh*T+8),cx=c.getContext('2d'),gl0=GL.length,dc0=DECO.length;(k==='barrel'?(r<.3?paintXBarrel:paintTBarrel):PROP[k])(cx,4,hh*T+4,r);
 const dx=x-4,dy=y-(hh*T+4);for(let i=gl0;i<GL.length;i++){GL[i][0]+=dx;GL[i][1]+=dy}const deco=DECO.slice(dc0);for(const d of deco){d.x+=dx;d.y+=dy}
 const o=addProp(k,x,y,r);o.spr=c;o.ox=dx-o.x;o.oy=dy-o.y;o.deco=deco;o.gl=GL.slice(gl0);return o}
function spawnObj(k,x,y,o2){const o=Object.assign({k,x,y,hw:4,hh:4,dyn:true,hp:3,vx:0,vy:0,rot:0,vr:(Math.random()-.5)*8,rest:false,held:false,dead:false,age:0,sh:0,hc:.15},o2||{});OBJ.push(o);return o}
// props placed by the level file, then a few guaranteed lockers, barrels, vents and power boxes
function preProps(taken){for(const[k,tx,ty,r]of PEND){const[w,h]=PSZ[k]||[1,1];for(let x=tx;x<tx+w;x++)taken.add(x+','+ty);propDecor(null,tx*T,(ty+1)*T,r,k,w,h)}PEND=[]}
function extraProps(b,taken){if(L.city||L.custom||L.tut)return;const cands=[];
 for(let ty=2;ty<ROWS-1;ty++)for(let tx=1;tx<COLS-1;tx++){if(map[ty][tx]!=='.'||map[ty-1][tx]!=='.'||map[ty+1][tx]!=='#'||taken.has(tx+','+ty))continue;if(P&&Math.hypot(tx*T+6-P.x,(ty+1)*T-P.y)<46)continue;cands.push([tx,ty,hash(tx*13+lvi*7,ty*31+3)])}
 cands.sort((a,b)=>a[2]-b[2]);const have=k=>OBJ.filter(o=>o.k===k).length;
 const want=[['locker',Math.max(2,Math.round(COLS/34)),2],['barrel',Math.max(2,Math.round(COLS/26)),1],['hvent',Math.max(1,Math.round(COLS/48)),1],['box',lvi>0||L.arena?Math.max(1,Math.round(COLS/56)):0,3],['pipe',Math.max(1,Math.round(COLS/50)),3]];
 for(const[k,n,ht]of want){let need=n-have(k);for(const c of cands){if(need<=0)break;const[tx,ty]=c;if(taken.has(tx+','+ty))continue;let ok=true;for(let y=ty;y>ty-ht;y--)if(map[y][tx]!=='.')ok=false;if(!ok)continue;
   taken.add(tx+','+ty);taken.add((tx+1)+','+ty);taken.add((tx-1)+','+ty);propDecor(b,tx*T,(ty+1)*T,k==='barrel'?.05+hash(tx,ty)*.2:.5,k,1,PSZ[k][1]);need--}}}
// ---------- hitting things ----------
function breakAt(x,y,r,amt){if(!L)return;amt=amt||1;for(const l of lamps)if(!l.br&&Math.hypot(wd(l.x,x),l.y+2-y)<r)breakLamp(l);
 for(const c of CAMS)if(!c.dead&&Math.hypot(wd(c.x,x),c.y-y)<r+2)killCam(c);
 for(const o of OBJ){if(o.dead||o===BSRC||o.held||o.broken)continue;if(Math.abs(wd(o.x,x))>o.hw+r||Math.abs(o.y-y)>o.hh+r)continue;hitProp(o,amt,x,y)}}
function hitProp(o,amt,x,y,force){if(o.spot||o.k==='wire'||o.k==='door'||o.k==='grate'||o.k==='cam'||o.k==='plank')return;if(o.hc>0&&amt<2&&!force)return;o.hc=.15;o.sh=.2;
 if(o.k==='barrel'){o.hp-=amt;if(o.xb){if(o.hp<=0||amt>=.9){if(!(o.fuse>0))o.fuse=.12}}else if(o.hp<=0)breakBarrel(o);else if(ac)sfx.clank();if(o.rest&&amt>=1){o.rest=false;o.vy=-60;o.vx=(o.x-x>0?1:-1)*60}return}
 if(o.k==='crate'){o.hp-=amt;if(o.hp<=0)smashCrate(o);else{if(ac)sfx.thud();if(amt>=1){o.rest=false;o.vy=-50}}return}
 o.hp-=amt;if(o.k==='pipe'){if(ac)sfx.clang(false);sparks(x,y,3,'#cfe8ff');if(o.hp<=0&&!o.burst)burstPipe(o)}
 else if(o.k==='box'){sparks(o.x,o.y,6,'#ffe066');if(o.hp<=0&&!o.broken)breakBox(o)}
 else{if(ac)sfx.glass(.25);if(o.hp<=0&&!o.broken)breakTank(o)}}
function propShot(b){for(const o of OBJ){if(o.dead||o.spot||o.held||o.broken||o.burst||!PSZ[o.k])continue;if(Math.abs(wd(b.x,o.x))<o.hw&&Math.abs(b.y-o.y)<o.hh){sparks(b.x,b.y,4);hitProp(o,b.f?1:.6,b.x,b.y,true);return true}}return false}
function glassShot(x,y){const gr=grateAt(x,y);if(gr&&gr.glass)hitGrate(gr,1,x,y)}
// a flying object meets a person, a drone, a boss or a clone
function hitHuman(h,o,sp){hush(h);if(sp*(o.heavy?1.35:1)>300){blood(h.x,h.y-6,40,150);splat(h.x,h.y-4,5);if(META.gore)spillOrgans(h.x,h.y-6,h.dir,2);kill(h);if(ac)sfx.thud();if(sp>400)slomo(h.x,h.y-6,'BLUNT FORCE')}
 else{h.stun=Math.max(h.stun,2.6);h.flee=3;h.thrown=true;h.vx=o.vx*.6;h.vy=-120;blood(h.x,h.y-6,10,70);if(ac)sfx.thud()}}
function hitStuff(o,sp){if(o.hc>0)return;
 for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;if(Math.abs(wd(h.x,o.x))<o.hw+3&&Math.abs(h.y-4-o.y)<o.hh+7){hitHuman(h,o,sp);o.vx*=.55;o.vy*=.6;o.hc=.12;if(o.xb&&sp>200)o.fuse=.01;return}}
 for(const t of tur)if(!t.dead&&Math.hypot(wd(t.x,o.x),t.y-o.y)<(t.r||7)+o.hw){boomDrone(t);o.hc=.1;tutEv('drone');if(o.xb)o.fuse=.01;return}
 const bb=bossNear(o.x,o.y,o.hw);if(bb){dmgBoss(bb,(sp>300?2.6:1.2)*(o.heavy?1.5:1),o.x,o.y);o.vx*=-.3;o.vy=-80;o.hc=.2;if(o.xb)o.fuse=.01;return}
 for(const c of clones)if(Math.hypot(wd(c.x,o.x),c.y-o.y)<(c.R||6)+o.hw){c.bio-=2;blood(c.x,c.y,14,80);if(c.bio<=0)c.dead=true;o.hc=.15;return}}
function impact(o,sp){if(o.hc>0&&sp<300)return;o.hc=.08;BSRC=o;worldHit(o.x+Math.sign(o.vx||0)*o.hw,o.y,sp>300?1.5:.6,o.hw+4);BSRC=null;if(o.dead)return;
 if(o.k==='barrel'){if(o.xb&&sp>230){o.fuse=.01;return}o.hp-=sp/320;if(o.hp<=0){if(o.xb)o.fuse=.01;else breakBarrel(o)}else if(ac)sfx.clank()}
 else if(o.k==='crate'){o.hp-=sp/220;if(o.hp<=0)smashCrate(o);else if(ac)sfx.thud()}
 else if(o.k==='cam'){if(sp>240){o.dead=true;sparks(o.x,o.y,8);if(ac)sfx.clank()}}
 else if(ac)sfx.clang(!!o.heavy)}
// ---------- barrels and crates ----------
function explode(o){if(o.dead)return;o.dead=true;const x=o.x,y=o.y;FS.booms++;if(ac)sfx.boom();shake=Math.max(shake,9);padRumble(.9,.35);
 for(let i=0;i<46;i++){const a=Math.random()*6.28,s=40+Math.random()*220;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:.5+Math.random()*.5,c:i%3?'#ffb340':'#ff6a2a',sz:Math.random()<.4?2:1,st:0})}
 for(let i=0;i<14;i++)parts.push({x,y,vx:(Math.random()-.5)*90,vy:-Math.random()*80,life:1.4,c:'#3a3a3a',sz:2,st:0});
 BOOMFX.push({x,y,t:0});sg.fillStyle='rgba(10,8,6,.5)';sg.beginPath();sg.arc(x,y+4,15,0,7);sg.fill();
 let killed=0;for(const h of hum){if(h.dead||h===P.host)continue;const d=Math.hypot(wd(h.x,x),h.y-5-y);if(d<32){blastKill(h,x);killed++}
  else if(d<62){h.stun=Math.max(h.stun,3);h.thrown=true;if(h.grabbed&&P.gr&&P.gr.h===h)P.gr=null;h.grabbed=false;const a=Math.atan2(h.y-5-y,wd(h.x,x));h.vx=Math.cos(a)*260;h.vy=Math.sin(a)*200-140}}
 const tp=tpos();if(state==='play'&&Math.hypot(wd(tp.x,x),tp.y-y)<36)hurt();
 for(const t of tur)if(!t.dead&&Math.hypot(wd(t.x,x),t.y-y)<62)boomDrone(t);for(const b of bosses)if(!b.dead&&!b.broken&&inBoss(b,x,y,42))dmgBoss(b,3.2,x,y);
 for(const c of clones)if(Math.hypot(wd(c.x,x),c.y-y)<44){c.dead=true;blood(c.x,c.y,30,120)}
 for(const q of OBJ)if(!q.dead&&q.dyn&&q!==o&&!q.held&&q.k!=='wire'&&Math.hypot(wd(q.x,x),q.y-y)<62){const a=Math.atan2(q.y-y,wd(q.x,x));q.vx+=Math.cos(a)*260;q.vy+=Math.sin(a)*200-160;q.rest=false;q.vr=(Math.random()-.5)*16;q.hc=0}
 BSRC=o;worldHit(x,y,3,42);BSRC=null;noiseAt(x,y,320,'scream');heat(25,x,y);if(killed>=2)slomo(x,y,'CHAIN REACTION');if(killed>=3)unlock('boom3')}
function blastKill(h,x){hush(h);const tm=Object.assign({},h,{vx:0,wt:0,grabbed:false,thrown:false,flee:0,say:null,puff:0}),own={fed:false};if(P.gr&&P.gr.h===h)P.gr=null;kill(h,true);const s=wd(h.x,x)>=0?1:-1;
 for(const[pt,sd]of[['top',1],['bot',-1]])gibs.push({x:h.x,y:h.y-(pt==='top'?8:0),vx:s*(90+Math.random()*120)*(sd>0?1:.7),vy:-160-Math.random()*120,rot:0,vr:(Math.random()-.5)*18,part:pt,dir:h.dir,tm,own,rest:false,age:0,held:false,spurt:2});
 if(META.gore){spillOrgans(h.x,h.y-7,h.dir,3);boneShards(h.x,h.y-7,8)}blood(h.x,h.y-6,60,200)}
function breakBarrel(o){o.dead=true;if(ac){sfx.sizzle();sfx.clank()}for(let i=0;i<6;i++)if(puddles.length<60)puddles.push({x:o.x+(i-2.5)*4,y:o.y+o.hh,t:6});sg.fillStyle='rgba(120,255,60,.45)';sg.fillRect(o.x-12,o.y+o.hh-1,24,2);
 for(let i=0;i<30;i++)parts.push({x:o.x,y:o.y,vx:(Math.random()-.5)*140,vy:-Math.random()*120,life:.8,c:i%2?'#9cff5a':'#3a7a3a',sz:1,st:1});for(const h of hum)if(!h.dead&&h!==P.host&&Math.abs(wd(h.x,o.x))<16&&Math.abs(h.y-o.y)<16)melt(h)}
function smashCrate(o){o.dead=true;if(ac){sfx.thud();noise(.15,.3,1400,'bandpass')}for(let i=0;i<24;i++)parts.push({x:o.x+(Math.random()-.5)*8,y:o.y+(Math.random()-.5)*6,vx:(Math.random()-.5)*150,vy:-Math.random()*130,life:1.1,c:i%2?'#4a4234':'#2e2a22',sz:2,st:0})}
// ---------- pipes and flooding ----------
function burstPipe(o){o.burst=true;o.flow=16;FS.flood++;unlock('flood');if(ac){sfx.gush();sfx.clang(true)}msg='PIPE BURST · THE ROOM IS FLOODING';msgT=2;radio(pick(RADIO.flood),.5);noiseAt(o.x,o.y,200,'glass');
 FLOODS.push({sx:Math.floor(o.x/T),sy:Math.floor((o.y+o.hh-2)/T),t:.5,n:0,max:70,list:[],life:16})}
function floodStep(f){const cand=f.n===0?[[f.sx,f.sy]]:[];if(f.n>0)for(const[x,y]of f.list)for(const[dx,dy]of NB){const nx=x+dx,ny=y+dy;if(nx<1||ny<1||nx>=COLS-1||ny>=ROWS-1)continue;if(map[ny][nx]==='.')cand.push([nx,ny])}
 let best=null,bs=-1e9;for(let[x,y]of cand){if(map[y][x]!=='.')continue;let k=0;while(y+1<ROWS-1&&map[y+1][x]==='.'&&k<30){y++;k++}if(Math.abs(x-f.sx)>22||y<f.sy-6)continue;const sc=y*1000-Math.abs(x-f.sx);if(sc>bs){bs=sc;best=[x,y]}}return best}
function updFloods(dt){for(const f of FLOODS){f.life-=dt;if(f.life<=0||f.n>=f.max)continue;f.t-=dt;if(f.t>0)continue;f.t=.15;const c=floodStep(f);if(!c){f.n=f.max;continue}map[c[1]][c[0]]='W';f.list.push(c);f.n++}}
// ---------- power boxes, live wires and electrified water ----------
function breakBox(o){o.broken=true;sparks(o.x,o.y,22,'#ffe066');if(ac){sfx.zap();sfx.clank()}spawnObj('wire',o.x,o.y+6,{ax:o.x,ay:o.y+4,len:38,live:16,hw:2,hh:2,vx:(Math.random()-.5)*120,vy:20,box:o,hc:0});msg='LIVE WIRE';msgT=1.4;noiseAt(o.x,o.y,160,'glass')}
const inElec=(x,y)=>{if(!ELEC.set)return false;let tx=Math.floor(x/T);if(L.wrap)tx=md(tx,COLS);return ELEC.set.has(tx+Math.floor(y/T)*COLS)};
function electrify(tx,ty){ELEC.t=.5;if(ELEC.re>time&&ELEC.set)return;ELEC.re=time+.4;const s=new Set([tx+ty*COLS]),q=[[tx,ty]];
 while(q.length&&s.size<600){const[x,y]=q.pop();for(const[dx,dy]of NB){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=COLS||ny>=ROWS)continue;const k=nx+ny*COLS;if(s.has(k)||map[ny][nx]!=='W')continue;s.add(k);q.push([nx,ny])}}ELEC.set=s}
function zap(h){hush(h);sparks(h.x,h.y-6,18,'#bfe6ff');sparks(h.x,h.y-6,8,'#ffffff');if(ac)sfx.zap();FS.zap++;stat('zaps');if(Math.random()<.4)radio(pick(RADIO.zap));ZAPFX.push({x:h.x,y:h.y,t:0});kill(h)}
function updElec(dt){ELEC.t-=dt;if(ELEC.t<=0){ELEC.set=null;return}
 for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;if(inElec(h.x,h.y+2))zap(h)}
 if(state==='play'){if(P.mode==='blob'&&inElec(P.x,P.y))hurt();else if(P.mode==='host'&&inElec(P.host.x,P.host.y+2))hurt()}
 for(const c of clones)if(!c.dead&&inElec(c.x,c.y)){c.dead=true;sparks(c.x,c.y,12,'#bfe6ff')}}
function updWire(o,dt){if(!o.held){o.vy+=500*dt;o.vx*=Math.pow(.5,dt);const ox=o.x,oy=o.y;o.x+=o.vx*dt;if(solidAt(o.x,o.y)){o.x=ox;o.vx*=-.3}o.y+=o.vy*dt;if(solidAt(o.x,o.y)){o.y=oy;o.vy*=-.2;o.vx*=.7}}
 const dx=o.x-o.ax,dy=o.y-o.ay,d=Math.hypot(dx,dy);if(d>o.len){o.x=o.ax+dx/d*o.len;o.y=o.ay+dy/d*o.len;const vr=(o.vx*dx+o.vy*dy)/d;if(vr>0){o.vx-=vr*dx/d;o.vy-=vr*dy/d}
  if(o.held&&P.gr&&P.gr.ob===o&&Math.hypot(P.gr.x-o.x,P.gr.y-o.y)>16){P.gr.ob=null;o.held=false}}
 if(o.live<=0)return;o.live-=dt;if(Math.random()<dt*18)sparks(o.x,o.y,2,Math.random()<.5?'#bfe6ff':'#ffe066');if(ac&&Math.random()<dt*2&&Math.abs(wd(o.x,P.x))<W)tone(80+Math.random()*40,.08,'sawtooth',.03);
 if(waterAt(o.x,o.y+2))electrify(Math.floor(o.x/T),Math.floor((o.y+2)/T));
 for(const h of hum)if(!h.dead&&h!==P.host&&!h.grabbed&&Math.abs(wd(h.x,o.x))<5&&o.y>h.y-15&&o.y<h.y+7)zap(h);
 if(state==='play'&&P.mode==='blob'&&Math.hypot(wd(P.x,o.x),P.y-o.y)<P.R*.7&&!(P.gr&&P.gr.ob===o))hurt();
 if(o.live<=0)tripBreaker(o)}
function tripBreaker(o){msg='BREAKER TRIPPED · BLACKOUT';msgT=2.2;if(ac)sfx.thump();let n=0;for(const l of lamps)if(!l.br&&Math.hypot(wd(l.x,o.ax),l.y-o.ay)<240){l.br=true;BROKE.add(l.x+','+l.y);n++;FS.lights++;stat('lights');paintBrokenLamp(l)}
 if(n){renderLight();for(const h of hum)if(!h.dead&&'scz'.includes(h.t)&&Math.abs(wd(h.x,o.ax))<240)h.panic=5;radio(pick(RADIO.lights))}}
function paintBrokenLamp(l){if(l.st)return;const b=bg.getContext('2d');b.fillStyle='#1d2227';b.fillRect(l.x-5,l.y+2,10,1)}
// ---------- specimen tanks ----------
const TGLASS={tank:[6,7,8,19],bigtank:[6,9,20,28],cryopod:[7,7,6,17]};
function breakTank(o){o.broken=true;FS.tanks++;stat('tanks');tutEv('tank');if(ac){sfx.glass(1.2);sfx.squelch(1.5)}shake=Math.max(shake,4);
 for(const d of o.deco||[]){const i=DECO.indexOf(d);if(i>=0)DECO.splice(i,1)}if(o.gl&&o.gl.length){GL=GL.filter(q=>!o.gl.includes(q));renderLight()}
 const gr=TGLASS[o.k];if(o.spr&&gr){const c=o.spr.getContext('2d');c.clearRect(gr[0],gr[1],gr[2],gr[3]);c.fillStyle='rgba(200,240,230,.75)';
  for(let i=0;i<7;i++){const yy=gr[1]+Math.random()*gr[3];c.beginPath();c.moveTo(gr[0],yy);c.lineTo(gr[0]+1+Math.random()*2.5,yy+1.5);c.lineTo(gr[0],yy+3);c.fill();c.beginPath();c.moveTo(gr[0]+gr[2],yy);c.lineTo(gr[0]+gr[2]-1-Math.random()*2.5,yy+1.5);c.lineTo(gr[0]+gr[2],yy+3);c.fill()}}
 const col=o.k==='cryopod'?'#cfe8ff':'#7dffc0';for(let i=0;i<50;i++)parts.push({x:o.x+(Math.random()-.5)*o.hw*2,y:o.y+(Math.random()-.5)*o.hh*2,vx:(Math.random()-.5)*160,vy:-Math.random()*100,life:.9,c:i%3?col:'#e8fff8',sz:1,st:i%2});
 FLOODS.push({sx:Math.floor(o.x/T),sy:Math.floor((o.y+o.hh-2)/T),t:.1,n:0,max:o.k==='bigtank'?12:5,list:[],life:3});
 if(o.spec){spawnClone(o.x,o.y+o.hh-6,o.spec);msg=o.k==='cryopod'?'A FROZEN SUBJECT THAWS OUT':'A SPECIMEN BREAKS FREE';msgT=2;radio(pick(RADIO.tank),.6)}else{msg='TANK SHATTERED';msgT=1.2}
 noiseAt(o.x,o.y,200,'glass');heat(6,o.x,o.y)}
// ---------- the tentacle and props ----------
function doorAtTip(G){const tx=Math.floor(G.x/T),ty=Math.floor(G.y/T);for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const x=tx+dx,y=ty+dy;if(x<0||y<0||x>=COLS||y>=ROWS||map[y][x]!=='D')continue;const d=dm[y][x];
  if(d&&d.o<.8){const cx=d.x*T+6,cy=(d.y+d.n/2)*T;if(Math.abs(G.x-cx)<11&&Math.abs(G.y-cy)<d.n*T/2+6)return d}}return null}
function objLatch(G){if(G.h||G.gib||G.ob||G.dr)return false;const l=lampNear(G.x,G.y,7);if(l)breakLamp(l);
 const c=camNear(G.x,G.y,8);if(c){const o=killCam(c);if(o){G.ob=o;o.held=true;msg='CAMERA RIPPED OFF';msgT=1.2;if(ac)sfx.latch();return true}}
 for(const o of OBJ){if(o.dead||o.held)continue;if(Math.abs(wd(o.x,G.x))>o.hw+3||Math.abs(o.y-G.y)>o.hh+3)continue;
  if(o.dyn){G.ob=o;o.held=true;o.rest=false;if(ac)sfx.latch();if(o.k==='wire'&&o.live>0){msg='LIVE WIRE · TOUCH IT TO SOMEONE';msgT=1.4}tutEv('grabobj');return true}
  if(!o.spot&&!o.broken&&!o.burst&&o.hc<=0)hitProp(o,1,G.x,G.y)}
 const d=doorAtTip(G);if(d){if(P.bio<12){if(BIGHINT<time){BIGHINT=time+3;msg='TOO SMALL TO TEAR A DOOR OFF · BIO 12';msgT=1.6}return false}G.dr={d,t:0,x:G.x,y:G.y};if(ac){sfx.latch();sfx.clang(true)}return true}
 return false}
function holdObj(G,dt){const o=G.ob;if(!o||o.dead){G.ob=null;return}o.x=G.x;o.y=G.y;o.vx=G.vx;o.vy=G.vy;o.rest=false;o.held=true;if(o.k!=='wire')o.rot+=dt*(o.heavy?1:3);o.hc-=dt;
 const sp=Math.hypot(G.vx,G.vy);if(sp>230&&o.hc<=0){for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;if(Math.abs(wd(h.x,o.x))<o.hw+4&&Math.abs(h.y-4-o.y)<o.hh+8){hitHuman(h,o,sp*(o.heavy?1.3:.9));o.hc=.25;if(o.xb&&sp>260)o.fuse=.01;break}}
  if(o.hc<=0&&boxHit(o.x,o.y,o.hw+1,o.hh+1)){impact(o,sp);o.hc=.25}}}
function throwObj(G){const o=G.ob;if(!o||o.dead)return;const s=Math.min(520+80*UP.tendon,Math.hypot(G.vx,G.vy)),a=Math.atan2(G.vy,G.vx);o.held=false;o.rest=false;o.vx=Math.cos(a)*s;o.vy=Math.sin(a)*s;if(o.k!=='wire')o.vr=(Math.random()-.5)*14;o.hc=.05;
 for(let i=0;i<16&&boxHit(o.x,o.y,o.hw,o.hh);i++){const d=Math.hypot(P.x-o.x,P.y-o.y)||1;o.x+=(P.x-o.x)/d;o.y+=(P.y-o.y)/d}}
function doorYank(G,dt){const D=G.dr,d=D.d;if(doors.indexOf(d)<0){P.gr=null;P.gc=.2;return}const path=pathTo(D.x,D.y),Lp=plen(path);if(Lp>G.lim*1.2){P.gr=null;P.gc=.3;return}
 G.path=path;G.len=Lp;G.x=D.x+(Math.random()-.5)*2;G.y=D.y;G.path[G.path.length-1]={x:G.x,y:G.y};
 const v=dt>0&&G.px!=null?Math.hypot(ptr.x-G.px,ptr.y-G.py)/dt:0;G.px=ptr.x;G.py=ptr.y;G.sv=(G.sv||0)+(v-(G.sv||0))*.3;
 D.t+=((ptr.seen&&!ptr.touch?Math.min(3,G.sv/260):1)+.7+(Lp>30?.5:0))*dt*(1+.25*UP.tendon);G.yt=(G.yt||0)-dt;if(G.yt<=0){G.yt=.2;sparks(G.x,G.y,3,'#ffd080');if(ac&&Math.random()<.5)sfx.creak(true);shake=Math.max(shake,1.5)}
 if(D.t>=2.2)tearDoor(G,d)}
function tearDoor(G,d){const i=doors.indexOf(d);if(i>=0)doors.splice(i,1);for(let k=0;k<d.n;k++){map[d.y+k][d.x]='.';dm[d.y+k][d.x]=null}
 const o=spawnObj('door',d.x*T+6,(d.y+d.n/2)*T,{hw:5,hh:5,n:d.n,heavy:true,vr:0});G.dr=null;G.ob=o;o.held=true;shake=Math.max(shake,7);if(ac){sfx.tear(true);sfx.boom()}
 sparks(o.x,o.y,30,'#ffd080');msg='DOOR TORN OFF ITS HINGES';msgT=1.8;heat(10,o.x,o.y);noiseAt(o.x,o.y,220,'glass');tutEv('door')}
// a torn grate becomes a throwable instead of flying debris
function grateObj(gr,vx,vy){spawnObj('grate',gr.cx,gr.cy,{w:gr.x1-gr.x0,h:gr.y1-gr.y0,hw:Math.min(5,(gr.x1-gr.x0)/2),hh:Math.min(5,(gr.y1-gr.y0)/2),heavy:gr.heavy,vert:gr.vert,vx,vy,vr:(Math.random()-.5)*14,seed:gr.tiles[0][0]+gr.tiles[0][1]*7})}
// ---------- glass walls ----------
// thin walls between rooms on generated floors are sometimes glass
function glassify(){if(!L||L.glassed||L.city||L.set||L.hunt||L.custom||L.tut||L.arena||!L.map)return;L.glassed=true;const m=L.map.map(r=>r.split('')),R=m.length,C=m[0].length;let ex=null;
 for(let y=0;y<R;y++)for(let x=0;x<C;x++)if(m[y][x]==='X')ex={x,y};const air2=(x,y)=>x>=0&&x<C&&!'#HKGDLA'.includes(m[y][x]);
 for(let x=1;x<C-1;x++){let y=1;while(y<R-1){if(m[y][x]==='#'&&air2(x-1,y)&&air2(x+1,y)){let y1=y;while(y1+1<R-1&&m[y1+1][x]==='#'&&air2(x-1,y1+1)&&air2(x+1,y1+1))y1++;const n=y1-y+1;
    if(n>=2&&n<=5&&m[y-1][x]==='#'&&m[y1+1][x]==='#'&&hash(x*7,y+lvi*13)<.5&&!(ex&&Math.abs(ex.x-x)<9&&Math.abs(ex.y-y)<9))for(let k=y;k<=y1;k++)m[k][x]='L';y=y1+1}else y++}}
 L.map=m.map(r=>r.join(''))}
function drawGlass(gr,j){const x=gr.x0+j,y=gr.y0,w=gr.x1-gr.x0,h=gr.y1-gr.y0,dmg=1-gr.hp/gr.max;g.fillStyle='rgba(150,200,230,.22)';g.fillRect(x+3,y,w-6,h);
 g.fillStyle='#4a5466';g.fillRect(x+2,y,1,h);g.fillRect(x+w-3,y,1,h);g.fillRect(x+2,y,w-4,1);g.fillRect(x+2,y+h-1,w-4,1);g.fillStyle='rgba(230,245,255,.35)';for(let k=0;k<h;k+=14){g.fillRect(x+4,y+k+3,1,5);g.fillRect(x+6,y+k+2,1,2)}
 if(dmg>.05){g.strokeStyle='rgba(230,245,255,.7)';g.lineWidth=.5;g.beginPath();const cx=x+w/2,cy=y+h*.45;g.moveTo(cx,cy);g.lineTo(cx-3,cy-6);g.moveTo(cx,cy);g.lineTo(cx+3,cy+7);g.moveTo(cx,cy);g.lineTo(cx+2,cy-8);g.stroke()}}
// ---------- per frame ----------
function updProps(dt){for(const o of OBJ){if(o.dead)continue;o.sh=Math.max(0,(o.sh||0)-dt);if(o.bang){o.sh=Math.max(o.sh,o.bang);o.bang=0}if(!o.held)o.hc-=dt;
  if(o.fuse>0){o.fuse-=dt;if(o.fuse<=0){explode(o);continue}if(Math.random()<dt*30)sparks(o.x,o.y-o.hh,2,'#ffb340')}
  if(o.k==='pipe'&&o.burst&&o.flow>0){o.flow-=dt;for(let i=0;i<3;i++)parts.push({x:o.x+(Math.random()-.5)*2,y:o.y-4,vx:(Math.random()<.5?-1:1)*(40+Math.random()*90)*(o.flow/16+.3),vy:-30-Math.random()*50,life:.8,c:'rgba(160,205,255,.85)',sz:1,st:0})}
  if(!o.dyn)continue;if(o.k==='wire'){updWire(o,dt);continue}
  if(o.held){if(!P.gr||P.gr.ob!==o){o.held=false;o.rest=false}else continue}
  if(o.rest){if(!boxHit(o.x,o.y+1,o.hw,o.hh))o.rest=false;else continue}o.age+=dt;
  const vx0=o.vx,vy0=o.vy,sp=Math.hypot(vx0,vy0);o.vy=Math.min(520,o.vy+620*dt);if(waterAt(o.x,o.y)){o.vx*=Math.pow(.3,dt);o.vy*=Math.pow(.3,dt)}
  if(sp>150)hitStuff(o,sp);if(o.dead)continue;const r=moveBox(o,o.hw,o.hh,dt);o.rot+=o.vr*dt;
  if(r.hx||r.hy){if(sp>170)impact(o,sp);if(o.dead)continue;if(r.hx){o.vx=-vx0*.35;o.vr*=-.6}
   if(r.hy>0&&Math.abs(vy0)<110){o.vy=0;o.vx*=.55;o.vr*=.4;if(Math.abs(o.vx)<14){o.rest=true;o.vx=0;o.vr=0;o.rot=o.k==='barrel'||o.k==='crate'?0:Math.round(o.rot/(Math.PI/2))*Math.PI/2}}else if(r.hy)o.vy=-vy0*.3}
  if(o.y>H+40)o.dead=true}
 updFloods(dt);updElec(dt);if(OBJ.some(o=>o.dead))OBJ=OBJ.filter(o=>!o.dead);
 for(let i=BOOMFX.length-1;i>=0;i--){BOOMFX[i].t+=dt;if(BOOMFX[i].t>.5)BOOMFX.splice(i,1)}for(let i=ZAPFX.length-1;i>=0;i--){ZAPFX[i].t+=dt;if(ZAPFX[i].t>.6)ZAPFX.splice(i,1)}}
// ---------- drawing ----------
function drawProps(){const x0=camX-40,x1=camX+W+40;
 for(const o of OBJ){if(o.dead||(!L.wrap&&(o.x<x0||o.x>x1)))continue;const j=o.sh>0?(Math.random()-.5)*2:0;
  if(o.k==='box'){drawBox(o);continue}if(o.k==='hvent'){drawHvent(o);continue}if(o.k==='wire'){drawWire(o);continue}
  if(o.k==='door'){g.save();g.translate(o.x,o.y);g.rotate(o.rot);const h=o.n*T,q=g.createLinearGradient(-4,0,4,0);q.addColorStop(0,'#59636d');q.addColorStop(.5,'#7a858f');q.addColorStop(1,'#3b434b');g.fillStyle=q;g.fillRect(-4,-h/2,8,h);
   g.fillStyle='#2b3238';for(let yy=-h/2+3;yy<h/2-3;yy+=4)g.fillRect(-4,yy,8,1);for(let i=0;i<8;i+=2){g.fillStyle=(i/2)%2?'#16181a':'#d9b52c';g.fillRect(-4+i,h/2-3,2,3)}g.restore();continue}
  if(o.k==='grate'){g.save();g.translate(o.x,o.y);g.rotate(o.rot);drawGrateBars(-o.w/2,-o.h/2,o.w,o.h,o.vert,o.heavy,.8,o.seed||7);g.restore();continue}
  if(o.k==='cam'){g.save();g.translate(o.x,o.y);g.rotate(o.rot);g.fillStyle='#3a4048';g.fillRect(-3,-2,6,4);g.fillStyle='#101214';g.fillRect(2,-1,2,2);g.restore();continue}
  if(o.spr){g.save();g.translate(o.x+j,o.y);if(o.rot)g.rotate(o.rot);g.drawImage(o.spr,o.ox,o.oy);g.restore()}
  if(o.fuse>0&&(time*20|0)%2){g.fillStyle='rgba(255,220,120,.6)';g.fillRect(o.x-4,o.y-6,8,12)}
  if(o.k==='locker'&&HID.spot===o&&P.mode==='hide'&&(time*1.3)%4>.15){g.fillStyle='#ff9a2a';g.fillRect(o.x-3,o.fy-20,1,1);g.fillRect(o.x+2,o.fy-20,1,1);glowPts.push([o.x,o.fy-20,5,'rgba(255,140,40,.5)'])}
  if(o.k==='pipe'&&o.burst){g.fillStyle='#0c0e10';g.fillRect(o.x-1,o.y-5,3,3)}}
 for(const f of BOOMFX){const k=f.t/.5;glowPts.push([f.x,f.y,70*(1-k)+10,'rgba(255,170,80,'+(.8*(1-k))+')']);g.strokeStyle='rgba(255,220,160,'+(1-k)+')';g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,8+k*50,0,7);g.stroke()}
 if(ELEC.set&&(time*30|0)%2)for(const k of ELEC.set){const tx=k%COLS,ty=k/COLS|0,x=tx*T;if(x<x0||x>x1||(ty>0&&map[ty-1][tx]==='W'))continue;if(Math.random()<.35){g.strokeStyle='rgba(200,240,255,.85)';g.lineWidth=.8;g.beginPath();g.moveTo(x,ty*T+3);for(let i=1;i<=4;i++)g.lineTo(x+i*3,ty*T+3+(Math.random()-.5)*4);g.stroke();glowPts.push([x+6,ty*T+3,10,'rgba(150,220,255,.4)'])}}
 for(const z of ZAPFX){const k=z.t/.6;g.strokeStyle='rgba(220,245,255,'+(1-k)+')';g.lineWidth=1;for(let i=0;i<3;i++){g.beginPath();g.moveTo(z.x,z.y-18);for(let s=1;s<=5;s++)g.lineTo(z.x+(Math.random()-.5)*10,z.y-18+s*4);g.stroke()}glowPts.push([z.x,z.y-8,22*(1-k),'rgba(170,230,255,.7)'])}}
function drawBox(o){const x=o.x,y=o.y;g.strokeStyle='#14181c';g.lineWidth=2;g.beginPath();g.moveTo(x,y+4);g.lineTo(x,o.fy);g.stroke();
 g.fillStyle=o.broken?'#3a3420':'#8a7a2a';g.fillRect(x-4,y-4,8,8);g.fillStyle='#5a4e1a';g.fillRect(x-4,y+2,8,2);g.fillStyle='#16181a';g.beginPath();g.moveTo(x+.5,y-3);g.lineTo(x-1.5,y);g.lineTo(x+.5,y);g.lineTo(x-.5,y+2.5);g.lineTo(x+1.8,y-.5);g.lineTo(x,y-.5);g.fill();
 if(!o.broken&&(time*2+o.x)%2<.15){g.fillStyle='#5cf28a';g.fillRect(x+2,y-3,1,1)}if(o.broken){g.fillStyle='#0c0d0e';g.fillRect(x-3,y-3,6,4)}}
function drawHvent(o){const x=o.x-5,y=o.fy-7,j=o.sh>0?(Math.random()-.5)*1.5:0;g.fillStyle='#0c0e10';g.fillRect(x,y,10,7);g.fillStyle='#3a434c';g.fillRect(x+j,y,10,1);g.fillRect(x+j,y+6,10,1);g.fillRect(x+j,y,1,7);g.fillRect(x+9+j,y,1,7);g.fillStyle='#2a3036';for(let i=2;i<6;i+=2)g.fillRect(x+1+j,y+i,8,1);
 if(HID.spot===o&&P.mode==='hide'&&(time*1.3)%4>.15){g.fillStyle='#ff9a2a';g.fillRect(o.x-3,y+3,1,1);g.fillRect(o.x+2,y+3,1,1);glowPts.push([o.x,y+3,5,'rgba(255,140,40,.5)'])}}
function drawWire(o){const mx=(o.ax+o.x)/2,my=Math.max(o.ay,o.y)+8;g.strokeStyle='#101214';g.lineWidth=2;g.beginPath();g.moveTo(o.ax,o.ay);g.quadraticCurveTo(mx,my,o.x,o.y);g.stroke();g.strokeStyle='#2a2f35';g.lineWidth=1;g.stroke();
 g.fillStyle='#c8a040';g.fillRect(o.x-1,o.y-1,2,2);if(o.live>0)glowPts.push([o.x,o.y,8+Math.random()*6,'rgba(170,220,255,.6)'])}
// hint labels drawn after the light pass so they stay readable
function drawPropHints(){if(state!=='play'||P.mode!=='blob')return;const s=spotNear(P.x,P.y,15);if(s)txt(kt('{down}: HIDE'),s.x,s.fy-(s.k==='locker'?34:16),'#ffb24a',8)}
