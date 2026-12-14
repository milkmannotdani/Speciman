// ---------- co-op and Hunter ----------
// CO-OP: both players crawl up the same floors. Meals count for both of you on a
// floor (the hatch opens on your combined total), and throwing a person into your
// partner passes it to them as a meal. You see each other and an arrow points the way.
// HUNTER: the room's creator is the creature, the other player is a soldier with a
// jetpack and a motion tracker. The creature must eat 8 and reach the hatch within
// 4 minutes; the hunter wins by killing it or running out the clock.
// Each player simulates their own copy of the floor; shots, bites and passes travel
// as counters in the presence data both browsers already exchange.
const HUNT_T=240;
function fed(){if(MP.mode!=='coop')return eaten;let n=eaten;for(const r of matchRivals()){const s=r.p&&r.p.presence;if(s&&s.lvl===lvi&&s.st!=='dead')n+=s.ate||0}return n}
function coopPass(h){if(MP.mode!=='coop'||!h.thrown)return false;for(const r of matchRivals()){const s=r.p&&r.p.presence,gh=MP.gh[r.id];if(!s||!gh||s.lvl!==lvi)continue;
  if(Math.hypot(h.x-gh.dx,h.y-5-gh.dy)<(s.R||10)+6){h.dead=true;hush(h);MP.gift=(MP.gift||0)+1;blood(h.x,h.y-5,16,80);sfx.eat();MP.banner='PASSED TO '+rname(r);MP.bannerT=2;return true}}return false}
function coopRecv(r,s){if(MP.mode!=='coop')return;const k='g'+r.id,seen=MP.seen[k]??(s.gift||0);if((s.gift||0)>seen){const n=s.gift-seen;P.bio+=n;eaten+=n;total+=n;P.pulse=1;sfx.eat();MP.banner=rname(r)+' PASSED YOU '+(n>1?n+' MEALS':'A MEAL');MP.bannerT=2.5}MP.seen[k]=s.gift||0}
// ---------- hunter mode ----------
function beginHunt(){load(0,10,HUNTL);MP.hits=0;MP.bites=0;MP.ping=0;MP.pingT=3;MP.hdown=0;MP.fuel=1;
 if(MP.role==='H'){const tx=Math.floor(exit.x/T)-3,h=mkHum((tx+.5)*T,exit.y+6-5.6,'a');h.hunterMe=true;hum.push(h);P.host=h;P.mode='host';P.blown=false;P.bio=6;P.max=6;P.hx0=h.x;P.hy0=h.y;msg=kt('HUNT IT · CLICK TO SHOOT · {up}: JETPACK');msgT=3}
 else{P.bio=12;msg='EAT 8 AND REACH THE HATCH · 4 MINUTES';msgT=3;if(MP.hbot){MP.hbot={t:0,down:0};spawnBotHunter()}}}
function spawnBotHunter(){const tx=Math.floor(exit.x/T)-3,h=mkHum((tx+.5)*T,exit.y+6-5.6,'a');h.hunter=true;h.alert=9;hum.push(h);return h}
function hunterAI(h,dt,tp,d,dx){h.cd-=dt;h.fuel=Math.min(1,(h.fuel??1)+(boxHit(h.x,h.y+1,2.5,5.5)?dt*.6:0));h.dir=dx>0?1:-1;const sees=d<320&&los(h.x,h.y-5,tp.x,tp.y)&&P.mode==='blob';
 h.vx=Math.abs(dx)>70?h.dir*62:Math.abs(dx)<36?-h.dir*40:0;if((tp.y<h.y-18||(!sees&&Math.random()<dt))&&h.fuel>0){h.vy=Math.max(h.vy-1100*dt,-170);h.fuel-=dt*.8;if(Math.random()<dt*30)parts.push({x:h.x-h.dir*3,y:h.y,vx:0,vy:60,life:.3,c:'#ffb340',sz:1,st:0})}
 const onG=boxHit(h.x,h.y+1,2.5,5.5);if(onG&&solidAt(h.x+h.dir*5,h.y)&&h.fuel>0)h.vy=-240;
 if(sees&&h.cd<=0){h.burst=(h.burst||0)+1;h.cd=h.burst%4?.12:1.2;h.flash=.07;shoot(h.x+h.dir*6,h.y-4,300,tp,false)}}
function hostJet(h,dt){if(MP.role!=='H')return;const onG=boxHit(h.x,h.y+1,2.5,5.5);if(onG)MP.fuel=Math.min(1,MP.fuel+dt*.7);
 if((K.w||K.arrowup||K[' '])&&!onG&&MP.fuel>0){h.vy=Math.max(h.vy-1100*dt,-175);MP.fuel-=dt*.55;if(Math.random()<dt*40)parts.push({x:h.x-h.dir*3,y:h.y,vx:(Math.random()-.5)*20,vy:80,life:.3,c:'#ffb340',sz:1,st:0})}}
function hunterHurt(){P.bio--;P.hurt=.6;shake=4;blood(P.x,P.y,16,90);sfx.hurt();if(P.bio<=0){MP.hdown=4;P.host.x=P.hx0;P.host.y=P.hy0;P.host.vx=P.host.vy=0;msg='YOU WERE TORN APART · BACK IN 4';msgT=3}}
function updHunt(dt){if(MP.mode!=='hunt'||state!=='play')return;const rs=matchRivals();
 if(MP.role==='H'){if(MP.hdown>0){MP.hdown-=dt;if(MP.hdown<=0){P.bio=6;msg='BACK ON THE HUNT';msgT=1.5}}MP.pingT-=dt;if(MP.pingT<=0){MP.pingT=6;MP.ping=1.2;if(ac)osc(now(),.12,.1,'sine',1400,1400,.3,.005)}MP.ping-=dt;
  for(const r of rs){const s=r.p&&r.p.presence;if(!s)continue;const k='b'+r.id,seen=MP.seen[k]??(s.bites||0);if((s.bites||0)>seen&&MP.hdown<=0)for(let i=seen;i<s.bites;i++)hunterHurt();MP.seen[k]=s.bites||0;
   if(s.st==='won'&&MP.st==='play'){MP.st='lost';MP.fin=MP.t;state='result'}if(s.st==='dead'&&MP.st==='play'){MP.st='won';MP.fin=MP.t;state='result';unlock('hunt')}}
  if(MP.t>=HUNT_T&&MP.st==='play'){MP.st='won';MP.fin=MP.t;state='result';unlock('hunt')}}
 else{for(const r of rs){const s=r.p&&r.p.presence,gh=MP.gh[r.id];if(!s)continue;const k='h'+r.id,seen=MP.seen[k]??(s.hits||0);if((s.hits||0)>seen)for(let i=seen;i<s.hits;i++){P.hurt=0;hurt()}MP.seen[k]=s.hits||0;
   MP.bt=(MP.bt||0)-dt;if(gh&&s.st!=='down'&&P.mode==='blob'&&Math.hypot(P.x-gh.dx,P.y-gh.dy)<P.R+5&&MP.bt<=0){MP.bt=.7;MP.bites=(MP.bites||0)+1;blood(gh.dx,gh.dy,20,100);sfx.eat()}}
  if(MP.hbot){for(const h of hum)if(h.hunter&&h.dead&&!h.gone){h.gone=1;MP.hbot.down=6;msg='HUNTER DOWN · HE\'LL BE BACK';msgT=2}if(MP.hbot.down>0){MP.hbot.down-=dt;if(MP.hbot.down<=0)spawnBotHunter()}}
  if(MP.t>=HUNT_T&&MP.st==='play'){MP.st='lost';MP.fin=MP.t;state='result'}}}
function huntShotHits(b){if(MP.mode!=='hunt'||MP.role!=='H'||!b.f)return false;for(const r of matchRivals()){const s=r.p&&r.p.presence,gh=MP.gh[r.id];if(!s||!gh||s.st==='dead')continue;if(Math.hypot(b.x-gh.dx,b.y-gh.dy)<Math.max(6,(s.R||10)*.8)){MP.hits=(MP.hits||0)+1;blood(b.x,b.y,10,80);return true}}return false}
function huntSees(gh){const tp=tpos();return MP.ping>0||(Math.hypot(gh.dx-tp.x,gh.dy-tp.y)<170&&los(tp.x,tp.y,gh.dx,gh.dy))}
function drawHunterGhost(x,y,s,pal,name){if(s.st==='down')return;const h={t:'a',dir:(s.fa||0)>-1.57&&(s.fa||0)<1.57?1:-1,vx:0,wt:time*40,flee:0,sk:'#c98c60',skd:'#96623e'};g.save();g.translate(x,y+7.6);g.scale(h.dir,1);drawPerson(h,'all',{});g.restore();
 g.fillStyle='rgba(255,250,220,.08)';g.beginPath();g.moveTo(x+h.dir*6,y-3);g.lineTo(x+h.dir*110,y-40);g.lineTo(x+h.dir*110,y+34);g.fill();txt(name,x,y-28,pal[0],10)}
function drawHuntHud(){if(MP.mode!=='hunt')return;const left=Math.max(0,HUNT_T-MP.t);txt(fmt(left),W/2,16,left<30?'#ff6b7a':'#e9eef2',14);
 if(MP.role==='H'){txt('HP '+Math.max(0,P.bio)+' / 6',8,40,'#9ff0c0',11,'left');g.fillStyle='#14181c';g.fillRect(8,54,60,5);g.fillStyle='#ffb340';g.fillRect(8,54,60*MP.fuel,5);txt('JET',72,52,'#ffb340',8,'left');
  if(MP.ping>0){for(const r of matchRivals()){const gh=MP.gh[r.id];if(!gh)continue;const dx=wd(gh.dx,camX+W/2),sx=W/2+dx;if(sx<0||sx>W){const ex=sx<0?12:W-12;g.fillStyle='#ff3b4e';g.beginPath();g.arc(ex,Math.max(30,Math.min(H-30,gh.dy)),4,0,7);g.fill()}}txt('TRACKER PING',W/2,30,'#ff6b7a',9)}
  if(MP.hdown>0)txt('RESPAWNING '+Math.ceil(MP.hdown),W/2,120,'#ff6b7a',18)}
 else txt('EAT '+Math.min(eaten,8)+' / 8 · THEN THE HATCH',W/2,30,'#ffb24a',10)}
function coopHud(){if(MP.mode!=='coop')return;let y=30;for(const r of matchRivals()){const s=r.p&&r.p.presence,pal=rpal(r);if(!s){txt(rname(r)+' DISCONNECTED',W-8,y,'#87939d',10,'right');y+=12;continue}
  const same=s.lvl===lvi;txt(rname(r)+' · '+(LV[s.lvl]?LV[s.lvl].name.split(' ')[0]:'?')+(same?' · ATE '+(s.ate||0):'')+(s.st==='dead'?' · DOWN':''),W-8,y,pal[0],10,'right');y+=12;
  const gh=MP.gh[r.id];if(!same||!gh)continue;const dx=wd(gh.dx,camX+W/2),sxp=W/2+dx;if(sxp<-4||sxp>W+4){const ex=sxp<0?14:W-14,ey=Math.max(34,Math.min(H-24,gh.dy)),sd=sxp<0?-1:1;g.save();g.translate(ex,ey);g.rotate(sd<0?Math.PI:0);g.fillStyle=pal[0];g.beginPath();g.moveTo(9,0);g.lineTo(-3,-7);g.lineTo(-1,0);g.lineTo(-3,7);g.fill();g.restore();txt(rname(r),ex-sd*14,ey+8,pal[0],9,sd<0?'left':'right')}}
 txt('throw people into your partner to share',W/2,H-30,'#4a6a7a',8)}
// the bot partner in co-op: it follows you floor to floor and eats along the way
function coopBot(dt){const b=MP.bot;if(!b)return;b.t+=dt;if(b.lvl!==lvi){b.lvl=lvi;b.ate=0;b.frac=0;b.path=null}if(!exit)return;if(!b.path){b.path=botPath();b.frac=0}
 const pl=plen(b.path);b.frac=Math.min(1,b.frac+dt*34/Math.max(1,pl));const p=along(b.path,b.frac*pl);b.x=p.x+Math.sin(b.t*1.7)*4;b.y=p.y+Math.cos(b.t*2.3)*3;
 b.et-=dt;if(b.et<=0){b.et=.45;for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;if(Math.hypot(h.x-b.x,h.y-5-b.y)<26){hush(h);blood(h.x,h.y-4,40,120);h.dead=true;b.ate++;if(ac)sfx.eat();break}}}
 b.fa=Math.atan2(Math.sin(b.t),Math.cos(b.t));b.pres={g:'spec',mode:'coop',st:'play',lvl:lvi,x:Math.round(b.x),y:Math.round(b.y),R:12,fa:b.fa,m:'blob',ate:b.ate,gift:0,t:Math.round(b.t)}}
