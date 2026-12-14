// ---------- cinematics: slow-motion kill cams, boss entrances, newspapers between floors ----------
let ZOOM={z:1,fx:0,fy:0,c:0},SLOMO=null,SLOCD=0,BI=null,PAPER=null,SNAP=null;
// the world transform for one wrap copy, zooming around ZOOM's focus when it is active
function camTransform(k,sx,sy){const z=ZOOM.z;if(z<=1.001){g.setTransform(1,0,0,1,sx-Math.round(camX)+k*WW,sy);return}
 const fsx=wd(ZOOM.fx,camX),fsy=ZOOM.fy,tx=fsx+(W/2-fsx)*ZOOM.c,ty=fsy+(H/2-fsy)*ZOOM.c;g.setTransform(z,0,0,z,sx+tx-z*(camX+fsx)+z*k*WW,sy+ty-z*fsy)}
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
// ---------- slow motion ----------
function slomo(x,y,label){if(META.slomo===false||MP.mode||SLOCD>0||state!=='play'||SLOMO)return;SLOMO={t:0,T:1.5,x,y,label:label||''};SLOCD=7;if(ac)sfx.thump();padRumble(.6,.3)}
function slomoK(){if(!SLOMO)return 0;const t=SLOMO.t;return ease(t/.15)*ease((SLOMO.T-t)/.4)}
function tickCine(raw){SLOCD-=raw;if(SLOMO){SLOMO.t+=raw;if(SLOMO.t>=SLOMO.T||state!=='play'){SLOMO=null;if(!BI)ZOOM.z=1}else{const e=slomoK();ZOOM.z=1+.6*e;ZOOM.fx=SLOMO.x;ZOOM.fy=SLOMO.y;ZOOM.c=.55*e}}}
const slowK=()=>SLOMO?1-.82*slomoK():1;
function drawSlomo(){if(!SLOMO)return;const e=slomoK(),bh=Math.round(22*e);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 g.fillStyle='rgba(120,0,16,'+(.18*e)+')';g.fillRect(0,bh,W,H-bh*2);if(SLOMO.label&&e>.5){g.globalAlpha=Math.min(1,(e-.5)*2);txt(SLOMO.label,W-14,H-bh-26,'#ffdfd0',22,'right','Teko,sans-serif');g.fillStyle='#c42a3a';g.fillRect(W-14-SLOMO.label.length*8,H-bh-6,SLOMO.label.length*8,2);g.globalAlpha=1}}
// ---------- boss entrances ----------
const BINTRO={warden:'Head of Security. Nineteen years without a breach.',mech:'Two tons of riot armor. The pilot volunteered.',subj:'The first one. They told you it died in the tanks.',
 tank:'The army has arrived.',robot:'Built for a war that never came. Until you.'};
function bossEntrance(b){if(MP.mode||state!=='play'||!b||b.intro)return;b.intro=true;if(P.gr)endGrab();GI.mouse=GI.key=GI.btn=false;BI={b,t:0};state='bossintro';if(ac)sfx.horn();if(lvi>=0)pa(b.k==='subj'?'Warning. Bioreactor containment failure.':b.k==='warden'?'The Warden is on the floor. Stand clear.':b.k==='mech'?'Armory mech deployed.':'Heavy units inbound.')}
function updBossIntro(dt){const B=BI;if(!B){state='play';return}B.t+=dt;const b=B.b;
 if(L.city||WW>W){let tx=b.x-W/2;if(!L.wrap)tx=Math.max(0,Math.min(WW-W,tx));else if(tx-camX>WW/2)camX+=WW;else if(camX-tx>WW/2)camX-=WW;camX+=(tx-camX)*Math.min(1,dt*4)}
 const e=ease(B.t/.7)*ease((3.4-B.t)/.5);ZOOM.z=1+.5*e;ZOOM.fx=b.x;ZOOM.fy=b.y-(b.k==='subj'?0:b.hh*.4);ZOOM.c=.6*e;
 if(B.t>.9&&!B.roar){B.roar=1;shake=7;if(ac)sfx.roar();b.flash=.2}if(B.t>=3.4)endBossIntro()}
function endBossIntro(){BI=null;ZOOM.z=1;state='play'}
function skipBossIntro(){if(BI&&BI.t>.6)BI.t=Math.max(BI.t,3)}
function drawBossIntro(){const B=BI;if(!B)return;const t=B.t,e=ease(t/.5)*ease((3.4-t)/.4),bh=Math.round(30*e);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 const n=BDEF[B.b.k].n,s=BINTRO[B.b.k]||'',k=ease((t-.8)/.35)*ease((3.4-t)/.4),x=-220+k*240,y=H-bh-74;
 g.save();g.globalAlpha=Math.min(1,k*1.4);g.fillStyle='rgba(60,0,10,.85)';g.beginPath();g.moveTo(x,y);g.lineTo(x+250,y);g.lineTo(x+236,y+52);g.lineTo(x,y+52);g.fill();g.fillStyle='#c42a3a';g.fillRect(x,y+50,236,2);
 txt('BOSS',x+16,y+4,'#ff8f9b',9,'left');txt(n,x+14,y+6,'#fff0e8',36,'left','Teko,sans-serif');txt(s,x+16,y+40,'#d9b0a8',8,'left');g.restore();
 if(t>.8)txt('CLICK OR ANY KEY TO SKIP',W/2,H-bh+6,'rgba(255,255,255,.4)',8)}
// ---------- newspapers ----------
function newsSnap(){try{const c=mkc(150,84),x=c.getContext('2d');x.drawImage(cv,W/2-110,H/2-62,220,124,0,0,150,84);const d=x.getImageData(0,0,150,84),p=d.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 for(let i=0;i<p.length;i+=4){const px=(i/4)%150,py=(i/4/150)|0,v=(p[i]*.3+p[i+1]*.55+p[i+2]*.15)*1.6+12,th=(B[(py%4)*4+px%4]+.5)*16;const o=v>th?232:28;p[i]=o;p[i+1]=o-6;p[i+2]=o-20}x.putImageData(d,0,0);SNAP=c}catch(e){SNAP=null}}
const CORP='HALLORAN INSTITUTE';
function headline(){const f=FS,n=Math.max(1,f.eaten+f.kills),fl=(L.name||'').split(' · ')[1]||'LOWER LEVELS',Fl=fl.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
 const opts=[];
 if(f.boss)opts.push([9,f.boss+' DEAD',`"It ate him," says survivor · ${CORP} silent on ${Fl} incident`]);
 if(f.pops>=2)opts.push([8,'STAFF "BURST LIKE BALLOONS"',`Witnesses describe ${f.pops} workers swelling until they exploded`]);
 if(f.zap>=2)opts.push([8,`ELECTRICAL "ACCIDENT" KILLS ${f.zap}`,'Live cables found in flooded corridors · power company not consulted']);
 if(f.booms>=2)opts.push([7,'EXPLOSIONS ROCK RESEARCH SITE',`Neighbours report blasts beneath ${CORP} · "industrial solvents," says spokesman`]);
 if(f.flood)opts.push([6,'SECRET LAB LEVEL FLOODS',`Burst water mains on ${Fl} · staff trapped below waterline`]);
 if(f.lights>=4)opts.push([6,'BLACKOUT AT '+CORP,'Workers describe "something in the dark that breathes"']);
 if(f.amb>=3)opts.push([7,'STAFF VANISHING WITHOUT A SOUND',`${f.amb} workers taken "from above," insiders claim · ceilings to be inspected`]);
 if(f.coc>=2)opts.push([7,'BODIES FOUND WRAPPED IN FLESH',`Investigators baffled by "cocoons" on ${Fl} · some still moving`]);
 if(f.tanks>=2)opts.push([6,'MORE SPECIMENS LOOSE?','Shattered containment tanks found on '+Fl]);
 if(f.alarm>=2)opts.push([5,'LOCKDOWN AT '+CORP,'Officials deny reports of an "escaped specimen" · search teams missing']);
 if(f.alarm===0&&n>=3)opts.push([5,'ROUTINE DAY AT '+CORP,`Spokesman: "Nothing unusual." Staff count on ${Fl} "under review"`]);
 if(f.rips>=3)opts.push([6,'WORKERS TORN IN HALF',`Coroner: "Like something pulled them apart with its hands"`]);
 opts.push([1,`${n} MISSING FROM ${CORP}`,`Families demand answers after another night on ${Fl}`]);
 opts.sort((a,b)=>b[0]-a[0]);return opts[0]}
function showNews(cb){if(MP.mode||L.custom||L.arena||L.tut||L.set||L.hunt||L.city||META.news===false){cb();return}const[,h,s]=headline();
 PAPER={t:0,cb,h,s,no:4800+lvi*3+(RUN.ngp||0)*100,snap:SNAP,cap:(L.name||'').split(' · ')[0]+' · security footage, still frame'};state='news';if(ac)sfx.whoosh()}
function updNews(dt){if(!PAPER){state='play';return}PAPER.t+=dt;if(PAPER.t>11)finishNews()}
function newsAny(){if(PAPER&&PAPER.t>1)finishNews()}
function finishNews(){const p=PAPER;PAPER=null;state='play';if(p&&p.cb)p.cb()}
function wrapLines(s,maxw,sz,font){g.font=sz+'px '+font;const words=s.split(' '),out=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(g.measureText(t).width>maxw&&cur){out.push(cur);cur=w}else cur=t}if(cur)out.push(cur);return out}
function drawNews(){const p=PAPER;if(!p)return;g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(0,0,0,'+Math.min(.78,p.t*1.4)+')';g.fillRect(0,0,W,H);
 const k=ease(p.t/.85),sc=.06+.94*k,rot=(1-k)*Math.PI*5,pw=320,ph=230;g.save();g.translate(W/2,H/2);g.rotate(rot);g.scale(sc,sc);g.translate(-pw/2,-ph/2);
 g.fillStyle='#e9e0c9';g.fillRect(0,0,pw,ph);g.fillStyle='rgba(120,90,40,.08)';for(let i=0;i<70;i++)g.fillRect(hash(i,3)*pw,hash(i,5)*ph,1+hash(i,7)*3,1);
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(pw,4,3,ph);g.fillRect(4,ph,pw,3);
 g.fillStyle='#1a1612';g.font='26px Teko,sans-serif';g.textAlign='center';g.textBaseline='top';g.fillText('THE ASHFORD COURIER',pw/2,4);g.fillRect(10,30,pw-20,1.5);g.fillRect(10,33,pw-20,.6);
 g.font='7px "Share Tech Mono",monospace';g.textAlign='left';g.fillText('NIGHT EDITION · NO. '+p.no,12,36);g.textAlign='right';g.fillText('25¢',pw-12,36);
 g.textAlign='left';const lines=wrapLines(p.h,pw-24,30,'Teko,sans-serif');g.font='30px Teko,sans-serif';lines.slice(0,2).forEach((l,i)=>g.fillText(l,12,44+i*26));
 const y0=48+Math.min(2,lines.length)*26;g.font='9px "Share Tech Mono",monospace';wrapLines(p.s,pw-24,9,'"Share Tech Mono",monospace').slice(0,2).forEach((l,i)=>{g.font='9px "Share Tech Mono",monospace';g.fillStyle='#3a322a';g.fillText(l,12,y0+i*11)});
 const py=y0+26;if(p.snap){g.drawImage(p.snap,12,py,150,84);g.strokeStyle='#1a1612';g.lineWidth=1;g.strokeRect(12.5,py+.5,149,83)}else{g.fillStyle='#2a2622';g.fillRect(12,py,150,84)}
 g.fillStyle='#3a322a';g.font='6px "Share Tech Mono",monospace';g.fillText(p.cap,12,py+87);
 for(let c=0;c<2;c++)for(let i=0;i<13;i++){const lw=60-(hash(i,c)*14|0);g.fillStyle='rgba(40,34,28,.55)';g.fillRect(172+c*70,py+i*7,i===12?lw*.5:lw,2)}
 g.restore();if(p.t>1.2)txt('CLICK OR PRESS ANY KEY TO CONTINUE',W/2,H-16,'rgba(255,230,220,'+(.5+.3*Math.sin(time*4))+')',9)}
// big kills get the kill cam
{const _bp=burstPerson;burstPerson=function(h){const x=h.x,y=h.y;FS.pops++;_bp(h);slomo(x,y-6,'OVERPRESSURE')}}
{const _r=rip;rip=function(h){const x=h.x,y=h.y,dog=h.t==='k';FS.rips++;_r(h);if(!dog&&Math.random()<.3)slomo(x,y-6,'TORN IN HALF')}}
