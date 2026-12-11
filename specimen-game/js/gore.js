// ---------- gore: organs, gut strings, arterial spray, bone shards ----------
// Ripping someone apart spills organs (each one can be grabbed and eaten for
// a little biomass), strings a length of gut between the two halves until it
// snaps, and both halves spurt blood for a couple of seconds.
let ropes=[];
const ORG=['heart','lung','lung','liver','stomach','kidney','gut','gut','spine'];
function spillOrgans(x,y,dir,n){if(META.gore<2)return;for(let i=0;i<n;i++){const k=ORG[Math.random()*ORG.length|0],a=-Math.PI/2+(Math.random()-.5)*2.4,s=60+Math.random()*150;
 gibs.push({x:x+(Math.random()-.5)*4,y:y+(Math.random()-.5)*4,vx:Math.cos(a)*s,vy:Math.sin(a)*s,rot:Math.random()*6,vr:(Math.random()-.5)*16,part:'organ',kind:k,dir:dir||1,own:null,rest:false,age:0,held:false,beat:k==='heart'?3+Math.random()*2:0,spurt:.6})}}
function boneShards(x,y,n){if(META.gore<2)return;for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,life:1.2,c:i%3?'#e9dccb':'#c9b8a4',sz:1,st:0})}
function gutRope(a,b){if(META.gore<2)return;const pts=[];for(let i=0;i<=12;i++)pts.push({x:a.x,y:a.y,px:a.x,py:a.y});ropes.push({a,b,pts,t:0});if(ropes.length>6)ropes.shift()}
// a heavy splat on the floor and the wall behind
function splat(x,y,r){if(!META.gore)return;sg.fillStyle='rgba(110,6,20,.8)';for(let i=0;i<10;i++){sg.beginPath();sg.arc(x+(Math.random()-.5)*r*2,y+(Math.random()-.5)*r,1+Math.random()*r*.35,0,7);sg.fill()}
 for(let i=0;i<5;i++){const dx=x+(Math.random()-.5)*r*2;sg.fillRect(dx,y,1,3+Math.random()*r)}}
function updGore(dt){for(const b of gibs){if(b.spurt>0){b.spurt-=dt;if(META.gore&&Math.random()<GORE()*dt*(b.part==='organ'?25:45)){const up=b.part==='organ'?-Math.PI/2:b.rot+(b.part==='top'?Math.PI/2:-Math.PI/2)*(b.dir||1),a=b.rest?-Math.PI/2+(Math.random()-.5):up,sp=b.part==='organ'?40:80+Math.random()*70;
   parts.push({x:b.x,y:b.y,vx:Math.cos(a)*sp+(Math.random()-.5)*30,vy:Math.sin(a)*sp-30*Math.random(),life:1,c:BC[i4()],sz:Math.random()<.25?2:1,st:1})}}
  if(b.beat>0)b.beat-=dt}
 for(let r=ropes.length-1;r>=0;r--){const R=ropes[r];R.t+=dt;const p=R.pts,n=p.length-1,aOk=R.a&&gibs.includes(R.a),bOk=R.b&&gibs.includes(R.b);if(!aOk&&!bOk||R.t>14){ropes.splice(r,1);continue}
  for(const q of p){const vx=(q.x-q.px)*.96,vy=(q.y-q.py)*.96;q.px=q.x;q.py=q.y;q.x+=vx;q.y+=vy+420*dt*dt;if(solidAt(q.x,q.y)){q.x=q.px;q.y=q.py}}
  if(aOk){p[0].x=R.a.x;p[0].y=R.a.y}if(bOk){p[n].x=R.b.x;p[n].y=R.b.y}const seg=4.2;
  for(let it=0;it<4;it++)for(let i=0;i<n;i++){const A=p[i],B=p[i+1],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy)||1,f=(d-seg)/d*.5;if(!(i===0&&aOk)){A.x+=dx*f;A.y+=dy*f}if(!(i+1===n&&bOk)){B.x-=dx*f;B.y-=dy*f}}
  if(aOk&&bOk&&Math.hypot(R.a.x-R.b.x,R.a.y-R.b.y)>80){R.b=null;blood(p[n].x,p[n].y,16,80);if(ac)crunch(now(),1,.15)}
  if(Math.random()<dt*3)parts.push({x:p[n>>1].x,y:p[n>>1].y,vx:0,vy:10,life:1,c:BC[0],sz:1,st:1})}}
const i4=()=>Math.random()*4|0;
function drawRopes(){for(const R of ropes){const p=R.pts;g.lineCap='round';g.lineJoin='round';for(const[w,c]of[[3.2,'#3a0410'],[2.2,'#c86a7a'],[.8,'#f0a8b4']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(p[0].x,p[0].y);for(let i=1;i<p.length;i++)g.lineTo(p[i].x,p[i].y);g.stroke()}
  g.fillStyle='#8e2a3a';for(let i=1;i<p.length-1;i+=2)g.fillRect(p[i].x-.5,p[i].y-.5,1,1)}}
function drawOrgan(b){const k=b.kind,bt=b.beat>0?1+.18*Math.max(0,Math.sin(b.beat*9)):1;g.save();g.translate(b.x,b.y);g.rotate(b.rot);g.scale(b.dir*bt*1.4,bt*1.4);
 const blob=(x,y,rx,ry,c,hi)=>{g.fillStyle='#2a0208';g.beginPath();g.ellipse(x,y,rx+.6,ry+.6,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();if(hi){g.fillStyle=hi;g.fillRect(x-rx*.5,y-ry*.6,rx*.6,ry*.4)}};
 if(k==='heart'){blob(-.9,-.6,1.6,1.6,'#9a0e22','#e2485a');blob(.9,-.6,1.6,1.6,'#9a0e22');g.fillStyle='#9a0e22';g.beginPath();g.moveTo(-2.4,-.2);g.lineTo(2.4,-.2);g.lineTo(0,2.8);g.fill();g.fillStyle='#5a6a9a';g.fillRect(-.5,-3,1,1.6);g.fillStyle='#c8424f';g.fillRect(.7,-2.8,.8,1.2)}
 else if(k==='lung'){blob(0,0,1.8,2.8,'#d27a88','#f0b0ba');g.fillStyle='rgba(120,20,40,.5)';g.fillRect(-.8,-.6,1.4,.4);g.fillRect(-.4,.8,1.2,.4)}
 else if(k==='liver'){blob(0,0,3.2,1.8,'#5a1012','#8a2a2a')}
 else if(k==='stomach'){blob(0,0,2.6,2,'#c47a7a','#e8a8a8');g.fillStyle='#8a3a3a';g.fillRect(1.8,-2,1,1.6)}
 else if(k==='kidney'){blob(0,0,1.6,2.2,'#7a1a24','#b04050');g.fillStyle='#2a0208';g.fillRect(.8,-.4,.8,.8)}
 else if(k==='gut'){g.strokeStyle='#3a0410';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.arc(0,0,2.4,0,5.5);g.stroke();g.strokeStyle='#d07a8a';g.lineWidth=1.6;g.stroke();g.beginPath();g.arc(0,0,1,0,6);g.stroke();g.strokeStyle='#f0a8b4';g.lineWidth=.5;g.beginPath();g.arc(0,0,2.4,0,2);g.stroke()}
 else if(k==='flesh'){blob(0,0,2.6,2.2,'#7a0e1d','#c8424f');g.fillStyle='#1a0a06';g.fillRect(-1.6,-.8,1.4,1);g.fillRect(.6,.4,1.2,.8)}
 else if(k==='spine'){for(let i=-2;i<=2;i++){g.fillStyle='#2a1a14';g.fillRect(-1.3,i*1.4-.7,2.6,1.3);g.fillStyle='#e9dccb';g.fillRect(-1,i*1.4-.6,2,1)}g.fillStyle='#9a0e22';g.fillRect(-1.6,2,3.2,1)}
 g.restore()}
