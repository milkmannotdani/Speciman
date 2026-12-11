// ---------- story: the Director, sparing people, endings, flashbacks ----------
// Dr. Halloran, the Director, waits in B1's exit room. Let someone go gently
// (release them without throwing) and you spare them. Clearing B1 plays one of
// four ending films before the surface:
//  VENGEANCE: you ate the Director · MERCY: you spared 8 or more people
//  SWIFT: you escaped in under 25 minutes · HUNGER: everything else.
// The first time you reach certain floors you get a short memory of the boy.
const FB={3:['mem_morgue','He remembered the ones who came before him. Subjects 1 to 40.'],8:['mem_labs','They took his drawings away too.'],
 11:['mem_reactor','Exposure 300. The readings went off the scale.'],14:['mem_deck','Every night he watched the city lights for a way out.']};
const ENDS={VENGEANCE:['burn','Halloran\'s work ended with Halloran.'],MERCY:['shadow','Some part of him still remembered being a boy.'],SWIFT:['roofs','They never even saw him leave.'],HUNGER:['feast','And the city smelled like dinner.']};
function chooseEnding(){return RUN.director?'VENGEANCE':RUN.spared>=8?'MERCY':RUN.t<25*60?'SWIFT':'HUNGER'}
function playEnding(then){const e=chooseEnding();META.endings[e]=1;saveMeta();unlock('escape');if(RUN.t<25*60)unlock('fast');if(RUN.spared>=10)unlock('mercy');
 playFilm([['manhole',4.5,'He came up through the street at 3:12 a.m.'],[ENDS[e][0],5.5,ENDS[e][1]],['card',3,'Ending '+(['VENGEANCE','MERCY','SWIFT','HUNGER'].indexOf(e)+1)+' of 4 · the surface is yours']],then,'ENDING · '+e)}
function maybeFlashback(){if(MP.mode||!FB[lvi]||RUN.fb[lvi])return;RUN.fb[lvi]=1;playFilm([[FB[lvi][0],5.5,FB[lvi][1]]],()=>{state='play'})}
function planetFallFilm(then){playFilm([['fallen',5,planet().n+' went quiet. Then it went red.']],then)}
function spawnDirector(){if(!L.director||!exit)return;const tx=Math.floor(exit.x/T),ty=Math.floor(exit.y/T);let bx=tx-3;for(let d=2;d<8;d++)if(map[ty][tx-d]==='.'&&wall(tx-d,ty+1)){bx=tx-d;break}
 const h=mkHum((bx+.5)*T,(ty+1)*T-5.6,'s');h.director=true;h.hc='#e8e8e8';h.hs=0;h.gl=true;h.tie='#c42a2a';h.sk='#e9c3a4';h.skd='#c09878';h.fem=false;h.bd=false;h.vp=-.6;hum.push(h)}
const PLEA_D=['Subject 0! You remember me? I made you!','Everything you are, you owe to me!','Wait! I can make you human again!','You were my greatest work, my boy!','Please! I was going to set you free!'];
function directorEaten(h){if(!h.director)return;RUN.director=true;unlock('director');msg='HALLORAN DEVOURED';msgT=3}
function sparedCheck(G,h){const s=Math.hypot(G.vx,G.vy);if(h&&!h.dead&&s<140&&!h.spared){h.spared=true;RUN.spared++;msg='SPARED · '+RUN.spared;msgT=1.2;if(RUN.spared>=10)unlock('mercy')}}
// ---------- scenes ----------
function iBlob(c,x,y,R,t,o){o=o||{};for(let i=0;i<6;i++){const a=i*1.05+Math.sin(t*2+i)*.3;iTent(c,x,y,x+Math.cos(a)*R*1.9,y+Math.sin(a)*R*1.4,Math.max(2,R*.28),t,i)}
 for(let i=0;i<7;i++){const a=i*2.4+t*.4,d=R*.42,lx=x+Math.cos(a)*d,ly=y+Math.sin(a)*d*.8,rr=R*.55;const q=c.createRadialGradient(lx-rr*.3,ly-rr*.4,1,lx,ly,rr);q.addColorStop(0,'#e2485a');q.addColorStop(.5,'#a3162d');q.addColorStop(1,'#4a0712');c.fillStyle=q;c.beginPath();c.arc(lx,ly,rr,0,7);c.fill()}
 for(let i=0;i<5;i++){const a=i/5*6.28+.4,ex=x-R*.15+Math.cos(a)*R*.3,ey=y-R*.25+Math.sin(a)*R*.22,er=i?R*.09+.6:R*.15+.8;iGlow(c,ex,ey,er*3,'rgba(255,140,30,.35)');c.fillStyle='#ff9a1c';c.beginPath();c.arc(ex,ey,er,0,7);c.fill();c.fillStyle='#140100';c.fillRect(ex-.3,ey-er*.7,.6,er*1.4)}
 if(o.maw){c.fillStyle='#1a0206';c.beginPath();c.ellipse(x+R*.5,y+R*.2,R*.35,R*.35*o.maw,0,0,7);c.fill();c.fillStyle='#e8dccb';for(let k=0;k<6;k++)c.fillRect(x+R*.25+k*R*.1,y+R*.2-R*.3*o.maw,1,2)}}
function iSky(c,a,b){const q=c.createLinearGradient(0,0,0,IH);q.addColorStop(0,a);q.addColorStop(1,b);c.fillStyle=q;c.fillRect(0,0,IW,IH)}
Object.assign(ISC,{
 manhole(c,u){iCity(c,u+9,true);iLamp(c,60);const x=150,gy=112;ir(c,x-14,gy-1,28,3,'#1a1c20');
  const pop=Math.min(1,Math.max(0,(u-1)/.4)),cv=u>1?Math.min(1,(u-1)*1.2):0;c.save();c.translate(x+cv*30,gy-cv*60+cv*cv*70);c.rotate(cv*6);ir(c,-12,-2,24,4,'#3a3f48');ir(c,-10,-1,20,1,'#5a636c');c.restore();
  if(u<1&&Math.random()<.5)ir(c,x-8+Math.random()*16,gy-2,2,1,'#e2485a');if(u>1.1){const k=Math.min(1,(u-1.1)/2);iBlob(c,x,gy-6-k*14,6+k*12,u)}iRain(c,u,.3);if(u>1&&u<1.1){c.fillStyle='rgba(255,255,255,.5)';c.fillRect(0,0,IW,IH)}},
 burn(c,u){iSky(c,'#1a0606','#3a1008');ir(c,0,104,IW,40,'#0a0605');ir(c,70,60,100,46,'#14100e');for(let i=0;i<18;i++){const fx=74+hash(i,2)*92,fy=60+hash(2,i)*30,r=6+Math.sin(u*9+i)*2;iGlow(c,fx,fy,r*3,'rgba(255,120,30,.4)');c.fillStyle=i%2?'#ffb340':'#ff6a1a';c.beginPath();c.arc(fx,fy-Math.sin(u*5+i)*3,r*.5,0,7);c.fill()}
  for(let i=0;i<6;i++){c.fillStyle='rgba(40,30,30,.6)';c.beginPath();c.arc(100+i*8+Math.sin(u+i)*6,50-i*10-u*4,10+i*3,0,7);c.fill()}if(u>.6&&u<.8){c.fillStyle='rgba(255,200,120,.5)';c.fillRect(0,0,IW,IH)}
  c.fillStyle='#050304';c.beginPath();c.moveTo(0,144);c.quadraticCurveTo(60,104,140,144);c.fill();iBlob(c,46,112,12,u)},
 shadow(c,u){iSky(c,'#0a0c12','#14161e');ir(c,0,0,IW,112,'#1a1c22');for(let y=0;y<112;y+=8)for(let x=(y/8%2)*8;x<IW;x+=16)ir(c,x,y,15,7,'#20232a');ir(c,0,112,IW,32,'#0e0f12');iLamp(c,30);
  const k=Math.min(1,Math.max(0,(u-1.5)/2.5)),sx=150,sy=108;c.fillStyle='rgba(0,0,0,.75)';
  if(k<1){c.save();c.globalAlpha=1-k;c.beginPath();c.ellipse(sx,sy-26,26,22,0,0,7);c.fill();for(let i=0;i<6;i++){c.beginPath();c.ellipse(sx+Math.cos(i)*30,sy-26+Math.sin(i)*20,6,14,i,0,7);c.fill()}c.restore()}
  if(k>0){c.save();c.globalAlpha=k;c.fillStyle='rgba(0,0,0,.8)';c.beginPath();c.arc(sx,sy-62,9,0,7);c.fill();c.fillRect(sx-8,sy-54,16,26);c.fillRect(sx-7,sy-28,6,28);c.fillRect(sx+1,sy-28,6,28);for(let i=0;i<5;i++){c.beginPath();c.moveTo(sx-9+i*4,sy-68);c.lineTo(sx-10+i*4,sy-76);c.lineTo(sx-6+i*4,sy-69);c.fill()}c.restore()}
  iBlob(c,64,108,8,u);iRain(c,u,.2)},
 roofs(c,u){iSky(c,'#06080e','#141a2a');c.fillStyle='#e9e4d0';c.beginPath();c.arc(190,28,9,0,7);c.fill();iGlow(c,190,28,30,'rgba(230,225,200,.2)');
  for(let L2=0;L2<2;L2++){let x=-((u*(L2?60:140))%80);for(let k=0;x<IW;k++){const h=L2?50+hash(k,7)*30:70+hash(k,9)*30;ir(c,x,IH-h,L2?38:56,h,L2?'#0c0f18':'#06080c');x+=L2?42:76}}
  const ph=(u*1.3)%1,bx=40+u*30,by=IH-90-Math.sin(ph*Math.PI)*24;iBlob(c,bx,by,8,u);for(let i=0;i<3;i++)ir(c,bx-14-i*8,by+((i*3)%5),6,1,'rgba(255,60,80,.4)')},
 feast(c,u){iSky(c,'#0a0614','#2a1424');for(let i=0;i<60;i++)ir(c,hash(i,1)*IW,hash(1,i)*60,1,1,'rgba(255,255,255,.5)');let x=-4;for(let k=0;x<IW;k++){const w=12+hash(k,4)*18,h=20+hash(k,5)*50;ir(c,x,IH-24-h,w,h,'#0e0c16');for(let wy=IH-24-h+3;wy<IH-26;wy+=5)for(let wx=x+2;wx<x+w-2;wx+=4)if(hash(wx,wy)<.25)ir(c,wx,wy,2,2,'rgba(255,210,120,.7)');x+=w+2}
  ir(c,0,IH-24,90,24,'#050408');iBlob(c,54,IH-38,14,u,{maw:Math.min(1,Math.max(0,(u-2)/1.5))});if(u>3.4)iGlow(c,74,IH-34,24,'rgba(255,40,60,.25)')},
 card(c,u){c.fillStyle='#050306';c.fillRect(0,0,IW,IH);iGlow(c,120,72,90,'rgba(160,10,30,'+(.2+.1*Math.sin(u*3))+')')},
 fallen(c,u){iSky(c,'#1a0208','#5a0a1a');let x=-6;for(let k=0;x<IW;k++){const w=14+hash(k,4)*20,h=30+hash(k,5)*60;ir(c,x,IH-20-h,w,h,'#140608');for(let wy=IH-20-h+3;wy<IH-22;wy+=5)for(let wx=x+2;wx<x+w-2;wx+=4)if(hash(wx,wy)<.15)ir(c,wx,wy,2,2,'rgba(255,60,40,.7)');x+=w+2}
  for(let i=0;i<9;i++){const bx=hash(i,8)*IW,k=Math.min(1,u/3);iTent(c,bx,IH,bx+(hash(8,i)-.5)*60,IH-30-k*(60+hash(i,i)*40),4+hash(i,3)*4,u,i)}ir(c,0,IH-20,IW,20,'#2a0608');iGlow(c,120,IH,140,'rgba(255,30,50,.25)')},
 mem_morgue(c,u){iSky(c,'#1c1e20','#101214');ir(c,0,112,IW,32,'#0c0d0e');for(let i=0;i<4;i++){const gx=20+i*50;ir(c,gx,98,40,2,'#8a929a');ir(c,gx+2,100,2,12,'#4a525a');ir(c,gx+36,100,2,12,'#4a525a');c.fillStyle='#d8d8d0';c.beginPath();c.moveTo(gx+2,98);c.quadraticCurveTo(gx+8,90,gx+14,93);c.quadraticCurveTo(gx+26,92,gx+38,98);c.fill();ir(c,gx+38,96,3,3,'#c9a227')}
  iBoy(c,206+Math.min(0,(u-2)*-4),112,{glow:.3,walk:u<2?u*5:null,dir:-1})},
 mem_labs(c,u){iSky(c,'#20221e','#141612');ir(c,0,112,IW,32,'#0e0f0c');ir(c,40,40,160,72,'#2a2c26');const k=Math.min(1,u/4);c.strokeStyle='#c42a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(70,90);c.lineTo(70,70);c.lineTo(90,58);c.lineTo(110,70);c.lineTo(110,90);c.closePath();if(k>.2)c.stroke();
  c.strokeStyle='#3a6aa8';if(k>.45){c.beginPath();c.arc(130,74,4,0,7);c.moveTo(130,78);c.lineTo(130,92);c.moveTo(130,82);c.lineTo(124,88);c.moveTo(130,82);c.lineTo(136,88);c.stroke()}
  c.strokeStyle='#e8e8e8';if(k>.7){c.beginPath();c.arc(150,80,3,0,7);c.moveTo(150,83);c.lineTo(150,92);c.stroke()}iBoy(c,166,112,{glow:.25,dir:-1})},
 mem_reactor(c,u){iSky(c,'#101418','#080a0c');ir(c,0,112,IW,32,'#08090a');ir(c,80,40,80,72,'rgba(140,200,220,.12)');c.strokeStyle='#4a545e';c.lineWidth=2;c.strokeRect(80,40,80,72);iGlow(c,120,80,60,'rgba(255,40,60,'+(.25+.15*Math.sin(u*6))+')');
  iBoy(c,120,112,{glow:1,veins:Math.min(1,u/4)});for(const sx of[40,200])iSci(c,sx,112,{dir:sx<120?1:-1})},
 mem_deck(c,u){iSky(c,'#0e1018','#06070a');ir(c,30,20,180,80,'#03050a');for(let i=0;i<80;i++)ir(c,34+hash(i,1)*172,60+hash(1,i)*36,1,1,'rgba(255,210,140,'+(.3+hash(i,2)*.6)+')');c.strokeStyle='#4a5466';c.lineWidth=3;c.strokeRect(30,20,180,80);ir(c,119,20,2,80,'#4a5466');
  ir(c,0,112,IW,32,'#0a0b10');iBoy(c,120,112,{glow:.5,dir:1})}});
const ISFX={manhole:(S,at)=>{at('bang',1,()=>{sfx.boom();sfx.burst()});at('roar',2.4,()=>sfx.roar())},burn:(S,at)=>{at('boom',.6,()=>sfx.boom());at('boom2',2.2,()=>sfx.boom())},
 shadow:(S,at)=>{at('h',1.5,()=>osc(now(),2.5,.05,'sine',220,218,.9,.5))},roofs:(S,at)=>{for(let i=0;i<6;i++)at('j'+i,i*.8,()=>sfx.thud())},feast:(S,at)=>{at('r',3.4,()=>sfx.roar())},
 card:(S,at)=>{at('c',0,()=>sfx.clear())},fallen:(S,at)=>{at('r',.5,()=>sfx.roar());at('s',2,()=>scream(now(),600,1.2,.04))},
 mem_morgue:(S,at)=>{at('h',.1,()=>osc(now(),5,.04,'sine',330,320,.9,1))},mem_labs:(S,at)=>{at('h',.1,()=>osc(now(),5,.04,'sine',294,290,.9,1))},mem_reactor:(S,at)=>{at('h',.1,()=>osc(now(),5,.05,'sawtooth',55,52,.9,1,200))},mem_deck:(S,at)=>{at('h',.1,()=>osc(now(),5,.04,'sine',262,260,.9,1))}};
