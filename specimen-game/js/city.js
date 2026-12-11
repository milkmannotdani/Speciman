// ---------- levels ----------
// ---------- the surface ----------
let C={army:0,threat:1,t:0,sp:[],nextCh:12,dna:2,perks:{},dnaFx:0};
const CIV=[['#b33a3a','#7a2424'],['#3a6fb3','#244a7a'],['#d6b13a','#9a7d22'],['#4a9a5a','#2f6a3c'],['#8a5ab3','#5e3a7d'],['#e07a3a','#a3531f'],['#d8d8d8','#9a9a9a'],['#3a3a3f','#222226']];
const HAIR=['#3b2a20','#1a1410','#8a5a2a','#d8b860','#7a7a7a','#a33a1a'];
const SKINS=[['#f2cba8','#c99a78'],['#e3ae86','#b47c5a'],['#c98c60','#96623e'],['#a46c46','#764829'],['#734a2d','#4d2d18'],['#52331f','#351f10']];
const HAIRC=['#3b2a20','#1a1410','#8a5a2a','#d8b860','#7a7a7a','#a33a1a','#0e0c0b','#5a3a22'];
// looks and voice for one person; kept on the person so gibs and the possession close-up match
function traits(h){const r=Math.random;h.fem=r()<(h.t==='a'?.15:h.t==='g'?.25:.45);const sk=SKINS[r()*SKINS.length|0];h.sk=sk[0];h.skd=sk[1];
 h.hs=h.fem?[1,2,5,4,1,0][r()*6|0]:[0,0,3,4,0,6][r()*6|0];h.hc=HAIRC[r()*HAIRC.length|0];if(r()<.12)h.hc='#8f8f8f';
 h.gl=r()<(h.t==='s'?.5:.15);h.bd=!h.fem&&r()<.28;h.ec=['#3a6aa8','#5a3a1a','#3a7a4a','#2a1a10','#6a8a9a'][r()*5|0];
 h.tie=['#8a1a2a','#1a3a6a','#2a2a2a','#6a5a1a','#3a5a2a'][r()*5|0];h.vp=r()*2-1;h.vi=r()*8|0;h.fs=r()*1e9|0;h.out=h.fem?r()*4|0:r()*3|0;h.bag=h.t==='c'&&r()<.3;h.clip=h.t==='s'&&r()<.4;
 if(typeof alienize==='function')alienize(h);if(typeof nameFor==='function')h.nm=nameFor(h);return h}
function mkHum(x,y,t){const c=CIV[Math.random()*CIV.length|0];return traits({x,y,vx:0,vy:0,t,dir:Math.random()<.5?-1:1,stun:0,alert:0,flee:0,cd:.5,wt:0,flash:0,dead:false,grabbed:false,thrown:false,
 col:c[0],colD:c[1],pc:['#2c3040','#3a3a50','#4a3a2a','#2a3a4a','#3a4a6a','#1e1e22'][Math.random()*6|0],hair:HAIRC[0]})}
function genCity(seed){const rnd=rng32(seed),N=200,m=[];for(let y=0;y<ROWS;y++)m.push(Array(N).fill('.'));for(let x=0;x<N;x++){m[22][x]='#';m[23][x]='#'}
 let x=14;while(x<N-14){x+=4+(rnd()*6|0);const w=9+(rnd()*7|0);if(x+w>N-10)break;{const z=LMZ.find(z=>x<z[1]&&x+w>z[0]);if(z){x=z[1];continue}}const top=4+(rnd()*11|0);
  for(let y=top;y<=21;y++){m[y][x]='#';m[y][x+w-1]='#';for(let xx=x+1;xx<x+w-1;xx++)m[y][xx]=','}
  for(let xx=x;xx<x+w;xx++)m[top][xx]='#';
  let side=0;for(let fy=top+4;fy<=18;fy+=4){for(let xx=x+1;xx<x+w-1;xx++)m[fy][xx]='#';const sx=side?x+w-3:x+1;m[fy][sx]=m[fy][sx+1]=',';side^=1}
  m[20][x]=m[21][x]=m[20][x+w-1]=m[21][x+w-1]=',';
  for(let fy=top+1;fy<19;fy+=4){if(rnd()<.5)m[fy+1][x]=m[fy+2][x]=',';if(rnd()<.5)m[fy+1][x+w-1]=m[fy+2][x+w-1]=','}
  x+=w}
 m[21][6]='S';return m.map(r=>r.join(''))}
const cityPL=()=>MP.mode?PLANETS[0]:planet();
function cityBg(b){const gy=22*T,PL=cityPL(),ik=WI.on&&!MP.mode?WI.pct/100:0;let q=b.createLinearGradient(0,0,0,gy);q.addColorStop(0,PL.sky[0]);q.addColorStop(.6,PL.sky[1]);q.addColorStop(1,PL.sky[2]);b.fillStyle=q;b.fillRect(0,0,WW,H);
 if(ik>0){const r=b.createLinearGradient(0,0,0,gy);r.addColorStop(0,'rgba(120,0,20,'+ik*.25+')');r.addColorStop(1,'rgba(255,40,30,'+ik*.45+')');b.fillStyle=r;b.fillRect(0,0,WW,gy)}
 for(let i=0;i<500;i++){b.fillStyle='rgba(255,255,255,'+(.2+hash(i,5)*.6)+')';b.fillRect(hash(i,6)*WW|0,hash(i,7)*150|0,1,1)}
 skyBody(b,PL.moon);
 for(const[layer,col,hmin,hmax,lit]of[[0,PL.sil[0],70,190,.06],[1,PL.sil[1],40,130,.1]]){let x=0,k=0;while(x<WW){const w=24+hash(k,layer+30)*50|0,h=hmin+hash(k,layer+40)*(hmax-hmin)|0;b.fillStyle=col;b.fillRect(x,gy-h,w,h);
   for(let wy=gy-h+5;wy<gy-6;wy+=6)for(let wx=x+3;wx<x+w-3;wx+=5)if(hash(wx,wy+layer)<lit){b.fillStyle=hash(wy,wx)<ik?'rgba(255,60,40,.7)':PL.win;b.fillRect(wx,wy,2,2)}if(ik>0&&layer===0&&hash(k,77)<ik*.8){const fx=x+w/2,fy=gy-h;for(let i=0;i<6;i++){b.fillStyle='rgba(40,30,30,'+(.25-i*.03)+')';b.beginPath();b.arc(fx+i*5+Math.sin(i)*4,fy-8-i*14,6+i*3,0,7);b.fill()}b.fillStyle='rgba(255,120,40,.8)';b.fillRect(fx-3,fy-3,6,3);GL.push([fx,fy-2,18,'rgba(255,110,40,.5)'])}
   x+=w+(hash(k,layer+50)*8|0);k++}}
 for(let ty=0;ty<ROWS;ty++)for(let tx=0;tx<COLS;tx++){if(map[ty][tx]!==',')continue;const x=tx*T,y=ty*T;b.fillStyle='#2a2327';b.fillRect(x,y,T,T);b.fillStyle='#302830';b.fillRect(x+((tx+ty)%2?2:8),y,1,T);
  if(tx%3===1&&ty%4===2&&map[ty+1]&&map[ty+1][tx]===','){const lit=hash(tx,ty)<.5;b.fillStyle='#121318';b.fillRect(x+1,y+2,10,9);b.fillStyle=lit?'#e8c070':'#18263c';b.fillRect(x+2,y+3,8,7);b.fillStyle=lit?'#f6dc98':'#22344f';b.fillRect(x+2,y+3,8,2);b.fillStyle='#121318';b.fillRect(x+6,y+3,1,7);if(lit)GL.push([x+6,y+6,14,'rgba(255,200,110,.35)'])}
  if(wall(tx,ty+1)){const h=hash(tx*7,ty*3);if(h<.12){b.fillStyle='#5a2f34';b.fillRect(x,y+6,T,6);b.fillStyle='#6e3a40';b.fillRect(x,y+5,T,2)}else if(h<.22){b.fillStyle='#3b3128';b.fillRect(x+1,y+7,10,1);b.fillRect(x+2,y+8,1,4);b.fillRect(x+9,y+8,1,4);b.fillStyle='#202830';b.fillRect(x+3,y+3,6,4);b.fillStyle='#6ad0ff';b.fillRect(x+4,y+4,4,2);GL.push([x+6,y+5,8,'rgba(100,200,255,.3)'])}
   else if(h<.28){b.fillStyle='#2f6a3c';b.beginPath();b.arc(x+6,y+6,3.5,0,7);b.fill();b.fillStyle='#6a4a30';b.fillRect(x+4,y+8,4,4)}else if(h<.32){b.fillStyle='#c9ccd0';b.fillRect(x+2,y+1,7,11);b.fillStyle='#9aa0a6';b.fillRect(x+2,y+5,7,1)}}}
 const CAR=['#8a2a2a','#2a4a8a','#c9b23a','#3a3a3a','#d8d8d8','#2a6a4a'];
 for(let tx=2;tx<COLS-4;tx++){if(map[21][tx]!=='.'||map[21][tx+3]!=='.'||map[21][tx+1]!=='.'||map[21][tx+2]!=='.')continue;const h=hash(tx,99);const x=tx*T,y=gy;
  if(h<.07){const c=CAR[hash(tx,98)*CAR.length|0];b.fillStyle=c;b.fillRect(x+2,y-12,40,8);b.fillRect(x+10,y-18,22,7);b.fillStyle='#1b2430';b.fillRect(x+12,y-17,8,5);b.fillRect(x+22,y-17,8,5);b.fillStyle='#0b0b0b';b.beginPath();b.arc(x+11,y-3,3.5,0,7);b.arc(x+33,y-3,3.5,0,7);b.fill();b.fillStyle='#ffe9a8';b.fillRect(x+40,y-11,2,2);b.fillStyle='#c42a2a';b.fillRect(x+2,y-11,2,2);tx+=5}
  else if(h<.1){b.fillStyle='#b02a2a';b.fillRect(x+4,y-7,4,7);b.fillRect(x+3,y-8,6,2)}}
 for(let tx=3;tx<COLS-2;tx+=11){if(map[21][tx]!=='.')continue;const x=tx*T+6,y=gy-38;b.fillStyle='#2b3036';b.fillRect(x-1,y,2,gy-y);b.fillRect(x-1,y,8,2);b.fillStyle='#fff1cc';b.fillRect(x+4,y+2,5,1);lamps.push({x:x+6,y:y+2,st:1})}
 b.fillStyle='#14161a';b.fillRect(6*T,gy,T,2);b.fillStyle='#3a3d42';b.fillRect(6*T-2,gy-2,T+4,2)}
function wrapAll(){const f=o=>{if(o.x<0||o.x>=WW){const s=o.x<0?WW:-WW;o.x+=s;return s}return 0};
 if(P.mode==='blob'){const s=f(P);if(s){for(const p of P.tail)p.x+=s;P.tn=[];if(P.gr)endGrab()}}
 for(const a of[hum,bul,globs,quills,larvae,gibs,parts,tur,clones,bosses,fires,shells])for(const o of a)f(o);if(SPL)f(SPL)}
function cityTick(dt){C.t-=dt;if(C.t>0)return;C.t=.6;hum=hum.filter(h=>!h.dead||h===P.host);tur=tur.filter(t=>!t.dead);
 const th=1+Math.floor(eaten/6);if(th>C.threat){C.threat=th;msg='THREAT LEVEL '+th+(th===3?' · AIR SUPPORT DEPLOYED':'');msgT=2.4;sfx.door()}
 const off=p=>Math.abs(wd(p.x,camX+W/2))>W/2+24,civ=hum.filter(h=>h.t==='c').length,arm=hum.filter(h=>h.t==='a').length,hel=tur.filter(t=>t.kind==='heli').length;
 if(civ<30){const c=C.sp.filter(off);if(c.length){const p=c[Math.random()*c.length|0];hum.push(mkHum(p.x,p.y,'c'))}}
 if(arm<Math.min(2+C.threat*2,24)){const c=C.sp.filter(p=>p.street&&off(p)&&Math.abs(wd(p.x,P.x))<W*.95);if(c.length){const p=c[Math.random()*c.length|0],h=mkHum(p.x,p.y,C.threat>=3&&Math.random()<.18?'f':C.threat>=2&&Math.random()<.2?'k':'a');h.alert=4;h.dir=wd(P.x,p.x)>0?1:-1;hum.push(h)}}
 if(C.threat>=5&&!C.tank){C.tank=1;const sd=Math.random()<.5?-1:1;spawnBoss('tank',md(P.x+sd*(W*.6),WW),21*T,false);msg='A SIEGE TANK ROLLS IN';msgT=3;sfx.horn()}
 if(C.threat>=10&&!C.robot){C.robot=1;const sd=Math.random()<.5?-1:1;spawnBoss('robot',md(P.x+sd*(W*.7),WW),22*T-40,false);msg='THE TITAN WALKER IS COMING';msgT=3;sfx.horn()}
 const wh=C.threat>=3?Math.min(3,Math.floor((C.threat-1)/2)):0;
 if(hel<wh){const sd=Math.random()<.5?-1:1;tur.push({kind:'heli',x:L.wrap?md(camX+W/2+sd*(W/2+60),WW):camX+W/2+sd*(W/2+60),y:40,vx:0,cd:2,a:0,dead:false,bob:Math.random()*6,hp:9,r:13,side:-sd})}
 if(chamber&&chamber.used&&eaten>=C.nextCh){const c=C.sp.filter(p=>!p.street&&Math.abs(wd(p.x,P.x))>120&&Math.abs(wd(p.x,P.x))<500);if(c.length){const p=c[Math.random()*c.length|0];chamber={x:p.x,y:p.y+5.6,tx:Math.floor(p.x/T),ty:Math.floor(p.y/T),used:false};C.nextCh=eaten+15;msg='NEW UPGRADE CHAMBER DETECTED';msgT=2.4}}}
function updHeli(t,dt,vis,tp){if(Math.random()<dt*.15)t.side=-t.side;const tx=tp.x+t.side*95,ty=38+Math.sin(time*.7+t.bob)*10;t.vx+=(Math.max(-75,Math.min(75,wd(tx,t.x)*1.2))-t.vx)*Math.min(1,dt*1.5);t.x+=t.vx*dt;t.y+=(ty-t.y)*Math.min(1,dt);
 t.a=Math.atan2(tp.y-t.y,tp.x-t.x);t.cd-=dt;const d=Math.hypot(tp.x-t.x,tp.y-t.y);if(t.hp<4&&Math.random()<dt*20)parts.push({x:t.x-6,y:t.y-3,vx:(Math.random()-.5)*20,vy:-30,life:.8,c:'#555',sz:2,st:0});
 if(vis&&d<300&&los(t.x,t.y+7,tp.x,tp.y)){if(t.cd<=0){shoot(t.x+(t.vx<0?-10:10),t.y+5,250,tp,false);t.burst=(t.burst||0)+1;t.cd=t.burst%4?.13:1.5;t.flash=.05}}else t.cd=Math.max(t.cd,.5);t.flash=(t.flash||0)-dt}
function drawHeli(t){const x=t.x,y=t.y,f=t.vx<0?-1:1;g.fillStyle='rgba(255,240,200,.05)';g.beginPath();g.moveTo(x+f*6,y+6);g.lineTo(x+f*6-30+Math.sin(time)*20,22*T);g.lineTo(x+f*6+30+Math.sin(time)*20,22*T);g.fill();
 g.save();g.translate(x,y);g.scale(f,1);g.rotate(Math.max(-.2,Math.min(.2,t.vx/400)));
 g.fillStyle='#262c1e';g.fillRect(-25,-2,15,3);g.fillRect(-26,-7,3,8);g.fillStyle='rgba(200,210,200,.5)';g.fillRect(-27,(time*50|0)%2?-10:-6,1,7);
 g.fillStyle='#262c1e';g.beginPath();g.ellipse(0,0,11,5.5,0,0,7);g.fill();g.fillStyle='#3d4630';g.beginPath();g.ellipse(-1,-1.5,9,3.2,0,0,7);g.fill();
 g.fillStyle='rgba(140,190,215,.8)';g.beginPath();g.ellipse(6,-.5,4.2,3,0,0,7);g.fill();g.fillStyle='#14170f';g.fillRect(-7,7,16,1);g.fillRect(-4,5,1,2);g.fillRect(5,5,1,2);
 g.fillStyle='#111';g.fillRect(7,3,7,1.5);if(t.flash>0){g.fillStyle='#ffd27a';g.fillRect(14,1.5,3,4)}
 g.fillStyle='#14170f';g.fillRect(-1,-8,2,3);g.fillStyle='rgba(210,220,210,.55)';const r=Math.sin(time*60)*20;g.fillRect(-Math.abs(r)-2,-9,Math.abs(r)*2+4,1);g.restore();
 glowPts.push([x+f*6,y+6,14,'rgba(255,240,200,.45)']);if((time*2|0)%2)glowPts.push([x-f*24,y-6,6,'rgba(255,40,40,.8)'])}

// moons and planets hanging in the sky of each world
function skyBody(b,k){const x=WW*.22,y=46;
 if(k==='earth'){rad(b,x,y,34,'rgba(120,180,255,.25)');b.fillStyle='#2a5aa8';b.beginPath();b.arc(x,y,10,0,7);b.fill();b.fillStyle='#3a9a4a';b.beginPath();b.arc(x-3,y-2,4,0,7);b.arc(x+4,y+3,3,0,7);b.fill();b.fillStyle='rgba(255,255,255,.6)';b.fillRect(x-6,y-6,5,1);b.fillRect(x+1,y+6,6,1);return}
 if(k==='giant'){rad(b,x,y+20,90,'rgba(255,190,120,.18)');for(let i=0;i<9;i++){b.fillStyle=['#c88a5a','#e0b080','#a8684a','#d8a070'][i%4];b.beginPath();b.ellipse(x,y+20-36+i*8,Math.sqrt(Math.max(0,44*44-(-36+i*8+4)**2)),4,0,0,7);b.fill()}b.fillStyle='rgba(160,60,40,.8)';b.beginPath();b.ellipse(x+12,y+30,7,4,0,0,7);b.fill();return}
 if(k==='twin'){rad(b,x,y,40,'rgba(230,225,200,.22)');b.fillStyle='#e9e4d0';b.beginPath();b.arc(x,y,11,0,7);b.fill();b.fillStyle='#d8c0e8';b.beginPath();b.arc(x+34,y+18,6,0,7);b.fill();return}
 if(k==='ring'){rad(b,x,y,44,'rgba(255,220,160,.2)');b.strokeStyle='rgba(240,210,160,.7)';b.lineWidth=2;b.beginPath();b.ellipse(x,y,26,6,-.25,0,7);b.stroke();b.fillStyle='#d8b070';b.beginPath();b.arc(x,y,12,0,7);b.fill();b.strokeStyle='rgba(240,210,160,.8)';b.beginPath();b.ellipse(x,y,26,6,-.25,Math.PI*1.05,Math.PI*1.95,true);b.stroke();return}
 rad(b,x,y,40,'rgba(230,225,200,.25)');b.fillStyle='#e9e4d0';b.beginPath();b.arc(x,y,13,0,7);b.fill();b.fillStyle='#d2ccb6';b.beginPath();b.arc(x-4,y-3,3,0,7);b.arc(x+5,y+4,2,0,7);b.fill()}
