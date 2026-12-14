// ---------- stealth: smashable lights and darkness, ceiling ambushes, hiding, lures, cocoons ----------
// Lamps are found under ceilings when a floor is drawn (see renderBg). Breaking
// one rebuilds the light layer with a pool of real darkness around it; people
// in the dark can barely see you unless a flashlight beam lands on you.
let BROKE=new Set(),DKG=null,SKH=null,AMB=null,HID={spot:null,t:0,out:0,tg:null},LURE={down:0,cd:0,fx:[]};
let FS={eaten:0,rips:0,pops:0,amb:0,lights:0,coc:0,zap:0,flood:0,tanks:0,booms:0,glass:0,boss:null,alarm:0,kills:0};
function initStealth(){BROKE=new Set();DKG=null;AMB=null;HID={spot:null,t:0,out:0,tg:null};LURE={down:0,cd:0,fx:[]};
 FS={eaten:0,rips:0,pops:0,amb:0,lights:0,coc:0,zap:0,flood:0,tanks:0,booms:0,glass:0,boss:null,alarm:0,kills:0}}
Object.assign(sfx,{
 glass(v){if(!ac)return;const t=now();v=v||1;for(let i=0;i<6;i++)osc(t+i*.025+Math.random()*.02,.2,.07*v,'sine',2200+Math.random()*3000,1600,.5);nz(t,.28,.28*v,'highpass',3800,0,1,.45)},
 knock(){if(!ac)return;const t=now();for(let i=0;i<3;i++){nz(t+i*.16,.07,.45,'lowpass',520,120,2,.35);osc(t+i*.16,.09,.32,'sine',130,60,.3)}},
 zap(){if(!ac)return;const t=now();osc(t,.4,.16,'sawtooth',95,60,.3,.005,2600);nz(t,.35,.25,'bandpass',3200,1100,3,.3);osc(t+.05,.2,.08,'square',2400,900,.2)},
 dart(){if(!ac)return;const t=now();nz(t,.06,.32,'highpass',2600,0,1,.3);osc(t,.05,.1,'square',900,300,.2)},
 freeze(){if(!ac)return;const t=now();nz(t,.7,.35,'highpass',5200,1800,1,.6);osc(t,.6,.08,'sine',3200,1400,.6);crunch(t+.05,3,.18)},
 pa(){if(!ac)return;const t=now();osc(t,.35,.11,'sine',784,784,.65);osc(t+.32,.55,.11,'sine',523,523,.65)},
 radio(){if(!ac)return;const t=now();nz(t,.12,.12,'bandpass',1800,900,4,.1);nz(t+.12,.05,.08,'bandpass',2600,0,6,.1)},
 squelch(v){if(!ac)return;v=v||1;const t=now();gurgle(t,.2,.13*v,360,18);nz(t,.13,.2*v,'lowpass',760,180,3,.3)},
 thump(){if(!ac)return;const t=now();osc(t,.9,.4,'sine',70,28,.6);nz(t,.6,.3,'lowpass',300,60,1,.6)},
 whoosh(){if(!ac)return;const t=now();nz(t,.3,.2,'bandpass',600,2400,2,.2)},
 clank(){if(!ac)return;const t=now();nz(t,.09,.4,'bandpass',900,400,4,.3);osc(t,.12,.18,'square',220,140,.3,.003,1200)},
 gush(){if(!ac)return;const t=now();nz(t,1.4,.3,'lowpass',1400,500,1,.4);gurgle(t,1.2,.1,300,20)}});
// ---------- lights ----------
function renderLight(){
 light=cnv();const l=light.getContext('2d');l.fillStyle=L.city?cityPL().amb:(L.amb||'#545a66');l.fillRect(0,0,WW,H);l.globalCompositeOperation='lighter';
 for(const p of lamps){if(p.br)continue;rad(l,p.x,p.y+10,130,L.lampc||'rgba(255,205,160,.55)');rad(l,p.x,p.y+30,60,'rgba(255,220,180,.3)')}
 const glows=GL.slice();if(chamber)glows.push([chamber.x,chamber.y-12,22,'rgba(170,100,255,.35)']);
 for(const a of acid)if(a.top)glows.push([a.x*T+6,a.y*T+4,14,'rgba(140,255,80,.3)']);
 for(const q of glows)rad(l,q[0],q[1],q[2]*2.5,q[3]);
 l.globalCompositeOperation='multiply';
 for(const p of lamps)if(p.br){const q=l.createRadialGradient(p.x,p.y+24,0,p.x,p.y+24,125);q.addColorStop(0,'rgb(18,20,32)');q.addColorStop(.55,'rgb(58,62,84)');q.addColorStop(1,'rgb(255,255,255)');l.fillStyle=q;l.fillRect(p.x-126,p.y-102,252,252)}
 glow=cnv();const gl=glow.getContext('2d');for(const p of lamps)if(!p.br)rad(gl,p.x,p.y+2,14,'rgba(255,235,190,.7)');for(const q of glows)rad(gl,q[0],q[1],q[2],q[3]);
 buildDark()}
// a tile counts as dark when a smashed lamp is near and no working one is
function buildDark(){DKG=new Uint8Array(COLS*ROWS);if(!lamps.some(l=>l.br))return;
 for(let ty=0;ty<ROWS;ty++)for(let tx=0;tx<COLS;tx++){const x=tx*T+6,y=ty*T+6;let best=null,bd=150;
  for(const l of lamps){const d=Math.hypot(wd(l.x,x),(l.y+12-y)*1.3);if(d<bd){bd=d;best=l}}if(best&&best.br)DKG[ty*COLS+tx]=1}}
function darkAt(x,y){if(!DKG)return false;let tx=Math.floor(x/T);const ty=Math.floor(y/T);if(L&&L.wrap)tx=md(tx,COLS);return tx>=0&&ty>=0&&tx<COLS&&ty<ROWS&&DKG[ty*COLS+tx]===1}
const DARKL={s:['Who turned off the lights?!','I can\'t see! I can\'t SEE!','Hello?! Is someone there?','Stay calm, stay calm...','Something\'s in here with us!','The lights! Oh god, the lights!'],
 g:['Lights are out. Flashlights on.','Kill the panic. Torches up.','Stay in the beam, people.','It wants us in the dark.']};
function breakLamp(l,quiet){if(!l||l.br)return;l.br=true;BROKE.add(l.x+','+l.y);FS.lights++;stat('lights');tutEv('light');
 if(!l.st){const b=bg.getContext('2d');b.fillStyle='#1d2227';b.fillRect(l.x-5,l.y+2,10,1);b.fillStyle='#5a646e';b.fillRect(l.x-5,l.y+2,2,2);b.fillRect(l.x+3,l.y+2,2,3);b.fillStyle='#14181c';b.fillRect(l.x+1,l.y+3,1,4)}
 for(let i=0;i<16;i++)parts.push({x:l.x+(Math.random()-.5)*9,y:l.y+3,vx:(Math.random()-.5)*80,vy:Math.random()*50,life:.9,c:i%2?'#fff1cc':'#cfe8ff',sz:1,st:0});
 sparks(l.x,l.y+3,12,'#fff6c0');if(ac)sfx.glass(quiet?.35:.7);renderLight();if(quiet)return;noiseAt(l.x,l.y+24,150,'glass');
 for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;const d=Math.hypot(wd(h.x,l.x),h.y-l.y);if(d>170)continue;
  if('scz'.includes(h.t)){h.panic=5;h.flee=Math.max(h.flee,2);h.dir=Math.random()<.5?-1:1;if(!(h.sayT>0)&&reactBubbles()<4)sayReact(h,pick(DARKL.s))}
  else if('gaf'.includes(h.t)){h.fl=1;h.alert=Math.max(h.alert,1.5);if(!h.inv)h.inv={x:l.x,y:l.y+30,t:6};if(!(h.sayT>0)&&reactBubbles()<5)sayReact(h,pick(DARKL.g))}}
 if(Math.random()<.6)radio(pick(RADIO.lights))}
function lampNear(x,y,r){let b=null,bd=r;for(const l of lamps){if(l.br)continue;const d=Math.hypot(wd(l.x,x),l.y+2-y);if(d<bd){bd=d;b=l}}return b}
// how well the person currently thinking (SKH) can see the creature: 1 normally, much less in the dark
function stealthK(){if(!P)return 1;const h=SKH;if(h&&P.mode==='blob'&&onCeiling()){const up=h.y-P.y;if(up>28&&Math.abs(wd(P.x,h.x))<up*1.1)return 0}if(!DKG)return 1;const tp=tpos();if(!darkAt(tp.x,tp.y))return 1;if(h&&h.fl&&beamHits(h,tp.x,tp.y))return 1;return .3}
function beamHits(h,x,y){const ox=h.x+h.dir*4,oy=h.y-6,dx=wd(x,ox),dy=y-oy,d=Math.hypot(dx,dy);if(d>150||Math.sign(dx)!==h.dir)return false;return Math.abs(Math.atan2(dy,Math.abs(dx)))<.44}
// ---------- ceiling ambush ----------
function onCeiling(){return P.mode==='blob'&&boxHit(P.x,P.y-P.cr-3,Math.max(2,P.cr*.8),2)&&!boxHit(P.x,P.y+P.cr+4,Math.max(2,P.cr*.8),3)}
const unaware=h=>!(h.alert>0)&&!(h.flee>0)&&!(h.sawT>0)&&!(h.stun>0)&&!h.thrown&&!h.panic&&h.t!=='k'&&!h.hunter;
function updAmbush(){AMB=null;if(state!=='play'||P.mode!=='blob'||(P.gr&&P.gr.h)||!onCeiling())return;let bd=1e9;
 for(const h of hum){if(h.dead||h.grabbed||h===P.host||!unaware(h))continue;const dx=wd(h.x,P.x),dy=h.y-P.y;if(dy<16||dy>150||Math.abs(dx)>46)continue;if(!los(P.x,P.y,h.x,h.y-7))continue;const d=Math.abs(dx)+dy*.3;if(d<bd){bd=d;AMB=h}}}
// called by the tentacle when it latches onto someone
function ambushTry(h,G){if(h!==AMB)return false;G.amb=true;G.auto=true;silence(h);stat('ambush');FS.amb++;tutEv('ambush');msg='SILENT AMBUSH';msgT=1.2;return true}
function silence(h){h.silent=true;h.say=null;hush(h);h.sayT=99}
// dropping onto someone who never looked up is just as quiet
function dropAmbush(h){if(P.vy>110&&unaware(h)&&h.y>P.y){silence(h);stat('ambush');FS.amb++;tutEv('ambush')}}
// ---------- hiding: lockers and wall vents ----------
function spotNear(x,y,r){let b=null,bd=r;for(const s of SPOTS){const d=Math.abs(wd(s.x,x));if(d<bd&&Math.abs(s.fy-6-y)<16){bd=d;b=s}}return b}
function hideKey(){if(state!=='play')return false;if(P.mode==='hide'){unhide();return true}if(P.mode!=='blob'||P.gr||P.ice>0)return false;const s=spotNear(P.x,P.y,13);if(!s)return false;
 P.mode='hide';HID.spot=s;HID.t=0;P.x=s.x;P.y=s.fy-6;P.vx=P.vy=0;P.tn=[];P.tail=[];s.bang=.35;if(ac){sfx.clank();sfx.squelch(.6)}msg=s.k==='locker'?'HIDDEN IN A LOCKER':'HIDDEN IN THE VENT';msgT=1.4;tutEv('hid');return true}
function unhide(){const s=HID.spot;if(!s){P.mode='blob';return}P.mode='blob';HID.spot=null;HID.out=1.2;P.x=s.x;P.y=s.fy-6;P.vy=-50;s.bang=.35;if(ac)sfx.clank();if(TUT&&TUT.ev.hid)tutEv('hide')}
function updHide(dt){const s=HID.spot;if(!s){P.mode='blob';return}HID.t+=dt;P.x=s.x;P.y=s.fy-6;P.vx=P.vy=0;
 let tg=null,bd=30;for(const h of hum){if(h.dead||h.grabbed||h===P.host)continue;const d=Math.hypot(wd(h.x,s.x),h.y-(s.fy-6));if(d<bd&&!(h.flee>0)&&!h.thrown){bd=d;tg=h}}HID.tg=tg;
 if((GI.mouse||GI.key||GI.btn)&&tg&&HID.t>.35){unhide();lunge(tg,unaware(tg))}}
// burst out of a hiding place straight onto someone
function lunge(h,quiet){P.gr={x:h.x,y:h.y-4,vx:0,vy:0,h,len:8,lim:200+60*UP.reach,path:[{x:P.x,y:P.y},{x:h.x,y:h.y-4}],amb:quiet,auto:true,reel:true};h.grabbed=true;h.thrown=false;
 if(quiet){silence(h);stat('ambush');FS.amb++;msg='AMBUSH';msgT=1}else{sfx.scream();plead(h,true)}sfx.latch()}
// ---------- lures ----------
const LURL={knock:{g:['Hello?','Who\'s there?','Something in the walls...','Check it out.'],s:['Is someone there?','Hello? Who knocked?','Dr. Reyes, is that you?','...hello?']},
 scream:{g:['Someone\'s hurt!','That came from over there!','Move! Someone needs help!'],s:['Someone\'s screaming!','Oh no, oh no...','Who is that?!']}};
function lureDown(){if(state!=='play'||!(P.mode==='blob'||P.mode==='hide'))return;LURE.down=time||.001}
function lureUp(){if(!LURE.down)return;const held=time-LURE.down;LURE.down=0;if(state!=='play')return;if(LURE.cd>0){msg='CATCH YOUR BREATH';msgT=.8;return}
 const p=lurePoint();if(held>=.45){if(P.voice)mimic(p);else{msg='EAT SOMEONE FIRST TO STEAL A VOICE';msgT=1.6}}else knock(p)}
function lurePoint(){let tx=P.x,ty=P.y-10;if(ptr.seen&&!ptr.touch){tx=ptr.x;ty=ptr.y}const e=reach(P.x,P.y,tx,ty,210);return{x:e.x,y:e.y}}
function knock(p){LURE.cd=2.2;if(ac)sfx.knock();LURE.fx.push({x:p.x,y:p.y,t:0,k:'knock'});noiseAt(p.x,p.y,175,'knock');tutEv('knock')}
function mimic(p){LURE.cd=8;const v=P.voice;LURE.fx.push({x:p.x,y:p.y,t:0,k:'scream',s:pick(['HELP ME!','HELP! IN HERE!','Please... help...','AAAAH! SOMEBODY!'])});if(ac)sfx.scream();
 if(VOX.on)try{if(!speechSynthesis.speaking){const u=new SpeechSynthesisUtterance('Help me! Please!');u.pitch=v.fem?1.5:.8;u.rate=1.15;u.volume=.8;speechSynthesis.speak(u)}}catch(e){}
 noiseAt(p.x,p.y,330,'scream');heat(5,p.x,p.y);msg='MIMICKED '+(v.nm||'A VICTIM').toUpperCase();msgT=1.4}
// a sound at (x,y): guards come to look, scientists get curious (or run from screams)
function noiseAt(x,y,r,kind){for(const h of hum){if(h.dead||h.grabbed||h===P.host||h.stun>0||h.thrown)continue;const d=Math.hypot(wd(h.x,x),h.y-y);if(d>r)continue;
  const set=LURL[kind==='scream'?'scream':'knock'];
  if('gafk'.includes(h.t)){h.inv={x,y,t:kind==='scream'?10:7};if(kind!=='knock')h.alert=Math.max(h.alert,1.2);if(!(h.sayT>0)&&reactBubbles()<4&&h.t!=='k'&&Math.random()<.7)sayReact(h,pick(set.g))}
  else if(kind==='knock'||(kind==='scream'&&Math.random()<.5)){if(h.flee>0)continue;h.cur={x,y,t:kind==='scream'?8:6};if(!(h.sayT>0)&&reactBubbles()<4&&Math.random()<.8)sayReact(h,pick(set.s))}
  else{h.flee=3;h.dir=wd(h.x,x)>0?1:-1}}}
function curiousAI(h,dt,ledge){const c=h.cur;c.t-=dt;if(c.t<=0){h.cur=null;return}const dx=wd(c.x,h.x);if(Math.abs(dx)>10){h.dir=dx>0?1:-1;h.vx=ledge?0:h.dir*28}else{h.vx=0;if(Math.random()<dt*1.2)h.dir*=-1}}
// ---------- cocoons ----------
function cocoonKey(){if(state!=='play'||P.mode!=='blob'||!P.gr||!P.gr.h)return;const h=P.gr.h;if(h.dead)return;hush(h);if(INF&&INF.h===h)INF=null;
 const tm=Object.assign({},h,{vx:0,wt:0,grabbed:false,thrown:false,flee:0,say:null,puff:0}),own={fed:false};h.dead=true;h.grabbed=false;P.gr=null;P.gc=.45;
 const b={x:h.x,y:h.y-4,vx:0,vy:0,rot:0,vr:0,part:'cocoon',dir:h.dir,tm,own,rest:false,age:0,held:false,vic:h.nm,ph:Math.random()*6,mt:2+Math.random()*4};
 stickCocoon(b);gibs.push(b);stat('cocoons');FS.coc++;tutEv('cocoon');if(ac){sfx.squelch(1.2);sfx.whimper(h.fem)}
 for(let i=0;i<26;i++){const a=Math.random()*6.28,s=20+Math.random()*60;parts.push({x:b.x,y:b.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.7,c:i%2?'#7a0c20':'#c43a4a',sz:1,st:1})}
 msg='COCOONED · STORED FOR LATER';msgT=1.6}
function stickCocoon(b){for(let d=0;d<46;d+=2)if(solidAt(b.x,b.y-d-8)){b.y=(Math.floor((b.y-d-8)/T)+1)*T+9;b.rest=true;b.hang=true;b.rot=0;return}
 for(const s of[-1,1])for(let d=0;d<16;d++)if(solidAt(b.x+s*(d+5),b.y)){b.x+=s*d;b.rest=true;b.wall=s;b.rot=0;return}}
function drawCocoon(b){const t=time+b.ph,tw=Math.sin(t*7)*(Math.sin(t*1.3)>.6?1:0),x=b.x,y=b.y;g.save();g.translate(x,y);if(!b.hang&&!b.wall&&!b.held)g.rotate(b.rot);
 if(b.hang){g.strokeStyle='#5a0a16';g.lineWidth=1;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*2,-6);g.lineTo(i*4,-10);g.stroke()}}
 if(b.wall){g.strokeStyle='#5a0a16';g.lineWidth=1;g.beginPath();g.moveTo(b.wall*4,-3);g.lineTo(b.wall*7,-5);g.moveTo(b.wall*4,3);g.lineTo(b.wall*7,5);g.stroke()}
 g.scale(1+tw*.06,1-tw*.04);const q=g.createLinearGradient(-5,0,5,0);q.addColorStop(0,'#4a0612');q.addColorStop(.45,'#a3243a');q.addColorStop(1,'#3a040e');g.fillStyle=q;g.beginPath();g.ellipse(0,0,4.6,7.4,0,0,7);g.fill();
 g.fillStyle='rgba(255,190,200,.28)';g.beginPath();g.ellipse(-1.6,-2.6,1.2,3,-.3,0,7);g.fill();
 g.strokeStyle='#2a0208';g.lineWidth=.6;g.beginPath();g.moveTo(-4,-3);g.quadraticCurveTo(0,-1,4,-4);g.moveTo(-4,2);g.quadraticCurveTo(0,4,4,1);g.stroke();
 const fc=b.tm.skin||'#c9a48a';g.globalAlpha=.55;g.fillStyle=fc;g.beginPath();g.arc(tw*.6,-3.5,1.6,0,7);g.fill();g.fillRect(-2+tw,1,1,2);g.globalAlpha=1;g.fillStyle='#1a0206';g.fillRect(-.5+tw*.6,-3,1,.6);g.restore();
 b.mt-=1/60;if(b.mt<=0){b.mt=4+Math.random()*6;if(Math.abs(wd(b.x,P.x))<180){b.mm=1.4;b.mtx=pick(['mmph!','mmmh...','hmmf!']);if(ac&&Math.random()<.5)sfx.whimper(b.tm.fem)}}
 if(b.mm>0){b.mm-=1/60;txt(b.mtx||'mmph!',x,y-16,'rgba(255,200,200,.7)',8)}}
// ---------- per frame ----------
function updStealth(dt){LURE.cd-=dt;HID.out-=dt;for(let i=LURE.fx.length-1;i>=0;i--){const f=LURE.fx[i];f.t+=dt;if(f.t>1.4)LURE.fx.splice(i,1)}
 if(LURE.down&&time-LURE.down>.45&&P.voice&&!LURE.tick){LURE.tick=1;if(ac)tone(300,.05,'sine',.05)}if(!LURE.down)LURE.tick=0;
 updAmbush();
 for(const h of hum){if(h.dead)continue;if(h.panic>0){h.panic-=dt;h.flee=Math.max(h.flee,.4);if(Math.random()<dt*1.4)h.dir*=-1}
  if('gaf'.includes(h.t)&&!h.fl&&(ALARM.lvl>0||h.alert>0)&&darkAt(h.x,h.y-6))h.fl=1}}
function drawStealthWorld(){
 if(AMB&&!AMB.dead&&state==='play'&&!P.gr){const x=Math.round(AMB.x),y=Math.round(AMB.y)-27,b=Math.sin(time*6)*1.5;g.strokeStyle='rgba(255,60,80,.45)';g.lineWidth=1;g.setLineDash([2,3]);g.beginPath();g.moveTo(P.x,P.y+P.R*.6);g.lineTo(x,y-7);g.stroke();g.setLineDash([]);
  g.fillStyle='#ff3b4e';g.beginPath();g.moveTo(x-5,y-6+b);g.lineTo(x+5,y-6+b);g.lineTo(x,y+b);g.fill();g.fillStyle='#ffd0d6';g.fillRect(x-1,y-5+b,2,2);glowPts.push([x,y-3+b,12,'rgba(255,50,70,.6)'])}
 if(P.mode==='hide'&&HID.tg&&!HID.tg.dead){const h=HID.tg;txt('▼',h.x,h.y-30,'#ff3b4e',8)}
 for(const f of LURE.fx){const k=f.t/1.4,a=Math.max(0,1-k);if(f.k==='knock'){g.strokeStyle='rgba(255,230,180,'+a*.7+')';g.lineWidth=1;for(let i=0;i<3;i++){const r=4+((f.t*40+i*8)%24);g.beginPath();g.arc(f.x,f.y,r,0,7);g.stroke()}if(f.t<.6)txt('KNOCK',f.x,f.y-16,'rgba(255,230,180,'+a+')',8)}
  else{g.strokeStyle='rgba(255,90,110,'+a*.7+')';g.lineWidth=1.5;g.beginPath();g.arc(f.x,f.y,6+f.t*70,0,7);g.stroke();txt(f.s,f.x,f.y-18-f.t*6,'rgba(255,140,150,'+a+')',9)}}}
// flashlight beams and camera cones, drawn additively over the darkness
function drawCones(){g.globalCompositeOperation='lighter';
 for(const h of hum){if(h.dead||!h.fl||h===P.host||h.grabbed||h.stun>0)continue;const ox=h.x+h.dir*4,oy=h.y-6,a=h.dir>0?0:Math.PI,R=150,q=g.createRadialGradient(ox,oy,2,ox,oy,R);
  q.addColorStop(0,'rgba(255,245,205,.36)');q.addColorStop(1,'rgba(255,245,205,0)');g.fillStyle=q;g.beginPath();g.moveTo(ox,oy);g.arc(ox,oy,R,a-.42+Math.sin(time*2+h.x)*.05,a+.42+Math.sin(time*2+h.x)*.05);g.closePath();g.fill()}
 for(const c of CAMS){if(c.dead)continue;const R=c.spot>0?140:124,q=g.createRadialGradient(c.x,c.y,1,c.x,c.y,R);q.addColorStop(0,c.spot>0?'rgba(255,60,60,.34)':'rgba(255,210,120,.07)');q.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=q;g.beginPath();g.moveTo(c.x,c.y);g.arc(c.x,c.y,R,c.a-.36,c.a+.36);g.closePath();g.fill()}
 g.globalCompositeOperation='source-over'}
// ---------- hooks into existing systems ----------
{const _md=markDeath;markDeath=function(h,k){if(h&&h.silent)return{id:++RID,x:h.x,y:h.y,k:'none',nm:''};return _md(h,k)}}
{const _eat=eat;eat=function(h){if(h&&!h.dead){P.voice={nm:h.nm,fem:h.fem,t:h.t};FS.eaten++;deathHook(h,'eat')}return _eat(h)}}
{const _kill=kill;kill=function(h,nb){if(h&&!h.dead){FS.kills++;deathHook(h,'kill')}return _kill(h,nb)}}
{const _wh=worldHit;worldHit=function(x,y,amt,r){_wh(x,y,amt,r);breakAt(x,y,(r||8)+3,amt)}}
