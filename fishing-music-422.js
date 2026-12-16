/* Le Petit Pêcheur — L'Heure bleue. Original 16-bar ambient score, 54 BPM.
   Independent of fishing simulation, persistence and input handling. */
(()=>{
'use strict';
if(window.__fishingMusic422)return;
window.__fishingMusic422=true;
const Audio=window.AudioContext||window.webkitAudioContext;
if(!Audio)return;
const key='livequest-fishing-music-v1',beat=60/54,bar=beat*4;
let enabled=true;try{enabled=localStorage.getItem(key)!=='off'}catch{}
// Eight slowly evolving chords; one harmony every two bars.
const chords=[
 [48,55,59,64,67],[48,55,59,64,67],
 [45,52,55,59,64],[45,52,55,59,64],
 [41,48,55,57,64],[41,48,55,57,64],
 [48,55,59,62,64],[48,55,59,62,64],
 [50,57,60,64,65],[50,57,60,64,65],
 [45,52,55,59,64],[45,52,55,59,64],
 [41,48,55,57,64],[41,48,55,57,64],
 [48,55,59,62,64],[48,55,59,62,64]
];
// Deliberate silence, irregular entrances, no repeating arpeggio or beat.
// [entrance in beats, MIDI note, length in beats, relative touch]
const tune=[
 [[1.05,64,2.4,.83]],
 [[.75,67,2.5,.72]],
 [[1.55,69,2.2,.78]],
 [],
 [[.5,64,2.8,.74]],
 [[1.8,60,1.9,.66]],
 [[.4,62,1.4,.70],[2.65,67,1.15,.62]],
 [],
 [[1.2,65,2.5,.79]],
 [[.55,64,2.6,.68]],
 [[1.7,59,2.05,.70]],
 [],
 [[.8,64,2.7,.76]],
 [[2.05,60,1.65,.65]],
 [[.65,62,1.5,.68],[2.8,64,1,.59]],
 []
];
let ctx,master,mix,button,timer=0,next=0,measure=0,active=false,resuming=false,unlocked=false,lastGain=-1,pageInactive=false;
const voices=new Set();
function focused(){return document.body?.classList.contains('fishingOnly207')===true}
function phoneBusy(){const p=document.querySelector('#coastWidget .fishPhone236'),d=p?.querySelector('.fishPhoneDialog236');return !!(p&&!p.hidden&&(p.dataset.ringing==='true'||(d&&!d.hidden)))}
function shouldPlay(){return enabled&&focused()&&!document.hidden&&!pageInactive}
function target(){return !shouldPlay()?0:phoneBusy() ? .065 : .31}
function setLevel(v){if(!ctx||!master||v===lastGain)return;lastGain=v;const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(v,t,.22)}
function voice(midi,time,duration,volume,kind){
 const f=440*Math.pow(2,(midi-69)/12),g=ctx.createGain(),pad=kind==='pad';
 const attack=pad?2.45:.042,release=pad?2.8:1.55,end=time+duration+release;
 g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(volume,time+attack);
 g.gain.exponentialRampToValueAtTime(volume*(pad?.80:.20),time+Math.max(attack+.015,duration));
 g.gain.exponentialRampToValueAtTime(.0001,end);g.connect(mix);
 // Soft felt-piano approximation: the upper partials decay faster than the fundamental.
 // Pad uses nearly pure sines with subtle detuning, rather than a rhythmic synth.
 const partials=pad?[[1,.68],[1.0018,.32],[2,.045]]:[[1,1],[2.002,.22],[3.008,.065],[4.02,.022]];
 const group={g,oscs:[],remaining:partials.length};voices.add(group);
 for(const [ratio,amp] of partials){
  const o=ctx.createOscillator(),a=ctx.createGain();o.type='sine';o.frequency.value=f*ratio;
  a.gain.setValueAtTime(amp,time);
  if(!pad&&ratio>1.5)a.gain.exponentialRampToValueAtTime(Math.max(.0001,amp*.035),time+.28+1.1/ratio);
  o.connect(a);a.connect(g);group.oscs.push(o);o.start(time);o.stop(end+.02);
  o.onended=()=>{o.disconnect();a.disconnect();if(--group.remaining===0){g.disconnect();voices.delete(group)}};
 }
}
function playBar(i,t){
 const c=chords[i];
 if(i%2===0){
  // One sustained, cross-fading bed; absolutely no repeating bass pulse.
  c.forEach((n,k)=>voice(n,t+k*.035,bar*2-.45,k===0?.025:.017,'pad'));
 }
 tune[i].forEach(([b,n,d,touch])=>voice(n,t+b*beat,d*beat,.083*touch,'piano'));
}
function addAmbience(){
 // Short, quiet stereo room impulse, generated once; no download or audio asset.
 try{
  const length=Math.floor(ctx.sampleRate*3.1),impulse=ctx.createBuffer(2,length,ctx.sampleRate);
  let seed=8731;
  for(let ch=0;ch<2;ch++){
   const a=impulse.getChannelData(ch);
   for(let i=0;i<length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    a[i]=(seed/4294967296*2-1)*Math.pow(1-i/length,3.8)*Math.min(1,i/(ctx.sampleRate*.025));
   }
  }
  const room=ctx.createConvolver(),wet=ctx.createGain();room.buffer=impulse;wet.gain.value=.24;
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
function schedule(){if(!ctx||ctx.state!=='running'||!active)return;const now=ctx.currentTime;if(next<now+.015)next=now+.06;while(next<now+.2){playBar(measure,next);measure=(measure+1)%chords.length;next+=bar}}
function sync(){
 if(pageInactive)return;if(focused())updateButton();if(!ctx)return;
 if(!shouldPlay()){setLevel(0);if(active){active=false;next=0;clearTimeout(timer);timer=setTimeout(()=>{timer=0;if(!shouldPlay())clearVoices()},700)}if(focused())updateButton();return}
 clearTimeout(timer);timer=0;
 if(ctx.state!=='running'){updateButton();return}
 if(!active){clearVoices();active=true;next=ctx.currentTime+.09}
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
