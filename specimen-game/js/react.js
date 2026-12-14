// ---------- staff reactions: tendrils, bodies, first sight ----------
// Every few tenths of a second each person looks around. If they spot your
// tentacle reaching for someone, a body (a corpse, a torn-off half, spilled
// organs) or the blood where somebody was eaten, they say something in a speech
// bubble (staff call the dead by name) and then react:
//  scientists, hazmat staff and civilians run (some freeze in shock first) and
//  their screams alert nearby guards; guards and soldiers fight: they shoot at
//  the tentacle (a hit makes it let go) or go check the body and stand watch;
//  flamethrower troopers torch the tentacle; dogs growl and go sniff it out.
// Killed staff now leave a corpse other staff can find (and you can still eat).
let RID=0,MARKS=[];
const NAMES={s:['Reyes','Okafor','Lindqvist','Patel','Moreau','Chen','Albright','Nakamura','Vance','Kowalski','Haddad','Brennan'],g:['Miller','Ortiz','Brooks','Haynes','Dunn','Price','Walsh','Becker','Tran','Hale'],
 a:['Kane','Ruiz','Fischer','Doyle','Mbeki','Novak','Grant','Silva','Park','Olsen'],c:['Sam','Maria','Jonah','Priya','Theo','Lena','Marcus','Ava','Diego','Nora','Eli','Rosa'],x:['Vrekk','Sulo','Tekka','Ohra','Zhem']};
const pick=a=>a[Math.random()*a.length|0];
function nameFor(h){if(h.alien)return pick(NAMES.x);const t=h.t;if(t==='s'||t==='z')return'Dr. '+pick(NAMES.s);if(t==='g')return'Officer '+pick(NAMES.g);if(t==='a')return'Private '+pick(NAMES.a);if(t==='f')return'Corporal '+pick(NAMES.a);if(t==='k')return pick(['Rex','Bruno','Kaiser','Duke']);return pick(NAMES.c)}
const RL={
 cocoon:{s:['Is that... is that {n} in there?!','It\'s still MOVING in there!','Oh god, it\'s keeping us for later!','{n}?! Can you hear me?!'],g:['We\'ve got a... pod. With {n} in it.','It\'s storing them. Like food.','Cut {n} out of that thing!'],a:['Biological growth with a body inside!','It\'s nesting! Burn the nest!'],f:['Burn the pod. {n} is already gone.'],k:['*whines at the pod*'],x:['It keeps {n} for later!']},
 tendril:{s:['What is THAT?!','Something\'s in the vents!','It\'s moving... it\'s MOVING!','Did you see that?!','Get away from it!','It\'s reaching for us!','Oh god, oh god, oh god!'],
  g:['Contact! It\'s in the walls!','Movement! Light it up!','What the hell is that?!','Shoot the tentacle!','Hostile in the vents!'],a:['Tendril contact! Open fire!','Cut it off! Cut it off!','It\'s reaching through the wall!','Hostile appendage! Engage!'],
  f:['Burn it back!','Torch that thing!','Get the fire on it!'],k:['*growls*','*snarls*'],x:['Vrekk! The reaching flesh!','Krah! It reaches!']},
 body:{s:['Is that... {n}?!','No... not {n}...','It got {n}! It\'s here!','Somebody help! {n} is dead!','I\'m not dying down here!','{n}... your face...'],
  g:['Man down! Man down!','{n} is down! Find it!','Command, we have a casualty!','Stay sharp. It\'s close.','Who did this to {n}?!'],a:['Casualty! Eyes open!','{n}\'s down! Sweep the area!','It\'s picking us off!'],
  f:['They got {n}. Burn this whole floor!','{n}... I\'ll burn it for you.'],k:['*whines*','*sniffs the body*'],x:['{n}! No! The star-eater was here!']},
 gib:{s:['{n} just... BURST!','It blew {n} apart!','It tore {n} in half!','Oh god, {n}... in pieces...','What could DO that?!','Are those... organs?!'],g:['It ripped {n} apart! Weapons free!','Jesus... what is this?!'],a:['{n} is in pieces! Lock it down!','Nothing human did this!'],f:['It shredded {n}! Burn it!'],k:['*whimpers*'],x:['{n}... torn open!']},
 blood:{s:['Where\'s {n}? There\'s only blood...','{n} was just here...','It ate them. It ATE them!'],g:['Blood trail. {n}\'s gone. Stay sharp.','{n}, report! ...{n}?'],a:['No body, just blood. It\'s eating us!','Lost contact with {n}!'],f:['It ate {n}. Burn everything.'],k:['*sniffs the blood*'],x:['Only blood... {n}...']},
 see:{s:['IT\'S HERE!','RUN!','Monster! MONSTER!'],g:['There it is! Fire!','Contact front!','Open fire!'],a:['Target sighted! Light it up!','Hostile! Engage!'],f:['Burn, freak!','Come here and burn!'],k:['*barks*'],x:['The star-eater!']}};
const rset=(k,h)=>{const s=RL[k];return s[h.alien?'x':(h.t==='z'||h.t==='c')?'s':h.t]||s.s};
function markDeath(h,kind){const m={id:++RID,x:h.x,y:h.y-3,k:kind,nm:h.nm||'him',t:0};MARKS.push(m);if(MARKS.length>40)MARKS.shift();return m}
function addCorpse(h){const tm=Object.assign({},h,{vx:0,wt:0,grabbed:false,thrown:false,flee:0,say:null,stun:0});
 gibs.push({x:h.x,y:h.y-3,vx:h.vx*.4,vy:Math.min(0,h.vy)-40,rot:0,vr:(Math.random()<.5?-1:1)*5,part:'corpse',dir:h.dir||1,tm,own:{fed:false},rest:false,age:0,held:false,spurt:1.2,vic:h.nm||'him',rid:++RID});if(gibs.length>70)gibs.splice(0,gibs.length-70)}
function drawCorpse(b){g.save();g.translate(b.x,b.y-2.5);g.rotate(b.rot);g.scale(b.dir,1);g.translate(0,11);drawPerson(b.tm,'all',{});g.restore();
 if(b.rest&&META.gore){g.fillStyle='rgba(110,6,20,.7)';g.beginPath();g.ellipse(b.x,b.y+.5,9,1.6,0,0,7);g.fill()}}
// one spoken reaction at a time, and only when nobody is already talking
function sayReact(h,line){h.say={s:line,t:0,d:1.2+line.length*.05,r:1};h.sayT=h.say.d+2.5;
 if(h.t==='k'){if(ac)sfx.bark();return}if(ac&&'szc'.includes(h.t))sfx.whimper(h.fem);
 try{if(VOX.on&&typeof speechSynthesis!=='undefined'&&!speechSynthesis.speaking&&Math.random()<.55&&!line.startsWith('*'))speak(h,line)}catch(e){}}
const reactBubbles=()=>hum.reduce((n,o)=>n+(o.say&&o.say.r&&!o.dead?1:0),0);
function react(h,dt,tp,vis,d,dx){if(h.stun>0||h.thrown||h.inf||h.thrall>0||h.hunterMe)return;h.rt=(h.rt||Math.random()*.3)-dt;h.sawT=Math.max(0,(h.sawT||0)-dt);if(h.tt>0)h.tt-=dt;if(h.inv){h.inv.t-=dt;if(h.inv.t<=0)h.inv=null}
 // first sight of the creature itself
 if(vis&&h.sawT<=0&&d<(h.t==='a'?240:180)*sightK()&&los(h.x,h.y-5,tp.x,tp.y)&&(h.alert>0||h.flee>0||Math.sign(dx)===h.dir)){h.sawT=10;heat(12,tp.x,tp.y);if(!(h.sayT>0)&&reactBubbles()<4)sayReact(h,pick(rset('see',h)))}
 if(h.rt>0)return;h.rt=.25+Math.random()*.15;const ey=h.y-6;
 // the tentacle reaching around
 const G=P.gr;if(G&&G.path&&G.path.length&&G.h!==h){const pts=G.path;let hit=null;for(let i=pts.length-1;i>=0;i-=3){const p=pts[i];if(Math.abs(wd(p.x,h.x))<120&&Math.abs(p.y-ey)<70&&los(h.x,ey,p.x,p.y)){hit=p;break}}
  if(hit&&!(h.seenT>0)){h.seenT=6;startle(h,'tendril',hit.x,hit.y,null);return}}
 if(h.seenT>0)h.seenT-=.3;
 // bodies, halves, organs and blood where someone was eaten
 if(!h.seenB)h.seenB=new Set();for(const b of gibs){if(b.held)continue;const id=b.rid||(b.rid=++RID);if(h.seenB.has(id))continue;if(Math.abs(wd(b.x,h.x))>120||Math.abs(b.y-ey)>60)continue;if(!los(h.x,ey,b.x,b.y-2))continue;
  h.seenB.add(id);for(const o of gibs)if(o!==b&&Math.hypot(o.x-b.x,o.y-b.y)<40)h.seenB.add(o.rid||(o.rid=++RID));startle(h,b.part==='corpse'?'body':b.part==='cocoon'?'cocoon':'gib',b.x,b.y,b.vic||(b.tm&&b.tm.nm)||'him');return}
 for(const m of MARKS){if(h.seenB.has(m.id))continue;if(Math.abs(wd(m.x,h.x))>110||Math.abs(m.y-ey)>50)continue;if(!los(h.x,ey,m.x,m.y))continue;h.seenB.add(m.id);if(m.k==='blood'){startle(h,'blood',m.x,m.y,m.nm);return}}}
function startle(h,k,x,y,nm){heat(k==='body'||k==='cocoon'?18:k==='tendril'?14:k==='gib'?16:8,x,y);if(k==='body'&&Math.random()<.5)radio(pick(RADIO.body));const line=pick(rset(k,h)).replace(/\{n\}/g,nm||'him');if(!(h.sayT>0)&&(reactBubbles()<4||((h.t==='g'||h.t==='a')&&reactBubbles()<7)))sayReact(h,line);const away=wd(h.x,x)>=0?1:-1;
 if(h.t==='s'||h.t==='c'||h.t==='z'){if(Math.random()<.25&&k!=='tendril'){h.stun=.9;h.flee=4}else h.flee=3.5;h.dir=away;for(const o of hum)if('gafk'.includes(o.t)&&!o.dead&&o!==P.host&&Math.hypot(wd(o.x,h.x),o.y-h.y)<200){o.alert=Math.max(o.alert,3);if(!o.inv)o.inv={x,y,t:8}}}
 else if(h.t==='k'){h.alert=4;h.inv={x,y,t:6};h.dir=-away}
 else{h.alert=Math.max(h.alert,4);h.dir=-away;if(k==='tendril')h.tt=3;else h.inv={x,y,t:9};for(const o of hum)if((o.t==='g'||o.t==='a')&&o!==h&&!o.dead&&o!==P.host&&Math.hypot(wd(o.x,h.x),o.y-h.y)<220){o.alert=Math.max(o.alert,3);if(!o.inv)o.inv={x,y,t:8}}}}
// guards and soldiers: shoot the tentacle, or walk to the body and stand watch. Returns true when it took over this frame.
function fightReact(h,dt,ledge,noShoot){const G=P.gr;if(!noShoot&&h.tt>0&&G&&G.path&&G.path.length){let tgt=null;for(let i=G.path.length-1;i>=0;i-=2){const p=G.path[i];if(Math.abs(wd(p.x,h.x))<160&&los(h.x,h.y-5,p.x,p.y)){tgt=p;break}}
  if(tgt){h.dir=wd(tgt.x,h.x)>0?1:-1;h.vx=0;h.cd-=dt;if(h.cd<=0){shoot(h.x+h.dir*6,h.y-4,h.t==='a'?260:225,{x:tgt.x,y:tgt.y},false);bul[bul.length-1].tt=1;h.flash=.07;h.cd=h.t==='a'?.45:.75}return true}}
 if(h.inv){const ddx=wd(h.inv.x,h.x);if(Math.abs(ddx)>14){h.dir=ddx>0?1:-1;h.vx=ledge?0:h.dir*40}else{h.vx=0;if((time*.8+h.x)%2<.03)h.dir*=-1}return true}return false}
function flameReact(h,dt){const G=P.gr;if(!(h.tt>0)||!G||!G.path||!G.path.length)return false;let tgt=null;for(let i=G.path.length-1;i>=0;i-=2){const p=G.path[i];if(Math.hypot(wd(p.x,h.x),p.y-h.y)<170&&los(h.x,h.y-5,p.x,p.y)){tgt=p;break}}if(!tgt)return false;
 h.dir=wd(tgt.x,h.x)>0?1:-1;if(Math.hypot(wd(tgt.x,h.x),tgt.y-h.y)>60){h.vx=h.dir*45;return true}h.vx=0;h.fc=(h.fc||0)-dt;if(h.fc<=0){h.fc=.05;h.flash=.06;const a=Math.atan2(tgt.y-(h.y-4),wd(tgt.x,h.x))+(Math.random()-.5)*.2,s=160;fires.push({x:h.x+h.dir*8,y:h.y-5,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.6,own:h,tt:1});if(Math.random()<.12)sfx.flame()}return true}
// a shot or flame that hits the tentacle makes it let go
function tendrilHit(x,y){const G=P.gr;if(!G||!G.path||!G.path.length)return false;const pts=G.path.concat([{x:G.x,y:G.y}]);
 for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],vx=b.x-a.x,vy=b.y-a.y,l2=vx*vx+vy*vy||1,k=Math.max(0,Math.min(1,((x-a.x)*vx+(y-a.y)*vy)/l2));if(Math.hypot(a.x+vx*k-x,a.y+vy*k-y)<5)return true}return false}
function sever(x,y,fire){const G=P.gr;if(!G)return;if(G.h&&!G.h.dead){G.h.grabbed=false;G.h.thrown=true;G.h.vx=0;G.h.vy=-80;G.h.stun=1.4}if(G.gib){G.gib.held=false;G.gib.rest=false}
 P.gr=null;P.gc=.9;blood(x,y,24,110);shake=Math.max(shake,3);if(ac){sfx.hurt();if(fire)sfx.sizzle()}msg=fire?'TENTACLE BURNED · IT LET GO':'TENTACLE SHOT · IT LET GO';msgT=1.4}
