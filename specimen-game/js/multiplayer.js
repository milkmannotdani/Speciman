// ---------- online multiplayer (room capability) ----------
const md=(a,n)=>((a%n)+n)%n;
function wd(a,b){let d=a-b;if(L&&L.wrap)d=md(d+WW/2,WW)-WW/2;return d}
function rng32(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const NF=()=>RACE.length; // floors in a race
const ri=()=>Math.max(0,RACE.indexOf(lvi)); // which race floor we are on
const fmt=s=>(s/60|0)+':'+String(s%60|0).padStart(2,'0');
const MP={room:null,conn:'wait',mode:null,st:'solo',ready:false,go:null,t:0,rivals:[],gh:{},cd:0,pt:0,fin:null,seen:{},banner:'',bannerT:0};
// Two network back ends with the same shape (join -> peers/presence/leave):
//  - on claude.ai the page's `room` capability;
//  - anywhere else (GitHub Pages, a local copy) PeerJS, browser to browser over WebRTC.
(async()=>{try{if(window.claude&&window.claude.use){const r=await window.claude.use('room');if(r){MP.room=r;MP.net='claude';MP.conn='on';r.onPeers(()=>{},()=>{MP.room=null;MP.net=window.Peer?'p2p':null;MP.conn=window.Peer?'on':'off'});return}}}catch(e){}
 if(typeof window!=='undefined'&&window.Peer){MP.net='p2p';MP.conn='on'}else MP.conn='off'})();
setTimeout(()=>{if(MP.conn==='wait')MP.conn='off'},15000);
function myPeer(){if(!MP.nr)return null;const m=MP.nr.peers().find(p=>p.sameTab);return m?m.peer:null}
function rivalsHere(){if(!MP.nr)return[];return MP.nr.peers().filter(p=>!p.sameTab&&p.kind==='viewer'&&p.presence&&p.presence.g==='spec'&&(MP.mode==='pending'||p.presence.mode===MP.mode))}
const rname=r=>r.id==='bot'?'BOT':RC[r.i%3][3],rpal=r=>r.id==='bot'?BOT_PAL:RC[r.i%3];
function matchRivals(){if(MP.bot)return[{id:'bot',i:0,p:{presence:MP.bot.pres}}];if(!MP.nr)return[];const ps=MP.nr.peers();return MP.rivals.map((id,i)=>({id,i,p:ps.find(p=>p.peer===id)}))}
const RC=[['#7fd4ff','#1f6aa8','#0a2a48','P2'],['#9dff9a','#2f9a3a','#0b3a14','P3'],['#ffd66a','#b0821f','#3a2a06','P4']];
function openLobby(mode){audio();MP.mode=mode;MP.want=mode;MP.st='menu';MP.ready=false;MP.go=null;MP.err='';MP.code=null;state='lobby'}
const CODECH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function enterRoom(code,creator){MP.creator=!!creator;if(MP.conn!=='on'){MP.err='Online play is not available right now.';return}MP.st='joining';MP.err='';
 (MP.net==='claude'?MP.room.join('spec-'+code.toLowerCase()):p2pRoom(code,creator)).then(nr=>{if(state!=='lobby'){nr.leave().catch(()=>{});return}MP.nr=nr;MP.code=code;MP.st='lobby';MP.ready=false;MP.joinT=0;if(!creator)MP.mode='pending';sendPresence(true)})
  .catch(e=>{const c=(e&&e.code)||'error';if(creator&&c==='taken'&&state==='lobby'){createRoom();return}MP.st='menu';
   MP.err=c==='not-found'?'No room with code '+code+'. Check it and try again.':'Could not '+(creator?'create':'join')+' the room ('+c+'). Try again.'})}
// PeerJS room: the creator registers the code as its PeerJS id and relays everyone's
// presence; joiners connect to it. Same interface as a claude.ai named room.
function p2pRoom(code,creator){return new Promise((res,rej)=>{
 const hostId='specimen-v1-'+code.toLowerCase(),me={pres:{},list:[],conns:[],id:null};let done=false,peer=null,to=0;
 const fail=c=>{if(done)return;done=true;clearTimeout(to);try{peer&&peer.destroy()}catch(e){}rej({code:c})};
 const api={peers:()=>[],presence(p){for(const k in p){if(p[k]===null)delete me.pres[k];else me.pres[k]=p[k]}return Promise.resolve()},
  leave(){clearInterval(me.timer);try{peer&&peer.destroy()}catch(e){}return Promise.resolve()},onPeers(){return()=>{}}};
 try{peer=creator?new Peer(hostId,{debug:0}):new Peer({debug:0})}catch(e){fail('unavailable');return}
 to=setTimeout(()=>fail(creator?'timeout':'not-found'),12000);
 peer.on('error',e=>{const t=e&&e.type;if(!done)fail(t==='unavailable-id'?'taken':t==='peer-unavailable'?'not-found':(t||'error'))});
 if(creator){
  peer.on('open',id=>{me.id=id;done=true;clearTimeout(to);
   me.timer=setInterval(()=>{const l=[{peer:me.id,presence:me.pres},...me.conns.filter(c=>c.open).map(c=>({peer:c.peer,presence:c.pres}))];for(const c of me.conns)if(c.open)try{c.send({t:'all',l})}catch(e){}},66);res(api)});
  peer.on('connection',c=>{c.pres={};c.on('data',d=>{if(d&&d.t==='p'&&d.p&&typeof d.p==='object')c.pres=d.p});c.on('open',()=>me.conns.push(c));
   c.on('close',()=>{me.conns=me.conns.filter(x=>x!==c)});c.on('error',()=>{})});
  api.peers=()=>[{peer:me.id,sameTab:true,kind:'viewer',presence:me.pres},...me.conns.filter(c=>c.open).map(c=>({peer:c.peer,sameTab:false,kind:'viewer',presence:c.pres}))];
 }else{
  peer.on('open',id=>{me.id=id;const c=peer.connect(hostId,{serialization:'json'});
   c.on('open',()=>{done=true;clearTimeout(to);me.timer=setInterval(()=>{if(c.open)try{c.send({t:'p',p:me.pres})}catch(e){}},66);res(api)});
   c.on('data',d=>{if(d&&d.t==='all'&&Array.isArray(d.l))me.list=d.l});c.on('close',()=>{me.list=[]});c.on('error',()=>{})});
  api.peers=()=>[{peer:me.id,sameTab:true,kind:'viewer',presence:me.pres},...me.list.filter(p=>p&&p.peer!==me.id).map(p=>({peer:String(p.peer),sameTab:false,kind:'viewer',presence:(p.presence&&typeof p.presence==='object')?p.presence:{}}))];
 }})}
function createRoom(){let c='';for(let i=0;i<4;i++)c+=CODECH[Math.random()*CODECH.length|0];enterRoom(c,true)}
const codeIn=document.getElementById('code');
function joinPrompt(){MP.st='entry';MP.err='';if(codeIn){codeIn.value='';codeIn.hidden=false;setTimeout(()=>codeIn.focus(),0)}}
function hideCode(){if(codeIn){codeIn.hidden=true;codeIn.blur()}}
function submitCode(){const v=(codeIn?codeIn.value:'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(v.length!==4){MP.err='Codes are 4 letters or numbers.';return}hideCode();enterRoom(v,false)}
if(codeIn){codeIn.addEventListener('input',()=>{codeIn.value=codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4)});
 codeIn.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();submitCode()}else if(e.key==='Escape'){hideCode();MP.st='menu'}})}
const LB=[[W/2-135,126,125,34],[W/2+10,126,125,34]];
function lobbyBtnAt(x,y){for(let i=0;i<2;i++){const b=LB[i];if(x>=b[0]&&x<=b[0]+b[2]&&y>=b[1]&&y<=b[1]+b[3])return i}return-1}
function lobbyClick(){if(ptr.sx<64&&ptr.sy<30){backToTitle();return}
 if((MP.st==='menu'||(MP.st==='lobby'&&MP.mode!=='pending'&&!rivalsHere().length))&&inBotBtn(ptr.sx,ptr.sy)){startBot();return}
 if(MP.st==='menu'){const b=lobbyBtnAt(ptr.sx,ptr.sy);if(b===0)createRoom();else if(b===1)joinPrompt()}
 else if(MP.st==='entry'){if(ptr.sy>150&&ptr.sy<176&&Math.abs(ptr.sx-W/2)<60)submitCode()}
 else if(MP.st==='lobby'&&MP.mode!=='pending'){MP.ready=!MP.ready;sendPresence(true)}}
function backToTitle(){MP.bot=null;hideCode();if(MP.nr){MP.nr.leave().catch(()=>{});MP.nr=null}MP.code=null;MP.mode=null;MP.st='solo';MP.ready=false;MP.go=null;MP.fin=null;MP.rivals=[];MP.gh={};MP.role=null;MP.hbot=null;for(const k in UP)UP[k]=0;total=0;load(0,4);state='title';TP='main'}
function beginMatch(){for(const k in UP)UP[k]=0;total=0;MP.t=0;MP.fin=null;MP.gh={};MP.seen={};MP.banner='';
 MP.gift=0;MP.hits=0;MP.bites=0;state='play';MP.st='play';msg={race:'RACE! FIRST TO THE SURFACE WINS',surv:'SURVIVE! LAST ONE STANDING WINS',coop:'ESCAPE TOGETHER',hunt:''}[MP.mode];msgT=3;
 if(MP.mode==='race')load(RACE[0],4);else if(MP.mode==='coop')load(0,6);else if(MP.mode==='hunt'){MP.role=MP.bot||MP.hbot?'C':(MP.creator?'C':'H');beginHunt()}else load(LV.length-1,8)}
function raceProg(){if(MP.st==='won')return 1;if(!exit)return ri()/NF();const e=Math.min(1,eaten/Math.max(1,need())),d0=L.d0||1,a=1-Math.min(1,Math.hypot(P.x-exit.x,P.y-exit.y)/d0);return Math.min(.999,(ri()+.6*e+.4*Math.max(0,a))/NF())}
function sendPresence(force){if(!MP.nr)return;MP.pt-=1/60;if(!force&&MP.pt>0)return;MP.pt=.066;
 const o={g:'spec',mode:MP.mode,st:MP.st,ready:MP.ready,go:MP.go};
 if(MP.mode&&P&&(MP.st==='play'||MP.st==='dead'||MP.st==='won'||MP.st==='lost')){Object.assign(o,{lvl:lvi,x:Math.round(P.x),y:Math.round(P.y),R:Math.round(P.R*10)/10,fa:Math.round(P.fa*100)/100,m:P.mode,bio:P.bio,ate:eaten,t:Math.round((MP.fin??MP.t)*10)/10,prog:MP.mode==='race'?Math.round(raceProg()*1000)/1000:0,role:MP.role||null,hits:MP.hits||0,bites:MP.bites||0,gift:MP.gift||0,down:MP.hdown>0?1:0})}
 o.code=MP.code;MP.nr.presence(o).catch(()=>{})}
function mpUpdate(dt){if(!MP.mode){return}if(state==='lobby'&&!MP.nr){return}
 if(state==='lobby'&&MP.mode==='pending'&&MP.nr){MP.joinT+=dt;const h=MP.nr.peers().find(p=>!p.sameTab&&p.presence&&p.presence.g==='spec'&&['race','surv','coop','hunt'].includes(p.presence.mode));if(h)MP.mode=h.presence.mode}
 if(state==='lobby'){const os=rivalsHere().filter(p=>p.presence.st==='lobby'||p.presence.st==='count');
  if(MP.st==='lobby'&&MP.ready&&os.length&&os.every(p=>p.presence.ready)){const me=myPeer();if(me){const host=[me,...os.map(p=>p.peer)].sort()[0];
   if(host===me){if(!MP.go)MP.go={seed:(Math.random()*1e9)|0,at:Date.now()};MP.st='count';MP.cd=3;MP.rivals=os.map(p=>p.peer)}
   else{const hp=os.find(p=>p.peer===host);if(hp&&hp.presence.go){MP.go=hp.presence.go;MP.st='count';MP.cd=3;MP.rivals=os.map(p=>p.peer)}}}}
  if(MP.st==='count'){MP.cd-=dt;if(MP.cd<=0)beginMatch()}
  sendPresence();return}
 if(state==='title')return;
 if(state==='play'||state==='upgrade'||state==='perks'||state==='clear'||state==='pause'||state==='map'||(state==='dead'&&MP.mode==='race')){MP.t+=dt;botUpdate(dt)}
 if(MP.bot&&MP.mode==='surv'&&MP.st==='dead'&&MP.bot.st==='play'){MP.bot.st='dead';MP.bot.fin=Math.max(MP.bot.t,MP.bot.deathT);botPres()}
 MP.bannerT-=dt;
 for(const r of matchRivals()){const s=r.p&&r.p.presence;if(!s){MP.seen[r.id]=(MP.seen[r.id]||0)+dt;if(MP.seen[r.id]>6&&!MP.seen[r.id+'x']){MP.seen[r.id+'x']=1;MP.banner=RC[r.i%3][3]+' LEFT THE MATCH';MP.bannerT=3}continue}MP.seen[r.id]=0;
  let gh=MP.gh[r.id];if(!gh)gh=MP.gh[r.id]={dx:s.x||0,dy:s.y||0};const tx=s.x||0,ty=s.y||0;if(Math.abs(tx-gh.dx)>(L.wrap?WW/2:200)){gh.dx=tx;gh.dy=ty}gh.dx+=(tx-gh.dx)*Math.min(1,dt*12);gh.dy+=(ty-gh.dy)*Math.min(1,dt*12);
  coopRecv(r,s);
  if(MP.mode==='race'&&s.st==='won'&&MP.st==='play'){MP.st='lost';state='result'}
  if(MP.mode==='surv'&&s.st==='dead'&&!MP.seen[r.id+'d']){MP.seen[r.id+'d']=1;if(MP.st==='play'){MP.banner=rname(r)+' WAS BROUGHT DOWN · OUTLAST THEM';MP.bannerT=3.5}}}
 if(MP.mode==='surv'&&state==='dead'&&MP.st==='play'){MP.st='dead';MP.fin=MP.t}
 if(MP.mode==='hunt'&&state==='dead'&&MP.st==='play'){MP.st='dead';MP.fin=MP.t;state='result'}
 updHunt(dt);
 sendPresence()}
function survOver(){return MP.st==='dead'&&matchRivals().every(r=>!r.p||r.p.presence.st==='dead')}
function drawGhost(x,y,s,pal,label){const R=Math.max(6,s.R||10)*(s.m==='host'?.55:1),fa=s.fa||0;g.lineCap='round';
 for(let i=0;i<7;i++){const a=i*.9+time*.3,Lh=R*1.7+Math.sin(time*3+i)*4,ex=x+Math.cos(a)*Lh,ey=y+Math.sin(a)*Lh,cx=x+Math.cos(a+.5)*Lh*.6,cy=y+Math.sin(a+.5)*Lh*.6;
  g.strokeStyle='#020c16';g.lineWidth=R*.26+2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(cx,cy,ex,ey);g.stroke();g.strokeStyle=pal[1];g.lineWidth=R*.26;g.stroke();g.strokeStyle=pal[0];g.lineWidth=.8;g.stroke()}
 const Ls=[[0,0,R*.72]];for(let i=0;i<6;i++){const a=i*2.4+Math.sin(time+i)*.4,d=R*.45;Ls.push([Math.cos(a)*d,Math.sin(a)*d,R*(.42+.1*Math.sin(time*2+i))])}
 g.fillStyle='#020c16';for(const l of Ls){g.beginPath();g.arc(x+l[0],y+l[1],l[2]+1.3,0,7);g.fill()}
 for(const l of Ls){const lx=x+l[0],ly=y+l[1],q=g.createRadialGradient(lx-l[2]*.35,ly-l[2]*.45,l[2]*.1,lx,ly,l[2]);q.addColorStop(0,pal[0]);q.addColorStop(.5,pal[1]);q.addColorStop(1,pal[2]);g.fillStyle=q;g.beginPath();g.arc(lx,ly,l[2],0,7);g.fill()}
 maw(x+Math.cos(fa)*R*.55,y+Math.sin(fa)*R*.55,fa,R*.45,.35+.25*Math.sin(time*4),pal[2]);
 for(let k=0;k<3;k++){const a=k*2.1+1,ex=x-Math.cos(fa)*R*.2+Math.cos(a)*R*.28,ey=y-R*.15+Math.sin(a)*R*.22,r=R*(k?.08:.13)+.7;g.fillStyle='#020c16';g.beginPath();g.arc(ex,ey,r+.7,0,7);g.fill();g.fillStyle='#eafcff';g.beginPath();g.arc(ex,ey,r,0,7);g.fill();g.fillStyle='#001020';g.fillRect(ex-.4+Math.cos(fa)*r*.3,ey-r*.6,.9,r*1.2)}
 glowPts.push([x,y,R*2.2,'rgba(80,180,255,.2)']);txt(label,x,y-R-16,pal[0],10)}
function drawRivals(){if(!MP.mode||state==='lobby'||state==='title')return;for(const r of matchRivals()){const s=r.p&&r.p.presence,gh=MP.gh[r.id];if(!s||!gh||s.st==='dead')continue;
 if((MP.mode==='race'||MP.mode==='coop')&&s.lvl!==lvi)continue;const pal=rpal(r);if(MP.mode==='hunt'){if(MP.role==='H'){if(!huntSees(gh))continue}else{drawHunterGhost(gh.dx,gh.dy,s,pal,rname(r)+' · HUNTER');continue}}drawGhost(gh.dx,gh.dy,s,pal,rname(r))}}
function drawMPHud(){if(!MP.mode||state==='title'||state==='lobby')return;const rs=matchRivals();coopHud();drawHuntHud();
 if(MP.mode==='race'){const x=W-22,top=34,bot=H-34,len=bot-top;g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x-30,top-14,48,len+28);
  g.strokeStyle='#8a96a3';g.lineWidth=1;g.beginPath();g.moveTo(x,top);g.lineTo(x,bot);g.stroke();
  const nf=NF();for(let i=0;i<=nf;i++){const y=bot-i/nf*len;g.fillStyle='#8a96a3';g.fillRect(x-3,y,7,1);if(i<nf)txt(LV[RACE[i]].name.split(' ')[0],x-6,bot-(i+.5)/nf*len-5,'#6a7682',8,'right')}
  g.fillStyle='#ffe066';g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?2.2:5;g.lineTo(x+Math.cos(a)*r,top-6+Math.sin(a)*r)}g.fill();
  const mark=(p,col,side,lab)=>{const y=bot-p*len;g.fillStyle=col;g.beginPath();g.moveTo(x+side*2,y);g.lineTo(x+side*8,y-4);g.lineTo(x+side*8,y+4);g.fill();g.beginPath();g.arc(x+side*12,y,3.4,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x+side*12-1,y-1,1,1);g.fillRect(x+side*12+1,y-1,1,1);txt(lab,x+side*12,y+5,col,8)};
  for(const r of rs){const s=r.p&&r.p.presence;if(s)mark(s.prog||0,rpal(r)[0],1,rname(r))}mark(raceProg(),'#ff6b7a',-1,'YOU')}
 if(MP.mode==='surv'){txt('ALIVE '+fmt(MP.fin??MP.t),W-8,17,'#9ff0c0',11,'right');let yy=30;
  for(const r of rs){const s=r.p&&r.p.presence,pal=rpal(r);if(!s){txt(rname(r)+' DISCONNECTED',W-8,yy,'#87939d',10,'right');yy+=12;continue}
   txt(rname(r)+(s.st==='dead'?' DOWN AT ':' ALIVE ')+fmt(s.t||0)+' · ATE '+(s.ate||0),W-8,yy,s.st==='dead'?'#87939d':pal[0],10,'right');yy+=12;
   const gh=MP.gh[r.id];if(!gh||s.st==='dead'||state==='dead')continue;const dx=wd(gh.dx,camX+W/2),sxp=W/2+dx,syp=gh.dy;
   if(sxp<-4||sxp>W+4){const ex=sxp<0?14:W-14,ey=Math.max(34,Math.min(H-24,syp)),a=Math.atan2(syp-H/2,dx),sd=sxp<0?-1:1,pul=1+.15*Math.sin(time*6);
    g.save();g.translate(ex,ey);g.rotate(sd<0?Math.PI:0);g.fillStyle=pal[0];g.beginPath();g.moveTo(9*pul,0);g.lineTo(-3,-7*pul);g.lineTo(-1,0);g.lineTo(-3,7*pul);g.fill();g.restore();
    g.fillStyle=pal[1];g.beginPath();g.arc(ex-sd*12,ey,5,0,7);g.fill();g.fillStyle='#eafcff';g.fillRect(ex-sd*12-2,ey-1,1.5,1.5);g.fillRect(ex-sd*12+1,ey-1,1.5,1.5);
    txt(rname(r)+' '+Math.round(Math.abs(dx)/T)+'m',ex-sd*14,ey+8,pal[0],9,sd<0?'left':'right')}}}
 if(MP.bannerT>0)txt(MP.banner,W/2,64,'#7fd4ff',13)}
const LOBT={race:['RACE TO THE SURFACE','Both of you start in containment. First to crawl out of B1 wins.','#ffb24a'],surv:['SURVIVE THE SURFACE','Same city, no way out. Whoever lasts longest against the army wins.','#9ff0c0'],coop:['ESCAPE TOGETHER','Same floors, shared meals: throw people into your partner to pass them.','#7fd4ff'],hunt:['HUNTER VS CREATURE','The room creator is the creature; whoever joins hunts it with a jetpack.','#d7a8ff']};
function drawLobby(){g.fillStyle='rgba(4,5,7,.88)';g.fillRect(0,0,W,H);const md=MP.mode==='pending'?null:MP.mode,lt=LOBT[md||MP.want||'race'];
 txt(MP.mode==='pending'?'JOINING ROOM '+MP.code:lt[0],W/2,30,lt[2],34,'center','Teko,sans-serif');
 txt(MP.mode==='pending'?'Waiting for the room’s host…':lt[1],W/2,66,'#c9d2d8',11);
 g.strokeStyle='#3a434c';g.lineWidth=1;g.strokeRect(8.5,8.5,52,18);txt('< BACK',34,12,'#c9d2d8',10);
 if(MP.conn!=='on'){txt(MP.conn==='wait'?'CONNECTING…':'ONLINE PLAY ISN’T AVAILABLE HERE',W/2,112,'#ff8f9b',13);
  txt('Online play needs an internet connection: play on claude.ai (signed in, shared',W/2,138,'#87939d',10);txt('with your friend) or on the GitHub Pages version of the game.',W/2,152,'#87939d',10);drawBotBtn();return}
 if(MP.err)txt(MP.err,W/2,252,'#ff8f9b',10);
 if(MP.st==='menu'){const L2=[['CREATE ROOM','get a code to share','#ffb24a'],['JOIN WITH CODE','type your friend’s code','#7fd4ff']];
  LB.forEach((b,i)=>{const hv=ptr.seen&&lobbyBtnAt(ptr.sx,ptr.sy)===i;g.fillStyle=hv?'#22181a':'#14181c';g.fillRect(b[0],b[1],b[2],b[3]);g.strokeStyle=L2[i][2];g.strokeRect(b[0]+.5,b[1]+.5,b[2]-1,b[3]-1);
   txt((i+1)+'  '+L2[i][0],b[0]+b[2]/2,b[1]+5,L2[i][2],12);txt(L2[i][1],b[0]+b[2]/2,b[1]+20,'#87939d',9)});
  txt('One of you creates a room, the other joins it with the code.',W/2,166,'#87939d',10);drawBotBtn();return}
 if(MP.st==='entry'){txt('TYPE THE 4-CHARACTER ROOM CODE',W/2,96,'#7fd4ff',13);g.fillStyle='#1d3a4a';g.fillRect(W/2-58,152,116,22);txt('JOIN  (ENTER)',W/2,157,'#cfefff',11);txt('ESC: back',W/2,184,'#87939d',10);return}
 if(MP.st==='joining'){txt('CONNECTING TO ROOM…',W/2,130,'#c9d2d8',13);return}
 txt('ROOM CODE',W/2,84,'#87939d',10);txt(MP.code||'----',W/2,94,'#ffe066',40,'center','Teko,sans-serif');
 txt('Your friend picks VS, then JOIN WITH CODE.',W/2,132,'#87939d',9);
 const os=rivalsHere();let y=148;txt('YOU  ·  '+(MP.ready?'READY':'NOT READY'),W/2,y,'#ff6b7a',12);y+=15;
 os.forEach((p,i)=>{const pal=RC[i%3];txt(pal[3]+'  ·  '+(p.presence.ready?'READY':'NOT READY'),W/2,y,pal[0],12);y+=15});
 if(!os.length)txt(MP.mode==='pending'?(MP.joinT>4?'No one is in this room yet. Check the code.':'Looking for the host…'):'Waiting for your friend to join… or press B to play the bot',W/2,y+2,'#87939d',10);
 if(MP.st==='count'){txt(String(Math.ceil(MP.cd)),W/2,196,'#ffe066',52,'center','Teko,sans-serif')}
 else if(MP.mode!=='pending'){g.fillStyle=MP.ready?'#1d4a2a':'#4a1d24';g.fillRect(W/2-90,226,180,22);txt(MP.ready?'READY · CLICK TO CANCEL':'CLICK OR SPACE: READY',W/2,231,MP.ready?'#9ff0c0':'#ffb0b8',11)}}
function drawResult(){if(!MP.mode)return;const rs=matchRivals();g.fillStyle='rgba(0,0,0,.74)';g.fillRect(0,0,W,H);
 if(MP.mode==='hunt'){const won=MP.st==='won',cr=MP.role!=='H';txt(won?(cr?'THE CREATURE ESCAPED':'CONTAINED'):(cr?'YOU WERE CONTAINED':'IT GOT AWAY'),W/2,70,won?'#5cf28a':'#ff6b7a',52,'center','Teko,sans-serif');txt((cr?'You ate '+eaten+' and lasted ':'The hunt lasted ')+fmt(MP.fin||MP.t),W/2,136,'#d9e0e5',13);txt('CLICK OR ESC: BACK TO TITLE',W/2,170,'#87939d',11);return}
 if(MP.mode==='race'){const won=MP.st==='won';txt(won?'YOU ESCAPED FIRST':'YOU WERE OUTRUN',W/2,70,won?'#5cf28a':'#ff6b7a',56,'center','Teko,sans-serif');
  txt(won?'Surface reached in '+fmt(MP.fin||MP.t):(rs.map(r=>rname(r)).join(', ')||'Your rival')+' crawled out first. You reached '+LV[lvi].name.split(' ')[0]+'.',W/2,136,'#d9e0e5',13)}
 else{const over=survOver();let best=null;for(const r of rs){const s=r.p&&r.p.presence;if(s&&(!best||s.t>best.t))best={t:s.t||0,n:rname(r)}}
  const mine=MP.fin||0,win=!best||mine>=best.t;txt(over?(win?'LAST ONE STANDING':'OUTLASTED'):'YOU WERE BROUGHT DOWN',W/2,64,over?(win?'#5cf28a':'#ff6b7a'):'#ff6b7a',48,'center','Teko,sans-serif');
  txt('You lasted '+fmt(mine)+' and ate '+eaten,W/2,124,'#d9e0e5',13);for(const r of rs){const s=r.p&&r.p.presence;if(s)txt(rname(r)+(s.st==='dead'?' lasted ':' still alive at ')+fmt(s.t||0)+' and ate '+(s.ate||0),W/2,144+r.i*16,RC[r.i%3][0],13)}
  if(!over){txt('Watching… the match ends when everyone is down.',W/2,196,'#87939d',11);return}}
 txt('CLICK OR SPACE: BACK TO TITLE',W/2,226,'#ffb24a',13)}
