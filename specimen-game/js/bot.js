// ---------- the bot rival: plays Race or Survival when no one joins ----------
// It is not a full simulation: it drives the same presence fields a human rival
// sends (floor, position, progress, time, eaten), so every rival display just works.
const BOT_PAL=['#d7a8ff','#7a3cc4','#2a0f48','BOT'];
function botNew(mode){return{mode,lvl:0,frac:0,t:0,ftime:botFloorTime(0),x:0,y:0,fa:0,st:'play',ate:0,fin:null,path:null,pathLvl:-1,
 deathT:110+Math.random()*200,tx:null,ty:0,et:0,pres:{g:'spec',mode,st:'play'}}}
function botFloorTime(l){return(70+l*10)*(.8+Math.random()*.45)}
// shortest route from this floor's start to its hatch, walking through doors
function botPath(){const N=COLS*ROWS,prev=new Int32Array(N).fill(-1),s=Math.floor(L.sx/T)+Math.floor(L.sy/T)*COLS,e=Math.floor(exit.x/T)+Math.floor(exit.y/T)*COLS,q=[s];prev[s]=s;
 for(let i=0;i<q.length;i++){const c=q[i];if(c===e)break;const x=c%COLS,y=c/COLS|0;for(const[dx,dy]of NB){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=COLS||ny>=ROWS||map[ny][nx]==='#')continue;const n=nx+ny*COLS;if(prev[n]>=0)continue;prev[n]=c;q.push(n)}}
 if(prev[e]<0)return[{x:L.sx,y:L.sy},{x:exit.x,y:exit.y}];const pts=[];for(let c=e;c!==s;c=prev[c])pts.push({x:(c%COLS+.5)*T,y:((c/COLS|0)+.5)*T});pts.push({x:L.sx,y:L.sy});pts.reverse();return chaikin(pts,2)}
function botInit(){const b=MP.bot;if(!b)return;if(b.mode==='surv'){const far=C.sp.filter(p=>Math.abs(wd(p.x,P.x))>W*.6);const p=(far.length?far:C.sp)[Math.random()*(far.length||C.sp.length)|0];if(p){b.x=p.x;b.y=p.y-4}}else{b.x=L.sx;b.y=L.sy}botPres()}
function botEat(b){b.et-=1/60;if(b.et>0)return;b.et=.45;for(const h of hum){if(h.dead||h===P.host||h.grabbed)continue;if(Math.hypot(wd(h.x,b.x),h.y-5-b.y)<15){if(Math.random()<.6){kill(h);b.ate++}break}}}
function botUpdate(dt){const b=MP.bot;if(!b||b.st!=='play')return;if(b.mode==='coop'){coopBot(dt);return}b.t+=dt;const ox=b.x,oy=b.y;
 if(b.mode==='race'){
  // rubber band: hurry when the player is ahead, ease off when far in front
  const gap=(b.lvl+b.frac)-raceProg()*NF();let sp=gap<-.6?1.35:gap>1.2?.7:1;
  b.frac+=dt/b.ftime*sp;
  if(b.frac>=1){b.lvl++;b.frac=0;b.ftime=botFloorTime(b.lvl);b.path=null;if(b.lvl>=NF()){b.st='won';b.fin=b.t}}
  if(b.lvl===ri()&&exit){if(!b.path||b.pathLvl!==lvi){b.path=botPath();b.pathLvl=lvi}const p=along(b.path,Math.min(1,b.frac*1.08)*plen(b.path));b.x=p.x+Math.sin(b.t*1.7)*4;b.y=p.y+Math.cos(b.t*2.3)*3;botEat(b)}
 }else{
  if(b.tx==null||Math.abs(wd(b.tx,b.x))<10){const c=C.sp.filter(p=>Math.abs(wd(p.x,b.x))<300);const p=(c.length?c:C.sp)[Math.random()*(c.length||C.sp.length)|0];b.tx=p.x;b.ty=p.y-4}
  b.x=md(b.x+Math.sign(wd(b.tx,b.x))*Math.min(75*dt,Math.abs(wd(b.tx,b.x))),WW);b.y+=(b.ty-b.y)*Math.min(1,dt*1.6);botEat(b);
  if(b.t>=b.deathT){b.st='dead';b.fin=b.deathT;if(Math.abs(wd(b.x,camX+W/2))<W/2)blood(b.x,b.y,40,120)}}
 const mv=Math.hypot(wd(b.x,ox),b.y-oy);if(mv>.05)b.fa+=(Math.atan2(b.y-oy,wd(b.x,ox))-b.fa)*.2;botPres()}
function botPres(){const b=MP.bot;b.pres={g:'spec',mode:b.mode,st:b.st,lvl:b.mode==='race'?RACE[Math.min(b.lvl,RACE.length-1)]:b.lvl,x:Math.round(b.x),y:Math.round(b.y),R:10+Math.min(14,b.ate*.4),fa:b.fa,m:'blob',ate:b.ate,
 prog:b.mode==='race'?(b.st==='won'?1:Math.min(.999,(b.lvl+b.frac)/NF())):0,t:Math.round((b.fin??b.t)*10)/10}}
function startBot(){const mode=MP.mode==='pending'||!MP.mode?(MP.want||'race'):MP.mode;if(MP.nr){MP.nr.leave().catch(()=>{});MP.nr=null}hideCode();
 MP.code=null;MP.mode=mode;if(mode==='hunt'){MP.bot=null;MP.hbot={t:0,down:0};MP.rivals=[];beginMatch();msg='ESCAPE THE BOT HUNTER · EAT 8, REACH THE HATCH';msgT=3;return}
 MP.bot=botNew(mode);MP.rivals=['bot'];beginMatch();botInit();msg={race:'RACE THE BOT TO THE SURFACE',surv:'OUTLAST THE BOT',coop:'ESCAPE WITH THE BOT'}[mode];msgT=3}
const BOTBTN=[W/2-62,178,124,26];
const inBotBtn=(x,y)=>x>=BOTBTN[0]&&x<=BOTBTN[0]+BOTBTN[2]&&y>=BOTBTN[1]&&y<=BOTBTN[1]+BOTBTN[3];
function drawBotBtn(){const b=BOTBTN,hv=ptr.seen&&inBotBtn(ptr.sx,ptr.sy);g.fillStyle=hv?'#24182e':'#14181c';g.fillRect(b[0],b[1],b[2],b[3]);g.strokeStyle=BOT_PAL[0];g.lineWidth=1;g.strokeRect(b[0]+.5,b[1]+.5,b[2]-1,b[3]-1);
 txt('B  PLAY VS BOT',b[0]+b[2]/2,b[1]+4,BOT_PAL[0],12);txt('no one needed',b[0]+b[2]/2,b[1]+16,'#87939d',8)}
