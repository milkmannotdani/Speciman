// ---------- settings, save game, achievements, records, title menu ----------
// Everything here is kept in the browser's localStorage (it quietly does nothing
// where storage is blocked). Settings: gore, volume, voices. One solo save slot
// (written at the start of every floor). Achievements, per-floor best times,
// a local race leaderboard and the endings you have seen.
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const META=Object.assign({gore:2,vol:.85,voices:true,ach:{},best:{},race:[],endings:{},st:{},slomo:true,ghost:true,news:true,arena:0,ngc:0,films:{},binds:{}},store.get('specimen-meta-v1')||{});
const saveMeta=()=>store.set('specimen-meta-v1',META);
const GORE=()=>[0,.45,1][META.gore];
function applySettings(){try{if(AU)AU.m.gain.value=META.vol}catch(e){}VOX.on=META.voices}
// the current solo run: time, mercy, vengeance, flashbacks seen
let RUN={t:0,spared:0,director:false,fb:{},poss:0};
function newRun(){RUN={t:0,spared:0,director:false,fb:{},poss:0}}
function saveRun(){if(MP.mode||!L||L.set||L.hunt||L.arena||L.custom||L.tut||RUN.practice)return;store.set('specimen-save-v1',{lvi,bio:P.bio,UP:{...UP},total,RUN,planet:WI.planet,dna:L.city?C.dna:0,perks:L.city?C.perks:null,at:Date.now()})}
const hasSave=()=>!!store.get('specimen-save-v1');
function continueRun(){const s=store.get('specimen-save-v1');if(!s)return false;audio();MP.mode=null;Object.assign(UP,s.UP||{});total=s.total||0;RUN=Object.assign({t:0,spared:0,director:false,fb:{},poss:0},s.RUN||{});
 load(Math.min(s.lvi,LV.length-1),Math.max(4,s.bio||4));if(L.city){WI.planet=s.planet||0;load(LV.length-1,Math.max(4,s.bio||4));if(s.perks)C.perks=s.perks;C.dna=s.dna||0}
 state='play';msg='CONTINUING · '+L.name;msgT=3;return true}
// ---------- achievements ----------
const ACH=[['first','First Blood','Eat someone'],['rip10','Pulled Apart','Rip 10 people in half'],['organ50','Offal Collector','Eat 50 organs'],['grate20','Scrap Metal','Tear off 20 grates or walls'],
 ['boss1','Giant Slayer','Defeat a boss'],['boss4','Apex','Defeat all four bosses'],['notes','Archivist','Find every lore note'],['escape','Breakout','Reach the surface'],['fast','Swift','Escape in under 25 minutes'],
 ['mercy','Mercy','Spare 10 people in one run'],['director','Vengeance','Eat the Director'],['infect','Pandemic','Infect a whole planet'],['planet3','Star Eater','Infect 3 planets'],
 ['evolve','Final Form','Reach evolution stage 5'],['split','Two Minds','Split yourself in two'],['possess20','Skinwalker','Possess 20 people'],['pop10','Overpressure','Blow up 10 people'],['coop','Together','Clear a co-op floor'],['hunt','Apex Predator','Win a Hunter match'],
 ['ambush10','From Above','Ambush 10 people silently'],['dark20','Lights Out','Smash 20 lights'],['cocoon5','Pantry','Cocoon 5 people'],['zap5','Live Wire','Electrocute 5 people'],['flood','Burst Main','Flood a room'],['boom3','Chain Reaction','Kill 3 with one explosion'],
 ['subj','Sibling Rivalry','Devour Subject 1'],['arena10','Pit Fighter','Survive 10 waves in the Pit'],['ngplus','Again','Unlock New Game+'],['architect','Architect','Clear a custom floor'],['student','Fast Learner','Finish the tutorial']];
let TOASTS=[];
function unlock(id){if(META.ach[id])return;META.ach[id]=Date.now();saveMeta();const a=ACH.find(a=>a[0]===id);if(a){TOASTS.push({s:a[1],d:a[2],t:0});if(ac)sfx.chime()}}
function stat(k,n){META.st[k]=(META.st[k]||0)+(n||1);saveMeta();const v=META.st[k];
 if(k==='eaten')unlock('first');if(k==='rips'&&v>=10)unlock('rip10');if(k==='organs'&&v>=50)unlock('organ50');if(k==='grates'&&v>=20)unlock('grate20');if(k==='poss'&&v>=20)unlock('possess20');if(k==='pops'&&v>=10)unlock('pop10');if(k==='ambush'&&v>=10)unlock('ambush10');if(k==='lights'&&v>=20)unlock('dark20');if(k==='cocoons'&&v>=5)unlock('cocoon5');if(k==='zaps'&&v>=5)unlock('zap5');if(k==='planets'){unlock('infect');if(v>=3)unlock('planet3')}return v}
function drawToasts(){for(let i=TOASTS.length-1;i>=0;i--){const q=TOASTS[i];q.t+=1/60;if(q.t>4){TOASTS.splice(i,1);continue}}
 const q=TOASTS[0];if(!q)return;const k=Math.min(1,q.t/.3,(4-q.t)/.3),y=H+4-k*76;g.fillStyle='rgba(10,8,14,.92)';g.fillRect(W/2-110,y,220,26);g.strokeStyle='#ffd24a';g.lineWidth=1;g.strokeRect(W/2-109.5,y+.5,219,25);
 txt('ACHIEVEMENT · '+q.s.toUpperCase(),W/2,y+3,'#ffd24a',11);txt(q.d,W/2,y+15,'#c9d2d8',9)}
// ---------- records ----------
function floorDone(){if(MP.mode==='coop')unlock('coop');newsSnap();if(MP.mode||L.set||L.hunt||L.custom||L.arena||L.tut)return'FLOOR CLEARED';const t=L.ft||0,b=META.best[lvi];let s='CLEARED IN '+fmt(t);
 if(b==null||t<b){META.best[lvi]=t;saveMeta();ghostSave();s+=b==null?'':' · NEW BEST!'}else s+=' · BEST '+fmt(b);return s}
function raceRecord(t){META.race.push({t,d:Date.now()});META.race.sort((a,b)=>a.t-b.t);META.race=META.race.slice(0,5);saveMeta()}
// the title menu, settings and pause screens live in menu.js
