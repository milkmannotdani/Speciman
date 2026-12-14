// ---------- the surface: time of day, weather, cars, landmarks ----------
// A day passes every six minutes (night, dawn, day, dusk) and the weather turns
// between clear, rain with lightning, and fog (fog shortens how far soldiers see).
// Cars drive the street with people inside: grab one, whip it or pounce on it and
// it flips, spilling its passengers. Three landmarks per city (radio tower, stadium,
// army base) can be torn down: grind against them, whip, spit, roar, smash people
// into them. Each one that falls feeds the world infection and pays out DNA;
// the army base keeps sending soldiers until it's gone.
const SURF={tod:.08,wx:'clear',wt:50,flash:0,fl:9,rain:null};
let CARS=[],LMK=[];
const LMZ=[[44,64,'tower'],[98,122,'stadium'],[148,170,'base']];
const LMD={tower:{n:'RADIO TOWER',hw:26,h:170},stadium:{n:'STADIUM',hw:120,h:78},base:{n:'ARMY BASE',hw:96,h:44}};
function initSurface(){CARS=[];LMK=[];if(!L.city)return;for(const[a,b,k]of LMZ)LMK.push({k,x:(a+b)/2*T,hp:60,max:60,fall:-1,sh:0,sp:4,ct:0})}
const sightK=()=>(L&&L.city&&SURF.wx==='fog'?.55:1)*stealthK();
function dmgLandmark(x,y,amt,r){for(const m of LMK){if(m.fall>=0)continue;const D=LMD[m.k],gy=22*T;if(Math.abs(wd(x,m.x))<D.hw+(r||0)&&y>gy-D.h-(r||0)&&y<gy+4){m.hp-=amt;m.sh=.15;if(m.ct<=0){m.ct=.12;sparks(x,y,6,'#ffd080');sfx.clang(true)}if(m.hp<=0)topple(m)}}}
function topple(m){m.fall=0;m.hp=0;const D=LMD[m.k];msg=D.n+' DESTROYED';msgT=3;sfx.boom();sfx.tear(true);shake=12;dnaGain(15);if(WI.on)WI.pct=Math.min(100,WI.pct+6);
 for(let i=0;i<70;i++)parts.push({x:m.x+(Math.random()-.5)*D.hw*2,y:22*T-Math.random()*D.h,vx:(Math.random()-.5)*200,vy:-Math.random()*200,life:1.6,c:i%3?'#3a3a40':'#6a6a70',sz:2,st:0});
 for(const h of hum)if(!h.dead&&Math.abs(wd(h.x,m.x))<D.hw&&h!==P.host){blood(h.x,h.y-5,20,100);kill(h)}}
function updSurface(dt){if(!L.city)return;SURF.tod=(SURF.tod+dt/360)%1;SURF.wt-=dt;
 if(SURF.wt<=0){const o=['clear','rain','fog'].filter(w=>w!==SURF.wx);SURF.wx=o[Math.random()*o.length|0];SURF.wt=55+Math.random()*60;msg=SURF.wx==='rain'?'A STORM ROLLS IN':SURF.wx==='fog'?'FOG SETTLES OVER THE CITY · THEY CAN\'T SEE FAR':'THE SKY CLEARS';msgT=2.4}
 if(SURF.wx==='rain'){if(!SURF.rain&&ac){try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),gn=ac.createGain();s.buffer=AU.nb;s.loop=true;f.type='highpass';f.frequency.value=2200;gn.gain.value=.045;s.connect(f).connect(gn).connect(out(.3));s.start();SURF.rain={s,gn}}catch(e){}}
  SURF.fl-=dt;if(SURF.fl<=0){SURF.fl=6+Math.random()*10;SURF.flash=.25;if(ac){const t=now()+.3+Math.random()*.8;nz(t,2.2,.5,'lowpass',300,40,1,.8,.02);nz(t,.3,.3,'lowpass',900,200,1,.6)}}}
 else if(SURF.rain){try{SURF.rain.gn.gain.setTargetAtTime(0,ac.currentTime,.5);SURF.rain.s.stop(ac.currentTime+2)}catch(e){}SURF.rain=null}
 SURF.flash=Math.max(0,SURF.flash-dt);
 // cars
 if(CARS.length<5&&Math.random()<dt*.3){const sd=Math.random()<.5?-1:1;CARS.push({x:md(camX+W/2-sd*(W*.7),WW),vx:sd*(55+Math.random()*35),col:['#8a2a2a','#2a4a8a','#c9b23a','#3a3a3a','#d8d8d8','#2a6a4a'][Math.random()*6|0],occ:1+(Math.random()*2|0),flip:-1,t:0,hold:0})}
 for(let i=CARS.length-1;i>=0;i--){const c=CARS[i];c.t+=dt;if(c.flip>=0){c.flip+=dt;if(Math.random()<dt*20)fires.push({x:c.x+(Math.random()-.5)*30,y:22*T-8,vx:(Math.random()-.5)*10,vy:-30,life:.5,own:null,deco:1});if(c.flip>12)CARS.splice(i,1);continue}
  const ahead=P.mode==='blob'&&Math.abs(wd(P.x,c.x+Math.sign(c.vx)*26))<16&&P.y>22*T-30;c.hold=ahead?c.hold+dt:0;if(c.hold>0&&c.hold<dt*1.5&&ac)osc(now(),.3,.08,'square',380,380,.2,.01,1200);
  if(!ahead)c.x=md(c.x+c.vx*dt,WW);if(Math.abs(wd(c.x,camX+W/2))>W*1.6&&c.t>8){CARS.splice(i,1);continue}
  for(const h of hum)if(!h.dead&&!h.grabbed&&h!==P.host&&!ahead&&Math.abs(wd(h.x,c.x+Math.sign(c.vx)*20))<6&&h.y>22*T-14){h.thrown=true;h.vx=c.vx*2.4;h.vy=-160;h.stun=2;blood(h.x,h.y-5,10,70);sfx.thud()}}
 // landmarks
 for(const m of LMK){m.sh-=dt;m.ct-=dt;if(m.fall>=0){m.fall+=dt;continue}const D=LMD[m.k],gy=22*T;
  if(P.mode==='blob'&&Math.abs(wd(P.x,m.x))<D.hw&&P.y>gy-D.h&&Math.hypot(P.vx,P.vy)>30)dmgLandmark(P.x,P.y,dt*(4+2*(P.evo||0)),0);
  if(m.k==='base'&&Math.abs(wd(m.x,P.x))<W*1.2){m.sp-=dt;if(m.sp<=0&&hum.filter(h=>h.t==='a'&&!h.dead).length<30){m.sp=6;const h=mkHum(md(m.x+(Math.random()-.5)*60,WW),gy-5.6,'a');h.alert=4;hum.push(h)}}}}
function flipCar(c){if(c.flip>=0)return;c.flip=0;sfx.thud();sfx.tear(false);shake=Math.max(shake,5);for(let k=0;k<c.occ;k++){const h=mkHum(md(c.x+(k?12:-12),WW),22*T-5.6,'c');h.flee=4;h.stun=1.2;h.thrown=true;h.vy=-180;h.vx=(k?1:-1)*80;hum.push(h)}msg='CAR FLIPPED';msgT=1}
const carAt=(x,y,r)=>CARS.find(c=>c.flip<0&&Math.abs(wd(x,c.x))<22+(r||0)&&y>22*T-18-(r||0)&&y<22*T+2);
function drawCars(){const gy=22*T,nt=SURF.tod<.42||SURF.tod>.86;for(const c of CARS){const f=c.vx>=0?1:-1;g.save();g.translate(c.x,gy-7);if(c.flip>=0){const k=Math.min(1,c.flip/.6);g.translate(0,-Math.sin(k*Math.PI)*16);g.rotate(k*Math.PI*f)}g.scale(f,1);
  g.fillStyle=c.col;g.fillRect(-20,-5,40,8);g.fillRect(-11,-11,22,7);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-20,1,40,2);g.fillStyle='#1b2430';g.fillRect(-9,-10,8,5);g.fillRect(1,-10,8,5);
  if(c.flip<0){g.fillStyle='rgba(20,20,24,.8)';for(let k=0;k<c.occ;k++){g.beginPath();g.arc(-5+k*9,-7.5,1.6,0,7);g.fill()}}
  g.fillStyle='#0b0b0b';g.beginPath();g.arc(-11,4,3.4,0,7);g.arc(11,4,3.4,0,7);g.fill();g.fillStyle='#5a5f66';g.fillRect(-12,3,2,2);g.fillRect(10,3,2,2);g.fillStyle='#ffe9a8';g.fillRect(18,-4,2,2);g.fillStyle='#c42a2a';g.fillRect(-20,-4,2,2);g.restore();
  if(c.flip<0&&nt){g.fillStyle='rgba(255,240,190,.12)';g.beginPath();g.moveTo(c.x+f*20,gy-10);g.lineTo(c.x+f*90,gy-18);g.lineTo(c.x+f*90,gy);g.fill();glowPts.push([c.x+f*20,gy-10,8,'rgba(255,240,190,.5)'])}
  if(c.flip>=0&&Math.random()<.3)parts.push({x:c.x+(Math.random()-.5)*20,y:gy-14,vx:(Math.random()-.5)*10,vy:-30,life:1,c:'rgba(60,60,60,.7)',sz:2,st:0})}}
function drawLandmarks(){const gy=22*T;for(const m of LMK){const D=LMD[m.k],x=m.x+(m.sh>0?(Math.random()-.5)*2:0),fk=m.fall<0?0:Math.min(1,m.fall/2),dmg=1-m.hp/m.max;
  if(Math.abs(wd(m.x,camX+W/2))>W/2+D.hw+20)continue;g.save();
  if(m.k==='tower'){g.translate(x,gy);g.rotate(fk*1.3);g.translate(0,fk*20);const h=D.h*(1-fk*.3);g.strokeStyle='#3a3f48';g.lineWidth=1.4;g.beginPath();g.moveTo(-24,0);g.lineTo(-3,-h);g.moveTo(24,0);g.lineTo(3,-h);for(let i=0;i<10;i++){const y=-i*h/10,w=24-21*i/10,y2=-(i+1)*h/10,w2=24-21*(i+1)/10;g.moveTo(-w,y);g.lineTo(w2,y2);g.moveTo(w,y);g.lineTo(-w2,y2);g.moveTo(-w,y);g.lineTo(w,y)}g.stroke();
   g.fillStyle='#2a2e34';g.fillRect(-6,-h-14,2,14);g.fillRect(4,-h-10,2,10);if(m.fall<0&&(time*1.5|0)%2){g.fillStyle='#ff3b4e';g.fillRect(-1,-h-4,3,3);glowPts.push([m.x,gy-h-3,14,'rgba(255,50,60,.6)'])}}
  else if(m.k==='stadium'){g.translate(x,gy+fk*30);const w=D.hw,h=D.h*(1-fk*.6);g.fillStyle='#1c1e26';g.beginPath();g.moveTo(-w,0);g.lineTo(-w+18,-h);g.lineTo(w-18,-h);g.lineTo(w,0);g.fill();g.fillStyle='#2a2d38';for(let i=1;i<6;i++){const y=-h*i/6;g.fillRect(-w+18*i/6+2,y,2*(w-18*i/6)-4,1.5)}
   for(let i=0;i<40;i++){g.fillStyle=['#c42a2a','#2a4a8a','#d8d8d8'][i%3];g.fillRect(-w+24+hash(i,3)*(2*w-48),-h+6+hash(3,i)*(h-12),1.4,1.4)}g.fillStyle='#c9ccd0';g.fillRect(-28,-h-10,56,9);g.fillStyle='#1a1d24';g.font='7px "Share Tech Mono",monospace';g.textAlign='center';g.textBaseline='top';g.fillText('CITY STADIUM',0,-h-9);
   for(const sx of[-w+10,w-10]){g.fillStyle='#2a2e34';g.fillRect(sx-1,-h-34,2,34+h*.2);g.fillStyle='#fff8e0';g.fillRect(sx-5,-h-38,10,4);if(m.fall<0)glowPts.push([m.x+sx,gy-h-36,30,'rgba(255,250,220,.45)'])}}
  else{g.translate(x,gy+fk*20);g.fillStyle='#3d4626';g.fillRect(-60,-30*(1-fk*.7),80,30*(1-fk*.7));g.fillStyle='#2f361f';g.fillRect(-60,-30*(1-fk*.7),80,4);g.fillStyle='#14170f';g.fillRect(-48,-20,10,6);g.fillRect(-20,-20,10,6);g.fillRect(4,-14,12,14);
   g.strokeStyle='#5a5f66';g.lineWidth=.8;g.beginPath();for(let i=-D.hw;i<=D.hw;i+=6){g.moveTo(i,0);g.lineTo(i,-12)}g.moveTo(-D.hw,-12);g.lineTo(D.hw,-12);g.moveTo(-D.hw,-7);g.lineTo(D.hw,-7);g.stroke();
   g.fillStyle='#2a2e34';g.fillRect(40,-44,3,44);g.fillRect(52,-44,3,44);g.fillRect(36,-50,22,8);if(m.fall<0){const a=Math.sin(time*.8)*.8;g.fillStyle='rgba(255,250,220,.1)';g.beginPath();g.moveTo(47,-46);g.lineTo(47+Math.cos(a+1.6)*140-30,90);g.lineTo(47+Math.cos(a+1.6)*140+30,90);g.fill()}
   g.fillStyle='#8a8f70';for(let i=0;i<8;i++)g.fillRect(-90+i*7,-6,6,6);g.fillStyle='#2a2e34';g.fillRect(-70,-56,1.5,56);g.fillStyle='#4a6a3a';g.fillRect(-68.5,-56+Math.sin(time*3)*.5,14,8)}
  g.restore();if(m.fall<0&&dmg>0){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(m.x-30,gy-D.h-26,60,4);g.fillStyle='#ffb24a';g.fillRect(m.x-30,gy-D.h-26,60*(1-dmg),4)}
  if(m.fall>=0&&m.fall<3&&Math.random()<.5)parts.push({x:m.x+(Math.random()-.5)*D.hw*2,y:gy-Math.random()*20,vx:(Math.random()-.5)*40,vy:-40,life:1.5,c:'rgba(90,90,96,.6)',sz:3,st:0})}}
function drawSky(){if(!L.city)return;const t=SURF.tod;let col=null,a=0;
 if(t>.35&&t<.5){const k=Math.sin((t-.35)/.15*Math.PI);col='255,140,90';a=k*.28}else if(t>=.5&&t<.76){col='150,175,210';a=.42*Math.min(1,(t-.5)/.05,(.76-t)/.05)}else if(t>=.76&&t<.9){const k=Math.sin((t-.76)/.14*Math.PI);col='255,100,70';a=k*.24}
 if(a>0){g.globalCompositeOperation='screen';g.fillStyle='rgba('+col+','+a+')';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
 if(SURF.wx==='rain'){g.strokeStyle='rgba(170,190,220,.35)';g.lineWidth=1;g.beginPath();for(let i=0;i<120;i++){const x=((hash(i,3)*W*1.3+time*90*(1+hash(i,4)))%(W*1.3))-30,y=((hash(i,5)*H+time*(420+hash(i,6)*160))%(H+20))-10;g.moveTo(x,y);g.lineTo(x-4,y+10)}g.stroke();g.fillStyle='rgba(20,30,50,.15)';g.fillRect(0,0,W,H)}
 if(SURF.wx==='fog'){for(let i=0;i<3;i++){const x=((time*(8+i*5)+i*200)%(W+300))-150,q=g.createRadialGradient(x,200+i*25,10,x,200+i*25,180);q.addColorStop(0,'rgba(190,200,210,.25)');q.addColorStop(1,'rgba(190,200,210,0)');g.fillStyle=q;g.fillRect(0,0,W,H)}g.fillStyle='rgba(170,180,190,.16)';g.fillRect(0,0,W,H)}
 if(SURF.flash>0){g.fillStyle='rgba(230,235,255,'+(SURF.flash>.18||SURF.flash<.08&&SURF.flash>.04?.55:0)+')';g.fillRect(0,0,W,H)}
 const ph=t<.35||t>=.9?'NIGHT':t<.5?'DAWN':t<.76?'DAY':'DUSK';txt(ph+(SURF.wx!=='clear'?' · '+SURF.wx.toUpperCase():''),W/2,H-12,'#87939d',8)}
