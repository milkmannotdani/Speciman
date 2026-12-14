// ---------- people, doors, hatch, drones, chambers, upgrade screen ----------
const SK='#d9a07a',SKD='#a86f52';
function limb(p,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.stroke()}
const sgm=(o,a,l)=>[o[0]+Math.sin(a)*l,o[1]+Math.cos(a)*l];
function poly(pts,c){g.fillStyle=c;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts)g.lineTo(p[0],p[1]);g.closePath();g.fill()}
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
// local space: feet at (0,0), facing +x, up is -y
function camoP(x0,y0,w,h,seed,cols){for(let i=0;i<7;i++){g.fillStyle=cols[i%cols.length];g.fillRect(x0+hash(i,seed)*(w-1.4),y0+hash(seed,i)*(h-1),1.4,1)}}
function drawPerson(h,part,o){const fm=h.t==='f',hz=h.t==='z',gd=h.t==='g'||h.t==='a'||fm,ar=h.t==='a',cvl=h.t==='c',sci=h.t==='s',mv=Math.abs(h.vx)>2&&!h.thrown&&!h.grabbed,s=mv?Math.sin(h.wt*.3):0,hang=h.grabbed||h.thrown,kick=hang?Math.sin(time*13+h.x):0;
 const SKc=h.sk||SK,SKDc=h.skd||SKD,fem=h.fem,dress=cvl&&fem&&h.out===3,terror=o.flail||h.flee>0||o.ent;
 const hip=[0,-9],sh=[0,-15.4],hd=o.ent?[-.9,-18.7]:[.2,-19.4];
 const la=hang?.45+kick*.5:(mv?s*.6:.07),lb=hang?-.25-kick*.5:(mv?-s*.6:-.07);
 const kb=a=>hang?.7:mv?Math.max(0,-a)*1.1+.12:.04;
 const leg=a=>{const k=sgm(hip,a,4.7);return[hip,k,sgm(k,a-kb(a),4.6)]},L1=leg(lb),L2=leg(la);
 let aA,aB,eb=.4;if(o.flail){aA=Math.PI-.5+Math.sin(time*16)*.5;aB=Math.PI+.3+Math.sin(time*16+2)*.5;eb=-.5}else if(gd){aA=1.15;aB=1.3;eb=.45}else if(h.clip){aA=.9;aB=s*.55;eb=1.2}else{aA=-s*.55;aB=s*.55}
 const arm=a=>{const e=sgm(sh,a,3.8);return[sh,e,sgm(e,a+eb,3.4)]},A1=arm(aB),A2=arm(aA);
 let pants=ar?'#3b4228':cvl?(h.pc||'#2c3040'):gd?'#1d2431':'#2c3040';let pantsD=ar?'#2a2f1c':gd?'#121823':'#1c1f2a',
  top=ar?'#55613a':cvl?(h.col||'#888'):gd?'#2f4466':'#e9eef1',topD=ar?'#3a4426':cvl?(h.colD||'#555'):gd?'#1f2e48':'#a9b6bf',
  sleeve=cvl&&h.out===2?SKc:top,sleeveD=cvl&&h.out===2?SKDc:topD,shoe=cvl?'#1c1a1a':'#0b0c0f';
 if(fm){pants='#2a2420';pantsD='#1a1612';sleeve=top='#6a4028';sleeveD=topD='#4a2c1a'}if(hz){pants=sleeve=top='#e0c020';pantsD=sleeveD=topD='#a88e10'}
 const up=part!=='bot',bot=part!=='top';
 const foot=(p,c,boot)=>{g.fillStyle=c;g.fillRect(p[0]-1,p[1]-(boot?2:1),3.2,boot?2.6:1.6);if(cvl){g.fillStyle='#d9d6cc';g.fillRect(p[0]-1,p[1]+.3,3.2,.5)}};
 // back arm and soldier pack behind the body
 if(up){if(fm){for(const ox of[-4.8,-3.2]){g.fillStyle='#8a1a1a';g.fillRect(ox,-16.4,1.6,7);g.fillStyle='#c42a2a';g.fillRect(ox,-16.4,.6,7)}g.fillStyle='#3a3f45';g.fillRect(-4.6,-17,3,.8)}
  if(ar){g.fillStyle='#2f3620';g.fillRect(-4.6,-16,2.4,6.2);g.fillStyle='#252b19';g.fillRect(-4.6,-13,2.4,.8)}
  limb(A1,2.1,'#0a0b0d');limb(A1,1.9,sleeveD);dot(A1[2][0],A1[2][1],.95,SKDc)}
 if(bot){const legC=(L,c,cd)=>{if(dress){limb(L,1.5,SKDc)}else{limb(L,2.6,'#0a0b0d');limb(L,2.4,c)}};
  legC(L1,pantsD,pantsD);foot(L1[2],shoe,gd);legC(L2,pants,pantsD);foot(L2[2],shoe,gd);
  if(ar){g.fillStyle='#1e2214';const k=L2[1];g.fillRect(k[0]-.2,k[1]-1,1.6,2)}
  if(cvl&&!dress){g.fillStyle='rgba(255,255,255,.08)';g.fillRect(L2[1][0]+.2,L2[1][1]-2,.6,3)}
  if(sci){const fl=mv?s*.8:0;poly([[-2.7,-9.8],[2.5,-9.8],[3.4+fl,-4.6],[-3.4+fl*.5,-4.6]],top);poly([[-2.7,-9.8],[-.6,-9.8],[-1+fl*.5,-4.6],[-3.4+fl*.5,-4.6]],topD);g.fillStyle='#c9d3da';g.fillRect(.8+fl*.6,-8.8,.4,4)}
  else if(dress){poly([[-2.6,-10],[2.5,-10],[3.4,-5.2],[-3.5,-5.2]],top);poly([[-2.6,-10],[-.5,-10],[-1,-5.2],[-3.5,-5.2]],topD)}
  else{g.fillStyle='#0f1114';g.fillRect(-2.3,-10.2,4.6,1.3);g.fillStyle=gd?'#c9a227':'#8a8a8a';g.fillRect(.6,-10,1,1);if(gd&&!ar){g.fillStyle='#16181c';g.fillRect(-2.8,-10,1.6,2.4);g.fillStyle='#2a2d33';g.fillRect(-2.6,-9.6,1.2,1)}}}
 if(up){const sw=fem?2.5:2.8;
  if(cvl&&h.out===1){g.fillStyle=topD;g.beginPath();g.arc(hd[0]-1.6,hd[1]+1.6,2.2,0,7);g.fill()}
  poly([[-sw-.2,-16.3],[sw,-16.3],[2.5,-9.2],[-2.6,-9.2]],'#0a0b0d');poly([[-sw,-16.1],[sw-.2,-16.1],[2.3,-9.3],[-2.4,-9.3]],top);poly([[-sw,-16.1],[-.4,-16.1],[-.7,-9.3],[-2.4,-9.3]],topD);
  if(sci){poly([[.2,-16.1],[1.9,-16.1],[1,-12.6]],'#8fb3d6');g.fillStyle=h.tie||'#8a1a2a';g.fillRect(.9,-15.9,.7,3.4);g.fillStyle='#b9c5cd';g.fillRect(-.1,-16.1,.5,6.4);
   g.fillStyle='#d8e0e5';g.fillRect(1.2,-12.4,1.3,1.4);g.fillStyle='#3a7bd5';g.fillRect(1.4,-13.2,.4,1);g.fillStyle='#d42a44';g.fillRect(2,-13.1,.4,.9);g.fillStyle='#eef2f4';g.fillRect(-1.6,-14,1.2,1.6);g.fillStyle='#3a6aa8';g.fillRect(-1.6,-14,1.2,.5)}
  else if(ar){camoP(-2.4,-16,4.6,6.6,7,['#3f4a2a','#6b7444','#2a301b']);poly([[-2.6,-15.8],[2.6,-15.8],[2.3,-10.6],[-2.3,-10.6]],'#2f3620');g.fillStyle='#4a5432';for(let i=0;i<3;i++)g.fillRect(-1.9+i*1.5,-12.6,1.1,1.6);g.fillStyle='#1d2214';g.fillRect(-2.6,-15.8,5.2,.6);g.fillStyle='#8a8f70';g.fillRect(1.6,-15,.7,.4)}
  else if(gd){poly([[-2.6,-15.7],[2.5,-15.7],[2.2,-10.8],[-2.2,-10.8]],'#15191f');g.fillStyle='#2a3038';g.fillRect(-1.8,-12.4,1.4,1.4);g.fillRect(.4,-12.4,1.4,1.4);g.fillStyle='#e3c04a';g.fillRect(1,-15,1,1.1);g.fillStyle='#d9dde2';g.fillRect(-.8,-15.2,1.2,.4);
   g.fillStyle='#0d0f12';g.fillRect(1.6,-17,1.1,1.6);g.strokeStyle='#0d0f12';g.lineWidth=.35;g.beginPath();g.moveTo(2.4,-17);g.lineTo(2.6,-19.2);g.stroke();g.fillStyle='#c42a2a';g.fillRect(1.8,-16.8,.4,.3)}
  else if(cvl){if(h.out===0){poly([[-.5,-16.1],[1.6,-16.1],[1.2,-9.4],[-.2,-9.4]],h.colD==='#222226'?'#d8d8d8':'#e6e1d6');g.fillStyle=topD;g.fillRect(1.5,-16,.5,6.6)}
   else if(h.out===1){g.fillStyle='#d8d8d8';g.fillRect(.6,-15.6,.3,2.2);g.fillRect(1.4,-15.6,.3,1.8);g.fillStyle=topD;g.fillRect(-1.6,-11.4,3.8,1.6)}
   else if(h.out===2){g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-.8,-14.4,2.4,1.6)}
   if(h.bag){g.strokeStyle='#3a2a1e';g.lineWidth=.7;g.beginPath();g.moveTo(-1.8,-16);g.lineTo(2.2,-10.5);g.stroke();g.fillStyle='#5a3e28';g.fillRect(-3.8,-11.4,2.4,2.6)}}
  g.fillStyle=SKDc;g.fillRect(-.7,-17.3,1.4,1.6);
  // head
  dot(hd[0],hd[1],3,'#0a0b0d');dot(hd[0],hd[1],2.75,SKDc);dot(hd[0]+.6,hd[1]-.1,2.3,SKc);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(hd[0]+.6,hd[1]-1.8,1.4,.6);
  g.fillStyle=SKc;g.fillRect(hd[0]+2.2,hd[1]+.1,.9,.9);g.fillStyle=SKDc;g.fillRect(hd[0]+2.3,hd[1]+.9,.6,.3);g.fillRect(hd[0]-.9,hd[1]-.2,.8,1.1);
  const ex=hd[0]+1.25,ey=hd[1]-.55;
  if(o.poss){g.fillStyle='#ff2b3d';g.fillRect(ex,ey,1.1,1)}else if(h.inf){g.fillStyle='#ff7a1c';g.fillRect(ex,ey,1.1,1)}
  else{g.fillStyle='#f4f1ea';g.fillRect(ex,ey,terror?1.2:1,terror?1.1:.8);g.fillStyle=h.ec||'#2a1a10';g.fillRect(ex+(terror?.65:.45),ey+(terror?.3:.15),.5,.55)}
  const hc=h.hc||h.hair||'#3b2a20';g.fillStyle=hc;if(terror){g.save();g.translate(ex+.6,ey-.6);g.rotate(-.5);g.fillRect(-.7,-.2,1.5,.4);g.restore()}else g.fillRect(ex-.2,ey-.75,1.5,.4);
  if(terror){g.fillStyle='#2a0608';g.beginPath();g.ellipse(hd[0]+1.75,hd[1]+1.45,.55,.8,0,0,7);g.fill()}else{g.fillStyle=SKDc;g.fillRect(hd[0]+1.2,hd[1]+1.5,1,.35)}
  if(h.bd&&!gd){g.fillStyle=hc;g.beginPath();g.arc(hd[0]+.6,hd[1]+.6,2.6,Math.PI*.08,Math.PI*.78);g.lineTo(hd[0]+.6,hd[1]+.6);g.fill();if(terror){g.fillStyle='#2a0608';g.fillRect(hd[0]+1.5,hd[1]+1.1,.6,.8)}}
  if(fm){g.fillStyle='#3a3026';g.beginPath();g.arc(hd[0],hd[1],3.2,0,7);g.fill();g.fillStyle='#14100c';g.fillRect(hd[0]+.2,hd[1]-1.4,3.2,2.2);g.fillStyle='rgba(255,140,40,.5)';g.fillRect(hd[0]+.8,hd[1]-1,2,.6)}
  else if(ar){g.fillStyle='#3d4626';g.beginPath();g.arc(hd[0],hd[1]-.4,3.25,Math.PI,Math.PI*2);g.fill();g.fillRect(hd[0]-3.2,hd[1]-.7,6.6,1.1);camoP(hd[0]-2.6,hd[1]-3.2,5,2.2,3,['#2a301b','#5b6438']);
   g.fillStyle='#14170f';g.fillRect(hd[0]-1.4,hd[1]-2.7,4.4,.9);g.fillStyle='#4a6a7a';g.fillRect(hd[0]+1.4,hd[1]-2.6,1.4,.6);g.fillStyle='#1a1d12';g.fillRect(hd[0]+2,hd[1]+.3,.4,1.8)}
  else if(gd){g.fillStyle='#1b2638';g.beginPath();g.arc(hd[0],hd[1]-.5,2.95,Math.PI,Math.PI*2);g.fill();g.fillRect(hd[0]-2.9,hd[1]-.9,5.8,.9);g.fillStyle='#0f1520';g.fillRect(hd[0]+.6,hd[1]-.6,3.4,.7);g.fillStyle='#e3c04a';g.fillRect(hd[0]+.4,hd[1]-2.6,.9,.9)}
  else if(!hz){const st=h.hs||0;if(st!==3){g.fillStyle=hc;g.beginPath();g.arc(hd[0],hd[1]-.2,st===4?3.4:st===6?2.85:3,Math.PI*.9,Math.PI*1.98);g.fill();
    if(st===4){for(let i=0;i<6;i++)dot(hd[0]-2.4+hash(i,h.fs||1)*3.6,hd[1]-2.6+hash(h.fs||1,i)*1.8,.9,hc)}
    if(st!==6)g.fillRect(hd[0]-2.9,hd[1]-.7,1.6,2.4);
    if(st===1){g.fillRect(hd[0]-3.1,hd[1]-.6,2,5.4);g.fillRect(hd[0]-2,hd[1]+2.4,.9,2)}
    if(st===2){g.fillRect(hd[0]-4.2,hd[1]-.8,1.6,1.2);g.fillRect(hd[0]-4.8+Math.sin(time*6+h.x)*.3*(mv?1:0),hd[1]+.2,1.2,3)}
    if(st===5)dot(hd[0]-2.2,hd[1]-2.4,1.4,hc)}
   else{g.fillStyle='rgba(255,255,255,.18)';g.fillRect(hd[0]-.6,hd[1]-2.4,1.4,.6)}}
  if(hz){g.fillStyle='#e0c020';g.beginPath();g.arc(hd[0],hd[1],3.4,0,7);g.fill();g.fillStyle='#a88e10';g.beginPath();g.arc(hd[0]-.6,hd[1],3.4,Math.PI*.5,Math.PI*1.5);g.fill();g.fillStyle='rgba(120,170,190,.85)';g.fillRect(hd[0]+.6,hd[1]-1.6,2.6,2.2);g.fillStyle='#2a2a2a';g.beginPath();g.arc(hd[0]+2.4,hd[1]+1.6,1.1,0,7);g.fill()}
  if(h.alien){g.strokeStyle=SKDc;g.lineWidth=.45;g.beginPath();g.moveTo(hd[0]+.4,hd[1]-2.4);g.quadraticCurveTo(hd[0]+1.4,hd[1]-5,hd[0]+2.6,hd[1]-5);g.moveTo(hd[0]-.8,hd[1]-2.4);g.quadraticCurveTo(hd[0]-1,hd[1]-5.2,hd[0]+.2,hd[1]-5.6);g.stroke();g.fillStyle='#ffb24a';g.fillRect(hd[0]+2.3,hd[1]-5.3,.8,.8);g.fillRect(hd[0]-.1,hd[1]-6,.8,.8);if(!o.poss&&!h.inf){g.fillStyle='#0b0d10';g.fillRect(ex-.1,ey-.3,1.5,1.4)}}
  if(h.gl&&!ar){g.strokeStyle='#1a1a1a';g.lineWidth=.35;g.strokeRect(ex-.35,ey-.25,1.9,1.3);g.beginPath();g.moveTo(ex-.35,ey+.2);g.lineTo(hd[0]-.6,hd[1]-.4);g.stroke();g.fillStyle='rgba(190,230,255,.5)';g.fillRect(ex+1.1,ey,.3,.3)}
  if(h.inf||h.thrall>0){g.strokeStyle='rgba(150,10,30,.85)';g.lineWidth=.35;g.beginPath();g.moveTo(hd[0]+1.6,hd[1]+1.6);g.lineTo(hd[0]+.4,hd[1]+2.6);g.moveTo(hd[0]+1.3,hd[1]-.6);g.lineTo(hd[0]-.6,hd[1]-1.8);g.stroke()}
  if(o.ent){g.fillStyle='#2a0006';g.fillRect(hd[0]+1.4,hd[1]+.9,1.1,1.6)}
  // front arm, hand, held items
  limb(A2,2.1,'#0a0b0d');limb(A2,1.9,sleeve);dot(A2[2][0],A2[2][1],.95,SKc);
  if(h.clip&&!o.flail){g.fillStyle='#8a6a40';g.fillRect(A2[2][0]-.2,A2[2][1]-2.4,2.2,3);g.fillStyle='#eee';g.fillRect(A2[2][0],A2[2][1]-2,1.8,2.4)}
  if(fm&&!o.flail){limb([[.2,-12.6],[7.6,-12.4]],1.5,'#3a3f45');g.fillStyle='#22262b';g.fillRect(6.6,-13.2,2,1.6);g.fillStyle=(time*20|0)%2?'#5ab8ff':'#ff9a3c';g.fillRect(8.4,-12.9,1,1);if(o.flash){g.fillStyle='#ffd27a';g.fillRect(8.6,-14,3,3)}}
  if(gd&&!fm&&!o.flail){const gl=ar?10.4:8.6;limb([[.2,-12.6],[gl,-12.9]],ar?1.5:1.3,'#202428');g.fillStyle='#3a3f45';g.fillRect(-1,-12.8,2,2);if(ar){g.fillStyle='#202428';g.fillRect(3.6,-12.4,1.4,2.2);g.fillRect(4.6,-14,2,.8)}else{g.fillStyle='#202428';g.fillRect(1.4,-12.3,1,1.6)}
   if(o.flash){g.fillStyle='#ffd27a';g.fillRect(gl-.2,-14.2,3,2.8);g.fillStyle='#fff';g.fillRect(gl+.4,-13.4,1.2,1.2)}}}
 if(part==='top'){g.fillStyle='#8e0f24';g.beginPath();g.ellipse(0,-9.3,2.6,1.1,0,0,7);g.fill();g.fillStyle='#d9c7b8';g.fillRect(-.4,-9.6,.8,.8);g.fillStyle='#5a0614';g.fillRect(-2,-9.1,4,.5)}
 if(part==='bot'){g.fillStyle='#8e0f24';g.beginPath();g.ellipse(0,-9.8,2.6,1.1,0,0,7);g.fill();g.fillStyle='#c46a7a';g.fillRect(-.8,-10.1,1.6,.5)}}
function drawHuman(h){if(h.t==='k'){drawDog(h);if(h.alert>0&&!h.grabbed){g.fillStyle='#ffe066';g.fillRect(h.x,h.y-10,1,3)}return}const dir=h.dir||1,host=P.host===h,ent=host&&P.mode==='enter',poss=host&&P.mode==='host',rp=P.rip&&P.rip.h===h?P.rip.t/.25:(P.gr&&P.gr.h===h?Math.min(1,(P.gr.strain||0)/.3)*.5:0);
 const jit=h.grabbed||(host&&P.mode!=='host')?1:0,jx=jit?(Math.random()-.5)*(1.5+rp*3):0,cx=Math.round(h.x),fy=Math.round(h.y+5.6);
 const flail=h.grabbed||h.thrown||ent||(h.flee>0&&Math.abs(h.vx)>2);
 const pf=h.puff||0,wob=pf?Math.sin(time*42)*pf*.07:0,px=pf?(Math.random()-.5)*pf*1.6:0;
 g.save();g.translate(cx+jx+px,fy);if(pf){g.translate(0,-10);g.scale(1+pf*1.1+wob,1+pf*.55-wob);g.translate(0,10)}g.scale(dir,1+rp*.25);drawPerson(h,'all',{ent,poss,flail,flash:h.flash>0});puffOverlay(h);g.restore();humOverlay(h,cx,fy,dir);
 if(h.director&&Math.hypot(h.x-P.x,h.y-P.y)<140)txt('DIRECTOR HALLORAN',cx,fy-34,'#ffd24a',8);
 if(poss){glowPts.push([cx+dir*1.5,fy-19.6,5,'rgba(255,40,60,.6)']);if((time*.8)%3<.25){g.fillStyle='#9e1029';g.fillRect(cx+dir*1.5,fy-17.5,1,2)}}
 if(h.flash>0&&h.t==='g')glowPts.push([cx+dir*10,fy-13,14,'rgba(255,200,100,.7)']);
 if(h.stun>0&&!h.grabbed&&!host){const a=time*8;g.fillStyle='#ffe066';g.fillRect(h.x+Math.cos(a)*4,fy-25+Math.sin(a),1,1);g.fillRect(h.x-Math.cos(a)*4,fy-25-Math.sin(a),1,1)}
 else if(!host&&(h.flee>0||(h.alert>0&&(h.t==='g'||h.t==='a')))){g.fillStyle='#ffe066';g.fillRect(cx,fy-28,1,3);g.fillRect(cx,fy-24,1,1)}}
function drawGib(b){if(b.part==='cocoon'){drawCocoon(b);return}if(b.part==='organ'){drawOrgan(b);return}if(b.part==='corpse'){drawCorpse(b);return}g.save();g.translate(b.x,b.y);g.rotate(b.rot);g.scale(b.dir,1);g.translate(0,b.part==='top'?12.7:5);drawPerson(b.tm,b.part,{});g.restore()}
function drawDoor(d){const x=d.x*T,y=d.y*T,h=d.n*T,hc=Math.round(h*(1-d.o));
 g.fillStyle='#101418';g.fillRect(x,y,T,h);g.fillStyle='#3e4851';g.fillRect(x,y,2,h);g.fillRect(x+T-2,y,2,h);
 if(hc>0){const dg=g.createLinearGradient(x,0,x+T,0);dg.addColorStop(0,'#59636d');dg.addColorStop(.5,'#7a858f');dg.addColorStop(1,'#3b434b');g.fillStyle=dg;g.fillRect(x+2,y,T-4,hc);
  g.fillStyle='#2b3238';for(let yy=y+3;yy<y+hc-3;yy+=4)g.fillRect(x+2,yy,T-4,1);for(let i=0;i<T-4;i+=2){g.fillStyle=(i/2)%2?'#16181a':'#d9b52c';g.fillRect(x+2+i,y+hc-3,2,3)}}
 const c=d.o>.5?'#5cf28a':'#ff3b4e';g.fillStyle=c;g.fillRect(x+4,y-3,4,2);glowPts.push([x+6,y-2,10,d.o>.5?'rgba(90,255,140,.5)':'rgba(255,50,70,.5)'])}
function drawHatch(){if(!exit)return;const open=fed()>=need(),x=exit.x,y=exit.y;
 g.fillStyle='#0a0d10';g.beginPath();g.arc(x,y,6.5,0,7);g.fill();g.strokeStyle='#5d6873';g.lineWidth=1.5;g.beginPath();g.arc(x,y,6,0,7);g.stroke();
 g.fillStyle='#1f262d';for(let i=-4;i<=4;i+=2)g.fillRect(x+i,y-4,1,8);
 g.fillStyle=open?((time*3|0)%2?'#5cf28a':'#2a9a55'):'#d42a44';g.fillRect(x-1,y-10,3,2);
 if(open){const b=Math.sin(time*5)*2;g.fillStyle='#5cf28a';g.fillRect(x-2,y-16+b,5,1);g.fillRect(x-1,y-15+b,3,1);g.fillRect(x,y-14+b,1,1)}
 glowPts.push([x,y,24,open?'rgba(90,255,140,.35)':'rgba(255,40,60,.25)'])}
function drawDrone(t){if(t.dead)return;if(t.kind==='heli'){drawHeli(t);return}const x=t.x,y=t.y+Math.sin(time*3+t.bob)*1.5;
 g.fillStyle='rgba(190,200,210,.45)';g.fillRect(x-9,y-6,6,1);g.fillRect(x+3,y-6,6,1);g.fillStyle='#3a424b';g.fillRect(x-6,y-5,12,1);
 const q=g.createLinearGradient(0,y-4,0,y+3);q.addColorStop(0,'#8a96a3');q.addColorStop(1,'#2f363e');g.fillStyle=q;g.fillRect(x-5,y-4,10,7);g.fillStyle='#1c2126';g.fillRect(x-5,y+3,10,1);
 const lx=x+Math.cos(t.a)*2,ly=y+Math.sin(t.a)*1.5;g.fillStyle='#14080a';g.beginPath();g.arc(lx,ly,2.2,0,7);g.fill();g.fillStyle=t.cd<.3?'#fff':'#ff3b4e';g.fillRect(lx-.5,ly-.5,1.5,1.5);
 glowPts.push([lx,ly,9,'rgba(255,50,70,.5)'])}
function drawChamber(){const c=chamber;if(!c)return;const x=c.x,y=c.y,b=Math.sin(time*2)*1.5;
 g.fillStyle='#262d34';g.fillRect(x-8,y-5,16,5);g.fillStyle='#4b5560';g.fillRect(x-8,y-5,16,1);g.fillStyle='#262d34';g.fillRect(x-8,y-27,16,4);g.fillStyle='#4b5560';g.fillRect(x-8,y-27,16,1);
 g.fillStyle='#3a434c';g.fillRect(x-3,y-34,2,7);g.fillRect(x+2,y-31,2,4);
 if(!c.used){const q=g.createLinearGradient(x-7,0,x+7,0);q.addColorStop(0,'rgba(120,60,230,.55)');q.addColorStop(.5,'rgba(220,170,255,.7)');q.addColorStop(1,'rgba(100,50,210,.55)');g.fillStyle=q;g.fillRect(x-7,y-23,14,18);
  g.fillStyle='#e8eef2';g.fillRect(x-1,y-20+b,3,8);g.fillStyle='#ff5a6e';g.fillRect(x,y-18+b,1,5);g.fillStyle='#cfd8de';g.fillRect(x-2,y-21+b,5,1);g.fillRect(x,y-12+b,1,4);
  for(let i=0;i<3;i++){const by=y-6-((time*12+i*6)%16);g.fillStyle='rgba(240,220,255,.7)';g.fillRect(x-5+i*4,by,1,1)}
  glowPts.push([x,y-14,24,'rgba(180,110,255,.45)']);if(Math.hypot(P.x-x,P.y-y+14)<60)txt('UPGRADE',x,y-46,'#d9b8ff',11)}
 else{g.fillStyle='rgba(30,24,40,.8)';g.fillRect(x-7,y-23,14,18);g.fillStyle='#6a6f78';g.fillRect(x-4,y-20,1,6);g.fillRect(x-3,y-15,3,1);g.fillRect(x+2,y-19,1,5)}
 g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x-6,y-22,1,16)}
function drawSyringe(cx,top,col,fill,drip){const bw=16,bh=76,bt=top+12,bb=bt+bh,ph=bt+3+(bh-7)*(1-fill),hy=top-6+(ph-(bt+3));
 g.fillStyle='#9aa6b0';g.fillRect(cx-2,bb,4,4);g.fillStyle='#e3eaee';g.fillRect(cx-.5,bb+4,1,22);
 g.fillStyle='rgba(190,210,220,.12)';g.fillRect(cx-bw/2,bt,bw,bh);
 if(fill>0){g.fillStyle=col;g.fillRect(cx-bw/2+1,ph+3,bw-2,bb-ph-4);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(cx-bw/2+3,ph+4,2,Math.max(0,bb-ph-6));
  for(let i=0;i<3;i++){const by=bb-4-((time*14+i*9)%Math.max(1,bb-ph-8));g.fillStyle='rgba(255,255,255,.55)';g.fillRect(cx-3+i*3,by,1,1)}rad(g,cx,(ph+bb)/2,30,'rgba(255,255,255,.08)')}
 g.fillStyle='#e3e9ed';g.fillRect(cx-10,hy,20,3);g.fillStyle='#c9d2d8';g.fillRect(cx-1.5,hy+3,3,ph-hy-3);g.fillStyle='#2b3138';g.fillRect(cx-bw/2+1,ph,bw-2,3);
 g.fillStyle='#cfd8de';g.fillRect(cx-13,bt-2,26,2);g.strokeStyle='#cfd8de';g.lineWidth=1;g.strokeRect(cx-bw/2+.5,bt+.5,bw-1,bh-1);
 g.fillStyle='rgba(220,230,235,.6)';for(let i=0;i<8;i++)g.fillRect(cx+bw/2-5,bt+6+i*8,i%2?2:4,1);
 if(drip){const dy=(time*60)%14;g.fillStyle=col;g.fillRect(cx-1,bb+26+dy,2,3)}}
function wrap(s,maxW){g.font='11px "Share Tech Mono",monospace';const out=[];let line='';for(const w of s.split(' ')){const t=line?line+' '+w:w;if(g.measureText(t).width>maxW&&line){out.push(line);line=w}else line=t}if(line)out.push(line);return out}
function drawUpgrade(){const U=UPG,pk=U.pick,t=U.t,k=pk>=0?Math.min(1,t/.4):0,e=k*k*(3-2*k),fade=pk>=0?Math.max(0,1-Math.max(0,t-1.2)/.4):1;
 g.fillStyle='rgba(4,6,8,'+(.8*fade)+')';g.fillRect(0,0,W,H);
 g.globalAlpha=1-k;txt('UPGRADE CHAMBER · INJECT ONE MUTATION',W/2,8,'#d9b8ff',14);g.globalAlpha=1;
 for(let i=0;i<U.opts.length;i++){const o=U.opts[i],D=DEF[o];let x=cardX(i),al=fade;if(pk>=0){if(i===pk)x+=(W/2-CW/2-x)*e;else al=1-k}if(al<=0)continue;
  g.globalAlpha=al;const on=i===U.hov||i===pk;
  g.fillStyle='rgba(12,16,20,.96)';g.fillRect(x,CY,CW,CH);g.strokeStyle=on?D.c:'#2a323a';g.lineWidth=on?2:1;g.strokeRect(x+.5,CY+.5,CW-1,CH-1);
  txt(D.n,x+CW/2,CY+8,D.c,14);txt(UP[o]?'LV '+UP[o]+' > '+(UP[o]+1):(D.ab?'NEW ABILITY':'NEW MUTATION'),x+CW/2,CY+25,'#87939d',11);
  const p2=i===pk?Math.max(0,Math.min(1,(t-.4)/.8)):0,sh=p2>0&&p2<1?(Math.random()-.5)*1.5:0;
  drawSyringe(x+CW/2+sh,CY+44,D.c,1-p2,p2>0&&p2<1);
  wrap(D.d,CW-14).forEach((l,j)=>txt(l,x+CW/2,CY+162+j*13,'#c9d2d8',11));
  txt('['+(i+1)+']',x+CW/2,CY+CH-15,on?D.c:'#87939d',12);g.globalAlpha=1}
 if(pk>=0&&t>1.2){g.globalAlpha=Math.max(0,1-(t-1.2)/.4)*.6;g.fillStyle=DEF[U.opts[pk]].c;g.fillRect(0,0,W,H);g.globalAlpha=1}}
function txt(s,x,y,c,sz,al,font){g.font=(sz||12)+'px '+(font||'"Share Tech Mono",monospace');g.textAlign=al||'center';g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=c;g.fillText(s,x,y)}
