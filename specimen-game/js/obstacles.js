// ---------- obstacles: breakable grates, steam vents, flying debris ----------
// Grates are solid tiles ('G' in the map). Touching tiles form one grate.
// Vent grates (G) are light; blast grates (H, sealing the exit room) are heavy.
// Break them by yanking with the tentacle, smashing or throwing people into
// them, whipping, pouncing, spitting acid or shooting them while disguised.
function initGrates(heavy,cracks,glass){grates=[];grm=[];for(let y=0;y<ROWS;y++)grm.push(Array(COLS).fill(null));const hv=new Set(heavy),ck=new Set(cracks||[]),gs=new Set(glass||[]);
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(map[y][x]!=='G'||grm[y][x])continue;
  const gr={tiles:[],heavy:false,hp:0,max:0,sh:0,ct:0,yank:0},q=[[x,y]];grm[y][x]=gr;
  while(q.length){const[tx,ty]=q.pop();gr.tiles.push([tx,ty]);if(hv.has(tx+','+ty))gr.heavy=true;if(ck.has(tx+','+ty))gr.crack=true;if(gs.has(tx+','+ty))gr.glass=true;
   for(const[dx,dy]of NB){const nx=tx+dx,ny=ty+dy;if(nx<0||ny<0||nx>=COLS||ny>=ROWS||map[ny][nx]!=='G'||grm[ny][nx])continue;grm[ny][nx]=gr;q.push([nx,ny])}}
  const xs=gr.tiles.map(t=>t[0]),ys=gr.tiles.map(t=>t[1]);gr.x0=Math.min(...xs)*T;gr.y0=Math.min(...ys)*T;gr.x1=(Math.max(...xs)+1)*T;gr.y1=(Math.max(...ys)+1)*T;
  gr.vert=gr.y1-gr.y0>=gr.x1-gr.x0;gr.max=gr.hp=gr.heavy?7:gr.crack?3.2:gr.glass?.6:2.4;gr.cx=(gr.x0+gr.x1)/2;gr.cy=(gr.y0+gr.y1)/2;grates.push(gr)}}
const grateAt=(x,y)=>{const tx=Math.floor(x/T),ty=Math.floor(y/T);return tx>=0&&ty>=0&&tx<COLS&&ty<ROWS&&grm[ty]?grm[ty][tx]:null};
const grateDist=(gr,x,y)=>Math.hypot(Math.max(gr.x0-x,0,x-gr.x1),Math.max(gr.y0-y,0,y-gr.y1));
function nearGrate(x,y,r){let b=null,bd=r;for(const gr of grates){const d=grateDist(gr,x,y);if(d<bd){bd=d;b=gr}}return b}
function hitGrate(gr,amt,x,y){if(!gr||gr.hp<=0)return;gr.hp-=amt*(gr.heavy?.6:1);gr.sh=Math.max(gr.sh,.22);
 if(gr.ct<=0){gr.ct=.12;if(gr.glass){sparks(x,y,5,'#e8f6ff');if(ac)sfx.glass(.3)}else{sparks(x,y,6,'#ffd080');sfx.clang(gr.heavy)}}if(gr.hp<=0)breakGrate(gr,x,y,false)}
function dmgGrateNear(x,y,amt,r){const gr=nearGrate(x,y,r||9);if(gr)hitGrate(gr,amt,x,y);return gr}
function breakGrate(gr,fx,fy,pulled){gr.hp=0;stat('grates');const i=grates.indexOf(gr);if(i>=0)grates.splice(i,1);
 for(const[tx,ty]of gr.tiles){map[ty][tx]='.';grm[ty][tx]=null}
 if(gr.glass){const w=gr.x1-gr.x0,h=gr.y1-gr.y0;for(let k=0;k<50;k++)parts.push({x:gr.x0+Math.random()*w,y:gr.y0+Math.random()*h,vx:(Math.random()-.5)*170+(gr.cx-fx>0?60:-60),vy:-Math.random()*120,life:1.1,c:k%3?'#cfe8ff':'#ffffff',sz:Math.random()<.3?2:1,st:k%4===0});
  if(ac)sfx.glass(1.1);FS.glass++;noiseAt(gr.cx,gr.cy,190,'glass');heat(4,gr.cx,gr.cy);msg='GLASS SHATTERED';msgT=1;if(P.gr&&P.gr.gt===gr){P.gr=null;P.gc=.3}return}
 const cx=gr.cx,cy=gr.cy;let ux=cx-fx,uy=cy-fy;const d=Math.hypot(ux,uy)||1;ux/=d;uy/=d;if(pulled){ux=-ux;uy=-uy}
 const sp=pulled?300:220;if(gr.crack){for(let k=0;k<40;k++)parts.push({x:cx+(Math.random()-.5)*(gr.x1-gr.x0),y:cy+(Math.random()-.5)*(gr.y1-gr.y0),vx:(Math.random()-.5)*160,vy:-Math.random()*140,life:1.2,c:k%2?'#3a434c':'#22282e',sz:2,st:0})}else grateObj(gr,ux*sp+(Math.random()-.5)*60,uy*sp-120);
 sparks(cx,cy,gr.heavy?40:22,'#ffd080');sparks(cx,cy,16,'#8a96a3');for(let k=0;k<14;k++)parts.push({x:cx+(Math.random()-.5)*(gr.x1-gr.x0),y:cy+(Math.random()-.5)*(gr.y1-gr.y0),vx:(Math.random()-.5)*60,vy:-Math.random()*40,life:.9,c:'#5a5f66',sz:1,st:0});
 sg.fillStyle='#2a3036';for(const[tx,ty]of gr.tiles){const x=tx*T,y=ty*T;if(gr.vert){sg.fillRect(x+1,y,2,2+(hash(tx,ty)*3|0));sg.fillRect(x+T-3,y+T-3,2,3)}else{sg.fillRect(x,y+1,2+(hash(tx,ty)*3|0),2);sg.fillRect(x+T-4,y+T-3,3,2)}}
 shake=Math.max(shake,gr.heavy?9:5);sfx.tear(gr.heavy);msg=gr.crack?'THE WALL CRUMBLES · A SECRET ROOM':gr.heavy?'BLAST GRATE TORN OPEN':'GRATE TORN OFF';msgT=1.6;
 if(P.gr&&P.gr.gt===gr){P.gr=null;P.gc=.3}}
// the tentacle latches onto a grate it reaches; yank (shake the mouse, pull away) to tear it off
function grateLatch(G,tx,ty){if(G.h||G.gib||G.gt||G.ob)return false;const gr=nearGrate(G.x,G.y,6);if(!gr)return false;if(gr.glass){hitGrate(gr,1,G.x,G.y);return false}if(grateDist(gr,tx,ty)>16)return false;
 G.gt=gr;G.gx=Math.max(gr.x0+1,Math.min(gr.x1-1,G.x));G.gy=Math.max(gr.y0+1,Math.min(gr.y1-1,G.y));sfx.latch();sfx.clang(gr.heavy);return true}
function grateYank(G,dt){const gr=G.gt;if(gr.hp<=0||grates.indexOf(gr)<0){P.gr=null;P.gc=.2;return}
 const path=pathTo(G.gx,G.gy),Lp=plen(path);if(Lp>G.lim*1.2){P.gr=null;P.gc=.3;return}
 const j=gr.sh>0?(Math.random()-.5)*2:0;G.path=path;G.len=Lp;G.x=G.gx+j;G.y=G.gy+j;G.path[G.path.length-1]={x:G.x,y:G.y};
 const v=dt>0&&G.px!=null?Math.hypot(ptr.x-G.px,ptr.y-G.py)/dt:0;G.px=ptr.x;G.py=ptr.y;G.sv=(G.sv||0)+(v-(G.sv||0))*.3;
 const shakeK=ptr.seen&&!ptr.touch?Math.min(3,G.sv/260):1,pull=Lp>34?.6:0,rate=(.8+shakeK+pull)*(1+.25*UP.tendon);
 gr.hp-=rate*dt*(gr.heavy?.6:1);gr.sh=.12;gr.yank=1;G.yt=(G.yt||0)-dt;
 if(G.yt<=0){G.yt=.18;sparks(G.x,G.y,3,'#ffd080');if(Math.random()<.5)sfx.creak(gr.heavy);shake=Math.max(shake,1.5)}
 if(gr.hp<=0)breakGrate(gr,P.x,P.y,true)}
// steam vents: hiss, then a scalding jet for a moment
function updObstacles(dt){for(const gr of grates){gr.sh=Math.max(0,gr.sh-dt);gr.ct-=dt;gr.yank=Math.max(0,gr.yank-dt*3)}
 for(const v of vents){const c=(time+v.ph)%4.2,on=c>=3,warn=c>=2.5&&c<3,near=Math.abs(wd(v.x,P.x))<W*.7;
  if(on&&!v.on&&near)sfx.steam(Math.max(.15,1-Math.abs(wd(v.x,P.x))/360));v.on=on;
  if((on&&Math.random()<dt*60)||(warn&&Math.random()<dt*10))steam.push({x:v.x+(Math.random()-.5)*4,y:v.y-2,vx:(Math.random()-.5)*14,vy:on?-(110+Math.random()*60):-30,r:on?2:1.4,t:0,T:on?.6+Math.random()*.4:.5});
  if(!on)continue;const inJet=(x,y)=>Math.abs(wd(x,v.x))<8&&y<v.y+2&&y>v.y-46;
  if(state==='play'){if(P.mode==='blob'&&inJet(P.x,P.y)&&!buf('toxin')){hurt();P.vy=Math.min(P.vy,-170)}else if(P.mode==='host'&&inJet(P.host.x,P.host.y-5)){hurt();P.host.vy=-200}}
  for(const h of hum)if(!h.dead&&h!==P.host&&!h.grabbed&&inJet(h.x,h.y-4)){hush(h);sfx.scream();kill(h);for(let k=0;k<10;k++)steam.push({x:h.x,y:h.y-6,vx:(Math.random()-.5)*40,vy:-40,r:2,t:0,T:.7})}}
 for(let i=steam.length-1;i>=0;i--){const s=steam[i];s.t+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy*=Math.pow(.35,dt);s.r+=dt*9;if(s.t>=s.T||steam.length>260)steam.splice(i,1)}
 for(let i=debris.length-1;i>=0;i--){const d=debris[i];d.t+=dt;if(d.t>9){debris.splice(i,1);continue}if(d.rest)continue;
  d.vy=Math.min(500,d.vy+620*dt);d.x+=d.vx*dt;if(solidAt(d.x,d.y)){d.x-=d.vx*dt;d.vx*=-.35;d.vr*=.5;if(Math.abs(d.vx)>60){sfx.clang(d.heavy);sparks(d.x,d.y,4)}}
  d.y+=d.vy*dt;if(solidAt(d.x,d.y+3)){d.y-=d.vy*dt;if(d.vy>80){sfx.clang(d.heavy);sparks(d.x,d.y+3,5)}d.vy*=-.3;d.vx*=.6;d.vr*=.5;if(Math.abs(d.vy)<40&&Math.abs(d.vx)<12){d.rest=true;d.rot=Math.round(d.rot/(Math.PI/2))*Math.PI/2}}
  d.rot+=d.vr*dt;const sp=Math.hypot(d.vx,d.vy);
  if(sp>180)for(const h of hum)if(!h.dead&&h!==P.host&&Math.abs(wd(h.x,d.x))<7&&Math.abs(h.y-4-d.y)<10){hush(h);blood(h.x,h.y-6,30,120);kill(h);d.vx*=.6}}}
function drawGrateBars(x,y,w,h,vert,heavy,dmg,seed){const fr=heavy?'#4a535c':'#3c444c',bar=heavy?'#8f9aa4':'#7d8892',hi=heavy?'#c3ccd3':'#aab4bc';
 g.fillStyle='rgba(6,8,10,.55)';g.fillRect(x,y,w,h);g.fillStyle=fr;g.fillRect(x,y,w,2);g.fillRect(x,y+h-2,w,2);g.fillRect(x,y,2,h);g.fillRect(x+w-2,y,2,h);
 const n=vert?Math.max(2,Math.round((w-4)/(heavy?3.2:2.6))):Math.max(2,Math.round((h-4)/(heavy?3.2:2.6))),L=vert?h-4:w-4;
 for(let i=0;i<n;i++){const miss=dmg>.55&&hash(i,seed)<(dmg-.5)*1.4;if(miss)continue;const k=(i+.5)/n,bend=dmg*3.2*Math.sin(i*2.3+seed)*(hash(i,seed+1)<.6?1:0),bw=heavy?1.6:1.1;
  g.strokeStyle=bar;g.lineWidth=bw;g.beginPath();if(vert){const bx=x+2+k*(w-4);g.moveTo(bx,y+2);g.quadraticCurveTo(bx+bend,y+2+L/2,bx,y+2+L)}else{const by=y+2+k*(h-4);g.moveTo(x+2,by);g.quadraticCurveTo(x+2+L/2,by+bend,x+2+L,by)}g.stroke();
  g.strokeStyle=hi;g.lineWidth=.5;g.stroke()}
 g.fillStyle=fr;const br=heavy?3:2;if(vert){for(let yy=y+6;yy<y+h-4;yy+=heavy?7:9)g.fillRect(x+1,yy,w-2,heavy?2:1)}else{for(let xx=x+6;xx<x+w-4;xx+=heavy?7:9)g.fillRect(xx,y+1,heavy?2:1,h-2)}
 g.fillStyle='#b8c2ca';for(const[bx,by]of[[x+1,y+1],[x+w-2,y+1],[x+1,y+h-2],[x+w-2,y+h-2]])g.fillRect(bx,by,1,1);
 if(heavy){for(let i=0;i<(vert?h:w);i+=4){g.fillStyle=(i/4)%2?'#16181a':'#d9b52c';if(vert){g.fillRect(x,y+i,2,2);g.fillRect(x+w-2,y+i+2,2,2)}else{g.fillRect(x+i,y,2,2);g.fillRect(x+i+2,y+h-2,2,2)}}}}
function drawCrack(gr,j){const dmg=1-gr.hp/gr.max;for(const[tx,ty]of gr.tiles){const x=tx*T+j,y=ty*T;g.fillStyle='#0d1013';g.fillRect(x,y,T,T);g.fillStyle='#12161a';g.fillRect(x+(hash(tx,ty)*8|0),y+(hash(ty,tx)*8|0),3,2)}
 g.strokeStyle='rgba(120,130,140,'+(.35+dmg*.5)+')';g.lineWidth=.7;g.beginPath();const cx=gr.cx+j,cy=gr.cy;g.moveTo(cx-2,gr.y0+1);g.lineTo(cx+1,cy-3);g.lineTo(cx-2,cy+2);g.lineTo(cx+2,gr.y1-1);g.moveTo(cx+1,cy-3);g.lineTo(cx+4,cy-6);if(dmg>.3){g.moveTo(cx-2,cy+2);g.lineTo(cx-5,cy+5)}g.stroke()}
function drawGrates(){for(const gr of grates){const dmg=1-gr.hp/gr.max,j=gr.sh>0?(Math.random()-.5)*(1.2+gr.yank*1.5):0,w=gr.x1-gr.x0,h=gr.y1-gr.y0;if(gr.glass){drawGlass(gr,j);continue}if(gr.crack){drawCrack(gr,j);if(state==='play'&&P.mode==='blob'&&grateDist(gr,P.x,P.y)<36)txt('CRACKED WALL',gr.cx,gr.y0-14,'#87939d',9);continue}
  drawGrateBars(gr.x0+j,gr.y0+j*.5,w,h,gr.vert,gr.heavy,dmg,gr.tiles[0][0]+gr.tiles[0][1]*7);
  if(gr.heavy){const on=(time*2|0)%2;g.fillStyle=on?'#ff3b4e':'#5a1018';const lx=gr.vert?gr.cx:gr.x0+4,ly=gr.vert?gr.y0-3:gr.cy;g.fillRect(lx-1,ly-1,3,2);if(on)glowPts.push([lx,ly,10,'rgba(255,50,70,.5)'])}
  if(state==='play'&&P.mode==='blob'&&grateDist(gr,P.x,P.y)<70)txt(gr.heavy?'BLAST GRATE':'GRATE',gr.cx,gr.y0-14,gr.heavy?'#ffb24a':'#c9d2d8',9)}
 for(const d of debris){g.save();g.translate(d.x,d.y);g.rotate(d.rot);g.globalAlpha=Math.min(1,(9-d.t)/1.5);drawGrateBars(-d.w/2,-d.h/2,d.w,d.h,d.vert,d.heavy,.8,7);g.restore()}g.globalAlpha=1}
function drawVents(){for(const v of vents){const x=v.x,y=v.y;g.fillStyle='#22282e';g.fillRect(x-5,y-2,10,2);g.fillStyle='#4f5a64';g.fillRect(x-5,y-2,10,1);g.fillStyle='#0b0d0f';for(let i=-4;i<4;i+=2)g.fillRect(x+i,y-1,1,1);
  const c=(time+v.ph)%4.2;if(c>=2.5&&c<3){g.fillStyle='#ff9a3c';g.fillRect(x+4,y-3,1,1)}}
 for(const s of steam){const a=(1-s.t/s.T)*.45;g.fillStyle='rgba(225,232,238,'+a+')';g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()}}
