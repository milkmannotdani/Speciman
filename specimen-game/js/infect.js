// ---------- world infection: past 1000 biomass on the surface ----------
// At 1000 biomass (solo, on the surface) you are too big to hide: the world
// infection meter starts. Eating, hives and infected people raise it; at 100%
// the planet falls, spore pods launch, and you land on the next world.
const PLANETS=[
 {n:'EARTH',sky:['#070a16','#1a1628','#43263a'],moon:'moon',sil:['#151a2a','#0e121d'],win:'rgba(230,190,110,.55)',wall:'#3a2b28',brick:'#2a1e1c',inner:'#2a2327',amb:'#66708a',sea:[40,90,170],land:[60,130,70]},
 {n:'MARS COLONY',sky:['#140806','#4a2214','#a8583a'],moon:'earth',sil:['#3a1c12','#2a140c'],win:'rgba(255,200,140,.6)',wall:'#4a2a1c',brick:'#38201a',inner:'#2e2220',amb:'#8a6a5a',sea:[150,70,40],land:[190,110,70]},
 {n:'EUROPA STATION',sky:['#02060e','#0a1a30','#2a4a6a'],moon:'giant',sil:['#0e1a2a','#08121e'],win:'rgba(160,220,255,.6)',wall:'#2a3644',brick:'#1e2834',inner:'#1e2630',amb:'#6a7a9a',sea:[150,190,220],land:[220,225,230]},
 {n:'KEPLER-442b',sky:['#04120c','#103a28','#358050'],moon:'twin',sil:['#0e2a1c','#082014'],win:'rgba(200,255,160,.6)',wall:'#24382a',brick:'#1a2a1e',inner:'#1c261e',amb:'#6a8a70',sea:[30,110,110],land:[70,160,60],alien:[['#7ab86a','#4a8a3a'],['#5aa08a','#3a7060']]},
 {n:'TAU CETI PRIME',sky:['#140a02','#4a2a06','#b8822a'],moon:'ring',sil:['#3a2408','#2a1804'],win:'rgba(255,230,140,.6)',wall:'#4a3a22',brick:'#3a2c18',inner:'#2e2618',amb:'#8a7a5a',sea:[160,110,40],land:[210,170,90],alien:[['#8a7ac8','#5a4a98'],['#a07ab8','#704a88']]},
 {n:'GLIESE 581g',sky:['#0e0216','#3a0a4a','#842a84'],moon:'twin',sil:['#2a0a36','#1c0624'],win:'rgba(255,160,255,.6)',wall:'#3a2244',brick:'#2a1834',inner:'#24182a',amb:'#7a5a8a',sea:[90,40,130],land:[170,90,170],alien:[['#c8c8d8','#9898b0'],['#9ad0d0','#6aa0a0']]}];
const hsl=(h,s,l)=>'hsl('+(h%360)+','+s+'%,'+l+'%)';
// past the named worlds, planets are made up from the index, forever
function planet(i){i=i??WI.planet;if(i<PLANETS.length)return PLANETS[i];const r=lrng(i*977+13),h=r()*360,h2=(h+60+r()*120)%360,
 L=['XK','HD','TRAPPIST','LHS','WOLF','ROSS','KOI','GJ'][r()*8|0];
 return{n:L+'-'+(100+(r()*900|0))+String.fromCharCode(98+(i%6)),sky:[hsl(h,50,4),hsl(h,45,13),hsl(h,40,32)],moon:['moon','giant','twin','ring'][r()*4|0],sil:[hsl(h,35,12),hsl(h,35,8)],win:'hsla('+h2+',90%,75%,.6)',
  wall:hsl(h,25,20),brick:hsl(h,25,14),inner:hsl(h,20,15),amb:hsl(h,18,46),sea:[r()*200|0,r()*200|0,r()*200|0],land:[r()*220|0,r()*220|0,r()*220|0],alien:[[hsl(h2,40,60),hsl(h2,40,42)],[hsl(h2+30,35,55),hsl(h2+30,35,38)]]}}
const WI={on:false,pct:0,planet:0,hives:[],eatN:0,band:-1,news:'',newsX:0,shown:{},cs:null,globe:null,gt:0};
const infMul=()=>1/(1+WI.planet*.35);
const NEWS=[[0,'BREAKING: A MASSIVE ORGANISM IS LOOSE IN THE CITY'],[5,'MARTIAL LAW DECLARED · CITIZENS TOLD TO STAY INDOORS'],[12,'HOSPITALS OVERRUN BY THE INFECTED'],[20,'OUTBREAK SPREADS TO NEIGHBOURING STATES'],[30,'BORDERS CLOSED · FLIGHTS GROUNDED WORLDWIDE'],
 [42,'GOVERNMENTS EVACUATE CAPITALS'],[55,'CONTACT LOST WITH THREE CONTINENTS'],[68,'MILITARY COMMAND HAS FALLEN SILENT'],[80,'LAST BROADCAST: IT IS EVERYWHERE'],[92,'...SIGNAL LOST...']];
function alienize(h){if(typeof L==='undefined'||!L||!L.city||!WI)return;const pl=planet();if(!pl.alien)return;const s=pl.alien[Math.random()*pl.alien.length|0];h.alien=1;h.sk=s[0];h.skd=s[1];h.hs=3;h.bd=false;h.gl=false}
function infectStart(){WI.on=true;WI.eatN=0;msg='TOO BIG TO HIDE · INFECT THE WORLD';msgT=4;sfx.roar();shake=8;WI.news=NEWS[0][1];WI.newsX=W;WI.shown={0:1};spawnHive()}
function infectEat(){if(!WI.on)return;WI.pct=Math.min(100,WI.pct+.3*infMul());if(++WI.eatN>=10){WI.eatN=0;spawnHive()}}
function spawnHive(){if(WI.hives.length>=10)return;let best=null,bd=1e9;for(const p of C.sp){const d=Math.abs(wd(p.x,P.x));if(d<bd&&d>16){bd=d;best=p}}if(!best)return;
 WI.hives.push({x:best.x,y:best.y+5.6,hp:40,t:0,sp:1.5+Math.random(),vt:0,eye:0});msg='A HIVE TAKES ROOT';msgT=1.6;sfx.burst()}
function updInfect(dt){if(!L.city||MP.mode)return;if(!WI.on){if(P.bio>=1000)infectStart();return}
 const mul=infMul();WI.pct=Math.min(100,WI.pct+WI.hives.length*.05*mul*dt);
 for(let i=WI.hives.length-1;i>=0;i--){const hv=WI.hives[i];hv.t+=dt;hv.sp-=dt;hv.vt-=dt;
  if(hv.vt<=0){hv.vt=.8+Math.random();if(veins.length<120)veins.push({x:hv.x+(Math.random()-.5)*8,y:hv.y-2,a:Math.random()<.5?0:Math.PI,left:26+Math.random()*30,w:1.6})}
  if(hv.sp<=0){hv.sp=1.6+Math.random()*1.2;let tg=null,bd=70;for(const h of hum){if(h.dead||h.inf||h===P.host||h.grabbed)continue;const d=Math.hypot(wd(h.x,hv.x),h.y-hv.y);if(d<bd){bd=d;tg=h}}
   if(tg&&hum.filter(h=>h.inf&&!h.dead).length<30){infectHuman(tg);for(let k=0;k<12;k++)parts.push({x:hv.x,y:hv.y-10,vx:wd(tg.x,hv.x)*2+(Math.random()-.5)*40,vy:-60-Math.random()*40,life:.8,c:'#c8d86a',sz:1,st:0})}}
  for(let j=bul.length-1;j>=0;j--){const b=bul[j];if(!b.f&&Math.abs(wd(b.x,hv.x))<9&&b.y>hv.y-16&&b.y<hv.y+2){bul.splice(j,1);hv.hp--;blood(b.x,b.y,6,60)}}
  if(hv.hp<=0){WI.hives.splice(i,1);blood(hv.x,hv.y-6,60,150);sfx.burst();msg='A HIVE WAS DESTROYED';msgT=1.6}}
 // soldiers who cannot see you fire on the nearest hive
 for(const h of hum){if(h.dead||h.t!=='a'||h.inf||h.grabbed||h.stun>0||h===P.host)continue;h.hcd=(h.hcd||0)-dt;if(h.hcd>0)continue;h.hcd=.7;
  let hv=null,bd=170;for(const q of WI.hives){const d=Math.abs(wd(q.x,h.x));if(d<bd&&Math.abs(q.y-h.y)<40){bd=d;hv=q}}if(!hv)continue;
  if(seen()&&Math.hypot(wd(P.x,h.x),P.y-h.y)<240)continue;h.dir=wd(hv.x,h.x)>0?1:-1;h.flash=.07;shoot(h.x+h.dir*6,h.y-4,260,{x:hv.x,y:hv.y-6},false)}
 const band=Math.floor(WI.pct/10);if(band!==WI.band){WI.band=band;renderBg()}
 for(const[k,s]of NEWS)if(WI.pct>=k&&!WI.shown[k]){WI.shown[k]=1;WI.news=s;WI.newsX=W}
 WI.newsX-=dt*55;if(WI.pct>=100&&state==='play'){sfx.roar();sfx.clear();planetFallFilm(()=>{state='worldcs';WI.cs={t:0}})}}
function infectHuman(h){h.inf=true;h.thrall=1e9;h.flee=0;h.stun=0;h.alert=0;h.say=null;WI.pct=Math.min(100,WI.pct+.12*infMul());blood(h.x,h.y-8,10,60)}
function drawHives(){for(const hv of WI.hives){const k=Math.min(1,hv.t/2.5),r=(4+7*k)*(1+.08*Math.sin(time*4+hv.x)),x=hv.x,y=hv.y;
  g.fillStyle='#1a0206';g.beginPath();g.ellipse(x,y,r+3,r*.8+2,0,Math.PI,Math.PI*2);g.fill();
  const q=g.createRadialGradient(x-r*.3,y-r*.6,1,x,y,r*1.2);q.addColorStop(0,'#e2485a');q.addColorStop(.5,'#a3162d');q.addColorStop(1,'#4a0712');g.fillStyle=q;g.beginPath();g.ellipse(x,y,r+2,r*.8+1,0,Math.PI,Math.PI*2);g.fill();
  for(let i=0;i<4;i++){const a=-Math.PI/2+(i-1.5)*.7+Math.sin(time*2+i)*.2;tentacle(x+Math.cos(a)*r*.6,y-r*.4,x+Math.cos(a)*(r+8*k),y-r*.6-(8+i%2*6)*k,i,1.4,1.5,false,false)}
  let tg=null,bd=120;for(const h of hum){if(h.dead||h.inf)continue;const d=Math.abs(wd(h.x,x));if(d<bd){bd=d;tg=h}}const lk=tg?[Math.sign(wd(tg.x,x))*.7,-.2]:[Math.sin(time*.7)*.6,0];
  if(k>.5)eye(x,y-r*.55,r*.32,lk,(time*.5+x)%5<.12);if(hv.hp<40){g.fillStyle='#2a0006';g.fillRect(x-7,y-r-7,14,2);g.fillStyle='#ff5a6e';g.fillRect(x-7,y-r-7,14*hv.hp/40,2)}
  if(Math.random()<.2)parts.push({x:x+(Math.random()-.5)*r,y:y-r*.8,vx:(Math.random()-.5)*12,vy:-30,life:.9,c:'rgba(200,216,106,.8)',sz:1,st:0});glowPts.push([x,y-r*.5,r*2.2,'rgba(255,40,60,.25)'])}}
// ---------- the globe ----------
const GW=44;let GCV=null;
function lands(lon,lat,seed){return Math.sin(lon*2+seed)*Math.cos(lat*3-seed*.7)+.6*Math.sin(lon*5+lat*2+seed*2)+.35*Math.sin(lon*11-lat*7+seed*3)+.4*Math.cos(lat*2.4)}
function renderGlobe(c,R,pct,rot,pl,full){const S=R*2,im=c.createImageData(S,S),d=im.data,seed=WI.planet*1.7+.5,lo0=1.1+seed,la0=.4;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const nx=(x+.5-R)/R,ny=(y+.5-R)/R,r2=nx*nx+ny*ny,i=(y*S+x)*4;if(r2>1){d[i+3]=0;continue}const nz=Math.sqrt(1-r2),lat=Math.asin(-ny),lon=Math.atan2(nx,nz)+rot;
  const land=lands(lon,lat,seed)>.35,cd=Math.acos(Math.max(-1,Math.min(1,Math.sin(lat)*Math.sin(la0)+Math.cos(lat)*Math.cos(la0)*Math.cos(lon-lo0)))),reach=pct/100*Math.PI*1.08,
   inf=full||cd+.35*Math.sin(lon*6+lat*5)<reach;let col=land?pl.land:pl.sea;if(inf)col=land?[150+40*Math.sin(time*4+lon*3),20,35]:[90,10,25];
  const sh=.25+.75*Math.max(0,nz*.8-nx*.35-ny*.25);d[i]=col[0]*sh;d[i+1]=col[1]*sh;d[i+2]=col[2]*sh;d[i+3]=255}
 c.putImageData(im,0,0)}
function drawGlobeHud(){if(!WI.on||!L.city||MP.mode)return;if(!GCV){GCV=document.createElement('canvas');GCV.width=GCV.height=GW}
 if(WI.gt--<=0){WI.gt=3;renderGlobe(GCV.getContext('2d'),GW/2,WI.pct,time*.25,planet(),false)}
 const x=W-GW-8,y=H-GW-58;rad(g,x+GW/2,y+GW/2,GW*.9,'rgba(255,40,60,'+(.12+WI.pct/400)+')');g.drawImage(GCV,x,y);
 txt(planet().n,W-6,y-12,'#c9d2d8',9,'right');txt('INFECTED '+WI.pct.toFixed(1)+'%',W-6,y+GW+3,'#ff6b7a',10,'right');txt('HIVES '+WI.hives.length,W-6,y+GW+15,'#e2485a',9,'right');
 if(WI.news){const ny=38;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,ny,W,11);g.fillStyle='#c42a2a';g.fillRect(0,ny,34,11);txt('NEWS',17,ny+1,'#fff',9);g.save();g.beginPath();g.rect(36,ny,W-36,11);g.clip();
  g.font='9px "Share Tech Mono",monospace';const tw=g.measureText(WI.news).width;if(WI.newsX<36-tw)WI.newsX=W;txt(WI.news,WI.newsX,ny+1,'#e9eef2',9,'left');g.restore()}}
// the city tints red as the world falls
function infectTint(){if(!WI.on||!L.city||MP.mode)return;const k=WI.pct/100;g.globalCompositeOperation='multiply';g.fillStyle='rgb(255,'+(255-k*95|0)+','+(255-k*85|0)+')';g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
// ---------- a world falls: cutscene and the jump to the next planet ----------
function updWorldCS(dt){const c=WI.cs;c.t+=dt;if(c.t>=7)nextPlanet()}
function nextPlanet(){stat('planets');const keep={dna:C.dna,perks:C.perks},bio=P.bio;WI.planet++;WI.pct=0;WI.hives=[];WI.band=-1;WI.cs=null;WI.shown={};WI.news='';
 load(LV.length-1,bio);Object.assign(C,keep);C.threat=1+WI.planet*2;WI.on=true;state='play';spawnHive();msg='LANDFALL · '+planet().n+' · INFECT IT';msgT=4;sfx.clear()}
function drawWorldCS(){const t=WI.cs.t,pl=planet(),nx=planet(WI.planet+1);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#020306';g.fillRect(0,0,W,H);
 for(let i=0;i<140;i++){g.fillStyle='rgba(255,255,255,'+(.2+hash(i,9)*.6)+')';g.fillRect(hash(i,1)*W|0,hash(1,i)*H|0,1,1)}
 if(!WI.cs.cv){WI.cs.cv=document.createElement('canvas');WI.cs.cv.width=WI.cs.cv.height=96;WI.cs.nv=document.createElement('canvas');WI.cs.nv.width=WI.cs.nv.height=96}
 const z=t<3?1:Math.max(.35,1-(t-3)/2.2*.65),R=48;renderGlobe(WI.cs.cv.getContext('2d'),R,100,t*.4,pl,true);
 const gx=W/2-(t<3?0:Math.min(1,(t-3)/2)*150),gy=H/2,sz=200*z;rad(g,gx,gy,sz*.75,'rgba(255,30,50,'+(.35+.15*Math.sin(t*5))+')');g.imageSmoothingEnabled=false;g.drawImage(WI.cs.cv,gx-sz/2,gy-sz/2,sz,sz);
 if(t>3){const k=Math.min(1,(t-3)/2),px=W-60-(1-k)*40,ps=30+k*70;WI.gn=(WI.gn||0)+1;if(WI.gn%4===0||!WI.cs.nr){WI.cs.nr=1;const sv=WI.planet;WI.planet++;renderGlobe(WI.cs.nv.getContext('2d'),R,0,t*.3,nx,false);WI.planet=sv}
  g.drawImage(WI.cs.nv,px-ps/2,gy-ps/2,ps,ps);
  for(let i=0;i<9;i++){const s=((t-3.2)*.45+i*.11)%1;if(t<3.2+i*.15)continue;const x0=gx+sz*.3,y0=gy+(i-4)*6,x=x0+(px-x0)*s,y=y0+(gy-y0)*s+Math.sin(s*Math.PI)*(i-4)*10;
   g.fillStyle='#e2485a';g.beginPath();g.ellipse(x,y,3,2,0,0,7);g.fill();g.fillStyle='rgba(255,120,60,.6)';g.fillRect(x-8,y-.5,6,1)}}
 g.imageSmoothingEnabled=true;
 if(t<3.2)txt(pl.n+' HAS FALLEN',W/2,26,'#ff6b7a',34,'center','Teko,sans-serif');
 if(t>2.2&&t<3.2)txt('the world is flesh now',W/2,H-40,'#c9d2d8',12);
 if(t>3.4){txt('SPORE PODS LAUNCHED',W/2,22,'#ffb24a',22,'center','Teko,sans-serif');txt('NEXT WORLD: '+nx.n,W/2,H-40,'#e9eef2',14)}
 if(t>6.5){g.fillStyle='rgba(255,255,255,'+Math.min(1,(t-6.5)*2)+')';g.fillRect(0,0,W,H)}}
