/* LiveQuest — isolated versioned cache. Save data lives outside Cache Storage. */
const CACHE='livequest-mobile-426-audit-lumieres-du-large';
const CORE=[
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./fishing-art.js",
  "./fishing-scenes-art.js?v=252",
  "./fishing-voyage-art-344.js?v=344",
  "./fishing-house-wife-353.js?v=397",
  "./fishing-shop-art-255.js",
  "./fishing-shop-gestures-264.js",
  "./fishing-records-art-257.js",
  "./ologram-workspace.js?v=21",
  "./fishing-music-422.js?v=422"
];
const OPTIONAL=[
  "./lifequest-cat-atlas.webp?v=287",
  "./fishing-lighthouse-island-377.webp",
  "./fishing-house-art-350.webp?v=351",
  "./fishing-house-grass-379.webp?v=379",
  "./fishing-contest-sprites-282.js?v=282",
  "./fishing-contest-harbor-283.js?v=283",
  "./fishing-contest-river-clean-373.webp",
  "./fishing-contest-river-land-374.webp?v=378",
  "./fishing-contest-river-front-374.webp?v=378",
  "./fishing-contest-river-water-374.webp?v=378",
  "./fishing-contest-river-willow-384.svg?v=384"
];
const scope=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE.map(url=>new Request(new URL(url,scope),{cache:'reload'})));
  // A missing illustration must not prevent the entire PWA update.
  await Promise.allSettled(OPTIONAL.map(url=>cache.add(new Request(new URL(url,scope),{cache:'reload'}))));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k.startsWith('livequest-')&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const request=e.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  const relative=url.pathname.slice(scope.pathname.length);
  const navigation=request.mode==='navigate'&&(relative===''||relative==='index.html');
  const staticAsset=/\.(?:js|css|webp|png|jpe?g|svg|ico|woff2?|webmanifest|mp3|ogg|wav)$/i.test(relative);
  // Do not store encrypted project data, API responses, or unrelated pages.
  if(!navigation&&!staticAsset)return;
  const key=navigation?new URL('index.html',scope).href:request;
  const network=fetch(request,(navigation||/\.js$/i.test(relative))?{cache:'no-store'}:undefined);
  e.waitUntil(network.then(async response=>{
    if(!response.ok||response.type==='opaque')return;
    const copy=response.clone();
    try{await (await caches.open(CACHE)).put(key,copy)}catch(error){console.warn('LiveQuest cache write failed',error)}
  }).catch(()=>{}));
  const offline=async()=>{
    try{return await (await caches.open(CACHE)).match(key)||Response.error()}catch{return Response.error()}
  };
  e.respondWith(network.then(response=>response.status>=500?offline().then(cached=>cached.type==='error'?response:cached):response).catch(offline));
});
self.addEventListener('push',e=>{let p={};try{p=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(p.title||'LiveQuest',{body:p.body||'Une nouvelle quête t’attend.',icon:'./icon.svg',data:{url:'./'}}))});self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
