// ---------- possession close-up ----------
// When you possess someone the game cuts to their face, painted at 160x96 with
// soft shading, then posterized and dithered for a low-res look and scaled 3x.
// Tentacles grab the jaw, the mouth is forced open, the creature squeezes in,
// the eyes roll back, veins spread, the mouth snaps shut and the eyes open orange.
// Click or press a key to skip.
const FW=160,FH=96;let FCV=null,FG=null;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,gg=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return'rgb('+f(r)+','+f(gg)+','+f(b)+')'}
function mkFace(h){const r=lrng(h.fs||1);return{sk:h.sk||'#d9a07a',skd:h.skd||'#a86f52',ec:h.ec||'#3a6aa8',hc:h.hc||'#3b2a20',hs:h.hs||0,fem:!!h.fem,gl:!!h.gl,bd:!!h.bd,t:h.t,col:h.col||'#888',alien:!!h.alien,
 fw:.92+r()*.16,fl:.95+r()*.1,ns:.85+r()*.35,lip:.8+r()*.4,old:r()<.3,frk:r()<.15,scar:r()<.12,veins:Array.from({length:9},(_,i)=>({a:(i/9)*Math.PI*2+r()*.5,l:.6+r()*.6,k:r()*2-1,b:r()}))}}
function startPossessCS(h){if(!FCV){FCV=document.createElement('canvas');FCV.width=FW;FCV.height=FH;FG=FCV.getContext('2d')}
 CS={h,t:0,d:3.7,f:mkFace(h),ev:{}};stat('poss');RUN.poss++;speak(h,(POSS[h.alien?'x':h.t]||POSS.c));sfx.possess()}
function updCS(dt){CS.t+=dt;const e=CS.ev,t=CS.t,at=(k,s,f)=>{if(t>=s&&!e[k]){e[k]=1;f()}};
 at('scream',.6,()=>{sfx.scream();shake=3});at('in',1.25,()=>{sfx.choke();sfx.latch()});at('crunch',1.8,()=>sfx.eat());at('gulp',2.5,()=>{sfx.burst();try{speechSynthesis.cancel()}catch(_){}});at('wake',3.05,()=>sfx.roar());
 if(t>=CS.d)endPossessCS()}
function endPossessCS(){if(!CS)return;CS=null;if(P.mode==='enter')P.mt=1.39}
function skipCS(){if(CS&&CS.t>.35){try{speechSynthesis.cancel()}catch(_){}endPossessCS();return true}return false}
function fTent(c,pts,w0,flip){c.lineCap='round';const n=pts.length;for(const[col,f,o]of[['#1a0206',w=>w+1.6,0],['#86101f',w=>w,0],['#d0505c',w=>Math.max(.6,w*.3),-.5]]){c.strokeStyle=col;for(let i=0;i<n-1;i++){const w=w0*(1-i/n*.6);c.lineWidth=f(w);c.beginPath();c.moveTo(pts[i][0]+o,pts[i][1]+o);c.lineTo(pts[i+1][0]+o,pts[i+1][1]+o);c.stroke()}}
 c.fillStyle='#e6c8b6';for(let i=2;i<n-1;i+=2){const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,sd=(i%4?1:-1)*(flip?-1:1),w=w0*(1-i/n*.6)*.5;c.beginPath();c.moveTo(a[0]-dy/d*sd*w,a[1]+dx/d*sd*w);c.lineTo(a[0]-dy/d*sd*(w+2.2)-dx/d*1.5,a[1]+dx/d*sd*(w+2.2)-dy/d*1.5);c.lineTo(a[0]-dy/d*sd*w+dx/d*1.5,a[1]+dx/d*sd*w+dy/d*1.5);c.fill()}}
function bez(x0,y0,cx,cy,x1,y1,n,wob,ph){const o=[];for(let i=0;i<=n;i++){const s=i/n,u=1-s,x=u*u*x0+2*u*s*cx+s*s*x1,y=u*u*y0+2*u*s*cy+s*s*y1,w=Math.sin(s*Math.PI)*Math.sin(time*9+ph+s*7)*wob;o.push([x+w,y-w*.6])}return o}
function renderFace(){const c=FG,F=CS.f,t=CS.t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 const grab=sm((t-.45)/.5)*(1-sm((t-2.4)/.3)),aIn=sm((t-.6)/.65),p=sm((t-1.25)/1.25),shut=sm((t-2.5)/.25),wake=sm((t-3)/.2),live=t<2.5;
 let o=t<.6?.32+.06*Math.sin(t*20):t<1.25?.32+aIn*1.03:t<2.5?1.35+.08*Math.sin(t*31):1.35*(1-shut)+.06;
 const shk=(t>.55&&t<2.55?1.6:t<.55?.6:t>3&&t<3.25?2:0),sx=(Math.random()-.5)*shk,sy=(Math.random()-.5)*shk;
 const cx=80+sx,cy=48+sy,rx=29*F.fw+Math.sin(p*Math.PI)*2.5,ry=37*F.fl;
 // background: dark lab, a red emergency light sweeping
 const bg=c.createLinearGradient(0,0,0,FH);bg.addColorStop(0,'#1a1418');bg.addColorStop(1,'#07080a');c.fillStyle=bg;c.fillRect(0,0,FW,FH);
 const sw=(Math.sin(time*2.4)+1)/2,rg=c.createRadialGradient(20+sw*120,6,2,20+sw*120,6,70);rg.addColorStop(0,'rgba(255,40,50,.5)');rg.addColorStop(1,'rgba(255,40,50,0)');c.fillStyle=rg;c.fillRect(0,0,FW,FH);
 c.fillStyle='rgba(255,255,255,.04)';for(let x=6;x<FW;x+=22)c.fillRect(x,0,1,FH);
 // shoulders and clothes
 const cl=F.t==='s'?'#e9eef1':F.t==='g'?'#2f4466':F.t==='a'?'#55613a':F.col;c.fillStyle=shade(cl,-.35);c.beginPath();c.ellipse(80+sx*.5,FH+18,70,34,0,0,7);c.fill();c.fillStyle=cl;c.beginPath();c.ellipse(80+sx*.5,FH+20,64,30,0,0,7);c.fill();
 if(F.t==='s'){c.fillStyle='#8fb3d6';c.beginPath();c.moveTo(66,FH);c.lineTo(80,80);c.lineTo(94,FH);c.fill();c.fillStyle=CS.h.tie||'#8a1a2a';c.fillRect(77,84,6,12);c.fillStyle='#b9c5cd';c.beginPath();c.moveTo(56,FH);c.lineTo(70,79);c.lineTo(73,FH);c.fill();c.beginPath();c.moveTo(104,FH);c.lineTo(90,79);c.lineTo(87,FH);c.fill()}
 else if(F.t==='a'){c.fillStyle='#2f3620';c.fillRect(40,86,80,10);c.fillStyle='#3f4a2a';for(let i=0;i<9;i++)c.fillRect(42+hash(i,3)*70,84+hash(3,i)*10,6,3)}
 else if(F.t==='g'){c.fillStyle='#15191f';c.fillRect(46,86,68,10);c.fillStyle='#e3c04a';c.fillRect(96,88,4,4)}
 // neck with the lump of the creature sliding down the throat
 const ng=c.createLinearGradient(62,0,98,0);ng.addColorStop(0,F.skd);ng.addColorStop(.45,F.sk);ng.addColorStop(1,F.skd);c.fillStyle=ng;c.fillRect(64+sx*.6,70,32,30);
 if(p>0&&p<1){const ly=80+p*18,lw=5+5*Math.sin(p*Math.PI);c.fillStyle=shade(F.sk,-.12);c.beginPath();c.ellipse(80+sx*.6,ly,10+lw*.5,lw,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.ellipse(76+sx*.6,ly-2,5,2,0,0,7);c.fill()}
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(80+sx,cy+ry-6,rx*.8,8,0,0,7);c.fill();
 // hair behind the head
 if(!F.alien&&(F.hs===1||F.hs===2)&&F.t!=='a'&&F.t!=='g'){c.fillStyle=shade(F.hc,-.2);c.beginPath();c.ellipse(cx,cy+6,rx+6,ry+4,0,0,7);c.fill();if(F.hs===1){c.fillRect(cx-rx-6,cy,rx*2+12,44)}}
 // ears
 for(const sd of[-1,1]){c.fillStyle=F.skd;c.beginPath();c.ellipse(cx+sd*(rx-1),cy+1,4.5,8,0,0,7);c.fill();c.fillStyle=shade(F.skd,-.25);c.beginPath();c.ellipse(cx+sd*(rx-.5),cy+1,2,4.5,0,0,7);c.fill()}
 // head: light from the upper left
 const hg=c.createRadialGradient(cx-10,cy-14,4,cx,cy+2,ry*1.05);hg.addColorStop(0,shade(F.sk,.18));hg.addColorStop(.55,F.sk);hg.addColorStop(1,F.skd);c.fillStyle=hg;
 c.beginPath();c.moveTo(cx-rx,cy-6);c.bezierCurveTo(cx-rx,cy-ry-3,cx+rx,cy-ry-3,cx+rx,cy-6);c.bezierCurveTo(cx+rx,cy+ry*.55,cx+rx*.45,cy+ry,cx,cy+ry);c.bezierCurveTo(cx-rx*.45,cy+ry,cx-rx,cy+ry*.55,cx-rx,cy-6);c.fill();
 c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(cx+rx*.62,cy+8,6,14,-.1,0,7);c.fill();c.beginPath();c.ellipse(cx-rx*.62,cy+8,5,13,.1,0,7);c.fill();
 c.fillStyle='rgba(220,90,90,.12)';c.beginPath();c.ellipse(cx-15,cy+9,6,4,0,0,7);c.ellipse(cx+15,cy+9,6,4,0,0,7);c.fill();
 if(F.old){c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=.6;for(let i=0;i<3;i++){c.beginPath();c.moveTo(cx-9,cy-20+i*2.4);c.lineTo(cx+9,cy-20+i*2.4);c.stroke()}c.beginPath();c.moveTo(cx-9,cy+9);c.quadraticCurveTo(cx-12,cy+16,cx-10,cy+22);c.moveTo(cx+9,cy+9);c.quadraticCurveTo(cx+12,cy+16,cx+10,cy+22);c.stroke()}
 if(F.frk){c.fillStyle='rgba(120,60,30,.5)';for(let i=0;i<16;i++)c.fillRect(cx-16+hash(i,1)*32,cy+2+hash(1,i)*8,1,1)}
 if(F.scar){c.strokeStyle='rgba(120,40,40,.6)';c.lineWidth=.8;c.beginPath();c.moveTo(cx+10,cy-16);c.lineTo(cx+16,cy-2);c.stroke()}
 // modeling: forehead and cheekbone light, eye bags, smile folds, chin, skin grain
 c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.ellipse(cx-6,cy-22,11,6,-.2,0,7);c.fill();c.beginPath();c.ellipse(cx-17,cy+2,5,3,-.4,0,7);c.ellipse(cx+18,cy+2,4,3,.4,0,7);c.fill();
 c.fillStyle='rgba(60,20,20,.16)';for(const sd of[-1,1]){c.beginPath();c.ellipse(cx+sd*12,cy+2,7,2.4,0,0,Math.PI);c.fill()}
 c.strokeStyle='rgba(60,20,15,.28)';c.lineWidth=1;for(const sd of[-1,1]){c.beginPath();c.moveTo(cx+sd*6,cy+7);c.quadraticCurveTo(cx+sd*(12+o*3),cy+15,cx+sd*(9+o*5),cy+24+o*3);c.stroke()}
 c.fillStyle='rgba(255,255,255,.1)';c.beginPath();c.ellipse(cx-2,cy+ry-7,6,3,0,0,7);c.fill();c.fillStyle='rgba(0,0,0,.12)';c.fillRect(cx-.5,cy+ry-6,1,3);
 {const r=lrng((CS.h.fs||1)+5);for(let i=0;i<90;i++){const a=r()*6.28,d=Math.sqrt(r()),x=cx+Math.cos(a)*rx*.85*d,y=cy+Math.sin(a)*ry*.8*d;c.fillStyle=r()<.5?'rgba(0,0,0,.07)':'rgba(255,255,255,.06)';c.fillRect(x,y,1,1)}}
 // veins spreading from the mouth
 const vl=sm((t-1.4)/1.2)*(t>3?.7+.3*Math.sin(t*12):1);if(vl>0){c.strokeStyle='rgba(90,0,20,.75)';for(const v of F.veins){let x=cx+Math.cos(v.a)*8,y=cy+19+Math.sin(v.a)*4,a=v.a;c.lineWidth=1.2;c.beginPath();c.moveTo(x,y);const n=Math.round(12*v.l*vl);for(let i=0;i<n;i++){a+=v.k*.25+Math.sin(i*1.7+v.b*9)*.3;x+=Math.cos(a)*2.4;y+=Math.sin(a)*2.4*.8;c.lineTo(x,y)}c.stroke();
   if(n>6){c.lineWidth=.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a+1)*5,y+Math.sin(a+1)*4);c.stroke()}}}
 // hair on top / hat / helmet
 const hc=F.hc;if(F.alien){c.strokeStyle=shade(F.sk,-.3);c.lineWidth=2;for(const sd of[-1,1]){c.beginPath();c.moveTo(cx+sd*8,cy-ry+4);c.quadraticCurveTo(cx+sd*16,cy-ry-10,cx+sd*22,cy-ry-6);c.stroke();c.fillStyle='#ffb24a';c.beginPath();c.arc(cx+sd*22,cy-ry-6,2.5,0,7);c.fill()}}
 else if(F.t==='a'){c.fillStyle='#3d4626';c.beginPath();c.ellipse(cx,cy-ry*.55,rx+5,ry*.62,0,Math.PI,Math.PI*2);c.fill();c.fillRect(cx-rx-5,cy-ry*.55-1,rx*2+10,5);for(let i=0;i<14;i++){c.fillStyle=i%2?'#2a301b':'#5b6438';c.fillRect(cx-rx+hash(i,7)*rx*2,cy-ry*.55-18+hash(7,i)*16,5,3)}c.fillStyle='#14170f';c.fillRect(cx-rx-3,cy-ry*.55-7,rx*2+6,4);c.fillStyle='#4a6a7a';c.fillRect(cx-14,cy-ry*.55-7,10,4);c.fillRect(cx+4,cy-ry*.55-7,10,4)}
 else if(F.t==='g'){c.fillStyle='#1b2638';c.beginPath();c.ellipse(cx,cy-ry*.5,rx+2,ry*.62,0,Math.PI,Math.PI*2);c.fill();c.fillStyle='#0f1520';c.beginPath();c.ellipse(cx,cy-ry*.48,rx+10,5,0,0,Math.PI);c.fill();c.fillStyle='#e3c04a';c.beginPath();c.moveTo(cx,cy-ry-4);c.lineTo(cx+4,cy-ry+2);c.lineTo(cx,cy-ry+6);c.lineTo(cx-4,cy-ry+2);c.fill()}
 else if(F.hs!==3){c.fillStyle=hc;c.beginPath();c.moveTo(cx-rx-1,cy-2);c.bezierCurveTo(cx-rx-3,cy-ry-8,cx+rx+3,cy-ry-8,cx+rx+1,cy-2);c.bezierCurveTo(cx+rx-3,cy-ry*.6,cx+8,cy-ry*.62,cx-2,cy-ry*.55);c.bezierCurveTo(cx-12,cy-ry*.62,cx-rx+3,cy-ry*.6,cx-rx-1,cy-2);c.fill();
  c.fillStyle=shade(hc,.18);for(let i=0;i<14;i++){c.fillRect(cx-rx*.6+hash(i,2)*rx*1.2,cy-ry+3+hash(2,i)*8,1,3+hash(i,i)*4)}c.fillStyle=shade(hc,-.3);for(let i=0;i<10;i++)c.fillRect(cx-rx*.6+hash(i,5)*rx*1.2,cy-ry+4+hash(5,i)*9,1,3)
  if(F.hs===4){c.fillStyle=hc;for(let i=0;i<16;i++){c.beginPath();c.arc(cx-rx+hash(i,4)*rx*2,cy-ry-2+hash(4,i)*12,5,0,7);c.fill()}}
  if(F.hs===5){c.beginPath();c.arc(cx,cy-ry-6,9,0,7);c.fill()}if(F.hs===1){c.fillRect(cx-rx-2,cy-4,6,40);c.fillRect(cx+rx-4,cy-4,6,40)}
  if(F.hs===6){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(cx-rx,cy-ry*.7,rx*2,6)}}
 else{c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(cx-8,cy-ry+8,8,3,-.3,0,7);c.fill()}
 // brows: raised in the middle with fear, low and calm after
 const fear=live?1:wake>0?-.6:0;c.fillStyle=F.alien?shade(F.sk,-.4):shade(hc,-.1);
 for(const sd of[-1,1]){c.save();c.translate(cx+sd*12,cy-13-(live?2:0));c.rotate(sd*.32*fear);c.fillRect(-6,-1.2,12,F.fem?1.6:2.6);c.restore()}
 // eyes
 const ew=F.alien?9:6.5,eh=F.alien?6:(live?4.6:wake>0?3:3.6)+(t>.6&&live?1.2:0),roll=p*ew*1.6,closed=t>=2.55&&t<3?1:0;
 for(const sd of[-1,1]){const ex=cx+sd*12,ey=cy-5;c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(ex,ey,ew+2,eh+2.5,0,0,7);c.fill();
  if(closed){c.strokeStyle=shade(F.skd,-.3);c.lineWidth=1.2;c.beginPath();c.moveTo(ex-ew,ey);c.quadraticCurveTo(ex,ey+2,ex+ew,ey);c.stroke();continue}
  c.save();c.beginPath();c.ellipse(ex,ey,ew,eh,0,0,7);c.clip();c.fillStyle=F.alien?'#0b0d10':'#f1ece2';c.fillRect(ex-ew,ey-eh,ew*2,eh*2);
  if(p>.2&&live){c.strokeStyle='rgba(200,30,40,.7)';c.lineWidth=.5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(ex+sd*ew,ey+(i-2));c.lineTo(ex+sd*ew*.3,ey+(i-2)*.4);c.stroke()}}
  if(!F.alien){const dart=live&&t<1.25?Math.sin(t*9+sd)*1.6:0,ir=3.1,iy=ey-roll+(live?0:0),ix=ex+dart;
   if(wake>0){const og=c.createRadialGradient(ix,ey,0,ix,ey,ir+1);og.addColorStop(0,'#ffe07a');og.addColorStop(.6,'#ff8a1c');og.addColorStop(1,'#9a2a00');c.fillStyle=og;c.beginPath();c.arc(ix,ey,ir+.6,0,7);c.fill();c.fillStyle='#140100';c.fillRect(ix-.6,ey-ir,1.2,ir*2)}
   else{c.fillStyle=shade(F.ec,-.35);c.beginPath();c.arc(ix,iy,ir,0,7);c.fill();c.fillStyle=F.ec;c.beginPath();c.arc(ix,iy,ir-.9,0,7);c.fill();c.fillStyle='#050505';c.beginPath();c.arc(ix,iy,live&&t>.6?.9:1.6,0,7);c.fill();c.fillStyle='#fff';c.fillRect(ix-1.5,iy-1.6,1,1)}}
  else if(wake>0){c.fillStyle='#ff8a1c';c.beginPath();c.ellipse(ex,ey,ew*.7,eh*.7,0,0,7);c.fill()}
  c.restore();c.strokeStyle=shade(F.skd,-.4);c.lineWidth=1;c.beginPath();c.ellipse(ex,ey,ew,eh,0,Math.PI*1.05,Math.PI*1.95);c.stroke();
  if(F.fem&&!F.alien){c.lineWidth=.7;for(let i=0;i<3;i++){c.beginPath();c.moveTo(ex+sd*(ew*.3+i*2),ey-eh+.3);c.lineTo(ex+sd*(ew*.3+i*2+1),ey-eh-1.4);c.stroke()}}
  if(wake>0)GLOWF.push([ex,ey]);
  if(live&&t>.7){c.fillStyle='rgba(200,230,255,.45)';const ty=ey+eh+((t*14+sd*3)%16);c.fillRect(ex-sd*3,ey+eh,1,ty-ey-eh);c.fillRect(ex-sd*3,ty,1.6,1.6)}}
 if(F.gl&&!F.alien&&F.t!=='a'){c.strokeStyle='#1a1a1a';c.lineWidth=1.2;for(const sd of[-1,1]){c.strokeRect(cx+sd*12-8.5,cy-10,17,10)}c.beginPath();c.moveTo(cx-3.5,cy-6);c.lineTo(cx+3.5,cy-6);c.stroke();c.fillStyle='rgba(200,230,255,.22)';c.fillRect(cx-19,cy-9,4,2);c.fillRect(cx+6,cy-9,4,2)}
 // nose
 const nl=10*F.ns;c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.moveTo(cx+1,cy-6);c.quadraticCurveTo(cx+5,cy+3,cx+5,cy-6+nl+2);c.lineTo(cx+1,cy-6+nl+2);c.fill();
 c.fillStyle='rgba(255,255,255,.16)';c.fillRect(cx-1.2,cy-6,1.4,nl);c.fillStyle=shade(F.skd,-.35);c.beginPath();c.ellipse(cx-3,cy-5+nl+2,1.6,1,0,0,7);c.ellipse(cx+3,cy-5+nl+2,1.6,1,0,0,7);c.fill();
 if(F.alien){c.fillStyle=shade(F.sk,-.3);c.fillRect(cx-3,cy+4,1,2);c.fillRect(cx+2,cy+4,1,2)}
 // mouth
 const my=cy+19,mw=(8+o*4.2)*F.lip,mh=1+o*11;
 if(F.bd&&!F.alien){const r=lrng((CS.h.fs||1)+9);c.fillStyle=shade(hc,.05);for(let i=0;i<260;i++){const a=Math.PI*(.05+r()*.9),d=.55+r()*.45,x=cx+Math.cos(a)*rx*.92*d,y=cy+8+Math.sin(a)*(ry-6)*d;if(Math.abs(x-cx)<mw+2&&Math.abs(y-my)<mh*.5+2.5)continue;c.fillRect(x,y,1,1.4)}c.globalAlpha=.85;c.fillRect(cx-mw-3,my-mh*.5-4.5,mw*2+6,2);c.globalAlpha=1}
 const lipC=F.fem?'#a8384a':shade(F.skd,-.12);
 c.fillStyle=lipC;c.beginPath();c.ellipse(cx,my,mw+2,mh*.5+2.2,0,0,7);c.fill();
 if(o>.12){const mg=c.createRadialGradient(cx,my+mh*.15,0,cx,my,mw+1);mg.addColorStop(0,'#000');mg.addColorStop(.6,'#2a0308');mg.addColorStop(1,'#6a1018');c.fillStyle=mg;c.beginPath();c.ellipse(cx,my,mw,mh*.5,0,0,7);c.fill();
  c.save();c.beginPath();c.ellipse(cx,my,mw,mh*.5,0,0,7);c.clip();c.fillStyle='#e8e2d4';c.fillRect(cx-mw,my-mh*.5,mw*2,Math.min(3.2,mh*.22));c.fillRect(cx-mw,my+mh*.5-Math.min(2.6,mh*.18),mw*2,3);
  c.fillStyle='rgba(0,0,0,.35)';for(let x=cx-mw;x<cx+mw;x+=3.2){c.fillRect(x,my-mh*.5,.6,3.2);c.fillRect(x+1.6,my+mh*.5-2.6,.6,3)}
  if(o>.4&&p<.05){c.fillStyle='#b8485a';c.beginPath();c.ellipse(cx,my+mh*.35,mw*.55,mh*.2,0,0,7);c.fill()}c.restore()}
 else{c.fillStyle=shade(lipC,-.4);c.fillRect(cx-mw,my-.5,mw*2,1)}
 if(wake>0){c.strokeStyle=shade(lipC,-.5);c.lineWidth=1;c.beginPath();c.moveTo(cx-mw,my);c.quadraticCurveTo(cx,my+2,cx+mw+3,my-3);c.stroke()}
 if(t>1.3&&t<3.6){c.fillStyle='#8e0f24';const k=Math.min(1,(t-1.3)/1.2);for(const sd of[-1,1]){c.fillRect(cx+sd*(mw+.5),my,1.4,4+k*14);c.fillRect(cx+sd*(mw+.5)-.3,my+4+k*14,2,2)}}
 // the creature: grabbing tentacles, then the mass forcing itself into the mouth
 if(grab>0){const G=[[-14,64,cx-rx+2,cy+10,cx-mw-1,my],[FW+14,70,cx+rx-2,cy+12,cx+mw+1,my],[44,FH+14,cx-12,cy+ry-2,cx-mw-1,my+3],[116,FH+14,cx+12,cy+ry-2,cx+mw+1,my+3]];
  G.forEach((q,i)=>{const s=grab,ex=q[0]+(q[2]-q[0])*s,ey=q[1]+(q[3]-q[1])*s;fTent(c,bez(q[0],q[1],(q[0]+ex)/2+(i%2?-8:8),(q[1]+ey)/2+8,ex,ey,14,2.2,i),5.5,i%2);
   if(s>.9){c.strokeStyle='#86101f';c.lineWidth=2;c.beginPath();c.moveTo(ex,ey);c.quadraticCurveTo((ex+q[4])/2,(ey+q[5])/2-3,q[4]+sx,q[5]+sy);c.stroke()}})}
 if(aIn>0&&p<1){const mx=cx,myy=my+1,Bx=80,By=FH+40,tipx=Bx+(mx-Bx)*aIn,tipy=By+(myy-By)*aIn,tlx=Bx+(mx-Bx)*p,tly=By+(myy-By)*p,rw=Math.max(3,(mw-.5)*(p>0?1:.9));
  const n=18;for(let pass=0;pass<3;pass++)for(let i=n;i>=0;i--){const s=i/n,x=tlx+(tipx-tlx)*s,y=tly+(tipy-tly)*s,bulge=1+.22*Math.sin(s*12-t*16),kz=Math.max(0,(y-myy)/(By-myy)),taper=Math.min(1,.45+s*3),r=rw*(.92+.75*kz)*bulge*taper+(pass===0?1.4:0),ry2=Math.min(r,(mh*.46+kz*rw*1.6)*bulge*taper+(pass===0?1.4:0));
   if(pass===0){c.fillStyle='#1a0206';c.beginPath();c.ellipse(x,y,r,ry2,0,0,7);c.fill()}else if(pass===1){const q=c.createRadialGradient(x-r*.35,y-ry2*.4,r*.1,x,y,r);q.addColorStop(0,'#e2485a');q.addColorStop(.5,'#a3162d');q.addColorStop(1,'#4a0712');c.fillStyle=q;c.beginPath();c.ellipse(x,y,r,ry2,0,0,7);c.fill()}
   else if(i%3===0){c.fillStyle='#e6c8b6';c.beginPath();c.moveTo(x-r,y);c.lineTo(x-r-3,y-2);c.lineTo(x-r+.5,y-2);c.fill();c.beginPath();c.moveTo(x+r,y);c.lineTo(x+r+3,y-2);c.lineTo(x+r-.5,y-2);c.fill()}}
  const es=Math.max(p+.25,.35),ex=tlx+(tipx-tlx)*es,ey=tly+(tipy-tly)*es;if(es<.98){for(let k=0;k<4;k++){const a=k/4*6.28+.5,x=ex+Math.cos(a)*4,y=ey+Math.sin(a)*3,er=k===0?2.6:1.8;const og=c.createRadialGradient(x-.5,y-.5,0,x,y,er);og.addColorStop(0,'#ffe07a');og.addColorStop(.6,'#ff9a1c');og.addColorStop(1,'#9a3200');c.fillStyle=og;c.beginPath();c.arc(x,y,er,0,7);c.fill();c.fillStyle='#140100';c.fillRect(x-.4,y-er*.7,.8,er*1.4)}}
  c.fillStyle='rgba(255,255,255,.25)';c.fillRect(tipx-rw*.4,tipy+2,1,Math.max(0,tly-tipy-4)*.6)}
 // shading pass for depth
 const vg=c.createRadialGradient(80,48,20,80,48,100);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=vg;c.fillRect(0,0,FW,FH);
 if(t>2.45&&t<2.7){c.fillStyle='rgba(120,0,10,'+(.5-Math.abs(t-2.57)*4)+')';c.fillRect(0,0,FW,FH)}}
let GLOWF=[];
// posterize with a 4x4 ordered dither so it reads as a low-res frame
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function ditherFace(){const im=FG.getImageData(0,0,FW,FH),d=im.data,lv=13,st=255/lv;
 for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){const i=(y*FW+x)*4,th=(BAYER[(y&3)*4+(x&3)]/16-.5)*st*.75;for(let k=0;k<3;k++){const v=d[i+k]+th;d[i+k]=Math.max(0,Math.min(255,Math.round(v/st)*st))}}FG.putImageData(im,0,0)}
function drawPossessCS(){if(!CS)return;GLOWF=[];renderFace();ditherFace();const t=CS.t,fin=Math.min(1,t/.18),fout=Math.min(1,(CS.d-t)/.25);
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);g.imageSmoothingEnabled=false;
 const z=1.12-.12*sm(t/.5),dw=W*z,dh=H*z;g.globalAlpha=fin*fout;g.drawImage(FCV,(W-dw)/2,(H-dh)/2,dw,dh);g.imageSmoothingEnabled=true;
 const k=W/FW*z;for(const[x,y]of GLOWF)rad(g,(W-dw)/2+x*k,(H-dh)/2+y*k,30,'rgba(255,140,30,.35)');
 g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,16);g.fillRect(0,H-16,W,16);
 if(t>3.05)txt('DISGUISED',W/2,H-34,'rgba(159,240,192,'+Math.min(1,(t-3.05)/.2)+')',16);
 if(t>.35)txt('click to skip',W-8,H-13,'#4a525a',9,'right')}
