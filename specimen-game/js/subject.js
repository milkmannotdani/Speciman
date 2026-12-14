// ---------- Subject 1: the first one, a rival failed creature (boss of B10 · Bioreactor) ----------
// It crawls on walls and ceilings like you do, lashes with a bony tentacle,
// spits acid, eats the staff to heal and screeches when it is losing.
BDEF.subj={n:'SUBJECT 1',hp:28,hw:9,hh:9};
let SPITS=[];
function updSubj(b,dt,tp,dx,d,sees){if(b.sub==null){b.sub='stalk';b.mem=0;b.cd=1.2;b.cd2=2.5;b.cd3=0;b.lt=0;b.legs=[];b.scr=false}
 b.cd3-=dt;b.mem=sees?3:b.mem-dt;const enr=b.hp<b.max*.5,spd=enr?135:100;
 // pick a goal: you, or the nearest person to eat
 let gx=tp.x,gy=tp.y,prey=null;if(b.mem<=0||P.mode==='hide'){let bd=260;for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;const dd=Math.hypot(wd(h.x,b.x),h.y-b.y);if(dd<bd){bd=dd;prey=h}}if(prey){gx=prey.x;gy=prey.y-4}else{gx=b.x+Math.sin(b.t*.4)*80;gy=b.y}}
 const anch=boxHit(b.x,b.y,b.hw+3,b.hh+3);
 if(b.sub==='wind'){b.vx*=.8;b.vy*=.8;b.lt-=dt;if(b.lt<=0){b.sub='lash';b.lt=.22;sfx.whip();shake=Math.max(shake,2)}}
 else if(b.sub==='lash'){b.lt-=dt;const ax=b.x,ay=b.y,ex=b.lx,ey=b.ly,vx=ex-ax,vy=ey-ay,l2=vx*vx+vy*vy||1;
  const hitPt=(x,y)=>{const k=Math.max(0,Math.min(1,((x-ax)*vx+(y-ay)*vy)/l2));return Math.hypot(ax+vx*k-x,ay+vy*k-y)};
  if(!b.lhit&&state==='play'&&hitPt(tp.x,tp.y)<P.R*.8+3){b.lhit=1;hurt();if(P.mode==='blob'){P.vx=Math.sign(vx)*240;P.vy=-160;P.ag=0}}
  for(const h of hum)if(!h.dead&&h!==P.host&&hitPt(h.x,h.y-5)<5){blood(h.x,h.y-5,30,120);kill(h)}
  if(b.lt<=0){b.sub='stalk';b.lhit=0}}
 else if(b.sub==='scream'){b.vx=b.vy=0;b.lt-=dt;if(b.lt<=0)b.sub='stalk'}
 else{const ddx=wd(gx,b.x),ddy=gy-b.y,dd=Math.hypot(ddx,ddy)||1;
  if(anch){b.vx+=(ddx/dd*spd-b.vx)*Math.min(1,dt*4);b.vy+=(ddy/dd*spd-b.vy)*Math.min(1,dt*4)}else{b.vy=Math.min(380,b.vy+560*dt);b.vx+=(Math.sign(ddx)*spd-b.vx)*Math.min(1,dt*1.5)}
  if(sees&&d<100&&b.cd<=0){b.sub='wind';b.lt=.42;b.cd=enr?1.4:2.1;const a=Math.atan2(tp.y-b.y,dx),r=Math.min(110,d+20);b.lx=b.x+Math.cos(a)*r;b.ly=b.y+Math.sin(a)*r;if(ac)sfx.squelch(1.4)}
  else if(sees&&d>90&&d<280&&b.cd2<=0){b.cd2=enr?2.6:3.6;for(let i=0;i<5+(enr?3:0);i++){const t=Math.max(.4,d/220),vx=dx/t+(Math.random()-.5)*60,vy=(tp.y-b.y)/t-250*t+(Math.random()-.5)*40;SPITS.push({x:b.x,y:b.y-4,vx,vy,life:2})}if(ac)sfx.spit()}
  if(enr&&!b.scr){b.scr=true;screech(b)}}
 const ox=b.x,r=moveBox(b,b.hw,b.hh,dt);if(r.hx&&b.sub==='stalk')b.vy=-spd*.9;b.dir=b.vx>0?1:-1;b.wt+=Math.hypot(b.vx,b.vy)*dt;
 // feeding on staff heals it
 for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;if(Math.abs(wd(h.x,b.x))<b.hw+4&&Math.abs(h.y-4-b.y)<b.hh+8){hush(h);sfx.scream();h.dead=true;blood(h.x,h.y-5,60,150);spillOrgans(h.x,h.y-6,h.dir,2);b.hp=Math.min(b.max,b.hp+3);b.flash=.2;if(Math.abs(wd(b.x,P.x))<W){msg='SUBJECT 1 FEEDS · IT HEALS';msgT=1.5}if(ac)sfx.eat();break}}
 if(state==='play'&&P.mode==='blob'&&b.cd3<=0&&Math.hypot(wd(P.x,b.x),P.y-b.y)<P.R+b.hw){b.cd3=1.1;hurt();P.vx=Math.sign(wd(P.x,b.x)||1)*220;P.vy=-150;P.ag=0}
 if(acidAt(b.x,b.y+b.hh))b.hp-=dt*.5}
function screech(b){b.sub='scream';b.lt=1.1;shake=10;if(ac){sfx.roar();noise(.8,.5,2400,'bandpass')}msg='SUBJECT 1 SCREECHES';msgT=2;
 if(P.mode==='blob'&&Math.hypot(wd(P.x,b.x),P.y-b.y)<160){P.ice=Math.max(P.ice||0,.9);if(P.gr)endGrab()}
 for(const l of lamps)if(!l.br&&Math.hypot(wd(l.x,b.x),l.y-b.y)<150)breakLamp(l,true);for(let i=0;i<2;i++)spawnClone(b.x+(i?8:-8),b.y,3)}
function updSpits(dt){for(let i=SPITS.length-1;i>=0;i--){const s=SPITS[i];s.vy+=500*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;let gone=s.life<=0;const tp=tpos();
  if(!gone&&state==='play'&&Math.hypot(wd(tp.x,s.x),tp.y-s.y)<P.R*.7){hurt();gone=true}
  if(!gone)for(const h of hum)if(!h.dead&&h!==P.host&&Math.abs(wd(h.x,s.x))<4&&s.y>h.y-15&&s.y<h.y+6){melt(h);gone=true;break}
  if(!gone&&solidAt(s.x,s.y)){gone=true;const px=s.x-s.vx*dt,py=s.y-s.vy*dt;sg.fillStyle='rgba(200,255,120,.45)';sg.fillRect(px-2|0,py-1|0,4,2);if(puddles.length<60)puddles.push({x:px,y:py,t:3})}
  if(gone)SPITS.splice(i,1)}}
function drawSubj(b){const x=b.x,y=b.y,t=b.t,fl=b.flash>0,br=b.broken,R=b.hw+1;
 for(const s of SPITS){g.fillStyle='#d8ff7a';g.fillRect(s.x-1,s.y-1,2,2);glowPts.push([s.x,s.y,6,'rgba(200,255,100,.5)'])}
 // spindly limbs reaching to nearby surfaces
 if(!br){const nL=6;for(let i=0;i<nL;i++){const a=i/nL*6.28+Math.sin(t*1.3+i)*.3;let ex=x,ey=y;for(let l=6;l<34;l+=2){ex=x+Math.cos(a)*l;ey=y+Math.sin(a)*l;if(solidAt(ex,ey))break}
   const mx=(x+ex)/2+Math.sin(t*5+i)*3,my=(y+ey)/2+Math.cos(t*4+i)*3;g.strokeStyle='#8a7e78';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,ex,ey);g.stroke();g.strokeStyle='#d9cfc4';g.lineWidth=1;g.stroke();g.fillStyle='#efe6dc';g.fillRect(ex-1,ey-1,2,2)}}
 if(b.sub==='wind'||b.sub==='lash'){const k=b.sub==='wind'?1-b.lt/.42:1,ex=x+(b.lx-x)*(b.sub==='lash'?1:.15),ey=y+(b.ly-y)*(b.sub==='lash'?1:.15)-(b.sub==='wind'?8*k:0);
  g.strokeStyle='#b8aca2';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+ex)/2,(y+ey)/2-10,ex,ey);g.stroke();g.strokeStyle='#efe6dc';g.lineWidth=1;g.stroke();
  g.fillStyle='#fff8ee';for(let i=0;i<3;i++)g.fillRect(ex-2+i*2,ey-2,1,3);if(b.sub==='lash')glowPts.push([ex,ey,10,'rgba(255,240,220,.4)'])}
 // the body: pale, lumpy, bruised
 g.save();g.translate(x,y+(br?4:0));if(br)g.scale(1.25,.6);const pul=1+Math.sin(t*6)*.04;g.scale(pul,1/pul);
 g.fillStyle=fl?'#ffffff':'#cfc4b8';g.beginPath();for(let i=0;i<=20;i++){const a=i/20*6.28,rr=R*(1+.16*Math.sin(a*3+t*2)+.1*Math.sin(a*5-t*3));const px=Math.cos(a)*rr,py=Math.sin(a)*rr;i?g.lineTo(px,py):g.moveTo(px,py)}g.fill();
 g.fillStyle='rgba(110,60,120,.35)';g.beginPath();g.arc(-R*.4,R*.3,R*.35,0,7);g.fill();g.beginPath();g.arc(R*.5,-R*.2,R*.25,0,7);g.fill();
 g.strokeStyle='rgba(90,40,50,.6)';g.lineWidth=.7;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*2.5,-R*.1);g.quadraticCurveTo(i*2.5+1,R*.4,i*2.2,R*.8);g.stroke()}
 const ld=b.dir||1;g.fillStyle='#f6f2e8';g.beginPath();g.arc(ld*R*.35,-R*.25,R*.32,0,7);g.fill();g.fillStyle=br?'#555':'#b8d0d8';g.beginPath();g.arc(ld*R*.4,-R*.25,R*.16,0,7);g.fill();
 g.fillStyle='#f6f2e8';g.beginPath();g.arc(-ld*R*.2,-R*.45,R*.16,0,7);g.fill();g.fillStyle='#222';g.fillRect(-ld*R*.2-.5,-R*.47,1,1);
 const mo=b.sub==='scream'?4:b.sub==='wind'?2.5:1.2+Math.sin(t*3)*.6;g.fillStyle='#2a0a10';g.beginPath();g.ellipse(ld*R*.1,R*.35,R*.45,mo,0,0,7);g.fill();g.fillStyle='#fff8ee';for(let i=-3;i<=3;i++){g.fillRect(ld*R*.1+i*1.4-.4,R*.35-mo,.8,1.4);g.fillRect(ld*R*.1+i*1.4-.4,R*.35+mo-1.4,.8,1.4)}
 g.fillStyle='#e8e0a0';g.fillRect(-R*.9,R*.1,3,2);g.fillStyle='#222';g.fillRect(-R*.9+1,R*.1+.5,1,1);g.restore();
 if(!br&&b.sub==='scream')for(let i=0;i<3;i++){g.strokeStyle='rgba(255,240,230,'+(.5-i*.15)+')';g.lineWidth=1;g.beginPath();g.arc(x,y,R+6+i*8+(t*60%8),0,7);g.stroke()}
 if(br&&Math.random()<.1)blood(x,y,2,30)}
{const _eb=eatBoss;eatBoss=function(b){if(b.k==='subj')unlock('subj');FS.boss=BDEF[b.k].n;return _eb(b)}}
{const _db=dmgBoss;dmgBoss=function(b,a,x,y){const was=b&&!b.dead&&!b.broken;_db(b,a,x,y);if(was&&b.broken){FS.boss=BDEF[b.k].n;slomo(b.x,b.y,BDEF[b.k].n+' FALLS')}}}
