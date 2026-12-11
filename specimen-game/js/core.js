// Core constants, shared state and helpers.
const T=12,ROWS=24,W=480,H=ROWS*T;let COLS=40,WW=W,camX=0,GL=[];
const cv=document.getElementById('c'),g=cv.getContext('2d');
const cnv=()=>{const c=document.createElement('canvas');c.width=WW;c.height=H;return c};
let lvi=0,VG=null,grates=[],grm=[],vents=[],steam=[],debris=[],CS=null,gibs=[],acid=[],chamber=null,UPG=null,globs=[],puddles=[],L,map,dm,doors,P,hum,tur,bul,parts,veins,eaten,total=0,exit,state='title',time=0,shake=0,msg='',msgT=0,clearT=0,roarFx=null,bg,light,glow,stain,sg,lamps,doorHint=false,glowPts=[];
const UP={whip:0,acid:0,vortex:0,quills:0,pounce:0,brood:0,harpoon:0,spores:0,camo:0,frenzy:0,parasite:0,armor:0,hide:0,regen:0,reach:0,speed:0,roar:0,tendon:0};
const DEF={whip:{n:'TENDRIL WHIP',d:'Lash a barbed tendril. Knocks staff flat and smashes drones.',c:'#ff5a6e',ab:1},
 vortex:{n:'VORTEX MAW',d:'Breathe in deep and suck people and drones into your mouth. Tap E to toggle.',c:'#7fd8ff',ab:1},
 quills:{n:'QUILL BURST',d:'Fire a ring of bone quills that skewer staff and drones.',c:'#efe3cf',ab:1},
 pounce:{n:'POUNCE LIMBS',d:'Leap at the cursor and maul whatever you hit.',c:'#ffb26b',ab:1},
 brood:{n:'BROOD SACS',d:'Birth 3 larvae that crawl after people and kill them.',c:'#e8d070',ab:1},
 armor:{n:'BONE PLATING',d:'Bony plates deflect a quarter of all bullets per level.',c:'#cfc6b8'},
 harpoon:{n:'HARPOON SPINE',d:'Fire a barbed bone spear that skewers someone and reels them in to eat.',c:'#e8dcc8',ab:1},
 spores:{n:'SPORE SACS',d:'Burst a cloud of spores. Anyone caught in it chokes to death.',c:'#c8d86a',ab:1},
 camo:{n:'CHROMATOPHORES',d:'Fade almost invisible. The staff lose track of you for a few seconds.',c:'#a08ad8',ab:1},
 frenzy:{n:'BLOOD FRENZY',d:'Go berserk: faster, wider bite, and every meal heals double.',c:'#ff4a4a',ab:1},
 parasite:{n:'PARASITE',d:'Spit a parasite: the human becomes a thrall that kills its own, then bursts.',c:'#ff8a3c',ab:1},
 acid:{n:'ACID BLOOD',d:'Spray corrosive blood that melts staff and drones.',c:'#9cff5a',ab:1},
 hide:{n:'THICK HIDE',d:'+4 max biomass. Heals 2 right away.',c:'#ff9a3c'},regen:{n:'REGROWTH',d:'Lost biomass slowly grows back.',c:'#ff6fd0'},
 reach:{n:'LONG TENDRILS',d:'Tentacle reaches about 30% further.',c:'#c08bff'},speed:{n:'FAST TISSUE',d:'Crawl 15% faster.',c:'#5ad7ff'},
 roar:{n:'SHRIEK GLAND',d:'Roar reaches further and recharges faster.',c:'#ffd24a'},tendon:{n:'IRON SINEW',d:'Reel prey in faster and fling them harder.',c:'#e6e6e6'}};
const need=()=>Math.min(L.quota,eaten+hum.filter(h=>!h.dead).length+new Set(gibs.filter(b=>b.own&&!b.own.fed).map(b=>b.own)).size);
const roarCD=()=>Math.max(.6,5*Math.pow(.78,UP.roar));
const lv=k=>Math.max(1,UP[k]),cdm=k=>Math.pow(.85,lv(k)-1);
const K={},GI={mouse:false,key:false,btn:false,both:false,rip:false},ptr={sx:W/2,sy:H/2,x:W/2,y:H/2,down:false,seen:false,touch:false};
const BC=['#9e1029','#6a0818','#c8243c','#4a0510'];
const wall=(tx,ty)=>tx<0||ty<0||tx>=COLS||ty>=ROWS||map[ty][tx]==='#';
function solid(tx,ty){if(L&&L.wrap)tx=md(tx,COLS);if(tx<0||ty<0||tx>=COLS||ty>=ROWS)return true;const c=map[ty][tx];return c==='#'||c==='G'||(c==='D'&&dm[ty][tx].o<.8)}
const solidAt=(x,y)=>solid(Math.floor(x/T),Math.floor(y/T));
const acidAt=(x,y)=>{const tx=L&&L.wrap?md(Math.floor(x/T),COLS):Math.floor(x/T),ty=Math.floor(y/T);return tx>=0&&ty>=0&&tx<COLS&&ty<ROWS&&map[ty][tx]==='A'};
function boxHit(x,y,hw,hh){for(let ty=Math.floor((y-hh)/T);ty<=Math.floor((y+hh-.01)/T);ty++)for(let tx=Math.floor((x-hw)/T);tx<=Math.floor((x+hw-.01)/T);tx++)if(solid(tx,ty))return true;return false}
function moveBox(o,hw,hh,dt){const r={hx:false,hy:0},n=Math.max(1,Math.ceil(Math.max(Math.abs(o.vx),Math.abs(o.vy))*dt/2)),sx=o.vx*dt/n,sy=o.vy*dt/n;
 for(let i=0;i<n;i++){o.x+=sx;if(boxHit(o.x,o.y,hw,hh)){o.x-=sx;r.hx=true}o.y+=sy;if(boxHit(o.x,o.y,hw,hh)){o.y-=sy;r.hy=sy>0?1:-1}}
 if(r.hx)o.vx=0;if(r.hy)o.vy=0;return r}
function los(x1,y1,x2,y2){const d=Math.hypot(x2-x1,y2-y1),n=Math.ceil(d/4);for(let i=1;i<n;i++)if(solidAt(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n))return false;return true}
function hash(x,y){let h=x*374761393+y*668265263;h=(h^(h>>13))*1274126177;return((h^(h>>16))>>>0)/4294967296}
function rad(c,x,y,r,col){const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)}
