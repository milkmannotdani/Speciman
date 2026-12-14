// ---------- update ----------
const seen=()=>!(L&&L.tut)&&((P.mode==='blob'&&!(P.camo>0)&&!submerged())||(P.mode==='host'&&P.blown));
const tpos=()=>P.mode==='host'?{x:P.host.x,y:P.host.y-5}:{x:P.x,y:P.y};
function update(dt){time+=dt;if(state==='intro'){updIntro(dt);return}if(state==='bossintro'){updBossIntro(dt);return}if(state==='news'){updNews(dt);return}if(state==='editor')return;mpUpdate(dt);if(CS){updCS(dt);return}updAB(dt);if(AB.wheel)dt*=.25;if(P&&(L.city||WW>W)){let tx=P.x-W/2;if(!L.wrap)tx=Math.max(0,Math.min(WW-W,tx));else{if(tx-camX>WW/2)camX+=WW;else if(camX-tx>WW/2)camX-=WW}camX+=(tx-camX)*Math.min(1,dt*6)}else camX=0;ptr.x=ptr.sx+camX;ptr.y=ptr.sy;shake=Math.max(0,shake-dt*20);msgT-=dt;
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.vy+=500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
  if(solidAt(p.x,p.y)){if(p.st){sg.fillStyle=p.c;const sx=(p.x-p.vx*dt)|0,sy=(p.y-p.vy*dt)|0;sg.fillRect(sx,sy,p.sz+(Math.random()<.3?1:0),p.sz);if(Math.random()<.12)sg.fillRect(sx,sy,1,2+Math.random()*5|0)}parts.splice(i,1)}
  else if(p.life<=0)parts.splice(i,1)}
 for(let i=veins.length-1;i>=0;i--){const v=veins[i],st=Math.min(v.left,40*dt);if(st<=0){veins.splice(i,1);continue}v.a+=(Math.random()-.5)*.8;
  const nx=v.x+Math.cos(v.a)*st,ny=v.y+Math.sin(v.a)*st;if(!(solidAt(nx,ny)||solidAt(nx+3,ny)||solidAt(nx-3,ny)||solidAt(nx,ny+3)||solidAt(nx,ny-3))){veins.splice(i,1);continue}
  sg.strokeStyle='rgba(120,8,24,.55)';sg.lineWidth=v.w;sg.beginPath();sg.moveTo(v.x,v.y);sg.lineTo(nx,ny);sg.stroke();v.x=nx;v.y=ny;v.left-=st;
  if(Math.random()<dt*3&&veins.length<80)veins.push({x:v.x,y:v.y,a:v.a+(Math.random()<.5?-1:1)*(.5+Math.random()*.6),left:v.left*.6,w:Math.max(.5,v.w*.7)})}
 if(state==='perks'||state==='note'||state==='map'||state==='pause')return;
 if(state==='worldcs'){updWorldCS(dt);return}
 if(state==='upgrade'){if(UPG.pick>=0){UPG.t+=dt;if(UPG.t>=1.6){const k=UPG.opts[UPG.pick];UPG=null;state='play';applyUp(k)}}return}
 if(state==='clear'){clearT-=dt;if(clearT<=0&&MP.mode==='race'){if(ri()>=RACE.length-1){MP.st='won';MP.fin=MP.t;state='result';sfx.clear()}else{load(RACE[ri()+1],P.bio);state='play'}return}if(clearT<=0&&!MP.mode&&!L.set&&lvi===15){playEnding(()=>{load(16,P.bio);state='play';saveRun()});return}
 if(clearT<=0&&L.custom){edCleared();return}if(clearT<=0&&L.tut){tutDone();return}
 if(clearT<=0&&!MP.mode&&!L.set&&SETAFTER[lvi]){showNews(()=>{load(lvi,P.bio,makeSet(SETAFTER[lvi],lvi));state='play'});return}if(clearT<=0){if(lvi+1<LV.length){const go=()=>{load(lvi+1,P.bio);state='play';saveRun();maybeFlashback()};if(!L.set)showNews(go);else go()}else state='win'}return}
 if(state!=='play')return;
 L.ft=(L.ft||0)+dt;if(!MP.mode)RUN.t+=dt;
 P.hurt-=dt;P.rc-=dt;P.gc-=dt;P.sc-=dt;P.wc-=dt;P.xc-=dt;if(P.whip){P.whip.t+=dt;if(P.whip.t>.25)P.whip=null}
 if(P.rip){P.rip.t+=dt;const h=P.rip.h;if(h.dead||!P.gr||P.gr.h!==h)P.rip=null;else{if(Math.random()<dt*30)blood(h.x,h.y-4,2,60);if(P.rip.t>=.25){P.rip=null;rip(h)}}}
 for(const b of [...gibs]){b.age+=dt;if(P.mode==='blob'&&!b.held&&b.age>.35&&b.part!=='cocoon'&&Math.hypot(b.x-P.x,b.y-P.y)<P.R+4){eatGib(b);continue}if(b.rest||b.held)continue;b.vy=Math.min(400,b.vy+600*dt);b.x+=b.vx*dt;if(solidAt(b.x,b.y)){b.x-=b.vx*dt;b.vx*=-.4;b.vr*=.6}b.y+=b.vy*dt;
  if(solidAt(b.x,b.y)){b.y-=b.vy*dt;if(b.vy>0){b.vx*=.6;b.vr*=.5;if(Math.abs(b.vy)<60&&Math.abs(b.vx)<10){b.rest=true;b.rot=Math.round(b.rot/Math.PI*2)*Math.PI/2||Math.PI/2}}b.vy*=-.3}
  b.rot+=b.vr*dt;if(Math.hypot(b.vx,b.vy)>40&&Math.random()<dt*25)parts.push({x:b.x,y:b.y,vx:(Math.random()-.5)*20,vy:0,life:1,c:BC[0],sz:1,st:1})}
 if(UP.regen&&P.bio<P.max&&P.mode!=='enter'){P.rg+=dt;if(P.rg>9/(1+.6*(UP.regen-1))){P.rg=0;P.bio++;P.pulse=.5}}
 if(P.mode==='blob'&&chamber&&!chamber.used&&Math.abs(P.x-chamber.x)<11&&P.y>chamber.y-28&&P.y<chamber.y+2){openUpgrade();if(state==='upgrade')return}
 for(let i=globs.length-1;i>=0;i--){const o=globs[i];o.vy+=420*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.life-=dt;let gone=o.life<=0;
  if(!gone&&solidAt(o.x,o.y)){gone=true;worldHit(o.x,o.y,.3,6);const px=o.x-o.vx*dt,py=o.y-o.vy*dt;sg.fillStyle='rgba(120,255,60,.5)';sg.fillRect(px-2|0,py-1|0,4,2);if(puddles.length<60)puddles.push({x:px,y:py,t:4})}
  if(!gone)for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;if(Math.abs(o.x-h.x)<4&&o.y>h.y-16&&o.y<h.y+6){melt(h);gone=true;break}}
  if(!gone)for(const t of tur)if(!t.dead&&Math.hypot(o.x-t.x,o.y-t.y)<(t.r||7)){boomDrone(t);gone=true;break}
  if(!gone){const bb=bossNear(o.x,o.y,1);if(bb){dmgBoss(bb,.35,o.x,o.y);sfx.sizzle();gone=true}}
  if(gone)globs.splice(i,1)}
 for(let i=puddles.length-1;i>=0;i--){const q=puddles[i];q.t-=dt;if(q.t<=0){puddles.splice(i,1);continue}for(const h of hum)if(!h.dead&&h!==P.host&&!h.grabbed&&Math.abs(h.x-q.x)<6&&Math.abs(h.y+5-q.y)<7)melt(h)}P.pulse=Math.max(0,P.pulse-dt*2.5);P.R+=(Math.min((P.evo||0)>=5?50:40,8+Math.min(P.bio,14)*.75+Math.max(0,P.bio-14)*.3+UP.hide*.6)-P.R)*Math.min(1,dt*4);
 updExtra(dt);updPowers(dt);updObstacles(dt);updGore(dt);updEvolve();updBuffs(dt);updSplit(dt);updInflate(dt);updFires(dt);updClones(dt);updBosses(dt);updFeatures(dt);updStealth(dt);updSecurity(dt);updProps(dt);updModes2(dt);if(P.slow>0)P.slow-=dt;voiceTick(dt);if(L.city){cityTick(dt);updInfect(dt);updSurface(dt)}if(L.wrap)wrapAll();
 if(P.mode==='blob')updBlob(dt);
 else if(P.mode==='pipe')updPipe(dt);
 else if(P.mode==='hide')updHide(dt);
 else if(P.mode==='enter'){P.mt+=dt;const h=P.host,mx=h.x+h.dir*1.6,my=h.y-12.6;if(P.mt<.35){const k=P.mt/.35*.7;P.x=P.ex+(mx-P.ex)*k;P.y=P.ey+(my-P.ey)*k}
  if(Math.random()<dt*14)parts.push({x:mx,y:my+1,vx:(Math.random()-.5)*10,vy:10,life:1,c:BC[0],sz:1,st:1});
  if(P.mt>=1.4){P.mode='host';P.blown=false;msg='DISGUISED · WALK TO A SEALED DOOR';msgT=2.6;h.stun=h.alert=h.flee=0;P.tail=[]}}
 else if(P.mode==='exit'){P.mt+=dt;const h=P.host;P.x=h.x;P.y=h.y-4;if(Math.random()<dt*40)blood(P.x,P.y,2,90);
  if(P.mt>=.5){P.mode='blob';P.host=null;eat(h);P.hurt=.6;P.vx=0;P.vy=-80;for(let i=0;i<16&&boxHit(P.x,P.y,P.cr,P.cr);i++)P.y-=1;P.tn=[];P.tail=[]}}
 if(P.mode==='blob'){const segs=Math.min(14,6+(P.bio/2|0));while(P.tail.length<segs)P.tail.push({x:P.x,y:P.y});
  const sp=Math.hypot(P.vx,P.vy),bx=sp>10?-P.vx/sp:0,by=sp>10?-P.vy/sp:1;P.tail[0].x=P.x+bx*P.R*.6;P.tail[0].y=P.y+by*P.R*.6;
  for(let i=1;i<P.tail.length;i++){const p=P.tail[i],q=P.tail[i-1];p.y+=30*dt;p.x+=Math.sin(time*3+i*.7)*10*dt;const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy)||1;p.x=q.x+dx/d*3.4;p.y=q.y+dy/d*3.4}}
 const vis=seen(),tp=tpos();
 for(const h of hum){if(h.dead)continue;
  if(h===P.host){if(P.mode==='host')hostCtrl(h,dt);else{h.vx=0;h.vy=Math.min(400,h.vy+650*dt);moveBox(h,2.5,5.5,dt)}continue}
  if(h.grabbed)continue;h.flash-=dt;
  const dx=tp.x-h.x,dy=tp.y-h.y,d=Math.hypot(dx,dy);
  if(P.mode==='blob'&&!(h.t==='k'&&h.stun<=0)&&Math.hypot(P.x-h.x,P.y-h.y+4)<P.R+3+(P.frz>0?10:0)){dropAmbush(h);eat(h);continue}
  if(h.thrall>0){thrallAI(h,dt);continue}
  h.stun=Math.max(0,h.stun-dt);h.alert=Math.max(0,h.alert-dt);h.flee=Math.max(0,h.flee-dt);SKH=h;react(h,dt,tp,vis,d,dx);
  h.vy=Math.min(400,h.vy+650*dt);const onG=boxHit(h.x,h.y+1,2.5,5.5),ledge=onG&&(!solidAt(h.x+h.dir*5,h.y+8)||solidAt(h.x+h.dir*5,h.y));
  if(h.thrown);else if(h.stun>0)h.vx=0;
  else if(h.hunter)hunterAI(h,dt,tp,d,dx);
  else if(h.t==='k')dogAI(h,dt,tp);
  else if(h.t==='f')flamerAI(h,dt,tp,vis,d,dx);
  else if(h.arm&&armedAI(h,dt,tp,vis,d,dx,ledge));
  else if(h.t==='s'||h.t==='c'||h.t==='z'){if(vis&&d<135*sightK()&&los(h.x,h.y-5,tp.x,tp.y)){if(h.flee<=0){sfx.scream();heat(12,tp.x,tp.y);h.cur=null;for(const o of hum)if('gafk'.includes(o.t)&&!o.dead&&Math.hypot(o.x-h.x,o.y-h.y)<200)o.alert=3}h.flee=2.5;h.dir=dx>0?-1:1}
   if(h.cur&&h.flee<=0)curiousAI(h,dt,ledge);else{if(h.flee<=0&&ledge)h.dir*=-1;h.vx=h.dir*(h.flee>0?75:21)}}
  else{const ar=h.t==='a',sees=vis&&d<(ar?240:190)*sightK()&&(Math.sign(dx)===h.dir||h.alert>0)&&los(h.x,h.y-5,tp.x,tp.y);
   if(sees){heat(26*dt,tp.x,tp.y);h.dir=dx>0?1:-1;h.vx=0;h.alert=Math.max(h.alert,1.5);h.cd-=dt;if(h.cd<=0){shoot(h.x+h.dir*6,h.y-4,ar?260:225,tp,false);h.flash=.07;h.cd=ar?.5:.85}}
   else if(fightReact(h,dt,ledge));
   else{h.cd=Math.max(h.cd,.45);if(h.alert>0&&vis){h.dir=dx>0?1:-1;h.vx=ledge?0:h.dir*(ar?62:45)}else{if(ledge)h.dir*=-1;h.vx=h.dir*27}}}
  if(waterAt(h.x,h.y))h.vx*=.5;const pv=Math.hypot(h.vx,h.vy),r=moveBox(h,2.5,5.5,dt);
  if(h.thrown&&coopPass(h))continue;
  if(h.thrown){for(const o of hum){if(o===h||o.dead||o.grabbed||o===P.host||o.thrown)continue;if(pv>120&&Math.abs(o.x-h.x)<6&&Math.abs(o.y-h.y)<10){o.stun=2.6;o.flee=3;o.thrown=true;o.vx=h.vx*.7;o.vy=-110;h.vx*=.5;blood(o.x,o.y-6,8,60);sfx.thud()}}
   for(const t of tur)if(!t.dead&&pv>120&&Math.hypot(t.x-h.x,t.y-h.y+5)<9){boomDrone(t);h.vx*=.5}
   {const bb=pv>150&&bossNear(h.x,h.y-5,3);if(bb){dmgBoss(bb,pv>250?2.5:1.2,h.x,h.y-5);h.vx*=-.3;h.vy=-60;blood(h.x,h.y-5,30,120);if(pv>250){kill(h);continue}h.stun=2.5}}
   if((r.hx||r.hy)&&pv>150)worldHit(h.x+(r.hx?Math.sign(h.vx||h.dir)*6:0),h.y-5+(r.hy?r.hy*7:0),pv>250?1.6:.7,10);
   h.skt=(h.skt||0)-dt;if((r.hx||r.hy)&&pv>250&&!(h.skt>0)){blood(h.x+(r.hx?Math.sign(h.vx||1)*3:0),h.y-5,80,170);splat(h.x+(r.hx?Math.sign(h.vx||1)*5:0),h.y-5,8);spillOrgans(h.x,h.y-6,h.dir,2+(Math.random()*2|0));boneShards(h.x,h.y-6,8);shake=Math.max(shake,5);sfx.thud();sfx.eat();kill(h);continue}
   if((r.hx||r.hy)&&pv>150){h.stun=2.8;blood(h.x,h.y-4,12,70);shake=Math.max(shake,3);sfx.thud()}if(r.hy>0){h.thrown=false;h.vx=0;h.stun=Math.max(h.stun,1.2)}else h.vx*=Math.pow(.6,dt)}
  else if(r.hx&&h.stun<=0&&h.alert<=0)h.dir*=-1;h.wt+=Math.abs(h.vx)*dt;
  if(acidAt(h.x,h.y+5)){sparks(h.x,h.y,14,'#9cff5a');kill(h)}}
 for(const t of tur){if(t.dead)continue;if(t.kind==='heli'){updHeli(t,dt,vis,tp);continue}const d=Math.hypot(tp.x-t.x,tp.y-t.y);t.cd-=dt;
  if(vis&&d<170&&los(t.x,t.y,tp.x,tp.y)){heat(18*dt,tp.x,tp.y);t.a=Math.atan2(tp.y-t.y,tp.x-t.x);if(t.cd<=0){shoot(t.x,t.y+2,180,tp,false);t.cd=1.3}}else t.cd=Math.max(t.cd,.6)}
 for(let i=bul.length-1;i>=0;i--){const b=bul[i];let gone=false;
  for(let s=0;s<3&&!gone;s++){b.x+=b.vx*dt/3;b.y+=b.vy*dt/3;if(huntShotHits(b)){gone=true;break}if(propShot(b)){gone=true;break}if(!b.f&&b.tt&&tendrilHit(b.x,b.y)){gone=true;sever(b.x,b.y,false);break}
   if(solidAt(b.x,b.y)){gone=true;sparks(b.x-b.vx*dt/3,b.y-b.vy*dt/3,4);if(b.f)worldHit(b.x,b.y,.35,5);else glassShot(b.x,b.y)}
   else if(b.f){for(const h of hum){if(h.dead||h===P.host)continue;if(Math.abs(b.x-h.x)<3.5&&b.y>h.y-16&&b.y<h.y+6){kill(h);gone=true;break}}
    if(!gone)for(const t of tur)if(!t.dead&&Math.hypot(b.x-t.x,b.y-t.y)<(t.r||7)){gone=true;sparks(b.x,b.y,5);if(--t.hp<=0){t.hp=0;boomDrone(t)}break}
    if(!gone){const bb=bossNear(b.x,b.y,0);if(bb){gone=true;dmgBoss(bb,.4,b.x,b.y)}}}
   else if(P.mode==='blob'&&Math.hypot(b.x-P.x,b.y-P.y)<P.R*.8){gone=true;if(b.tq)tranqHit();else if((UP.armor&&Math.random()<1-Math.pow(.78,UP.armor))||(buf('armor')&&Math.random()<.5)){sparks(b.x,b.y,6,'#eee4d4');tone(1400,.05,'square',.04)}else hurt()}
   else if(P.mode==='host'&&P.blown&&Math.abs(b.x-P.host.x)<3.5&&b.y>P.host.y-16&&b.y<P.host.y+6){gone=true;if(!b.tq)hurt()}}
  b.life-=dt;if(gone||b.life<=0)bul.splice(i,1)}
 for(const d of doors){const cx=d.x*T+T/2,cy=(d.y+d.n/2)*T,x0=d.x*T,y0=d.y*T,x1=x0+T,y1=y0+d.n*T;
  if(P.mode==='host'&&Math.abs(P.host.x-cx)<34&&Math.abs(P.host.y-cy)<d.n*T/2+10){if(doorOK(P.host)){if(d.t<=0)sfx.door();d.t=4}else doorLocked()}
  if(P.mode==='blob'&&!doorHint&&Math.abs(P.x-cx)<50&&Math.abs(P.y-cy)<40){doorHint=true;msg='SEALED DOOR · POSSESS A HUMAN [F] TO OPEN IT';msgT=4}
  const occ=(o,hw,hh)=>o.x+hw>x0&&o.x-hw<x1&&o.y+hh>y0&&o.y-hh<y1;
  if(d.o>.3&&((P.mode==='blob'&&occ(P,P.cr,P.cr))||hum.some(h=>!h.dead&&occ(h,2.5,5.5))))d.t=Math.max(d.t,.3);
  d.t-=dt;const tg=d.t>0?1:0;d.o+=Math.sign(tg-d.o)*Math.min(Math.abs(tg-d.o),dt*2.5)}
 if(roarFx){roarFx.t+=dt;if(roarFx.t>.5)roarFx=null}
 if(exit&&fed()>=need()&&Math.abs(P.x-exit.x)<10&&Math.abs(P.y-exit.y)<12&&bossAlive()&&msgT<.2){msg=BDEF[bosses.find(b=>b.floor&&!b.dead).k].n+' MUST DIE FIRST';msgT=1.5}
 if(L.set&&need()>0&&fed()>=need()&&state==='play'){state='clear';clearT=1.6;sfx.clear();msg='CAR CLEARED';msgT=1.6}
 if(exit&&MP.mode==='hunt'&&MP.role!=='H'&&eaten>=Math.min(8,need())&&Math.abs(P.x-exit.x)<10&&Math.abs(P.y-exit.y)<12&&MP.st==='play'){MP.st='won';MP.fin=MP.t;state='result';sfx.clear();unlock('hunt');return}
 if(exit&&MP.mode!=='hunt'&&fed()>=need()&&!bossAlive()&&Math.abs(P.x-exit.x)<10&&Math.abs(P.y-exit.y)<12){state='clear';clearT=1.6;sfx.clear();msg=floorDone();msgT=2.2}}
function updBlob(dt){if(P.ice>0){iceTick(dt);return}
 let ix=((K.d||K.arrowright)?1:0)-((K.a||K.arrowleft)?1:0),iy=((K.s||K.arrowdown)?1:0)-((K.w||K.arrowup)?1:0);
 if(ptr.touch&&ptr.down){const dx=ptr.x-P.x,dy=ptr.y-P.y,d=Math.hypot(dx,dy);if(d>4){ix=dx/d;iy=dy/d}}
 const dl=Math.hypot(ix,iy);if(dl>1){ix/=dl;iy/=dl}
 let hold=0;for(const a of P.tn)if(a.g>=1&&Math.hypot(a.x-P.x,a.y-P.y)<42)hold++;
 if(boxHit(P.x,P.y,P.cr+9,P.cr+9)||hold>=2||waterAt(P.x,P.y))P.ag=.3;else P.ag=(P.ag||0)-dt;
 const anch=P.ag>0,sp=165*(1+.15*Math.min(UP.speed,12))*(P.frz>0?1.6:1)*(buf('adren')?1.3:1)*(waterAt(P.x,P.y)?1.35:1)*(P.slow>0?.45:1);
 if(P.pounce>0){P.vy+=500*dt}else if(anch){const k=Math.min(1,dt*10);P.vx+=(ix*sp-P.vx)*k;P.vy+=(iy*sp-P.vy)*k}else{P.vy=Math.min(340,P.vy+560*dt);P.vx+=(ix*sp-P.vx)*Math.min(1,dt*3)}
 const mr=moveBox(P,P.cr,P.cr,dt);
 if(acidAt(P.x,P.y+P.cr)&&!buf('toxin')){if(P.hurt<=0){sparks(P.x,P.y+P.cr,10,'#9cff5a');noise(.3,.2,2000)}hurt();P.vy=-230;P.ag=0}
 if(P.pounce>0&&(mr.hx||mr.hy)){worldHit(P.x,P.y,3,P.cr+7);P.pounce=0;shake=Math.max(shake,3);sfx.thud()}
 if(mr.hx&&ix&&iy<=0){P.vy=Math.min(P.vy,-sp*.85);P.ag=.3}
 P.tn=P.tn.filter(a=>Math.hypot(a.x-P.x,a.y-P.y)<66+15*UP.reach&&los(P.x,P.y,a.x,a.y));for(const a of P.tn)a.g=Math.min(1,a.g+dt*6);
 if(P.tn.length<Math.min(16,6+(P.bio/2|0)+2*UP.speed)&&Math.random()<dt*40){let a=Math.random()*6.28;if((ix||iy)&&Math.random()<.65)a=Math.atan2(iy,ix)+(Math.random()-.5)*2.4;else if(Math.hypot(P.vx,P.vy)>30&&Math.random()<.6)a=Math.atan2(P.vy,P.vx)+(Math.random()-.5)*2.4;
  for(let l=4;l<60+15*UP.reach;l+=2){const x=P.x+Math.cos(a)*l,y=P.y+Math.sin(a)*l;if(solidAt(x,y)){const nx=x-Math.cos(a),ny=y-Math.sin(a);P.tn.push({x:nx,y:ny,ph:Math.random()*6,g:0,sp:Math.random()<.35});
   if(Math.random()<.5&&veins.length<80)veins.push({x:nx,y:ny,a:Math.random()*6.28,left:10+Math.random()*18,w:1.2});break}}}
 if(Math.random()<dt*3)parts.push({x:P.x+(Math.random()-.5)*P.R,y:P.y+P.R*.6,vx:0,vy:15,life:1.4,c:BC[1],sz:1,st:1});
 updVortex(dt);updGrab(dt)}
function hostCtrl(h,dt){let mx=((K.d||K.arrowright)?1:0)-((K.a||K.arrowleft)?1:0);if(MP.hdown>0)mx=0;
 if(ptr.touch&&ptr.down){const dx=ptr.x-h.x;mx=Math.abs(dx)>6?Math.sign(dx):0}
 h.vx=mx*55;if(mx)h.dir=mx;h.vy=Math.min(400,h.vy+650*dt);
 const onG=boxHit(h.x,h.y+1,2.5,5.5);if(onG&&(K.w||K.arrowup||K[' ']||(ptr.touch&&ptr.down&&ptr.y<h.y-26)))h.vy=-255;
 hostJet(h,dt);moveBox(h,2.5,5.5,dt);h.wt+=Math.abs(h.vx)*dt;h.flash-=dt;if(acidAt(h.x,h.y+5)){h.vy=-200;sparks(h.x,h.y,8,'#9cff5a');hurt()}P.x=h.x;P.y=h.y-2;P.vx=h.vx;P.vy=h.vy;
 if((h.t==='g'||MP.role==='H')&&!(MP.hdown>0)&&GI.mouse&&P.sc<=0){h.dir=ptr.x>h.x?1:-1;shoot(h.x+h.dir*6,h.y-4,280,{x:ptr.x,y:ptr.y},true);h.flash=.07;P.sc=.3;
  if(!P.blown){for(const o of hum)if(!o.dead&&o!==h&&o.stun<=0&&Math.hypot(o.x-h.x,o.y-h.y)<190&&los(o.x,o.y-5,h.x,h.y-5))P.blown=true;
   if(P.blown){msg='COVER BLOWN';msgT=2;for(const o of hum)if((o.t==='g'||o.t==='a')&&!o.dead)o.alert=3}}}}
