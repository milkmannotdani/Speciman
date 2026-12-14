// ---------- the E ability selector, plus spores, camo, harpoon, frenzy and parasite ----------
// E: use the selected ability. Hold Q: the ability wheel (point and let go); tap Q or scroll
// the mouse wheel to step to the next one. The touch Ability button: tap to use, hold for the wheel. Roar is always owned; the rest come from chambers and the grid.
let clouds=[],spears=[],pods=[];
const AB={sel:'roar',down:false,t:0,wheel:false,next:0,show:0};
const AB_ORDER=['roar','vortex','whip','acid','quills','pounce','brood','harpoon','spores','camo','frenzy','parasite'];
const AB_NAME={roar:'ROAR',vortex:'VORTEX',whip:'WHIP',acid:'ACID',quills:'QUILLS',pounce:'POUNCE',brood:'BROOD',harpoon:'HARPOON',spores:'SPORES',camo:'CAMO',frenzy:'FRENZY',parasite:'PARASITE'};
const AB_COL=k=>k==='roar'?'#ffb24a':DEF[k].c;
const abOwned=()=>AB_ORDER.filter(k=>k==='roar'||UP[k]>0);
function abCD(k){switch(k){case'roar':return[P.rc,roarCD()];case'whip':return[P.wc,1.1*cdm('whip')];case'acid':return[P.xc,2.5*cdm('acid')];case'vortex':return[P.vtog?0:(1-P.vm)*.999,1];
 case'quills':return[P.qc,3*cdm('quills')];case'pounce':return[P.zc,2.5*cdm('pounce')];case'brood':return[P.bc,8*cdm('brood')];case'harpoon':return[P.tc,2.2*cdm('harpoon')];
 case'spores':return[P.hc,7*cdm('spores')];case'camo':return[P.kc,12*cdm('camo')];case'frenzy':return[P.nc,16*cdm('frenzy')];case'parasite':return[P.lc,9*cdm('parasite')]}return[0,1]}
function useAbility(){if(state!=='play'||MP.role==='H')return;if(inflateKey())return;switch(AB.sel){case'roar':roar();break;case'whip':whip();break;case'acid':spit();break;case'vortex':if(UP.vortex&&P.mode==='blob')P.vtog=!P.vtog;break;
 case'quills':quillBurst();break;case'pounce':pounce();break;case'brood':brood();break;case'harpoon':harpoon();break;case'spores':spores();break;case'camo':camo();break;case'frenzy':frenzy();break;case'parasite':parasite();break}}
function abDown(){if(state!=='play'||AB.down)return;AB.down=true;AB.t=0;AB.wheel=false;AB.src='btn'}
function wheelDown(){if(state!=='play'||AB.down)return;AB.down=true;AB.t=0;AB.wheel=true;AB.src='q';AB.start=AB.sel;AB.next=.45;if(ac)tone(220,.12,'sine',.06,330)}
function wheelUp(){if(!AB.down||AB.src!=='q')return;AB.down=false;AB.wheel=false;AB.show=1.2;if(AB.t<.2&&AB.sel===AB.start)abCycle(1)}
function abUp(){if(!AB.down||AB.src!=='btn')return;AB.down=false;if(!AB.wheel)useAbility();else AB.show=1.2;AB.wheel=false}
function abCycle(dir){const o=abOwned();let i=o.indexOf(AB.sel);if(i<0)i=0;AB.sel=o[(i+(dir||1)+o.length)%o.length];AB.show=1.6;if(ac)tone(520,.05,'sine',.05,700)}
// hold Q: the ability wheel opens (and the world slows down); point the mouse at a slice and let go
function updAB(dt){if(!P)return;if(!abOwned().includes(AB.sel))AB.sel='roar';AB.show=Math.max(0,AB.show-dt);
 if(!AB.down)return;if(state!=='play'){AB.down=false;AB.wheel=false;return}AB.t+=dt;
 if(AB.t>.18&&!AB.wheel){AB.wheel=true;AB.next=AB.t+.45;if(ac)tone(220,.12,'sine',.06,330)}
 if(!AB.wheel)return;const o=abOwned(),n=o.length;if(n<2)return;
 if(ptr.seen&&!ptr.touch){const dx=ptr.sx-W/2,dy=ptr.sy-H/2;if(Math.hypot(dx,dy)>16){const st=Math.PI*2/n,a=((Math.atan2(dy,dx)+Math.PI/2)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),q=o[Math.round(a/st)%n];if(q!==AB.sel){AB.sel=q;if(ac)tone(640,.04,'sine',.04,760)}}}
 else if(AB.t>=AB.next){abCycle(1);AB.next+=.45}}
function spores(){if(state!=='play'||P.mode!=='blob'||!UP.spores||P.hc>0)return;const l=lv('spores');P.hc=7*cdm('spores');
 const cl={x:P.x,y:P.y,r:54+14*(l-1),t:4.5+(l-1),T:4.5+(l-1),p:[]};for(let i=0;i<26;i++)cl.p.push([Math.random()*6.28,Math.sqrt(Math.random()),Math.random()*6.28,.6+Math.random()*.7]);clouds.push(cl);
 noise(.8,.22,700,'bandpass');sfx.spit()}
function camo(){if(state!=='play'||P.mode!=='blob'||!UP.camo||P.kc>0)return;P.kc=12*cdm('camo');P.camo=4+1.5*(lv('camo')-1);for(const h of hum)h.alert=0;if(ac){noise(.6,.12,3500);tone(300,.6,'sine',.05,90)}}
function harpoon(){if(state!=='play'||P.mode!=='blob'||!UP.harpoon||P.tc>0)return;P.tc=2.2*cdm('harpoon');const a=aimAngle(),n=Math.min(5,lv('harpoon'));
 for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*.13;spears.push({x:P.x+Math.cos(aa)*P.R*.6,y:P.y+Math.sin(aa)*P.R*.6,vx:Math.cos(aa)*580,vy:Math.sin(aa)*580,life:.5,h:null,stuck:0})}sfx.whip()}
function frenzy(){if(state!=='play'||P.mode!=='blob'||!UP.frenzy||P.nc>0)return;P.nc=16*cdm('frenzy');P.frz=5+1.5*(lv('frenzy')-1);sfx.roar();shake=Math.max(shake,4)}
function parasite(){if(state!=='play'||P.mode!=='blob'||!UP.parasite||P.lc>0)return;P.lc=9*cdm('parasite');const a=aimAngle(),n=Math.min(4,lv('parasite'));
 for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*.16;pods.push({x:P.x,y:P.y,vx:Math.cos(aa)*340,vy:Math.sin(aa)*340-25,life:1.6})}sfx.spit()}

function updPowers(dt){P.hc-=dt;P.kc-=dt;P.tc-=dt;P.nc-=dt;P.lc-=dt;P.camo=Math.max(0,(P.camo||0)-dt);P.frz=Math.max(0,(P.frz||0)-dt);
 if(P.frz>0&&Math.random()<dt*24)parts.push({x:P.x+(Math.random()-.5)*P.R,y:P.y-P.R*.3,vx:(Math.random()-.5)*20,vy:-45,life:.6,c:'#ff4a4a',sz:1,st:0});
 for(const h of hum)if(h.cough)h.cough=Math.max(0,h.cough-dt*.4);
 for(let i=clouds.length-1;i>=0;i--){const c=clouds[i];c.t-=dt;if(c.t<=0){clouds.splice(i,1);continue}
  for(const h of hum){if(h.dead||h===P.host||h.grabbed||h.thrall>0)continue;if(Math.hypot(wd(h.x,c.x),h.y-5-c.y)>c.r)continue;
   h.cough=(h.cough||0)+dt*1.4;h.stun=Math.max(h.stun,.35);h.flee=2;if(Math.random()<dt*4)parts.push({x:h.x,y:h.y-13,vx:(Math.random()-.5)*30,vy:-20,life:.5,c:'#c8d86a',sz:1,st:0});
   if(h.cough>2.2){blood(h.x,h.y-12,10,50);kill(h)}}}
 for(let i=spears.length-1;i>=0;i--){const s=spears[i];let gone=false;
  if(s.h){if(s.h.dead){gone=true}else{const dx=wd(P.x,s.x),dy=P.y-s.y,d=Math.hypot(dx,dy)||1,st=Math.min(d,430*dt);s.x+=dx/d*st;s.y+=dy/d*st;s.h.x=s.x;s.h.y=s.y+4;s.h.vx=s.h.vy=0;
   if(d<P.R+5){s.h.grabbed=false;eat(s.h);gone=true}}}
  else if(s.stuck>0){s.stuck-=dt;if(s.stuck<=0)gone=true}
  else{s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;if(s.life<=0)gone=true;
   else if(solidAt(s.x,s.y)){s.stuck=1.4;sparks(s.x,s.y,4,'#e8dcc8');if(ac)noise(.08,.25,1500)}
   else{for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;if(Math.abs(wd(s.x,h.x))<4&&s.y>h.y-16&&s.y<h.y+6){s.h=h;h.grabbed=true;h.thrown=false;blood(h.x,h.y-8,14,80);sfx.latch();if(h.t!=='g'&&h.t!=='a')sfx.scream();break}}
    if(!s.h)for(const t of tur)if(!t.dead&&Math.hypot(wd(s.x,t.x),s.y-t.y)<(t.r||7)){boomDrone(t);gone=true;break}}}
  if(gone){if(s.h&&!s.h.dead)s.h.grabbed=false;spears.splice(i,1)}}
 for(let i=pods.length-1;i>=0;i--){const o=pods[i];o.vy+=200*dt;
  {let tg=null,bd=70;for(const h of hum){if(h.dead||h.grabbed||h===P.host||h.thrall>0)continue;const d=Math.hypot(wd(h.x,o.x),h.y-8-o.y);if(d<bd){bd=d;tg=h}}
   if(tg){const dx=wd(tg.x,o.x),dy=tg.y-8-o.y,d=Math.hypot(dx,dy)||1;o.vx+=dx/d*900*dt;o.vy+=dy/d*900*dt;const v=Math.hypot(o.vx,o.vy);if(v>380){o.vx*=380/v;o.vy*=380/v}}}o.x+=o.vx*dt;o.y+=o.vy*dt;o.life-=dt;let gone=o.life<=0;
  if(!gone&&solidAt(o.x,o.y)){gone=true;sg.fillStyle='rgba(255,138,60,.5)';sg.fillRect(o.x-2|0,o.y-1|0,4,2)}
  if(!gone)for(const h of hum){if(h.dead||h.grabbed||h===P.host||h.thrall>0)continue;if(Math.abs(wd(o.x,h.x))<7&&o.y>h.y-20&&o.y<h.y+8){h.thrall=12+4*(lv('parasite')-1);h.alert=0;h.flee=0;h.stun=.6;h.thrown=false;blood(h.x,h.y-12,8,50);sfx.latch();gone=true;break}}
  if(gone)pods.splice(i,1)}}
// a human with a parasite hunts the nearest other human, then bursts
function thrallAI(h,dt){h.thrall-=dt;h.vy=Math.min(400,h.vy+650*dt);let tg=null,bd=280;
 for(const o of hum){if(o===h||o.dead||o.thrall>0||o.inf||o===P.host||o.grabbed)continue;const d=Math.hypot(wd(o.x,h.x),o.y-h.y);if(d<bd){bd=d;tg=o}}
 const onG=boxHit(h.x,h.y+1,2.5,5.5);
 if(tg){const dx=wd(tg.x,h.x);h.dir=dx>0?1:-1;h.vx=h.dir*72;if(onG&&(tg.y<h.y-14||Math.random()<dt*.5))h.vy=-235;
  if(Math.abs(dx)<6&&Math.abs(tg.y-h.y)<12){blood(tg.x,tg.y-8,26,100);if(h.inf&&hum.filter(o=>o.inf&&!o.dead).length<30){infectHuman(tg);sfx.scream()}else kill(tg);h.vy=-140;if(ac)sfx.eat()}}else h.vx*=.9;
 const r=moveBox(h,2.5,5.5,dt);if(r.hx&&onG)h.vy=-245;h.wt+=Math.abs(h.vx)*dt;if(acidAt(h.x,h.y+5)){kill(h);return}
 if(h.thrall<=0&&!h.inf){blood(h.x,h.y-8,40,130);sfx.burst();kill(h)}}

function drawPowers(){
 for(const c of clouds){const a=Math.min(1,c.t/1.2,(c.T-c.t)/.4+.2);for(const p of c.p){const ang=p[0]+time*.25*p[3],x=c.x+Math.cos(ang)*c.r*p[1]*.95,y=c.y+Math.sin(ang)*c.r*p[1]*.6-(c.T-c.t)*3,r=7+6*p[3]+Math.sin(time*2+p[2])*2;
  g.fillStyle='rgba(180,205,80,'+(.11*a)+')';g.beginPath();g.arc(x,y,r,0,7);g.fill()}glowPts.push([c.x,c.y,c.r*.9,'rgba(170,210,70,'+(.12*a)+')'])}
 for(const s of spears){if(!s.stuck)tentacle(P.x,P.y,s.x,s.y,0,1.8,.7,false,false);const d=Math.hypot(s.vx,s.vy)||1,ux=s.h?wd(P.x,s.x):s.vx/d,uy=s.h?P.y-s.y:s.vy/d,ul=Math.hypot(ux,uy)||1,vx=(s.h?-ux:ux)/ul,vy=(s.h?-uy:uy)/ul;
  g.strokeStyle='#e8dcc8';g.lineWidth=1.6;g.beginPath();g.moveTo(s.x-vx*9,s.y-vy*9);g.lineTo(s.x,s.y);g.stroke();g.fillStyle='#f4ecdc';g.beginPath();g.moveTo(s.x+vx*4,s.y+vy*4);g.lineTo(s.x-vy*2.5,s.y+vx*2.5);g.lineTo(s.x+vy*2.5,s.y-vx*2.5);g.fill()}
 for(const o of pods){g.fillStyle='#5a1a08';g.beginPath();g.arc(o.x,o.y,3,0,7);g.fill();g.fillStyle='#ff8a3c';g.beginPath();g.arc(o.x-.4,o.y-.4,2.2,0,7);g.fill();glowPts.push([o.x,o.y,8,'rgba(255,140,60,.5)'])}
 for(const h of hum){if(h.dead||!(h.thrall>0))continue;const x=h.x-h.dir*1.5,y=h.y-10,p=1+.2*Math.sin(time*8);g.fillStyle='#5a1a08';g.beginPath();g.arc(x,y,3.4*p,0,7);g.fill();g.fillStyle='#ff8a3c';g.beginPath();g.arc(x-.5,y-.6,2.5*p,0,7);g.fill();
  g.strokeStyle='#c2551e';g.lineWidth=.7;for(let k=0;k<3;k++){g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(k*2+time*3)*5,y+Math.sin(k*2+time*3)*4);g.stroke()}
  glowPts.push([x,y,9,'rgba(255,130,50,.45)']);glowPts.push([h.x+h.dir*1.5,h.y-13.8,4,'rgba(255,60,40,.8)'])}
 if(P.frz>0&&P.mode==='blob')glowPts.push([P.x,P.y,P.R*2.6,'rgba(255,40,40,'+(.25+.12*Math.sin(time*12))+')'])}
// how the new mutations show on the body
function mutPowersBehind(x,y,R,fa){if(UP.harpoon){const k=P.tc>0?.55:1,L=R*(1.1+.5*k);g.strokeStyle='#3a2a20';g.lineWidth=3.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(fa)*L,y+Math.sin(fa)*L);g.stroke();
 g.strokeStyle='#e8dcc8';g.lineWidth=1.8;g.stroke();const tx=x+Math.cos(fa)*L,ty=y+Math.sin(fa)*L;g.fillStyle='#f4ecdc';g.beginPath();g.moveTo(tx+Math.cos(fa)*4,ty+Math.sin(fa)*4);g.lineTo(tx-Math.sin(fa)*2.6,ty+Math.cos(fa)*2.6);g.lineTo(tx+Math.sin(fa)*2.6,ty-Math.cos(fa)*2.6);g.fill()}}
function mutPowersFront(x,y,R,fa){
 if(UP.spores){const n=Math.min(6,2+UP.spores);for(let i=0;i<n;i++){const a=-Math.PI/2+(i-(n-1)/2)*.42,px=x+Math.cos(a)*R*.78,py=y+Math.sin(a)*R*.78,cr=R*.14+1.2;g.fillStyle='#d8d0b0';g.fillRect(px-.6,py,1.2,cr);
  g.fillStyle='#b8c860';g.beginPath();g.ellipse(px,py,cr*1.3,cr*.8,0,Math.PI,0);g.fill();g.fillStyle='#eef4c0';g.fillRect(px-cr*.5,py-cr*.4,1,1);g.fillRect(px+cr*.3,py-cr*.5,1,1)}
  if(Math.random()<.06)parts.push({x:x+(Math.random()-.5)*R,y:y-R*.8,vx:(Math.random()-.5)*10,vy:-12,life:1,c:'#c8d86a',sz:1,st:0})}
 if(UP.camo){for(let i=0;i<Math.min(7,3+UP.camo);i++){const a=i*2.3+.6,d=R*(.3+.35*((i*5)%3)/2),h=(time*60+i*50)%360;g.fillStyle='hsla('+h+',55%,'+(P.camo>0?60:35)+'%,.55)';g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,R*.09+.8,0,7);g.fill()}}
 if(UP.frenzy){const on=P.frz>0;g.strokeStyle=on?'rgba(255,70,70,.9)':'rgba(190,30,40,.55)';g.lineWidth=on?1.2:.8;for(let i=0;i<5;i++){const a=i*1.25+.4;g.beginPath();g.moveTo(x+Math.cos(a)*R*.15,y+Math.sin(a)*R*.15);
  g.quadraticCurveTo(x+Math.cos(a+.6)*R*.55,y+Math.sin(a+.6)*R*.55,x+Math.cos(a+.2)*R*.92,y+Math.sin(a+.2)*R*.92);g.stroke()}}
 if(UP.parasite){const n=Math.min(5,1+UP.parasite);for(let i=0;i<n;i++){const a=Math.PI/2+(i-(n-1)/2)*.45,px=x+Math.cos(a)*R*.7,py=y+Math.sin(a)*R*.7,r=R*.12+1+Math.sin(time*5+i)*.4;
  g.fillStyle='#5a1a08';g.beginPath();g.arc(px,py,r+.7,0,7);g.fill();g.fillStyle=P.lc>0?'#8a4a28':'#ff8a3c';g.beginPath();g.arc(px,py,r,0,7);g.fill();if(P.lc<=0)glowPts.push([px,py,r*3,'rgba(255,140,60,.3)'])}}}
// HUD: the selected ability and its cooldown; the radial wheel while Q is held
function drawABHud(){const o=abOwned(),k=AB.sel,[cd,mx]=abCD(k),col=AB_COL(k),ready=cd<=0;
 g.fillStyle='rgba(0,0,0,.55)';g.fillRect(8,15,92,17);g.strokeStyle=ready?col:'#3a434c';g.lineWidth=1;g.strokeRect(8.5,15.5,16,16);perkIcon(k,16.5,23.5,5.5,ready?col:'#6a737c');
 txt('E '+AB_NAME[k]+(k==='vortex'&&P.vtog?' ON':''),28,15,ready?col:'#87939d',10,'left');g.fillStyle='#1a1f24';g.fillRect(28,27,68,3);g.fillStyle=ready?col:'#555';g.fillRect(28,27,68*Math.max(0,1-Math.max(0,cd)/mx),3);
 if(o.length>1){for(let i=0;i<o.length;i++){g.fillStyle=o[i]===k?col:'#3a434c';g.fillRect(104+i*5,27,3,3)}}
 if(AB.wheel)drawWheel()}
function drawWheel(){const o=abOwned(),n=o.length,cx=W/2,cy=H/2,R1=82,R0=27,st=Math.PI*2/n,k=AB.sel,col=AB_COL(k),gap=n>1?.025:0;
 g.fillStyle='rgba(0,0,0,.42)';g.fillRect(0,0,W,H);
 for(let i=0;i<n;i++){const q=o[i],a0=-Math.PI/2+(i-.5)*st+gap,a1=-Math.PI/2+(i+.5)*st-gap,sel=q===k,c=AB_COL(q),[cd2,m2]=abCD(q),ro=R1+(sel?7:0);
  g.beginPath();g.arc(cx,cy,ro,a0,a1);g.arc(cx,cy,R0,a1,a0,true);g.closePath();g.fillStyle=sel?'rgba(226,231,235,.94)':'rgba(15,18,21,.9)';g.fill();g.strokeStyle=sel?c:'#3a434c';g.lineWidth=sel?2:1;g.stroke();
  if(cd2>0){const f=Math.min(1,cd2/m2);g.beginPath();g.arc(cx,cy,R0+(ro-R0)*f,a0,a1);g.arc(cx,cy,R0,a1,a0,true);g.closePath();g.fillStyle='rgba(0,0,0,.5)';g.fill()}
  g.fillStyle=c;g.beginPath();g.arc(cx,cy,ro-2,a0+.03,a1-.03);g.arc(cx,cy,ro-4,a1-.03,a0+.03,true);g.closePath();g.fill();
  const am=-Math.PI/2+i*st,ir=(R0+ro)/2+2;perkIcon(q,cx+Math.cos(am)*ir,cy+Math.sin(am)*ir,n>9?6:7.5,sel?'#14171a':cd2>0?'#6a737c':c)}
 g.fillStyle='rgba(8,10,12,.96)';g.beginPath();g.arc(cx,cy,R0-3,0,7);g.fill();g.strokeStyle=col;g.lineWidth=1.2;g.stroke();
 const[cd,mx]=abCD(k);txt(AB_NAME[k],cx,cy-9,col,9);txt(cd>0?Math.ceil(cd)+'s':'READY',cx,cy+1,cd>0?'#87939d':'#e9eef2',8);
 const desc=k==='roar'?'Stun everyone nearby and smash drones.':DEF[k].d;g.font='9px "Share Tech Mono",monospace';let d=desc;while(d.length>8&&g.measureText(d).width>W-40)d=d.slice(0,-2);
 g.fillStyle='rgba(0,0,0,.6)';g.fillRect(14,cy-R1-28,W-28,14);txt(d===desc?d:d.replace(/[ ,.]*$/,'')+'…',cx,cy-R1-26,'#c9d2d8',9);
 txt(ptr.touch||!ptr.seen?'LET GO TO PICK':'POINT AT AN ABILITY · LET GO OF Q · THEN E TO USE',cx,cy+R1+12,'#87939d',8)}
