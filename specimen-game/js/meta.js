// ---------- settings, save game, achievements, records, title menu ----------
// Everything here is kept in the browser's localStorage (it quietly does nothing
// where storage is blocked). Settings: gore, volume, voices. One solo save slot
// (written at the start of every floor). Achievements, per-floor best times,
// a local race leaderboard and the endings you have seen.
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const META=Object.assign({gore:2,vol:.85,voices:true,ach:{},best:{},race:[],endings:{},st:{}},store.get('specimen-meta-v1')||{});
const saveMeta=()=>store.set('specimen-meta-v1',META);
const GORE=()=>[0,.45,1][META.gore];
function applySettings(){try{if(AU)AU.m.gain.value=META.vol}catch(e){}VOX.on=META.voices}
// the current solo run: time, mercy, vengeance, flashbacks seen
let RUN={t:0,spared:0,director:false,fb:{},poss:0};
function newRun(){RUN={t:0,spared:0,director:false,fb:{},poss:0}}
function saveRun(){if(MP.mode||!L||L.set||L.hunt)return;store.set('specimen-save-v1',{lvi,bio:P.bio,UP:{...UP},total,RUN,planet:WI.planet,dna:L.city?C.dna:0,perks:L.city?C.perks:null,at:Date.now()})}
const hasSave=()=>!!store.get('specimen-save-v1');
function continueRun(){const s=store.get('specimen-save-v1');if(!s)return false;audio();MP.mode=null;Object.assign(UP,s.UP||{});total=s.total||0;RUN=Object.assign({t:0,spared:0,director:false,fb:{},poss:0},s.RUN||{});
 load(Math.min(s.lvi,LV.length-1),Math.max(4,s.bio||4));if(L.city){WI.planet=s.planet||0;load(LV.length-1,Math.max(4,s.bio||4));if(s.perks)C.perks=s.perks;C.dna=s.dna||0}
 state='play';msg='CONTINUING · '+L.name;msgT=3;return true}
// ---------- achievements ----------
const ACH=[['first','First Blood','Eat someone'],['rip10','Pulled Apart','Rip 10 people in half'],['organ50','Offal Collector','Eat 50 organs'],['grate20','Scrap Metal','Tear off 20 grates or walls'],
 ['boss1','Giant Slayer','Defeat a boss'],['boss4','Apex','Defeat all four bosses'],['notes','Archivist','Find every lore note'],['escape','Breakout','Reach the surface'],['fast','Swift','Escape in under 25 minutes'],
 ['mercy','Mercy','Spare 10 people in one run'],['director','Vengeance','Eat the Director'],['infect','Pandemic','Infect a whole planet'],['planet3','Star Eater','Infect 3 planets'],
 ['evolve','Final Form','Reach evolution stage 5'],['split','Two Minds','Split yourself in two'],['possess20','Skinwalker','Possess 20 people'],['coop','Together','Clear a co-op floor'],['hunt','Apex Predator','Win a Hunter match']];
let TOASTS=[];
function unlock(id){if(META.ach[id])return;META.ach[id]=Date.now();saveMeta();const a=ACH.find(a=>a[0]===id);if(a){TOASTS.push({s:a[1],d:a[2],t:0});if(ac)sfx.chime()}}
function stat(k,n){META.st[k]=(META.st[k]||0)+(n||1);saveMeta();const v=META.st[k];
 if(k==='eaten')unlock('first');if(k==='rips'&&v>=10)unlock('rip10');if(k==='organs'&&v>=50)unlock('organ50');if(k==='grates'&&v>=20)unlock('grate20');if(k==='poss'&&v>=20)unlock('possess20');if(k==='planets'){unlock('infect');if(v>=3)unlock('planet3')}return v}
function drawToasts(){for(let i=TOASTS.length-1;i>=0;i--){const q=TOASTS[i];q.t+=1/60;if(q.t>4){TOASTS.splice(i,1);continue}}
 const q=TOASTS[0];if(!q)return;const k=Math.min(1,q.t/.3,(4-q.t)/.3),y=H+4-k*76;g.fillStyle='rgba(10,8,14,.92)';g.fillRect(W/2-110,y,220,26);g.strokeStyle='#ffd24a';g.lineWidth=1;g.strokeRect(W/2-109.5,y+.5,219,25);
 txt('ACHIEVEMENT · '+q.s.toUpperCase(),W/2,y+3,'#ffd24a',11);txt(q.d,W/2,y+15,'#c9d2d8',9)}
// ---------- records ----------
function floorDone(){if(MP.mode==='coop')unlock('coop');if(MP.mode||L.set||L.hunt)return'FLOOR CLEARED';const t=L.ft||0,b=META.best[lvi];let s='CLEARED IN '+fmt(t);
 if(b==null||t<b){META.best[lvi]=t;saveMeta();s+=b==null?'':' · NEW BEST!'}else s+=' · BEST '+fmt(b);return s}
function raceRecord(t){META.race.push({t,d:Date.now()});META.race.sort((a,b)=>a.t-b.t);META.race=META.race.slice(0,5);saveMeta()}
// ---------- title menu ----------
let TP='main',SETSEL=0;
const TM=[['solo','1  SOLO','the full escape','#ffb24a'],['cont','C  CONTINUE','your saved run','#ffd88a'],['coop','4  CO-OP','escape together','#7fd4ff'],
 ['race','2  RACE VS','first out wins','#ff8f9b'],['surv','3  SURVIVAL VS','last alive wins','#9ff0c0'],['hunt','5  HUNTER VS','creature vs soldier','#d7a8ff']];
const TL=[['how','H  CONTROLS'],['set','O  SETTINGS'],['ach','A  ACHIEVEMENTS'],['rec','T  RECORDS']];
function titleBtn(x,y){if(TP!=='main')return'back';for(let i=0;i<6;i++){const bx=W/2-216+(i%3)*146,by=104+(i/3|0)*34;if(x>=bx&&x<=bx+140&&y>=by&&y<=by+28)return TM[i][0]}
 for(let i=0;i<4;i++){const bx=W/2-216+i*109;if(x>=bx&&x<=bx+104&&y>=180&&y<=196)return TL[i][0]}return null}
function titleAct(a){audio();if(!a)return;
 if(a==='solo'){MP.mode=null;startIntro()}else if(a==='cont'){if(!continueRun()){msg='NO SAVED RUN YET';msgT=2}}
 else if(a==='race'||a==='surv'||a==='coop'||a==='hunt')openLobby(a);else if(a==='back')TP='main';else TP=a}
function titleClick(){if(TP==='set'){setClick();return}titleAct(titleBtn(ptr.sx,ptr.sy))}
function titleKey(k){if(TP!=='main'){if(TP==='set'&&setKey(k))return;TP='main';return}
 const m={'1':'solo','c':'cont','2':'race','3':'surv','4':'coop','5':'hunt','h':'how','o':'set','a':'ach','t':'rec',' ':'solo','enter':'solo'}[k];if(m)titleAct(m)}
const SETROWS=()=>[['GORE',['OFF','LOW','FULL'][META.gore]],['VOLUME',Math.round(META.vol*100)+'%'],['VOICES',META.voices?'ON':'OFF'],['ERASE SAVED RUN',hasSave()?'ERASE':'NONE']];
function setChange(i,d){if(i===0)META.gore=(META.gore+(d||1)+3)%3;if(i===1)META.vol=Math.max(0,Math.min(1,Math.round((META.vol+(d||.1))*10)/10));if(i===2)META.voices=!META.voices;if(i===3){store.del('specimen-save-v1')}saveMeta();applySettings();if(ac)tone(660,.05,'sine',.08)}
function setClick(){const y=ptr.sy;for(let i=0;i<4;i++)if(y>=92+i*26&&y<=112+i*26){SETSEL=i;setChange(i,i===1?(ptr.sx<W/2+60?-.1:.1):1);return}if(y>210)TP=state==='pause'?'pause':'main'}
function setKey(k){if(k==='arrowup'||k==='w'){SETSEL=(SETSEL+3)%4;return true}if(k==='arrowdown'||k==='s'){SETSEL=(SETSEL+1)%4;return true}
 if(k==='arrowleft'||k==='a'){setChange(SETSEL,SETSEL===1?-.1:-1);return true}if(k==='arrowright'||k==='d'||k==='enter'||k===' '){setChange(SETSEL,SETSEL===1?.1:1);return true}return false}
function drawSettings(){g.fillStyle='rgba(4,5,7,.92)';g.fillRect(0,0,W,H);txt('SETTINGS',W/2,30,'#ffb24a',34,'center','Teko,sans-serif');
 SETROWS().forEach(([n,v],i)=>{const y=92+i*26,on=i===SETSEL;g.fillStyle=on?'#22181a':'#14181c';g.fillRect(W/2-150,y,300,20);g.strokeStyle=on?'#ffb24a':'#2a323a';g.strokeRect(W/2-149.5,y+.5,299,19);
  txt(n,W/2-140,y+4,'#c9d2d8',12,'left');txt((i===1?'◀  ':'')+v+(i===1?'  ▶':''),W/2+140,y+4,i===3&&v==='ERASE'?'#ff6b7a':'#ffe066',12,'right')});
 txt('Gore OFF hides blood, organs and stains. Click a row or use the arrow keys.',W/2,200,'#87939d',10);txt('CLICK HERE OR ESC: BACK',W/2,224,'#87939d',11)}
function drawTitle(){g.fillStyle='rgba(4,5,7,.78)';g.fillRect(0,0,W,H);
 if(TP==='set'){drawSettings();return}
 if(TP==='how'){txt('CONTROLS',W/2,14,'#ffb24a',30,'center','Teko,sans-serif');
  const CL=[['WASD','crawl, climb walls · S over a pipe: enter it'],['HOLD MOUSE','tentacle: grab, smash, throw, tear off grates'],['SHAKE / C','rip a held person in half'],['F','possess / burst out'],['E','use your selected ability'],['HOLD Q','ability wheel (tap Q: next)'],['X','split in two / switch bodies (touch to merge)'],['M','floor map'],['TAB','on the surface: mutation grid'],['V','voices on/off'],['ESC','pause and settings'],['R','restart floor']];
  CL.forEach(([k,d],i)=>{const cy=52+i*16;txt(k,W/2-80,cy,'#ffb24a',11,'right');txt(d,W/2-70,cy,'#c9d2d8',11,'left')});txt('Release someone gently instead of throwing them and you spare them.',W/2,250,'#87939d',10);txt('CLICK OR ESC: BACK',W/2,266,'#87939d',10);return}
 if(TP==='ach'){const n=ACH.filter(a=>META.ach[a[0]]).length;txt('ACHIEVEMENTS  '+n+' / '+ACH.length,W/2,12,'#ffd24a',28,'center','Teko,sans-serif');
  ACH.forEach((a,i)=>{const x=W/2-226+(i%2)*230,y=48+(i/2|0)*24,on=!!META.ach[a[0]];g.fillStyle=on?'#2a2410':'#121418';g.fillRect(x,y,222,21);txt((on?'★ ':'☆ ')+a[1],x+5,y+2,on?'#ffd24a':'#6a737c',10,'left');txt(a[2],x+5,y+11,on?'#c9d2d8':'#4a525a',8,'left')});
  txt('CLICK OR ESC: BACK',W/2,272,'#87939d',10);return}
 if(TP==='rec'){txt('RECORDS',W/2,10,'#ffb24a',28,'center','Teko,sans-serif');txt('BEST FLOOR TIMES',W/2-110,46,'#c9d2d8',11);
  for(let i=0;i<16;i++){const b=META.best[i];txt(LV[i].name,W/2-200,62+i*12,'#87939d',9,'left');txt(b!=null?fmt(b):'--:--',W/2-20,62+i*12,b!=null?'#5cf28a':'#4a525a',9,'right')}
  txt('RACE LEADERBOARD',W/2+110,46,'#c9d2d8',11);META.race.forEach((r,i)=>txt((i+1)+'.  '+fmt(r.t)+'   '+new Date(r.d).toLocaleDateString(),W/2+110,62+i*13,i?'#c9d2d8':'#ffd24a',10));if(!META.race.length)txt('win a race to set a time',W/2+110,62,'#4a525a',10);
  txt('ENDINGS SEEN',W/2+110,140,'#c9d2d8',11);['VENGEANCE','MERCY','SWIFT','HUNGER'].forEach((e,i)=>txt(META.endings[e]?e:'? ? ?',W/2+110,156+i*13,META.endings[e]?'#ff8f9b':'#4a525a',10));
  txt('LIFETIME: '+(META.st.eaten||0)+' eaten · '+(META.st.rips||0)+' ripped · '+(META.st.grates||0)+' grates',W/2+110,222,'#87939d',9);txt('CLICK OR ESC: BACK',W/2,272,'#87939d',10);return}
 txt('SPECIMEN',W/2,16,'#d42a44',64,'center','Teko,sans-serif');txt('EAT THE STAFF · WEAR THEIR SKIN · MUTATE · BREAK OUT · INFECT THE WORLD',W/2,80,'#9aa6b0',11);
 const save=hasSave();TM.forEach((m,i)=>{const x=W/2-216+(i%3)*146,y=104+(i/3|0)*34,hv=ptr.seen&&titleBtn(ptr.sx,ptr.sy)===m[0],dim=m[0]==='cont'&&!save;g.fillStyle=hv?'#2a1418':'#14181c';g.fillRect(x,y,140,28);g.strokeStyle=dim?'#2a323a':m[3];g.lineWidth=1;g.strokeRect(x+.5,y+.5,139,27);
  txt(m[1],x+70,y+3,dim?'#4a525a':m[3],12);txt(dim?'no save yet':m[2],x+70,y+16,'#87939d',8)});
 TL.forEach((m,i)=>{const x=W/2-216+i*109,hv=ptr.seen&&titleBtn(ptr.sx,ptr.sy)===m[0];g.fillStyle=hv?'#1e2228':'#101317';g.fillRect(x,180,104,16);txt(m[1],x+52,183,'#9aa6b0',9)});
 txt('WASD crawl · mouse: tentacle · E ability · Q wheel · F possess · X split',W/2,214,'#87939d',10);
 txt(ACH.filter(a=>META.ach[a[0]]).length+' / '+ACH.length+' achievements',W/2,232,'#6a737c',9)}
// ---------- pause ----------
function pauseOpen(){if(state!=='play'||MP.mode==='hunt'&&false)return;if(P.gr)endGrab();state='pause';TP='pause'}
function pauseKey(k){if(TP==='set'){if(k==='escape'){TP='pause';return}setKey(k);return}if(k==='escape'||k==='p'){state='play';return}if(k==='o'){TP='set';return}if(k==='q'&&!MP.mode){saveRun();backToTitle();TP='main'}}
function pauseClick(){if(TP==='set'){setClick();return}const y=ptr.sy;if(y>=110&&y<=132){state='play';return}if(y>=140&&y<=162){TP='set';return}if(y>=170&&y<=192){if(MP.mode)backToTitle();else{saveRun();backToTitle()}TP='main'}}
function drawPause(){if(TP==='set'){drawSettings();return}g.fillStyle='rgba(4,5,7,.8)';g.fillRect(0,0,W,H);txt('PAUSED',W/2,50,'#ffb24a',40,'center','Teko,sans-serif');
 [['RESUME  (ESC)','#5cf28a'],['SETTINGS  (O)','#ffb24a'],[MP.mode?'LEAVE MATCH':'SAVE AND QUIT  (Q)','#ff8f9b']].forEach(([s,c],i)=>{const y=110+i*30;g.fillStyle='#14181c';g.fillRect(W/2-90,y,180,22);g.strokeStyle=c;g.strokeRect(W/2-89.5,y+.5,179,21);txt(s,W/2,y+5,c,12)});
 if(!MP.mode&&!L.city)txt('Run time '+fmt(RUN.t)+' · spared '+RUN.spared,W/2,212,'#87939d',10)}
