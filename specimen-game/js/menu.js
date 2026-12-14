// ---------- main menu: a vertical list on living flesh ----------
// Laid out like a modern shooter's menu (big highlighted item in a vertical
// list, section title top left, art on the right, BACK bottom right) but the
// whole screen is meat: breathing tissue, pulsing veins, a membrane under the
// selected item and the specimen itself watching from the right.
let TP='main',SETSEL=0,PSEL=0;
let MN={sec:'main',sel:0,stack:[],ay:0,t:0,mouth:0,last:-1};
let FLESHBG=null,VEINS=null,DRIPS=[];
const LX=24,LY=76,LBOT=228;
const MSEC={
 main:{t:'MAIN MENU',items:()=>[
  {l:'CAMPAIGN',d:'Break out of the Halloran Institute, sixteen floors from the bottom.',go:'campaign'},
  {l:'MULTIPLAYER',d:'Co-op, race, survival and hunter. With a friend or against a bot.',go:'multi'},
  {l:'THE PIT',d:'Endless waves of staff, soldiers and bosses. How long can you keep eating?',info:()=>['BEST WAVE '+(META.arena||0)],act:()=>startArena()},
  {l:'LEVEL EDITOR',d:'Build a floor, play it, and share it as a code.',go:'editor'},
  {l:'EXTRAS',d:'Achievements, records and the films you have unlocked.',go:'extras'},
  {l:'SETTINGS',d:'Gore, volume, voices, kill cams, ghosts and newspapers.',page:'set'},
  {l:'CONTROLS',d:'Change any key. Keyboard, mouse and controller.',page:'how',info:()=>[META.binds&&Object.keys(META.binds).length?Object.keys(META.binds).length+' KEYS CHANGED':'DEFAULT KEYS']}]},
 campaign:{t:'CAMPAIGN',items:()=>[
  {l:'CONTINUE',d:'Pick up where you left off.',dis:()=>!hasSave(),info:()=>saveInfo(),act:()=>{if(!continueRun()){msg='NO SAVED RUN YET';msgT=2}}},
  {l:'NEW GAME',d:'Start from the beginning, with the opening film.',act:()=>{MP.mode=null;startIntro()}},
  {l:'NEW GAME+',d:'Start again with every mutation you finished with. The staff are better armed.',dis:()=>!META.ngUP,info:()=>META.ngUP?['CYCLE '+((META.ngc||0)+1),Object.values(META.ngUP).reduce((a,b)=>a+b,0)+' MUTATIONS KEPT']:['FINISH THE CAMPAIGN TO UNLOCK'],act:()=>startNGP()},
  {l:'FLOOR SELECT',d:'Practise any floor you have reached. Does not touch your save.',dis:()=>!Object.keys(META.best).length,go:'floors'},
  {l:'TUTORIAL',d:'Learn to hunt, hide, lure, ambush and throw things. Nobody can hurt you here.',act:()=>startTutorial()},
  {l:'CINEMATICS',d:'Watch the films you have unlocked.',go:'cine'}]},
 multi:{t:'MULTIPLAYER',items:()=>[
  {l:'CO-OP',d:'Escape together. Share the hatch quota and pass victims between you.',act:()=>openLobby('coop')},
  {l:'RACE VS',d:'Six floors, two creatures. First one out wins.',act:()=>openLobby('race')},
  {l:'SURVIVAL VS',d:'The surface, an army, and only one of you walks away.',act:()=>openLobby('surv')},
  {l:'HUNTER VS',d:'One creature, one soldier with a jetpack. Eat eight or kill it.',act:()=>openLobby('hunt')}]},
 editor:{t:'LEVEL EDITOR',items:()=>[
  {l:'OPEN EDITOR',d:'Paint walls, people, glass, barrels and traps on a 40 x 24 floor.',act:()=>edOpen()},
  {l:'PLAY A SHARE CODE',d:'Paste a code from a friend and play their floor.',act:()=>edOverlay('load',true)}]},
 extras:{t:'EXTRAS',items:()=>[
  {l:'ACHIEVEMENTS',d:'Everything you have done, and everything left to do.',info:()=>[ACH.filter(a=>META.ach[a[0]]).length+' / '+ACH.length+' UNLOCKED'],page:'ach'},
  {l:'RECORDS',d:'Best floor times, the Pit, races and lifetime totals.',page:'rec'},
  {l:'CINEMATICS',d:'Watch the films you have unlocked.',go:'cine'}]},
 floors:{t:'FLOOR SELECT',items:()=>LV.slice(0,16).map((f,i)=>({l:f.name,d:'Practise '+f.name+'. You start with a little extra biomass.',dis:()=>i>0&&META.best[i-1]==null&&META.best[i]==null,info:()=>[META.best[i]!=null?'BEST '+fmt(META.best[i]):'NOT CLEARED YET'],act:()=>startFloor(i)}))},
 cine:{t:'CINEMATICS',items:()=>filmList()}};
function saveInfo(){const s=store.get('specimen-save-v1');if(!s)return['NO SAVE'];const f=s.lvi>=16?'THE SURFACE':(LV[s.lvi]||{}).name||'?';return[f,'BIO '+(s.bio||0)+' · RUN '+fmt((s.RUN&&s.RUN.t)||0)+(s.RUN&&s.RUN.ngp?' · NG+'+s.RUN.ngp:'')]}
function filmList(){const F=META.films||{},out=[{l:'THE TAKING',d:'The opening film.',act:()=>menuFilm(INTRO)}];
 for(const k of Object.keys(FB)){const seen=F['fb'+k]||META.best[k-1]!=null;out.push({l:seen?'MEMORY · '+(LV[k]||{name:'?'}).name.split(' · ')[1]:'? ? ?',d:seen?FB[k][1]:'A memory you have not reached yet.',dis:()=>!seen,act:()=>menuFilm([[FB[k][0],5.5,FB[k][1]]])})}
 for(const e of Object.keys(ENDS))out.push({l:META.endings[e]?'ENDING · '+e:'? ? ?',d:META.endings[e]?ENDS[e][1]:'An ending you have not earned yet.',dis:()=>!META.endings[e],act:()=>menuFilm([[ENDS[e][0],6,ENDS[e][1]]])});
 out.push({l:META.st.planets?'PLANET FALL':'? ? ?',d:META.st.planets?'What happens when a whole world goes quiet.':'Infect a planet first.',dis:()=>!META.st.planets,act:()=>menuFilm([['fallen',5,'The world went quiet. Then it went red.']])});return out}
function menuFilm(list){MP.mode=null;playFilm(list,()=>{state='title';TP='main'})}
const mItems=()=>MSEC[MN.sec].items();
const mDis=it=>!!(it.dis&&it.dis());
function mSfx(k){if(!ac)return;if(k==='move')sfx.squelch(.45);else if(k==='go'){sfx.squelch(1.1);osc(now(),.25,.15,'sine',90,45,.4)}else{gurgle(now(),.15,.08,240,12)}}
function menuGo(it){if(!it||mDis(it)){mSfx('back');if(it&&it.dis)MN.shake=.3;return}mSfx('go');MN.mouth=1;
 if(it.go){MN.stack.push([MN.sec,MN.sel]);MN.sec=it.go;MN.sel=firstOk(0,1)}else if(it.page){TP=it.page;SETSEL=0;MN.pg=0;KB.sel=0;KB.listen=false}else if(it.act)it.act()}
function menuBack(){if(TP!=='main'){TP='main';mSfx('back');return}const p=MN.stack.pop();if(p){MN.sec=p[0];MN.sel=p[1];mSfx('back')}}
function firstOk(from,dir){const it=mItems();for(let k=0;k<it.length;k++){const i=(from+k*dir+it.length*4)%it.length;if(!mDis(it[i])||it[i].go)return i}return 0}
function menuMove(d){const it=mItems();let i=MN.sel;for(let k=0;k<it.length;k++){i=(i+d+it.length)%it.length;if(!mDis(it[i]))break}if(i!==MN.sel){MN.sel=i;mSfx('move')}}
// ---------- input ----------
function titleKey(k){audio();if(TP!=='main'){if(TP==='set'&&setKey(k))return;if(TP==='how'&&controlsKey(k))return;if(TP==='ach'&&(k==='arrowright'||k==='d'||k==='arrowleft'||k==='a')){MN.pg=MN.pg?0:1;return}if(['escape','backspace','enter',' ','arrowleft','a'].includes(k))menuBack();return}
 if(k==='arrowup'||k==='w')menuMove(-1);else if(k==='arrowdown'||k==='s')menuMove(1);else if(k==='enter'||k===' '||k==='arrowright'||k==='d')menuGo(mItems()[MN.sel]);
 else if(k==='escape'||k==='backspace'||k==='arrowleft'||k==='a')menuBack();else if(k>='1'&&k<='9'){const i=+k-1,it=mItems();if(it[i]&&!mDis(it[i])){MN.sel=i;menuGo(it[i])}}}
function titleClick(){audio();if(TP!=='main'){if(TP==='set'){setClick();return}if(TP==='how'){if(!controlsClick()&&(ptr.sy>H-40||ptr.sy<60))menuBack();return}if(TP==='ach'&&ptr.sy>232&&ptr.sx>W/2-60&&ptr.sx<W/2+60){MN.pg=MN.pg?0:1;return}menuBack();return}
 if(ptr.sx>W-110&&ptr.sy>H-24){menuBack();return}const i=menuAt(ptr.sx,ptr.sy);if(i>=0){MN.sel=i;menuGo(mItems()[i])}}
function menuHover(){if(state!=='title'||TP!=='main'||ptr.touch)return;const i=menuAt(ptr.sx,ptr.sy);if(i>=0&&i!==MN.sel&&!mDis(mItems()[i])){MN.sel=i;mSfx('move')}}
function menuLayout(){const it=mItems(),pos=[];let y=0;for(let i=0;i<it.length;i++){const h=i===MN.sel?36:20;pos.push([y,h]);y+=h}const tot=y;let off=0;
 if(tot>LBOT-LY){const sy=pos[MN.sel][0];off=Math.max(0,Math.min(tot-(LBOT-LY),sy-(LBOT-LY)/2+18))}return pos.map(([y,h])=>[LY+y-off,h])}
function menuAt(x,y){if(x<LX-10||x>LX+250)return-1;const L2=menuLayout();for(let i=0;i<L2.length;i++){const[yy,h]=L2[i];if(yy<LY-6||yy>LBOT)continue;if(y>=yy&&y<yy+h)return i}return-1}
// ---------- the flesh ----------
function buildFlesh(){FLESHBG=mkc(W,H);const b=FLESHBG.getContext('2d');const q=b.createRadialGradient(W*.7,H*.5,20,W*.6,H*.5,W*.75);q.addColorStop(0,'#4a0814');q.addColorStop(.5,'#26040b');q.addColorStop(1,'#080103');b.fillStyle=q;b.fillRect(0,0,W,H);
 for(let i=0;i<420;i++){const x=hash(i,11)*W,y=hash(i,13)*H,r=4+hash(i,17)*26,c=hash(i,19);rad(b,x,y,r,c<.45?'rgba(120,12,32,.16)':c<.85?'rgba(30,0,6,.3)':'rgba(255,150,160,.05)')}
 b.lineCap='round';for(let i=0;i<160;i++){let x=hash(i,23)*W,y=hash(i,29)*H;const a=hash(i,31)*6.28,l=20+hash(i,37)*60;b.strokeStyle=hash(i,41)<.6?'rgba(0,0,0,.22)':'rgba(255,120,130,.06)';b.lineWidth=.6+hash(i,43)*1.4;b.beginPath();b.moveTo(x,y);
  b.bezierCurveTo(x+Math.cos(a)*l*.3+8,y+Math.sin(a)*l*.3,x+Math.cos(a)*l*.7-8,y+Math.sin(a)*l*.7+6,x+Math.cos(a)*l,y+Math.sin(a)*l);b.stroke()}
 for(let i=0;i<90;i++){const x=hash(i,47)*W,y=hash(i,53)*H,r=1+hash(i,59)*2.5;b.fillStyle='rgba(255,210,200,.07)';b.beginPath();b.arc(x,y,r,0,7);b.fill();b.fillStyle='rgba(0,0,0,.25)';b.beginPath();b.arc(x+.6,y+.6,r*.7,0,7);b.fill()}
 VEINS=[];for(let i=0;i<9;i++){const pts=[];let x=i<5?hash(i,61)*W*.5:W*(.4+hash(i,67)*.6),y=i%2?0:H;const tx=W*.72,ty=H*.52;for(let s=0;s<=10;s++){const k=s/10;pts.push([x+(tx-x)*k*.85+(hash(i,s)-.5)*30,y+(ty-y)*k*.85+(hash(s,i)-.5)*24])}VEINS.push({pts,ph:hash(i,71)*6,w:1.4+hash(i,73)*2})}}
function menuBg(alpha){if(!FLESHBG)buildFlesh();const t=time,br=1+Math.sin(t*1.4)*.012;g.save();g.translate(W*.66,H*.5);g.scale(br,br);g.translate(-W*.66,-H*.5);g.globalAlpha=alpha==null?1:alpha;g.drawImage(FLESHBG,-4,-4,W+8,H+8);g.restore();g.globalAlpha=1;
 g.lineCap='round';g.lineJoin='round';for(const v of VEINS){const pu=.5+.5*Math.sin(t*2.2+v.ph);g.strokeStyle='rgba(20,0,4,.6)';g.lineWidth=v.w+1.6+pu;g.beginPath();v.pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  g.strokeStyle='rgba(120,10,30,'+(.55+.3*pu)+')';g.lineWidth=v.w+pu*.8;g.stroke();const k=((t*.35+v.ph)%1),n=v.pts.length-1,i=Math.floor(k*n),f=k*n-i,a=v.pts[i],b=v.pts[Math.min(n,i+1)];rad(g,a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,7,'rgba(255,70,90,.35)')}
 if(Math.random()<.08)DRIPS.push({x:Math.random()*W,y:-4,v:20+Math.random()*30,l:4+Math.random()*8});for(let i=DRIPS.length-1;i>=0;i--){const d=DRIPS[i];d.v+=40/60;d.y+=d.v/60;g.fillStyle='rgba(150,10,30,.75)';g.fillRect(d.x,d.y-d.l,1.4,d.l);g.beginPath();g.arc(d.x+.7,d.y,1.4,0,7);g.fill();if(d.y>H+10)DRIPS.splice(i,1)}
 const vg=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.65)');g.fillStyle=vg;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<120;i++)g.fillRect(Math.random()*W|0,Math.random()*H|0,1,1)}
// the membrane under the selected item
function fleshSlab(x,y,w,h,k){const t=time;g.save();g.beginPath();const n=16;for(let i=0;i<=n;i++){const px=x+w*i/n,py=y+Math.sin(t*3+i*1.7)*1.1;i?g.lineTo(px,py):g.moveTo(px,py)}
 for(let i=n;i>=0;i--){const px=x+w*i/n+(i===n?Math.sin(t*4)*2:0),py=y+h+Math.sin(t*2.6+i*1.3)*1.1;g.lineTo(px,py)}g.closePath();const q=g.createLinearGradient(0,y,0,y+h);
 q.addColorStop(0,'rgba(196,40,62,'+.95*k+')');q.addColorStop(.45,'rgba(120,14,34,'+.95*k+')');q.addColorStop(1,'rgba(48,4,14,'+.95*k+')');g.fillStyle=q;g.fill();g.clip();
 g.strokeStyle='rgba(40,0,8,'+.6*k+')';g.lineWidth=.9;for(let i=0;i<5;i++){g.beginPath();let vx=x+hash(i,7)*w,vy=y;g.moveTo(vx,vy);for(let s=0;s<5;s++){vx+=(hash(i,s+3)-.5)*16;vy+=h/5;g.lineTo(vx,vy)}g.stroke()}
 g.fillStyle='rgba(255,210,220,'+.2*k+')';g.fillRect(x,y+1,w,2);rad(g,x+w*.3+Math.sin(t)*w*.2,y+h*.3,h*.8,'rgba(255,190,200,'+.08*k+')');g.restore()}
// the specimen, watching from the right
function fleshTentacle(pts,base,hook){const n=pts.length,L=[],R=[];for(let s=0;s<n;s++){const a=pts[Math.max(0,s-1)],b=pts[Math.min(n-1,s+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,k=s/(n-1),w=Math.max(.6,base*Math.pow(1-k,.85)*(1+.12*Math.sin(k*14-time*3)));
  L.push([pts[s][0]-dy/d*w,pts[s][1]+dx/d*w]);R.push([pts[s][0]+dy/d*w,pts[s][1]-dx/d*w])}
 const path=()=>{g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));for(let i=R.length-1;i>=0;i--)g.lineTo(R[i][0],R[i][1]);g.closePath()};
 g.lineJoin='round';path();g.strokeStyle='#0e0003';g.lineWidth=2.4;g.stroke();const q=g.createLinearGradient(pts[0][0],pts[0][1],pts[n-1][0],pts[n-1][1]);q.addColorStop(0,'#6a0a1e');q.addColorStop(.6,'#9a1a30');q.addColorStop(1,'#c4485a');g.fillStyle=q;g.fill();
 g.strokeStyle='rgba(30,0,6,.22)';g.lineWidth=.8;for(let s=3;s<n-2;s+=3){const m=pts[s];g.beginPath();g.moveTo(L[s][0],L[s][1]);g.quadraticCurveTo(m[0]+(m[0]-pts[s-1][0])*.8,m[1]+(m[1]-pts[s-1][1])*.8,R[s][0],R[s][1]);g.stroke()}
 g.strokeStyle='rgba(25,0,5,.45)';g.lineWidth=1.6;g.beginPath();R.forEach((p,i)=>{const m=pts[i];const x=(p[0]*3+m[0])/4,y=(p[1]*3+m[1])/4;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()
 g.strokeStyle='rgba(255,180,190,.28)';g.lineWidth=1;g.beginPath();for(let s=1;s<n*.7;s++){const p=pts[s],l=L[s];const x=(p[0]*2+l[0])/3,y=(p[1]*2+l[1])/3;s>1?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
 for(let s=3;s<n-1;s+=3){g.fillStyle='#ead2c4';g.beginPath();g.arc(R[s][0],R[s][1],.9,0,7);g.fill()}
 if(hook){const e=pts[n-1],f=pts[n-3];const a=Math.atan2(e[1]-f[1],e[0]-f[0]);g.strokeStyle='#efe2d2';g.lineWidth=1.4;g.beginPath();g.arc(e[0]+Math.cos(a+1.6)*3,e[1]+Math.sin(a+1.6)*3,3,a-1.4,a+1.2);g.stroke()}}
function drawBeast(lookY){const t=time,cx=W*.74,cy=H*.52+Math.sin(t*1.1)*3,R=50+Math.sin(t*2)*1.5;MN.mouth=Math.max(0,MN.mouth-1/40);
 rad(g,cx,cy,175,'rgba(170,16,40,.3)');rad(g,cx,cy,95,'rgba(255,90,60,.12)');
 const tent=(i,front)=>{const base=i/13*6.28+.2;if(front&&Math.sin(base)<.25)return;const len0=0,len=100+hash(i,3)*110,amp=10+hash(i,5)*14,thick=front?(7+hash(i,9)*6):(9+hash(i,7)*9),pts=[];
  for(let s=0;s<=18;s++){const k=s/18,a=base+Math.sin(t*.6+i)*.22+k*Math.sin(t*1.2+i*2)*.55,r=R*(front?.9:.62)+k*len;pts.push([cx+Math.cos(a)*r+Math.sin(k*7-t*2.2+i)*amp*k,cy+Math.sin(a)*r*.82+Math.cos(k*6-t*1.8+i)*amp*k])}fleshTentacle(pts,thick,hash(i,11)<.5)};
 for(let i=0;i<13;i++)if(i%3)tent(i,false);
 // strings of slime between neighbouring roots
 g.strokeStyle='rgba(255,200,200,.18)';g.lineWidth=.8;for(let i=0;i<5;i++){const a1=i*1.3+.4,a2=a1+.7,x1=cx+Math.cos(a1)*R*1.3,y1=cy+Math.sin(a1)*R*1.1,x2=cx+Math.cos(a2)*R*1.4,y2=cy+Math.sin(a2)*R*1.15;g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo((x1+x2)/2,(y1+y2)/2+10+Math.sin(t*2+i)*3,x2,y2);g.stroke()}
 // the body: overlapping lumps of meat
 const lobes=[[0,0,1]];for(let i=0;i<7;i++){const a=i*.9+Math.sin(t*.5+i)*.15,d=R*(.55+.12*hash(i,21));lobes.push([Math.cos(a)*d,Math.sin(a)*d*.85,.42+.14*hash(i,23)+.04*Math.sin(t*2+i)])}
 const blob=(lx,ly,lr,pad)=>{g.beginPath();for(let i=0;i<=22;i++){const a=i/22*6.28,r=R*lr*(1+.07*Math.sin(a*5+t*1.7+lx)+.05*Math.sin(a*3-t*2.1))+pad;i?g.lineTo(cx+lx+Math.cos(a)*r,cy+ly+Math.sin(a)*r*.92):g.moveTo(cx+lx+Math.cos(a)*r,cy+ly+Math.sin(a)*r*.92)}g.closePath()};
 g.fillStyle='#0c0002';for(const[x,y,r]of lobes){blob(x,y,r,2.2);g.fill()}
 for(const[x,y,r]of lobes){blob(x,y,r,0);const q=g.createRadialGradient(cx+x-R*r*.35,cy+y-R*r*.4,1,cx+x,cy+y,R*r*1.05);q.addColorStop(0,'#d24052');q.addColorStop(.5,'#860e26');q.addColorStop(1,'#2a030a');g.fillStyle=q;g.fill()}
 g.save();blob(0,0,1.25,0);g.clip();g.strokeStyle='rgba(40,0,8,.5)';g.lineWidth=1.1;for(let i=0;i<10;i++){g.beginPath();let x=cx+(hash(i,81)-.5)*R*2.2,y=cy-R*1.1;g.moveTo(x,y);for(let s=0;s<7;s++){x+=(hash(i,s+83)-.5)*20;y+=R/3;g.lineTo(x,y)}g.stroke()}
 for(let i=0;i<18;i++){const a=hash(i,91)*6.28,r=hash(i,93)*R,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;g.fillStyle='rgba(255,190,170,.14)';g.beginPath();g.arc(x,y,1.3+hash(i,95)*2.6,0,7);g.fill();g.fillStyle='rgba(30,0,6,.4)';g.beginPath();g.arc(x+.7,y+.8,1+hash(i,95)*1.6,0,7);g.fill()}g.restore();
 for(const[x,y,r]of lobes){g.fillStyle='rgba(255,215,225,.22)';g.beginPath();g.ellipse(cx+x-R*r*.35,cy+y-R*r*.45,R*r*.22,R*r*.09,-.5,0,7);g.fill()}
 // two mouths: the big maw and a small one that whispers
 const maw=(mx,my,mw,mo,nT)=>{g.fillStyle='#120002';g.beginPath();g.ellipse(mx,my,mw,mo+1,0,0,7);g.fill();g.fillStyle='#5a0414';g.beginPath();g.ellipse(mx,my+mo*.35,mw*.6,mo*.5,0,0,7);g.fill();
  g.fillStyle='#efe2d2';for(let i=-nT;i<=nT;i++){const tx=mx+i*mw/(nT+.6),tw=mw/(nT*2+2),th=3+(nT-Math.abs(i))*.8;g.beginPath();g.moveTo(tx-tw,my-mo);g.lineTo(tx+tw,my-mo);g.lineTo(tx+(i%2?1:-1)*.6,my-mo+th);g.fill();g.beginPath();g.moveTo(tx-tw,my+mo);g.lineTo(tx+tw,my+mo);g.lineTo(tx,my+mo-th*.8);g.fill()}};
 const mo=6+Math.sin(t*1.8)*3+MN.mouth*14;maw(cx-R*.05,cy+R*.32,R*.55,mo,6);maw(cx+R*.62,cy+R*.05,R*.16,2.5+Math.sin(t*5)*1.5,2);
 if((t*.7)%3<.04)DRIPS.push({x:cx+(Math.random()-.5)*R*.6,y:cy+R*.32+mo,v:10,l:6});
 // a cluster of orange eyes; two of them never look where the others do
 const EY=[[-.42,-.2,7.5],[.02,-.45,9.5],[.36,-.24,6.5],[-.15,-.04,4.5],[.52,-.5,4],[-.62,.05,3.5],[.2,-.02,3.2]],blink=(t%5)<.12,ly=Math.max(-1,Math.min(1,(lookY-cy)/80));
 EY.forEach(([ex,ey,er],k)=>{const x=cx+ex*R,y=cy+ey*R,odd=k>=5;g.fillStyle='#1c0104';g.beginPath();g.ellipse(x,y,er+1.6,er*.8+1.6,0,0,7);g.fill();if(blink&&!odd){g.strokeStyle='#ff9a2a';g.lineWidth=1;g.beginPath();g.moveTo(x-er,y);g.lineTo(x+er,y);g.stroke();return}
  const q2=g.createRadialGradient(x,y,0,x,y,er);q2.addColorStop(0,'#ffe68e');q2.addColorStop(.55,'#ff9a2a');q2.addColorStop(1,'#a23a08');g.fillStyle=q2;g.beginPath();g.ellipse(x,y,er,er*.8,0,0,7);g.fill();
  const px=odd?Math.sin(t*1.7+k)*er*.4:-er*.45,py=odd?Math.cos(t*1.3+k)*er*.3:ly*er*.3;g.fillStyle='#120200';g.beginPath();g.ellipse(x+px,y+py,er*.18,er*.6,0,0,7);g.fill();g.fillStyle='rgba(255,255,240,.85)';g.fillRect(x+er*.2,y-er*.4,1.5,1.5);rad(g,x,y,er*3,'rgba(255,140,40,.2)')});
 for(let i=0;i<13;i++)if(i%3===0)tent(i,true)}
// ---------- drawing the main menu ----------
function menuHeader(title){g.font='20px Teko,sans-serif';const nm='SPECIMEN',lw=g.measureText(nm).width;txt('SPECIMEN',LX-2,2,'#d42a44',20,'left','Teko,sans-serif');txt('· BREAKOUT',LX+lw+4,6,'#e9b8b0',11,'left','Teko,sans-serif');
 txt(title,LX-2,22,'#fff0e8',32,'left','Teko,sans-serif');g.font='32px Teko,sans-serif';const w=Math.max(120,g.measureText(title).width+8);g.fillStyle='#8a1a2a';g.fillRect(LX,58,w,2);g.fillStyle='rgba(255,140,150,.35)';g.fillRect(LX,58,w*(.5+.5*Math.sin(time*1.7)),1);
 for(let i=0;i<4;i++){g.fillStyle='#6a0e1e';g.beginPath();g.arc(LX+w+6+i*7,59,2-i*.35,0,7);g.fill()}
 const n=ACH.filter(a=>META.ach[a[0]]).length;txt('★ '+n+' / '+ACH.length,W-12,6,'#ffd24a',10,'right');txt((META.st.eaten||0).toLocaleString()+' DEVOURED',W-12,18,'#c9a49c',8,'right')}
function menuFooter(){const p=PAD.on,y=H-30,b=p?'Ⓑ BACK':'ESC  BACK';g.font='13px Teko,sans-serif';const bw=g.measureText(b).width;txt(b,W-14,y,TP!=='main'||MN.stack.length?'#ffe0d8':'#6a4a46',13,'right','Teko,sans-serif');txt(p?'Ⓐ SELECT':'ENTER  SELECT',W-30-bw,y,'#ffe0d8',13,'right','Teko,sans-serif')}
function drawTitle(){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';menuBg(1);
 if(TP!=='main'){drawPage();menuFooter();return}
 const it=mItems(),lay=menuLayout(),sy=lay[MN.sel]?lay[MN.sel][0]:LY;MN.ay+=(sy-MN.ay)*.25;drawBeast(MN.ay+16);
 menuHeader(MSEC[MN.sec].t);g.save();g.beginPath();g.rect(0,LY-8,W*.6,LBOT-LY+14);g.clip();
 const sh=MN.shake>0?(Math.random()-.5)*4:0;MN.shake=Math.max(0,(MN.shake||0)-1/60);
 fleshSlab(LX-10,MN.ay-2,252,34,1);g.fillStyle='#efe2d2';g.beginPath();g.moveTo(LX-14,MN.ay+6);g.lineTo(LX-6,MN.ay+15);g.lineTo(LX-14,MN.ay+24);g.fill();
 it.forEach((m,i)=>{const[y,h]=lay[i];if(y<LY-26||y>LBOT+4)return;const on=i===MN.sel,dis=mDis(m),x=LX+(on?sh:0);
  if(on){txt(m.l,x,y,dis?'#8a6a66':'#fff4ec',30,'left','Teko,sans-serif');if(dis)txt('LOCKED',x+m.l.length*13+10,y+10,'#ff8f9b',9,'left')}
  else txt(m.l,x,y+1,dis?'#5e4440':'#cfa8a0',18,'left','Teko,sans-serif')});g.restore();
 if(lay.length&&lay[lay.length-1][0]>LBOT)txt('▼',LX+110,LBOT+4,'#a06a66',8);if(lay.length&&lay[0][0]<LY-6)txt('▲',LX+110,LY-14,'#a06a66',8);
 const m=it[MN.sel];if(m){const d=typeof m.d==='function'?m.d():m.d,lines=wrapLines(d||'',230,9,'"Share Tech Mono",monospace'),inf=m.info?m.info():[];const by=H-22-lines.length*11-inf.length*12;
  g.fillStyle='rgba(20,2,6,.55)';g.fillRect(LX-10,by-6,252,H-20-by+4);g.fillStyle='#8a1a2a';g.fillRect(LX-10,by-6,2,H-20-by+4);
  inf.forEach((s,i)=>txt(s,LX,by+i*12,'#ffb89a',11,'left','Teko,sans-serif'));lines.forEach((l,i)=>txt(l,LX,by+inf.length*12+i*11,'#e8c8c0',9,'left'))}
 menuFooter()}
// ---------- pages ----------
function pageFrame(title){menuHeader(title);g.fillStyle='rgba(12,1,4,.6)';g.fillRect(14,62,W-28,H-98);g.strokeStyle='rgba(138,26,42,.8)';g.lineWidth=1;g.strokeRect(14.5,62.5,W-29,H-99)}
function drawPage(){if(TP==='set'){drawSettings();return}
 if(TP==='how'){drawControls();return}
 if(TP==='ach'){const n=ACH.filter(a=>META.ach[a[0]]).length;pageFrame('ACHIEVEMENTS');txt(n+' / '+ACH.length,W-24,64,'#ffd24a',12,'right','Teko,sans-serif');const per=18,pg=MN.pg||0,list=ACH.slice(pg*per,pg*per+per);
  list.forEach((a,i)=>{const x=22+(i%2)*222,y=78+(i>>1)*17,on=!!META.ach[a[0]];g.fillStyle=on?'rgba(90,40,10,.6)':'rgba(30,6,10,.6)';g.fillRect(x,y,216,15);if(on){g.fillStyle='#ffd24a';g.fillRect(x,y,2,15)}
   txt((on?'★ ':'☆ ')+a[1],x+5,y+1,on?'#ffd24a':'#7a5a56',9,'left');txt(a[2],x+211,y+3,on?'#e8c8c0':'#5e4440',7,'right')});
  if(ACH.length>per)txt('◀  PAGE '+(pg+1)+' / '+Math.ceil(ACH.length/per)+'  ▶',W/2,H-48,'#cfa8a0',9);return}
 if(TP==='rec'){pageFrame('RECORDS');txt('BEST FLOOR TIMES',120,66,'#ff8f9b',12,'center','Teko,sans-serif');
  for(let i=0;i<16;i++){const b=META.best[i],x=i<8?24:128,y=84+(i%8)*14;txt(LV[i].name.split(' · ')[0],x,y,'#a07a76',8,'left');txt(b!=null?fmt(b):'--:--',x+90,y,b!=null?'#5cf28a':'#5e4440',8,'right')}
  txt('THE PIT',330,66,'#ff8f9b',12,'center','Teko,sans-serif');txt('BEST WAVE  '+(META.arena||0),330,82,'#ffd24a',10);
  txt('RACE TOP 5',330,98,'#ff8f9b',12,'center','Teko,sans-serif');META.race.forEach((r,i)=>txt((i+1)+'. '+fmt(r.t)+'  '+new Date(r.d).toLocaleDateString(),330,114+i*11,i?'#e8c8c0':'#ffd24a',8));if(!META.race.length)txt('win a race to set a time',330,114,'#5e4440',8);
  txt('ENDINGS',420,66,'#ff8f9b',12,'center','Teko,sans-serif');['VENGEANCE','MERCY','SWIFT','HUNGER'].forEach((e,i)=>txt(META.endings[e]?e:'? ? ?',420,82+i*11,META.endings[e]?'#ff8f9b':'#5e4440',8));
  const S=META.st;txt('LIFETIME',W/2,202,'#ff8f9b',12,'center','Teko,sans-serif');txt((S.eaten||0)+' eaten · '+(S.rips||0)+' ripped · '+(S.pops||0)+' burst · '+(S.ambush||0)+' ambushed · '+(S.cocoons||0)+' cocooned',W/2,218,'#e8c8c0',8);
  txt((S.lights||0)+' lights smashed · '+(S.zaps||0)+' electrocuted · '+(S.grates||0)+' grates · NG+ cycles '+(META.ngc||0),W/2,229,'#e8c8c0',8);return}}
// ---------- settings (shared by the title and pause menus) ----------
const SETROWS=()=>[['GORE',['OFF','LOW','FULL'][META.gore]],['VOLUME',Math.round(META.vol*100)+'%'],['VOICES',META.voices?'ON':'OFF'],['SLOW-MO KILL CAMS',META.slomo!==false?'ON':'OFF'],['BEST-RUN GHOST',META.ghost!==false?'ON':'OFF'],['NEWSPAPERS',META.news!==false?'ON':'OFF'],['ERASE SAVED RUN',hasSave()?'ERASE':'NONE']];
function setChange(i,d){if(i===0)META.gore=(META.gore+(d||1)+3)%3;if(i===1)META.vol=Math.max(0,Math.min(1,Math.round((META.vol+(d||.1))*10)/10));if(i===2)META.voices=!META.voices;if(i===3)META.slomo=META.slomo===false;if(i===4)META.ghost=META.ghost===false;if(i===5)META.news=META.news===false;
 if(i===6)store.del('specimen-save-v1');saveMeta();applySettings();if(ac)sfx.squelch(.6)}
function setClick(){const y=ptr.sy,n=SETROWS().length;for(let i=0;i<n;i++)if(y>=72+i*22&&y<=90+i*22&&ptr.sx>W/2-170&&ptr.sx<W/2+170){SETSEL=i;setChange(i,i===1?(ptr.sx<W/2+60?-.1:.1):1);return}if(y>H-40||y<60)TP=state==='pause'?'pause':'main'}
function setKey(k){const n=SETROWS().length;if(k==='arrowup'||k==='w'){SETSEL=(SETSEL+n-1)%n;return true}if(k==='arrowdown'||k==='s'){SETSEL=(SETSEL+1)%n;return true}
 if(k==='arrowleft'||k==='a'){setChange(SETSEL,SETSEL===1?-.1:-1);return true}if(k==='arrowright'||k==='d'||k==='enter'||k===' '){setChange(SETSEL,SETSEL===1?.1:1);return true}return false}
function drawSettings(){if(state==='pause'){g.fillStyle='rgba(16,0,4,.95)';g.fillRect(0,0,W,H)}else menuBg(1);pageFrame('SETTINGS');
 SETROWS().forEach(([n,v],i)=>{const y=72+i*22,on=i===SETSEL;if(on)fleshSlab(W/2-170,y,340,18,1);else{g.fillStyle='rgba(30,6,10,.6)';g.fillRect(W/2-170,y,340,18)}
  txt(n,W/2-160,y+3,on?'#fff4ec':'#cfa8a0',11,'left');txt((i===1?'◀  ':'')+v+(i===1?'  ▶':''),W/2+160,y+3,i===6&&v==='ERASE'?'#ff8f9b':'#ffe066',11,'right')});
 txt('Gore OFF hides blood, organs and stains. Click a row or use the arrow keys.',W/2,H-50,'#a07a76',8);menuFooter()}
// ---------- pause ----------
const PITEMS=()=>[['RESUME','#5cf28a'],['SETTINGS','#ffb24a'],['CONTROLS','#ffb24a'],[L&&L.custom&&!(ED&&ED.fromCode)?'BACK TO EDITOR':MP.mode?'LEAVE MATCH':L&&(L.arena||L.tut||RUN.practice)?'QUIT TO MENU':'SAVE AND QUIT','#ff8f9b']];
function pauseOpen(){if(state!=='play')return;if(P.gr)endGrab();state='pause';TP='pause';PSEL=0}
function pauseDo(i){if(ac)sfx.squelch(.8);if(i===0){state='play';return}if(i===1){TP='set';SETSEL=0;return}if(i===2){TP='how';KB.sel=0;KB.listen=false;return}
 if(L.custom&&ED&&!ED.fromCode){edReturn('');return}if(MP.mode)backToTitle();else{saveRun();backToTitle()}TP='main'}
function pauseKey(k){if(TP==='set'){if(k==='escape'||k==='backspace'){TP='pause';return}setKey(k);return}if(TP==='how'){if(!controlsKey(k)&&k==='escape')TP='pause';return}if(k==='escape'||k==='p'){state='play';return}if(k==='o'){TP='set';return}if(k==='q'){pauseDo(3);return}
 if(k==='arrowup'||k==='w')PSEL=(PSEL+3)%4;else if(k==='arrowdown'||k==='s')PSEL=(PSEL+1)%4;else if(k==='enter'||k===' ')pauseDo(PSEL)}
function pauseClick(){if(TP==='set'){setClick();return}if(TP==='how'){if(!controlsClick()&&(ptr.sy>H-40||ptr.sy<60))TP='pause';return}const y=ptr.sy;for(let i=0;i<4;i++)if(y>=104+i*30&&y<=128+i*30&&ptr.sx<260){pauseDo(i);return}}
function drawPause(){if(TP==='set'){drawSettings();return}if(TP==='how'){g.fillStyle='rgba(16,0,4,.95)';g.fillRect(0,0,W,H);drawControls();menuFooter();return}g.fillStyle='rgba(16,0,4,.72)';g.fillRect(0,0,W,H);txt('PAUSED',LX-2,40,'#fff0e8',40,'left','Teko,sans-serif');g.fillStyle='#8a1a2a';g.fillRect(LX,82,140,2);
 PITEMS().forEach(([s,c],i)=>{const y=104+i*30,on=i===PSEL;if(on)fleshSlab(LX-10,y-2,230,28,1);txt(s,LX,y,on?'#fff4ec':'#cfa8a0',on?26:18,'left','Teko,sans-serif')});
 if(!MP.mode&&!L.city&&!L.arena)txt('Run time '+fmt(RUN.t)+' · spared '+RUN.spared+(ngp()?' · NG+'+ngp():''),LX,226,'#c9a49c',9,'left');
 if(L.arena&&ARENA)txt('WAVE '+ARENA.wave+' · BEST '+(META.arena||0),LX,226,'#c9a49c',9,'left');menuFooter()}
