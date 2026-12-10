// ---------- people, doors, hatch, drones, chambers, upgrade screen ----------
const SK='#d9a07a',SKD='#a86f52';
function limb(p,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.stroke()}
const sgm=(o,a,l)=>[o[0]+Math.sin(a)*l,o[1]+Math.cos(a)*l];
function poly(pts,c){g.fillStyle=c;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const p of pts)g.lineTo(p[0],p[1]);g.closePath();g.fill()}
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
// local space: feet at (0,0), facing +x, up is -y
function drawPerson(h,part,o){const gd=h.t==='g'||h.t==='a',ar=h.t==='a',cvl=h.t==='c',mv=Math.abs(h.vx)>2&&!h.thrown&&!h.grabbed,s=mv?Math.sin(h.wt*.3):0,hang=h.grabbed||h.thrown,kick=hang?Math.sin(time*13+h.x):0;
 const hip=[0,-9],sh=[0,-15.4],hd=o.ent?[-.9,-18.7]:[.2,-19.4];
 const la=hang?.45+kick*.5:(mv?s*.6:.07),lb=hang?-.25-kick*.5:(mv?-s*.6:-.07);
 const kb=a=>hang?.7:mv?Math.max(0,-a)*1.1+.12:.04;
 const leg=a=>{const k=sgm(hip,a,4.7);return[hip,k,sgm(k,a-kb(a),4.6)]},L1=leg(lb),L2=leg(la);
 let aA,aB,eb=.4;if(o.flail){aA=Math.PI-.5+Math.sin(time*16)*.5;aB=Math.PI+.3+Math.sin(time*16+2)*.5;eb=-.5}else if(gd){aA=1.15;aB=1.3;eb=.45}else{aA=-s*.55;aB=s*.55}
 const arm=a=>{const e=sgm(sh,a,3.8);return[sh,e,sgm(e,a+eb,3.4)]},A1=arm(aB),A2=arm(aA);
 const pants=ar?'#3b4228':cvl?(h.pc||'#2c3040'):gd?'#1d2431':'#2c3040',pantsD=ar?'#2a2f1c':gd?'#121823':'#1c1f2a',top=ar?'#56623a':cvl?(h.col||'#888'):gd?'#3f5a86':'#e2e8ec',topD=ar?'#3a4426':cvl?(h.colD||'#555'):gd?'#28395a':'#9fadb7',shoe='#0b0c0f';
 const up=part!=='bot',bot=part!=='top';
 const foot=(p,c)=>{g.fillStyle=c;g.fillRect(p[0]-1,p[1]-1,3,1.6)};
 if(up){limb(A1,1.9,topD);dot(A1[2][0],A1[2][1],.9,SKD)}
 if(bot){limb(L1,2.4,pantsD);foot(L1[2],shoe);limb(L2,2.4,pants);foot(L2[2],shoe);
  if(h.t==='s'){poly([[-2.5,-9.8],[2.3,-9.8],[3,-5.2],[-3.1,-5.2]],top);poly([[-2.5,-9.8],[-.6,-9.8],[-1,-5.2],[-3.1,-5.2]],topD)}
  else{g.fillStyle='#0f1114';g.fillRect(-2.3,-10.2,4.6,1.3);g.fillStyle='#c9a227';g.fillRect(.6,-10,1,1)}}
 if(up){poly([[-2.8,-16.1],[2.7,-16.1],[2.3,-9.3],[-2.4,-9.3]],top);poly([[-2.8,-16.1],[-.4,-16.1],[-.7,-9.3],[-2.4,-9.3]],topD);
  if(gd){poly([[-2.4,-15.6],[2.4,-15.6],[2,-11],[-2,-11]],ar?'#2f361f':'#1a2538');g.fillStyle='#e3c04a';g.fillRect(1,-14.8,1,1)}
  else if(h.t==='s'){g.fillStyle='#6aa0c0';g.fillRect(.6,-16,1,2.6);g.fillStyle='#3a7bd5';g.fillRect(-1.4,-13.6,.8,1.8)}
  g.fillStyle=SKD;g.fillRect(-.7,-17.3,1.4,1.4);
  dot(hd[0],hd[1],2.7,SK);g.fillStyle=SKD;g.beginPath();g.arc(hd[0],hd[1],2.7,Math.PI*.5,Math.PI*1.5);g.fill();
  if(gd){g.fillStyle=ar?'#3d4626':'#26324a';g.beginPath();g.arc(hd[0],hd[1]-.3,3.05,Math.PI,Math.PI*2);g.fill();g.fillRect(hd[0]-3,hd[1]-.6,6.4,1);g.fillStyle=ar?'#1a1d12':'#6fb3d9';g.fillRect(hd[0]+.6,hd[1]-.2,2.2,.9)}
  else{g.fillStyle=h.t==='s'?'#3b2a20':(h.hair||'#3b2a20');g.beginPath();g.arc(hd[0],hd[1]-.2,2.85,Math.PI*.92,Math.PI*1.95);g.fill();g.fillRect(hd[0]-2.8,hd[1]-.6,1.5,2.4);if(h.t==='s'){g.fillStyle='rgba(170,220,235,.9)';g.fillRect(hd[0]+.9,hd[1]-.4,1.8,.8)}}
  g.fillStyle=o.poss?'#ff2b3d':'#1a1a1a';g.fillRect(hd[0]+1.3,hd[1]-.3,.9,.9);
  if(o.ent){g.fillStyle='#2a0006';g.fillRect(hd[0]+1.4,hd[1]+.9,1.1,1.6)}
  limb(A2,1.9,top);dot(A2[2][0],A2[2][1],.9,SK);
  if(gd&&!o.flail){limb([[.2,-12.6],[8.6,-12.9]],1.4,'#24282d');g.fillStyle='#3a3f45';g.fillRect(-1,-12.8,2,2);if(o.flash){g.fillStyle='#ffd27a';g.fillRect(8.4,-14.2,3,2.8)}}}
 if(part==='top'){g.fillStyle='#8e0f24';g.beginPath();g.ellipse(0,-9.3,2.5,1,0,0,7);g.fill();g.fillStyle='#d9c7b8';g.fillRect(-.4,-9.6,.8,.8)}
 if(part==='bot'){g.fillStyle='#8e0f24';g.beginPath();g.ellipse(0,-9.8,2.5,1,0,0,7);g.fill()}}
function drawHuman(h){const dir=h.dir||1,host=P.host===h,ent=host&&P.mode==='enter',poss=host&&P.mode==='host',rp=P.rip&&P.rip.h===h?P.rip.t/.25:(P.gr&&P.gr.h===h?Math.min(1,(P.gr.strain||0)/.3)*.5:0);
 const jit=h.grabbed||(host&&P.mode!=='host')?1:0,jx=jit?(Math.random()-.5)*(1.5+rp*3):0,cx=Math.round(h.x),fy=Math.round(h.y+5.6);
 const flail=h.grabbed||h.thrown||ent||(h.flee>0&&Math.abs(h.vx)>2);
 g.save();g.translate(cx+jx,fy);g.scale(dir,1+rp*.25);drawPerson(h,'all',{ent,poss,flail,flash:h.flash>0});g.restore();
 if(poss){glowPts.push([cx+dir*1.5,fy-19.6,5,'rgba(255,40,60,.6)']);if((time*.8)%3<.25){g.fillStyle='#9e1029';g.fillRect(cx+dir*1.5,fy-17.5,1,2)}}
 if(h.flash>0&&h.t==='g')glowPts.push([cx+dir*10,fy-13,14,'rgba(255,200,100,.7)']);
 if(h.stun>0&&!h.grabbed&&!host){const a=time*8;g.fillStyle='#ffe066';g.fillRect(h.x+Math.cos(a)*4,fy-25+Math.sin(a),1,1);g.fillRect(h.x-Math.cos(a)*4,fy-25-Math.sin(a),1,1)}
 else if(!host&&(h.flee>0||(h.alert>0&&(h.t==='g'||h.t==='a')))){g.fillStyle='#ffe066';g.fillRect(cx,fy-28,1,3);g.fillRect(cx,fy-24,1,1)}}
function drawGib(b){g.save();g.translate(b.x,b.y);g.rotate(b.rot);g.scale(b.dir,1);g.translate(0,b.part==='top'?12.7:5);drawPerson(b.tm,b.part,{});g.restore()}
function drawDoor(d){const x=d.x*T,y=d.y*T,h=d.n*T,hc=Math.round(h*(1-d.o));
 g.fillStyle='#101418';g.fillRect(x,y,T,h);g.fillStyle='#3e4851';g.fillRect(x,y,2,h);g.fillRect(x+T-2,y,2,h);
 if(hc>0){const dg=g.createLinearGradient(x,0,x+T,0);dg.addColorStop(0,'#59636d');dg.addColorStop(.5,'#7a858f');dg.addColorStop(1,'#3b434b');g.fillStyle=dg;g.fillRect(x+2,y,T-4,hc);
  g.fillStyle='#2b3238';for(let yy=y+3;yy<y+hc-3;yy+=4)g.fillRect(x+2,yy,T-4,1);for(let i=0;i<T-4;i+=2){g.fillStyle=(i/2)%2?'#16181a':'#d9b52c';g.fillRect(x+2+i,y+hc-3,2,3)}}
 const c=d.o>.5?'#5cf28a':'#ff3b4e';g.fillStyle=c;g.fillRect(x+4,y-3,4,2);glowPts.push([x+6,y-2,10,d.o>.5?'rgba(90,255,140,.5)':'rgba(255,50,70,.5)'])}
function drawHatch(){if(!exit)return;const open=eaten>=need(),x=exit.x,y=exit.y;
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
