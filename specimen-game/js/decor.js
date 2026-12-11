// ---------- level detail: themed back walls, props and small animations ----------
// Everything static is painted once into the floor's background canvas;
// blinking LEDs, bubbles, flicker and beacons go in DECO and are drawn each frame.
const TH={
 lab:{wall:['#26303a','#171d23'],pat:'panel',props:['desk','cabinet','tank','chair','console','plant','desk']},
 tanks:{wall:['#1d3134','#10191b'],pat:'panel',props:['tank','bigtank','tank','console','pipe','bigtank']},
 cryo:{wall:['#24324a','#121a28'],pat:'panel',props:['cryopod','cryopod','console','cabinet','cryopod']},
 morgue:{wall:['#2c3833','#171f1c'],pat:'tile',props:['gurney','drawers','cabinet','gurney','drawers']},
 sewer:{wall:['#2a2b22','#14150e'],pat:'brick',props:['barrel','pipe','drain','barrel','drain']},
 waste:{wall:['#2e2c25','#171611'],pat:'panel',props:['barrel','barrel','crate','pipe','drain']},
 bio:{wall:['#22322a','#111914'],pat:'panel',props:['vat','tank','console','barrel','vat']},
 ward:{wall:['#37383a','#1c1d1f'],pat:'tile',props:['bed','iv','curtain','cabinet','bed','iv']},
 hydro:{wall:['#2a2538','#15121d'],pat:'panel',props:['planter','planter','planter','console','pipe']},
 furnace:{wall:['#3a271e','#1b110c'],pat:'brick',props:['furnace','barrel','crate','pipe','furnace']},
 reactor:{wall:['#1b2b33','#0d151a'],pat:'panel',props:['core','console','barrel','pipe','core']},
 armory:{wall:['#2c2e25','#161711'],pat:'panel',props:['gunrack','crate','locker','crate','gunrack']},
 servers:{wall:['#1b2130','#0d1017'],pat:'panel',props:['rack','rack','rack','console','rack']},
 deck:{wall:['#1d2335','#0d1019'],pat:'panel',props:['chair','console','plant','desk'],windows:1},
 security:{wall:['#302729','#171213'],pat:'panel',props:['monitors','desk','locker','cabinet','monitors']}};
// props: width in tiles, height in tiles of clear air needed above the floor
const DPW={desk:2,cabinet:1,tank:1,chair:1,console:1,plant:1,bigtank:2,pipe:1,cryopod:1,gurney:2,drawers:2,barrel:1,drain:1,vat:2,bed:2,iv:1,curtain:1,planter:2,furnace:2,core:1,gunrack:2,locker:1,crate:1,rack:1,monitors:2};
const DPH={desk:2,cabinet:2,tank:2,chair:1,console:2,plant:1,bigtank:3,pipe:3,cryopod:2,gurney:1,drawers:2,barrel:1,drain:1,vat:2,bed:1,iv:2,curtain:2,planter:2,furnace:2,core:3,gunrack:2,locker:2,crate:1,rack:2,monitors:2};
let DECO=[];
function labBg(b){const th=TH[L.theme]||TH.lab;DECO=[];
 const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,th.wall[0]);gr.addColorStop(1,th.wall[1]);b.fillStyle=gr;b.fillRect(0,0,WW,H);
 if(th.pat==='tile'){for(let y=0;y<H;y+=6)for(let x=0;x<WW;x+=6){b.fillStyle='rgba(255,255,255,'+(.02+hash(x,y)*.03)+')';b.fillRect(x+1,y+1,5,5);b.fillStyle='rgba(0,0,0,.3)';b.fillRect(x,y,6,1);b.fillRect(x,y,1,6)}}
 else if(th.pat==='brick'){for(let y=0;y<H;y+=6){const o=(y/6%2)*6;for(let x=-o;x<WW;x+=12){b.fillStyle='rgba(255,220,180,'+(.015+hash(x,y)*.035)+')';b.fillRect(x+1,y+1,11,5)}b.fillStyle='rgba(0,0,0,.35)';b.fillRect(0,y,WW,1);for(let x=-o;x<WW;x+=12)b.fillRect(x,y,1,6)}}
 else for(let y=0;y<H;y+=24){b.fillStyle='rgba(0,0,0,.45)';b.fillRect(0,y,WW,1);b.fillStyle='rgba(255,255,255,.05)';b.fillRect(0,y+1,WW,1);
  for(let x=(y/24%2)*18;x<WW;x+=36){b.fillStyle='rgba(0,0,0,.35)';b.fillRect(x,y+1,1,23);b.fillStyle='rgba(255,255,255,.04)';b.fillRect(x+1,y+1,1,23);b.fillStyle='rgba(200,210,220,.12)';b.fillRect(x+3,y+3,1,1);b.fillRect(x+3,y+21,1,1);b.fillRect(x+33,y+3,1,1)}}
 for(let i=0;i<WW*3;i++){b.fillStyle=hash(i,3)<.6?'rgba(0,0,0,.25)':'rgba(255,255,255,.03)';b.fillRect(hash(i,1)*WW|0,hash(i,2)*H|0,1+(hash(i,4)*4|0),1)}
 // water stains and grime running down from ceilings
 for(let tx=1;tx<COLS-1;tx++)for(let ty=1;ty<ROWS-1;ty++){if(map[ty][tx]==='#'||map[ty-1][tx]!=='#'||hash(tx*3,ty+lvi)>.12)continue;const x=tx*T+hash(tx,ty)*10,l=12+hash(ty,tx)*30,q=b.createLinearGradient(0,ty*T,0,ty*T+l);q.addColorStop(0,'rgba(0,0,0,.35)');q.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=q;b.fillRect(x,ty*T,2+hash(tx,1)*3,l)}
 if(th.windows)deckWindows(b);
 ceilingStuff(b,th);wallStuff(b,th);floorProps(b,th)}
const air=(tx,ty)=>tx>=0&&ty>=0&&tx<COLS&&ty<ROWS&&map[ty][tx]!=='#'&&map[ty][tx]!=='G'&&map[ty][tx]!=='A';
function deckWindows(b){const used=new Set();for(let ty=1;ty<ROWS-3;ty++)for(let tx=1;tx<COLS-3;tx++){if(hash(tx,ty*5)>.5)continue;let ok=true;for(let y=ty-1;y<ty+3&&ok;y++)for(let x=tx-1;x<tx+4;x++)if(!air(x,y)&&x>=tx&&x<tx+3||used.has(x+','+y))ok=false;
  if(!ok||!air(tx,ty+3)&&!air(tx+1,ty+3))continue;const x=tx*T+2,y=ty*T+2,w=3*T-4,h=2*T-2;
  const q=b.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#05070d');q.addColorStop(1,'#0c1830');b.fillStyle=q;b.fillRect(x,y,w,h);
  for(let i=0;i<6;i++){b.fillStyle='rgba(120,180,255,'+(.2+hash(i,tx)*.5)+')';b.fillRect(x+hash(tx,i)*w,y+h*.4+hash(i,ty)*h*.6,1,1)}
  if(hash(tx,ty)<.3){b.fillStyle='rgba(20,30,45,.9)';b.beginPath();b.ellipse(x+w*.6,y+h*.7,9,3,-.2,0,7);b.fill();b.fillRect(x+w*.6-14,y+h*.7-1,6,2)}
  b.fillStyle='#4a5466';b.fillRect(x-1,y-1,w+2,2);b.fillRect(x-1,y+h-1,w+2,2);b.fillRect(x-1,y,2,h);b.fillRect(x+w-1,y,2,h);b.fillRect(x+w/2-1,y,2,h);b.fillStyle='rgba(200,220,255,.12)';b.fillRect(x+3,y+2,1,h-5);b.fillRect(x+5,y+2,1,4);
  GL.push([x+w/2,y+h/2,16,'rgba(80,130,255,.22)']);for(let y=ty-1;y<ty+3;y++)for(let x2=tx-1;x2<tx+4;x2++)used.add(x2+','+y);tx+=4}}
function ceilingStuff(b,th){
 for(let ty=1;ty<ROWS-1;ty++){let run=0;for(let tx=0;tx<COLS;tx++){const c=air(tx,ty)&&!air(tx,ty-1);if(c)run++;if((!c||tx===COLS-1)&&run>=4){const x0=(tx-run)*T,x1=tx*T,y=ty*T;
   if(hash(x0,ty+lvi)<.55){b.fillStyle='#3a434c';b.fillRect(x0,y+1,x1-x0,2);b.fillStyle='#5a6570';b.fillRect(x0,y+1,x1-x0,1);b.fillStyle='#2a3036';b.fillRect(x0,y+4,x1-x0,1);
    for(let x=x0+6;x<x1;x+=20){b.fillStyle='#1c2024';b.fillRect(x,y,2,6)}if(hash(x0,ty)<.4){const vx=x0+((x1-x0)*hash(ty,x0)|0);b.fillStyle='#b23a2a';b.fillRect(vx-2,y+5,5,1);b.fillRect(vx,y+3,1,3)}}
   for(let k=0;k<(x1-x0)/40;k++){if(hash(k+x0,ty)>.35)continue;const cx=x0+hash(ty,k+x0)*(x1-x0),sag=8+hash(k,ty)*18,w2=10+hash(k,x0)*20;b.strokeStyle='#0c0e10';b.lineWidth=1;b.beginPath();b.moveTo(cx,y+1);b.quadraticCurveTo(cx+w2/2,y+sag,cx+w2,y+1);b.stroke()}
   if(hash(x0+5,ty*3+lvi)<.18){const cx=x0+12,on=1;b.fillStyle='#2b2f33';b.fillRect(cx-2,y,5,3);b.fillStyle='#5a1010';b.fillRect(cx-1,y+3,3,2);DECO.push({k:'beacon',x:cx+.5,y:y+4})}
   if(hash(x1,ty*7+lvi)<.2){const cx=x1-6;b.fillStyle='#1d2126';b.fillRect(cx-1,y,2,3);b.fillStyle='#3a4048';b.fillRect(cx-5,y+3,7,4);b.fillStyle='#101214';b.fillRect(cx-6,y+4,2,2);DECO.push({k:'cam',x:cx-1,y:y+4})}}
  if(!c)run=0}}}
function wallStuff(b,th){const deep=.25+.5*lvi/(LV.length-1);
 for(let ty=2;ty<ROWS-2;ty++)for(let tx=1;tx<COLS-1;tx++){if(!air(tx,ty)||!air(tx,ty-1)||!air(tx,ty+1))continue;const h=hash(tx*7+lvi*3,ty*13),x=tx*T,y=ty*T;
  if(h<.004){b.fillStyle='#d9b52c';b.beginPath();b.moveTo(x+6,y+1);b.lineTo(x+11,y+10);b.lineTo(x+1,y+10);b.fill();b.fillStyle='#16181a';b.fillRect(x+5,y+4,2,4);b.fillRect(x+5,y+8,2,1)}
  else if(h<.009){b.fillStyle='#c9c2b0';b.fillRect(x+1,y+1,10,9);b.fillStyle='#7a7466';for(let i=0;i<4;i++)b.fillRect(x+2,y+3+i*2,4+hash(tx,i)*4|0,1);b.fillStyle='#a3282c';b.fillRect(x+1,y+1,10,1)}
  else if(h<.014){b.fillStyle='#1a1e22';b.fillRect(x+1,y+3,10,6);b.fillStyle='#3a434c';for(let i=0;i<3;i++)b.fillRect(x+2,y+4+i*2,8,1)}
  else if(h<.014+.012*deep){b.fillStyle='rgba(110,8,22,.55)';for(let i=0;i<5;i++){b.fillRect(x+2+i*1.6,y+3+hash(i,tx)*3,1,3+hash(tx,i)*6)}b.fillRect(x+1,y+3,9,2)}
  else if(h<.016+.02*deep){b.fillStyle='rgba(110,8,22,.5)';b.beginPath();b.arc(x+6,y+6,2,0,7);b.fill();for(let i=0;i<4;i++)b.fillRect(x+4+i*1.3,y+1+hash(i,ty)*2,1,4)}}
 // floor code stencil in each big room
 const tag=L.name.split(' ')[0];b.font='bold 22px "Share Tech Mono",monospace';b.textAlign='center';b.textBaseline='middle';
 for(let ty=2;ty<ROWS-3;ty+=8)for(let tx=4;tx<COLS-4;tx+=22){let ok=true;for(let y=ty;y<ty+2&&ok;y++)for(let x=tx-2;x<tx+3;x++)if(!air(x,y))ok=false;if(!ok||hash(tx,ty+lvi)<.4)continue;b.fillStyle='rgba(220,225,230,.07)';b.fillText(tag,tx*T,(ty+1)*T)}
 if(exit){b.fillStyle='#0c2a14';b.fillRect(exit.x-9,exit.y-26,18,7);b.fillStyle='#5cf28a';b.font='6px "Share Tech Mono",monospace';b.fillText('EXIT',exit.x,exit.y-22.5);GL.push([exit.x,exit.y-23,10,'rgba(90,255,140,.35)'])}}
function floorProps(b,th){const taken=new Set();const mark=(tx,ty)=>taken.add(tx+','+ty);
 if(exit)mark(Math.floor(exit.x/T),Math.floor(exit.y/T));if(chamber){mark(chamber.tx,chamber.ty);mark(chamber.tx-1,chamber.ty);mark(chamber.tx+1,chamber.ty)}for(const v of vents){mark(Math.floor(v.x/T),Math.floor(v.y/T)-1)}
 for(let ty=1;ty<ROWS-1;ty++)for(let tx=1;tx<COLS-2;tx++){if(!air(tx,ty)||!wall(tx,ty+1)||map[ty+1][tx]==='G')continue;const h=hash(tx*3+lvi*17,ty*7);if(h>.24)continue;
  const k=th.props[hash(tx,ty+lvi)*th.props.length|0],w=DPW[k],hh=DPH[k];let ok=true;
  for(let x=tx;x<tx+w&&ok;x++){if(!wall(x,ty+1)||map[ty+1][x]==='G'||taken.has(x+','+ty))ok=false;for(let y=ty;y>ty-hh&&ok;y--)if(!air(x,y)||map[y][x]==='D')ok=false}
  if(!ok)continue;for(let x=tx;x<tx+w;x++)mark(x,ty);PROP[k](b,tx*T,(ty+1)*T,hash(tx,ty));tx+=w}}
const PROP={
 desk(b,x,y,r){b.fillStyle='#3a3026';b.fillRect(x+1,y-9,22,2);b.fillStyle='#2a221b';b.fillRect(x+2,y-7,2,7);b.fillRect(x+20,y-7,2,7);b.fillRect(x+13,y-7,7,6);b.fillStyle='#4a3f33';b.fillRect(x+14,y-6,5,1);b.fillRect(x+14,y-4,5,1);
  b.fillStyle='#14181c';b.fillRect(x+4,y-18,10,8);b.fillStyle='#0b3a3a';b.fillRect(x+5,y-17,8,6);b.fillStyle='#202428';b.fillRect(x+8,y-10,2,1);b.fillStyle='#8a929a';b.fillRect(x+4,y-10,9,1);
  b.fillStyle='#e8e8e0';b.fillRect(x+16,y-11,5,2);b.fillStyle='#d8d4c8';b.fillRect(x+17,y-12,4,1);b.fillStyle='#7a3a2a';b.fillRect(x+21,y-12,2,3);DECO.push({k:'screen',x:x+5,y:y-17,w:8,h:6,c:r<.5?'#43e3cb':'#7ab8ff'});GL.push([x+9,y-14,10,'rgba(70,230,210,.3)'])},
 chair(b,x,y){b.fillStyle='#1c1f24';b.fillRect(x+3,y-10,2,6);b.fillRect(x+3,y-5,6,2);b.fillRect(x+5,y-3,1,2);b.fillRect(x+3,y-1,5,1);b.fillStyle='#2e333a';b.fillRect(x+3,y-10,1,5)},
 cabinet(b,x,y){b.fillStyle='#4a525a';b.fillRect(x+2,y-20,9,20);b.fillStyle='#5c656e';b.fillRect(x+2,y-20,9,1);b.fillStyle='#2a3036';for(let i=0;i<4;i++){b.fillRect(x+2,y-15+i*5,9,1);b.fillStyle='#9aa3ab';b.fillRect(x+5,y-18+i*5,3,1);b.fillStyle='#2a3036'}},
 tank(b,x,y,r){const x0=x+1,y0=y-23;b.fillStyle='#39424b';b.fillRect(x0,y0,10,2);b.fillRect(x0,y-2,10,2);
  const tg=b.createLinearGradient(x0,0,x0+10,0);tg.addColorStop(0,'rgba(40,140,90,.55)');tg.addColorStop(.5,'rgba(90,230,150,.6)');tg.addColorStop(1,'rgba(30,110,70,.55)');b.fillStyle=tg;b.fillRect(x0+1,y0+2,8,19);
  b.fillStyle='rgba(10,30,20,.8)';if(r<.5){b.beginPath();b.ellipse(x0+5,y0+12,2.5,5,0,0,7);b.fill();b.fillRect(x0+3,y0+16,1,4);b.fillRect(x0+6,y0+16,1,4)}else{b.beginPath();b.arc(x0+5,y0+8,2,0,7);b.fill();b.fillRect(x0+4,y0+10,3,6);b.fillRect(x0+3,y0+16,1,4);b.fillRect(x0+6,y0+16,1,4);b.fillRect(x0+2,y0+11,1,4);b.fillRect(x0+7,y0+11,1,4)}
  b.fillStyle='rgba(220,255,230,.55)';b.fillRect(x0+2,y0+3,1,16);b.fillStyle='#22282e';b.fillRect(x0+3,y0-3,1,3);b.fillRect(x0+6,y0-5,1,5);GL.push([x0+5,y0+11,16,'rgba(80,240,150,.3)']);DECO.push({k:'bub',x:x0+2,y:y0+3,w:6,h:17,c:'rgba(210,255,225,.7)'})},
 bigtank(b,x,y,r){const x0=x+2,y0=y-34,w=20;b.fillStyle='#2e353c';b.fillRect(x0-1,y0,w+2,3);b.fillRect(x0-1,y-3,w+2,3);b.fillStyle='#4a545e';b.fillRect(x0-1,y0,w+2,1);
  const tg=b.createLinearGradient(x0,0,x0+w,0);tg.addColorStop(0,'rgba(30,120,110,.6)');tg.addColorStop(.5,'rgba(100,230,200,.62)');tg.addColorStop(1,'rgba(30,100,95,.6)');b.fillStyle=tg;b.fillRect(x0,y0+3,w,28);
  b.fillStyle='rgba(8,26,24,.85)';const cx=x0+w/2;b.beginPath();b.arc(cx,y0+9,2.6,0,7);b.fill();b.fillRect(cx-2,y0+11,4,9);b.fillRect(cx-4,y0+12,2,7);b.fillRect(cx+2,y0+12,2,7);b.fillRect(cx-2,y0+20,1.6,8);b.fillRect(cx+.4,y0+20,1.6,8);
  b.strokeStyle='rgba(8,26,24,.7)';b.lineWidth=.6;b.beginPath();b.moveTo(cx,y0+7);b.lineTo(cx-3,y0+3);b.moveTo(cx+1,y0+12);b.lineTo(cx+6,y0+3);b.stroke();
  b.fillStyle='rgba(220,255,240,.45)';b.fillRect(x0+2,y0+4,1,25);b.fillRect(x0+4,y0+4,1,6);b.fillStyle='#14181c';b.fillRect(x0+w-6,y-10,5,5);b.fillStyle='#5cf28a';b.fillRect(x0+w-5,y-9,1,1);
  GL.push([cx,y0+17,22,'rgba(90,240,200,.3)']);DECO.push({k:'bub',x:x0+2,y:y0+4,w:w-4,h:26,c:'rgba(210,255,240,.7)'});DECO.push({k:'led',x:x0+w-3,y:y-9,c:'#ffb24a',ph:r*9})},
 console(b,x,y,r){b.fillStyle='#14191e';b.fillRect(x+1,y-15,10,15);b.fillStyle='#303943';b.fillRect(x+1,y-15,10,1);b.fillStyle='#0b3533';b.fillRect(x+2,y-13,8,5);
  b.fillStyle='#43e3cb';for(let i=0;i<3;i++)b.fillRect(x+3,y-12+i,(2+hash(x,i)*5)|0,1);b.fillStyle='#22282e';b.fillRect(x+2,y-6,8,4);for(let i=0;i<4;i++)DECO.push({k:'led',x:x+3+i*2,y:y-5,c:['#ff3b4e','#5cf28a','#ffb24a','#7ab8ff'][i],ph:hash(x,i)*9});GL.push([x+6,y-10,10,'rgba(70,230,210,.35)'])},
 plant(b,x,y){b.fillStyle='#5a3e2a';b.fillRect(x+3,y-5,6,5);b.fillStyle='#6e4c34';b.fillRect(x+3,y-5,6,1);b.fillStyle='#2f6a3c';for(let i=0;i<5;i++){b.beginPath();b.ellipse(x+6+(i-2)*1.6,y-8-hash(x,i)*3,1.4,3,(i-2)*.4,0,7);b.fill()}b.fillStyle='#3f8a4c';b.fillRect(x+5,y-11,1,4)},
 pipe(b,x,y){const top=y-34;b.fillStyle='#3a434c';b.fillRect(x+4,top,4,34);b.fillStyle='#56626e';b.fillRect(x+4,top,1,34);b.fillStyle='#1c2024';for(let yy=top+4;yy<y;yy+=10)b.fillRect(x+3,yy,6,2);
  b.strokeStyle='#b23a2a';b.lineWidth=1.2;b.beginPath();b.arc(x+6,y-16,3.5,0,7);b.stroke();b.fillStyle='#b23a2a';b.fillRect(x+5,y-17,2,2);b.fillStyle='#d9d6cc';b.beginPath();b.arc(x+6,y-26,2.4,0,7);b.fill();b.fillStyle='#c42a2a';b.fillRect(x+6,y-27,1,2)},
 cryopod(b,x,y,r){const x0=x+1,y0=y-23;b.fillStyle='#2a3440';b.fillRect(x0,y0,10,23);b.fillStyle='#45566a';b.fillRect(x0,y0,10,1);
  const q=b.createLinearGradient(0,y0+2,0,y-3);q.addColorStop(0,'rgba(170,215,255,.75)');q.addColorStop(1,'rgba(90,140,200,.7)');b.fillStyle=q;b.fillRect(x0+2,y0+2,6,17);
  b.fillStyle='rgba(40,60,90,.75)';b.beginPath();b.arc(x0+5,y0+6,1.8,0,7);b.fill();b.fillRect(x0+4,y0+8,2,10);b.fillStyle='rgba(240,250,255,.6)';for(let i=0;i<6;i++)b.fillRect(x0+2+hash(i,x)*6,y0+2+hash(x,i)*17,1,1);
  b.fillStyle='#6fb3d9';b.fillRect(x0+3,y-3,4,1);GL.push([x0+5,y0+10,14,'rgba(140,200,255,.35)']);b.fillStyle='rgba(220,240,255,.35)';b.fillRect(x-2,y-1,16,1);DECO.push({k:'led',x:x0+8,y:y-3,c:'#7ab8ff',ph:r*9})},
 gurney(b,x,y,r){b.fillStyle='#8a929a';b.fillRect(x+1,y-8,22,1);b.fillStyle='#4a525a';b.fillRect(x+3,y-7,1,5);b.fillRect(x+20,y-7,1,5);b.fillStyle='#14181c';b.beginPath();b.arc(x+3.5,y-1.5,1.5,0,7);b.arc(x+20.5,y-1.5,1.5,0,7);b.fill();
  b.fillStyle='#dcdcd4';b.beginPath();b.moveTo(x+2,y-8);b.quadraticCurveTo(x+5,y-13,x+8,y-11);b.quadraticCurveTo(x+14,y-12,x+18,y-10);b.quadraticCurveTo(x+21,y-11,x+22,y-8);b.fill();b.fillStyle='#b8b8b0';b.fillRect(x+2,y-9,20,1);
  if(r<.5){b.fillStyle='rgba(130,10,25,.7)';b.fillRect(x+10,y-11,3,2);b.fillRect(x+11,y-9,1,4)}b.fillStyle='#c9a227';b.fillRect(x+22,y-10,2,2)},
 drawers(b,x,y,r){b.fillStyle='#5a6470';b.fillRect(x,y-24,24,24);b.fillStyle='#3a434c';for(let i=0;i<2;i++)for(let j=0;j<3;j++){b.fillRect(x+1+i*12,y-23+j*8,11,7)}b.fillStyle='#8a96a3';for(let i=0;i<2;i++)for(let j=0;j<3;j++){b.fillRect(x+5+i*12,y-20+j*8,3,1);b.fillStyle='#d8d4c8';b.fillRect(x+2+i*12,y-22+j*8,2,1);b.fillStyle='#8a96a3'}
  if(r<.5){b.fillStyle='#2a3036';b.fillRect(x+12,y-15,11,6);b.fillStyle='#d8d8d0';b.fillRect(x+13,y-14,9,3);b.fillStyle='#c9a080';b.fillRect(x+20,y-15,2,2)}},
 barrel(b,x,y,r){const c=r<.5?['#b89a1a','#7a6610']:['#3a7a3a','#22502a'];b.fillStyle=c[0];b.fillRect(x+2,y-12,8,12);b.fillStyle=c[1];b.fillRect(x+2,y-12,2,12);b.fillRect(x+2,y-9,8,1);b.fillRect(x+2,y-4,8,1);
  b.fillStyle='#16181a';b.beginPath();b.moveTo(x+6,y-8);b.lineTo(x+8,y-5);b.lineTo(x+4,y-5);b.fill();if(r<.3){b.fillStyle='rgba(140,255,80,.55)';b.fillRect(x,y-1,12,1);b.fillRect(x+9,y-6,1,5);GL.push([x+6,y,8,'rgba(140,255,80,.25)'])}},
 drain(b,x,y){b.fillStyle='#14181c';b.fillRect(x+2,y-2,8,2);b.fillStyle='#3a434c';for(let i=0;i<4;i++)b.fillRect(x+3+i*2,y-2,1,2);b.fillStyle='rgba(90,110,40,.45)';b.fillRect(x,y-1,12,1);b.fillRect(x+4,y-4,1,2)},
 vat(b,x,y,r){const cx=x+12,cy=y-12;b.fillStyle='#2e353c';b.beginPath();b.arc(cx,cy,11,0,7);b.fill();b.fillStyle='#4a545e';b.beginPath();b.arc(cx,cy,11,Math.PI,Math.PI*1.5);b.lineTo(cx,cy);b.fill();
  const q=b.createRadialGradient(cx-2,cy-2,1,cx,cy,8);q.addColorStop(0,'#b8ff6a');q.addColorStop(1,'#1f6b1a');b.fillStyle=q;b.beginPath();b.arc(cx,cy,7.5,0,7);b.fill();b.strokeStyle='#8a96a3';b.lineWidth=1;b.beginPath();b.arc(cx,cy,8,0,7);b.stroke();
  b.fillStyle='#1c2024';b.fillRect(x+2,y-2,4,2);b.fillRect(x+18,y-2,4,2);b.fillStyle='rgba(255,255,255,.4)';b.fillRect(cx-4,cy-5,2,2);GL.push([cx,cy,16,'rgba(140,255,80,.35)']);DECO.push({k:'bub',x:cx-5,y:cy-5,w:10,h:11,c:'rgba(220,255,180,.8)'})},
 bed(b,x,y,r){b.fillStyle='#8a929a';b.fillRect(x+1,y-7,22,1);b.fillRect(x+1,y-12,1,12);b.fillRect(x+22,y-10,1,10);b.fillStyle='#e6e6de';b.fillRect(x+2,y-9,20,2);b.fillStyle='#f4f4ee';b.fillRect(x+3,y-11,5,2);
  if(r<.6){b.fillStyle='#c9d6c4';b.fillRect(x+7,y-11,14,3);b.fillStyle=r<.3?'rgba(130,10,25,.75)':'#d9a07a';b.beginPath();b.arc(x+6,y-11,1.8,0,7);b.fill();if(r<.3){b.fillRect(x+10,y-9,6,2);b.fillRect(x+12,y-7,1,4)}}},
 iv(b,x,y){b.fillStyle='#8a929a';b.fillRect(x+6,y-22,1,22);b.fillRect(x+3,y-1,7,1);b.fillRect(x+4,y-22,5,1);b.fillStyle='rgba(220,235,255,.7)';b.fillRect(x+4,y-21,3,5);b.fillStyle='rgba(200,30,40,.7)';b.fillRect(x+4,y-18,3,2);b.strokeStyle='rgba(200,210,220,.5)';b.lineWidth=.5;b.beginPath();b.moveTo(x+5,y-16);b.quadraticCurveTo(x+2,y-8,x+8,y-6);b.stroke()},
 curtain(b,x,y){b.fillStyle='#8a929a';b.fillRect(x,y-24,12,1);b.fillStyle='#9ab8a8';for(let i=0;i<6;i++){b.fillStyle=i%2?'#8aa898':'#a8c6b6';b.fillRect(x+i*2,y-23,2,20)}b.fillStyle='rgba(120,10,24,.5)';b.fillRect(x+3,y-10,2,4)},
 planter(b,x,y,r){b.fillStyle='#3a2a1e';b.fillRect(x+1,y-6,22,6);b.fillStyle='#4a3626';b.fillRect(x+1,y-6,22,1);b.fillStyle='#2a1e14';b.fillRect(x+2,y-5,20,1);
  for(let i=0;i<6;i++){const px=x+3+i*3.6;b.fillStyle='#2f7a3c';b.beginPath();b.ellipse(px,y-9,1.6,3.6,(hash(i,x)-.5),0,7);b.fill();b.fillStyle='#4aa04a';b.fillRect(px,y-12,1,4)}
  b.fillStyle='#22282e';b.fillRect(x+2,y-23,20,2);b.fillStyle='#e08aff';b.fillRect(x+3,y-21,18,1);GL.push([x+12,y-18,18,'rgba(210,120,255,.4)'])},
 furnace(b,x,y,r){b.fillStyle='#3a2a22';b.fillRect(x,y-24,24,24);for(let yy=y-24;yy<y;yy+=4){b.fillStyle='rgba(0,0,0,.3)';b.fillRect(x,yy,24,1)}b.fillStyle='#1a1210';b.fillRect(x+5,y-16,14,12);
  const q=b.createLinearGradient(0,y-16,0,y-4);q.addColorStop(0,'#ff9a3c');q.addColorStop(1,'#a3280a');b.fillStyle=q;b.fillRect(x+6,y-15,12,10);b.fillStyle='#1a1210';for(let i=0;i<5;i++)b.fillRect(x+7+i*2.4,y-15,1,10);
  b.fillStyle='#5a463a';b.fillRect(x+3,y-26,18,2);GL.push([x+12,y-9,24,'rgba(255,140,50,.45)']);DECO.push({k:'fire',x:x+12,y:y-9})},
 core(b,x,y,r){const top=y-34;b.fillStyle='#22303a';b.fillRect(x+2,top,8,34);const q=b.createLinearGradient(x+3,0,x+9,0);q.addColorStop(0,'#1a8a8a');q.addColorStop(.5,'#9affff');q.addColorStop(1,'#1a8a8a');b.fillStyle=q;b.fillRect(x+4,top+3,4,28);
  b.fillStyle='#3a4a56';for(let yy=top+2;yy<y;yy+=6)b.fillRect(x+1,yy,10,2);b.fillStyle='#d9b52c';b.fillRect(x+1,y-3,10,2);b.fillStyle='#16181a';for(let i=0;i<10;i+=3)b.fillRect(x+1+i,y-3,1,2);GL.push([x+6,top+17,26,'rgba(120,255,255,.4)']);DECO.push({k:'core',x:x+6,y:top+17})},
 gunrack(b,x,y){b.fillStyle='#3a3026';b.fillRect(x+1,y-22,22,22);b.fillStyle='#2a221b';b.fillRect(x+2,y-21,20,20);for(let i=0;i<5;i++){b.fillStyle='#14161a';b.fillRect(x+4+i*4,y-19,1.4,16);b.fillRect(x+3.6+i*4,y-8,2,3);b.fillStyle='#3a3f45';b.fillRect(x+4+i*4,y-14,1.4,2)}b.fillStyle='#c9a227';b.fillRect(x+10,y-23,4,1)},
 locker(b,x,y){b.fillStyle='#4a5a66';b.fillRect(x+1,y-23,10,23);b.fillStyle='#3a4852';b.fillRect(x+6,y-23,1,23);b.fillStyle='#2a343c';for(let i=0;i<3;i++){b.fillRect(x+2,y-21+i*2,3,1);b.fillRect(x+8,y-21+i*2,3,1)}b.fillStyle='#9aa3ab';b.fillRect(x+4,y-12,1,2);b.fillRect(x+8,y-12,1,2)},
 crate(b,x,y){b.fillStyle='#2e2a22';b.fillRect(x+1,y-8,10,8);b.fillStyle='#4a4234';b.fillRect(x+1,y-8,10,1);b.fillStyle='#211e18';b.fillRect(x+1,y-4,10,1);b.fillStyle='#b8931f';b.fillRect(x+4,y-6,4,1);b.strokeStyle='#211e18';b.lineWidth=.6;b.beginPath();b.moveTo(x+1,y-8);b.lineTo(x+11,y);b.stroke()},
 rack(b,x,y,r){b.fillStyle='#0c0f14';b.fillRect(x+1,y-24,10,24);b.fillStyle='#2a3240';b.fillRect(x+1,y-24,10,1);b.fillRect(x+1,y-24,1,24);for(let i=0;i<7;i++){b.fillStyle='#1a2030';b.fillRect(x+2,y-22+i*3,8,2);DECO.push({k:'led',x:x+3+(i%3)*2,y:y-21+i*3,c:i%3?'#5cf28a':'#7ab8ff',ph:hash(x,i)*13,fast:1})}GL.push([x+6,y-12,9,'rgba(90,200,255,.2)'])},
 monitors(b,x,y,r){b.fillStyle='#22262b';b.fillRect(x+1,y-8,22,8);b.fillStyle='#3a3f45';b.fillRect(x+1,y-8,22,1);for(let i=0;i<3;i++)for(let j=0;j<2;j++){b.fillStyle='#0b0d0f';b.fillRect(x+2+i*7,y-24+j*7,7,6);b.fillStyle='#1d2a24';b.fillRect(x+3+i*7,y-23+j*7,5,4);DECO.push({k:'cctv',x:x+3+i*7,y:y-23+j*7,ph:hash(i,j+x)*9})}GL.push([x+12,y-18,16,'rgba(140,220,180,.25)'])}};
function drawDecoAnim(){if(L.city||!DECO.length)return;const x0=camX-20,x1=camX+W+20;
 for(const d of DECO){if(d.x<x0||d.x>x1)continue;
  if(d.k==='led'){const on=((time*(d.fast?4:1.3)+d.ph)%2)<(d.fast?.6:1.2);if(on){g.fillStyle=d.c;g.fillRect(d.x,d.y,1,1)}}
  else if(d.k==='screen'){if(Math.sin(time*23+d.x)>.85){g.fillStyle='rgba(255,255,255,.12)';g.fillRect(d.x,d.y,d.w,d.h)}g.fillStyle=d.c;g.fillRect(d.x+1+((time*3)%5|0),d.y+d.h-2,1,1)}
  else if(d.k==='bub'){for(let i=0;i<3;i++){const yy=d.y+d.h-((time*10+i*d.h/3+d.x)%d.h);g.fillStyle=d.c;g.fillRect(d.x+hash(i,d.x|0)*d.w,yy,1,1)}}
  else if(d.k==='fire'){const f=.35+.15*Math.sin(time*17+d.x)+.1*Math.sin(time*7);glowPts.push([d.x,d.y,20,'rgba(255,130,40,'+f+')'])}
  else if(d.k==='core'){const f=.18+.12*Math.sin(time*3+d.x);glowPts.push([d.x,d.y,26,'rgba(120,255,255,'+f+')'])}
  else if(d.k==='beacon'){const a=(time*4+d.x)%6.28,f=Math.max(0,Math.cos(a));g.fillStyle=f>.5?'#ff3b4e':'#5a1010';g.fillRect(d.x-1,d.y-1,3,2);if(f>.2)glowPts.push([d.x+Math.sin(a)*8,d.y+4,16,'rgba(255,40,50,'+(.35*f)+')'])}
  else if(d.k==='cam'){if((time+d.x)%1.6<.3){g.fillStyle='#ff3b4e';g.fillRect(d.x,d.y,1,1);glowPts.push([d.x,d.y,4,'rgba(255,50,60,.6)'])}}
  else if(d.k==='cctv'){g.fillStyle='rgba(160,220,190,'+(.1+.08*Math.sin(time*9+d.ph))+')';g.fillRect(d.x,d.y,5,4);g.fillStyle='rgba(20,30,25,.8)';const px=d.x+1+Math.round((Math.sin(time*.7+d.ph)+1)*1.5);g.fillRect(px,d.y+1,1,2);if(Math.random()<.02){g.fillStyle='rgba(255,255,255,.4)';g.fillRect(d.x,d.y+Math.random()*4|0,5,1)}}}}
