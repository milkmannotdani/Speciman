// ---------- gamepad (standard mapping: Xbox / PlayStation / Switch Pro) ----------
// Buttons are turned into the same key presses the keyboard makes, so every
// screen works with a controller. The right stick aims the tentacle.
const PAD={on:false,held:{},ax:{},aim:false,gp:null,rt:0};
// in play                         // in menus
const PADPLAY={0:'e',1:'f',2:'c',3:'x',4:'q',5:'z',6:'g',7:' ',8:'m',9:'escape',10:'s',11:'r',12:'arrowup',13:'arrowdown',14:'arrowleft',15:'arrowright'};
const PADMENU={0:'enter',1:'escape',2:'x',3:'y',9:'escape',12:'arrowup',13:'arrowdown',14:'arrowleft',15:'arrowright',4:'[',5:']'};
const KNAME={' ':' ',enter:'Enter',escape:'Escape',arrowup:'ArrowUp',arrowdown:'ArrowDown',arrowleft:'ArrowLeft',arrowright:'ArrowRight'};
function padKey(k,down){PADEV=true;try{dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{key:KNAME[k]||k}))}catch(e){}PADEV=false}
function padPoll(){let gp=null;try{const a=navigator.getGamepads?navigator.getGamepads():[];for(const p of a)if(p&&p.connected){gp=p;break}}catch(e){return}
 if(!gp){if(PAD.on){PAD.on=false;for(const b in PAD.held)if(PAD.held[b]){padKey(PAD.held[b],false);PAD.held[b]=null}for(const k in PAD.ax)if(PAD.ax[k]){padKey(k,false);PAD.ax[k]=false}}return}
 if(!PAD.on){PAD.on=true;msg='CONTROLLER CONNECTED';msgT=2}PAD.gp=gp;const play=state==='play';
 for(let bi=0;bi<16;bi++){const b=gp.buttons[bi],p=!!(b&&(b.pressed||b.value>.5));if(p&&!PAD.held[bi]){const k=(play?PADPLAY:PADMENU)[bi];if(k){PAD.held[bi]=k;padKey(k,true)}}else if(!p&&PAD.held[bi]){padKey(PAD.held[bi],false);PAD.held[bi]=null}}
 const lx=gp.axes[0]||0,ly=gp.axes[1]||0;padAxis('arrowleft',lx<-.45);padAxis('arrowright',lx>.45);padAxis('arrowup',ly<-.5);padAxis('arrowdown',ly>.5);
 const rx=gp.axes[2]||0,ry=gp.axes[3]||0,m=Math.hypot(rx,ry);
 if(play&&P){if(m>.28){const sx=wd(P.x,camX),r=60+100*Math.min(1,m);ptr.sx=Math.max(0,Math.min(W,sx+rx/m*r));ptr.sy=Math.max(0,Math.min(H,P.y+ry/m*r));ptr.x=ptr.sx+camX;ptr.y=ptr.sy;ptr.seen=true;ptr.touch=false;PAD.aim=true}
  else if(PAD.aim){PAD.aim=false;ptr.seen=false}}}
function padAxis(k,on){if(!!PAD.ax[k]===on)return;PAD.ax[k]=on;padKey(k,on)}
function padRumble(s,d){const gp=PAD.gp;if(!PAD.on||!gp)return;try{const v=gp.vibrationActuator;if(v&&v.playEffect)v.playEffect('dual-rumble',{duration:(d||.15)*1000,strongMagnitude:s,weakMagnitude:Math.min(1,s*.7)})}catch(e){}}
{const _h=hurt;hurt=function(){const b=P&&P.bio;_h();if(P&&P.bio<b)padRumble(.55,.18)}}
{const _e=eat;eat=function(h){padRumble(.3,.1);return _e(h)}}
