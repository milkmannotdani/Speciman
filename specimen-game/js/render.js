// ---------- frame rendering, HUD and overlays ----------
function drawWorld(){
 g.drawImage(bg,0,0);g.drawImage(stain,0,0);
 for(const a of acid){const x=a.x*T,y=a.y*T,sy=a.top?3+Math.sin(time*2+a.x)*1:0,q=g.createLinearGradient(0,y,0,y+T);q.addColorStop(0,'#7dff4a');q.addColorStop(1,'#1f6b1a');g.fillStyle=q;g.fillRect(x,y+sy,T,T-sy);
  if(a.top){g.fillStyle='#d8ff9a';g.fillRect(x,y+sy,T,1);if(((time*3+a.x*7)%4)<.4){g.fillStyle='#c8ff80';g.fillRect(x+((a.x*5)%9),y+sy-1,2,2)}glowPts.push([x+6,y+sy,12,'rgba(140,255,80,.3)'])}}drawHatch();drawChamber();for(const b of gibs)drawGib(b);for(const d of doors)drawDoor(d);
 for(const q of puddles){g.fillStyle='rgba(140,255,80,'+Math.min(.7,q.t*.3)+')';g.fillRect(q.x-3,q.y-1,6,2);glowPts.push([q.x,q.y,7,'rgba(140,255,80,'+Math.min(.35,q.t*.12)+')'])}for(const t of tur)drawDrone(t);
 const live=state!=='dead';
 for(const h of hum)if(!h.dead&&!(live&&P.host===h&&P.mode==='enter'))drawHuman(h);
 for(const b of bul){g.fillStyle=b.f?'#ffe9a0':'#ffd37a';g.fillRect(b.x-1,b.y,3,1);g.fillStyle='rgba(255,200,120,.4)';g.fillRect(b.x-b.vx*.02,b.y-b.vy*.02,2,1);glowPts.push([b.x,b.y,6,'rgba(255,200,110,.5)'])}
 for(const p of parts){g.fillStyle=p.c;g.fillRect(p.x,p.y,p.sz,p.sz)}
 g.globalCompositeOperation='multiply';g.drawImage(light,0,0);
 g.globalCompositeOperation='source-over';
 if(live&&P.mode==='blob'&&P.rip){const h=P.rip.h,k=P.rip.t/.25;tentacle(P.x,P.y,h.x+(Math.random()-.5)*2,h.y-2+k*3,2,Math.max(2.5,P.R*.34),.6,true,false)}
 if(live&&P.mode==='blob'){if(P.whip){const k=P.whip.t/.25,a=P.whip.a-1.2+2.4*k,L=82+P.R;g.strokeStyle='rgba(255,90,110,'+(.5*(1-k))+')';g.lineWidth=4;g.beginPath();g.arc(P.x,P.y,L*.9,P.whip.a-1.2,a);g.stroke();
  tentacle(P.x,P.y,P.x+Math.cos(a)*L,P.y+Math.sin(a)*L,0,Math.max(2.5,P.R*.32),3,true,true)}drawCreature(P.x,P.y,1)}
 drawRivals();drawExtras();
 for(const o of globs){g.fillStyle='#b8ff6a';g.fillRect(o.x-1,o.y-1,2,2);glowPts.push([o.x,o.y,6,'rgba(140,255,80,.5)'])}
 if(live&&P.mode==='enter'){const h=P.host,mx=h.x+h.dir*1.6,my=h.y-12.6,s=P.mt<.35?1:Math.max(0,1-(P.mt-.35)/.85),cx=mx+(P.x-mx)*s,cy=my+(P.y-my)*s,d=Math.hypot(cx-mx,cy-my);
  if(s>0){tentacle(cx,cy,h.x-3*h.dir,h.y-2,1,Math.max(1.5,P.R*.25*s),1.5,false,false);tentacle(cx,cy,h.x+2*h.dir,h.y-7,2,Math.max(1.5,P.R*.22*s),1.5,false,false);drawCreature(cx,cy,s)}
  drawHuman(h);
  if(P.mt<1.35){const ex=d>1?mx+(cx-mx)/d*Math.min(d,7+P.R*s):mx-h.dir*4,ey=d>1?my+(cy-my)/d*Math.min(d,7+P.R*s):my;tentacle(ex,ey,mx,my,0,Math.max(1.4,P.R*.45*Math.max(s,.3)),.6,false,false)}}
 if(live&&P.mode==='exit')drawCreature(P.host.x,P.host.y-5,.15+Math.min(1,P.mt/.5)*.85);
 g.globalCompositeOperation='lighter';g.drawImage(glow,0,0);for(const q of glowPts)rad(g,q[0],q[1],q[2],q[3]);
 if(roarFx){g.strokeStyle='rgba(255,80,100,'+(.8-roarFx.t*1.6)+')';g.lineWidth=3;g.beginPath();g.arc(P.x,P.y,12+roarFx.t*200*roarFx.r,0,7);g.stroke()}
}
function draw(){glowPts=[];const sx=shake?(Math.random()-.5)*shake|0:0,sy=shake?(Math.random()-.5)*shake|0:0;
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);
 const offs=[0];if(L.wrap){if(camX+W>WW)offs.push(1);if(camX<0)offs.push(-1)}
 for(const k of offs){glowPts=[];g.setTransform(1,0,0,1,sx-Math.round(camX)+k*WW,sy);drawWorld()}
 g.globalCompositeOperation='source-over';g.setTransform(1,0,0,1,0,0);
 if(!VG){VG=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);VG.addColorStop(0,'rgba(0,0,0,0)');VG.addColorStop(1,'rgba(0,0,0,.5)')}g.fillStyle=VG;g.fillRect(0,0,W,H);
 if(L.city&&chamber&&!chamber.used&&state==='play'){const sx=W/2+wd(chamber.x,camX+W/2);if(sx<0||sx>W){const ex=sx<0?10:W-10,a=sx<0?-1:1;g.fillStyle='#c08bff';g.beginPath();g.moveTo(ex+a*6,H-50);g.lineTo(ex-a*2,H-56);g.lineTo(ex-a*2,H-44);g.fill();txt('UPGRADE',ex-a*22,H-55,'#d9b8ff',10,sx<0?'left':'right')}}
 if(state!=='title'){const tg=g.createLinearGradient(0,0,0,22);tg.addColorStop(0,'rgba(0,0,0,.8)');tg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=tg;g.fillRect(0,0,W,22);
  txt('BIO '+P.bio,8,4,'#ff8f9b',12,'left');g.fillStyle='#2a0d12';g.fillRect(62,6,104,7);const bw=104*Math.min(1,Math.max(0,P.bio)/P.max),bgr=g.createLinearGradient(62,0,166,0);bgr.addColorStop(0,'#7a0c20');bgr.addColorStop(1,'#ef4a5e');g.fillStyle=bgr;g.fillRect(62,6,bw,7);
  if(L.city)txt('EATEN '+eaten+'  KILLS '+C.army+'  THREAT '+C.threat,W/2+12,5,'#ffb24a',11);else txt('FED '+Math.min(eaten,need())+' / '+need(),W/2,4,eaten>=need()?'#5cf28a':'#d9e0e5');
  txt('ROAR',W-118,4,'#ffb24a',12,'left');const rr=Math.max(0,P.rc);g.fillStyle='#2a2118';g.fillRect(W-82,6,74,7);g.fillStyle=rr>0?'#6b4a20':'#ffb24a';g.fillRect(W-82,6,74*(1-rr/roarCD()),7);
  let ax=8;for(const[k,cd,mx]of[['whip',P.wc,1.1*cdm('whip')],['acid',P.xc,2.5*cdm('acid')],['vortex',1-P.vm,1],['quills',P.qc,3*cdm('quills')],['pounce',P.zc,2.5*cdm('pounce')],['brood',P.bc,8*cdm('brood')]]){if(!UP[k])continue;txt(ABB[k][1]+' '+ABB[k][2],ax,17,DEF[k].c,10,'left');g.fillStyle='#1a1f24';g.fillRect(ax+42,20,26,4);g.fillStyle=cd>(k==='vortex'?.98:0)?'#555':DEF[k].c;g.fillRect(ax+42,20,26*(1-Math.max(0,cd)/mx),4);ax+=76}
  let hint='';if(P.mode==='host')hint=P.blown?'COVER BLOWN · [F] BURST OUT':'DISGUISED · A/D WALK · W JUMP'+(P.host.t==='g'?' · CLICK SHOOT':'')+' · [F] BURST OUT';
  else if(P.mode==='blob'&&P.gr&&P.gr.h)hint='SWING INTO WALLS: SMASH · SHAKE or C: RIP · RELEASE: THROW · F: POSSESS';
  else if(P.mode==='blob'&&P.gr&&P.gr.gib)hint='DRAG IT TO YOUR MOUTH TO EAT · RELEASE: THROW';
  else if(P.mode==='blob'&&gibs.some(b=>!b.held&&Math.hypot(b.x-P.x,b.y-P.y)<70))hint='GRAB OR TOUCH THE REMAINS TO EAT THEM';
  else if(P.mode==='blob'&&possTarget())hint='[F] POSSESS';
  if(hint&&state==='play')txt(hint,W/2,H-18,P.blown?'#ff6b7a':P.mode==='host'?'#9ff0c0':'#ffb24a')}
 drawMPHud();
 if(msgT>0&&state!=='title'&&state!=='lobby')txt(msg,W/2,44,msg==='HATCH UNLOCKED'?'#5cf28a':'#e9eef2',16);
 if(state==='upgrade')drawUpgrade();
 if(state==='lobby')drawLobby();
 if(state==='result'||(state==='dead'&&MP.mode==='surv'))drawResult();
 if(state==='title'){g.fillStyle='rgba(4,5,7,.78)';g.fillRect(0,0,W,H);txt('SPECIMEN',W/2,22,'#d42a44',64,'center','Teko,sans-serif');
  txt('EAT THE STAFF · WEAR THEIR SKIN · MUTATE · BREAK OUT · DEVOUR THE CITY',W/2,86,'#9aa6b0',11);
  const CL=[['WASD','crawl, climb walls'],['HOLD MOUSE','tentacle: grab, smash, throw'],['SHAKE / C','rip a held person in half'],['F','possess / burst out'],['E','roar'],['V (hold)','vortex: suck people in'],['Q · X','whip · acid blood'],['G · Z · B','quills · pounce · brood'],['R','restart floor']];
  CL.forEach(([k,d],i)=>{const cy=98+i*13;txt(k,W/2-60,cy,'#ffb24a',11,'right');txt(d,W/2-50,cy,'#c9d2d8',11,'left')});
  txt('Abilities come from upgrade chambers and stack forever.',W/2,218,'#87939d',11);
  MENU.forEach((m,i)=>{const x=W/2-195+i*135,hv=ptr.seen&&ptr.sx>=x&&ptr.sx<=x+120&&ptr.sy>=236&&ptr.sy<=260;g.fillStyle=hv?'#2a1418':'#14181c';g.fillRect(x,236,120,24);g.strokeStyle=m[2];g.lineWidth=1;g.strokeRect(x+.5,236.5,119,23);txt(m[0],x+60,238,m[2],12);txt(m[1],x+60,250,'#87939d',8)})}
 if(state==='dead'&&MP.mode==='surv'){}
 else if(state==='dead'&&L.city){g.fillStyle='rgba(30,0,6,.72)';g.fillRect(0,0,W,H);txt('THE ARMY BROUGHT YOU DOWN',W/2,86,'#ff6b7a',44,'center','Teko,sans-serif');txt(eaten+' DEVOURED · '+C.army+' SOLDIERS KILLED · THREAT '+C.threat,W/2,138,'#d9e0e5',14);txt('CLICK TO RISE AGAIN',W/2,170,'#ffb24a',14)}
 else if(state==='dead'){g.fillStyle='rgba(30,0,6,.72)';g.fillRect(0,0,W,H);txt('SPECIMEN CONTAINED',W/2,100,'#ff6b7a',48,'center','Teko,sans-serif');txt('CLICK TO TRY AGAIN',W/2,160,'#d9e0e5',14)}
 if(state==='win'){g.fillStyle='rgba(0,0,0,.78)';g.fillRect(0,0,W,H);txt('YOU ESCAPED',W/2,80,'#5cf28a',60,'center','Teko,sans-serif');
  txt(total+' STAFF CONSUMED · THE SURFACE IS YOURS',W/2,150,'#d9e0e5',14);txt('CLICK TO PLAY AGAIN',W/2,190,'#ff8f9b',14)}}
