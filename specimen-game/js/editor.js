// ---------- level editor with share codes ----------
// A 40 x 24 floor. Paint with the left button, erase with the right. P plays
// it, C makes a share code anyone can paste in. The draft is kept in the browser.
let ED=null;
const EDT=[['#','WALL','#5a6570'],['.','EMPTY','#1a1e22'],['S','START','#ff6b7a'],['X','HATCH','#5cf28a'],['s','SCIENTIST','#e9eef2'],['g','GUARD','#7fb0ff'],['f','FLAMER','#ff9a3c'],['z','HAZMAT','#ffe066'],
 ['k','DOG','#c8a070'],['m','CLONE','#c08bff'],['T','DRONE','#9aa6b0'],['A','ACID','#7dff4a'],['W','WATER','#4aa8ff'],['G','GRATE','#aab4bc'],['H','BLAST GRATE','#ffb24a'],['D','DOOR','#8a96a3'],
 ['V','STEAM VENT','#e1e8ee'],['L','GLASS','#bfe6ff'],['R','RED BARREL','#ff4a3a'],['U','CRATE','#b8931f'],['J','LOCKER','#6a8a9a'],['Z','WALL VENT','#3a434c'],['Y','SPECIMEN TANK','#5ae0a0'],['P','WATER PIPE','#7a8a9a'],['E','POWER BOX','#ffd24a']];
const EDTH=['lab','tanks','sewer','reactor','ward','servers','furnace','cryo'];
const EGX=114,EGY=40,ES=9;
const edBlank=()=>{const m=[];for(let y=0;y<24;y++){const r=[];for(let x=0;x<40;x++)r.push(x===0||y===0||x===39||y===23||y>=20?'#':'.');m.push(r)}m[19][3]='S';m[19][36]='X';m[19][20]='s';return m};
function edOpen(){audio();MP.mode=null;const d=store.get('specimen-edit-v1');ED={map:d&&d.map&&d.map.length===24?d.map.map(r=>r.split('')):edBlank(),tool:0,down:0,msg:'',msgT:0,theme:(d&&d.theme)||'lab',hx:-1,hy:-1};state='editor'}
function edSave(){store.set('specimen-edit-v1',{map:ED.map.map(r=>r.join('')),theme:ED.theme})}
function edCell(){const x=Math.floor((ptr.sx-EGX)/ES),y=Math.floor((ptr.sy-EGY)/ES);return x>=0&&y>=0&&x<40&&y<24?[x,y]:null}
function edPaint(c,erase){if(!c)return;const[x,y]=c;if(x===0||y===0||x===39||y===23){ED.msg='THE BORDER IS ALWAYS WALL';ED.msgT=1.4;return}const ch=erase?'.':EDT[ED.tool][0];
 if(ch==='S'||ch==='X')for(const r of ED.map)for(let i=0;i<40;i++)if(r[i]===ch)r[i]='.';if(ED.map[y][x]!==ch){ED.map[y][x]=ch;ED.dirty=1}}
function edDown(e){const r=e.button===2||(e.buttons&2);ED.down=r?2:1;const b=edBtnAt(ptr.sx,ptr.sy);if(b){ED.down=0;edAct(b);return}const t=edToolAt(ptr.sx,ptr.sy);if(t>=0){ED.tool=t;ED.down=0;if(ac)sfx.squelch(.5);return}edPaint(edCell(),r)}
function edMove(){const c=edCell();ED.hx=c?c[0]:-1;ED.hy=c?c[1]:-1;if(ED.down)edPaint(c,ED.down===2)}
function edUp(){if(ED.down&&ED.dirty){edSave();ED.dirty=0}ED.down=0}
const EDB=[['play','▶ PLAY'],['share','SHARE CODE'],['load','LOAD CODE'],['theme','THEME'],['new','CLEAR'],['back','BACK']];
function edBtnAt(x,y){if(y<14||y>30)return null;let bx=114;for(const[id,l]of EDB){const w=l.length*5.4+10;if(x>=bx&&x<=bx+w)return id;bx+=w+4}return null}
function edToolAt(x,y){if(x<4||x>110||y<EGY||y>=EGY+13*15)return-1;const c=x<57?0:1,r=Math.floor((y-EGY)/15),i=r*2+c;return i<EDT.length?i:-1}
function edAct(a){if(ac)sfx.squelch(.8);if(a==='play')edPlay();else if(a==='share')edOverlay('share');else if(a==='load')edOverlay('load');else if(a==='theme'){ED.theme=EDTH[(EDTH.indexOf(ED.theme)+1)%EDTH.length];edSave()}
 else if(a==='new'){ED.map=edBlank();edSave();ED.msg='NEW FLOOR';ED.msgT=1.2}else if(a==='back'){edSave();backToTitle();MN.sec='editor';MN.sel=0}}
function edKey(k){if(document.getElementById('edov'))return;if(k==='escape')edAct('back');else if(k==='p')edAct('play');else if(k==='c')edAct('share');else if(k==='l')edAct('load');else if(k==='t')edAct('theme');else if(k==='n')edAct('new');
 else if(k==='['||k==='arrowup')ED.tool=(ED.tool+EDT.length-1)%EDT.length;else if(k===']'||k==='arrowdown')ED.tool=(ED.tool+1)%EDT.length}
function edCheck(m){let s=0,x=0,h=0;for(const r of m)for(const c of r){if(c==='S')s++;if(c==='X')x++;if('sgfzk'.includes(c))h++}return{s,x,h}}
function edLevel(m,theme,name){const c=edCheck(m);return{name:name||'CUSTOM FLOOR',quota:c.h,cols:40,map:m.map(r=>r.join('')),theme:theme||'lab',custom:true,amb:'#545a66'}}
function edPlay(){const c=edCheck(ED.map);if(!c.s){ED.msg='PLACE A START (S) FIRST';ED.msgT=2;return}if(!c.x){ED.msg='PLACE A HATCH (X) FIRST';ED.msgT=2;return}edSave();
 for(const k in UP)UP[k]=0;total=0;newRun();RUN.practice=true;ED.playing=true;load(0,6,edLevel(ED.map,ED.theme,'CUSTOM FLOOR'));state='play';msg='CUSTOM FLOOR · EAT '+need()+' TO OPEN THE HATCH';msgT=3}
function edReturn(s){if(!ED)edOpen();state='editor';ED.playing=false;ED.msg=s||'';ED.msgT=3;GI.mouse=GI.key=GI.btn=false}
function edCleared(){unlock('architect');const s='CLEARED IN '+fmt(L.ft||0);if(ED&&ED.fromCode){backToTitle();msg=s;msgT=3}else edReturn(s)}
// share codes: run-length packed, base64
const EDCH='#.SXsgfzkmTAWGHDVLRUJZYPE';
function edEncode(m,theme){let s='',i=0;const f=m.map(r=>r.join('')).join('');while(i<f.length){let n=1;while(i+n<f.length&&f[i+n]===f[i]&&n<1295)n++;s+=n>=4?'~'+f[i]+n.toString(36).padStart(2,'0'):f[i].repeat(n);i+=n}
 return'SPX1'+(EDTH.indexOf(theme)+10).toString(36)+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function edDecode(code){try{code=(code||'').trim().replace(/\s+/g,'');if(!code.startsWith('SPX1'))return null;const th=EDTH[parseInt(code[4],36)-10]||'lab';let b=code.slice(5).replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';const s=atob(b);let f='',i=0;
 while(i<s.length){if(s[i]==='~'){f+=s[i+1].repeat(parseInt(s.slice(i+2,i+4),36));i+=4}else{f+=s[i];i++}}if(f.length!==960)return null;for(const c of f)if(!EDCH.includes(c))return null;const m=[];for(let y=0;y<24;y++)m.push(f.slice(y*40,y*40+40).split(''));
 for(let y=0;y<24;y++)for(let x=0;x<40;x++)if(x===0||y===0||x===39||y===23)m[y][x]='#';return{map:m,theme:th}}catch(e){return null}}
function edOverlay(mode,playNow){const old=document.getElementById('edov');if(old)old.remove();const d=document.createElement('div');d.id='edov';
 d.style.cssText='position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(14,0,4,.72);z-index:99;font-family:"Share Tech Mono",monospace';
 const share=mode==='share',code=share?edEncode(ED.map,ED.theme):'';
 d.innerHTML='<div style="background:linear-gradient(#2a0810,#14040a);border:2px solid #8a1a2a;border-radius:10px;padding:16px 18px;width:min(92vw,520px);color:#f0d0d0;box-shadow:0 0 40px rgba(180,20,40,.4)">'+
  '<div style="font:28px Teko,sans-serif;color:#ff8f9b;letter-spacing:1px">'+(share?'SHARE YOUR FLOOR':'PLAY A SHARE CODE')+'</div><div style="font-size:12px;margin:2px 0 10px;color:#c9a0a0">'+(share?'Copy this code and send it to a friend. They paste it into LOAD CODE.':'Paste a code that starts with SPX1.')+'</div>'+
  '<textarea spellcheck="false" style="width:100%;box-sizing:border-box;height:96px;background:#0b0406;color:#ffd0d0;border:1px solid #5a1020;border-radius:6px;padding:8px;font:12px monospace;resize:none"></textarea>'+
  '<div class="r" style="font-size:12px;color:#ff6b7a;min-height:16px;margin-top:6px"></div><div style="margin-top:6px;display:flex;gap:8px;justify-content:flex-end"></div></div>';
 const ta=d.querySelector('textarea'),row=d.querySelector('div[style*="justify-content:flex-end"]'),err=d.querySelector('.r');ta.value=code;
 const btn=(l,f)=>{const b=document.createElement('button');b.textContent=l;b.style.cssText='font:16px Teko,sans-serif;padding:6px 16px;background:#5a0e1c;color:#ffe0e0;border:1px solid #c42a3a;border-radius:6px;cursor:pointer';b.onclick=f;row.appendChild(b)};
 const close=()=>{d.remove();try{cv.focus()}catch(e){}};
 if(share)btn('COPY',()=>{ta.select();try{navigator.clipboard.writeText(ta.value).then(()=>{err.style.color='#5cf28a';err.textContent='Copied.'},()=>{err.textContent='Select the text and copy it yourself.'})}catch(e){try{document.execCommand('copy')}catch(_){}err.textContent='Select the text and copy it yourself.'}});
 else btn(playNow?'PLAY':'LOAD',()=>{const r=edDecode(ta.value);if(!r){err.textContent='That code does not look right.';return}if(!ED)ED={map:r.map,tool:0,down:0,msg:'',msgT:0,theme:r.theme,hx:-1,hy:-1};ED.map=r.map;ED.theme=r.theme;close();
  if(playNow){ED.fromCode=true;edPlay()}else{ED.fromCode=false;edSave();ED.msg='CODE LOADED';ED.msgT=2}});
 btn('CLOSE',close);document.body.appendChild(d);setTimeout(()=>{ta.focus();if(share)ta.select()},30)}
// ---------- drawing ----------
function drawEditor(){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';menuBg(.55);
 txt('LEVEL',8,2,'#ffd8cc',18,'left','Teko,sans-serif');txt('EDITOR',8,18,'#ff8f9b',18,'left','Teko,sans-serif');let bx=114;for(const[id,l]of EDB){const w=l.length*5.4+10,hv=edBtnAt(ptr.sx,ptr.sy)===id;fleshSlab(bx,14,w,16,hv?1:.35);txt(l,bx+w/2,18,hv?'#fff2ea':'#e0b8b0',9);bx+=w+4}
 EDT.forEach(([c,l,col],i)=>{const x=4+(i%2)*53,y=EGY+(i>>1)*15,on=i===ED.tool;g.fillStyle=on?'rgba(150,20,40,.85)':'rgba(20,4,8,.75)';g.fillRect(x,y,52,14);if(on){g.strokeStyle='#ff8f9b';g.lineWidth=1;g.strokeRect(x+.5,y+.5,51,13)}
  g.fillStyle=col;g.fillRect(x+2,y+3,8,8);txt(c==='#'||c==='.'?'':c,x+6,y+3,'#000',7);txt(l.length>9?l.slice(0,8)+'.':l,x+12,y+3,on?'#fff':'#d0b0a8',7,'left')});
 g.fillStyle='#07090b';g.fillRect(EGX-2,EGY-2,40*ES+4,24*ES+4);
 for(let y=0;y<24;y++)for(let x=0;x<40;x++){const c=ED.map[y][x],X=EGX+x*ES,Y=EGY+y*ES;const t=EDT.find(t=>t[0]===c)||EDT[1];
  if(c==='#'){g.fillStyle=(x+y)%2?'#4a535c':'#434b53';g.fillRect(X,Y,ES,ES)}else if(c==='.'){g.fillStyle=(x+y)%2?'#14181c':'#111518';g.fillRect(X,Y,ES,ES)}
  else{g.fillStyle='#111518';g.fillRect(X,Y,ES,ES);g.fillStyle=t[2];if('WAGHLD'.includes(c))g.fillRect(X,Y,ES,ES);else{g.fillRect(X+1,Y+1,ES-2,ES-2);txt(c,X+ES/2,Y+1,'#000',7)}}}
 if(ED.hx>=0){g.strokeStyle='rgba(255,220,200,.8)';g.lineWidth=1;g.strokeRect(EGX+ED.hx*ES+.5,EGY+ED.hy*ES+.5,ES-1,ES-1)}
 const c=edCheck(ED.map);txt('THEME '+ED.theme.toUpperCase()+' · '+c.h+' PEOPLE (ALL MUST BE EATEN)'+(c.s?'':' · NO START')+(c.x?'':' · NO HATCH'),EGX,EGY+24*ES+4,c.s&&c.x?'#c9a8a0':'#ff8f9b',8,'left');
 txt('LEFT CLICK: PAINT · RIGHT: ERASE · [ ]: TOOL · P PLAY · C SHARE · L LOAD · T THEME · ESC BACK',EGX,EGY+24*ES+16,'#8a6a66',7,'left');
 if(ED.msgT>0){ED.msgT-=1/60;txt(ED.msg,EGX+20*ES,EGY+10*ES,'#fff0e0',16,'center')}}
