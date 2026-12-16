/* Le Petit Pêcheur — Au-delà des eaux (V8), original theme. */
(()=>{
'use strict';
if(window.__fishingMusic422)return;
window.__fishingMusic422=true;
const Audio=window.AudioContext||window.webkitAudioContext;
if(!Audio)return;
const key='livequest-fishing-music-v1';
const theme=new URL('fishing-theme-v8.mp3',document.currentScript?.src||document.baseURI).href;
let enabled=true;try{enabled=localStorage.getItem(key)!=='off'}catch{}
let ctx,master,buffer,loading,source,button,stopTimer=0,offset=0,startedAt=0,lastGain=-1,unlocked=false,resuming=false,retryAt=0,pageActive=true;
function focused(){return document.body?.classList.contains('fishingOnly207')===true}
function wanted(){return pageActive&&enabled&&focused()&&!document.hidden}
function phoneBusy(){const p=document.querySelector('#coastWidget .fishPhone236'),d=p?.querySelector('.fishPhoneDialog236');return !!(p&&!p.hidden&&(p.dataset.ringing==='true'||(d&&!d.hidden)))}
function target(){return wanted()?(phoneBusy()?.065:.31):0}
function setLevel(v){
 if(!ctx||!master||v===lastGain)return;
 lastGain=v;const t=ctx.currentTime;
 master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(v,t,.22)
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
 source=s;s.onended=()=>{if(source===s){source=null;updateButton()}try{s.disconnect()}catch{}}
}
function loadTheme(){
 if(buffer||loading||!ctx||Date.now()<retryAt)return;
 const current=ctx;
 loading=fetch(theme).then(r=>{if(!r.ok)throw Error('Music HTTP '+r.status);return r.arrayBuffer()})
 .then(data=>new Promise((resolve,reject)=>{current.decodeAudioData(data,resolve,reject)}))
 .then(decoded=>{if(ctx===current)buffer=decoded})
 .catch(()=>{retryAt=Date.now()+5000})
 .finally(()=>{loading=null;sync()})
}
function init(){
 if(ctx&&ctx.state!=='closed')return;
 ctx=new Audio();lastGain=-1;master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
 buffer=null;loading=null;source=null;offset=0;
 ctx.addEventListener('statechange',()=>{if(ctx.state!=='running')stop();else unlocked=true;sync()})
}
function playing(){return !!(wanted()&&ctx?.state==='running'&&source)}
function updateButton(){
 const head=document.querySelector('#coastWidget .fishHead90'),exit=head?.querySelector('[data-fish-action="exit"]');
 if(!head||!exit)return;
 if(!button||!button.isConnected){
  button=document.createElement('button');button.type='button';button.className='fishMusic422';
  button.style.cssText='flex:0 0 auto;min-width:36px;min-height:36px;padding:5px 8px;font-size:15px;line-height:1;opacity:.82;background:#253d50;color:#d0e8f2;border:1px solid #527c90;border-radius:10px';
  button.addEventListener('click',e=>{e.stopPropagation();enabled=!playing();try{localStorage.setItem(key,enabled?'on':'off')}catch{}if(enabled){retryAt=0;unlock(true)}sync()});
  exit.before(button)
 }
 const on=playing(),label=on?'Couper la musique':'Lancer la musique';
 if(button.getAttribute('aria-label')!==label){button.textContent=on?'♫':'♫̸';button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(on));button.title=label}
}
function sync(){
 updateButton();if(!ctx)return;
 if(!wanted()){
  setLevel(0);
  if(document.hidden||ctx.state!=='running')stop();
  else if(source&&!stopTimer)stopTimer=setTimeout(()=>{stopTimer=0;if(!wanted())stop()},750);
  updateButton();return
 }
 clearTimeout(stopTimer);stopTimer=0;
 if(ctx.state!=='running')return;
 loadTheme();
 if(buffer){try{start();setLevel(target())}catch{stop();setLevel(0)}}
 updateButton()
}
function unlock(fromGesture=false){
 if(!wanted()||(!fromGesture&&(!unlocked||resuming)))return;
 try{
  init();
  if(ctx.state==='running'){unlocked=true;sync();return}
  if(resuming)return;
  resuming=true;const current=ctx;
  current.resume().then(()=>{resuming=false;if(current.state==='running')unlocked=true;sync()}).catch(()=>{resuming=false;updateButton()});
  loadTheme()
 }catch{resuming=false;updateButton()}
}
function gesture(e){if(e.target?.closest?.('.fishMusic422'))return;if(wanted())unlock(true)}
document.addEventListener('pointerdown',gesture,{capture:true,passive:true});
document.addEventListener('pointerup',gesture,{capture:true,passive:true});
document.addEventListener('keydown',gesture,true);
document.addEventListener('click',gesture,{capture:true,passive:true});
document.addEventListener('click',gesture,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)unlock();sync()});
window.addEventListener('pagehide',()=>{pageActive=false;setLevel(0);stop()});
window.addEventListener('pageshow',()=>{pageActive=true;unlock();sync()});
const ready=()=>{updateButton();if(document.body)new MutationObserver(()=>{if(focused())unlock();sync()}).observe(document.body,{attributes:true,attributeFilter:['class']});if(focused())unlock();setInterval(sync,200)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
