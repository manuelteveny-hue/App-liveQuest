/* LiveQuest radar — ordinary image tiles, no WebGL or geolocation permission. */
(function(root){
  'use strict';
  const TILE=256, LAT=48.8566, LON=2.3522;
  const METADATA='https://api.rainviewer.com/public/weather-maps.json';
  function worldPoint(lat,lon,z) {
    const size=TILE*2**z, phi=lat*Math.PI/180;
    return {x:(lon+180)/360*size,y:(1-Math.asinh(Math.tan(phi))/Math.PI)/2*size};
  }
  function visibleTiles(width,height,zoom,tileZoom,lat=LAT,lon=LON) {
    const scale=2**(zoom-tileZoom), size=TILE*scale, center=worldPoint(lat,lon,zoom);
    const left=center.x-width/2, top=center.y-height/2, result=[];
    for(let y=Math.floor(top/size);y<Math.ceil((top+height)/size);y++) {
      if(y<0||y>=2**tileZoom) continue;
      for(let x=Math.floor(left/size);x<Math.ceil((left+width)/size);x++) {
        const wrapped=((x%2**tileZoom)+2**tileZoom)%2**tileZoom;
        result.push({x:wrapped,y,z:tileZoom,left:x*size-left,top:y*size-top,size});
      }
    }
    return result;
  }
  function parseMetadata(data) {
    const host=new URL(data?.host);
    if(host.protocol!=='https:'||!(host.hostname==='rainviewer.com'||host.hostname.endsWith('.rainviewer.com'))) throw Error('Radar host');
    if(!Array.isArray(data.radar?.past)) throw Error('Radar timeline');
    const frames=data.radar.past.filter(x=>Number.isFinite(x.time)&&typeof x.path==='string'&&/^\/v2\/radar\/[\w-]+$/.test(x.path)).sort((a,b)=>a.time-b.time).slice(-6);
    if(!frames.length) throw Error('Radar frames unavailable');
    return {host:host.origin,frames};
  }
  if(typeof module!=='undefined'&&module.exports) module.exports={worldPoint,visibleTiles,parseMetadata};
  if(typeof document==='undefined') return;
  let metadata=null, lastMeta=0, pendingMeta=null;
  const cache=new Map();
  function getImage(url) {
    if(cache.has(url)) {
      const entry=cache.get(url); cache.delete(url);cache.set(url,entry);return entry;
    }
    const img=new Image();
    img.alt='';img.draggable=false;img.decoding='async';
    const result=new Promise(resolve=>{
      let timer=setTimeout(()=>finish(false),12000);
      function finish(ok){clearTimeout(timer);img.onload=null;img.onerror=null;if(!ok)cache.delete(url);resolve(ok?img:null)}
      img.onload=()=>finish(true);img.onerror=()=>finish(false);img.src=url;
    });
    cache.set(url,result);
    while(cache.size>100) cache.delete(cache.keys().next().value);
    return result;
  }
  async function getMetadata(force) {
    if(metadata&&Date.now()-lastMeta<(force?60000:300000))return metadata;
    if(pendingMeta)return pendingMeta;
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000);
    pendingMeta=(async()=>{
      try{
        const res=await fetch(METADATA,{signal:ctrl.signal});
        if(!res.ok)throw Error('Radar '+res.status);
        metadata=parseMetadata(await res.json());lastMeta=Date.now();return metadata;
      }finally{clearTimeout(timer);pendingMeta=null}
    })();
    return pendingMeta;
  }
  function createRadar(mount) {
    mount.classList.add('lqw-radar-widget');
    mount.innerHTML=`
      <div class="lqw-map" role="group" aria-label="Carte du radar de précipitations autour de Paris">
        <div class="lqw-map-layer lqw-base"></div><div class="lqw-map-layer lqw-radar-images"></div>
        <span class="lqw-paris-marker" aria-hidden="true"><i></i> Paris</span>
        <div class="lqw-map-zoom" role="group" aria-label="Zoom cartographique"><button type="button" aria-label="Zoom avant">+</button><button type="button" aria-label="Zoom arrière">−</button></div>
        <a class="lqw-map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>
      </div>
      <div class="lqw-radar-legend"><span>Pluie faible</span><i></i><span>Forte</span></div>
      <div class="lqw-timebar">
        <button type="button" class="lqw-radar-play" aria-label="Animer les dernières observations" disabled>▶</button>
        <div><p class="lqw-radar-time" aria-live="polite">Chargement du radar…</p><input type="range" min="0" max="0" value="0" step="1" aria-label="Heure de l’observation radar" disabled></div>
        <button class="lqw-radar-live" type="button" disabled>Récent</button>
      </div>
      <p class="lqw-radar-state" role="status">Recherche des observations disponibles…</p>
      <p class="lqw-note">Données radar : <a href="https://www.rainviewer.com/" target="_blank" rel="noopener noreferrer">RainViewer</a> · réflectivité (intensité indicative, échelle pour la pluie). La carte est centrée sur Paris.</p>`;
    const q=s=>mount.querySelector(s), map=q('.lqw-map'), base=q('.lqw-base'), imageLayer=q('.lqw-radar-images'), slider=q('input'), state=q('.lqw-radar-state'), stamp=q('.lqw-radar-time'), play=q('.lqw-radar-play'), live=q('.lqw-radar-live'), zoomIn=q('[aria-label="Zoom avant"]'),zoomOut=q('[aria-label="Zoom arrière"]');
    let zoom=8, frames=[],host='',index=0,destroyed=false,active=true,playing=false,working=false,queued=false,seq=0,lastBase='',playTimer=0,resizeTimer=0;
    function stop(){
      playing=false;clearTimeout(playTimer);play.textContent='▶';play.setAttribute('aria-label','Animer les dernières observations');
    }
    function controls(){
      zoomIn.disabled=zoom>=9;zoomOut.disabled=zoom<=6;
      slider.disabled=frames.length<2;play.disabled=frames.length<2;live.disabled=!frames.length;
    }
    function setStamp(frame){
      if(!frame){stamp.textContent='Radar indisponible';return;}
      const date=new Date(frame.time*1000),age=Math.max(0,Math.round((Date.now()-date.valueOf())/60000));
      const hour=date.toLocaleTimeString('fr-FR',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit'});
      stamp.textContent='Image '+hour+' · il y a '+age+' min'+(index===frames.length-1?' (la plus récente)':'');
    }
    function layout(layer,tiles,images){
      // Every image is positioned from the exact same Mercator origin.
      const frag=document.createDocumentFragment();
      images.forEach((img,i)=>{
        if(!img)return;
        const t=tiles[i];
        img.style.cssText='position:absolute;left:'+t.left+'px;top:'+t.top+'px;width:'+t.size+'px;height:'+t.size+'px;max-width:none;pointer-events:none';
        frag.append(img);
      });
      layer.replaceChildren(frag);
    }
    async function draw(){
      if(destroyed||!active||!frames.length)return;
      if(working){queued=true;return;}
      const width=map.clientWidth,height=map.clientHeight;
      if(!width||!height)return;
      working=true;queued=false;const task=++seq,frame=frames[index],z=zoom;
      const baseTiles=visibleTiles(width,height,z,z),radarTiles=visibleTiles(width,height,z,Math.min(z,7));
      const baseKey=[width,height,z].join(':');
      const basePromise=lastBase===baseKey?Promise.resolve(null):Promise.all(baseTiles.map(t=>getImage('https://tile.openstreetmap.org/'+t.z+'/'+t.x+'/'+t.y+'.png')));
      const radarPromise=Promise.all(radarTiles.map(t=>getImage(host+frame.path+'/256/'+t.z+'/'+t.x+'/'+t.y+'/2/1_1.png')));
      state.textContent='Chargement de l’image radar…';
      try{
        const [bg,images]=await Promise.all([basePromise,radarPromise]);
        if(destroyed||!active||task!==seq)return;
        const incomplete=images.some(x=>!x);
        if(bg){layout(base,baseTiles,bg);lastBase=bg.every(Boolean)?baseKey:'';}
        layout(imageLayer,radarTiles,images);
        setStamp(frame);
        if(incomplete||!base.children.length||(bg&&bg.some(x=>!x))){
          state.textContent='Radar ou fond de carte incomplet : vérifie la carte externe ci-dessous.';stop();
        }else{
          const age=Date.now()-frame.time*1000;
          state.textContent=age>35*60000?'Image ancienne · consulte la source externe pour les dernières observations.':'Observation radar · les zones sans couleur ne garantissent pas l’absence de pluie.';
        }
      }finally{
        working=false;
        if(!destroyed&&active&&queued){queued=false;draw();}
      }
    }
    function pick(i){
      if(!frames.length)return;
      index=Math.max(0,Math.min(frames.length-1,i));slider.value=String(index);draw();
    }
    function tick(){
      if(!playing||!active||destroyed)return;
      if(!working)pick((index+1)%frames.length);
      playTimer=setTimeout(tick,1200);
    }
    function setPlaying(){
      if(playing){stop();return;}
      if(frames.length<2)return;
      playing=true;play.textContent='Ⅱ';play.setAttribute('aria-label','Mettre le radar en pause');
      pick(0);playTimer=setTimeout(tick,1200);
    }
    async function refresh(force=false){
      if(destroyed||!active)return;
      try{
        const d=await getMetadata(force);
        if(destroyed||!active)return;
        const newest=frames.at(-1)?.time!==d.frames.at(-1)?.time;
        host=d.host;frames=d.frames;
        slider.max=String(frames.length-1);controls();
        if(newest||force||!imageLayer.children.length){stop();pick(frames.length-1);}
        else if(queued)draw();
      }catch{
        if(destroyed||!active)return;
        stop();state.textContent='Données radar momentanément indisponibles. Utilise la carte externe ci-dessous.';
        if(!frames.length)stamp.textContent='Radar indisponible';
      }
    }
    function adjust(step){stop();zoom=Math.max(6,Math.min(9,zoom+step));controls();draw();}
    slider.addEventListener('input',()=>{stop();pick(Number(slider.value));});
    live.addEventListener('click',()=>{stop();pick(frames.length-1);});
    play.addEventListener('click',setPlaying);
    zoomIn.addEventListener('click',()=>adjust(1));zoomOut.addEventListener('click',()=>adjust(-1));
    const resize=new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(active&&lastBase!==[map.clientWidth,map.clientHeight,zoom].join(':'))draw()},120);});
    resize.observe(map);controls();refresh();
    const timer=setInterval(()=>{if(active&&!document.hidden)refresh()},300000);
    return {
      refresh,
      setActive(value){if(active===value)return;active=value;if(!value){stop();seq++;}else{refresh();draw();}},
      destroy(){destroyed=true;stop();clearInterval(timer);clearTimeout(resizeTimer);resize.disconnect();mount.replaceChildren();}
    };
  }
  root.LiveQuestRadar={create:createRadar};
})(typeof window==='undefined'?{}:window);
