// ---------- tutorial floor ----------
// One screen, eleven steps. Nobody on this floor can see you, so it is safe to
// experiment. Each step waits for the thing it teaches, then moves on.
let TUT=null;
const TUTL=(()=>{const m=[];for(let y=0;y<24;y++)m.push(Array(40).fill('#'));const air=(x0,x1,y0,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)m[y][x]='.'};
 air(1,38,6,11);air(1,38,16,21);air(35,37,12,15);for(let y=18;y<=21;y++){m[y][8]='#';m[y][9]='#'}for(let y=16;y<=21;y++)m[y][18]='G';
 m[21][3]='S';m[21][13]='s';m[21][23]='J';m[21][31]='s';m[11][33]='R';m[8][24]='T';m[11][14]='g';m[11][3]='X';
 return{name:'TUTORIAL · THE BASICS',quota:3,cols:40,map:m.map(r=>r.join('')),theme:'lab',tut:true,amb:'#545a66',lampsAt:[[11,16],[27,16],[17,6],[29,6]]}})();
const nearHum=t=>{let b=null,bd=1e9;for(const h of hum){if(h.dead||h.t!==t)continue;const d=Math.abs(h.x-P.x)+Math.abs(h.y-P.y);if(d<bd){bd=d;b=h}}return b?{x:b.x,y:b.y-30}:null};
const TUTS=[
 ['CRAWL','{left} / {right} to crawl. Hold {up} against the wall to climb over it.',()=>P.x>10.5*T,()=>({x:9*T,y:17*T})],
 ['REACH','Hold the left mouse button (or {grab}) to reach with your tentacle. Grab the scientist.',()=>(P.gr&&P.gr.h)||eaten>=1,()=>nearHum('s')],
 ['FEED','Keep holding: pull them into your mouth. Eating makes you bigger.',()=>eaten>=1,null],
 ['BREAK','Reach for the grate, then shake the mouse (or pull away) to tear it off.',()=>!grates.length,()=>({x:18*T+6,y:16*T})],
 ['HIDE','Stand at the locker and press {down} to hide inside. Press {down} again to leave.',()=>TUT.ev.hide,()=>{const s=SPOTS[0];return s?{x:s.x,y:s.fy-32}:null}],
 ['LIGHTS','Reach up to the ceiling lamp to smash it. People can barely see you in the dark.',()=>TUT.ev.light,()=>{const l=lamps.find(l=>!l.br&&l.y>12*T);return l?{x:l.x,y:l.y+4}:null}],
 ['LURE','Press {lure} to knock where your pointer is. The scientist comes to look. Then eat her.',()=>TUT.ev.knock&&eaten>=2,()=>nearHum('s')],
 ['CLIMB','Climb the shaft on the right to the upper floor.',()=>P.y<12*T,()=>({x:36*T,y:14*T})],
 ['THROW','Grab the red barrel, swing, and let go mid-swing to throw it at the drone.',()=>!tur.some(t=>!t.dead),()=>{const o=OBJ.find(o=>o.k==='barrel');return o?{x:o.x,y:o.y-12}:{x:24*T,y:7*T}}],
 ['AMBUSH','Climb onto the ceiling above the guard. When the red marker shows, grab him: a silent kill.',()=>eaten>=3,()=>nearHum('g')],
 ['ESCAPE','The hatch is open. Crawl into it to finish the tutorial.',()=>false,()=>exit?{x:exit.x,y:exit.y-16}:null]];
function startTutorial(){audio();MP.mode=null;for(const k in UP)UP[k]=0;total=0;newRun();load(0,5,TUTL);state='play'}
function tutInit(){TUT={i:0,ev:{},done:0,t:0}}
function tutEv(k){if(TUT)TUT.ev[k]=1}
function updTutorial(dt){if(!TUT||!L.tut||state!=='play')return;TUT.t+=dt;TUT.done-=dt;const s=TUTS[TUT.i];if(!s)return;
 if(s[0]==='THROW'&&!OBJ.some(o=>o.k==='barrel'&&!o.dead)&&tur.some(t=>!t.dead)){TUT.rb=(TUT.rb||0)+dt;if(TUT.rb>1.5){TUT.rb=0;propDecor(null,33*T,12*T,.1,'barrel',1,1);msg='HERE IS ANOTHER ONE';msgT=1.4}}
 if(TUT.t>.6&&s[2]()){TUT.i++;TUT.t=0;TUT.done=1.2;if(ac)sfx.chime()}}
function tutDone(){unlock('student');backToTitle();msg='';TOASTS.push({s:'Tutorial complete',d:'You are ready. Try the campaign.',t:0})}
function drawTutHud(){if(!TUT||!L.tut||state!=='play')return;const s=TUTS[TUT.i];if(!s)return;const w=360,x=W/2-w/2,lines=wrapLines(kt(s[1]),w-16,9,'"Share Tech Mono",monospace'),y=H-46-lines.length*11;
 g.fillStyle='rgba(30,4,10,.82)';g.fillRect(x,y,w,20+lines.length*11);g.fillStyle='#8a1a2a';g.fillRect(x,y,3,20+lines.length*11);g.strokeStyle='rgba(196,42,58,.6)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,19+lines.length*11);
 txt('TUTORIAL '+(TUT.i+1)+'/'+TUTS.length+' · '+s[0],x+10,y+4,'#ff8f9b',10,'left');lines.forEach((l,i)=>txt(l,x+10,y+17+i*11,'#f0dcd4',9,'left'));
 if(TUT.done>0)txt('✓ NICE',x+w-10,y+4,'#5cf28a',10,'right')}
function drawTutWorld(){if(!TUT||!L.tut||state!=='play')return;const s=TUTS[TUT.i];if(!s||!s[3])return;const p=s[3]();if(!p)return;const b=Math.sin(time*5)*3;
 g.fillStyle='#ffd24a';g.beginPath();g.moveTo(p.x-4,p.y-6+b);g.lineTo(p.x+4,p.y-6+b);g.lineTo(p.x,p.y+b);g.fill();glowPts.push([p.x,p.y-3+b,10,'rgba(255,210,80,.45)'])}
