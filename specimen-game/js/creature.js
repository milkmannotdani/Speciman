// ---------- drawing ----------
function tentacle(x0,y0,x1,y1,ph,w0,amp,spiky,claw){const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy);if(d<1)return;
 const n=Math.max(4,Math.ceil(d/3.5)),nx=-dy/d,ny=dx/d,pts=[];
 for(let i=0;i<=n;i++){const s=i/n,w=Math.sin(s*Math.PI)*Math.sin(time*7+ph+s*6)*amp*Math.min(1,d/25);pts.push([x0+dx*s+nx*w,y0+dy*s+ny*w,Math.max(.8,w0*(1-s*.72))])}
 g.lineCap='round';
 const seg=(c,f,ox,oy)=>{g.strokeStyle=c;for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1];g.lineWidth=f(a[2]);g.beginPath();g.moveTo(a[0]+ox,a[1]+oy);g.lineTo(b[0]+ox,b[1]+oy);g.stroke()}};
 seg('#1a0206',w=>w+2,0,0);seg('#86101f',w=>w,0,0);seg('#c8424f',w=>Math.max(.6,w*.28),-w0*.12,-w0*.15);
 if(spiky){g.fillStyle='#e6c8b6';for(let i=2;i<n;i+=2){const a=pts[i],sd=i%4?1:-1,Lh=a[2]*.9+1.5;g.beginPath();g.moveTo(a[0]+nx*sd*a[2]*.4-dx/d,a[1]+ny*sd*a[2]*.4-dy/d);
  g.lineTo(a[0]+nx*sd*(a[2]*.5+Lh)+dx/d*1.5,a[1]+ny*sd*(a[2]*.5+Lh)+dy/d*1.5);g.lineTo(a[0]+nx*sd*a[2]*.4+dx/d,a[1]+ny*sd*a[2]*.4+dy/d);g.fill()}}
 if(claw){const ux=dx/d,uy=dy/d;g.fillStyle='#f0dccb';for(const sd of[-1,1]){g.beginPath();g.moveTo(x1+nx*sd*1.5,y1+ny*sd*1.5);g.lineTo(x1+ux*5+nx*sd*3,y1+uy*5+ny*sd*3);g.lineTo(x1+ux,y1+uy);g.fill()}}}
function chaikin(p,it){for(let k=0;k<it;k++){if(p.length<3)return p;const o=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];o.push({x:a.x*.75+b.x*.25,y:a.y*.75+b.y*.25},{x:a.x*.25+b.x*.75,y:a.y*.25+b.y*.75})}o.push(p[p.length-1]);p=o}return p}
function tentPath(p,w0,amp,claw){p=chaikin(p,3);const L=plen(p);if(L<1)return;const n=Math.max(4,Math.ceil(L/3)),pts=[];
 for(let i=0;i<=n;i++){const d=L*i/n,a=along(p,d),b=along(p,Math.min(L,d+1)),bb=d+1>L?along(p,Math.max(0,d-1)):a,dx=(d+1>L?a.x-bb.x:b.x-a.x),dy=(d+1>L?a.y-bb.y:b.y-a.y),dl=Math.hypot(dx,dy)||1,s=i/n,
  w=Math.sin(s*Math.PI)*Math.sin(time*7+s*6)*amp*Math.min(1,L/25);pts.push([a.x-dy/dl*w,a.y+dx/dl*w,Math.max(.8,w0*(1-s*.72)),dx/dl,dy/dl])}
 g.lineCap='round';
 const seg=(c,f,ox,oy)=>{g.strokeStyle=c;for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1];g.lineWidth=f(a[2]);g.beginPath();g.moveTo(a[0]+ox,a[1]+oy);g.lineTo(b[0]+ox,b[1]+oy);g.stroke()}};
 seg('#1a0206',w=>w+2,0,0);seg('#86101f',w=>w,0,0);seg('#c8424f',w=>Math.max(.6,w*.28),-w0*.12,-w0*.15);
 g.fillStyle='#e6c8b6';for(let i=2;i<n;i+=2){const a=pts[i],sd=i%4?1:-1,ux=a[3],uy=a[4],nx=-uy,ny=ux,Lh=a[2]*.9+1.5;g.beginPath();g.moveTo(a[0]+nx*sd*a[2]*.4-ux,a[1]+ny*sd*a[2]*.4-uy);
  g.lineTo(a[0]+nx*sd*(a[2]*.5+Lh)+ux*1.5,a[1]+ny*sd*(a[2]*.5+Lh)+uy*1.5);g.lineTo(a[0]+nx*sd*a[2]*.4+ux,a[1]+ny*sd*a[2]*.4+uy);g.fill()}
 if(claw){const e=pts[n],ux=e[3],uy=e[4],nx=-uy,ny=ux,x1=e[0],y1=e[1];g.fillStyle='#f0dccb';for(const sd of[-1,1]){g.beginPath();g.moveTo(x1+nx*sd*1.5,y1+ny*sd*1.5);g.lineTo(x1+ux*5+nx*sd*3,y1+uy*5+ny*sd*3);g.lineTo(x1+ux,y1+uy);g.fill()}}}
function drawTail(){const tp=P.tail,n=tp.length;if(n<2)return;g.lineCap='round';
 const w=i=>P.R*.42*(1-i/n)+.8;
 for(const pass of[0,1,2])for(let i=0;i<n-1;i++){const a=tp[i],b=tp[i+1],o=pass===2?-.5:0;g.strokeStyle=['#1a0206','#7a0e1d','#b23d48'][pass];
  g.lineWidth=pass===0?w(i)+2:pass===1?w(i):Math.max(.5,w(i)*.3);g.beginPath();g.moveTo(a.x+o,a.y+o);g.lineTo(b.x+o,b.y+o);g.stroke()}
 g.fillStyle='#e6c8b6';for(let i=1;i<n-1;i++){const a=tp[i],b=tp[i+1],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,ww=w(i);
  for(const sd of[-1,1]){g.beginPath();g.moveTo(a.x+nx*sd*ww*.4,a.y+ny*sd*ww*.4);g.lineTo(a.x+nx*sd*(ww*.5+2.2)-dx/d*2,a.y+ny*sd*(ww*.5+2.2)-dy/d*2);g.lineTo(a.x+nx*sd*ww*.4+dx/d*1.5,a.y+ny*sd*ww*.4+dy/d*1.5);g.fill()}}}
function maw(mx,my,a,w,o,lip){g.save();g.translate(mx,my);g.rotate(a);const rx=w*(.45+.55*o),ry=w;
 g.fillStyle=lip||'#4a0611';g.beginPath();g.ellipse(0,0,rx+1.6,ry+1.6,0,0,7);g.fill();
 const tg=g.createRadialGradient(0,0,0,0,0,ry);tg.addColorStop(0,'#000');tg.addColorStop(.7,'#2a0308');tg.addColorStop(1,'#6a0c1a');g.fillStyle=tg;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.fill();
 const N=Math.max(8,Math.round(w*2.2));
 for(let k=0;k<N;k++){const t=k/N*6.283+.2,bx=Math.cos(t)*rx,by=Math.sin(t)*ry,tl=.45+.35*((k*7)%3)/2,tx=bx*(1-tl),ty=by*(1-tl),px=-Math.sin(t),py=Math.cos(t),bw=w*.2;
  g.fillStyle=k%2?'#e9cdb9':'#d3ad99';g.beginPath();g.moveTo(bx+px*bw,by+py*bw);g.lineTo(tx,ty);g.lineTo(bx-px*bw,by-py*bw);g.fill()}
 for(let k=0;k<N;k+=2){const t=k/N*6.283;if(Math.cos(t)<-.25)continue;const ex=Math.cos(t)*(rx+1),ey=Math.sin(t)*(ry+1),Lh=w*(.55+.3*((k*5)%3)/2),ox=Math.cos(t)*Lh,oy=Math.sin(t)*Lh,cx=-Math.sin(t)*Lh*.4,cy=Math.cos(t)*Lh*.4,bw=w*.17;
  g.fillStyle='#e3c4b0';g.beginPath();g.moveTo(ex-Math.sin(t)*bw,ey+Math.cos(t)*bw);g.quadraticCurveTo(ex+ox*.6+cx,ey+oy*.6+cy,ex+ox+cx,ey+oy+cy);g.lineTo(ex+Math.sin(t)*bw,ey-Math.cos(t)*bw);g.fill()}
 g.restore()}
function eye(x,y,r,lk,blink){g.fillStyle='#1a0205';g.beginPath();g.arc(x,y,r+.9,0,7);g.fill();
 if(blink){g.fillStyle='#7a0e1d';g.fillRect(x-r,y-.5,r*2,1);return}
 const eg=g.createRadialGradient(x-r*.3,y-r*.3,0,x,y,r);eg.addColorStop(0,'#ffe07a');eg.addColorStop(.5,'#ff9a1c');eg.addColorStop(1,'#9a3200');g.fillStyle=eg;g.beginPath();g.arc(x,y,r,0,7);g.fill();
 g.fillStyle='#140100';g.beginPath();g.ellipse(x+lk[0]*r*.3,y+lk[1]*r*.3,Math.max(.5,r*.22),r*.75,0,0,7);g.fill();
 if(r>1.5){g.fillStyle='#fff';g.fillRect(x-r*.45,y-r*.5,1,1)}glowPts.push([x,y,r*3,'rgba(255,140,30,.3)'])}
function drawCreature(x,y,s){const G=P.gr,sp=Math.hypot(P.vx,P.vy),R=P.R*s*(1+.04*Math.sin(time*4)+P.pulse*.18);if(R<.6)return;const fl=P.hurt>0&&(time*20|0)%2;
 const tw=1+.15*UP.tendon;if(s>=1){drawTail();evoBehind(x,y,R,P.fa);for(const a of P.tn)tentacle(x,y,x+(a.x-x)*a.g,y+(a.y-y)*a.g,a.ph,Math.max(2,R*.3)*tw,2.5,a.sp,false);mutBehind(x,y,R,P.fa);mutPowersBehind(x,y,R,P.fa);if(G)tentPath(G.path,Math.max(2.5,R*.34)*tw,G.h?.8:1.4,!G.h)}
 const ux=sp>1?P.vx/sp:0,uy=sp>1?P.vy/sp:0,st=Math.min(.35,sp/350),Ls=[[0,0,R*.72]],n=Math.min(9,4+(P.bio/2|0));
 for(let i=0;i<n;i++){const a=i*2.39996+Math.sin(time*.9+i)*.5,dd=R*(.42+.18*Math.sin(time*1.4+i*1.7)),rr=R*(.4+.12*Math.sin(time*2.1+i*1.3));
  let ox=Math.cos(a)*dd,oy=Math.sin(a)*dd;const al=ox*ux+oy*uy;ox+=ux*al*st-ux*R*st*.7*(i%2);oy+=uy*al*st-uy*R*st*.7*(i%2);Ls.push([ox,oy,rr])}
 g.fillStyle=fl?'#fff':'#160205';for(const l of Ls){g.beginPath();g.arc(x+l[0],y+l[1],l[2]+1.3,0,7);g.fill()}
 if(!fl)for(const l of Ls){const lx=x+l[0],ly=y+l[1],q=g.createRadialGradient(lx-l[2]*.35,ly-l[2]*.45,l[2]*.1,lx,ly,l[2]);q.addColorStop(0,'#e2485a');q.addColorStop(.45,'#a3162d');q.addColorStop(1,'#4a0712');g.fillStyle=q;g.beginPath();g.arc(lx,ly,l[2],0,7);g.fill()}
 g.fillStyle='#d9b6a2';for(let i=1;i<Ls.length;i++){const l=Ls[i],a=Math.atan2(l[1],l[0]),e=l[2],bx=x+l[0]+Math.cos(a)*e*.85,by=y+l[1]+Math.sin(a)*e*.85,Lh=R*.3,pa=a+.5;
  g.beginPath();g.moveTo(bx-Math.sin(a)*1.2,by+Math.cos(a)*1.2);g.lineTo(bx+Math.cos(pa)*Lh,by+Math.sin(pa)*Lh);g.lineTo(bx+Math.sin(a)*1.2,by-Math.cos(a)*1.2);g.fill()}
 g.strokeStyle='rgba(60,0,10,.6)';g.lineWidth=.7;for(let i=0;i<3;i++){const a=i*2.1+time*.2;g.beginPath();g.moveTo(x+Math.cos(a)*R*.2,y+Math.sin(a)*R*.2);g.quadraticCurveTo(x+Math.cos(a+.6)*R*.5,y+Math.sin(a+.6)*R*.5,x+Math.cos(a+.3)*R*.8,y+Math.sin(a+.3)*R*.8);g.stroke()}
 if(s>=1){mutFront(x,y,R,P.fa);mutPowersFront(x,y,R,P.fa);evoFront(x,y,R,P.fa)}
 let ta=P.fa;if(P.vo>.3)ta=P.va;else if(G){const q=G.path[1]||G;ta=Math.atan2(q.y-y,q.x-x)}else if(sp>20)ta=Math.atan2(P.vy,P.vx);else if(ptr.seen&&!ptr.touch)ta=Math.atan2(ptr.y-y,ptr.x-x);
 P.fa+=Math.atan2(Math.sin(ta-P.fa),Math.cos(ta-P.fa))*.15;
 const open=Math.max(0,Math.min(1,(P.vo||0)*1.2+.15+P.pulse*1.5+(G&&G.h?.8:0)+sp/300+.15*Math.sin(time*5)));
 if(P.bio>=7){const l=Ls[2];maw(x+l[0]*1.05,y+l[1]*1.05,Math.atan2(l[1],l[0]),R*.3,open*.7)}
 if(P.bio>=11){const l=Ls[5]||Ls[1];maw(x+l[0]*1.05,y+l[1]*1.05,Math.atan2(l[1],l[0]),R*.28,open*.7)}
 maw(x+Math.cos(P.fa)*R*.55,y+Math.sin(P.fa)*R*.55,P.fa,R*(.48+.18*(P.vo||0)),open);
 const ex=x-Math.cos(P.fa)*R*.25,ey=y-Math.sin(P.fa)*R*.25-R*.12,lk=[Math.cos(P.fa)*.6,Math.sin(P.fa)*.6];
 eye(ex,ey,R*.2,lk,(time*.6)%4<.1);const ne=P.bio>=9?6:4;for(let k=0;k<ne;k++){const a=k/ne*6.283+.4;eye(ex+Math.cos(a)*R*.37,ey+Math.sin(a)*R*.3,R*.09+.6,lk,(time*.6+k*.37)%4<.1)}}
