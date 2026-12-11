// ---------- loading floors and pre-rendering the background ----------
function load(i,bio,Lo){lvi=i;L=Lo||LV[i];L.ft=0;if(i===0)WI.planet=0;WI.on=false;WI.pct=0;WI.hives=[];WI.band=-1;WI.eatN=0;WI.news='';COLS=L.cols||40;WW=COLS*T;camX=0;exit=null;if(L.city){L.map=genCity(MP.mode==='surv'&&MP.go?MP.go.seed:(Math.random()*1e9)|0);C={army:0,threat:1,t:0,sp:[],nextCh:12,dna:2,perks:{},dnaFx:0}}map=[];acid=[];dm=[];doors=[];vents=[];steam=[];debris=[];CS=null;const hvy=[],crk=[];initFeatures();hum=[];tur=[];bul=[];parts=[];veins=[];eaten=0;roarFx=null;doorHint=false;
 for(let y=0;y<ROWS;y++){const row=(L.map[y]||'').padEnd(COLS,'#').slice(0,COLS).split(''),drow=[];
  for(let x=0;x<COLS;x++){const c=row[x],cx=x*T+T/2,cy=y*T+T/2;drow.push(null);
   if(c==='S')P={x:cx,y:cy,vx:0,vy:0,bio,max:14+4*UP.hide,hurt:0,wc:0,xc:0,qc:0,zc:0,bc:0,hc:0,kc:0,tc:0,nc:0,lc:0,camo:0,frz:0,vtog:false,vm:1,vo:0,pounce:0,rg:0,whip:null,rc:0,gc:0,sc:0,gr:null,tn:[],tail:[],cr:4,R:8+bio*.75,pulse:0,fa:-1.57,mode:'blob',host:null,mt:0,ex:0,ey:0,blown:false};
   else if('sgfzk'.includes(c))hum.push(mkHum(cx,(y+1)*T-5.6,c));
   else if(c==='m')spawnClone(cx,cy);
   else if(c==='T')tur.push({x:cx,y:cy,cd:1.5,a:1.57,dead:false,bob:hash(x,y)*6,hp:2});
   else if(c==='X')exit={x:cx,y:cy};
   else if(c==='H'){row[x]='G';hvy.push(x+','+y)}
   else if(c==='K'){row[x]='G';crk.push(x+','+y)}
   else if(featureTile(c,x,y,cx,cy,row));
   else if(c==='V')vents.push({x:cx,y:(y+1)*T,ph:hash(x,y)*4.2,on:0,hs:0});
   if(c==='D'){let d=y>0&&map[y-1][x]==='D'?dm[y-1][x]:null;if(!d){d={x,y,n:0,o:0,t:0};doors.push(d)}d.n++;drow[x]=d}
   else if(!'#A,GW'.includes(row[x]))row[x]='.';if(c==='A')acid.push({x,y,top:y===0||(L.map[y-1]||'')[x]!=='A'})}
  map.push(row);dm.push(drow)}
 initGrates(hvy,crk);pairPipes();initSurface();globs=[];puddles=[];chamber=null;gibs=[];ropes=[];SPL=null;MARKS=[];fires=[];clones=[];bosses=[];shells=[];quills=[];larvae=[];clouds=[];spears=[];pods=[];
 if(L.city){for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++)if(map[y][x]!=='#'&&map[y+1][x]==='#'&&map[y-1][x]!=='#')C.sp.push({x:x*T+6,y:(y+1)*T-5.6,street:y===21&&map[y][x]==='.'});
  for(let k=0;k<22;k++){const p=C.sp[Math.random()*C.sp.length|0];if(Math.abs(p.x-P.x)>60)hum.push(mkHum(p.x,p.y,'c'))}
  let best=null,bs=1e9;for(const p of C.sp){if(p.street)continue;const d=Math.abs(p.x-(P.x+300));if(d<bs){bs=d;best=p}}}
 else{const sx=Math.floor(P.x/T),sy=Math.floor(P.y/T),B=bfs(sx,sy,99);let mx=0;for(const c of B.q)mx=Math.max(mx,B.D[c]);let best=null,bs=1e9;
  for(const c of B.q){const tx=c%COLS,ty=c/COLS|0;if(ty<1||map[ty][tx]!=='.'||map[ty-1][tx]!=='.'||!wall(tx,ty+1)||B.D[c]<6)continue;if(hum.some(h=>Math.floor(h.x/T)===tx&&Math.abs(h.y-(ty*T+6))<8))continue;
   const sc=Math.abs(B.D[c]-mx*.55)+hash(tx,ty+i)*2;if(sc<bs){bs=sc;best={x:tx*T+6,y:(ty+1)*T,tx,ty,used:false}}}chamber=best}
 placeFloorBoss();if(!RUN.director&&!MP.mode)spawnDirector();stain=cnv();sg=stain.getContext('2d');L.startBio=bio;L.startUP={...UP};L.d0=exit&&P?Math.hypot(P.x-exit.x,P.y-exit.y):1;L.sx=P.x;L.sy=P.y;syncBtns();msg=L.city?'THE SURFACE · DEVOUR EVERYTHING':L.name;msgT=3.5;renderBg()}
const restart=()=>{Object.assign(UP,L.startUP);load(lvi,Math.max(4,L.startBio),L.set||L.hunt?L:undefined)};

function renderBg(){bg=cnv();const b=bg.getContext('2d');GL=[];lamps=[];const glows=GL;
 if(L.city)cityBg(b);else labBg(b);
 const dist=[];for(let y=0;y<ROWS;y++){dist.push([]);for(let x=0;x<COLS;x++){let d=9;if(map[y][x]!=='#')d=0;else for(let r=1;r<=3&&d===9;r++)for(let yy=y-r;yy<=y+r;yy++)for(let xx=x-r;xx<=x+r;xx++)if(yy>=0&&xx>=0&&yy<ROWS&&xx<COLS&&map[yy][xx]!=='#')d=Math.min(d,r);dist[y].push(d)}}
 for(let ty=0;ty<ROWS;ty++)for(let tx=0;tx<COLS;tx++){if(map[ty][tx]!=='#')continue;const d=dist[ty][tx],x=tx*T,y=ty*T;
  if(d>=3){b.fillStyle='#030405';b.fillRect(x,y,T,T);continue}
  if(d===2){b.fillStyle='#07090b';b.fillRect(x,y,T,T);if(hash(tx,ty)<.3){b.fillStyle='#0c0f12';b.fillRect(x+(hash(tx,ty+1)*8|0),y+(hash(tx+1,ty)*8|0),3,2)}continue}
  b.fillStyle=L.city?(ty<22?cityPL().wall:'#1d1f24'):'#0b0e11';b.fillRect(x,y,T,T);if(L.city&&ty<22){b.fillStyle=cityPL().brick;for(let r=0;r<T;r+=4){b.fillRect(x,y+r,T,1);b.fillRect(x+((r/4+tx)%2?3:9),y+r,1,4)}}for(let i=0;i<3;i++){b.fillStyle='#12161a';b.fillRect(x+(hash(tx*5+i,ty)*10|0),y+(hash(tx,ty*5+i)*10|0),2,1)}
  const op=(dx,dy)=>!wall(tx+dx,ty+dy);
  if(op(0,-1)){b.fillStyle='#8b98a5';b.fillRect(x,y,T,1);b.fillStyle='#56626e';b.fillRect(x,y+1,T,2);b.fillStyle='#2a323a';b.fillRect(x,y+3,T,2);if(hash(tx,ty+3)<.18)for(let i=0;i<T;i+=4){b.fillStyle='#b8931f';b.fillRect(x+i,y+3,2,1)}}
  if(op(0,1)){b.fillStyle='#2b343d';b.fillRect(x,y+T-3,T,1);b.fillStyle='#1a2026';b.fillRect(x,y+T-2,T,2)}
  if(op(-1,0)){b.fillStyle='#46525e';b.fillRect(x,y,1,T);b.fillStyle='#232a31';b.fillRect(x+1,y,1,T)}
  if(op(1,0)){b.fillStyle='#2c353e';b.fillRect(x+T-1,y,1,T);b.fillStyle='#181d22';b.fillRect(x+T-2,y,1,T)}}
 for(let ty=0;ty<ROWS-2;ty++)for(let tx=1;tx<COLS-1;tx++){if(!wall(tx,ty)||wall(tx,ty+1)||wall(tx,ty+2))continue;const x=tx*T+6,y=(ty+1)*T;
  if(lamps.some(l=>Math.hypot(l.x-x,l.y-y)<90)||hash(tx+lvi,ty*3)<.45)continue;lamps.push({x,y})}
 for(const l of lamps){if(l.st)continue;b.fillStyle='#4b545d';b.fillRect(l.x-6,l.y,12,2);b.fillStyle='#fff1cc';b.fillRect(l.x-5,l.y+2,10,1)}
 light=cnv();const l=light.getContext('2d');l.fillStyle=L.city?cityPL().amb:(L.amb||'#545a66');l.fillRect(0,0,WW,H);l.globalCompositeOperation='lighter';
 for(const p of lamps){rad(l,p.x,p.y+10,130,L.lampc||'rgba(255,205,160,.55)');rad(l,p.x,p.y+30,60,'rgba(255,220,180,.3)')}
 if(chamber)glows.push([chamber.x,chamber.y-12,22,'rgba(170,100,255,.35)']);
 for(const a of acid)if(a.top)glows.push([a.x*T+6,a.y*T+4,14,'rgba(140,255,80,.3)']);
 for(const q of glows)rad(l,q[0],q[1],q[2]*2.5,q[3]);
  glow=cnv();const gl=glow.getContext('2d');for(const p of lamps)rad(gl,p.x,p.y+2,14,'rgba(255,235,190,.7)');for(const q of glows)rad(gl,q[0],q[1],q[2],q[3])}
