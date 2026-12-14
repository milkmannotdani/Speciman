// ---------- evolution, absorbed powers, splitting ----------
// Evolution: at 20, 50, 150, 400 and 1000 biomass the body changes for good:
// bone legs, a mouth on the tail, a second head, a crown of horns, an apex form.
// Absorbing: what you eat lends you its strengths for a while (guard: armor,
// scientist: keycard, soldier or dog: adrenaline, hazmat: toxin-proof, flamer: fireproof).
// Splitting (X): leave half your biomass behind as a second body, X again to
// jump between them, touch it to merge. The resting half eats anyone who comes close.
const EVO=[0,20,50,150,400,1000],EVON=['','BONE LEGS','TAIL MAW','SECOND HEAD','BONE CROWN','APEX FORM'];
const evoStage=b=>{let s=0;for(let i=1;i<EVO.length;i++)if(b>=EVO[i])s=i;return s};
function updEvolve(){if(!P||P.mode==='host'&&MP.role==='H')return;const s=evoStage(P.bio);if(P.evo==null){P.evo=s;return}
 if(s>P.evo){P.evo=s;msg='EVOLVED · '+EVON[s];msgT=3;sfx.roar();shake=6;P.pulse=1;blood(P.x,P.y,30,140);if(s>=5)unlock('evolve')}else if(s<P.evo)P.evo=s}
function evoBehind(x,y,R,fa){const st=P.evo||0;if(st<1)return;const sp=Math.min(1,Math.hypot(P.vx,P.vy)/120);g.lineCap='round';
 for(let i=0;i<6;i++){const side=i<3?-1:1,j=i%3,a=Math.PI/2+side*(.45+j*.5),L=R*1.3,sw=Math.sin(time*12+i*2.1)*sp*.4,fx=x+Math.cos(a+sw)*L,fy=y+Math.sin(a+sw)*L*.95,bx=x+Math.cos(a)*R*.5,by=y+Math.sin(a)*R*.5,
   kx=(bx+fx)/2+Math.cos(a-side*1.3)*R*.5,ky=(by+fy)/2-R*.4;
  g.strokeStyle='#1a0206';g.lineWidth=R*.13+2;g.beginPath();g.moveTo(bx,by);g.lineTo(kx,ky);g.lineTo(fx,fy);g.stroke();g.strokeStyle='#d9b6a2';g.lineWidth=R*.13;g.stroke();
  g.strokeStyle='#f4e6da';g.lineWidth=R*.04+.3;g.beginPath();g.moveTo(bx,by);g.lineTo(kx,ky);g.stroke();g.fillStyle='#f0dccb';g.beginPath();g.arc(kx,ky,R*.08+.7,0,7);g.fill();
  g.fillStyle='#e6c8b6';g.beginPath();g.moveTo(fx,fy);g.lineTo(fx+Math.cos(a)*3,fy+Math.sin(a)*3+1);g.lineTo(fx+1,fy-1);g.fill()}
 if(st>=2&&P.tail.length>2){const n=P.tail.length,a=P.tail[n-1],b=P.tail[n-2],ang=Math.atan2(a.y-b.y,a.x-b.x);maw(a.x,a.y,ang,R*.26,.4+.3*Math.sin(time*5),'#4a0611');eye(a.x-Math.cos(ang)*R*.25,a.y-Math.sin(ang)*R*.25-R*.1,R*.07+.5,[Math.cos(ang)*.6,Math.sin(ang)*.6],(time*.7)%3<.1)}}
function evoFront(x,y,R,fa){const st=P.evo||0;if(st<3)return;
 if(st>=4){for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.32,bx=x+Math.cos(a)*R*.8,by=y+Math.sin(a)*R*.8,L=R*(.55+(i===3?.35:.15*(3-Math.abs(i-3))/3)),ex=bx+Math.cos(a)*L,ey=by+Math.sin(a)*L,cx=bx+Math.cos(a-.5)*L*.6,cy=by+Math.sin(a-.5)*L*.6;
   g.fillStyle='#1a0206';g.beginPath();g.moveTo(bx-2.4,by);g.quadraticCurveTo(cx,cy,ex,ey);g.lineTo(bx+2.4,by);g.fill();g.fillStyle='#e6d2bf';g.beginPath();g.moveTo(bx-1.7,by);g.quadraticCurveTo(cx,cy,ex,ey);g.lineTo(bx+1.7,by);g.fill()}}
 const side=Math.cos(fa)>=0?-1:1,hx=x+Math.cos(fa+side*1.6)*R*.85,hy=y+Math.sin(fa+side*1.6)*R*.75-R*.15,hr=R*.42;
 g.fillStyle='#160205';g.beginPath();g.arc(hx,hy,hr+1.3,0,7);g.fill();const q=g.createRadialGradient(hx-hr*.35,hy-hr*.45,hr*.1,hx,hy,hr);q.addColorStop(0,'#e2485a');q.addColorStop(.45,'#a3162d');q.addColorStop(1,'#4a0712');g.fillStyle=q;g.beginPath();g.arc(hx,hy,hr,0,7);g.fill();
 const ha=fa+side*.5;maw(hx+Math.cos(ha)*hr*.6,hy+Math.sin(ha)*hr*.6,ha,hr*.45,.3+.3*Math.sin(time*4+1));for(let k=0;k<3;k++)eye(hx-Math.cos(ha)*hr*.2+(k-1)*hr*.28,hy-hr*.35,hr*.12+.4,[Math.cos(ha)*.6,Math.sin(ha)*.6],(time*.6+k*.3)%4<.1);
 if(st>=5){for(let i=0;i<10;i++){const a=i/10*6.283+time*.3;eye(x+Math.cos(a)*R*.95,y+Math.sin(a)*R*.95,R*.07+.5,[Math.cos(a)*.6,Math.sin(a)*.6],(time*.5+i*.4)%5<.1)}glowPts.push([x,y,R*2.6,'rgba(255,40,60,'+(.18+.08*Math.sin(time*3))+')'])}}
// ---------- absorbing ----------
const BUF={g:['armor','ARMOR',10,'#cfc6b8'],s:['key','KEYCARD',20,'#7ab8ff'],a:['adren','ADRENALINE',8,'#ff9a3c'],k:['adren','ADRENALINE',8,'#ff9a3c'],z:['toxin','TOXIN-PROOF',15,'#c8d86a'],f:['fire','FIREPROOF',15,'#ff6a2a']};
const BUFC={armor:'#cfc6b8',key:'#7ab8ff',adren:'#ff9a3c',toxin:'#c8d86a',fire:'#ff6a2a'};
const buf=k=>P&&P.buf&&P.buf[k]>0;
function absorb(t){if(!P.buf)P.buf={};if(t==='c'){P.bio++;return}const list=t==='d'?['g','s','a','z','f']:[t];
 for(const q of list){const b=BUF[q];if(b)P.buf[b[0]]=Math.max(P.buf[b[0]]||0,b[2])}const b=BUF[t];if(t==='d'||b){msg='ABSORBED · '+(t==='d'?'ALL OF IT':b[1]);msgT=1.8}}
function updBuffs(dt){if(!P.buf)P.buf={};for(const k in P.buf)P.buf[k]=Math.max(0,P.buf[k]-dt);
 if(buf('key')&&P.mode==='blob')for(const d of doors){const cx=d.x*T+T/2,cy=(d.y+d.n/2)*T;if(Math.abs(P.x-cx)<34&&Math.abs(P.y-cy)<d.n*T/2+12){if(d.t<=0)sfx.door();d.t=Math.max(d.t,1.5)}}}
function drawBuffs(){if(!P||!P.buf)return;let x=8;for(const k in P.buf){const t=P.buf[k];if(t<=0)continue;const c=BUFC[k];g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,40,54,10);g.fillStyle=c;g.fillRect(x,48,54*Math.min(1,t/20),2);txt(k.toUpperCase(),x+27,40,c,8);x+=58}}
// ---------- splitting ----------
let SPL=null;
function splitKey(){if(state!=='play'||P.mode!=='blob'||MP.role)return;
 if(!SPL){if(P.bio<6){msg='TOO SMALL TO SPLIT';msgT=1.4;return}const n=Math.floor(P.bio/2);P.bio-=n;SPL={x:P.x,y:P.y,bio:n,age:0,fa:P.fa,R:P.R*.8};
  P.vx=-Math.cos(P.fa)*150;P.vy=-180;unlock('split');sfx.burst();blood(P.x,P.y,30,120);msg=kt('SPLIT · {split}: SWITCH BODIES · TOUCH IT TO MERGE');msgT=3;return}
 if(P.gr)endGrab();const t={x:P.x,y:P.y,bio:P.bio};P.x=SPL.x;P.y=SPL.y;P.bio=SPL.bio;SPL.x=t.x;SPL.y=t.y;SPL.bio=t.bio;SPL.age=0;P.vx=P.vy=0;P.tail=[];P.tn=[];P.pulse=.6;sfx.latch();msg='SWITCHED';msgT=.8}
function updSplit(dt){if(!SPL)return;SPL.age+=dt;SPL.R+=(Math.min(40,8+Math.min(SPL.bio,14)*.75+Math.max(0,SPL.bio-14)*.3)-SPL.R)*Math.min(1,dt*4);SPL.fa+=Math.sin(time*.7)*dt;
 for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;if(Math.hypot(wd(h.x,SPL.x),h.y-4-SPL.y)<SPL.R+3){hush(h);h.dead=true;eaten++;total++;SPL.bio++;blood(h.x,h.y-4,40,130);sfx.eat();stat('eaten');if(!L.city&&fed()===need()){msg='HATCH UNLOCKED';msgT=2.4;sfx.clear()}}}
 for(let i=bul.length-1;i>=0;i--){const b=bul[i];if(!b.f&&Math.hypot(wd(b.x,SPL.x),b.y-SPL.y)<SPL.R*.8){bul.splice(i,1);SPL.bio--;blood(b.x,b.y,10,90);if(SPL.bio<=0){blood(SPL.x,SPL.y,60,150);SPL=null;msg='YOUR OTHER HALF DIED';msgT=2;return}}}
 if(P.mode==='blob'&&SPL.age>1.2&&Math.hypot(wd(P.x,SPL.x),P.y-SPL.y)<P.R+SPL.R*.6){P.bio+=SPL.bio;SPL=null;P.pulse=1;sfx.eat();msg='MERGED';msgT=1.2}}
function drawSplit(){if(!SPL)return;drawGhost(SPL.x,SPL.y,{R:SPL.R,fa:SPL.fa,m:'blob'},['#e2485a','#a3162d','#4a0712'],kt('{split}: SWITCH · ')+SPL.bio)}
