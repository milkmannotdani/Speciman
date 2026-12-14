// ---------- actions ----------
function blood(x,y,n,sp){n=Math.round(n*GORE());for(let i=0;i<n;i++){const a=Math.random()*6.28,s=Math.random()*sp;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-sp*.3,life:1+Math.random(),c:BC[i%4],sz:Math.random()<.3?2:1,st:1})}}
function sparks(x,y,n,c){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*120,vy:-Math.random()*90,life:.3,c:c||'#ffb340',sz:1,st:0})}
function eat(h){markDeath(h,'blood');hush(h);infectEat();stat('eaten');absorb(h.director?'d':h.t);directorEaten(h);if(h.spared){h.spared=false;RUN.spared=Math.max(0,RUN.spared-1)}if(L.city&&h.t==='a')C.army++;dnaGain(h.t==='a'?2:1);h.dead=true;h.grabbed=false;eaten++;total++;P.bio=P.bio+1+(P.frz>0?1:0);P.pulse=1;blood(h.x,h.y-4,70,160);boneShards(h.x,h.y-6,6);splat(h.x,h.y-2,5);shake=3;sfx.eat();
 if(P.gr&&P.gr.h===h){P.gr=null;P.gc=.3}if(!L.city&&!L.arena&&fed()===need()){msg='HATCH UNLOCKED';msgT=2.4;sfx.clear()}}
function kill(h,noBody){if(!h.dead){if(noBody||h.t==='k')markDeath(h,'blood');else{markDeath(h,'body');addCorpse(h)}}hush(h);if(L.city&&h.t==='a'&&!h.dead)C.army++;h.dead=true;h.grabbed=false;blood(h.x,h.y-4,26,110);sfx.thud();if(P.gr&&P.gr.h===h)P.gr=null}
function hurt(){if(MP.role==='H'){if(P.hurt>0||MP.hdown>0)return;hunterHurt();return}if(P.hurt>0||P.mode==='enter'||P.mode==='exit'||P.mode==='pipe')return;P.bio--;P.hurt=.5;shake=4;blood(P.x,P.y,14,90);sfx.hurt();
 if(P.bio<=0){if(P.host&&!P.host.dead)kill(P.host);P.host=null;state='dead';blood(P.x,P.y,90,180);shake=10;return}
 if(P.mode==='host'){msg='HOST TORN APART';msgT=1.4;burst()}}
function shoot(x,y,sp,tp,f){const a=Math.atan2(tp.y-y,tp.x-x)+(Math.random()-.5)*(f?.03:.14);bul.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:2,f});f?sfx.gun():sfx.shot()}
function roar(){if(state!=='play'||P.mode!=='blob'||P.rc>0)return;P.rc=roarCD();shake=7;roarFx={t:0,r:1+.35*UP.roar};sfx.roar();
 for(const h of hum){if(h.dead||h.grabbed)continue;if(Math.hypot(h.x-P.x,h.y-4-P.y)<108*roarFx.r){h.stun=2.6;h.flee=3}}
 for(const t of tur)if(!t.dead&&Math.hypot(t.x-P.x,t.y-P.y)<90*roarFx.r)boomDrone(t)
 for(const bb of bosses)if(!bb.dead&&Math.hypot(wd(bb.x,P.x),bb.y-P.y)<110*roarFx.r)dmgBoss(bb,.8)
 for(const m of LMK)if(m.fall<0&&Math.abs(wd(m.x,P.x))<LMD[m.k].hw+60)dmgLandmark(m.x,22*T-10,3,0);roarBreak(roarFx.r)}
function roarBreak(r){for(const l of lamps)if(!l.br&&Math.hypot(wd(l.x,P.x),l.y-P.y)<75*r)breakLamp(l);for(const gr of [...grates])if(gr.glass&&grateDist(gr,P.x,P.y)<70*r)hitGrate(gr,2,gr.cx,gr.cy);for(const c of CAMS)if(!c.dead&&Math.hypot(wd(c.x,P.x),c.y-P.y)<70*r)killCam(c);heat(8,P.x,P.y);noiseAt(P.x,P.y,260,'scream')}
function boomDrone(t){if(t.kind==='heli'&&t.hp>0){t.hp-=3;sparks(t.x,t.y,10);sfx.thud();if(t.hp>0)return}if(L.city)C.army+=t.kind==='heli'?3:1;if(t.kind==='heli')dnaGain(3);if(t.kind==='heli'){shake=8;sparks(t.x,t.y,50);sparks(t.x,t.y,30,'#ff6a2a');noise(.8,.4,150,'lowpass')}t.dead=true;sfx.boom();sparks(t.x,t.y,26);sparks(t.x,t.y,10,'#7b8590')}
function possTarget(){if(P.mode!=='blob')return null;if(P.gr&&P.gr.h)return P.gr.h;let b=null,bd=50;
 for(const h of hum){if(h.dead||h.grabbed||h.stun<=0||h.t==='k'||h.t==='z')continue;const d=Math.hypot(h.x-P.x,h.y-4-P.y);if(d<bd&&los(P.x,P.y,h.x,h.y-4)){bd=d;b=h}}return b}
function possess(){if(state!=='play'||MP.role==='H')return;if(P.mode==='host'){burst();return}if(P.mode!=='blob')return;
 const h=possTarget();if(!h){msg='GRAB OR STUN SOMEONE FIRST';msgT=1.6;return}if(h.t==='z'){msg='SEALED HAZMAT SUIT · NO WAY IN';msgT=1.8;return}if(h.t==='k'){msg='TOO SMALL TO WEAR';msgT=1.6;return}
 P.gr=null;h.grabbed=false;h.thrown=false;h.vx=h.vy=0;P.host=h;P.mode='enter';P.mt=0;P.ex=P.x;P.ey=P.y;h.say=null;startPossessCS(h);shake=2}
function burst(){if(P.mode!=='host')return;P.mode='exit';P.mt=0;sfx.burst()}
function aimAngle(){if(ptr.seen&&!ptr.touch)return Math.atan2(ptr.y-P.y,ptr.x-P.x);const a=autoAim();return a?Math.atan2(a.y-5-P.y,a.x-P.x):P.fa}
const inArc=(dx,dy,a)=>{let d=Math.atan2(dy,dx)-a;d=Math.atan2(Math.sin(d),Math.cos(d));return Math.abs(d)<1.3};
function whip(){if(state!=='play'||P.mode!=='blob'||!UP.whip||P.wc>0)return;P.wc=1.1*cdm('whip');const a=aimAngle(),rng=82+P.R+22*(lv('whip')-1);P.whip={t:0,a};sfx.whip();shake=Math.max(shake,2);
 for(const h of hum){if(h.dead||h.grabbed)continue;const dx=h.x-P.x,dy=h.y-5-P.y;if(Math.hypot(dx,dy)>rng||!inArc(dx,dy,a)||!los(P.x,P.y,h.x,h.y-5))continue;
  h.stun=2.8;h.flee=3;h.thrown=true;h.vx=Math.cos(a)*230;h.vy=-140;blood(h.x,h.y-6,8,70)}
 for(const t of tur)if(!t.dead&&Math.hypot(t.x-P.x,t.y-P.y)<rng&&inArc(t.x-P.x,t.y-P.y,a))boomDrone(t)
 for(const gr of [...grates]){const d=grateDist(gr,P.x,P.y);if(d<rng&&inArc(gr.cx-P.x,gr.cy-P.y,a))hitGrate(gr,1.2,gr.cx,gr.cy)}
 for(const bb of bosses)if(!bb.dead&&!bb.broken&&Math.hypot(wd(bb.x,P.x),bb.y-P.y)<rng+bb.hw&&inArc(wd(bb.x,P.x),bb.y-P.y,a))dmgBoss(bb,1.5);for(const c of clones)if(Math.hypot(wd(c.x,P.x),c.y-P.y)<rng&&inArc(wd(c.x,P.x),c.y-P.y,a)){c.bio-=2;blood(c.x,c.y,14,80);if(c.bio<=0)c.dead=true}
 for(const c of CARS)if(c.flip<0&&Math.hypot(wd(c.x,P.x),22*T-8-P.y)<rng&&inArc(wd(c.x,P.x),22*T-8-P.y,a))flipCar(c);for(let k=1;k<=4;k++)dmgLandmark(P.x+Math.cos(a)*rng*k/4,P.y+Math.sin(a)*rng*k/4,1,4);for(let k=1;k<=5;k++)breakAt(P.x+Math.cos(a)*rng*k/5,P.y+Math.sin(a)*rng*k/5,12,1.2)}
function spit(){if(state!=='play'||P.mode!=='blob'||!UP.acid||P.xc>0)return;P.xc=2.5*cdm('acid');const a=aimAngle();sfx.spit();
 for(let i=0;i<12+6*(lv('acid')-1);i++){const aa=a+(Math.random()-.5)*.5,sp=230+Math.random()*120;globs.push({x:P.x+Math.cos(a)*P.R*.6,y:P.y+Math.sin(a)*P.R*.6,vx:Math.cos(aa)*sp,vy:Math.sin(aa)*sp-40,life:1.5})}}
function rip(h){stat('rips');if(h.t==='k'){hush(h);h.dead=true;h.grabbed=false;P.gr=null;P.gc=.3;blood(h.x,h.y-3,50,150);spillOrgans(h.x,h.y-3,h.dir,2);splat(h.x,h.y,5);sfx.thud();return}if(L.city&&h.t==='a')C.army++;h.dead=true;h.grabbed=false;shake=6;P.gr=null;P.gc=.3;blood(h.x,h.y-6,70,170);sfx.thud();noise(.35,.35,700,'lowpass');
 hush(h);const tm=Object.assign({},h,{vx:0,wt:0,grabbed:false,thrown:false,flee:0,say:null}),own={fed:false};for(const[pt,sd]of[['top',1],['bot',-1]])gibs.push({x:h.x,y:h.y-(pt==='top'?8:0),vx:sd*(60+Math.random()*50)*(Math.random()<.5?1:-1),vy:-110-Math.random()*80,rot:0,vr:(Math.random()-.5)*14,part:pt,dir:h.dir,tm,own,rest:false,age:0,held:false,spurt:2.5});
 gutRope(gibs[gibs.length-2],gibs[gibs.length-1]);spillOrgans(h.x,h.y-7,h.dir,4+(Math.random()*3|0));boneShards(h.x,h.y-7,10);splat(h.x,h.y-4,7);
 if(gibs.length>70)gibs.splice(0,gibs.length-70)}
function eatGib(b){const i=gibs.indexOf(b);if(i<0)return;if(b.part==='organ')stat('organs');gibs.splice(i,1);if(P.gr&&P.gr.gib===b){P.gr=null;P.gc=.25}
 P.bio=P.bio+1+(P.frz>0?1:0);P.pulse=1;shake=Math.max(shake,2);blood(b.x,b.y,24,100);sfx.eat();
 if(b.part==='cocoon'){P.bio+=2;msg='STORED FOOD · +3 BIOMASS';msgT=1.2}
 if(b.own&&!b.own.fed){b.own.fed=true;eaten++;total++;FS.eaten++;infectEat();dnaGain(b.tm.t==='a'?2:1);if(!L.city&&!L.arena&&fed()===need()){msg='HATCH UNLOCKED';msgT=2.4;sfx.clear()}}}
function melt(h){sparks(h.x,h.y-5,16,'#9cff5a');kill(h,true);sfx.sizzle()}
function syncBtns(){const pb=document.getElementById('bPerk');if(pb)pb.hidden=!(L&&L.city)}
function openUpgrade(){if(P.gr)endGrab();GI.mouse=GI.key=GI.btn=false;
 const pool=Object.keys(DEF);for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}
 let opts=pool.slice(0,3);if(lvi===0&&!UP.vortex&&!UP.whip&&!UP.acid)opts=['vortex','whip','acid'];
 if(!opts.length){chamber.used=true;return}UPG={opts,hov:-1,pick:-1,t:0};state='upgrade';sfx.chime()}
const CW=130,CG=14,CY=28,CH=238;
function cardX(i){const n=UPG.opts.length;return(W-(n*CW+(n-1)*CG))/2+i*(CW+CG)}
function cardAt(x,y){if(!UPG)return-1;for(let i=0;i<UPG.opts.length;i++){const cx=cardX(i);if(x>=cx&&x<=cx+CW&&y>=CY&&y<=CY+CH)return i}return-1}
function pickCard(i){if(!UPG||UPG.pick>=0||i<0||i>=UPG.opts.length)return;UPG.pick=i;UPG.t=0;sfx.inject()}
function applyUp(k){UP[k]++;if(k==='hide'){P.max+=4;P.bio+=2}syncBtns();chamber.used=true;P.pulse=1;
 msg='ACQUIRED · '+DEF[k].n+(UP[k]>1?' LV '+UP[k]:'');msgT=2.6;for(let i=0;i<30;i++){const a=Math.random()*6.28,s=Math.random()*120;parts.push({x:P.x,y:P.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:.8,c:DEF[k].c,sz:1,st:0})}}
function reach(x0,y0,x1,y1,max){let dx=x1-x0,dy=y1-y0;const d=Math.hypot(dx,dy);if(d<.01)return{x:x0,y:y0};const m=Math.min(d,max);dx/=d;dy/=d;let l=0;
 while(l<m&&!solidAt(x0+dx*Math.min(m,l+1),y0+dy*Math.min(m,l+1)))l=Math.min(m,l+1);return{x:x0+dx*l,y:y0+dy*l}}
function endGrab(){const G=P.gr;P.gr=null;P.gc=.2;if(G&&G.ob){throwObj(G);return}if(G&&G.gib){const b=G.gib,s=Math.min(430,Math.hypot(G.vx,G.vy)),a=Math.atan2(G.vy,G.vx);b.held=false;b.rest=false;b.vx=Math.cos(a)*s;b.vy=Math.sin(a)*s;b.vr=(Math.random()-.5)*16;return}if(!G||!G.h||G.h.dead)return;sparedCheck(G,G.h);const h=G.h,s=Math.min(430+120*UP.tendon,Math.hypot(G.vx,G.vy)),a=Math.atan2(G.vy,G.vx);
 h.grabbed=false;h.thrown=true;h.vx=Math.cos(a)*s;h.vy=Math.sin(a)*s;h.stun=Math.max(h.stun,1);h.flee=3;
 for(let i=0;i<16&&boxHit(h.x,h.y,2.5,5.5);i++){const d=Math.hypot(P.x-h.x,P.y-h.y)||1;h.x+=(P.x-h.x)/d;h.y+=(P.y-h.y)/d}}
const NB=[[1,0],[-1,0],[0,1],[0,-1]];
function bfs(sx,sy,maxD){const N=COLS*ROWS,D=new Int16Array(N).fill(-1),Pv=new Int16Array(N).fill(-1),q=[sx+sy*COLS];D[q[0]]=0;
 for(let qi=0;qi<q.length;qi++){const c=q[qi],cx=c%COLS,cy=c/COLS|0;if(D[c]>=maxD)continue;
  for(const[dx,dy]of NB){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=COLS||ny>=ROWS)continue;const n=nx+ny*COLS;if(D[n]>=0||solid(nx,ny))continue;D[n]=D[c]+1;Pv[n]=c;q.push(n)}}return{D,Pv,q}}
function pathTo(gx,gy){const sx=Math.floor(P.x/T),sy=Math.floor(P.y/T),s0=sx+sy*COLS,B=bfs(sx,sy,20+5*UP.reach);let tx=Math.floor(gx/T),ty=Math.floor(gy/T),t=tx+ty*COLS,exact=true;
 if(tx<0||ty<0||tx>=COLS||ty>=ROWS||B.D[t]<0){exact=false;let bd=1e9;for(const c of B.q){const d=Math.hypot((c%COLS+.5)*T-gx,((c/COLS|0)+.5)*T-gy);if(d<bd){bd=d;t=c}}}
 const raw=[];for(let c=t;c>=0&&c!==s0;c=B.Pv[c])raw.push({x:(c%COLS+.5)*T,y:((c/COLS|0)+.5)*T});raw.reverse();
 const last=raw.length?raw[raw.length-1]:{x:P.x,y:P.y};
 if(exact){if(raw.length)raw[raw.length-1]={x:gx,y:gy};else raw.push({x:gx,y:gy})}else{const e=reach(last.x,last.y,gx,gy,40);if(Math.hypot(e.x-last.x,e.y-last.y)>1)raw.push(e)}
 const pts=[{x:P.x,y:P.y},...raw],out=[pts[0]];let i=0;
 while(i<pts.length-1){let j=pts.length-1;while(j>i+1&&!los(pts[i].x,pts[i].y,pts[j].x,pts[j].y))j--;out.push(pts[j]);i=j}return out}
function plen(p){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);return L}
function along(p,d){for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],s=Math.hypot(b.x-a.x,b.y-a.y);if(d<=s||i===p.length-1){const k=s?Math.max(0,Math.min(1,d/s)):0;return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k}}d-=s}return{x:p[0].x,y:p[0].y}}
function cut(p,d){const out=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],s=Math.hypot(b.x-a.x,b.y-a.y);if(d<=s){const k=s?d/s:0;out.push({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k});return out}out.push(b);d-=s}return out}
function autoAim(){const B=bfs(Math.floor(P.x/T),Math.floor(P.y/T),17+5*UP.reach);let b=null,bs=1e9;
 for(const h of hum){if(h.dead||h.grabbed)continue;const tx=Math.floor(h.x/T),ty=Math.floor((h.y-4)/T);if(tx<0||ty<0||tx>=COLS||ty>=ROWS)continue;const d=B.D[tx+ty*COLS];if(d>=0&&d<bs){bs=d;b=h}}return b}
function updGrab(dt){const held=GI.mouse||GI.key||GI.btn||!!(P.gr&&P.gr.auto&&P.gr.h&&!P.gr.h.dead);
 if(held&&!P.gr&&P.gc<=0){P.gr={x:P.x,y:P.y,vx:0,vy:0,h:null,len:0,lim:200+60*UP.reach,path:[{x:P.x,y:P.y}]};sfx.grab()}else if(!held&&P.gr&&!P.rip)endGrab();
 const G=P.gr;if(!G)return;if(G.gt){grateYank(G,dt);return}if(G.dr){doorYank(G,dt);return}const ox=G.x,oy=G.y;let tx=ptr.x,ty=ptr.y;
 if(!ptr.seen||ptr.touch){if(G.h){tx=P.x;ty=P.y}else{const a=autoAim(),ng=a?null:nearGrate(P.x,P.y,150);if(a){tx=a.x;ty=a.y-5}else if(ng){tx=ng.cx;ty=ng.cy}else{tx=P.x;ty=P.y-60}}}
 if((G.amb||G.reel)&&G.h){tx=P.x;ty=P.y}const path=pathTo(tx,ty),L=plen(path);
 const goal=Math.min(L,G.lim),spd=((G.h||G.gib||G.ob)?((G.amb||G.reel)?600:340*(1+.3*UP.tendon)*(G.ob&&G.ob.heavy?.6:1)):720)*(P.slow>0?.6:1);G.len+=Math.sign(goal-G.len)*Math.min(Math.abs(goal-G.len),spd*dt);
 G.path=cut(path,G.len);const tip=G.path[G.path.length-1];G.x=tip.x;G.y=tip.y;
 if(dt>0){const vx=(G.x-ox)/dt,vy=(G.y-oy)/dt;if(Math.hypot(vx,vy)<650){G.vx=vx;G.vy=vy}}
 if(grateLatch(G,tx,ty))return;
 if(L.city&&!G.h&&!G.gib){const c=carAt(G.x,G.y,2);if(c){flipCar(c);P.gr=null;P.gc=.4;return}}
 if(!G.h&&!G.gib&&!G.ob)for(const b of gibs){if(b.held||b.age<.3)continue;if(Math.hypot(b.x-G.x,b.y-G.y)<7){G.gib=b;b.held=true;b.rest=false;sfx.latch();break}}
 if(!G.h&&!G.gib&&!G.ob)for(const h of hum){if(h.dead||h.grabbed)continue;if(Math.abs(h.x-G.x)<5&&G.y>h.y-16&&G.y<h.y+6){h.grabbed=true;h.thrown=false;G.h=h;if(ambushTry(h,G))sfx.latch();else{sfx.scream();sfx.latch();plead(h,true);heat(6,h.x,h.y)}break}}
 if(!G.h&&!G.gib&&!G.ob&&objLatch(G))return;
 if(G.ob)holdObj(G,dt);
 {const v=dt>0&&G.px!=null?Math.hypot(ptr.x-G.px,ptr.y-G.py)/dt:0;G.px=ptr.x;G.py=ptr.y;G.sv=(G.sv||0)+(v-(G.sv||0))*.3;if(G.h&&ptr.seen&&!ptr.touch)G.strain=Math.max(0,(G.strain||0)+(G.sv>300?dt:-dt*.6))}
 if(G.h&&!P.rip&&(GI.both||K.c||GI.rip||G.strain>.3)){P.rip={h:G.h,t:0};sfx.latch();GI.rip=false}
 if(G.gib){const b=G.gib;b.x=G.x;b.y=G.y;b.vx=G.vx;b.vy=G.vy;b.rot+=dt*3;if(Math.hypot(b.x-P.x,b.y-P.y)<P.R+3||G.len<2)eatGib(b)}
 if(G.h){const h=G.h;h.x=G.x;h.y=G.y+4;h.vx=h.vy=0;if(Math.hypot(h.x-P.x,h.y-4-P.y)<P.R+2||G.len<2)eat(h)}
 if(G.h&&!G.h.dead&&P.gr===G&&dt>0){const h=G.h,rv=Math.hypot(G.x-ox,G.y-oy)/dt;G.smc=(G.smc||0)-dt;
  if(rv>1){G.ux=(G.x-ox)/(rv*dt);G.uy=(G.y-oy)/(rv*dt)}G.hv=Math.max(rv,(G.hv||0)*Math.pow(.02,dt));
  if((h.hp??3)<3&&Math.random()<dt*8)parts.push({x:h.x,y:h.y-4,vx:0,vy:20,life:1,c:BC[0],sz:1,st:1});
  if(G.smc<=0&&G.hv>170&&G.ux!=null){const ux=G.ux,uy=G.uy;
   for(const t of tur)if(!t.dead&&Math.hypot(t.x-h.x,t.y-h.y+5)<10){boomDrone(t);G.smc=.2}
   if(boxHit(h.x+ux*4,h.y-5+uy*4,3,7)){worldHit(h.x+ux*7,h.y-5+uy*7,1.3,10);smash(h,ux,uy,G,false)}
   else if(bossNear(h.x+ux*4,h.y-5+uy*4,4)){dmgBoss(bossNear(h.x+ux*4,h.y-5+uy*4,4),2,h.x,h.y-5);smash(h,ux,uy,G,false)}
   else for(const o of hum){if(o===h||o.dead||o.grabbed||o===P.host)continue;if(Math.abs(o.x-h.x)<7&&Math.abs(o.y-h.y)<12){o.stun=2.6;o.flee=3;o.thrown=true;o.vx=ux*G.hv*.6;o.vy=-100+uy*80;blood(o.x,o.y-6,10,70);smash(h,ux,uy,G,true);break}}}}}
function smash(h,ux,uy,G,soft){h.hp=(h.hp??3)-1;G.smc=.28;G.hv=0;const cx=h.x+ux*5,cy=h.y-5+uy*6;
 for(let i=0;i<30;i++){const a=Math.atan2(-uy,-ux)+(Math.random()-.5)*2.6,s=40+Math.random()*120;parts.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.8,c:BC[i%4],sz:Math.random()<.4?2:1,st:1})}
 if(!soft&&META.gore){sg.fillStyle='rgba(120,8,24,.85)';for(let i=0;i<8;i++){sg.beginPath();sg.arc(cx+ux*3+(Math.random()-.5)*9,cy+uy*3+(Math.random()-.5)*9,1+Math.random()*2.4,0,7);sg.fill()}}
 shake=Math.max(shake,4);sfx.thud();noise(.12,.3,900,'bandpass');if(h.hp<=0)rip(h)}
