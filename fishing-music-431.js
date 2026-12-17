/* Le Petit Pêcheur — Au-delà des eaux (V8), original theme.
 * Playback is unlocked by a user gesture, with a native media fallback.
 */
(()=>{
'use strict';
if(window.__fishingMusic422)return;
window.__fishingMusic422=true;
const Audio=window.AudioContext||window.webkitAudioContext;
const key='livequest-fishing-music-v1';
const theme=new URL('fishing-theme-v8.mp3',document.currentScript?.src||document.baseURI).href;
let enabled=true;try{enabled=localStorage.getItem(key)!=='off'}catch{}
let ctx,master,buffer,loading,source,stopTimer=0,offset=0,startedAt=0,lastGain=-1,unlocked=false,resuming=false,pageActive=true;
let media,mediaPending=false,mediaUnlocked=false,failed=false,blocked=false,preferMedia=!Audio;
const volume=.56,duck=.12;
function focused(){return document.body?.classList.contains('fishingOnly207')===true}
function wanted(){return pageActive&&enabled&&focused()&&!document.hidden}
function phoneBusy(){const p=document.querySelector('#coastWidget .fishPhone236'),d=p?.querySelector('.fishPhoneDialog236');return !!(p&&!p.hidden&&(p.dataset.ringing==='true'||(d&&!d.hidden)))}
function target(){return wanted()?(phoneBusy()?duck:volume):0}
function setLevel(v){
 if(!ctx||!master||v===lastGain)return;
 lastGain=v;const t=ctx.currentTime;
 master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(v,t,.18)
}
function stop(){
 clearTimeout(stopTimer);stopTimer=0;
 if(!source)return;
 const old=source;source=null;
 if(buffer&&ctx)offset=(offset+Math.max(0,ctx.currentTime-startedAt))%buffer.duration;
 try{old.stop()}catch{}try{old.disconnect()}catch{}
}
function start(){
 if(source||!buffer||!ctx||ctx.state!=='running'||!wanted())return;
 const s=ctx.createBufferSource();s.buffer=buffer;s.loop=true;s.connect(master);
 startedAt=ctx.currentTime;s.start(startedAt,offset%buffer.duration);
 source=s;s.onended=()=>{if(source===s){source=null;updateButtons()}try{s.disconnect()}catch{}}
}
function switchToMedia(){
 preferMedia=true;resuming=false;setLevel(0);stop();blocked=false;
}
function loadTheme(){
 if(buffer||loading||!ctx||preferMedia||failed)return;
 const current=ctx;
 loading=Promise.resolve().then(()=>fetch(theme)).then(r=>{if(!r.ok)throw Error('Music HTTP '+r.status);return r.arrayBuffer()})
 .then(data=>new Promise((resolve,reject)=>{current.decodeAudioData(data,resolve,reject)}))
 .then(decoded=>{if(ctx===current&&decoded.duration>0)buffer=decoded;else throw Error('Empty music')})
 .catch(()=>{if(ctx===current){switchToMedia();playMedia(false)}})
 .finally(()=>{loading=null;sync()})
}
function init(){
 if(ctx&&ctx.state!=='closed')return;
 const current=ctx=new Audio();lastGain=-1;master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
 buffer=null;loading=null;source=null;offset=0;
 current.addEventListener('statechange',()=>{if(ctx!==current)return;if(current.state!=='running')stop();else unlocked=true;sync()})
}
function makeMedia(){
 if(media)return media;
 const a=media=document.createElement('audio');a.src=theme;a.loop=true;a.preload='auto';
 a.setAttribute('playsinline','');a.volume=target();
 a.addEventListener('playing',()=>{mediaUnlocked=true;failed=false;blocked=false;updateButtons()});
 a.addEventListener('pause',updateButtons);
 a.addEventListener('error',()=>{failed=true;mediaPending=false;updateButtons()});
 return a;
}
function playMedia(gesture=false){
 if(!wanted()||mediaPending||(!gesture&&(failed||blocked)))return;
 try{
  const a=makeMedia();if(!a.paused&&!a.ended)return;
  if(gesture){failed=false;blocked=false;if(a.error)a.load()}
  a.volume=target();mediaPending=true;
  Promise.resolve(a.play()).then(()=>{mediaPending=false;if(!wanted())a.pause();updateButtons()}).catch(e=>{mediaPending=false;if(wanted()){blocked=e?.name==='NotAllowedError';failed=!blocked&&e?.name!=='AbortError'}updateButtons()});
 }catch{mediaPending=false;failed=true;updateButtons()}
}
function playing(){return !!(wanted()&&(preferMedia?media&&!media.paused&&!mediaPending:ctx?.state==='running'&&source))}
function pending(){return wanted()&&!failed&&!blocked&&(preferMedia?mediaPending:resuming||!!loading)}
function toggle(e){
 e.stopPropagation();
 if(playing()||pending()){enabled=false;blocked=false}
 else {enabled=true;failed=false;blocked=false;unlock(true)}
 try{localStorage.setItem(key,enabled?'on':'off')}catch{}
 sync()
}
function mountButton(head,before){
 if(!head)return null;
 let button=head.querySelector('.fishMusic422');
 if(!button){
  button=document.createElement('button');button.type='button';button.className='fishMusic422';
  button.style.cssText='flex:0 0 auto;min-width:36px;min-height:36px;padding:5px 8px;font-size:15px;line-height:1;opacity:.92;background:#253d50;color:#d0e8f2;border:1px solid #527c90;border-radius:10px';
  button.addEventListener('click',toggle);
  if(before)before.before(button);else head.append(button)
 }
 return button
}
function updateButtons(){
 const normal=document.querySelector('#coastWidget .fishHead90'),cruise=document.querySelector('#coastWidget .cruiseHead437');
 const on=playing(),wait=pending();
 const label=on?'Couper la musique':wait?'Chargement de la musique — couper':failed?'Musique indisponible — réessayer':blocked?'Relancer la musique':'Lancer la musique';
 const status=on?'on':wait?'loading':failed?'error':blocked?'blocked':'off';
 for(const button of [mountButton(normal,normal?.querySelector('[data-fish-action="exit"]')),mountButton(cruise,cruise?.querySelector('button.cruiseSmall437'))]){
  if(!button)continue;
  if(button.getAttribute('aria-label')!==label){button.textContent=on?'♫':wait?'…':failed?'♫ !':'♫̸';button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(on||wait));button.title=label}button.dataset.musicState=status
 }
}
function sync(){
 updateButtons();
 if(!wanted()){
  setLevel(0);
  if(media&&!media.paused)media.pause();
  if(document.hidden||ctx?.state!=='running')stop();
  else if(source&&!stopTimer)stopTimer=setTimeout(()=>{stopTimer=0;if(!wanted())stop()},650);
  return
 }
 if(preferMedia){if(media&&!media.paused)media.volume=target();else if(mediaUnlocked)playMedia();return}
 clearTimeout(stopTimer);stopTimer=0;
 if(!ctx||ctx.state!=='running')return;
 loadTheme();
 if(buffer){try{start();setLevel(target())}catch{switchToMedia();playMedia()}}
 updateButtons()
}
function unlock(gesture=false){
 if(!wanted())return;
 if(preferMedia){if(gesture||mediaUnlocked)playMedia(gesture);return}
 if(!gesture&&(!unlocked||resuming))return;
 try{
  init();
  if(ctx.state==='running'){unlocked=true;blocked=false;sync();return}
  if(resuming)return;
  resuming=true;const current=ctx;
  const timeout=setTimeout(()=>{if(resuming&&ctx===current&&current.state!=='running'){switchToMedia();playMedia(false);updateButtons()}},2500);
  Promise.resolve(current.resume()).then(()=>{clearTimeout(timeout);resuming=false;if(preferMedia)return;if(current.state==='running'){unlocked=true;blocked=false;sync()}else{switchToMedia();playMedia(false)}}).catch(()=>{clearTimeout(timeout);if(!preferMedia){switchToMedia();playMedia(false)}updateButtons()});
  loadTheme()
 }catch{resuming=false;switchToMedia();playMedia(gesture)}
}
function gesture(e){
 if(e.target?.closest?.('.fishMusic422'))return;
 // Capture handles the cruise's stopped events; bubble handles entry into fishing.
 if(wanted()&&!playing()&&!pending()&&!failed)unlock(true)
}
for(const event of ['pointerup','touchend','keydown','click'])document.addEventListener(event,gesture,{capture:true,passive:true});
document.addEventListener('click',gesture,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)unlock();sync()});
window.addEventListener('pagehide',()=>{pageActive=false;setLevel(0);stop();if(media&&!media.paused)media.pause()});
window.addEventListener('pageshow',()=>{pageActive=true;unlock();sync()});
const ready=()=>{updateButtons();if(document.body)new MutationObserver(()=>{if(focused())unlock(window.navigator?.userActivation?.isActive===true);sync()}).observe(document.body,{attributes:true,attributeFilter:['class']});if(focused())unlock();setInterval(sync,200)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
