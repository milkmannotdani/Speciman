// ---------- security: alarm levels, cameras, PA and radio, armed scientists ----------
// Heat builds when you are seen, heard or found out, and cools while nobody
// spots you. 30 heat: SEARCHING (guards sweep your last position and check
// lockers). 80 heat: LOCKDOWN (sirens, doors only open for a guard's keycard,
// search teams drop in). Cameras sweep the ceilings and pour on heat.
let ALARM={heat:0,lvl:0,q:0,lt:0,lx:0,ly:0,sq:0,sqT:0,chk:0},CAMS=[],NADES=[],FROST=[],PAQ=[],PAT=10,SIREN=null;
const ALN=['CALM','SEARCHING','LOCKDOWN'],ALC=['#5cf28a','#ffd24a','#ff3b4e'];
const alarmOn=()=>!!L&&!L.city&&!L.tut&&!L.arena&&!(MP.mode&&MP.mode!=='coop')&&(state==='play'||state==='clear');
function initSecurity(){ALARM={heat:0,lvl:0,q:0,lt:0,lx:0,ly:0,sq:0,sqT:0,chk:2};CAMS=[];NADES=[];FROST=[];PAQ=[];PAT=6+Math.random()*8;sirenStop()}
function heat(n,x,y){if(!alarmOn())return;ALARM.heat=Math.min(100,ALARM.heat+n*(ngp()?1.3:1));if(x!=null){ALARM.lx=x;ALARM.ly=y}ALARM.q=0}
function setAlarm(n){const A=ALARM,up=n>A.lvl;A.lvl=n;A.lt=0;FS.alarm=Math.max(FS.alarm,n);
 if(n===2){A.sqT=4;pa(pick(PAL.lock));if(ac)sfx.horn();shake=Math.max(shake,3);for(const h of hum)if(!h.dead&&'gaf'.includes(h.t)){h.alert=Math.max(h.alert,2);h.fl=1}}
 else if(n===1&&up){pa(pick(PAL.search));for(const h of hum)if(!h.dead&&'ga'.includes(h.t)&&!h.inv)h.inv={x:A.lx,y:A.ly,t:9}}
 else if(n===1)pa('Lockdown lifted. Search teams, keep sweeping.');else pa(pick(PAL.clear))}
const PAL={calm:['Attention staff: the B3 cafeteria is closed until further notice.','Reminder: specimen handlers must log their hours by eighteen hundred.','Doctor Okafor, please report to Containment.','Maintenance crew to the sewer junction.','The Halloran Institute thanks you for your discretion.','Night shift: wash your hands. Twice.','Lost: one level four security badge. Return it to the front desk.','Do not feed anything you find in the drains.'],
 search:['Security alert. Possible containment breach on this floor.','All personnel, remain at your stations. Security is investigating.','Unidentified movement reported. Stay in well lit areas.'],
 lock:['Lockdown. Lockdown. All doors are now sealed.','Containment breach confirmed. Search teams, sweep and destroy.','This floor is under lockdown. Do not attempt to leave.'],
 clear:['All clear. Resume normal operations.','Security, stand down.','Threat level reduced. Get back to work.']};
const RADIO={lights:['Power\'s out in my section. I can\'t see a thing.','Lights just blew. Torches on.','Who killed the lights?! Check the breakers!'],
 cam:['Control: camera {n} has movement!','Control here. Something big on camera {n}!','Camera {n} just caught it. Moving fast.'],
 camdead:['Camera {n} just went dark.','Lost the feed on camera {n}.'],
 squad:['Team {n}, entering the floor now.','Search team {n} on site. Weapons hot.','Team {n} moving in. Stay in pairs.'],
 down:['Unit {n}, report. Unit {n}?','Unit {n}, do you copy?','Unit {n}, come in.'],downB:['Unit {n} is not responding.','We lost Unit {n}.','...Unit {n} is gone.'],
 flood:['Pipe burst! The floor\'s flooding!','Water main is gone on this level!'],zap:['Live wire in the water! Get out of the water!','Somebody just got fried down here!'],
 found:['It was in the lockers! It was in the—','CONTACT! It was hiding in—'],body:['We\'ve got a body down here. Send a team.','Another one. Same as the others.','Man down on this floor. It\'s close.','Found what\'s left of someone.'],tank:['Tank breach! Something got out of the tanks!','Specimen loose! Repeat, specimen loose!']};
function pa(s){PAQ.push({s,k:'PA',t:0,d:0});if(PAQ.length>4)PAQ.splice(1,1);if(ac)sfx.pa();paSpeak(s)}
function radio(s,delay){if(!alarmOn()&&!(L&&L.city))return;PAQ.push({s,k:'RADIO',t:0,d:delay||0});if(PAQ.length>4)PAQ.splice(1,1)}
function paSpeak(s){if(!VOX.on||Math.random()<.35)return;try{if(speechSynthesis.speaking)return;const u=new SpeechSynthesisUtterance(s);u.pitch=.45;u.rate=.9;u.volume=.45;speechSynthesis.speak(u)}catch(e){}}
let UNIT=1;
function deathHook(h,how){if(L&&L.city)return;if((h.t==='g'||h.t==='a')&&alarmOn()&&Math.random()<.7){const n=UNIT++;radio(pick(RADIO.down).replace(/\{n\}/g,n),2.5);radio(pick(RADIO.downB).replace(/\{n\}/g,n),7)}}
// ---------- cameras ----------
function camSpawn(x,y){CAMS.push({x,y,ph:Math.random()*6.28,a:1.57,dead:false,spot:0,id:CAMS.length+1,said:0})}
function killCam(c,held){if(c.dead)return null;c.dead=true;sparks(c.x,c.y,14);sparks(c.x,c.y,6,'#8a96a3');if(ac)sfx.clank();if(alarmOn())radio(pick(RADIO.camdead).replace('{n}',c.id),.8);
 return spawnObj('cam',c.x,c.y+3,{hw:3,hh:2,vx:(Math.random()-.5)*60,vy:-40})}
function camNear(x,y,r){for(const c of CAMS)if(!c.dead&&Math.hypot(wd(c.x,x),c.y-y)<r)return c;return null}
// ---------- the per-frame security tick ----------
function updSecurity(dt){const A=ALARM;
 let cur=false;for(let i=0;i<PAQ.length;i++){const q=PAQ[i];if(q.d>0){q.d-=dt;continue}if(cur)continue;cur=true;if(q.t===0&&q.k==='RADIO'&&ac)sfx.radio();q.t+=dt;if(q.t>5.5){PAQ.splice(i,1);i--}}
 if(!alarmOn()){sirenStop();return}
 A.q+=dt;A.lt+=dt;if(A.q>7)A.heat=Math.max(0,A.heat-(A.lvl===2?1.5:3.2)*dt);
 if(A.lvl===0&&A.heat>=30)setAlarm(1);else if(A.lvl===1&&A.heat>=80)setAlarm(2);else if(A.lvl===2&&A.heat<45&&A.lt>30)setAlarm(1);else if(A.lvl===1&&A.heat<8&&A.lt>12)setAlarm(0);
 if(A.lvl===2&&state==='play')sirenStart();else sirenStop();
 PAT-=dt;if(PAT<=0){PAT=40+Math.random()*30;if(A.lvl===0&&!MP.mode)pa(pick(PAL.calm))}
 // lockdown: search teams drop in
 if(A.lvl===2&&!MP.mode){A.sqT-=dt;if(A.sqT<=0&&A.sq<3){A.sqT=24;if(spawnSquad())A.sq++}}
 // searching: send guards to your last position or to check a hiding place
 if(A.lvl>=1){A.chk-=dt;if(A.chk<=0){A.chk=5;let n=0;for(const h of hum){if(n>=2)break;if(h.dead||h.grabbed||h===P.host||!'ga'.includes(h.t)||h.inv||h.stun>0)continue;
   const sp=SPOTS.filter(s=>Math.abs(wd(s.x,h.x))<190&&Math.abs(s.fy-h.y)<40).sort((a,b)=>Math.abs(wd(a.x,h.x))-Math.abs(wd(b.x,h.x)))[0];
   h.inv=sp&&Math.random()<.6?{x:sp.x,y:sp.fy,t:10,check:sp,ct:0}:{x:A.lx+(Math.random()-.5)*60,y:A.ly,t:8};n++}}}
 for(const h of hum){if(h.dead||!h.inv||!h.inv.check||h.grabbed)continue;if(Math.abs(wd(h.inv.x,h.x))>17)continue;h.inv.ct+=dt;
  if(h.inv.ct>.9){const s=h.inv.check;h.inv=null;s.bang=.4;if(ac)sfx.clank();if(P.mode==='hide'&&HID.spot===s){unhide();lunge(h,false);radio(pick(RADIO.found));msg='FOUND · YOU LUNGE FIRST';msgT=1.6;heat(20,h.x,h.y)}
   else if(!(h.sayT>0))sayReact(h,pick(['Clear.','Nothing in here.','Empty. Keep moving.','Where are you hiding...']))}}
 // cameras
 const tp=tpos(),vis=seen();
 for(const c of CAMS){if(c.dead)continue;c.said-=dt;let want=1.57+Math.sin(time*.55+c.ph)*.95;const dx=wd(tp.x,c.x),dy=tp.y-c.y,d=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);
  const rng=darkAt(tp.x,tp.y)?62:132,inCone=d<rng&&Math.abs(Math.atan2(Math.sin(ang-c.a),Math.cos(ang-c.a)))<.38;
  if(vis&&inCone&&dy>-4&&los(c.x,c.y+2,tp.x,tp.y)){c.spot=Math.min(2,c.spot+dt);want=ang;heat(42*dt,tp.x,tp.y);if(c.said<=0){c.said=10;radio(pick(RADIO.cam).replace(/\{n\}/g,c.id))}}else c.spot=Math.max(0,c.spot-dt*.7);
  c.a+=(Math.atan2(Math.sin(want-c.a),Math.cos(want-c.a)))*Math.min(1,dt*(c.spot>0?5:1.6));c.a=Math.max(.15,Math.min(3,c.a))}
 updNades(dt)}
function spawnSquad(){const far=[];for(let i=0;i<220&&far.length<8;i++){const tx=1+Math.random()*(COLS-2)|0,ty=2+Math.random()*(ROWS-4)|0;
  if(map[ty][tx]!=='.'||map[ty-1][tx]!=='.'||map[ty+1][tx]!=='#')continue;const x=tx*T+6,d=Math.abs(wd(x,P.x));if(d<230)continue;far.push({x,y:(ty+1)*T-5.6})}
 if(!far.length)return false;const p=far[Math.random()*far.length|0],n=ALARM.sq+1;
 for(let i=0;i<2+(ngp()?1:0);i++){const h=mkHum(p.x+i*7-5,p.y,'g');h.inv={x:ALARM.lx,y:ALARM.ly,t:14};h.alert=2;h.fl=1;h.squad=1;hum.push(h)}
 for(let k=0;k<10;k++)steam.push({x:p.x,y:p.y-4,vx:(Math.random()-.5)*40,vy:-30,r:2,t:0,T:.8});radio(pick(RADIO.squad).replace('{n}',n));return true}
// lockdown seals doors to everyone but security
const doorOK=h=>ALARM.lvl<2||h.t==='g'||h.t==='a'||!alarmOn();
let lockHint=0;function doorLocked(){if(lockHint>time)return;lockHint=time+3;msg='LOCKDOWN · ONLY A GUARD\'S KEYCARD OPENS DOORS';msgT=2}
// ---------- siren ----------
function sirenStart(){if(SIREN||!ac||!AU)return;try{const o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),v=ac.createGain(),f=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=640;l.frequency.value=.5;lg.gain.value=220;
 l.connect(lg);lg.connect(o.frequency);f.type='lowpass';f.frequency.value=1500;v.gain.value=0;v.gain.linearRampToValueAtTime(.03,ac.currentTime+.6);o.connect(f);f.connect(v);v.connect(AU.m);o.start();l.start();SIREN={o,l,v}}catch(e){SIREN=null}}
function sirenStop(){if(!SIREN)return;try{const t=ac.currentTime;SIREN.v.gain.cancelScheduledValues(t);SIREN.v.gain.setValueAtTime(SIREN.v.gain.value,t);SIREN.v.gain.linearRampToValueAtTime(0,t+.4);SIREN.o.stop(t+.5);SIREN.l.stop(t+.5)}catch(e){}SIREN=null}
// ---------- armed scientists: tranquilizer darts and freeze grenades ----------
function armStaff(){if(L.city||L.tut||MP.mode)return;const k=.08+.016*lvi+(ngp()?.2:0);for(const h of hum)if(h.t==='s'&&Math.random()<k)armOne(h)}
function armOne(h){h.arm=Math.random()<.6?'tq':'fz';h.ammo=h.arm==='tq'?4:2;h.acd=.6+Math.random()}
function armedAI(h,dt,tp,vis,d,dx,ledge){if(!h.arm||h.ammo<=0||h.panic>0||h.cur)return false;if(!(vis&&d<150*sightK()&&los(h.x,h.y-5,tp.x,tp.y)))return false;
 h.dir=dx>0?1:-1;if(d<42){h.flee=1.4;h.dir=-h.dir;return false}h.vx=0;h.alert=Math.max(h.alert,1);h.acd-=dt;heat(10*dt,tp.x,tp.y);
 if(h.acd<=0){h.acd=h.arm==='tq'?1.5:3.4;h.ammo--;h.flash=.06;
  if(h.arm==='tq'){const a=Math.atan2(tp.y-(h.y-5),dx)+(Math.random()-.5)*.08;bul.push({x:h.x+h.dir*5,y:h.y-5,vx:Math.cos(a)*230,vy:Math.sin(a)*230,life:2,tq:1});if(ac)sfx.dart()}
  else{const t=Math.max(.45,Math.min(1.05,d/180)),vx=dx/t,vy=(tp.y-(h.y-8))/t-250*t;NADES.push({x:h.x+h.dir*4,y:h.y-8,vx,vy,t:1.25,r:0});if(ac)sfx.whoosh();if(!(h.sayT>0))sayReact(h,pick(['Freeze, you freak!','Cryo out!','Eat THIS!']))}
  if(h.ammo<=0&&!(h.sayT>0))sayReact(h,'I\'m out! I\'m OUT!')}
 return true}
function tranqHit(){P.slow=Math.min(9,(P.slow||0)+3.5);msg='TRANQUILIZED · SLOWED';msgT=1.4;if(ac){sfx.dart();tone(220,.3,'sine',.08,110)}blood(P.x,P.y,4,40)}
function updNades(dt){for(let i=NADES.length-1;i>=0;i--){const n=NADES[i];n.t-=dt;n.vy+=500*dt;n.r+=dt*12;const ox=n.x,oy=n.y;n.x+=n.vx*dt;if(solidAt(n.x,n.y)){n.x=ox;n.vx*=-.4}n.y+=n.vy*dt;if(solidAt(n.x,n.y)){n.y=oy;n.vy*=-.35;n.vx*=.6}
  const tp=tpos();if(n.t<=0||(Math.hypot(wd(tp.x,n.x),tp.y-n.y)<P.R*.7&&P.mode==='blob')){frostBurst(n.x,n.y);NADES.splice(i,1)}}
 for(let i=FROST.length-1;i>=0;i--){FROST[i].t+=dt;if(FROST[i].t>1.2)FROST.splice(i,1)}}
function frostBurst(x,y){FROST.push({x,y,t:0});if(ac)sfx.freeze();shake=Math.max(shake,3);
 for(let i=0;i<50;i++){const a=Math.random()*6.28,s=20+Math.random()*120;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,life:.9,c:i%3?'#d8f4ff':'#7fd4ff',sz:Math.random()<.3?2:1,st:0})}
 if(P.mode==='blob'&&Math.hypot(wd(P.x,x),P.y-y)<42){P.ice=Math.max(P.ice||0,2.6);if(P.gr)endGrab();msg='FROZEN · MASH '+moveKeys()+' TO BREAK FREE';msgT=2}
 for(const h of hum)if(!h.dead&&h!==P.host&&Math.hypot(wd(h.x,x),h.y-5-y)<36){h.stun=Math.max(h.stun,3);h.ice=3}
 for(const c of clones)if(Math.hypot(wd(c.x,x),c.y-y)<36)c.cd=3}
// frozen: no moving or reaching until the ice cracks
const ICEK={};function iceTick(dt){P.ice-=dt*.6;let m=0;for(const k of['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright']){if(K[k]&&!ICEK[k])m++;ICEK[k]=!!K[k]}if(m){P.ice-=.24*m;shake=Math.max(shake,1.5);if(ac)crunch(now(),1,.08)}
 P.vx*=.8;P.vy=Math.min(340,P.vy+560*dt);moveBox(P,P.cr,P.cr,dt);if(P.gr)endGrab();if(P.ice<=0){P.ice=0;for(let i=0;i<24;i++)parts.push({x:P.x,y:P.y,vx:(Math.random()-.5)*140,vy:-Math.random()*120,life:.7,c:'#d8f4ff',sz:2,st:0});if(ac)crunch(now(),4,.25)}}
// ---------- drawing ----------
function drawSecWorld(){
 for(const c of CAMS){if(c.dead)continue;g.fillStyle='#1d2126';g.fillRect(c.x-1,c.y-4,2,3);g.save();g.translate(c.x,c.y);g.rotate(c.a-1.57);g.fillStyle='#3a4048';g.fillRect(-3,-1,6,6);g.fillStyle='#4f5862';g.fillRect(-3,-1,6,1);g.fillStyle='#101214';g.fillRect(-2,4,4,2);g.restore();
  const on=c.spot>0||((time+c.x)%1.6<.3);if(on){g.fillStyle='#ff3b4e';g.fillRect(c.x,c.y,1,1);glowPts.push([c.x,c.y,c.spot>0?8:4,'rgba(255,50,60,.6)'])}}
 for(const n of NADES){g.save();g.translate(n.x,n.y);g.rotate(n.r);g.fillStyle='#bfe6ff';g.fillRect(-2,-1.5,4,3);g.fillStyle='#3a6a8a';g.fillRect(-2,-1.5,1,3);g.restore();if((time*10|0)%2)glowPts.push([n.x,n.y,6,'rgba(120,200,255,.6)'])}
 for(const f of FROST){const k=f.t/1.2;g.strokeStyle='rgba(200,240,255,'+(1-k)+')';g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,6+k*38,0,7);g.stroke();glowPts.push([f.x,f.y,30*(1-k)+4,'rgba(140,210,255,'+(.5*(1-k))+')'])}}
function drawStatusFx(){if(state==='dead'||!P)return;const x=P.x,y=P.y,R=P.R;
 if(P.ice>0&&P.mode==='blob'){g.fillStyle='rgba(190,230,255,.45)';g.fillRect(x-R-2,y-R-2,R*2+4,R*2+4);g.strokeStyle='rgba(240,250,255,.8)';g.lineWidth=1;g.strokeRect(x-R-1.5,y-R-1.5,R*2+3,R*2+3);
  g.beginPath();g.moveTo(x-R+2,y-R+1);g.lineTo(x-R/3,y+R-2);g.moveTo(x+R/2,y-R+1);g.lineTo(x+R-1,y);g.stroke();glowPts.push([x,y,R+8,'rgba(150,220,255,.35)'])}
 if(P.slow>0&&(P.mode==='blob'||P.mode==='hide')){for(let i=0;i<2;i++){const k=(time*.7+i*.5)%1;txt('z',x+R*.6+k*8,y-R-6-k*12,'rgba(160,220,255,'+(1-k)+')',8+i*2)}}}
function humOverlay(h,cx,fy,dir){
 if(h.ice>0){h.ice-=1/60;g.fillStyle='rgba(190,230,255,.45)';g.fillRect(cx-5,fy-23,10,23);g.strokeStyle='rgba(240,250,255,.7)';g.lineWidth=.6;g.strokeRect(cx-4.5,fy-22.5,9,22)}
 if(h.fl&&!h.grabbed&&h!==P.host){g.fillStyle='#2a2e33';g.fillRect(cx+dir*3-1,fy-14,3,2);g.fillStyle='#fff6d0';g.fillRect(cx+dir*5,fy-14,1,2);glowPts.push([cx+dir*6,fy-13,6,'rgba(255,245,200,.8)'])}
 if(h.arm&&h.ammo>0&&!h.grabbed){g.fillStyle=h.arm==='tq'?'#5ab0c8':'#9fe0ff';g.fillRect(cx+dir*3,fy-13,dir*4,1.6);if(h.arm==='fz'){g.fillStyle='#bfe6ff';g.fillRect(cx-dir*2-1,fy-10,2,2)}}}
function drawSecHud(){if(!alarmOn()||L.city)return;const A=ALARM,x=W-118,y=16,on=A.lvl<2||(time*3|0)%2,c=ALC[A.lvl];
 g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x-2,y-1,112,12);g.fillStyle=c;g.beginPath();g.ellipse(x+5,y+5,4,2.6,0,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(x+5,y+5,1.3,0,7);g.fill();
 if(on)txt(ALN[A.lvl],x+12,y,c,9,'left');g.fillStyle='#1a1f24';g.fillRect(x+64,y+4,44,3);g.fillStyle=c;g.fillRect(x+64,y+4,44*A.heat/100,3);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x+64+44*.3,y+3,1,5);g.fillRect(x+64+44*.8,y+3,1,5)}
function drawPAQ(){const q=PAQ.find(o=>o.d<=0);if(!q||state!=='play')return;const a=Math.min(1,q.t*4,(5.5-q.t)/.6),s=q.s.slice(0,Math.floor(q.t*45)),c=q.k==='PA'?'#ffcf7a':'#8ff0b0';
 g.globalAlpha=Math.max(0,a);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(6,H-40,Math.min(W-12,26+s.length*5.4),12);g.fillStyle=c;g.fillRect(6,H-40,2,12);txt(q.k+' ▸ '+s,11,H-39,c,9,'left');g.globalAlpha=1}
function drawLockFx(){if(state!=='play'||!alarmOn())return;if(ALARM.lvl===2){g.fillStyle='rgba(255,0,24,'+(.05+.05*Math.sin(time*6))+')';g.fillRect(0,0,W,H)}}
