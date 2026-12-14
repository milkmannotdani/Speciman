// ---------- frame rendering, HUD and overlays ----------
function drawWorld(){
 g.drawImage(bg,0,0);g.drawImage(stain,0,0);
 for(const a of acid){const x=a.x*T,y=a.y*T,sy=a.top?3+Math.sin(time*2+a.x)*1:0,q=g.createLinearGradient(0,y,0,y+T);q.addColorStop(0,'#7dff4a');q.addColorStop(1,'#1f6b1a');g.fillStyle=q;g.fillRect(x,y+sy,T,T-sy);
  if(a.top){g.fillStyle='#d8ff9a';g.fillRect(x,y+sy,T,1);if(((time*3+a.x*7)%4)<.4){g.fillStyle='#c8ff80';g.fillRect(x+((a.x*5)%9),y+sy-1,2,2)}glowPts.push([x+6,y+sy,12,'rgba(140,255,80,.3)'])}}drawDecoAnim();drawSetPiece();drawFeatures();drawHatch();drawChamber();drawVents();drawRopes();for(const b of gibs)drawGib(b);for(const d of doors)drawDoor(d);drawGrates();drawProps();drawSecWorld();
 for(const q of puddles){g.fillStyle='rgba(140,255,80,'+Math.min(.7,q.t*.3)+')';g.fillRect(q.x-3,q.y-1,6,2);glowPts.push([q.x,q.y,7,'rgba(140,255,80,'+Math.min(.35,q.t*.12)+')'])}if(L.city){drawLandmarks();drawCars()}for(const t of tur)drawDrone(t);drawBosses();drawClones();if(L.city&&WI.hives.length)drawHives();
 const live=state!=='dead';
 for(const h of hum)if(!h.dead&&!(live&&P.host===h&&P.mode==='enter'))drawHuman(h);
 drawStealthWorld();for(const b of bul){if(b.tq){g.fillStyle='#9fe0ff';g.fillRect(b.x-2,b.y,4,1);g.fillStyle='#ff6b7a';g.fillRect(b.x-(b.vx>0?3:-2),b.y-1,1,3);glowPts.push([b.x,b.y,5,'rgba(140,220,255,.5)']);continue}g.fillStyle=b.f?'#ffe9a0':'#ffd37a';g.fillRect(b.x-1,b.y,3,1);g.fillStyle='rgba(255,200,120,.4)';g.fillRect(b.x-b.vx*.02,b.y-b.vy*.02,2,1);glowPts.push([b.x,b.y,6,'rgba(255,200,110,.5)'])}
 for(const p of parts){g.fillStyle=p.c;g.fillRect(p.x,p.y,p.sz,p.sz)}drawFires();drawWater();
 drawGhostRun();g.globalCompositeOperation='multiply';g.drawImage(light,0,0);
 g.globalCompositeOperation='source-over';drawPropHints();drawTutWorld();
 if(live&&P.mode==='blob'&&P.rip){const h=P.rip.h,k=P.rip.t/.25;tentacle(P.x,P.y,h.x+(Math.random()-.5)*2,h.y-2+k*3,2,Math.max(2.5,P.R*.34),.6,true,false)}
 if(live&&P.mode==='blob'){if(P.whip){const k=P.whip.t/.25,a=P.whip.a-1.2+2.4*k,L=82+P.R;g.strokeStyle='rgba(255,90,110,'+(.5*(1-k))+')';g.lineWidth=4;g.beginPath();g.arc(P.x,P.y,L*.9,P.whip.a-1.2,a);g.stroke();
  tentacle(P.x,P.y,P.x+Math.cos(a)*L,P.y+Math.sin(a)*L,0,Math.max(2.5,P.R*.32),3,true,true)}if(P.camo>0)g.globalAlpha=.18+.08*Math.sin(time*9);drawCreature(P.x,P.y,1);g.globalAlpha=1}
 drawRivals();drawSplit();drawInflate();drawExtras();drawPowers();drawStatusFx();
 for(const o of globs){g.fillStyle='#b8ff6a';g.fillRect(o.x-1,o.y-1,2,2);glowPts.push([o.x,o.y,6,'rgba(140,255,80,.5)'])}
 if(live&&P.mode==='enter'){const h=P.host,mx=h.x+h.dir*1.6,my=h.y-12.6,s=P.mt<.35?1:Math.max(0,1-(P.mt-.35)/.85),cx=mx+(P.x-mx)*s,cy=my+(P.y-my)*s,d=Math.hypot(cx-mx,cy-my);
  if(s>0){tentacle(cx,cy,h.x-3*h.dir,h.y-2,1,Math.max(1.5,P.R*.25*s),1.5,false,false);tentacle(cx,cy,h.x+2*h.dir,h.y-7,2,Math.max(1.5,P.R*.22*s),1.5,false,false);drawCreature(cx,cy,s)}
  drawHuman(h);
  if(P.mt<1.35){const ex=d>1?mx+(cx-mx)/d*Math.min(d,7+P.R*s):mx-h.dir*4,ey=d>1?my+(cy-my)/d*Math.min(d,7+P.R*s):my;tentacle(ex,ey,mx,my,0,Math.max(1.4,P.R*.45*Math.max(s,.3)),.6,false,false)}}
 if(live&&P.mode==='exit')drawCreature(P.host.x,P.host.y-5,.15+Math.min(1,P.mt/.5)*.85);
 g.globalCompositeOperation='lighter';g.drawImage(glow,0,0);for(const q of glowPts)rad(g,q[0],q[1],q[2],q[3]);drawCones();g.globalCompositeOperation='lighter';
 if(roarFx){g.strokeStyle='rgba(255,80,100,'+(.8-roarFx.t*1.6)+')';g.lineWidth=3;g.beginPath();g.arc(P.x,P.y,12+roarFx.t*200*roarFx.r,0,7);g.stroke()}
 g.globalCompositeOperation='source-over';drawBubbles()
}
function draw(){if(state==='intro'){drawIntro();return}if(state==='editor'){drawEditor();drawToasts();return}if(state==='title'){drawTitle();drawToasts();return}if(CS){drawPossessCS();return}if(state==='worldcs'){drawWorldCS();return}glowPts=[];const sx=shake?(Math.random()-.5)*shake|0:0,sy=shake?(Math.random()-.5)*shake|0:0;
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);
 const offs=[0];if(L.wrap){if(camX+W>WW)offs.push(1);if(camX<0)offs.push(-1)}
 for(const k of offs){glowPts=[];camTransform(k,sx,sy);drawWorld()}
 g.globalCompositeOperation='source-over';g.setTransform(1,0,0,1,0,0);infectTint();drawSky();
 if(!VG){VG=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);VG.addColorStop(0,'rgba(0,0,0,0)');VG.addColorStop(1,'rgba(0,0,0,.5)')}g.fillStyle=VG;g.fillRect(0,0,W,H);drawLockFx();if(P.slow>0&&state==='play'){g.globalAlpha=Math.min(.3,P.slow*.08);g.drawImage(cv,Math.sin(time*2.3)*3,Math.cos(time*1.7)*2);g.globalAlpha=1}drawSlomo();
 if(state==='play'){const arrow=(wx,yy,col,lab)=>{const sx=W/2+wd(wx,camX+W/2);if(sx>=0&&sx<=W)return;const ex=sx<0?10:W-10,a=sx<0?-1:1;g.fillStyle=col;g.beginPath();g.moveTo(ex+a*6,yy);g.lineTo(ex-a*2,yy-6);g.lineTo(ex-a*2,yy+6);g.fill();txt(lab,ex-a*12,yy-5,col,10,sx<0?'left':'right')};
  if(chamber&&!chamber.used&&(L.city||WW>W))arrow(chamber.x,H-50,'#c08bff','UPGRADE');if(exit&&fed()>=need()&&WW>W)arrow(exit.x,H-70,'#5cf28a','HATCH');if(SPL)arrow(SPL.x,H-90,'#ff6b7a','OTHER HALF')}
 if(state!=='title'&&state!=='bossintro'&&state!=='news'&&!SLOMO){const tg=g.createLinearGradient(0,0,0,22);tg.addColorStop(0,'rgba(0,0,0,.8)');tg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=tg;g.fillRect(0,0,W,22);
  txt('BIO '+(P.bio<1000?P.bio:(P.bio/1000).toFixed(1)+'K'),8,4,'#ff8f9b',12,'left');g.fillStyle='#2a0d12';g.fillRect(72,6,96,7);const bw=96*Math.min(1,Math.max(0,P.bio)/P.max),bgr=g.createLinearGradient(72,0,168,0);bgr.addColorStop(0,'#7a0c20');bgr.addColorStop(1,'#ef4a5e');g.fillStyle=bgr;g.fillRect(72,6,bw,7);
  if(L.city)txt('EATEN '+eaten+'  KILLS '+C.army+'  THREAT '+C.threat,W/2+12,5,'#ffb24a',11);else if(L.arena)txt(arenaHud(),W/2,4,'#ffb24a');else txt('FED '+Math.min(fed(),need())+' / '+need(),W/2,4,fed()>=need()?'#5cf28a':'#d9e0e5');if(ngp())txt('NG+'+ngp(),W/2+70,5,'#c08bff',9,'left');
  txt('ROAR',W-118,4,'#ffb24a',12,'left');const rr=Math.max(0,P.rc);g.fillStyle='#2a2118';g.fillRect(W-82,6,74,7);g.fillStyle=rr>0?'#6b4a20':'#ffb24a';g.fillRect(W-82,6,74*(1-rr/roarCD()),7);
  drawABHud();drawBuffs();drawGlobeHud();drawBossHud();drawSecHud();drawPAQ();drawTutHud();
  if(L.city){C.dnaFx=Math.max(0,C.dnaFx-1/30);const af=perkAffordable(),pul=af&&(time*2|0)%2;txt('DNA '+C.dna,8,H-30,C.dnaFx>0?'#f0d8ff':'#c08bff',12+(C.dnaFx>0?2:0),'left');txt(af?'TAB: MUTATE':'TAB: MUTATIONS',8,H-16,pul?'#f0d8ff':'#8a6aa8',10,'left')}
  let hint='';if(P.ice>0&&P.mode==='blob')hint='FROZEN · MASH '+moveKeys()+' TO BREAK FREE';else if(P.mode==='hide')hint=kt(HID.tg?'GRAB: LUNGE OUT AT THEM · {down}: LEAVE':'HIDDEN · {down}: LEAVE · {lure}: KNOCK');else if(P.mode==='host')hint=kt(P.blown?'COVER BLOWN · [{possess}] BURST OUT':'DISGUISED · {left}/{right} WALK · {up} JUMP'+(P.host.t==='g'?' · CLICK SHOOT':'')+' · [{possess}] BURST OUT');
  else if(P.mode==='blob'&&P.gr&&P.gr.h)hint=P.gr.amb?'SILENT · REEL THEM IN':kt('SWING: SMASH · {rip}: RIP · {ability}: INFLATE · {cocoon}: COCOON · {possess}: POSSESS');
  else if(P.mode==='blob'&&P.gr&&P.gr.ob)hint=P.gr.ob.k==='wire'?'LIVE WIRE · TOUCH SOMEONE OR DROP IT IN WATER':'SWING IT INTO THINGS · LET GO MID-SWING: THROW';
  else if(P.mode==='blob'&&P.gr&&P.gr.dr)hint='SHAKE THE MOUSE TO RIP THE DOOR OFF';
  else if(P.mode==='blob'&&AMB&&!P.gr)hint='GRAB: SILENT AMBUSH FROM ABOVE';
  else if(P.mode==='blob'&&P.gr&&P.gr.gib)hint='DRAG IT TO YOUR MOUTH TO EAT · RELEASE: THROW';
  else if(P.mode==='blob'&&gibs.some(b=>!b.held&&Math.hypot(b.x-P.x,b.y-P.y)<70))hint='GRAB OR TOUCH THE REMAINS TO EAT THEM';
  else if(P.mode==='blob'&&possTarget())hint=kt('[{possess}] POSSESS');
  if(hint&&state==='play')txt(hint,W/2,H-18,P.blown||P.ice>0?'#ff6b7a':P.mode==='host'?'#9ff0c0':AMB&&!P.gr?'#ff8f9b':'#ffb24a',hint.length>62?10:12)}
 drawMPHud();
 if(msgT>0&&state!=='title'&&state!=='lobby')txt(msg,W/2,44,msg==='HATCH UNLOCKED'?'#5cf28a':'#e9eef2',16);
 if(state==='upgrade')drawUpgrade();
 if(state==='perks')drawPerks();
 if(state==='lobby')drawLobby();
 if(state==='result'||(state==='dead'&&MP.mode==='surv'))drawResult();
 if(state==='pause')drawPause();
 if(state==='note')drawNote();
 if(state==='map')drawMap();
 if(state==='bossintro')drawBossIntro();
 if(state==='news')drawNews();
 if(state==='dead'&&MP.mode==='surv'){}
 else if(state==='dead'&&L.arena)drawArenaDead();
 else if(state==='dead'&&L.city){g.fillStyle='rgba(30,0,6,.72)';g.fillRect(0,0,W,H);txt('THE ARMY BROUGHT YOU DOWN',W/2,86,'#ff6b7a',44,'center','Teko,sans-serif');txt(eaten+' DEVOURED · '+C.army+' SOLDIERS KILLED · THREAT '+C.threat,W/2,138,'#d9e0e5',14);txt('CLICK TO RISE AGAIN',W/2,170,'#ffb24a',14)}
 else if(state==='dead'){g.fillStyle='rgba(30,0,6,.72)';g.fillRect(0,0,W,H);txt('SPECIMEN CONTAINED',W/2,100,'#ff6b7a',48,'center','Teko,sans-serif');txt('CLICK TO TRY AGAIN',W/2,160,'#d9e0e5',14)}
 if(state==='win'){g.fillStyle='rgba(0,0,0,.78)';g.fillRect(0,0,W,H);txt('YOU ESCAPED',W/2,80,'#5cf28a',60,'center','Teko,sans-serif');
  txt(total+' STAFF CONSUMED · THE SURFACE IS YOURS',W/2,150,'#d9e0e5',14);txt('CLICK TO PLAY AGAIN',W/2,190,'#ff8f9b',14)}
 drawToasts()}
