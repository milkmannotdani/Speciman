// ---------- new enemies and bosses ----------
// f  flamethrower trooper: fire burns you, knocks off a chunk of biomass and makes you flee
// z  hazmat scientist: flees; the sealed suit can't be possessed
// k  attack dog: smells you even when camouflaged or disguised, bites
// m  failed clone: a small rival blob that eats people and fights you for food
// Bosses: the Warden (B8), the Armory Mech (B4), a siege tank (surface, threat 5)
// and a titan walker (surface, threat 10). Break their armor first, then devour them.
let fires=[],clones=[],bosses=[],shells=[];
Object.assign(sfx,{
 flame(){if(!ac)return;const t=now();nz(t,.35,.12,'bandpass',900,500,1.2,.2,.03);nz(t,.35,.06,'lowpass',400,150,1,.2,.05)},
 bark(){if(!ac)return;const t=now();for(let k=0;k<2;k++){osc(t+k*.16,.09,.18,'sawtooth',R(380,460),R(220,260),.3,.005,1600);nz(t+k*.16,.07,.12,'bandpass',900,500,3,.2)}},
 rocket(){if(!ac)return;const t=now();nz(t,.6,.2,'bandpass',1400,400,1,.3,.02);osc(t,.5,.1,'sawtooth',220,90,.3,.02,700)},
 laser(){if(!ac)return;const t=now();osc(t,.9,.08,'sawtooth',1200,1600,.4,.02,3000);osc(t,.9,.06,'square',600,800,.4,.02,2000)},
 horn(){if(!ac)return;const t=now();osc(t,1.4,.12,'sawtooth',110,104,.6,.1,600);osc(t,1.4,.1,'sawtooth',165,158,.6,.1,700)}});
// ---------- flamers ----------
function flamerAI(h,dt,tp,vis,d,dx){const sees=vis&&d<210&&los(h.x,h.y-5,tp.x,tp.y);h.fc=(h.fc||0)-dt;
 if(sees){h.dir=dx>0?1:-1;h.alert=Math.max(h.alert,1.5);if(d>55)h.vx=h.dir*40;else h.vx=0;
  if(d<90&&h.fc<=0){h.fc=.05;h.flash=.06;const a=Math.atan2(tp.y-(h.y-4),tp.x-h.x)+(Math.random()-.5)*.25,s=150+Math.random()*50;fires.push({x:h.x+h.dir*8,y:h.y-5,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.55+Math.random()*.2,own:h});if(Math.random()<.12)sfx.flame()}}
 else if(flameReact(h,dt));else if(h.inv&&fightReact(h,dt,false,true));else{const onG=boxHit(h.x,h.y+1,2.5,5.5),ledge=onG&&(!solidAt(h.x+h.dir*5,h.y+8)||solidAt(h.x+h.dir*5,h.y));if(ledge)h.dir*=-1;h.vx=h.dir*24}}
function updFires(dt){for(let i=fires.length-1;i>=0;i--){const f=fires[i];f.life-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy-=60*dt;f.vx*=Math.pow(.3,dt);let gone=f.life<=0;
  if(!gone&&solidAt(f.x,f.y)){gone=true;if(META.gore||1){sg.fillStyle='rgba(10,8,6,.18)';sg.fillRect(f.x-2|0,f.y-2|0,4,4)}}
  if(!gone&&f.tt&&tendrilHit(f.x,f.y)){gone=true;sever(f.x,f.y,true)}
  if(!gone&&state==='play'&&P.mode==='blob'&&Math.hypot(f.x-P.x,f.y-P.y)<P.R*.8){gone=true;if(!buf('fire')&&P.hurt<=0){const hb=P.bio;hurt();if(P.bio<hb&&state==='play'){P.vx=Math.sign(P.x-f.x||1)*220;P.vy=-160;P.ag=0;
     gibs.push({x:P.x,y:P.y,vx:(Math.random()-.5)*120,vy:-120,rot:0,vr:6,part:'organ',kind:'flesh',dir:1,own:null,rest:false,age:0,held:false,burn:3});msg='BURNING · GET AWAY';msgT=1}}}
  if(!gone&&P.mode==='host'&&P.host&&f.own!==P.host&&Math.abs(f.x-P.host.x)<4&&f.y>P.host.y-16&&f.y<P.host.y+6&&!buf('fire')){gone=true;hurt()}
  if(!gone)for(const h of hum){if(h.dead||h===f.own||h.t==='f'||h===P.host)continue;if(Math.abs(f.x-h.x)<4&&f.y>h.y-16&&f.y<h.y+6){gone=true;sfx.scream();kill(h);break}}
  if(gone)fires.splice(i,1)}
 for(let i=gibs.length-1;i>=0;i--){const b=gibs[i];if(b.burn!=null){b.burn-=dt;if(Math.random()<dt*20)fires.push({x:b.x,y:b.y,vx:(Math.random()-.5)*10,vy:-20,life:.3,own:null,deco:1});if(b.burn<=0)gibs.splice(i,1)}}}
function drawFires(){for(const f of fires){const k=f.life/.7,r=1.2+(1-k)*3;g.fillStyle=k>.6?'#fff0a0':k>.35?'#ffa03a':'#c8401a';g.beginPath();g.arc(f.x,f.y,r,0,7);g.fill();glowPts.push([f.x,f.y,r*4,'rgba(255,140,40,'+(.35*k)+')'])}}
// ---------- dogs ----------
function dogAI(h,dt,tp){h.bc=(h.bc||0)-dt;const dx=wd(tp.x,h.x),dy=tp.y-h.y,d=Math.hypot(dx,dy),onG=boxHit(h.x,h.y+1,2.5,5.5);
 const smell=d<300&&(P.mode==='blob'||(P.mode==='host'&&d<70));
 if(smell){h.dir=dx>0?1:-1;h.alert=2;h.vx=h.dir*(d<20?30:115);if(onG&&dy<-14&&Math.abs(dx)<70)h.vy=-280;if(Math.random()<dt*1.2)sfx.bark();
  if(P.mode==='host'&&d<70&&!P.blown){P.blown=true;msg='THE DOG SMELLS YOU · COVER BLOWN';msgT=2;for(const o of hum)if((o.t==='g'||o.t==='a'||o.t==='f')&&!o.dead)o.alert=3}
  if(P.mode==='blob'&&d<P.R+6&&h.bc<=0){h.bc=.9;hurt();sfx.bark();blood(P.x,P.y,8,60)}}
 else{const ledge=onG&&(!solidAt(h.x+h.dir*5,h.y+8)||solidAt(h.x+h.dir*5,h.y));if(ledge)h.dir*=-1;h.vx=h.dir*35}}
function drawDog(h){const dir=h.dir||1,x=Math.round(h.x),y=Math.round(h.y+5.6),mv=Math.abs(h.vx)>2,s=mv?Math.sin(h.wt*.5):0,fl=h.grabbed||h.thrown;g.save();g.translate(x,y);g.scale(dir,1);if(fl)g.rotate(Math.sin(time*14)*.4);
 const c='#4a3420',cd='#2a1c10',tan='#9a6a3a';g.strokeStyle=cd;g.lineWidth=1.4;g.lineCap='round';
 for(const[lx,ph]of[[-4,0],[3.5,Math.PI]]){g.beginPath();g.moveTo(lx,-5);g.lineTo(lx+Math.sin(s*2+ph)*1.8,0);g.stroke();g.beginPath();g.moveTo(lx+1,-5);g.lineTo(lx+1-Math.sin(s*2+ph)*1.8,0);g.stroke()}
 g.fillStyle='#0a0b0d';g.beginPath();g.ellipse(0,-6,6.4,3.1,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(0,-6,6,2.7,0,0,7);g.fill();g.fillStyle=tan;g.fillRect(-4,-5,8,1.4);
 g.strokeStyle=c;g.lineWidth=1.2;g.beginPath();g.moveTo(-5.5,-7);g.quadraticCurveTo(-8,-10+Math.sin(time*14)*1.5,-9,-9+Math.sin(time*14)*2);g.stroke();
 g.fillStyle=c;g.beginPath();g.ellipse(6,-9,2.6,2.2,0,0,7);g.fill();g.fillStyle=tan;g.fillRect(7,-8.6,3.4,1.8);g.fillStyle='#0a0b0d';g.fillRect(10,-8.6,.9,.9);
 g.fillStyle=cd;g.beginPath();g.moveTo(4.6,-10.4);g.lineTo(5.4,-13.4);g.lineTo(6.6,-10.8);g.fill();g.fillStyle=h.alert>0?'#ffe066':'#1a1a1a';g.fillRect(6.6,-9.8,.8,.8);
 g.fillStyle='#c42a2a';g.fillRect(3.8,-8.2,1.2,2.4);if(h.alert>0&&Math.sin(time*20)>0){g.fillStyle='#f0ece4';g.fillRect(8.4,-7.2,2,.6)}g.restore()}
// ---------- failed clones ----------
function spawnClone(x,y,b){clones.push({x,y,vx:0,vy:0,bio:b||3,dir:1,cd:0,t:Math.random()*5,dead:false})}
function updClones(dt){for(const c of clones){if(c.dead)continue;c.t+=dt;c.cd-=dt;const R=5+c.bio*.8;c.R=R;
  let tg=null,bd=240;for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;const d=Math.hypot(wd(h.x,c.x),h.y-c.y);if(d<bd){bd=d;tg=h}}
  const pd=Math.hypot(wd(P.x,c.x),P.y-c.y),bigger=c.bio>P.bio*.8;if(P.mode==='blob'&&pd<120){tg=bigger?{x:P.x,y:P.y+4}:null;if(!bigger){c.vx=-Math.sign(wd(P.x,c.x))*90}}
  c.vy=Math.min(400,c.vy+600*dt);const onG=boxHit(c.x,c.y+1,3,3);
  if(tg){const dx=wd(tg.x,c.x);c.dir=Math.sign(dx)||1;c.vx+=(c.dir*70-c.vx)*Math.min(1,dt*5);if(onG&&((tg.y<c.y-14&&Math.abs(dx)<60)||Math.random()<dt*.6))c.vy=-240}else if(onG)c.vx*=Math.pow(.2,dt);
  const r=moveBox(c,3,3,dt);if(r.hx&&onG)c.vy=-250;if(acidAt(c.x,c.y+3)){c.dead=true;blood(c.x,c.y,30,90);continue}
  for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;if(Math.abs(wd(h.x,c.x))<R*.6+3&&Math.abs(h.y-4-c.y)<R+6){hush(h);h.dead=true;c.bio++;blood(h.x,h.y-5,40,120);if(ac&&Math.abs(wd(c.x,P.x))<W)sfx.eat();break}}
  if(P.mode==='blob'&&pd<P.R+R*.7){if(bigger&&c.cd<=0){c.cd=1;hurt();blood(P.x,P.y,10,80)}else if(!bigger){c.dead=true;P.bio+=c.bio;P.pulse=1;blood(c.x,c.y,40,130);sfx.eat();msg='DEVOURED A FAILED CLONE';msgT=1.4}}}
 clones=clones.filter(c=>!c.dead)}
function drawClones(){for(const c of clones)drawGhost(c.x,c.y-2,{R:c.R||6,fa:c.dir>0?0:Math.PI,m:'blob'},['#c08bff','#6a2ca4','#1e0838'],c.bio>P.bio*.8?'CLONE ⚠':'')}
// ---------- bosses ----------
const BDEF={warden:{n:'THE WARDEN',hp:16,hw:6,hh:20},mech:{n:'ARMORY MECH',hp:24,hw:9,hh:18},tank:{n:'SIEGE TANK',hp:30,hw:17,hh:9},robot:{n:'TITAN WALKER',hp:46,hw:14,hh:40}};
function spawnBoss(k,x,y,floor){const D=BDEF[k];const b={k,x,y,vx:0,vy:0,hp:D.hp,max:D.hp,hw:D.hw,hh:D.hh,dir:-1,cd:1.5,cd2:3,t:0,broken:false,dead:false,flash:0,awake:!floor,floor:!!floor,beam:0,ba:0,wt:0,ct:0};
 if(k==='warden')b.look=traits({t:'g',vx:0,wt:0,dir:-1,flee:0});bosses.push(b);return b}
function placeFloorBoss(){if(!L.boss||!exit)return;const tx=Math.floor(exit.x/T),ty=Math.floor(exit.y/T);let best=null;
 for(let dx=4;dx<12&&!best;dx++)for(const sd of[-1,1]){const x=tx+sd*dx;if(x<1||x>=COLS-1)continue;if(map[ty][x]==='.'&&wall(x,ty+1)&&map[ty-1][x]==='.'){best=x;break}}
 const D=BDEF[L.boss];spawnBoss(L.boss,((best??tx-5)+.5)*T,(ty+1)*T-D.hh-.5,true)}
const bossAlive=()=>bosses.some(b=>b.floor&&!b.dead);
const inBoss=(b,x,y,r)=>Math.abs(wd(x,b.x))<b.hw+(r||0)&&Math.abs(y-(b.y))<b.hh+(r||0);
function bossNear(x,y,r){for(const b of bosses)if(!b.dead&&!b.broken&&inBoss(b,x,y,r))return b;return null}
function dmgBoss(b,amt,x,y){if(!b||b.dead||b.broken)return;b.hp-=amt;b.flash=.12;b.awake=true;if(b.ct<=0){b.ct=.1;sparks(x??b.x,y??b.y,8,'#ffd080');sfx.clang(true)}
 if(b.hp<=0){b.hp=0;b.broken=true;b.stun=0;msg=BDEF[b.k].n+' · ARMOR BROKEN · DEVOUR IT';msgT=3;sfx.boom();shake=10;sparks(b.x,b.y,50);for(let i=0;i<8;i++)debris.push({x:b.x,y:b.y,vx:(Math.random()-.5)*300,vy:-200-Math.random()*150,rot:0,vr:(Math.random()-.5)*14,w:6,h:4,heavy:true,vert:false,t:4,rest:false})}}
function worldHit(x,y,amt,r){dmgGrateNear(x,y,amt,r);const b=bossNear(x,y,r||8);if(b)dmgBoss(b,amt,x,y);if(typeof dmgLandmark==='function')dmgLandmark(x,y,amt,r)}
function eatBoss(b){b.dead=true;const big=b.k==='robot'?30:b.k==='tank'?20:12;P.bio+=big;P.pulse=1;dnaGain(10);blood(b.x,b.y,120,220);spillOrgans(b.x,b.y,1,8);sfx.eat();sfx.roar();shake=10;
 msg=BDEF[b.k].n+' DEVOURED · +'+big+' BIOMASS';msgT=3;unlock('boss1');META.st.bossK=META.st.bossK||{};META.st.bossK[b.k]=1;saveMeta();if(Object.keys(META.st.bossK).length>=4)unlock('boss4')}
function shell(x,y,vx,vy,k){shells.push({x,y,vx,vy,k,life:4});sfx.rocket()}
function boomAt(x,y,r){sfx.boom();shake=Math.max(shake,7);sparks(x,y,30,'#ffb340');sparks(x,y,14,'#ff6a2a');for(let k=0;k<10;k++)parts.push({x,y,vx:(Math.random()-.5)*80,vy:-Math.random()*60,life:1.2,c:'#3a3a3a',sz:2,st:0});
 if(state==='play'){const tp=tpos();if(Math.hypot(wd(tp.x,x),tp.y-y)<r)hurt()}for(const h of hum)if(!h.dead&&h!==P.host&&Math.hypot(wd(h.x,x),h.y-5-y)<r){blood(h.x,h.y-6,30,140);kill(h)}worldHitGr(x,y);breakAt(x,y,r,3);padRumble(.7,.25)}
const worldHitGr=(x,y)=>dmgGrateNear(x,y,2,14);
function updBosses(dt){const tp=tpos(),vis=seen();for(const b of bosses){if(b.dead)continue;b.t+=dt;b.flash-=dt;b.ct-=dt;const dx=wd(tp.x,b.x),d=Math.hypot(dx,tp.y-b.y);
  if(!b.awake&&d<330){b.awake=true;sfx.horn();msg='BOSS · '+BDEF[b.k].n;msgT=3;bossEntrance(b)}
  if(b.broken){if(Math.random()<dt*14)sparks(b.x+(Math.random()-.5)*b.hw*2,b.y+(Math.random()-.5)*b.hh*2,2);if(Math.random()<dt*8)parts.push({x:b.x,y:b.y-b.hh,vx:(Math.random()-.5)*20,vy:-40,life:1,c:'#444',sz:2,st:0});
   if(P.mode==='blob'&&state==='play'&&Math.abs(wd(P.x,b.x))<b.hw+P.R&&Math.abs(P.y-b.y)<b.hh+P.R)eatBoss(b);if(b.k!=='robot'){b.vy=Math.min(400,b.vy+650*dt);b.vx=0;moveBox(b,b.hw,b.hh,dt)}continue}
  if(!b.awake)continue;b.cd-=dt;b.cd2-=dt;const sees=vis&&d<(b.k==='robot'||b.k==='tank'?420:300)&&(b.k==='robot'||los(b.x,b.y-b.hh*.6,tp.x,tp.y));
  if(b.k==='subj')updSubj(b,dt,tp,dx,d,sees);
  else if(b.k==='warden'||b.k==='mech'){b.vy=Math.min(400,b.vy+650*dt);if(sees){b.dir=dx>0?1:-1;b.vx=Math.abs(dx)>(b.k==='mech'?90:55)?b.dir*(b.k==='mech'?26:34):0}else b.vx=0;b.wt+=Math.abs(b.vx)*dt;moveBox(b,b.hw,b.hh,dt);
   if(b.k==='warden'){if(sees&&b.cd<=0){b.cd=1.7;b.flash2=.08;for(let i=0;i<5;i++)shoot(b.x+b.dir*12,b.y-6,240,tp,false);shake=Math.max(shake,2)}
    if(P.mode==='blob'&&d<b.hw+P.R+4&&b.cd2<=0){b.cd2=1.4;hurt();P.vx=b.dir*260;P.vy=-180;P.ag=0;sfx.thud()}}
   else{if(sees&&b.cd<=0){b.burst=(b.burst||0)+1;b.cd=b.burst%6?.09:2.1;shoot(b.x+b.dir*18,b.y-8,300,tp,false)}
    if(sees&&b.cd2<=0){b.cd2=3.8;const a=Math.atan2(tp.y-(b.y-b.hh),dx);shell(b.x,b.y-b.hh,Math.cos(a)*170,Math.sin(a)*170-40,'rocket')}
    if(Math.abs(b.vx)>1&&Math.sin(b.wt*.25)>.97)shake=Math.max(shake,1.5)}}
  else if(b.k==='tank'){b.vy=Math.min(400,b.vy+650*dt);const want=Math.abs(dx)>220?Math.sign(dx):Math.abs(dx)<120?-Math.sign(dx):0;b.vx+=(want*30-b.vx)*Math.min(1,dt*2);b.wt+=b.vx*dt;moveBox(b,b.hw,b.hh,dt);b.dir=dx>0?1:-1;b.ta=Math.atan2(tp.y-(b.y-b.hh-3),dx);
   if(sees&&b.cd<=0){b.burst=(b.burst||0)+1;b.cd=b.burst%5?.11:1.6;shoot(b.x,b.y-b.hh-3,280,tp,false)}if(sees&&b.cd2<=0){b.cd2=3.2;shell(b.x+Math.cos(b.ta)*22,b.y-b.hh-3+Math.sin(b.ta)*22,Math.cos(b.ta)*320,Math.sin(b.ta)*320,'shell');shake=Math.max(shake,3)}
   for(const h of hum)if(!h.dead&&h!==P.host&&Math.abs(b.vx)>8&&Math.abs(wd(h.x,b.x))<b.hw&&Math.abs(h.y-b.y)<14){blood(h.x,h.y-4,40,140);kill(h)}}
  else if(b.k==='robot'){b.y=22*T-b.hh;const want=Math.abs(dx)>140?Math.sign(dx):0;b.vx+=(want*24-b.vx)*Math.min(1,dt*1.5);b.x+=b.vx*dt;b.wt+=Math.abs(b.vx)*dt;b.dir=dx>0?1:-1;
   if(Math.abs(b.vx)>2&&Math.abs(Math.sin(b.wt*.12))<.04&&!b.st){b.st=1;shake=Math.max(shake,4);sfx.thud();if(P.mode==='blob'&&Math.abs(dx)<60&&tp.y>22*T-40)hurt();for(const h of hum)if(!h.dead&&Math.abs(wd(h.x,b.x))<40){h.thrown=true;h.vy=-200;h.vx=(Math.random()-.5)*200;h.stun=2}}else if(Math.abs(Math.sin(b.wt*.12))>.2)b.st=0;
   const ey=b.y-b.hh-6;if(b.beam>0){b.beam-=dt;b.ba+=(Math.atan2(tp.y-ey,dx)-b.ba)*Math.min(1,dt*1.6);const ex=Math.cos(b.ba),eyy=Math.sin(b.ba),px=dx,py=tp.y-ey,proj=px*ex+py*eyy,dist=Math.abs(px*eyy-py*ex);
    if(state==='play'&&proj>0&&dist<7)hurt();for(const h of hum){if(h.dead||h===P.host)continue;const hx=wd(h.x,b.x),hy=h.y-5-ey,pr=hx*ex+hy*eyy;if(pr>0&&Math.abs(hx*eyy-hy*ex)<5){blood(h.x,h.y-5,20,90);kill(h)}}if(Math.random()<dt*30){const L2=Math.min(400,proj+40);sparks(b.x+ex*L2,ey+eyy*L2,2,'#ff6a6a')}}
   else if(b.cd2<=0&&sees){b.cd2=5;b.charge=1;b.ba=Math.atan2(tp.y-ey,dx)}if(b.charge>0){b.charge-=dt;if(b.charge<=0){b.beam=1.2;sfx.laser()}}
   if(sees&&b.cd<=0){b.cd=2.4;for(let i=-1;i<=1;i++)shell(b.x+b.dir*10,b.y-b.hh*1.5,b.dir*(150+i*30),-160,'rocket')}}}
 for(let i=shells.length-1;i>=0;i--){const s=shells[i];s.life-=dt;s.vy+=(s.k==='rocket'?120:60)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(Math.random()<dt*40)parts.push({x:s.x,y:s.y,vx:0,vy:-10,life:.5,c:'#777',sz:1,st:0});
  const tp2=tpos();if(s.life<=0||solidAt(s.x,s.y)||(Math.hypot(wd(tp2.x,s.x),tp2.y-s.y)<10&&state==='play')){boomAt(s.x,s.y,30);shells.splice(i,1)}}}
function drawBosses(){for(const s of shells){g.fillStyle=s.k==='rocket'?'#c9ccd0':'#2a2a2a';g.save();g.translate(s.x,s.y);g.rotate(Math.atan2(s.vy,s.vx));g.fillRect(-4,-1,7,2);g.fillStyle='#c42a2a';g.fillRect(2,-1,2,2);g.restore();glowPts.push([s.x,s.y,8,'rgba(255,160,60,.5)'])}
 for(const b of bosses){if(b.dead)continue;if(b.k==='subj'){drawSubj(b);continue}const fl=b.flash>0,jit=b.broken?(Math.random()-.5)*1.5:0;g.save();g.translate(b.x+jit,b.y+b.hh);
  if(b.k==='warden'){g.save();g.scale(2*b.dir,2);const lk=b.look;lk.vx=b.vx;lk.wt=b.wt;lk.flash=b.flash2>0?1:0;drawPerson(lk,'all',{flash:b.flash2>0});g.restore();b.flash2=(b.flash2||0)-1/60;
   const n=Math.ceil(b.hp/b.max*4);g.fillStyle='#8a929a';for(let i=0;i<n;i++)g.fillRect(-4+i%2*4,-30+(i>>1)*6,4,5);if(!b.broken){g.fillStyle='rgba(150,190,220,.55)';g.fillRect(b.dir*10-2,-26,4,22);g.strokeStyle='#3a434c';g.strokeRect(b.dir*10-2,-26,4,22)}}
  else if(b.k==='mech'){g.scale(b.dir,1);const s=Math.sin(b.wt*.25);g.strokeStyle='#1c2024';g.lineWidth=4;g.lineCap='round';for(const ph of[0,Math.PI]){g.beginPath();g.moveTo(0,-14);g.lineTo(-3+Math.sin(s+ph)*4,-7);g.lineTo(Math.sin(s+ph)*5,0);g.stroke()}g.strokeStyle='#5a646e';g.lineWidth=2.4;g.stroke();
   g.fillStyle='#3a4248';g.fillRect(-9,-30,18,17);g.fillStyle='#5a646e';g.fillRect(-9,-30,18,3);g.fillStyle=b.broken?'#2a2020':'rgba(120,200,230,.7)';g.fillRect(1,-27,7,6);g.fillStyle='#d9a07a';g.beginPath();g.arc(4,-24,1.6,0,7);g.fill();
   g.fillStyle='#2a3036';g.fillRect(6,-20,14,4);for(let i=0;i<3;i++)g.fillRect(19,-21+i*2,4,1);g.fillStyle='#4a525a';g.fillRect(-9,-36,9,6);g.fillStyle='#c42a2a';for(let i=0;i<3;i++)g.fillRect(-8+i*3,-35,2,2);
   const n=Math.ceil(b.hp/b.max*5);g.fillStyle='#8a929a';for(let i=0;i<n;i++)g.fillRect(-8+i*3.4,-16,3,2)}
  else if(b.k==='tank'){g.scale(b.dir,1);g.fillStyle='#1a1d14';g.fillRect(-18,-7,36,7);for(let i=0;i<7;i++){g.fillStyle='#2e3326';g.beginPath();g.arc(-15+i*5,-3.5,2.3,0,7);g.fill();g.fillStyle='#111';g.fillRect(-15+i*5+((b.wt*b.dir*.5)%5+5)%5-2,-.6,1,1)}
   g.fillStyle='#4a5432';g.fillRect(-17,-13,34,7);g.fillStyle='#5b6640';g.fillRect(-17,-13,34,2);g.fillStyle='#3d4626';g.fillRect(-8,-19,16,6);const ta=b.dir>0?b.ta:Math.PI-b.ta;g.save();g.translate(0,-16);g.rotate(Math.max(-.6,Math.min(.4,ta||0)));g.fillStyle='#2e3326';g.fillRect(0,-1.2,20,2.4);g.restore();
   g.fillStyle='#d9d6cc';g.fillRect(-14,-11,4,3);const n=Math.ceil(b.hp/b.max*6);g.fillStyle='#8a929a';for(let i=0;i<n;i++)g.fillRect(-15+i*5,-8,4,1.5)}
  else if(b.k==='robot'){g.scale(b.dir,1);const s=Math.sin(b.wt*.12);g.strokeStyle='#14181c';g.lineWidth=8;g.lineCap='round';for(const ph of[0,Math.PI]){g.beginPath();g.moveTo(0,-38);g.lineTo(-4+Math.sin(s*1.5+ph)*8,-20);g.lineTo(Math.sin(s*1.5+ph)*12,0);g.stroke()}g.strokeStyle='#5a646e';g.lineWidth=5.5;g.stroke();
   g.fillStyle='#2a3036';g.fillRect(-15,-70,30,34);g.fillStyle='#4a545e';g.fillRect(-15,-70,30,4);g.fillStyle=b.broken?'#ff6a2a':'#3a6aff';g.beginPath();g.arc(0,-54,5,0,7);g.fill();glowPts.push([b.x,b.y+b.hh-54,18,b.broken?'rgba(255,120,40,.5)':'rgba(80,120,255,.45)']);
   g.fillStyle='#3a4248';g.fillRect(-7,-80,14,10);g.fillStyle='#ff3b4e';g.fillRect(2,-77,5,3);glowPts.push([b.x+b.dir*4,b.y+b.hh-76,10,'rgba(255,50,60,.6)']);
   g.strokeStyle='#14181c';g.lineWidth=6;g.beginPath();g.moveTo(14,-64);g.lineTo(22,-50);g.lineTo(20,-38);g.stroke();g.strokeStyle='#5a646e';g.lineWidth=4;g.stroke();g.fillStyle='#2a3036';g.fillRect(-24,-70,10,8);
   const n=Math.ceil(b.hp/b.max*8);g.fillStyle='#8a929a';for(let i=0;i<n;i++)g.fillRect(-13+(i%4)*7,-66+(i>>2)*5,5,3)}
  g.restore();if(fl){glowPts.push([b.x,b.y,30,'rgba(255,255,255,.4)'])}
  if(b.k==='robot'&&(b.beam>0||b.charge>0)){const ey=b.y-b.hh-6,ex=b.x+b.dir*4;g.strokeStyle=b.beam>0?'rgba(255,60,70,.9)':'rgba(255,60,70,.35)';g.lineWidth=b.beam>0?3:1;g.beginPath();g.moveTo(ex,ey);g.lineTo(ex+Math.cos(b.ba)*420,ey+Math.sin(b.ba)*420);g.stroke();
   if(b.beam>0){g.strokeStyle='rgba(255,230,230,.9)';g.lineWidth=1;g.stroke()}}
  if(b.broken)txt('DEVOUR',b.x,b.y-b.hh-16,'#ff6b7a',10)}}
function drawBossHud(){const b=bosses.find(b=>!b.dead&&b.awake&&Math.abs(wd(b.x,P.x))<460);if(!b)return;const w=160,x=W/2-w/2,y=26;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x-2,y-2,w+4,16);
 txt(BDEF[b.k].n,W/2,y-1,'#ffb24a',9);g.fillStyle='#2a1a10';g.fillRect(x,y+9,w,4);g.fillStyle=b.broken?((time*4|0)%2?'#ff6b7a':'#5a1018'):'#c9ccd0';g.fillRect(x,y+9,b.broken?w:w*b.hp/b.max,4)}
