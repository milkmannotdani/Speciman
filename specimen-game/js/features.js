// ---------- water, pipes, secret rooms, lore notes, set pieces, the map ----------
// W water: you swim fast and unseen below the surface; people wade slowly.
// O/Q pipe mouths: press S on one to squeeze through to its twin.
// K cracked walls hide secret rooms (tear them down like grates); N a lore note,
// B a biomass vial. Between some floors you ride a service elevator or a
// maintenance train with a squad aboard. M opens the map of what you've explored.
let pipes=[],notes=[],vials=[],SEEN=null;
const waterAt=(x,y)=>{const tx=L&&L.wrap?md(Math.floor(x/T),COLS):Math.floor(x/T),ty=Math.floor(y/T);return tx>=0&&ty>=0&&tx<COLS&&ty<ROWS&&map[ty][tx]==='W'};
const submerged=()=>P.mode==='blob'&&waterAt(P.x,P.y)&&waterAt(P.x,P.y-7);
const LORE=[
 ['INCIDENT LOG · B16','Subject 0 recovered from the Ashford Street pickup. Age approx. 9. Albinism, red irises, abnormal tissue density. Sedation required 4x adult dose. He asked for his mother eleven times. Note: do not answer.'],
 ['TANK ROSTER · B15','Tanks 1-40 held earlier subjects. None survived past week three. Subject 0 is the first whose tissue fights back. Dr. Halloran wants him kept awake during harvests.'],
 ['CRYO NOTE · B14','We froze him for 60 days to slow the growth. The ice cracked from the inside on day 12. The cameras show him smiling in his sleep.'],
 ['MORGUE TAGS · B13','Subjects 1 through 40, all here. One of the orderlies swears he heard the boy talking to them through the vents at night. Saying sorry.'],
 ['MAINTENANCE · B12','Something is living in the overflow tanks. Red tissue clogging the drains, warm to the touch. Halloran says flush it. It keeps coming back bigger.'],
 ['WASTE MEMO · B11','Biomass incinerated this month: 2.3 tonnes. All of it his. He grows it back in days. I have stopped sleeping.'],
 ['REACTOR FEED · B10','We feed the bioreactor with what we cut off him. The lab runs on him now. The lights flicker when he is upset.'],
 ['QUARANTINE · B9','Nurse K. touched his hand without gloves. She has the veins now. She won\'t stop crying. She says she can hear him thinking.'],
 ['RESEARCH DIARY · B8','Test 1,486. He did not scream today. He just stared at the glass and the glass cracked. The Warden has doubled the guard on this floor.'],
 ['GROWTH LOG · B7','The plants in Hydroponics turned toward his cell. All of them. We moved his cell. They turned again.'],
 ['INCINERATOR ORDER · B6','If containment fails, burn everything on this floor and seal the shaft. Flamethrower teams standing by. God help the night shift.'],
 ['CORE READINGS · B5','Exposure 300. His readings went off the scale and stayed there. He asked me if I had a son. I said no. I lied.'],
 ['ARMORY MANIFEST · B4','Requisitioned: one heavy mech, rocket pods, 40 flamethrower tanks. Purpose: "pest control". Everybody knows what pest.'],
 ['SERVER ARCHIVE · B3','Recovered drawing, crayon on cell wall: a house, a woman, a small boy with white hair. Halloran ordered the wall painted over.'],
 ['OBSERVATION · B2','Every night he watches the window from his cell. You can see the city lights from here. I think he is counting them.'],
 ['DIRECTOR\'S NOTE · B1','He is not a child. He is the next step, and he is mine. When he breaks out, and he will, I want to be standing in front of him. - H.']];
// ---------- set pieces between floors ----------
const SETAFTER={3:'elev',7:'train',11:'elev'};
function makeSet(k,i){const r=lrng(4242+i),rows=[];const rm=k==='elev'?[6,33,8,15]:[2,37,10,15];
 for(let y=0;y<ROWS;y++){let row='';for(let x=0;x<40;x++)row+=(x>=rm[0]&&x<=rm[1]&&y>=rm[2]&&y<=rm[3])?'.':'#';rows.push(row.split(''))}
 rows[rm[3]][rm[0]+1]='S';const n=k==='elev'?5:7;for(let j=0;j<n;j++){const x=rm[0]+6+Math.floor((rm[1]-rm[0]-8)*j/(n-1));rows[rm[3]][x]=r()<.25?'f':r()<.3?'k':r()<.5?'a':'g'}
 return{name:k==='elev'?'SERVICE ELEVATOR':'MAINTENANCE TRAIN',set:k,quota:n,cols:40,map:rows.map(r=>r.join('')),theme:k==='elev'?'security':'armory',amb:'#4e4a52',lampc:'rgba(255,200,150,.5)'}}
function drawSetPiece(){if(!L.set)return;const k=L.set,el=k==='elev';const rm=el?[6,33,8,15]:[2,37,10,15],x0=rm[0]*T,x1=(rm[1]+1)*T,y0=rm[2]*T,y1=(rm[3]+1)*T;
 for(let i=0;i<(el?2:4);i++){const wx=x0+30+i*(el?150:110),wy=y0+10,ww=el?100:70,wh=el?40:34;const wq=g.createLinearGradient(0,wy,0,wy+wh);wq.addColorStop(0,'#0c1016');wq.addColorStop(1,'#1a2028');g.fillStyle=wq;g.fillRect(wx,wy,ww,wh);
  if(el){for(let j=0;j<6;j++){const yy=wy+((time*160+j*40)%(wh+40))-20;g.fillStyle='#6a747e';g.fillRect(wx,yy,ww,3);g.fillStyle='#3a434c';g.fillRect(wx,yy+3,ww,2)}const fl=Math.floor(time*1.2)%3===0;if(fl){g.fillStyle='rgba(255,200,120,.3)';g.fillRect(wx,wy+((time*160)%wh),ww,6)}}
  else{for(let j=0;j<4;j++){const xx=wx+ww-((time*420+j*90)%(ww+90));g.fillStyle='rgba(255,220,150,.75)';g.fillRect(xx,wy+wh*.35,22,2);glowPts.push([xx+11,wy+wh*.35,10,'rgba(255,210,140,.3)'])}g.fillStyle='rgba(90,100,110,.4)';g.fillRect(wx,wy+wh-6,ww,2)}
  g.strokeStyle='#4a545e';g.lineWidth=2;g.strokeRect(wx,wy,ww,wh)}
 if(Math.random()<.04)shake=Math.max(shake,el?1.5:2.5);txt(el?'▲ '+(['B11','B7','B3'][[3,7,11].indexOf(lvi)]||'')+' ▲':'',x0+(x1-x0)/2,y0-14,'#ffb24a',10)}
// ---------- pickups and pipes ----------
function initFeatures(){pipes=[];notes=[];vials=[];SEEN=new Uint8Array(COLS*ROWS)}
function featureTile(c,x,y,cx,cy,row){if(c==='O'||c==='Q'){pipes.push({x:cx,y:(y+1)*T,ch:c});row[x]='.';return true}
 if(c==='N'){notes.push({x:cx,y:(y+1)*T,id:lvi,got:!!(META.st.notes&&META.st.notes[lvi])});row[x]='.';return true}
 if(c==='B'){vials.push({x:cx,y:(y+1)*T,got:false});row[x]='.';return true}return false}
function pairPipes(){for(const p of pipes){p.to=pipes.find(q=>q!==p&&q.ch===p.ch)||null}pipes=pipes.filter(p=>p.to)}
let NOTE=null;
function updFeatures(dt){if(SEEN&&P){const px=Math.floor((P.mode==='host'?P.host.x:P.x)/T),py=Math.floor((P.mode==='host'?P.host.y:P.y)/T);for(let y=py-7;y<=py+7;y++)for(let x=px-9;x<=px+9;x++){const xx=L.wrap?md(x,COLS):x;if(xx>=0&&y>=0&&xx<COLS&&y<ROWS)SEEN[xx+y*COLS]=1}}
 const tp=tpos();for(const n of notes){if(n.taken)continue;if(Math.hypot(tp.x-n.x,tp.y-(n.y-6))<14&&(P.mode==='blob'||P.mode==='host')){n.taken=true;NOTE=LORE[n.id]||LORE[0];state='note';sfx.chime();META.st.notes=META.st.notes||{};META.st.notes[n.id]=1;saveMeta();
   if(Object.keys(META.st.notes).length>=16)unlock('notes')}}
 for(const v of vials){if(v.got)continue;if(P.mode==='blob'&&Math.hypot(P.x-v.x,P.y-(v.y-5))<P.R+4){v.got=true;P.bio+=3;P.pulse=1;sfx.inject();msg='BIOMASS VIAL · +3';msgT=1.4}}
 if(P.mode==='blob'&&(K.s||K.arrowdown)&&!P.gr)for(const p of pipes)if(Math.abs(P.x-p.x)<10&&Math.abs(P.y-(p.y-5))<14){P.mode='pipe';P.pt=0;P.pf=p;P.tn=[];P.tail=[];sfx.grab();if(ac)gurgle(now(),.8,.2,300,18);break}
 if(P.mode==='blob'&&waterAt(P.x,P.y)&&Math.random()<dt*8)parts.push({x:P.x+(Math.random()-.5)*P.R,y:P.y-P.R*.5,vx:0,vy:-30,life:.6,c:'rgba(200,230,255,.6)',sz:1,st:0})}
function updPipe(dt){P.pt+=dt;const a=P.pf,b=P.pf.to,k=Math.min(1,P.pt/.9);P.x=a.x+(b.x-a.x)*k;P.y=a.y-6+(b.y-a.y)*k+Math.sin(k*Math.PI)*-20;P.vx=P.vy=0;
 if(P.pt>=.9){P.mode='blob';P.x=b.x;P.y=b.y-10;P.vy=-220;P.hurt=.3;blood(P.x,P.y,14,90);sfx.burst();P.tail=[]}}
function drawFeatures(){for(const p of pipes){const x=p.x,y=p.y,c=p.ch==='O'?'#5ab8ff':'#9cff5a';g.fillStyle='#2a2420';g.fillRect(x-6,y-8,12,8);g.fillStyle='#4a3a2c';g.fillRect(x-7,y-9,14,3);g.fillStyle='#0a0806';g.fillRect(x-5,y-8,10,2);
  g.fillStyle=c;g.fillRect(x-1,y-5,2,2);glowPts.push([x,y-5,6,p.ch==='O'?'rgba(90,184,255,.4)':'rgba(156,255,90,.4)']);if(P.mode==='blob'&&Math.abs(P.x-x)<24&&Math.abs(P.y-y)<30)txt(kt('{down}: PIPE'),x,y-20,c,9)}
 for(const n of notes){if(n.taken)continue;const b=Math.sin(time*3)*1.5;g.fillStyle='#e8e2d0';g.fillRect(n.x-4,n.y-7+b,8,6);g.fillStyle='#8a8070';g.fillRect(n.x-3,n.y-5+b,6,1);g.fillRect(n.x-3,n.y-3+b,4,1);glowPts.push([n.x,n.y-4,12,'rgba(255,240,200,.45)']);txt('!',n.x,n.y-18+b,'#ffe066',10)}
 for(const v of vials){if(v.got)continue;const b=Math.sin(time*4+v.x)*1;g.fillStyle='#cfd8de';g.fillRect(v.x-2,v.y-10+b,4,1);g.fillStyle='#e2485a';g.fillRect(v.x-2,v.y-9+b,4,7);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(v.x-1,v.y-8+b,1,5);glowPts.push([v.x,v.y-6,10,'rgba(255,60,80,.45)'])}
 if(P.mode==='pipe'){const a=P.pf,b=a.to;g.strokeStyle='rgba(255,60,80,.25)';g.lineWidth=3;g.setLineDash([4,4]);g.beginPath();g.moveTo(a.x,a.y-4);g.lineTo(b.x,b.y-4);g.stroke();g.setLineDash([]);glowPts.push([P.x,P.y,16,'rgba(255,40,60,.6)'])}}
function drawWater(){for(let ty=0;ty<ROWS;ty++)for(let tx=Math.max(0,Math.floor(camX/T)-1);tx<Math.min(COLS,Math.ceil((camX+W)/T)+1);tx++){if(map[ty][tx]!=='W')continue;const x=tx*T,y=ty*T,top=ty===0||map[ty-1][tx]!=='W',sy=top?2+Math.sin(time*2+tx*.8)*1:0;
  g.fillStyle='rgba(40,90,140,.5)';g.fillRect(x,y+sy,T,T-sy);if(top){g.fillStyle='rgba(170,220,255,.55)';g.fillRect(x,y+sy,T,1);if(((time*2+tx*3)%5)<.3){g.fillStyle='rgba(220,240,255,.7)';g.fillRect(x+(tx*5%9),y+sy-1,2,1)}glowPts.push([x+6,y+sy,10,'rgba(80,160,255,.15)'])}}}
function drawNote(){g.fillStyle='rgba(0,0,0,.75)';g.fillRect(0,0,W,H);const x=W/2-150,y=40;g.fillStyle='#e8e2d0';g.fillRect(x,y,300,190);g.fillStyle='#d8d0ba';for(let i=0;i<10;i++)g.fillRect(x+10,y+40+i*14,280,1);g.fillStyle='rgba(120,10,24,.5)';g.beginPath();g.arc(x+262,y+160,10,0,7);g.fill();
 txt(NOTE[0],W/2,y+12,'#5a1018',13);g.font='11px "Share Tech Mono",monospace';const ls=[];let line='';for(const w of NOTE[1].split(' ')){const t=line?line+' '+w:w;if(g.measureText(t).width>270&&line){ls.push(line);line=w}else line=t}if(line)ls.push(line);
 ls.forEach((l,i)=>{g.fillStyle='#2a2018';g.textAlign='left';g.textBaseline='top';g.fillText(l,x+15,y+38+i*14)});const got=Object.keys(META.st.notes||{}).length;txt('NOTE '+got+' / 16 · CLICK TO CONTINUE',W/2,y+200,'#c9d2d8',10)}
// ---------- the map ----------
function openMap(){if(state==='play'&&SEEN){state='map';if(P.gr)endGrab()}}
function drawMap(){g.fillStyle='rgba(2,3,5,.92)';g.fillRect(0,0,W,H);const s=Math.min((W-30)/COLS,(H-70)/ROWS),ox=(W-COLS*s)/2,oy=40;txt(L.name+' · MAP',W/2,10,'#ffb24a',16);
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(!SEEN[x+y*COLS])continue;const c=map[y][x];g.fillStyle=c==='#'?'#3a434c':c==='W'?'#1d4a7a':c==='A'?'#3a8a2a':c==='G'?((grm[y]&&grm[y][x]&&grm[y][x].crack)?'#3a434c':'#b8931f'):c==='D'?'#c42a2a':'#11161b';g.fillRect(ox+x*s,oy+y*s,Math.ceil(s),Math.ceil(s))}
 const dot=(wx,wy,c,r)=>{const tx=Math.floor(wx/T),ty=Math.floor(wy/T);if(tx<0||ty<0||tx>=COLS||ty>=ROWS||!SEEN[tx+ty*COLS])return;g.fillStyle=c;g.beginPath();g.arc(ox+wx/T*s,oy+wy/T*s,r,0,7);g.fill()};
 for(const h of hum)if(!h.dead)dot(h.x,h.y-4,'#c9d2d8',1.2);if(exit)dot(exit.x,exit.y,fed()>=need()?'#5cf28a':'#d42a44',3);if(chamber&&!chamber.used)dot(chamber.x,chamber.y-8,'#c08bff',2.5);
 for(const n of notes)if(!n.taken)dot(n.x,n.y-4,'#ffe066',2.5);for(const p of pipes)dot(p.x,p.y-4,p.ch==='O'?'#5ab8ff':'#9cff5a',2);for(const b of bosses)if(!b.dead)dot(b.x,b.y,'#ffb24a',3.5);if(SPL)dot(SPL.x,SPL.y,'#ff6b7a',2.5);
 const tp=tpos();g.fillStyle=(time*4|0)%2?'#ff2a3a':'#ffffff';g.beginPath();g.arc(ox+tp.x/T*s,oy+tp.y/T*s,3,0,7);g.fill();
 txt('you  ·  hatch  ·  upgrade  ·  note  ·  pipes  ·  boss',W/2,oy+ROWS*s+8,'#87939d',9);txt('M OR CLICK: CLOSE',W/2,H-16,'#87939d',10)}
