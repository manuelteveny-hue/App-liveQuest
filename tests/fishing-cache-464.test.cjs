const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const sw=fs.readFileSync(require.resolve('../sw.js'),'utf8');
const root=require('node:path').join(__dirname,'..');
function fixture({offline=false}={}){
 const handlers={},stored=new Map(),adds=[];let puts=0,skipped=false;
 const cache={addAll:async urls=>{adds.push(...urls)},add:async url=>{adds.push(url);if(url.includes('pool'))throw Error('optional missing')},match:async req=>stored.get(typeof req==='string'?req:req.url)?.clone(),put:async()=>{puts++}};
 const self={location:{origin:'https://example.test'},addEventListener:(n,f)=>handlers[n]=f,skipWaiting:async()=>{skipped=true}};
 const context={caches:{open:async()=>cache},self,URL,Headers,Response,fetch:async req=>{if(offline)throw Error('offline');return new Response('123',{status:req.headers.has('range')?206:200})}};
 vm.runInNewContext(sw,context);
 const request=(range)=>({url:'https://example.test/fishing-theme-v8.mp3',method:'GET',mode:'cors',headers:new Headers(range?{range}:{})});
 return {stored,adds,request,stats:()=>({puts,skipped}),install:()=>new Promise((resolve,reject)=>handlers.install({waitUntil:p=>p.then(resolve,reject)})),fetch:req=>new Promise((resolve,reject)=>handlers.fetch({request:req,respondWith:p=>p.then(resolve,reject)}))};
}
test('optional asset failure does not block service-worker installation; theme and scripts exist',async()=>{
 const x=fixture();await x.install();assert.ok(x.stats().skipped);assert.ok(x.adds.includes('./fishing-theme-v8.mp3'));for(const p of x.adds){assert.ok(fs.existsSync(require('node:path').join(root,p.split('?')[0])),p)}
 const html=fs.readFileSync(require.resolve('../index.html'),'utf8');assert.ok(html.includes('fishing-music-431.js?v=464'));assert.ok(sw.includes('fishing-music-431.js?v=464'));
});
test('partial responses are not written into the full-response cache',async()=>{const x=fixture(),r=await x.fetch(x.request('bytes=0-2'));assert.equal(r.status,206);assert.equal(x.stats().puts,0)});
test('offline media range produces exact bytes and correct headers including suffix and invalid ranges',async()=>{
 const x=fixture({offline:true}),req=x.request();x.stored.set(req.url,new Response('0123456789',{headers:{'Content-Type':'audio/mpeg'}}));
 let r=await x.fetch(x.request('bytes=2-5'));assert.equal(r.status,206);assert.equal(r.headers.get('Content-Range'),'bytes 2-5/10');assert.equal(await r.text(),'2345');
 r=await x.fetch(x.request('bytes=-3'));assert.equal(await r.text(),'789');r=await x.fetch(x.request('bytes=20-30'));assert.equal(r.status,416);
});
