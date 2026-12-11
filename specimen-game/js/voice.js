// ---------- pleading: speech bubbles and spoken voices ----------
// When the tentacle grabs someone they beg for their life: a shaking speech
// bubble over their head and a spoken line from the browser's speech engine
// (a synthesized babble where speech isn't available). V turns voices on and off.
const PLEA={
 s:['Please! I have a family!','No no no no, please!','I can help you! I can get you out!','Oh god, please, put me down!',"I'm sorry for what we did to you!",'Please! I just run the tests!',"I don't want to die!",'We were going to let you go!','Let me go, please, please!'],
 g:['Get off me! Get off!','Command, I need backup! Help!',"I'm just security! Please!",'Let go of me, you freak!','Somebody shoot it! Shoot it!',"Please, I've got kids at home!","Don't eat me! Oh god!"],
 a:['Get it off me! Get it off!','Medic! Medic!','Fire on my position!','Squad, help me! Please!','No! Not like this!','I have a wife! Please!'],
 c:['Somebody help me!','Please, my kids are waiting for me!','What are you?!',"I won't tell anyone, I swear!",'Please! Take someone else!','Help! Somebody, anybody!',"I don't want to die! Please!"],
 z:['My suit! You can\'t get in, you can\'t!','Containment breach! Help!','Please, I just clean the tanks!','Stay back! I\'m contaminated!'],
 f:['Burn, you freak! Burn!','My tank! Watch the tank!','Get it off, it\'s going to blow!','I\'ll torch us both!'],
 x:['Kree! Krrah-tek!','Vhaa... sulo... no!','Mercy! Mercy, star-eater!','Leave our world! Please!']};
const POSS={s:'No... get out... get out of my head...',g:'What are you... doing... to me...',a:"Can't... breathe... get out...",c:'Please... not inside... not inside me...',x:'Vhaa... no... no...'};
const VOX={on:true,vs:[],cur:null};
function loadVoices(){try{const all=speechSynthesis.getVoices();VOX.vs=all.filter(v=>/^en/i.test(v.lang));if(!VOX.vs.length)VOX.vs=all}catch(e){}}
if(typeof speechSynthesis!=='undefined'){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}}
const isFem=v=>/female|zira|susan|samantha|victoria|karen|moira|tessa|fiona|veena|hazel|catherine|serena|allison|ava|kate|libby|sonia|jenny|aria|michelle|emma|amy|joanna|salli|kimberly|ivy|linda|heather|natasha|clara|sara/i.test(v.name),
 isMale=v=>!isFem(v)&&/male|david|mark|alex|daniel|fred|george|ryan|guy|thomas|james|oliver|tom|aaron|arthur|christopher|eric|matthew|brian|joey|justin|liam|william|richard|rishi|lee/i.test(v.name);
function pickVoice(h){const vs=VOX.vs;if(!vs.length)return null;let pool=vs.filter(h.fem?isFem:isMale);if(!pool.length)pool=vs;return pool[(h.vi||0)%pool.length]}
function speak(h,line){if(!VOX.on)return;sfx.whimper(h.fem);
 if(typeof speechSynthesis==='undefined'||typeof SpeechSynthesisUtterance==='undefined'){babble(h,line);return}
 if(!VOX.vs.length){loadVoices();if(!VOX.vs.length)babble(h,line)}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(line.replace(/[!?]+/g,m=>m[0]));const v=pickVoice(h);if(v)u.voice=v;
  u.pitch=Math.min(2,(h.fem?1.25:.8)+(h.vp||0)*.35+(h.alien?.5:0));u.rate=1.12+(h.vp||0)*.25;u.volume=1;speechSynthesis.speak(u);VOX.cur=h}catch(e){babble(h,line)}}
// no speech engine: a pitched, syllable-by-syllable formant babble
function babble(h,line){if(!ac)return;const n=Math.min(12,line.split(/\s+/).length*2),t0=now(),base=h.fem?R(330,420):R(170,240);
 for(let k=0;k<n;k++)scream(t0+k*.11,base*R(.85,1.35)*(1+k/n*.25),.1,.05)}
function hush(h){if(!h||h.say==null&&VOX.cur!==h)return;h.say=null;if(VOX.cur===h){VOX.cur=null;try{speechSynthesis.cancel()}catch(e){}if(ac)sfx.choke()}}
function plead(h,force,line){if(!h||h.dead)return;if(h.t==='k'){if(!force&&(h.sayT||0)>0)return;h.say={s:'*yelps*',t:0,d:1.2};h.sayT=2.5;if(ac)scream(now(),900,.25,.05);return}if(!force&&(h.sayT||0)>0)return;const set=h.director?PLEA_D:PLEA[h.alien?'x':h.t]||PLEA.c;
 let s=line;if(!s){do{s=set[Math.random()*set.length|0]}while(s===h.lastLine&&set.length>1)}h.lastLine=s;
 h.say={s,t:0,d:1.3+s.length*.055};h.sayT=h.say.d+.9+Math.random()*.8;speak(h,s)}
function voiceTick(dt){for(const h of hum){if(h.sayT>0)h.sayT-=dt;if(h.say){h.say.t+=dt;if(h.say.t>h.say.d||h.dead)h.say=null}
  if(h.grabbed&&!h.dead&&!(h.sayT>0))plead(h)}}
function toggleVoices(){VOX.on=!VOX.on;META.voices=VOX.on;saveMeta();if(!VOX.on)try{speechSynthesis.cancel()}catch(e){}msg=VOX.on?'VOICES ON':'VOICES OFF';msgT=1.4}
function bubbleLines(s,maxW){g.font='8px "Share Tech Mono",monospace';const out=[];let line='';for(const w of s.split(' ')){const t=line?line+' '+w:w;if(g.measureText(t).width>maxW&&line){out.push(line);line=w}else line=t}if(line)out.push(line);return out}
function drawBubbles(){const items=[];for(const h of hum){if(!h.say||h.dead)continue;const sv=h.say,fade=Math.min(1,(sv.d-sv.t)/.25);if(fade<=0)continue;
  const ls=bubbleLines(sv.s,92);g.font='8px "Share Tech Mono",monospace';const tw=Math.max(...ls.map(l=>g.measureText(l).width)),bw=tw+8,bh=ls.length*9+5;
  let bx=h.x-bw/2,by=h.y-28-bh;const vx=camX+3,vX=camX+W-3-bw;if(!L.wrap)bx=Math.max(vx,Math.min(vX,bx));items.push({h,sv,ls,bw,bh,bx,by,fade})}
 // stack bubbles that would overlap, nearest the ground first
 items.sort((a,b)=>b.by-a.by);const placed=[];for(const it of items){let moved=true,n=0;while(moved&&n++<8){moved=false;for(const q of placed)if(it.bx<q.bx+q.bw+2&&it.bx+it.bw+2>q.bx&&it.by<q.by+q.bh+2&&it.by+it.bh+2>q.by){if(q.by-it.bh-3>=24)it.by=q.by-it.bh-3;else it.bx=it.h.x>=q.bx+q.bw/2?q.bx+q.bw+3:q.bx-it.bw-3;moved=true}}it.by=Math.max(24,it.by);placed.push(it)}
 for(const it of items){const{h,sv,ls,bw,bh,bx,by,fade}=it,k=Math.min(1,sv.t/.12),jx=(Math.random()-.5)*1.4,jy=(Math.random()-.5)*1.4,ty=h.y-28;g.globalAlpha=fade;g.save();g.translate(h.x,ty);g.scale(k,k);g.translate(-h.x,-ty);
  g.fillStyle='#000';g.fillRect(bx+jx-1,by+jy-1,bw+2,bh+2);g.fillStyle='#f1eee6';g.fillRect(bx+jx,by+jy,bw,bh);
  g.strokeStyle='rgba(241,238,230,.85)';g.lineWidth=1;g.beginPath();g.moveTo(Math.max(bx+3,Math.min(bx+bw-3,h.x)),by+bh+jy);g.lineTo(h.x-1+h.dir*2,h.y-23);g.stroke();
  g.fillStyle='#1a1214';g.textAlign='left';g.textBaseline='top';ls.forEach((l,i)=>{let x=bx+4+jx;for(const ch of l){const w=g.measureText(ch).width;g.fillText(ch,x+(Math.random()-.5)*.8,by+3+i*9+jy+(Math.random()-.5)*.8);x+=w}});
  g.restore();g.globalAlpha=1}}
