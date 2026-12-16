/* Le Petit Pêcheur — Marée tranquille. Original 16-bar score, 72 BPM.
   Independent of fishing simulation, persistence and input handling. */
(()=>{
'use strict';
if(window.__fishingMusic422)return;
window.__fishingMusic422=true;
const Audio=window.AudioContext||window.webkitAudioContext;
if(!Audio)return;
const key='livequest-fishing-music-v1',beat=60/72,bar=beat*4;
let enabled=true;try{enabled=localStorage.getItem(key)!=='off'}catch{}
const chords=[
 [48,55,59,64],[47,55,59,62],[45,52,55,60],[41,48,52,57],
 [50,57,60,65],[43,50,55,62],[48,55,59,64],[43,50,57,62],
 [45,52,55,60],[40,47,55,59],[41,48,52,57],[48,55,59,64],
 [50,57,60,65],[43,50,55,62],[48,55,57,64],[48,55,59,64]
];
const tune=[
 [[0,64,1],[1.5,67,.7],[2.5,69,1.3]],
 [[0,67,1.1],[1.5,62,.7],[2.5,64,1.1]],
 [[0,60,1.4],[2,64,.7],[3,67,.8]],
 [[0,65,1.5],[2,64,.8],[3,60,.8]],
 [[0,62,1.1],[1.5,65,.7],[2.5,69,1.25]],
 [[0,67,1.5],[2,62,.8]],
 [[0,64,1.3],[2,67,.7],[3,72,.8]],
 [[0,69,1.1],[1.5,67,.8],[2.5,62,1.2]],
 [[0,64,1],[1.5,60,.7],[2.5,69,1.2]],
 [[0,67,1.3],[2,64,.7],[3,59,.8]],
 [[0,60,1.3],[2,65,.8],[3,69,.8]],
 [[0,67,1.7],[2.5,64,1.1]],
 [[0,65,.9],[1.5,62,.75],[2.5,69,1.1]],
 [[0,67,1.4],[2,62,.75],[3,65,.7]],
 [[0,64,1.2],[1.5,62,.8],[2.5,60,1.2]],
 [[0,60,2.1]]
];
let ctx,master,mix,button,timer=0,next=0,measure=0,active=false,resuming=false,suspending=false,lastGain=-1,pageInactive=false;
const voices=new Set();
function focused(){return document.body?.classList.contains('fishingOnly207')===true}
function phoneBusy(){const p=document.querySelector('#coastWidget .fishPhone236'),d=p?.querySelector('.fishPhoneDialog236');return !!(p&&!p.hidden&&(p.dataset.ringing==='true'||(d&&!d.hidden)))}
function shouldPlay(){return enabled&&focused()&&!document.hidden&&!pageInactive}
function target(){return !shouldPlay()?0:phoneBusy() ? .09 : .38}
function setLevel(v){if(!ctx||!master||v===lastGain)return;lastGain=v;const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(v,t,.22)}
function voice(midi,time,duration,volume,kind){
 const f=440*Math.pow(2,(midi-69)/12),g=ctx.createGain(),pad=kind==='pad';
 const attack=pad ? .48:.025,release=pad ? .7:.55,end=time+duration+release;
 g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(volume,time+attack);
 g.gain.exponentialRampToValueAtTime(volume*(pad ? .72:.27),time+Math.max(attack+.015,duration));
 g.gain.exponentialRampToValueAtTime(.0001,end);g.connect(mix);
 const partials=pad?[[1,1],[2,.10]]:kind==='lead'?[[1,1],[2,.22],[3,.055]]:[[1,1],[2,.12]];
 const group={g,oscs:[],remaining:partials.length};voices.add(group);
 for(const [ratio,amp] of partials){const o=ctx.createOscillator(),a=ctx.createGain();o.type='sine';o.frequency.value=f*ratio;a.gain.value=amp;o.connect(a);a.connect(g);group.oscs.push(o);o.start(time);o.stop(end+.02);o.onended=()=>{o.disconnect();a.disconnect();if(--group.remaining===0){g.disconnect();voices.delete(group)}}}
}
function playBar(i,t){
 const c=chords[i];
 voice(c[0],t,beat*2.7,.105,'bass');
 voice(c[1],t+beat*2,beat*1.6,.045,'bass');
 for(let k=1;k<c.length;k++)voice(c[k],t+beat*.09*k,beat*3.35,.022,'pad');
 [[.5,1],[1.25,2],[2.25,3],[3.25,2]].forEach(([b,n])=>voice(c[n]+12,t+beat*b,beat*.35,.035,'pluck'));
 tune[i].forEach(([b,n,d])=>voice(n,t+b*beat,d*beat,.105,'lead'));
}
function clearVoices(){for(const v of voices){for(const o of v.oscs)try{o.stop()}catch{}try{v.g.disconnect()}catch{}}voices.clear()}
function init(){if(ctx)return;ctx=new Audio();master=ctx.createGain();mix=ctx.createGain();mix.gain.value=.8;master.gain.value=0;mix.connect(master);master.connect(ctx.destination);ctx.addEventListener('statechange',()=>{if(ctx.state!=='running'){active=false;next=0;clearVoices()}if(!suspending)sync()})}
function updateButton(){
 const head=document.querySelector('#coastWidget .fishHead90'),exit=head?.querySelector('[data-fish-action="exit"]');
 if(!head||!exit)return;
 if(!button||!button.isConnected){button=document.createElement('button');button.type='button';button.className='fishMusic422';button.style.cssText='flex:0 0 auto;min-width:36px;min-height:36px;padding:5px 8px;font-size:15px;line-height:1;opacity:.82;background:#253d50;color:#d0e8f2;border:1px solid #527c90;border-radius:10px';button.addEventListener('click',e=>{e.stopPropagation();enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}if(enabled)unlock(true);sync()});exit.before(button)}
 const label=enabled?'Couper la musique':'Activer la musique';if(button.getAttribute('aria-label')!==label){button.textContent=enabled?'♫':'♫̸';button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(enabled));button.title=label}
}
function schedule(){if(!ctx||ctx.state!=='running'||!active)return;const now=ctx.currentTime;if(next<now+.015)next=now+.06;while(next<now+.2){playBar(measure,next);measure=(measure+1)%chords.length;next+=bar}}
function pauseContext(){if(!ctx||ctx.state!=='running'||suspending)return;suspending=true;ctx.suspend().catch(()=>{}).finally(()=>{suspending=false;if(shouldPlay())unlock()})}
function sync(){
 if(!pageInactive&&focused())updateButton();if(!ctx)return;
 if(pageInactive){setLevel(0);pauseContext();return}
 if(!shouldPlay()){setLevel(0);active=false;next=0;if(!timer&&!suspending&&ctx.state==='running'){timer=setTimeout(()=>{timer=0;if(!shouldPlay()){clearVoices();pauseContext()}},700)}return}
 clearTimeout(timer);timer=0;
 if(ctx.state!=='running'){if(!resuming&&!suspending&&ctx.state==='suspended')unlock();return}
 if(!active){clearVoices();active=true;next=ctx.currentTime+.09}
 setLevel(target());schedule();
}
function unlock(fromGesture=false){
 if(!shouldPlay()||(resuming&&!fromGesture)||suspending)return;
 try{init();if(ctx.state==='running'){sync();return}resuming=true;ctx.resume().then(()=>{resuming=false;sync()}).catch(()=>{resuming=false})}catch{resuming=false}
}
function gesture(){if(enabled&&focused()&&!document.hidden)unlock(true)}
document.addEventListener('pointerdown',gesture,{capture:true,passive:true});
document.addEventListener('pointerup',gesture,{capture:true,passive:true});
document.addEventListener('keydown',gesture,true);
document.addEventListener('click',gesture,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)unlock();sync()});
window.addEventListener('pagehide',()=>{pageInactive=true;clearTimeout(timer);timer=0;setLevel(0);clearVoices();active=false;next=0;pauseContext()});
window.addEventListener('pageshow',()=>{pageInactive=false;unlock();sync()});
const ready=()=>{updateButton();if(document.body)new MutationObserver(()=>{if(focused())unlock();sync()}).observe(document.body,{attributes:true,attributeFilter:['class']});if(focused())unlock();setInterval(sync,100)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
