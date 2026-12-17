const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');
const script=fs.readFileSync(require.resolve('../fishing-music-431.js'),'utf8');
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function fixture({audio=true,decodeFails=false,nativeBlocked=false,pref='on'}={}){
 const listeners={},pages={},store=new Map([['livequest-fishing-music-v1',pref]]);let interval,focused=true,sources=0,stops=0,mediaStarts=0,gain=0;
 const Head=()=>({children:[],querySelector(sel){return sel==='.fishMusic422'?this.children.find(b=>b.className==='fishMusic422'):null},append(b){this.children.push(b)}});
 const normal=Head(),cruise=Head();
 const node=tag=>{const events={},attr={};return {tag,dataset:{},style:{},paused:true,ended:false,addEventListener(n,f){events[n]=f},setAttribute(n,v){attr[n]=v},getAttribute(n){return attr[n]},click(){events.click({stopPropagation(){}})},play(){if(nativeBlocked)return Promise.reject(Object.assign(new Error('blocked'),{name:'NotAllowedError'}));this.paused=false;mediaStarts++;events.playing?.();return Promise.resolve()},pause(){this.paused=true;events.pause?.()}}};
 class AC{constructor(){this.state='suspended';this.currentTime=0;this.listeners={}}createGain(){return {gain:{value:0,cancelScheduledValues(){},setTargetAtTime(v){gain=v}},connect(){}}}createBufferSource(){return {connect(){},start(){sources++},stop(){stops++},disconnect(){}}}resume(){this.state='running';return Promise.resolve()}decodeAudioData(_,ok,bad){decodeFails?bad(Error('bad decode')):ok({duration:96})}addEventListener(n,f){this.listeners[n]=f}}
 const document={body:{classList:{contains:()=>focused}},hidden:false,readyState:'complete',baseURI:'https://example.test/',currentScript:{src:'https://example.test/fishing-music-431.js'},querySelector(sel){return sel.includes('fishHead90')?normal:sel.includes('cruiseHead437')?cruise:null},createElement:node,addEventListener(n,f){(listeners[n]??=[]).push(f)}};
 const window={AudioContext:audio?AC:undefined,addEventListener(n,f){pages[n]=f},navigator:{userActivation:{isActive:false}}};
 const sandbox={document,window,URL,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},MutationObserver:class{observe(){}},fetch:async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(16)}),setInterval:f=>{interval=f},setTimeout,clearTimeout,console};
 vm.runInNewContext(script,sandbox);
 return {normal,cruise,document,store,gesture(){for(const f of listeners.click)f({target:{closest(){return null}}})},click(){normal.children[0].click()},tick(){interval()},hide(){document.hidden=true;listeners.visibilitychange[0]()},show(){document.hidden=false;listeners.visibilitychange[0]()},exit(){focused=false;pages.pagehide()},stats(){return {sources,stops,mediaStarts,gain}}}
}
test('first gesture plays existing theme; both controls reflect state, disabling persists',async()=>{
 const x=fixture();assert.equal(x.normal.children[0].dataset.musicState,'off');x.gesture();await flush();assert.equal(x.stats().sources,1);assert.equal(x.normal.children[0].dataset.musicState,'on');assert.equal(x.cruise.children[0].dataset.musicState,'on');assert.ok(x.stats().gain>0);x.click();assert.equal(x.store.get('livequest-fishing-music-v1'),'off');assert.equal(x.stats().gain,0);x.exit();
});
test('disabled preference is respected until explicit activation',async()=>{
 const x=fixture({pref:'off'});x.gesture();await flush();assert.equal(x.stats().sources,0);x.click();await flush();assert.equal(x.stats().sources,1);x.exit()
});
test('backgrounding stops the track, returning resumes only when enabled',async()=>{
 const x=fixture();x.gesture();await flush();x.hide();assert.equal(x.stats().stops,1);x.show();await flush();assert.equal(x.stats().sources,2);x.exit();
});
test('native fallback works without Web Audio or on a decoding failure',async()=>{
 for(const opts of [{audio:false},{decodeFails:true}]){const x=fixture(opts);x.gesture();await flush();assert.equal(x.stats().mediaStarts,1);assert.equal(x.cruise.children[0].dataset.musicState,'on');x.hide();assert.equal(x.normal.children[0].dataset.musicState,'off');x.exit()}
});
test('native autoplay denial is shown and can be retried by explicit tap',async()=>{
 const x=fixture({audio:false,nativeBlocked:true});x.gesture();await flush();assert.equal(x.normal.children[0].dataset.musicState,'blocked');x.click();await flush();assert.equal(x.normal.children[0].dataset.musicState,'blocked');x.exit()
});
