/* Le Petit Pêcheur — Les lumières du large. Original 24-bar cinematic score, 58 BPM. */
(()=>{
'use strict';
if(window.__fishingMusic422)return;
window.__fishingMusic422=true;
const Audio=window.AudioContext||window.webkitAudioContext;
if(!Audio)return;
const key='livequest-fishing-music-v1',beat=60/58,bar=beat*4;
let enabled=true;try{enabled=localStorage.getItem(key)!=='off'}catch{}
// Original score in D major / B minor; slow harmonic breathing, no percussion.
const harmony=[
 [47,54,57,62,66],[47,54,57,62,66],
 [43,50,54,57,62],[43,50,54,57,62],
 [50,57,61,64,66],[50,57,61,64,66],
 [45,52,55,59,61],[45,52,55,59,61],
 [47,54,57,62,66],[47,54,57,62,66],
 [40,47,50,55,66],[40,47,50,55,66],
 [43,50,54,57,62],[43,50,54,57,62],
 [45,52,57,61,64],[45,52,57,61,64],
 [42,49,54,57,62],[42,49,54,57,62],
 [43,50,54,59,62],[43,50,54,59,62],
 [45,52,55,59,64],[45,52,55,59,64],
 [50,57,61,64,66],[50,57,61,64,66]
];
// Each entry: onset in beats, pitch, pedal length, touch. 
// Four phrases with a returning original motif, melodic answers, and rubato-like rests.
const tune=[
 [[.38,66,2.4,.74],[2.92,69,1.3,.56]],
 [[.25,71,3.0,.78]],
 [[1.14,69,1.25,.62],[2.78,66,2.0,.60]],
 [[.92,64,2.5,.60]],
 [[1.23,62,2.9,.70]],
 [[2.28,66,1.8,.56]],
 [[.72,64,2.7,.64]],[],
 [[.35,66,2.4,.71],[2.92,69,1.3,.54]],
 [[.32,74,3.0,.76]],
 [[.80,73,1.75,.65],[2.95,71,1.6,.59]],
 [[1.04,67,2.8,.63]],
 [[.56,66,1.4,.62],[2.68,69,1.6,.56]],
 [[.45,71,3.1,.69]],
 [[1.30,69,2.35,.61]],[],
 [[.70,62,1.5,.61],[2.51,66,1.9,.59]],
 [[1.07,69,2.7,.65]],
 [[.46,71,2.0,.70],[2.85,74,1.5,.55]],
 [[.80,73,2.6,.66]],
 [[1.20,69,2.5,.58]],
 [[2.05,64,1.8,.52]],
 [[.63,66,1.7,.60],[2.75,62,2.1,.57]],[]
];
// Rare left-hand notes and a distant airy answer, rather than a repeating accompaniment.
const bassNotes={0:[.05,47],4:[.12,50],8:[.05,47],12:[.12,43],16:[.13,42],22:[.10,50]};
const airNotes={3:[.4,74,2.9],7:[.3,69,2.8],11:[.15,71,3.1],15:[.35,73,2.9],21:[.2,69,3.1]};
let ctx,master,mix,button,timer=0,next=0,measure=0,active=false,resuming=false,unlocked=false,lastGain=-1,pageInactive=false;
const voices=new Set();
function focused(){return document.body?.classList.contains('fishingOnly207')===true}
function phoneBusy(){const p=document.querySelector('#coastWidget .fishPhone236'),d=p?.querySelector('.fishPhoneDialog236');return !!(p&&!p.hidden&&(p.dataset.ringing==='true'||(d&&!d.hidden)))}
function shouldPlay(){return enabled&&focused()&&!document.hidden&&!pageInactive}
function target(){return !shouldPlay()?0:phoneBusy() ? .065 : .31}
function setLevel(v){if(!ctx||!master||v===lastGain)return;lastGain=v;const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(v,t,.22)}
function voice(midi,time,duration,volume,kind){
 const f=440*Math.pow(2,(midi-69)/12),g=ctx.createGain(),pad=kind==='pad',air=kind==='air',piano=!pad&&!air;
 const release=pad?3.5:air?1.7:2.2,end=time+duration+release;
 g.gain.setValueAtTime(.0001,time);
 if(piano){
  // Hammer onset, fast initial decay, long pedal tail: not a sustained sine lead.
  g.gain.exponentialRampToValueAtTime(volume,time+.012);
  g.gain.exponentialRampToValueAtTime(volume*.52,time+.23);
  g.gain.exponentialRampToValueAtTime(volume*.12,time+Math.max(.25,duration));
 }else{
  const attack=pad?2.8:.88;
  g.gain.exponentialRampToValueAtTime(volume,time+attack);
  g.gain.exponentialRampToValueAtTime(volume*.77,time+Math.max(attack+.02,duration));
 }
 g.gain.exponentialRampToValueAtTime(.0001,end);g.connect(mix);
 // Slightly inharmonic piano strings, each with its own damping.
 const partials=pad?[[1,.68],[1.002,.22],[2,.08]]:air?[[1,.85],[2,.13],[3,.035]]:[[1,.75],[.9991,.18],[1.0013,.16],[2.002,.31],[3.008,.16],[4.02,.085],[5.04,.046],[6.075,.022],[7.12,.011]];
 const group={g,oscs:[],remaining:partials.length};voices.add(group);
 for(const [ratio,amp] of partials){
  const o=ctx.createOscillator(),a=ctx.createGain();o.type='sine';o.frequency.value=f*ratio;
  a.gain.setValueAtTime(amp,time);
  if(piano&&ratio>1.5)a.gain.exponentialRampToValueAtTime(Math.max(.0001,amp*.018),time+.22+2.25/(ratio*ratio));
  o.connect(a);a.connect(g);group.oscs.push(o);o.start(time);o.stop(end+.02);
  o.onended=()=>{o.disconnect();a.disconnect();if(--group.remaining===0){g.disconnect();voices.delete(group)}};
 }
}
function playBar(i,t){
 const c=harmony[i];
 if(i%2===0)c.forEach((n,k)=>voice(n,t+k*.04,bar*2-.55,k===0?.016:.012,'pad'));
 const low=bassNotes[i];if(low)voice(low[1],t+low[0]*beat,beat*3.4,.037,'piano');
 tune[i].forEach(([b,n,d,touch])=>voice(n,t+b*beat,d*beat,.105*touch,'piano'));
 const answer=airNotes[i];if(answer)voice(answer[1],t+answer[0]*beat,answer[2]*beat,.017,'air');
}
function addAmbience(){
 // Short, quiet stereo room impulse, generated once; no download or audio asset.
 try{
  const length=Math.floor(ctx.sampleRate*4.2),impulse=ctx.createBuffer(2,length,ctx.sampleRate);
  let seed=8731;
  for(let ch=0;ch<2;ch++){
   const a=impulse.getChannelData(ch);
   for(let i=0;i<length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    a[i]=(seed/4294967296*2-1)*Math.pow(1-i/length,3.8)*Math.min(1,i/(ctx.sampleRate*.025));
   }
  }
  const room=ctx.createConvolver(),wet=ctx.createGain();room.buffer=impulse;wet.gain.value=.29;
  mix.connect(room);room.connect(wet);wet.connect(master);
 }catch{} // Dry playback remains available if convolution isn't supported.
}
function clearVoices(){for(const v of voices){for(const o of v.oscs)try{o.stop()}catch{}try{v.g.disconnect()}catch{}}voices.clear()}
function init(){if(ctx&&ctx.state!=='closed')return;ctx=new Audio();lastGain=-1;master=ctx.createGain();mix=ctx.createGain();mix.gain.value=.8;master.gain.value=0;mix.connect(master);addAmbience();master.connect(ctx.destination);ctx.addEventListener('statechange',()=>{if(ctx.state!=='running'){active=false;next=0;clearVoices()}else unlocked=true;sync()})}
function playing(){return !!(shouldPlay()&&ctx?.state==='running'&&active)}
function updateButton(){
 const head=document.querySelector('#coastWidget .fishHead90'),exit=head?.querySelector('[data-fish-action="exit"]');
 if(!head||!exit)return;
 if(!button||!button.isConnected){button=document.createElement('button');button.type='button';button.className='fishMusic422';button.style.cssText='flex:0 0 auto;min-width:36px;min-height:36px;padding:5px 8px;font-size:15px;line-height:1;opacity:.82;background:#253d50;color:#d0e8f2;border:1px solid #527c90;border-radius:10px';button.addEventListener('click',e=>{e.stopPropagation();enabled=!playing();try{localStorage.setItem(key,enabled?'on':'off')}catch{}if(enabled)unlock(true);sync()});exit.before(button)}
 const on=playing(),label=on?'Couper la musique':'Lancer la musique';if(button.getAttribute('aria-label')!==label){button.textContent=on?'♫':'♫̸';button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(on));button.title=label}
}
function schedule(){if(!ctx||ctx.state!=='running'||!active)return;const now=ctx.currentTime;if(next<now+.015)next=now+.06;while(next<now+.2){playBar(measure,next);measure=(measure+1)%harmony.length;next+=bar}}
function sync(){
 if(pageInactive)return;if(focused())updateButton();if(!ctx)return;
 if(!shouldPlay()){setLevel(0);if(active){active=false;next=0;clearTimeout(timer);timer=setTimeout(()=>{timer=0;if(!shouldPlay())clearVoices()},700)}if(focused())updateButton();return}
 clearTimeout(timer);timer=0;
 if(ctx.state!=='running'){updateButton();return}
 if(!active){clearVoices();measure=measure-measure%2;active=true;next=ctx.currentTime+.09}
 setLevel(target());schedule();updateButton();
}
function unlock(fromGesture=false){
 if(!shouldPlay()||(!fromGesture&&(!unlocked||resuming)))return;
 try{init();if(ctx.state==='running'){unlocked=true;sync();return}resuming=true;const current=ctx;current.resume().then(()=>{resuming=false;if(current.state==='running')unlocked=true;sync()}).catch(()=>{resuming=false;updateButton()})}catch{resuming=false;updateButton()}
}
function gesture(e){if(e.target?.closest?.('.fishMusic422'))return;if(enabled&&focused()&&!document.hidden)unlock(true)}
document.addEventListener('pointerdown',gesture,{capture:true,passive:true});
document.addEventListener('pointerup',gesture,{capture:true,passive:true});
document.addEventListener('keydown',gesture,true);
document.addEventListener('click',gesture,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)unlock();sync()});
window.addEventListener('pagehide',()=>{pageInactive=true;clearTimeout(timer);timer=0;setLevel(0);clearVoices();active=false;next=0});
window.addEventListener('pageshow',()=>{pageInactive=false;unlock();sync()});
const ready=()=>{updateButton();if(document.body)new MutationObserver(()=>{if(focused())unlock();sync()}).observe(document.body,{attributes:true,attributeFilter:['class']});if(focused())unlock();setInterval(sync,100)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
