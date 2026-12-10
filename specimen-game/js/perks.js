// ---------- the city's mutation grid ----------
// On the surface there are no syringe chambers: eating earns DNA, and TAB opens
// this grid of mutations. Each row is a category; tiles unlock left to right and
// every tile adds one level to an upgrade from js/core.js's UP table, and can be
// bought again and again for as long as you have the DNA.
const PERKS=[
 ['MOBILITY','#e8553a',[['speed',1],['reach',2],['pounce',2],['speed',2],['pounce',3]]],
 ['GRIP','#b8c0c8',[['tendon',1],['reach',2],['whip',2],['tendon',2],['whip',3]]],
 ['HUNGER','#a85ad8',[['vortex',1],['regen',2],['vortex',2],['hide',3],['vortex',3]]],
 ['TERROR','#e0a02a',[['roar',1],['roar',2],['quills',2],['roar',3],['quills',3]]],
 ['RESILIENCE','#7ab84a',[['hide',1],['armor',2],['regen',2],['armor',3],['hide',3]]],
 ['CORROSION','#3a8ad8',[['acid',1],['acid',2],['brood',2],['acid',3],['brood',4]]],
 ['STALKER','#a08ad8',[['camo',1],['harpoon',2],['frenzy',2],['harpoon',3],['frenzy',4]]],
 ['PLAGUE','#c8d86a',[['spores',1],['parasite',2],['spores',2],['parasite',3],['spores',4]]],
 ['APEX','#8a9098',[['quills',1],['pounce',2],['tendon',2],['armor',3],['brood',5]]]];
const PK={sel:[0,0],flash:null,err:'',errT:0};
const PX=36,PY=14,PW=408,PH=262,RH=23,TX=PX+150,TW=46,TG=6;
const perkCount=(r,c)=>(C.perks&&C.perks[r+','+c])||0,perkOwned=(r,c)=>perkCount(r,c)>0,perkOpen=(r,c)=>c===0||perkOwned(r,c-1),perkCost=(r,c)=>PERKS[r][2][c][1];
function dnaGain(n){if(!L.city)return;C.dna+=n;C.dnaFx=1}
function openPerks(){if(!L.city||state!=='play'||P.mode==='enter'||P.mode==='exit')return;if(P.gr)endGrab();GI.mouse=GI.key=GI.btn=GI.vtx=false;for(const k in K)K[k]=false;state='perks';sfx.chime()}
function closePerks(){if(state==='perks')state='play'}
function buyPerk(r,c){const cost=perkCost(r,c);
 if(!perkOpen(r,c)){PK.err='Mutate the tile to its left first';PK.errT=1.6;sfx.thud();return}
 if(C.dna<cost){PK.err='Not enough DNA. Eat more people.';PK.errT=1.6;sfx.thud();return}
 C.dna-=cost;C.perks[r+','+c]=perkCount(r,c)+1;const k=PERKS[r][2][c][0];UP[k]++;if(k==='hide'){P.max+=4;P.bio+=2}syncBtns();P.pulse=1;PK.flash={r,c,t:.6};sfx.inject();
 for(let i=0;i<26;i++){const a=Math.random()*6.28,s=Math.random()*110;parts.push({x:P.x,y:P.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,life:.8,c:PERKS[r][1],sz:1,st:0})}
 msg='MUTATED · '+DEF[k].n+(UP[k]>1?' LV '+UP[k]:'');msgT=2.2}
function perkAt(x,y){for(let r=0;r<PERKS.length;r++){const ry=PY+24+r*RH;if(y<ry+2||y>ry+RH-4)continue;for(let c=0;c<5;c++){const tx=TX+c*(TW+TG);if(x>=tx&&x<=tx+TW)return[r,c]}}return null}
function perkClick(){const x=ptr.sx,y=ptr.sy;if(x<PX||x>PX+PW||y<PY||y>PY+PH||(x>PX+PW-22&&y<PY+18)){closePerks();return}const a=perkAt(x,y);if(a){PK.sel=a;buyPerk(a[0],a[1])}}
function perkKey(k){const s=PK.sel;if(k==='escape'||k==='tab'||k==='u'){closePerks();return}
 if(k==='arrowup'||k==='w')s[0]=(s[0]+PERKS.length-1)%PERKS.length;else if(k==='arrowdown'||k==='s')s[0]=(s[0]+1)%PERKS.length;
 else if(k==='arrowleft'||k==='a')s[1]=(s[1]+4)%5;else if(k==='arrowright'||k==='d')s[1]=(s[1]+1)%5;else if(k==='enter'||k===' ')buyPerk(s[0],s[1])}
function perkAffordable(){for(let r=0;r<PERKS.length;r++)for(let c=0;c<5;c++)if(perkOpen(r,c)&&C.dna>=perkCost(r,c))return true;return false}
function tilePath(x,y,w,h){g.beginPath();g.moveTo(x+7,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.lineTo(x,y+7);g.closePath()}
function perkIcon(k,x,y,S,col){g.save();g.translate(x,y);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=1.6;g.lineCap='round';g.lineJoin='round';
 const P=pts=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0]*S,p[1]*S):g.moveTo(p[0]*S,p[1]*S))};
 switch(k){
  case'speed':for(const yy of[-.5,0,.5]){g.beginPath();g.moveTo(-1*S,yy*S);g.lineTo((yy?-.15:.15)*S,yy*S);g.stroke()}P([[.15,-.7],[.85,0],[.15,.7]]);g.stroke();break;
  case'reach':g.beginPath();g.moveTo(-.9*S,.75*S);g.bezierCurveTo(-.3*S,-1.1*S,.3*S,1*S,.75*S,-.55*S);g.stroke();g.beginPath();g.arc(.75*S,-.55*S,.2*S,0,7);g.fill();break;
  case'pounce':for(const o of[-.5,0,.5]){g.beginPath();g.moveTo((o-.25)*S,-.85*S);g.quadraticCurveTo((o+.4)*S,-.1*S,(o-.05)*S,.85*S);g.stroke()}break;
  case'tendon':P([[-.95,0],[-.63,-.55],[-.32,.55],[0,-.55],[.32,.55],[.63,-.55],[.95,0]]);g.stroke();break;
  case'whip':g.beginPath();g.moveTo(-.9*S,.8*S);g.bezierCurveTo(.7*S,.6*S,-.7*S,-.6*S,.9*S,-.8*S);g.stroke();P([[.55,-.75],[.9,-.8],[.75,-.45]]);g.stroke();break;
  case'vortex':g.beginPath();for(let i=0;i<44;i++){const a=i*.4,r=S*(.06+i*.02);i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke();break;
  case'regen':g.beginPath();g.arc(0,0,.85*S,0,7);g.stroke();g.fillRect(-.14*S,-.52*S,.28*S,1.04*S);g.fillRect(-.52*S,-.14*S,1.04*S,.28*S);break;
  case'hide':P([[0,-.95],[.8,-.55],[.68,.3],[0,.95],[-.68,.3],[-.8,-.55]]);g.closePath();g.stroke();g.beginPath();g.moveTo(0,-.55*S);g.lineTo(0,.55*S);g.stroke();break;
  case'armor':for(const yy of[-.5,0,.5]){g.beginPath();g.ellipse(0,(yy+.2)*S,.85*S,.38*S,0,Math.PI,0);g.stroke()}break;
  case'roar':P([[-.95,-.55],[-.25,0],[-.95,.55]]);g.stroke();for(const r of[.45,.85]){g.beginPath();g.arc(-.25*S,0,r*S,-.75,.75);g.stroke()}break;
  case'quills':for(const a of[-1,-.5,0,.5,1]){g.beginPath();g.moveTo(0,.85*S);g.lineTo(Math.sin(a)*.95*S,.85*S-Math.cos(a)*1.65*S);g.stroke()}break;
  case'acid':g.beginPath();g.moveTo(0,-.95*S);g.bezierCurveTo(.75*S,0,.65*S,.85*S,0,.85*S);g.bezierCurveTo(-.65*S,.85*S,-.75*S,0,0,-.95*S);g.fill();break;
  case'harpoon':g.beginPath();g.moveTo(-.9*S,.9*S);g.lineTo(.6*S,-.6*S);g.stroke();P([[.95,-.95],[.15,-.65],[.65,-.15]]);g.closePath();g.fill();P([[-.35,.05],[-.05,.05],[-.05,.35]]);g.stroke();break;
  case'spores':for(const[a,b,r]of[[-.45,.3,.28],[.4,.35,.22],[0,-.35,.33],[.55,-.55,.15],[-.6,-.5,.14]]){g.beginPath();g.arc(a*S,b*S,r*S,0,7);g.fill()}break;
  case'camo':g.beginPath();g.ellipse(0,0,.95*S,.55*S,0,0,7);g.stroke();g.beginPath();g.arc(0,0,.25*S,0,7);g.fill();g.beginPath();g.moveTo(-.9*S,.9*S);g.lineTo(.9*S,-.9*S);g.stroke();break;
  case'frenzy':P([[-.2,-.95],[.45,-.15],[0,-.1],[.35,.95],[-.45,.05],[0,0]]);g.closePath();g.fill();break;
  case'parasite':g.beginPath();g.moveTo(-.85*S,.6*S);g.bezierCurveTo(-.3*S,-.2*S,.1*S,.9*S,.55*S,-.25*S);g.lineWidth=2.2;g.stroke();g.beginPath();g.arc(.6*S,-.4*S,.3*S,0,7);g.fill();g.lineWidth=1.2;for(const t of[-.6,-.2,.2]){g.beginPath();g.moveTo(t*S,.3*S);g.lineTo(t*S-.2*S,.75*S);g.stroke()}break;
  case'brood':for(const[a,b]of[[-.42,.35],[.42,.35],[0,-.38]]){g.beginPath();g.ellipse(a*S,b*S,.34*S,.44*S,0,0,7);g.stroke()}break;
  default:g.beginPath();g.arc(0,0,.7*S,0,7);g.stroke()}
 g.restore()}
function drawPerks(){if(PK.flash){PK.flash.t-=1/60;if(PK.flash.t<=0)PK.flash=null}PK.errT-=1/60;
 g.fillStyle='rgba(0,0,0,.64)';g.fillRect(0,0,W,H);
 g.fillStyle='#14171b';g.fillRect(PX,PY,PW,PH);g.strokeStyle='#2c333a';g.lineWidth=1;g.strokeRect(PX+.5,PY+.5,PW-1,PH-1);
 g.fillStyle='#0b0d10';g.fillRect(PX,PY,PW,18);g.fillStyle='#e9eef2';g.fillRect(PX,PY,3,18);
 txt('MUTATIONS',PX+12,PY+3,'#e9eef2',12,'left');txt('DNA '+C.dna,PX+PW-30,PY+3,'#c08bff',12,'right');txt('X',PX+PW-11,PY+3,'#87939d',11);
 for(let r=0;r<PERKS.length;r++){const ry=PY+24+r*RH,[name,col,tiles]=PERKS[r];
  g.fillStyle=r%2?'#181c20':'#1c2125';g.fillRect(PX+4,ry,PW-8,RH-2);
  g.fillStyle=col;g.beginPath();g.moveTo(PX+4,ry);g.lineTo(PX+13,ry);g.lineTo(PX+4,ry+9);g.closePath();g.fill();
  txt(name,PX+24,ry+6,'#b8c0c8',10,'left');
  for(let c=0;c<5;c++){const tx=TX+c*(TW+TG),ty=ry+2,h=RH-6,k=tiles[c][0],cost=tiles[c][1],own=perkOwned(r,c),open=perkOpen(r,c),aff=C.dna>=cost,sel=PK.sel[0]===r&&PK.sel[1]===c;
   tilePath(tx,ty,TW,h);g.fillStyle=own?'#d3d8dc':open?'#2b3239':'#1d2227';g.fill();
   if(sel){g.strokeStyle=col;g.lineWidth=1.6}else{g.strokeStyle=own?'#f2f5f7':open&&aff?'#4a545e':'#30373e';g.lineWidth=1}g.stroke();
   perkIcon(k,tx+TW/2+3,ty+h/2,6.5,own?'#14171a':open?'#eef2f4':'#5a626b');
   txt(String(cost),tx+3,ty+h-10,own?(aff?'#4a525a':'#c0303e'):open?(aff?'#c9d2d8':'#ff6b7a'):'#59616a',9,'left');
   if(own){const n=perkCount(r,c);g.fillStyle=col;g.fillRect(tx+TW-15,ty+1,14,9);txt('x'+n,tx+TW-8,ty+1,'#0b0d10',8)}
   if(PK.flash&&PK.flash.r===r&&PK.flash.c===c){g.globalAlpha=PK.flash.t/.6;tilePath(tx-2,ty-2,TW+4,h+4);g.fillStyle=col;g.fill();g.globalAlpha=1}}}
 const[sr,sc]=PK.sel,k=PERKS[sr][2][sc][0],D=DEF[k],own=perkOwned(sr,sc),cost=perkCost(sr,sc),by=PY+PH-30;
 g.fillStyle='#0b0d10';g.fillRect(PX+4,by,PW-8,27);g.fillStyle=PERKS[sr][1];g.fillRect(PX+4,by,3,27);
 txt(D.n+(UP[k]?'   LV '+UP[k]+' > '+(UP[k]+1):''),PX+12,by+4,PERKS[sr][1],11,'left');{g.font='9px "Share Tech Mono",monospace';let d=D.d;while(d.length>8&&g.measureText(d).width>PW-24)d=d.slice(0,-2);if(d!==D.d)d=d.replace(/[ ,.]*$/,'')+'…';txt(d,PX+12,by+15,'#9aa6b0',9,'left')}
 const n=perkCount(sr,sc),st=!perkOpen(sr,sc)?['LOCKED','#87939d']:C.dna>=cost?[(n?'BOUGHT x'+n+' · AGAIN: ':'CLICK / ENTER · ')+cost+' DNA','#e9eef2']:[(n?'BOUGHT x'+n+' · ':'')+'NEED '+cost+' DNA','#ff6b7a'];txt(st[0],PX+PW-10,by+4,st[1],10,'right');
 if(PK.errT>0)txt(PK.err,W/2,by-11,'#ff8f9b',10);
 txt('Buy tiles again and again · TAB/ESC: back · DNA: person 1, soldier 2, heli 3',W/2-24,PY+PH+1,'#87939d',8)}
