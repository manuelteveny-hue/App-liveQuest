// LiveQuest V464 — resilient cache and audio range requests.
const CACHE='livequest-mobile-476-cuisine';
const CORE=['./cuisine.js?v=476','./cuisine.css?v=476','./noel-2026.js?v=474','./tranquillite.js?v=472','./','./index.html','./manifest.webmanifest','./icon.svg','./renouveau.js?v=471','./weather-detail.js?v=469','./weather-detail.css?v=469','./radar-widget.js?v=468','./fishing-save-470.js?v=470'];
const ASSETS=[
 './cuisine.webp?v=475',
 './fishing-art.js',
 './fishing-cruise-ship-455.svg',
 './fishing-cruise-liner-453.jpg',
 './fishing-cruise-casino-453.jpg',
 './fishing-cruise-poker-459.jpg',
 './fishing-cruise-restaurant-456.jpg',
 './fishing-cruise-bridge-456.jpg',
 './fishing-cruise-pool-456.jpg',
 './fishing-cruise-swim-460.webp',
 './fishing-cruise-stern-458.jpg',
 './fishing-cruise-island-458.jpg',
 './fishing-cruise-cabin-452.webp',
 './fishing-cruise-water-451.svg',
 './fishing-world.js?v=450',
 './fishing-poker-463.js?v=463',
 './fishing-cruise-437.js?v=463',
 './fishing-cruise-437.css?v=463',
 './lifequest-cat-atlas.webp?v=287',
 './fishing-scenes-art.js?v=252',
 './fishing-voyage-art-344.js?v=344',
 './fishing-lighthouse-island-377.webp',
 './fishing-house-art-350.webp?v=351',
 './fishing-house-grass-379.webp?v=379',
 './fishing-house-wife-353.js?v=452',
 './fishing-contest-sprites-282.js?v=282',
 './fishing-contest-harbor-283.js?v=283',
 './fishing-contest-river-clean-373.webp',
 './fishing-contest-river-land-374.webp?v=378',
 './fishing-contest-river-front-374.webp?v=378',
 './fishing-contest-river-water-374.webp?v=378',
 './fishing-contest-river-willow-384.svg?v=384',
 './fishing-shop-art-255.js',
 './fishing-shop-original.webp',
 './fishing-shop-gestures-264.js',
 './fishing-records-art-257.js',
 './ologram-workspace.js?v=21',
 './fishing-music-431.js?v=464',
 './fishing-theme-v8.mp3'
];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(CORE);
 // A missing optional illustration must not prevent the entire update.
 await Promise.allSettled(ASSETS.map(url=>c.add(url)));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('livequest-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
async function rangedResponse(cached,range){
  if(!range)return cached;
  // Safari requests byte ranges for MP3s. A complete cached file can answer
  // a range offline; never return a full 200 body for a partial request.
  const data=await cached.arrayBuffer(),size=data.byteLength;
  const match=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  let start=0,end=size-1;
  if(match&&(match[1]||match[2])){
   if(!match[1]){const n=Number(match[2]);start=Math.max(0,size-n);if(n<=0)start=size}
   else{start=Number(match[1]);if(match[2])end=Math.min(end,Number(match[2]))}
   if(start<=end&&start<size){
    const headers=new Headers(cached.headers);headers.delete('Content-Encoding');headers.delete('Content-Range');
    headers.set('Content-Range','bytes '+start+'-'+end+'/'+size);
    headers.set('Content-Length',String(end-start+1));headers.set('Accept-Ranges','bytes');
    return new Response(data.slice(start,end+1),{status:206,headers});
   }
  }
  return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
}
async function cachedResponse(request,cache){
 const cached=await cache.match(request,{ignoreVary:true});
 if(cached)return rangedResponse(cached,request.headers.get('range'));
 if(request.mode==='navigate')return (await cache.match('./index.html'))||Response.error();
 return Response.error();
}
self.addEventListener('fetch',e=>{
 const request=e.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const fresh=request.mode==='navigate'||/\.(?:js|css)$/.test(url.pathname);
   const response=await fetch(request,fresh?{cache:'no-cache'}:undefined);
   // Cache only complete responses. Cache.put rejects 206 and no-store
   // assets may be non-cacheable; neither case should break playback.
   if(response.status===200&&!request.headers.has('range')){
    try{await cache.put(request,response.clone())}catch{}
   }
   if(response.status===200&&request.headers.has('range'))return rangedResponse(response,request.headers.get('range'));
   if(response.status>=500){const fallback=await cachedResponse(request,cache);if(fallback.type!=='error')return fallback}
   return response;
  }catch{return cachedResponse(request,cache)}
 })());
});
self.addEventListener('push',e=>{let p={};try{p=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(p.title||'LiveQuest',{body:p.body||'Une nouvelle quête t’attend.',icon:'./icon.svg',data:{url:'./'}}))});self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
