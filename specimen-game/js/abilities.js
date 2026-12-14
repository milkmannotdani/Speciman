// ---------- extra abilities ----------
let quills=[],larvae=[];
const ABB={whip:['bWhip','Q','WHIP'],acid:['bAcid','X','ACID'],vortex:['bVortex','V','SUCK'],quills:['bQuill','G','QUILL'],pounce:['bPounce','Z','LEAP'],brood:['bBrood','B','BROOD']};
function angDiff(a,b){let d=a-b;return Math.atan2(Math.sin(d),Math.cos(d))}
function updVortex(dt){if(P.vtog&&(P.vm<=.02||P.mode!=='blob'))P.vtog=false;const on=UP.vortex&&P.mode==='blob'&&P.vtog&&P.vm>.02;
 if(!on){P.vo=Math.max(0,(P.vo||0)-dt*4);P.vm=Math.min(1,P.vm+dt*.25);return}
 P.vm=Math.max(0,P.vm-dt*.4*Math.pow(.8,lv('vortex')-1));P.vo=Math.min(1,(P.vo||0)+dt*4);const a=aimAngle(),rng=150+P.R+30*(lv('vortex')-1);P.va=a;
 P.vs=(P.vs||0)-dt;if(P.vs<=0){P.vs=.3;noise(.4,.1,300,'lowpass');tone(70,.35,'sine',.05,55)}
 const pull=(o,cy,str)=>{const dx=P.x-o.x,dy=P.y-cy,d=Math.hypot(dx,dy);if(d>rng||Math.abs(angDiff(Math.atan2(-dy,-dx),a))>.65||!los(P.x,P.y,o.x,cy))return-1;
  const f=(1-d/rng)*900+260;o.vx=(o.vx||0)+dx/d*f*dt*str;o.vy=(o.vy||0)+dy/d*f*dt*str;const v=Math.hypot(o.vx,o.vy);if(v>280){o.vx*=280/v;o.vy*=280/v}return d};
 for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;const d=pull(h,h.y-5,1);if(d<0)continue;h.vy-=700*dt;h.thrown=true;h.skt=.25;h.stun=Math.max(h.stun,.6);h.flee=3;if(d<P.R+5)eat(h)}
 for(const b of[...gibs]){if(b.held)continue;const d=pull(b,b.y,1.2);if(d<0)continue;b.rest=false;b.vy-=700*dt;if(d<P.R+5&&b.age>.2)eatGib(b)}
 for(const t of tur){if(t.dead)continue;const d=pull(t,t.y,t.kind==='heli'?.15:.8);if(d<0)continue;t.x+=t.vx*dt*(t.kind==='heli'?0:1);t.y+=t.vy*dt*(t.kind==='heli'?0:1);if(d<P.R+8){if(t.kind==='heli'){t.hp=0}boomDrone(t);P.pulse=1}}
 for(let i=bul.length-1;i>=0;i--){const b=bul[i];if(b.f)continue;const dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy);if(d<rng&&Math.abs(angDiff(Math.atan2(-dy,-dx),a))<.65){b.vx+=dx/d*1400*dt;b.vy+=dy/d*1400*dt;if(d<P.R+4){bul.splice(i,1);sparks(P.x,P.y,3)}}}}
function quillBurst(){if(state!=='play'||P.mode!=='blob'||!UP.quills||P.qc>0)return;P.qc=3*cdm('quills');sfx.whip();noise(.25,.3,2500);shake=Math.max(shake,3);
 const nq=18+8*(lv('quills')-1);for(let i=0;i<nq;i++){const a=i/nq*6.283+Math.random()*.1;quills.push({x:P.x+Math.cos(a)*P.R*.6,y:P.y+Math.sin(a)*P.R*.6,vx:Math.cos(a)*380,vy:Math.sin(a)*380,life:.7})}}
function pounce(){if(state!=='play'||P.mode!=='blob'||!UP.pounce||P.zc>0)return;P.zc=2.5*cdm('pounce');const a=aimAngle(),ps=430+60*(lv('pounce')-1);P.vx=Math.cos(a)*ps;P.vy=Math.sin(a)*ps-60;P.pounce=.5;P.ag=0;sfx.whip();tone(120,.25,'sawtooth',.12,60)}
function brood(){if(state!=='play'||P.mode!=='blob'||!UP.brood||P.bc>0)return;P.bc=8*cdm('brood');noise(.4,.25,500,'lowpass');blood(P.x,P.y,10,60);
 for(let i=0;i<3+2*(lv('brood')-1);i++)larvae.push({x:P.x+(i-1)*4,y:P.y,vx:(i-1)*80,vy:-140,life:14,kills:0,wt:0})}
function updExtra(dt){P.qc-=dt;P.zc-=dt;P.bc-=dt;
 for(let i=quills.length-1;i>=0;i--){const q=quills[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=60*dt;q.life-=dt;let gone=q.life<=0;
  if(!gone&&solidAt(q.x,q.y)){gone=true;const d=Math.hypot(q.vx,q.vy);sg.strokeStyle='#d9ccb8';sg.lineWidth=1;sg.beginPath();sg.moveTo(q.x-q.vx/d*2,q.y-q.vy/d*2);sg.lineTo(q.x-q.vx/d*7,q.y-q.vy/d*7);sg.stroke()}
  if(!gone)for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;if(Math.abs(q.x-h.x)<4&&q.y>h.y-16&&q.y<h.y+6){kill(h);gone=true;break}}
  if(!gone)for(const t of tur)if(!t.dead&&Math.hypot(q.x-t.x,q.y-t.y)<(t.r||7)){gone=true;sparks(q.x,q.y,4);if(--t.hp<=0){t.hp=0;boomDrone(t)}break}
  if(!gone){const bb=bossNear(q.x,q.y,1);if(bb){dmgBoss(bb,.5,q.x,q.y);gone=true}}if(!gone)for(const c of clones)if(Math.hypot(q.x-c.x,q.y-c.y)<(c.R||6)){c.bio--;if(c.bio<=0)c.dead=true;gone=true;blood(q.x,q.y,6,50);break}
  if(gone)quills.splice(i,1)}
 for(let i=larvae.length-1;i>=0;i--){const l=larvae[i];l.life-=dt;if(l.life<=0||l.kills>=3||acidAt(l.x,l.y)){blood(l.x,l.y,6,40);larvae.splice(i,1);continue}
  let tg=null,bd=220;for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;const d=Math.hypot(h.x-l.x,h.y-l.y);if(d<bd){bd=d;tg=h}}
  l.vy=Math.min(400,l.vy+600*dt);const onG=boxHit(l.x,l.y+1,2,2);
  if(tg){const dx=tg.x-l.x;l.vx+=(Math.sign(dx)*95-l.vx)*Math.min(1,dt*6);if(onG&&(Math.abs(dx)<30&&tg.y<l.y-4||Math.random()<dt*.8))l.vy=-210}else if(onG)l.vx*=.9;
  const r=moveBox(l,2,2,dt);if(r.hx&&onG)l.vy=-230;l.wt+=Math.abs(l.vx)*dt;
  for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;if(Math.abs(h.x-l.x)<5&&l.y>h.y-16&&l.y<h.y+6){kill(h);l.kills++;l.vy=-150;break}}}
 if(P.pounce>0){P.pounce-=dt;if(Math.random()<dt*40)parts.push({x:P.x,y:P.y,vx:0,vy:0,life:.25,c:'#ff9a6a',sz:2,st:0});
  for(const h of hum)if(!h.dead&&h!==P.host&&!h.grabbed&&Math.hypot(h.x-P.x,h.y-5-P.y)<P.R+9)eat(h);
  for(const t of tur)if(!t.dead&&Math.hypot(t.x-P.x,t.y-P.y)<P.R+(t.r||7))boomDrone(t)
  {const bb=bossNear(P.x,P.y,P.R);if(bb){dmgBoss(bb,3,P.x,P.y);P.pounce=0;P.vx*=-.5}}
  if(L.city){const c=carAt(P.x,P.y,P.R);if(c)flipCar(c)}}}
function drawExtras(){for(const q of quills){const d=Math.hypot(q.vx,q.vy);g.strokeStyle='#efe3cf';g.lineWidth=1.2;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-q.vx/d*7,q.y-q.vy/d*7);g.stroke()}
 for(const l of larvae){const f=l.vx<0?-1:1,w=Math.sin(l.wt*.8);g.fillStyle='#3a0610';g.beginPath();g.ellipse(l.x,l.y,4.2,2.6,0,0,7);g.fill();g.fillStyle='#d8b850';g.beginPath();g.ellipse(l.x,l.y-.3,3.4,1.9,w*.1,0,7);g.fill();
  g.fillStyle='#a3162d';for(let k=-2;k<=2;k+=2)g.fillRect(l.x+k,l.y-1.5,1,3);g.fillStyle='#e9cdb9';g.fillRect(l.x+f*3.4,l.y-.5,1.2,1);glowPts.push([l.x+f*2,l.y-1,5,'rgba(255,200,80,.4)'])}
 if(P.vo>0&&P.mode==='blob'){const a=P.va,rng=150+P.R+30*(lv('vortex')-1);g.strokeStyle='rgba(190,235,255,'+(.4*P.vo)+')';g.lineWidth=1;
  for(let i=0;i<22;i++){const u=(time*2.2+hash(i,3))%1,aa=a+(hash(i,4)-.5)*1.2*(1-u*.6),d1=rng*(1-u)+P.R,d2=Math.max(P.R,d1-14);g.beginPath();g.moveTo(P.x+Math.cos(aa)*d1,P.y+Math.sin(aa)*d1);g.lineTo(P.x+Math.cos(aa)*d2,P.y+Math.sin(aa)*d2);g.stroke()}
  glowPts.push([P.x+Math.cos(a)*P.R*.6,P.y+Math.sin(a)*P.R*.6,P.R*1.5,'rgba(140,210,255,'+(.25*P.vo)+')'])}}
// mutations that show on the body (behind = drawn before the flesh, front = after)
function mutBehind(x,y,R,fa){const bk=fa+Math.PI;
 if(UP.quills){const k=P.qc>0?Math.max(.25,1-P.qc/(3*cdm('quills'))):1;g.fillStyle='#efe3cf';const nqv=Math.min(15,7+2*UP.quills);for(let i=0;i<nqv;i++){const a=bk+(i-(nqv-1)/2)*(2.3/nqv),L=R*(1+.35*((i*7)%3)/2)*k+R*.4,bx=x+Math.cos(a)*R*.5,by=y+Math.sin(a)*R*.5,px=-Math.sin(a)*1.3,py=Math.cos(a)*1.3;
  g.beginPath();g.moveTo(bx+px,by+py);g.lineTo(x+Math.cos(a)*(R*.5+L),y+Math.sin(a)*(R*.5+L));g.lineTo(bx-px,by-py);g.fill()}}
 if(UP.whip&&!P.whip){const a=bk+.5+Math.sin(time*1.7)*.5,L=R*2.3;tentacle(x,y,x+Math.cos(a)*L,y+Math.sin(a)*L+R*.6,3,Math.max(2,R*.28),3.5,true,true)}
 if(UP.pounce){const lift=P.pounce>0;for(const sd of[-1,1]){const base=Math.PI/2+sd*.55,hx=x+Math.cos(base)*R*.5,hy=y+Math.sin(base)*R*.5,step=Math.sin(time*10+sd*1.6)*(Math.hypot(P.vx,P.vy)>20?1:0);
  const kx=hx+sd*R*.55+(lift?Math.cos(P.fa)*R*.6:step*2),ky=hy+R*.25-(lift?R*.3:0),fx=kx+(lift?Math.cos(P.fa)*R*.6:sd*R*.15+step*2),fy=ky+R*(lift?.2:.55);
  limb([[hx,hy],[kx,ky],[fx,fy]],Math.max(2,R*.22),'#3a0a14');limb([[hx,hy],[kx,ky],[fx,fy]],Math.max(1.2,R*.14),'#8a1a2a');
  g.fillStyle='#efe3cf';for(let c=-1;c<=1;c++){g.beginPath();g.moveTo(fx-1,fy);g.lineTo(fx+c*2.5+sd,fy+3.2);g.lineTo(fx+1,fy);g.fill()}}}}
function mutFront(x,y,R,fa){const bk=fa+Math.PI;
 if(UP.armor){const na=Math.min(8,2+UP.armor);for(let i=0;i<na;i++){const a=-Math.PI/2+(i-(na-1)/2)*Math.min(.55,3.6/na)+Math.sin(time*.5)*.05,px=x+Math.cos(a)*R*.55,py=y+Math.sin(a)*R*.55;g.save();g.translate(px,py);g.rotate(a+Math.PI/2);
  g.fillStyle='#2a2220';g.beginPath();g.ellipse(0,0,R*.36+1,R*.2+1,0,0,7);g.fill();const q=g.createLinearGradient(0,-R*.2,0,R*.2);q.addColorStop(0,'#eee4d4');q.addColorStop(1,'#8f8576');g.fillStyle=q;g.beginPath();g.ellipse(0,0,R*.36,R*.2,0,0,7);g.fill();g.fillStyle='#5a5048';g.fillRect(-R*.2,0,R*.4,.6);g.restore()}}
 if(UP.acid){for(let i=0;i<Math.min(10,4+UP.acid);i++){const a=i*1.9+1,d=R*(.35+.3*((i*3)%2)),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d,r=R*.11+.8+Math.sin(time*3+i)*.3,q=g.createRadialGradient(px-r*.3,py-r*.3,0,px,py,r);q.addColorStop(0,'#eaffb0');q.addColorStop(.6,'#8fe04a');q.addColorStop(1,'#2f6a14');
  g.fillStyle=q;g.beginPath();g.arc(px,py,r,0,7);g.fill();glowPts.push([px,py,r*3,'rgba(140,255,80,.25)'])}if(Math.random()<.05)parts.push({x:x+(Math.random()-.5)*R,y:y+R*.5,vx:0,vy:20,life:1,c:'#8fe04a',sz:1,st:0})}
 if(UP.vortex){const op=.4+.6*Math.max(P.vo||0,(Math.sin(time*2.5)+1)*.3);for(let i=0;i<3;i++){const a=bk+(i-1)*.5,r1=R*.45,r2=R*.75;g.strokeStyle='#2a0308';g.lineWidth=1.6;g.beginPath();g.moveTo(x+Math.cos(a-.12)*r1,y+Math.sin(a-.12)*r1);g.quadraticCurveTo(x+Math.cos(a+.1)*(r1+r2)/2,y+Math.sin(a+.1)*(r1+r2)/2,x+Math.cos(a-.05)*r2,y+Math.sin(a-.05)*r2);g.stroke();
  g.strokeStyle='rgba(150,220,255,'+(.5*op)+')';g.lineWidth=.6;g.stroke()}}
 if(UP.brood){const a=bk+.9;const nb=Math.min(8,3+UP.brood);for(let i=0;i<nb;i++){const px=x+Math.cos(a+(i-(nb-1)/2)*.35)*R*(.7+.1*(i%2)),py=y+Math.sin(a+(i-1.5)*.35)*R*(.7+.1*(i%2)),r=R*.17+1;g.fillStyle='rgba(60,10,10,.8)';g.beginPath();g.arc(px,py,r+.8,0,7);g.fill();
  g.fillStyle=P.bc>0?'rgba(150,120,60,.6)':'rgba(232,208,112,.75)';g.beginPath();g.arc(px,py,r,0,7);g.fill();if(P.bc<=0){g.fillStyle='#5a2a10';g.fillRect(px-1+Math.sin(time*6+i),py-.5,2,1)}}}
 if(UP.regen){g.strokeStyle='rgba(255,120,210,'+(.35+.25*Math.sin(time*3))+')';g.lineWidth=.8;for(let i=0;i<4;i++){const a=i*1.6+.3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a+.5)*R*.5,y+Math.sin(a+.5)*R*.5,x+Math.cos(a)*R*.85,y+Math.sin(a)*R*.85);g.stroke()}}
 if(UP.roar){const a=fa+.9,px=x+Math.cos(a)*R*.62,py=y+Math.sin(a)*R*.62,r=R*(.2+.04*Math.min(UP.roar,6))*(1+.12*Math.sin(time*5)+(roarFx?.4:0));const q=g.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'#ffe07a');q.addColorStop(1,'#a3302d');g.fillStyle=q;g.beginPath();g.arc(px,py,r,0,7);g.fill();g.strokeStyle='#4a0712';g.lineWidth=.6;g.stroke()}}
