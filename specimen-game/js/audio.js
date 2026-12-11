// ---------- sound: synthesized horror audio ----------
// Everything is generated with the Web Audio API: no sound files to load.
// A master bus runs through a compressor; most sounds also feed a long
// convolution reverb so the facility sounds cavernous. `sfx.<name>()` is the
// public interface the rest of the game calls; tone()/noise() are kept for
// the few one-off sounds elsewhere and are routed through the same bus.
let ac=null,AU=null;
function audio(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();initAudio()}if(ac.state==='suspended')ac.resume()}catch(e){}}
function initAudio(){
 const m=ac.createGain();m.gain.value=.85;
 const comp=ac.createDynamicsCompressor();comp.threshold.value=-20;comp.knee.value=12;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.25;
 m.connect(comp).connect(ac.destination);
 const rv=ac.createConvolver();rv.buffer=impulse(3.2,2.4);const rg=ac.createGain();rg.gain.value=.6;rv.connect(rg).connect(m);
 const nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 AU={m,rv,nb,dist:distCurve(30)};startAmbience();applySettings()}
function impulse(sec,decay){const n=ac.sampleRate*sec|0,b=ac.createBuffer(2,n,ac.sampleRate);
 for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,decay)*(i<ac.sampleRate*.01?i/(ac.sampleRate*.01):1)}return b}
function distCurve(k){const n=1024,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i*2/n-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}return c}
// a destination with a dry path and an optional reverb send
function out(wet){const o=ac.createGain();o.connect(AU.m);if(wet){const s=ac.createGain();s.gain.value=wet;o.connect(s);s.connect(AU.rv)}return o}
function env(gn,t,a,peak,d){gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),t+a);gn.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
// filtered noise burst: type lowpass|highpass|bandpass, frequency sweeps f0 -> f1
function nz(t,d,v,type,f0,f1,q,wet,a){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),gn=ac.createGain();s.buffer=AU.nb;s.loop=true;
 f.type=type;f.Q.value=q||1;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+d);env(gn,t,a||.004,v,d);
 s.connect(f).connect(gn).connect(out(wet==null?.2:wet));s.start(t,Math.random()*1.5);s.stop(t+d+(a||.004)+.05)}
// oscillator with pitch sweep f0 -> f1, optional lowpass
function osc(t,d,v,type,f0,f1,wet,a,lp){const o=ac.createOscillator(),gn=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d);
 env(gn,t,a||.01,v,d);let n=o;if(lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f);n=f}n.connect(gn).connect(out(wet==null?.2:wet));o.start(t);o.stop(t+d+(a||.01)+.05)}
function tone(f,d,type,v,f2){if(!ac)return;const sq=type==='square'||type==='sawtooth';osc(ac.currentTime,d,v*.6,sq?'sawtooth':type,f,f2,.35,.006,sq?Math.max(300,f*2.5):0)}
function noise(d,v,f,type){if(!ac)return;nz(ac.currentTime,d,v,type||'highpass',f,0,1,.25)}
const now=()=>ac.currentTime,R=(a,b)=>a+Math.random()*(b-a);

// a human scream: buzzy source through three vocal formants, with vibrato
function scream(t,pitch,d,v){const o=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain(),gn=ac.createGain();o.type='sawtooth';
 o.frequency.setValueAtTime(pitch*.75,t);o.frequency.linearRampToValueAtTime(pitch*1.15,t+.07);o.frequency.linearRampToValueAtTime(pitch*1.05,t+d*.5);o.frequency.linearRampToValueAtTime(pitch*.62,t+d);
 lfo.frequency.value=R(5.5,8);lg.gain.value=pitch*.05;lfo.connect(lg).connect(o.frequency);env(gn,t,.04,v,d);
 for(const[fq,q,a]of[[850,7,1],[1250,9,.75],[2700,12,.35]]){const f=ac.createBiquadFilter(),fg=ac.createGain();f.type='bandpass';f.frequency.value=fq*(pitch/700);f.Q.value=q;fg.gain.value=a;o.connect(f).connect(fg).connect(gn)}
 gn.connect(out(.5));o.start(t);lfo.start(t);o.stop(t+d+.1);lfo.stop(t+d+.1);nz(t,d*.9,v*.25,'bandpass',2600,1400,2,.4,.03)}
// a gurgling, choking texture: noise through a wobbling bandpass
function gurgle(t,d,v,f,rate){const s=ac.createBufferSource(),bp=ac.createBiquadFilter(),gn=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();s.buffer=AU.nb;s.loop=true;
 bp.type='bandpass';bp.Q.value=6;bp.frequency.value=f;l.frequency.value=rate;lg.gain.value=f*.55;l.connect(lg).connect(bp.frequency);env(gn,t,.05,v,d);
 s.connect(bp).connect(gn).connect(out(.3));s.start(t,Math.random());l.start(t);s.stop(t+d+.1);l.stop(t+d+.1)}
function crunch(t,n,v){for(let k=0;k<n;k++)nz(t+k*R(.04,.08),R(.03,.06),v*R(.6,1),'bandpass',R(500,2400),0,R(2,5),.15)}

const sfx={
 eat(){if(!ac)return;const t=now();crunch(t,4,.35);nz(t,.4,.38,'lowpass',1100,180,5,.2,.01);gurgle(t+.05,.35,.18,500,14);osc(t+.12,.32,.25,'sine',105,42,.2)},
 shot(){if(!ac)return;const t=now();nz(t,.035,.28,'highpass',1800,0,.7,.55);nz(t,.22,.22,'lowpass',900,140,1,.6);osc(t,.1,.18,'sine',150,45,.4)},
 gun(){if(!ac)return;const t=now();nz(t,.04,.55,'highpass',1500,0,.7,.55);nz(t,.3,.45,'lowpass',1000,110,1,.6);osc(t,.12,.4,'sine',140,40,.4)},
 hurt(){if(!ac)return;const t=now();nz(t,.22,.35,'bandpass',550,230,2,.2);osc(t,.38,.12,'sawtooth',820,260,.5,.01,1800);osc(t,.38,.09,'sawtooth',410,150,.5,.01,900)},
 grab(){if(!ac)return;const t=now();nz(t,.14,.22,'bandpass',1500,380,1.5,.15,.01);nz(t+.09,.07,.28,'lowpass',1600,300,1,.1)},
 latch(){if(!ac)return;const t=now();nz(t,.28,.38,'lowpass',1300,240,7,.15);osc(t,.16,.16,'sine',210,85,.1);crunch(t+.05,2,.15)},
 thud(){if(!ac)return;const t=now();nz(t,.32,.6,'lowpass',650,70,1,.35);osc(t,.28,.5,'sine',85,38,.3);crunch(t,2,.22)},
 roar(){if(!ac)return;const t=now(),d=1.6,gn=ac.createGain(),sh=ac.createWaveShaper(),lp=ac.createBiquadFilter(),am=ac.createGain(),lf=ac.createOscillator(),lfg=ac.createGain();
  env(gn,t,.12,.55,d);sh.curve=AU.dist;lp.type='lowpass';lp.Q.value=4;lp.frequency.setValueAtTime(300,t);lp.frequency.linearRampToValueAtTime(1500,t+.25);lp.frequency.exponentialRampToValueAtTime(220,t+d);
  for(const[f,dt]of[[55,0],[82.5,7],[110,-9],[41,4],[146,12]]){const o=ac.createOscillator();o.type='sawtooth';o.detune.value=dt;o.frequency.setValueAtTime(f*.75,t);o.frequency.linearRampToValueAtTime(f*1.25,t+.28);o.frequency.exponentialRampToValueAtTime(f*.55,t+d);o.connect(sh);o.start(t);o.stop(t+d+.2)}
  am.gain.value=.6;lf.frequency.value=31;lfg.gain.value=.45;lf.connect(lfg).connect(am.gain);lf.start(t);lf.stop(t+d+.2);
  sh.connect(lp).connect(am).connect(gn).connect(out(.7));nz(t,d,.28,'bandpass',700,180,1.5,.6,.1);gurgle(t,d*.8,.15,350,22)},
 scream(){if(!ac)return;const t=now();scream(t,R(520,950),R(.55,.95),.14)},
 boom(){if(!ac)return;const t=now();nz(t,1.3,.7,'lowpass',1400,55,1,.7,.004);osc(t,.9,.5,'sine',75,28,.5);for(let k=0;k<6;k++)nz(t+R(.05,.6),.05,.12,'highpass',R(2000,5000),0,1,.5)},
 possess(){if(!ac)return;const t=now();gurgle(t,1.35,.32,700,9);gurgle(t+.2,1.1,.2,320,13);osc(t,1.3,.16,'sawtooth',95,52,.4,.05,320);crunch(t+.3,3,.18);scream(t+.15,R(420,600),.9,.06)},
 burst(){if(!ac)return;const t=now();nz(t,.9,.7,'lowpass',1700,90,1,.5,.004);crunch(t,6,.35);gurgle(t,.6,.25,600,18);osc(t,.5,.45,'sine',70,30,.4)},
 door(){if(!ac)return;const t=now();for(const f of[340,720,1150]){const o=ac.createOscillator(),bp=ac.createBiquadFilter(),gn=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(R(58,72),t);o.frequency.linearRampToValueAtTime(R(45,55),t+1.2);
  bp.type='bandpass';bp.Q.value=18;bp.frequency.setValueAtTime(f,t);bp.frequency.linearRampToValueAtTime(f*.85,t+1.2);env(gn,t,.15,.18,1.1);o.connect(bp).connect(gn).connect(out(.6));o.start(t);o.stop(t+1.4)}
  nz(t+1.15,.25,.45,'bandpass',900,300,4,.7);osc(t+1.15,.3,.35,'sine',70,40,.5)},
 whip(){if(!ac)return;const t=now();nz(t,.2,.32,'bandpass',3200,350,2,.2,.015);nz(t+.16,.03,.5,'highpass',3500,0,1,.45)},
 spit(){if(!ac)return;const t=now();nz(t,.42,.3,'bandpass',1900,650,3,.2);for(let k=0;k<6;k++)nz(t+k*.05,.04,.14,'bandpass',R(800,1800),0,8,.1)},
 sizzle(){if(!ac)return;const t=now();nz(t,.7,.16,'highpass',4200,2500,1,.15,.02);for(let k=0;k<8;k++)nz(t+R(0,.6),.015,.18,'highpass',R(3000,7000),0,1,.1)},
 chime(){if(!ac)return;const t=now();[311,466,622,880].forEach((f,i)=>{osc(t+i*.14,2.4,.05,'sine',f,f*.985,.95,.25);osc(t+i*.14,2.4,.025,'triangle',f*1.006,f*.99,.95,.3)})},
 inject(){if(!ac)return;const t=now();nz(t,.95,.13,'highpass',6500,2500,1,.3,.2);osc(t,1.3,.13,'sawtooth',55,175,.55,.3,420);osc(t,1.3,.08,'sawtooth',58,186,.55,.3,420)},
 clear(){if(!ac)return;const t=now();nz(t,1.4,.5,'lowpass',600,50,1,.7,.01);osc(t,2.4,.14,'sawtooth',55,110,.7,.5,520);osc(t,2.4,.11,'sawtooth',58.3,117,.7,.5,520);osc(t+.3,2,.06,'sine',880,830,.9,.4)}
};

// ---------- ambience: a low drone, vent air, creaks, distant sirens on the surface, a heartbeat when near death ----------
function startAmbience(){
 const lp=ac.createBiquadFilter(),dr=ac.createGain();lp.type='lowpass';lp.frequency.value=150;lp.Q.value=2;dr.gain.value=.055;
 for(const f of[36.7,37.25,55.1]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(lp);o.start()}
 const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.06;lg.gain.value=70;lfo.connect(lg).connect(lp.frequency);lfo.start();
 lp.connect(dr).connect(out(.45));
 const s=ac.createBufferSource(),bp=ac.createBiquadFilter(),ng=ac.createGain(),l2=ac.createOscillator(),l2g=ac.createGain();s.buffer=AU.nb;s.loop=true;
 bp.type='bandpass';bp.frequency.value=320;bp.Q.value=.7;ng.gain.value=.03;l2.frequency.value=.09;l2g.gain.value=.018;l2.connect(l2g).connect(ng.gain);
 s.connect(bp).connect(ng).connect(out(.3));s.start();l2.start();
 setTimeout(creak,4000);setInterval(heartbeat,820)}
function creak(){if(!ac)return;const t=now();
 if(typeof L!=='undefined'&&L&&L.city){const o=ac.createOscillator(),gn=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type='sine';o.frequency.value=720;l.frequency.value=.35;lg.gain.value=170;l.connect(lg).connect(o.frequency);
  env(gn,t,1.2,.018,4.5);o.connect(gn).connect(out(.95));o.start(t);l.start(t);o.stop(t+6);l.stop(t+6)}
 else{const f=R(180,650),o=ac.createOscillator(),bp=ac.createBiquadFilter(),gn=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*R(.7,.9),t+1.3);
  bp.type='bandpass';bp.Q.value=28;bp.frequency.value=f*2;env(gn,t,.3,.06,1.1);o.connect(bp).connect(gn).connect(out(.95));o.start(t);o.stop(t+1.6);
  if(Math.random()<.5)nz(t+R(1,2),.2,.12,'bandpass',R(200,400),0,3,.95);if(Math.random()<.25)scream(t+R(.5,2),R(380,560),R(.8,1.3),.018)}
 setTimeout(creak,R(6000,16000))}
function heartbeat(){if(!ac||typeof P==='undefined'||!P||state!=='play'||P.bio>2)return;const t=now();osc(t,.13,.45,'sine',62,40,.1);osc(t+.19,.11,.32,'sine',57,38,.1)}

// ---------- metal, steam and voice sounds ----------
Object.assign(sfx,{
 // a struck steel grate: inharmonic partials ringing through the reverb
 clang(heavy){if(!ac)return;const t=now(),b=heavy?140:260;for(const[m,v]of[[1,.16],[2.76,.1],[5.4,.06],[8.9,.035]])osc(t,heavy?1.1:.6,v,'sine',b*m*R(.98,1.02),b*m*.97,.6,.002);nz(t,.06,.3,'highpass',2500,0,1,.4)},
 // metal bending under strain
 creak(heavy){if(!ac)return;const t=now(),f=R(heavy?90:150,heavy?140:260),o=ac.createOscillator(),bp=ac.createBiquadFilter(),gn=ac.createGain();o.type='sawtooth';
  o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*R(.6,.8),t+.35);bp.type='bandpass';bp.Q.value=14;bp.frequency.value=f*R(5,9);env(gn,t,.04,.16,.32);o.connect(bp).connect(gn).connect(out(.5));o.start(t);o.stop(t+.45)},
 // a grate ripped out of the wall
 tear(heavy){if(!ac)return;const t=now();this.creak(heavy);nz(t,.5,.5,'bandpass',1800,400,3,.5,.005);for(let k=0;k<5;k++)this.clang&&osc(t+k*R(.04,.09),.5,.08,'sine',R(300,1200),0,.6,.002);nz(t,.9,.45,'lowpass',900,60,1,.6);if(heavy)osc(t,.8,.4,'sine',60,30,.5)},
 steam(v){if(!ac)return;const t=now();nz(t,1.2,.22*v,'highpass',3000,1800,.8,.25,.03);nz(t,1.2,.12*v,'bandpass',700,500,1,.3,.05)},
 // a choked, terrified breath under a plea
 whimper(fem){if(!ac)return;const t=now();scream(t,fem?R(560,700):R(300,380),R(.35,.5),.035);nz(t+.05,.4,.06,'bandpass',1800,900,2,.3,.05)},
 // a muffled scream cut off mid-breath
 choke(){if(!ac)return;const t=now();scream(t,R(450,700),.35,.08);gurgle(t+.2,.6,.2,420,16)}
});
