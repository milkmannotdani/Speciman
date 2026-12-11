// ---------- the intro film (Solo) ----------
// How the specimen began: a white-haired, red-eyed boy taken off the street in
// the rain, experimented on for years, until his anger tore the lab apart.
// Painted at 240x144, posterized and dithered like the possession close-up,
// scaled 2x. Click or press a key to skip.
const IW=240,IH=144;let ICV=null,IG=null;
const INTRO=[['street',5.5,'He was never like the other kids.'],['grab',6,'So they came for him in the rain.'],['van',4.5,'No one came looking.'],
 ['lab',8.5,'Subject 0. Test after test. Year after year.'],['anger',5.5,'But every test made him angrier.'],['break',7,'And anger was all it took.']];
const IN={t:0,ev:{},rain:null};
let FILM={list:null,onEnd:null,card:''};
function playFilm(list,onEnd,card){if(!ICV){ICV=document.createElement('canvas');ICV.width=IW;ICV.height=IH;IG=ICV.getContext('2d')}FILM={list,onEnd,card:card||''};IN.t=0;IN.ev={};state='intro';if(['street','manhole','roofs','shadow'].includes(list[0][0]))startRain()}
const introLen=()=>(FILM.list||INTRO).reduce((a,s)=>a+s[1],0);
function startIntro(){playFilm(INTRO,()=>{for(const k in UP)UP[k]=0;total=0;WI.planet=0;newRun();load(0,4);state='play';saveRun()})}
function endIntro(){stopRain();try{speechSynthesis.cancel()}catch(_){}if(state!=='intro')return;const f=FILM.onEnd;FILM.onEnd=null;state='play';if(f)f()}
function skipIntro(){if(IN.t>.4){endIntro();return true}return false}
function introScene(){const Ls=FILM.list||INTRO;let t=IN.t;for(let i=0;i<Ls.length;i++){if(t<Ls[i][1])return{i,k:Ls[i][0],u:t,d:Ls[i][1],cap:Ls[i][2]};t-=Ls[i][1]}return null}
function startRain(){if(!ac||IN.rain)return;try{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),gn=ac.createGain();s.buffer=AU.nb;s.loop=true;f.type='highpass';f.frequency.value=2400;gn.gain.value=.05;s.connect(f).connect(gn).connect(out(.3));s.start();IN.rain={s,gn}}catch(e){}}
function stopRain(){if(!IN.rain)return;try{IN.rain.gn.gain.setTargetAtTime(0,ac.currentTime,.3);IN.rain.s.stop(ac.currentTime+1.5)}catch(e){}IN.rain=null}
function updIntro(dt){IN.t+=dt;const S=introScene();if(!S){endIntro();return}const e=IN.ev,at=(k,tt,f)=>{if(S.u>=tt&&!e[S.k+k]){e[S.k+k]=1;if(ac)f()}};
 if(typeof ISFX!=='undefined'&&ISFX[S.k])ISFX[S.k](S,at);
 if(S.k==='street'){for(let i=0;i<10;i++)at('f'+i,.4+i*.5,()=>nz(now(),.06,.08,'lowpass',500,120,1,.2))}
 if(S.k==='grab'){at('st',.9,()=>{nz(now(),.4,.2,'lowpass',300,80,1,.5)});for(const[k,tt]of[[1,2.2],[2,2.65],[3,3.1]])at('h'+k,tt,()=>{sfx.thud();shake=4});at('fall',3.4,()=>{crunch(now(),2,.2)});at('door',4.6,()=>sfx.door())}
 if(S.k==='van'){at('eng',0,()=>{osc(now(),4.4,.12,'sawtooth',48,42,.3,.3,160);osc(now(),4.4,.06,'sawtooth',72,64,.3,.3,200)});at('gate',3,()=>sfx.door())}
 if(S.k==='lab'){if(e.rainOff!==1){e.rainOff=1;stopRain()}for(let i=0;i<10;i++)at('b'+i,.3+i*.8,()=>osc(now(),.08,.05,'sine',1320,1320,.2,.005));for(let i=0;i<4;i++)at('i'+i,1.2+i*1.9,()=>sfx.inject())}
 if(S.k==='anger'){for(let i=0;i<14;i++){const tt=Math.max(.2,i*(.5-i*.022)+.2);at('hb'+i,tt,()=>{osc(now(),.13,.45,'sine',62,40,.1);osc(now()+.15,.11,.32,'sine',57,38,.1)})}at('gr',3.6,()=>gurgle(now(),1.6,.25,300,20))}
 if(S.k==='break'){at('snap',.5,()=>{for(let k=0;k<4;k++)nz(now()+k*.06,.05,.35,'highpass',2500,0,1,.3);sfx.clang(false)});at('burst',.9,()=>{sfx.burst();shake=8});at('roar',1.6,()=>sfx.roar());
  at('glass',2.2,()=>{nz(now(),.8,.5,'highpass',3000,1500,1,.6);for(let k=0;k<8;k++)nz(now()+Math.random()*.4,.03,.2,'highpass',5000,0,1,.4)});at('alarm',1.2,()=>{for(let k=0;k<4;k++)osc(now()+k*.6,.55,.08,'square',700,980,.5,.02,1600)});at('end',5.2,()=>sfx.clear())}}
// ---------- low-res drawing helpers ----------
const ir=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function iRain(c,t,a){c.strokeStyle='rgba(170,190,220,'+(a||.35)+')';c.lineWidth=.6;c.beginPath();for(let i=0;i<150;i++){const x=((hash(i,3)*IW*1.3+t*60*(1+hash(i,4)))%(IW*1.3))-20,y=((hash(i,5)*IH+t*(180+hash(i,6)*80))%(IH+10))-5;c.moveTo(x,y);c.lineTo(x-2,y+6)}c.stroke()}
function iCity(c,t,dark){const q=c.createLinearGradient(0,0,0,IH);q.addColorStop(0,'#04060c');q.addColorStop(1,dark?'#0a0c14':'#141a2a');c.fillStyle=q;c.fillRect(0,0,IW,IH);
 let x=-10;for(let k=0;x<IW;k++){const w=18+hash(k,1)*26|0,h=40+hash(k,2)*60|0;ir(c,x,108-h,w,h,'#0b0e16');for(let wy=108-h+4;wy<104;wy+=6)for(let wx=x+3;wx<x+w-3;wx+=5)if(hash(wx,wy)<(dark?.04:.1))ir(c,wx,wy,2,2,'rgba(230,190,110,.6)');x+=w+2}
 ir(c,0,108,IW,36,'#101218');for(let i=0;i<IW;i+=16)ir(c,i+((t*0)|0),124,8,1,'rgba(200,200,180,.25)')}
function iLamp(c,x){ir(c,x,52,2,56,'#22262c');ir(c,x,52,10,2,'#22262c');ir(c,x+6,54,6,2,'#fff1cc');const q=c.createLinearGradient(0,54,0,110);q.addColorStop(0,'rgba(255,230,170,.35)');q.addColorStop(1,'rgba(255,230,170,.06)');c.fillStyle=q;c.beginPath();c.moveTo(x+7,55);c.lineTo(x-14,110);c.lineTo(x+30,110);c.fill();
 const r=c.createRadialGradient(x+9,110,1,x+9,112,26);r.addColorStop(0,'rgba(255,230,170,.25)');r.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=r;c.fillRect(x-20,100,60,24)}
function iGlow(c,x,y,r,col){const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)}
// the boy: feet at (x,y). o.walk phase, o.dir, o.glow (eye glow), o.down (lying), o.veins 0..1
function iBoy(c,x,y,o){o=o||{};c.save();c.translate(x,y);if(o.down){c.rotate(-Math.PI/2*o.down);c.translate(0,0)}c.scale(o.dir||1,1);
 const s=o.walk!=null?Math.sin(o.walk):0,sk='#f1dfd6',hood='#34394a',hoodD='#252a38';
 c.strokeStyle='#1c1e26';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(0,-8);c.lineTo(-s*2.5,-1);c.moveTo(0,-8);c.lineTo(s*2.5,-1);c.stroke();ir(c,-s*2.5-1,-1.4,3,1.4,'#d8d8d8');ir(c,s*2.5-1,-1.4,3,1.4,'#d8d8d8');
 c.fillStyle=hoodD;c.beginPath();c.moveTo(-3.2,-16);c.lineTo(3.2,-16);c.lineTo(3.4,-7.5);c.lineTo(-3.4,-7.5);c.fill();c.fillStyle=hood;c.fillRect(-.6,-16,3.8,8.5);
 c.strokeStyle=hoodD;c.lineWidth=1.8;c.beginPath();c.moveTo(.5,-15);c.lineTo(1.5+s,-10);c.lineTo(2.5+s,-8.5);c.stroke();ir(c,2+s,-9,1.4,1.4,sk);
 if(o.veins>0){c.strokeStyle='rgba(220,20,40,'+o.veins+')';c.lineWidth=.6;c.beginPath();c.moveTo(-2,-15);c.lineTo(-1,-11);c.lineTo(-2.5,-8);c.moveTo(2,-14);c.lineTo(1,-10);c.stroke()}
 c.fillStyle=sk;c.beginPath();c.arc(.4,-19.5,3.8,0,7);c.fill();c.fillStyle='#d4bfb4';c.beginPath();c.arc(-.8,-19.3,3.2,Math.PI*.5,Math.PI*1.5);c.fill();
 c.fillStyle='#eef1f6';c.beginPath();c.arc(.2,-20.6,4.1,Math.PI*.85,Math.PI*2.05);c.fill();for(let i=0;i<5;i++){c.beginPath();c.moveTo(-3.6+i*1.6,-22.5);c.lineTo(-4.6+i*1.6+(o.rise||0)*(i-2)*.6,-25.6-(o.rise||0)*2-hash(i,2)*1.4);c.lineTo(-2.4+i*1.6,-23);c.fill()}
 c.fillRect(-4.2,-21,2.2,4);ir(c,1.8,-20.2,1.4,1.2,o.glow>0?'#ff2a3a':'#a8323c');if(o.glow>0)iGlow(c,2.5,-19.6,3+o.glow*4,'rgba(255,40,60,'+(.5*o.glow)+')');c.restore()}
function iMan(c,x,y,o){o=o||{};c.save();c.translate(x,y);c.scale(o.dir||1,1);const s=o.walk!=null?Math.sin(o.walk):0,col='#0c0e12',hi='#1e232b';
 c.strokeStyle=col;c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,-14);c.lineTo(-s*3,-1);c.moveTo(0,-14);c.lineTo(s*3,-1);c.stroke();
 c.fillStyle=col;c.beginPath();c.moveTo(-4.5,-28);c.lineTo(4.5,-28);c.lineTo(4,-13);c.lineTo(-4,-13);c.fill();ir(c,1,-28,3,15,hi);
 c.beginPath();c.arc(0,-31.5,3.8,0,7);c.fill();ir(c,.5,-32.4,3.6,1.4,'rgba(120,220,255,.85)');
 const ra=o.raise||0,ax=Math.cos(-.4-ra*2.2)*8,ay=Math.sin(-.4-ra*2.2)*8;c.strokeStyle=col;c.lineWidth=2.6;c.beginPath();c.moveTo(1,-26);c.lineTo(1+ax*.6,-26-ay*-.6+ (ra?-4*ra:4));c.lineTo(1+ax,-26+ay);c.stroke();
 if(o.baton){c.strokeStyle='#3a3f48';c.lineWidth=1.4;c.beginPath();c.moveTo(1+ax,-26+ay);c.lineTo(1+ax+Math.cos(-1.2-ra*2)*9,-26+ay+Math.sin(-1.2-ra*2)*9);c.stroke()}c.restore()}
function iSci(c,x,y,o){o=o||{};c.save();c.translate(x,y);c.scale(o.dir||1,1);const s=o.walk!=null?Math.sin(o.walk):0;
 c.strokeStyle='#22262e';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,-12);c.lineTo(-s*3,-1);c.moveTo(0,-12);c.lineTo(s*3,-1);c.stroke();
 c.fillStyle='#cfd8de';c.beginPath();c.moveTo(-4.5,-26);c.lineTo(4.5,-26);c.lineTo(5.5,-9);c.lineTo(-5.5,-9);c.fill();ir(c,-4.5,-26,3,17,'#a9b6bf');
 c.fillStyle='#e3bfa6';c.beginPath();c.arc(0,-29.5,3.6,0,7);c.fill();ir(c,-.5,-29,4.3,3,'#9ec8d8');ir(c,.8,-31,3.4,1.4,'#20303a');ir(c,-3.6,-33.4,7,2.4,'#7fa8b8');
 const ra=o.arm||0;c.strokeStyle='#cfd8de';c.lineWidth=2.4;c.beginPath();c.moveTo(1,-23);c.lineTo(5+ra*3,-18-ra*3);c.stroke();if(o.syr){ir(c,5+ra*3,-20-ra*3,6,1.6,'#e8eef2');ir(c,6+ra*3,-19.8-ra*3,3,1.2,'#e2485a')}c.restore()}
function iTent(c,x0,y0,x1,y1,w,t,ph){const n=14,dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,pts=[];for(let i=0;i<=n;i++){const s=i/n,wv=Math.sin(s*Math.PI)*Math.sin(t*8+ph+s*6)*4;pts.push([x0+dx*s+nx*wv,y0+dy*s+ny*wv])}fTent(c,pts,w,ph%2)}
// ---------- the scenes ----------
const ISC={
 street(c,u){iCity(c,u);iLamp(c,150);const x=30+u*17;iBoy(c,x,112,{walk:u*7,glow:.5});ir(c,x-4,113,9,1,'rgba(255,40,60,.15)');iRain(c,u)},
 grab(c,u){iCity(c,u+5,true);iLamp(c,150);
  ir(c,170,82,58,26,'#c9ccd0');ir(c,170,82,58,3,'#e8eaec');ir(c,214,86,12,10,'#1a2230');ir(c,174,88,20,12,'#9aa0a6');c.strokeStyle='#c42a2a';c.lineWidth=1.4;c.beginPath();c.arc(198,95,4,0,7);c.stroke();c.beginPath();c.moveTo(196,92);c.lineTo(200,98);c.moveTo(200,92);c.lineTo(196,98);c.stroke();
  ir(c,176,106,8,4,'#0b0b0b');ir(c,214,106,8,4,'#0b0b0b');if(u>4.4){ir(c,170,84,16,22,'#0a0c10')}
  const bx=124,down=Math.min(1,Math.max(0,(u-3.2)/.35)),lift=Math.max(0,(u-4))/1.5;
  const mx=[Math.min(100,40+u*30),Math.max(146,220-u*40),Math.min(116,10+u*36)];const raise=k=>{const tt=[2.05,2.5,2.95][k];return u>tt-.3&&u<tt+.1?Math.min(1,(u-tt+.3)/.3):0};
  if(lift>0){const lx=bx+lift*50,ly=112-lift*8;iMan(c,lx-8,112,{walk:u*8,dir:1});iMan(c,lx+12,112,{walk:u*8+2,dir:1});iBoy(c,lx,ly-6,{down:1,glow:.1})}
  else{iMan(c,mx[0],112,{walk:u<1.6?u*8:null,dir:1,baton:1,raise:raise(0)});iMan(c,mx[1],112,{walk:u<1.6?u*8:null,dir:-1,baton:1,raise:raise(1)});iMan(c,mx[2],112,{walk:u<1.6?u*8:null,dir:1,raise:raise(2)});
   iBoy(c,bx,112,{glow:u<2?.6:.2,down:down,dir:u<1?1:-1})}
  iRain(c,u,.3);for(const tt of[2.2,2.65,3.1])if(u>tt&&u<tt+.07){c.fillStyle='rgba(255,255,255,.75)';c.fillRect(0,0,IW,IH)}},
 van(c,u){if(u<3){const q=c.createLinearGradient(0,0,0,IH);q.addColorStop(0,'#03050a');q.addColorStop(1,'#0c1018');c.fillStyle=q;c.fillRect(0,0,IW,IH);
   for(let i=0;i<5;i++){const x=((i*70-u*90)%350+350)%350-60;ir(c,x,60,3,50,'#14181e');ir(c,x,60,14,2,'#14181e');iGlow(c,x+12,62,16,'rgba(255,200,120,.2)')}
   ir(c,0,110,IW,34,'#111317');for(let i=0;i<10;i++){const x=((i*40-u*220)%400+400)%400-40;ir(c,x,124,18,1.5,'rgba(230,220,160,.45)')}
   const vx=80+Math.sin(u*9)*.5;ir(c,vx,86,60,22,'#c9ccd0');ir(c,vx+46,90,12,9,'#1a2230');ir(c,vx,86,60,2,'#e8eaec');ir(c,vx+8,104,8,5,'#0b0b0b');ir(c,vx+44,104,8,5,'#0b0b0b');ir(c,vx+59,98,2,3,'#ffe9a8');
   c.fillStyle='rgba(255,240,190,.18)';c.beginPath();c.moveTo(vx+60,99);c.lineTo(IW,88);c.lineTo(IW,114);c.fill();iRain(c,u,.3)}
  else{const k=u-3;const q=c.createLinearGradient(0,0,0,IH);q.addColorStop(0,'#03050a');q.addColorStop(1,'#0e121a');c.fillStyle=q;c.fillRect(0,0,IW,IH);
   ir(c,40,40,160,70,'#161a22');for(let y=48;y<104;y+=10)for(let x=48;x<196;x+=12)ir(c,x,y,6,3,hash(x,y)<.2?'rgba(140,220,200,.45)':'#0b0e14');ir(c,100,80,40,30,'#0a0c10');ir(c,100,80+k*20,40,30-k*20,'#2a3038');
   for(const sx of[50,190]){c.fillStyle='rgba(220,240,255,.12)';c.beginPath();c.moveTo(sx,40);c.lineTo(sx-30+Math.sin(u*1.3+sx)*40,0);c.lineTo(sx+30+Math.sin(u*1.3+sx)*40,0);c.fill()}
   ir(c,0,110,IW,34,'#0d0f13');ir(c,108,74,24,4,'#c42a2a');iGlow(c,120,76,14,'rgba(255,40,50,.3)');iRain(c,u,.25)}},
 lab(c,u){const day=Math.floor(Math.min(1,u/8)*730)+1,cyc=(u*1.6)%1,dim=.85+.15*Math.sin(u*20);
  const q=c.createLinearGradient(0,0,0,IH);q.addColorStop(0,'#141a20');q.addColorStop(1,'#0a0d10');c.fillStyle=q;c.fillRect(0,0,IW,IH);
  for(let x=0;x<IW;x+=24)ir(c,x,0,1,IH,'rgba(255,255,255,.03)');ir(c,0,112,IW,32,'#0c0f12');ir(c,0,112,IW,1,'#3a434c');
  ir(c,20,46,30,22,'#14191e');ir(c,22,48,26,16,'#0b3533');c.strokeStyle='#43e3cb';c.lineWidth=.8;c.beginPath();for(let x=0;x<26;x++){const ph=(x+u*30)%26,spike=ph>12&&ph<15?(ph-12)*4*(ph<13.5?-1:1):0;c.lineTo(22+x,56+spike)}c.stroke();
  ir(c,196,30,2,80,'#4a525a');ir(c,192,30,10,2,'#4a525a');ir(c,193,33,6,12,'rgba(200,30,40,.7)');c.strokeStyle='rgba(200,30,40,.6)';c.lineWidth=.7;c.beginPath();c.moveTo(196,45);c.quadraticCurveTo(170,70,140,92);c.stroke();
  ir(c,80,96,80,4,'#8a929a');ir(c,86,100,3,12,'#4a525a');ir(c,152,100,3,12,'#4a525a');ir(c,84,94,72,2,'#d8dee2');
  const vein=Math.min(1,u/7);c.save();c.translate(100,94);c.rotate(-Math.PI/2);iBoy(c,0,0,{glow:.2+vein*.4,veins:vein});c.restore();for(const sx of[96,122,140])ir(c,sx,90,2,6,'#5a463a');
  c.fillStyle='rgba(255,250,230,'+(.16*dim)+')';c.beginPath();c.moveTo(112,20);c.lineTo(70,96);c.lineTo(160,96);c.fill();ir(c,104,14,18,6,'#3a434c');ir(c,106,20,14,2,'#fff8e0');
  const sy=Math.max(0,Math.sin(u*3.3))*10;ir(c,126,22,2,40+sy,'#5a636c');ir(c,124,60+sy,6,8,'#8a929a');ir(c,126,68+sy,2,8,'#e8eef2');ir(c,125.5,70+sy,3,4,'#e2485a');
  iSci(c,72,112,{dir:1,arm:Math.sin(u*2)*.5+.5,syr:1});iSci(c,176,112,{dir:-1,walk:u*2});if(cyc<.08){c.fillStyle='rgba(0,0,0,.4)';c.fillRect(0,0,IW,IH)}
  IN.lab={day,test:Math.floor(Math.pow(Math.min(1,u/8),1.6)*1485)+1}},
 anger(c,u){const k=Math.min(1,u/4.5),pulse=Math.pow(Math.max(0,Math.sin(u*(4+u*2.4))),6)*k;
  c.fillStyle='#07070a';c.fillRect(0,0,IW,IH);iGlow(c,120,72,110,'rgba(180,0,20,'+(.15+.35*pulse)+')');
  const cx=120+(Math.random()-.5)*k*2,cy=72+(Math.random()-.5)*k*2;
  c.fillStyle='#d9dde6';c.beginPath();c.ellipse(cx,cy-6,47,44,0,0,7);c.fill();c.fillStyle='#eef1f6';for(let i=0;i<14;i++){const a=Math.PI*(1.05+i/13*.9),r1=40,r2=58+hash(i,3)*12+k*10*Math.sin(u*6+i);c.beginPath();c.moveTo(cx+Math.cos(a-.15)*r1,cy-6+Math.sin(a-.15)*r1);c.lineTo(cx+Math.cos(a)*r2,cy-6+Math.sin(a)*r2-k*6);c.lineTo(cx+Math.cos(a+.15)*r1,cy-6+Math.sin(a+.15)*r1);c.fill()}
  const hg=c.createRadialGradient(cx-12,cy-10,4,cx,cy+6,50);hg.addColorStop(0,'#fff4ee');hg.addColorStop(.55,'#ecd8ce');hg.addColorStop(1,'#a89088');c.fillStyle=hg;c.beginPath();c.ellipse(cx,cy+4,40,42,0,0,7);c.fill();
  c.fillStyle='rgba(230,140,140,.18)';c.beginPath();c.ellipse(cx-22,cy+16,7,4,0,0,7);c.ellipse(cx+22,cy+16,7,4,0,0,7);c.fill();
  c.fillStyle='#eef1f6';c.beginPath();c.moveTo(cx-44,cy+6);c.quadraticCurveTo(cx-46,cy-44,cx,cy-46);c.quadraticCurveTo(cx+46,cy-44,cx+44,cy+6);
  for(let i=0;i<=12;i++){const x=cx+44-i*88/12,dep=i%2?(cy-6-hash(i,9)*8+k*2*Math.sin(u*7+i)):(cy-22+hash(9,i)*4);c.lineTo(x,dep)}c.closePath();c.fill();
  c.fillStyle='rgba(150,160,180,.35)';for(let i=0;i<10;i++){c.fillRect(cx-34+i*7.5,cy-36+hash(i,4)*6,1,10+hash(4,i)*8)}c.fillStyle='rgba(255,255,255,.5)';c.fillRect(cx-20,cy-40,14,2);
  if(k>.25){c.strokeStyle='rgba(170,0,25,'+Math.min(.85,(k-.25)*1.4)+')';c.lineWidth=1;for(const sd of[-1,1])for(let j=0;j<4;j++){let x=cx+sd*16,y=cy+2,a=(sd>0?0:Math.PI)+(j-1.5)*.7;c.beginPath();c.moveTo(x,y);for(let s=0;s<10*k;s++){a+=Math.sin(s*1.3+j)*.4;x+=Math.cos(a)*2.4;y+=Math.sin(a)*2.4;c.lineTo(x,y)}c.stroke()}}
  for(const sd of[-1,1]){const ex=cx+sd*16,ey=cy+2,eh=u<1.2?2.5:5+k*1.5;c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(ex,ey,11,eh+3,0,0,7);c.fill();c.save();c.beginPath();c.ellipse(ex,ey,9,eh,0,0,7);c.clip();ir(c,ex-9,ey-8,18,16,'#f0e6e0');
   const og=c.createRadialGradient(ex,ey,0,ex,ey,5);og.addColorStop(0,'#ffd0d0');og.addColorStop(.4,'#ff2a3a');og.addColorStop(1,'#6a0010');c.fillStyle=og;c.beginPath();c.arc(ex,ey,4.6,0,7);c.fill();ir(c,ex-.6,ey-4*(1-k*.4),1.2,8*(1-k*.4),'#140003');ir(c,ex-2.6,ey-2.4,1.2,1.2,'#fff');c.restore();
   c.strokeStyle='#6a5a58';c.lineWidth=1.4;c.beginPath();c.ellipse(ex,ey,9,eh,0,Math.PI*1.05,Math.PI*1.95);c.stroke();if(k>.3)iGlow(c,ex,ey,8+k*10,'rgba(255,40,60,'+(.35*k)+')');
   c.fillStyle='#d8dce2';c.save();c.translate(ex,ey-11);c.rotate(sd*(-.15-k*.45));c.fillRect(-9,-1.5,18,3);c.restore()}
  if(u<2.6){c.fillStyle='rgba(200,230,255,.55)';for(const sd of[-1,1]){const ty=cy+8+((u*16)%24);c.fillRect(cx+sd*20,cy+8,1.2,ty-cy-8);c.fillRect(cx+sd*20-.4,ty,2,2)}}
  ir(c,cx-1,cy+10,3,8,'rgba(0,0,0,.1)');ir(c,cx-3,cy+18,2,1.2,'#a07a78');ir(c,cx+2,cy+18,2,1.2,'#a07a78');
  if(k<.6){ir(c,cx-8,cy+30,16,1.6,'#9a6a6a')}else{ir(c,cx-11,cy+28,22,6,'#5a1018');ir(c,cx-10,cy+28,20,2,'#f0ece4');ir(c,cx-10,cy+32,20,2,'#f0ece4');for(let x=-10;x<10;x+=2.5)ir(c,cx+x,cy+28,.5,6,'rgba(0,0,0,.4)')}},
 break(c,u){const k=Math.min(1,u/4),al=(Math.sin(u*9)+1)/2;
  const q=c.createLinearGradient(0,0,0,IH);q.addColorStop(0,'#1a0c10');q.addColorStop(1,'#08090c');c.fillStyle=q;c.fillRect(0,0,IW,IH);ir(c,0,112,IW,32,'#0c0f12');
  ir(c,160,30,70,50,'#0e161c');if(u<2.2){ir(c,162,32,66,46,'rgba(120,170,200,.18)')}else for(let i=0;i<20;i++){const a=hash(i,4)*6.28,d=(u-2.2)*60*hash(4,i);ir(c,195+Math.cos(a)*d,55+Math.sin(a)*d+ (u-2.2)**2*30,2,1,'rgba(200,230,255,.7)')}
  ir(c,20,46,30,22,'#14191e');ir(c,22,48,26,16,u>1.4?'#2a0608':'#0b3533');if(u>1.4&&Math.random()<.4)for(let i=0;i<4;i++)ir(c,35+(Math.random()-.5)*20,56+(Math.random()-.5)*14,1,1,'#ffd080');
  ir(c,80,96,80,4,'#8a929a');ir(c,86,100,3,12,'#4a525a');ir(c,152,100,3,12,'#4a525a');
  const bx=120,by=96,sit=Math.min(1,u/.5);c.save();c.translate(bx-6+sit*6,by);c.rotate(-Math.PI/2*(1-sit));iBoy(c,0,0,{glow:1,veins:1,rise:k});c.restore();
  if(u>.5&&u<1.6)for(let i=0;i<6;i++){const s=(u-.5)*80;ir(c,bx+(i%2?1:-1)*s*hash(i,7),by-10-s*.5*hash(7,i)+(u-.5)**2*60,2,1,'#3a3f48')}
  if(u>.8){const g2=Math.min(1,(u-.8)/1.4);for(let i=0;i<7;i++){const a=-Math.PI*.95+i/6*Math.PI*.9,L=(30+hash(i,2)*60)*g2,ex=bx+Math.cos(a)*L*1.4,ey=by-14+Math.sin(a)*L;iTent(c,bx,by-14,ex,ey,3+4*g2,u,i)}}
  if(u>2.8){const m=Math.min(1,(u-2.8)/1.2),R=6+m*30;
   for(let i=0;i<9;i++){const a=i*2.4+u,d=R*.45;const lx=bx+Math.cos(a)*d,ly=by-16+Math.sin(a)*d*.8,rr=R*.45;const g3=c.createRadialGradient(lx-rr*.3,ly-rr*.4,1,lx,ly,rr);g3.addColorStop(0,'#e2485a');g3.addColorStop(.5,'#a3162d');g3.addColorStop(1,'#4a0712');c.fillStyle=g3;c.beginPath();c.arc(lx,ly,rr,0,7);c.fill()}
   for(let i=0;i<6;i++){const a=i/6*6.28+.4,ex=bx-6+Math.cos(a)*R*.3,ey=by-22+Math.sin(a)*R*.25,er=i?1.6+m:2.6+m*2;iGlow(c,ex,ey,er*3,'rgba(255,140,30,.35)');const og=c.createRadialGradient(ex,ey,0,ex,ey,er);og.addColorStop(0,'#ffe07a');og.addColorStop(.6,'#ff9a1c');og.addColorStop(1,'#9a3200');c.fillStyle=og;c.beginPath();c.arc(ex,ey,er,0,7);c.fill();ir(c,ex-.4,ey-er*.7,.8,er*1.4,'#140100')}}
  const fl=Math.min(1,Math.max(0,(u-1.6)*2));iSci(c,52-fl*40,112,{dir:-1,walk:fl?u*10:null});iSci(c,186+fl*50,112,{dir:1,walk:fl?u*10:null});
  c.fillStyle='rgba(255,20,40,'+(.12+.18*al)+')';c.fillRect(0,0,IW,IH);if(u>.85&&u<.95){c.fillStyle='rgba(255,220,220,.7)';c.fillRect(0,0,IW,IH)}
  if(u>5.2){c.fillStyle='rgba(0,0,0,'+Math.min(1,(u-5.2)/.6)+')';c.fillRect(0,0,IW,IH)}}};
function drawIntro(){const S=introScene();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);if(!S)return;
 const c=IG;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;ISC[S.k](c,S.u);
 const im=c.getImageData(0,0,IW,IH),d=im.data,lv=12,st=255/lv,mem=S.k.startsWith('mem');for(let y=0;y<IH;y++)for(let x=0;x<IW;x++){const i=(y*IW+x)*4,th=(BAYER[(y&3)*4+(x&3)]/16-.5)*st*.7;if(mem){const l=d[i]*.3+d[i+1]*.59+d[i+2]*.11;d[i]=Math.min(255,l*1.15+18);d[i+1]=l*.95+6;d[i+2]=l*.7}for(let q=0;q<3;q++)d[i+q]=Math.max(0,Math.min(255,Math.round((d[i+q]+th)/st)*st))}c.putImageData(im,0,0);
 const fin=Math.min(1,S.u/.4),fout=Math.min(1,(S.d-S.u)/.35),sx=shake?(Math.random()-.5)*shake:0;shake=Math.max(0,shake-.5);g.imageSmoothingEnabled=false;g.globalAlpha=Math.min(fin,fout);g.drawImage(ICV,sx,0,W,H);g.globalAlpha=1;g.imageSmoothingEnabled=true;
 g.fillStyle='#000';g.fillRect(0,0,W,22);g.fillRect(0,H-34,W,34);
 const cap=S.cap,n=Math.min(cap.length,Math.floor(Math.max(0,S.u-.3)*28));txt(cap.slice(0,n),W/2,H-26,'#e9eef2',13);
 if(S.k==='lab'&&IN.lab){txt('TEST '+IN.lab.test.toLocaleString('en-US'),12,30,'#ff6b7a',12,'left');txt('DAY '+IN.lab.day,W-12,30,'#c9d2d8',12,'right')}
 if(S.k.startsWith('mem')){g.strokeStyle='rgba(230,200,150,.25)';g.lineWidth=6;g.strokeRect(3,25,W-6,H-62);txt('MEMORY',12,28,'rgba(230,200,150,.7)',10,'left')}
 if(S.k==='card'){txt(FILM.card,W/2,96,'#ff6b7a',48,'center','Teko,sans-serif')}
 if(S.k==='break'&&S.u>5.4&&FILM.list===INTRO){const a=Math.min(1,(S.u-5.4)/.4);g.globalAlpha=a;txt('SPECIMEN',W/2,92,'#d42a44',64,'center','Teko,sans-serif');g.globalAlpha=1}
 txt('click to skip',W-8,7,'#4a525a',9,'right')}
