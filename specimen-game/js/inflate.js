// ---------- inflating: hold someone and press E ----------
// While the tentacle holds someone, E (or the ability button) pumps air down
// it: bulges travel along the tentacle, the victim swells, reddens and screams,
// and after about a second and a half they burst. The blast flings their halves,
// organs and chunks of flesh across the room, paints the walls, knocks nearby
// people off their feet, and damages grates and bosses close by.
// Let go before the end and they deflate, dazed.
let INF=null,POPFX=[];
const POPL={s:['What are you- no! NO!','I can\'t- breathe- it\'s-','Stop! STOP! It hurts!','Get it out of me!'],g:['What the- my chest!','Something\'s inside me! AAAH!'],a:['Medic! I\'m- swelling!','Get it out! GET IT OUT!'],
 c:['What\'s happening to me?!','Please! It\'s too much! It\'s-'],z:['My suit! It\'s filling up!'],f:['My tank! I\'m gonna blow!'],k:['*yelps*'],x:['Vhaa! Too full! Too-']};
function inflateKey(){if(state!=='play'||P.mode!=='blob')return false;const G=P.gr;if(!G||!G.h||G.h.dead)return false;if(INF)return true;
 const h=G.h;INF={h,t:0,pump:0};h.puff=0;const line=pick(POPL[h.alien?'x':h.t]||POPL.c);h.say={s:line,t:0,d:1.6};h.sayT=3;if(h.t!=='k')speak(h,line);
 if(ac){scream(now(),h.fem?620:380,1.4,.05)}msg='PUMPING';msgT=.8;return true}
function updInflate(dt){for(let i=POPFX.length-1;i>=0;i--){POPFX[i].t+=dt;if(POPFX[i].t>.5)POPFX.splice(i,1)}
 if(!INF)return;const h=INF.h,G=P.gr;
 if(h.dead||!G||G.h!==h||P.mode!=='blob'){if(!h.dead){h.puff=0;h.stun=Math.max(h.stun,1.6);if(ac)nz(now(),.6,.18,'highpass',1800,600,.8,.3,.01)}INF=null;return}
 INF.t+=dt;h.puff=Math.min(1,INF.t/1.4);INF.pump-=dt;
 if(INF.pump<=0){INF.pump=.24-.12*h.puff;shake=Math.max(shake,.6+h.puff*2.4);if(ac){const t=now();nz(t,.14,.1+.08*h.puff,'bandpass',300+h.puff*1400,500+h.puff*1800,2,.1,.01);osc(t,.18,.04+.04*h.puff,'sawtooth',70+h.puff*180,90+h.puff*240,.2,.01,700)}}
 if(h.puff>=1){INF=null;burstPerson(h)}}
function burstPerson(h){const x=h.x,y=h.y-7,n0=gibs.length;stat('pops');rip(h);
 for(let i=n0;i<gibs.length;i++){const b=gibs[i];b.vx=(b.vx||((Math.random()-.5)*60))*2.6;b.vy=(b.vy||-80)*1.7-80;b.vr*=2}
 if(META.gore>=2){spillOrgans(x,y,h.dir,5);for(let i=0;i<7;i++){const a=Math.random()*6.283,s=180+Math.random()*180;gibs.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,rot:0,vr:(Math.random()-.5)*20,part:'organ',kind:'flesh',dir:1,own:null,rest:false,age:0,held:false,spurt:.8})}boneShards(x,y,24)}
 if(gibs.length>70)gibs.splice(0,gibs.length-70);
 const nB=Math.round(160*GORE());for(let i=0;i<nB;i++){const a=Math.random()*6.283,s=120+Math.random()*260;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:1.2,c:BC[i%4],sz:Math.random()<.3?2:1,st:1})}
 if(META.gore)for(let i=0;i<16;i++){const a=i/16*6.283;for(let r=4;r<72;r+=3){const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(solidAt(px,py)){splat(px-Math.cos(a)*2,py-Math.sin(a)*2,4+Math.random()*3);break}}}
 shake=12;POPFX.push({x,y,t:0});if(ac){sfx.boom();crunch(now(),3,.3);gurgle(now()+.05,.5,.3,260,24);nz(now(),.25,.5,'lowpass',1200,200,1,.2,.002)}
 for(const o of hum){if(o.dead||o===P.host||o.grabbed)continue;const dx=wd(o.x,x),dy=o.y-5-y,d=Math.hypot(dx,dy);if(d<64){const k=1-d/64;o.thrown=true;o.stun=Math.max(o.stun,2+k*2);o.vx=(dx/(d||1))*(160+260*k);o.vy=-120-200*k;blood(o.x,o.y-6,8,60)}}
 worldHit(x,y,4,28);msg='BURST';msgT=1}
function drawInflate(){for(const f of POPFX){const k=f.t/.5;g.strokeStyle='rgba(255,'+(200-k*160|0)+','+(200-k*180|0)+','+(1-k)+')';g.lineWidth=3*(1-k)+.5;g.beginPath();g.arc(f.x,f.y,6+k*60,0,7);g.stroke();
  if(f.t<.08){g.fillStyle='rgba(255,240,230,.85)';g.beginPath();g.arc(f.x,f.y,14,0,7);g.fill()}glowPts.push([f.x,f.y,40*(1-k)+10,'rgba(255,60,60,'+(.6*(1-k))+')'])}
 if(!INF||!P.gr||!P.gr.path||P.gr.path.length<2)return;const pth=P.gr.path.concat([{x:P.gr.x,y:P.gr.y}]),len=plen(pth),pf=INF.h.puff||0;
 for(let k=0;k<3;k++){const f=((INF.t*(2+pf*2))+k/3)%1,p=along(pth,f*len),r=1.8+2.2*Math.sin(f*Math.PI)*(.6+pf*.6);g.fillStyle='#4a0712';g.beginPath();g.arc(p.x,p.y,r+.8,0,7);g.fill();g.fillStyle='#c8424f';g.beginPath();g.arc(p.x,p.y,r,0,7);g.fill();g.fillStyle='rgba(255,200,200,.55)';g.fillRect(p.x-r*.4,p.y-r*.5,1,1)}
 glowPts.push([INF.h.x,INF.h.y-10,16+pf*18,'rgba(255,40,60,'+(.15+pf*.3)+')'])}
// the swelling, drawn inside drawHuman's transform (feet at 0,0)
function puffOverlay(h){const pf=h.puff||0;if(pf<=0)return;g.fillStyle='rgba(200,30,50,'+(pf*.38)+')';g.beginPath();g.ellipse(0,-12,4.2,7.5,0,0,7);g.fill();g.beginPath();g.arc(.2,-19.4,3.1,0,7);g.fill();
 g.strokeStyle='rgba(90,0,20,'+(.3+pf*.6)+')';g.lineWidth=.4;g.beginPath();for(let i=0;i<6;i++){const sx=-3+hash(i,h.fs||1)*6,sy=-18+hash(h.fs||1,i)*12;g.moveTo(sx,sy);g.lineTo(sx+(hash(i,2)-.5)*4,sy+2+hash(2,i)*3)}g.stroke();
 if(pf>.4){g.fillStyle='#f4f1ea';g.beginPath();g.arc(1.6,-20,.9+pf*.5,0,7);g.fill();g.fillStyle='#2a0608';g.fillRect(1.9,-20.2,.5,.5)}}
