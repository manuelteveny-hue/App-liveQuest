/* LiveQuest — detailed Paris weather. Existing landscape and its weather feed stay independent. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const city = { latitude: 48.8566, longitude: 2.3522, timezone: 'Europe/Paris' };
  const API = 'https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({
    ...city, forecast_days: '10', forecast_minutely_15: '12',
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m,wind_direction_10m,wind_gusts_10m,surface_pressure,cloud_cover',
    hourly: 'temperature_2m,apparent_temperature,weather_code,is_day,precipitation,precipitation_probability,wind_speed_10m,wind_gusts_10m',
    minutely_15: 'precipitation',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max,sunrise,sunset,uv_index_max',
    temperature_unit: 'celsius', wind_speed_unit: 'kmh', precipitation_unit: 'mm'
  });
  const RADAR = 'https://embed.windy.com/embed2.html?lat=48.8566&lon=2.3522&zoom=8&level=surface&overlay=radar&menu=&message=false&marker=true&type=map&location=coordinates&detailLat=48.8566&detailLon=2.3522&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1';
  const STORAGE = 'livequest-weather-detail-v1';
  const number = v => typeof v === 'number' && Number.isFinite(v);
  const format = (v, suffix = '', digits = 0) => number(v) ? v.toLocaleString('fr-FR', {maximumFractionDigits: digits}) + suffix : '—';
  const time = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value) ? value.slice(11,16).replace(':',' h ') : '—';
  const dateLabel = (value, weekday = 'short') => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value) ? new Date(value.slice(0,10)+'T12:00:00Z').toLocaleDateString('fr-FR',{weekday,day:'numeric',month:'short',timeZone:'UTC'}) : '—';
  const safe = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const parisNow = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('fr-CA',{timeZone:city.timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
    return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute;
  };
  function condition(code, day = true) {
    if (code === 0) return [day ? '☀️':'🌙','Ciel dégagé'];
    if (code === 1) return [day ? '🌤️':'🌙','Peu nuageux'];
    if (code === 2) return ['⛅','Éclaircies'];
    if (code === 3) return ['☁️','Couvert'];
    if ([45,48].includes(code)) return ['🌫️','Brouillard'];
    if ([51,53,55].includes(code)) return ['🌦️','Bruine'];
    if ([56,57,66,67].includes(code)) return ['🌧️','Pluie verglaçante'];
    if ([61,63,65,80,81,82].includes(code)) return ['🌧️', [65,82].includes(code)?'Fortes pluies':[80,81].includes(code)?'Averses':'Pluie'];
    if ([71,73,75,77,85,86].includes(code)) return ['🌨️','Neige'];
    if ([95,96,99].includes(code)) return ['⛈️',code===95?'Orage':'Orage et grêle'];
    return ['·','Conditions inconnues'];
  }
  function rows(section) {
    if (!Array.isArray(section?.time)) return [];
    return section.time.filter(x=>typeof x==='string').length === section.time.length ? section.time.map((t,i)=>{
      const row = {time:t};
      for (const [k,v] of Object.entries(section)) if (k!=='time' && Array.isArray(v)) row[k]=v[i];
      return row;
    }) : [];
  }
  const next = (r, now, limit) => r.filter(x=>x.time>now).slice(0,limit);
  const mean = (v, suffix, digits) => safe(format(v,suffix,digits));
  function tips(current, hourly, today) {
    const result = [];
    const rain = hourly.filter(r=>number(r.precipitation_probability)||number(r.precipitation));
    const wet = rain.find(r=>(number(r.precipitation_probability)&&r.precipitation_probability>=50)||(number(r.precipitation)&&r.precipitation>=0.2));
    if (wet) result.push('Parapluie conseillé : risque de pluie pendant le créneau se terminant à '+time(wet.time)+'.');
    else if (rain.length >= 4) result.push('Peu de pluie prévue sur les prochaines heures, selon le modèle.');
    const feels = current.apparent_temperature;
    if (number(feels)&&feels<=4) result.push('Habille-toi chaudement : le ressenti est de '+format(feels,' °C')+'.');
    else if (number(feels)&&feels>=28) result.push('Privilégie les heures les moins chaudes pour tes déplacements et prends de l’eau.');
    const gust = Math.max(...[current.wind_gusts_10m,...hourly.map(x=>x.wind_gusts_10m)].filter(number));
    if (gust>=45) result.push('Rafales prévues : anticipe tes trajets à vélo ou à pied.');
    if (number(today?.uv_index_max)&&today.uv_index_max>=3) result.push('UV significatifs aujourd’hui : pense à une protection solaire.');
    if (hourly.some(x=>[95,96,99].includes(x.weather_code))||[95,96,99].includes(current.weather_code)) result.push('Orages possibles : consulte la vigilance officielle.');
    return result.slice(0,4);
  }
  function valid(data) {
    return data && number(data.current?.temperature_2m) && typeof data.current.time==='string' && rows(data.hourly).length>0 && rows(data.daily).length>0;
  }
  // Also usable by the targeted Node tests without a browser.
  if (typeof module !== 'undefined' && module.exports) module.exports = {condition,rows,next,tips,valid};
  if (typeof document === 'undefined') return;
  const overlay = document.querySelector('#coastWidget .weatherOverlay');
  const source = $('weatherSource');
  const oldMain = overlay?.querySelector('.weatherMain');
  if (!overlay || !source || !oldMain || $('lqWeatherDialog')) return;
  const mainButton = document.createElement('button');
  mainButton.type='button';
  mainButton.className='weatherMain lqw-trigger';
  mainButton.setAttribute('aria-label','Afficher les prévisions météo de Paris');
  mainButton.setAttribute('aria-haspopup','dialog');
  while (oldMain.firstChild) mainButton.append(oldMain.firstChild);
  const oldText = mainButton.querySelector('div');
  if (oldText) {
    const label = document.createElement('span');
    label.className='lqw-trigger-copy';
    while(oldText.firstChild) label.append(oldText.firstChild);
    oldText.replaceWith(label);
  }
  oldMain.replaceWith(mainButton);
  const detailButton = document.createElement('button');
  detailButton.type='button';
  detailButton.id='weatherSource';
  detailButton.className='lqw-open';
  detailButton.textContent='Prévisions ›';
  detailButton.setAttribute('aria-haspopup','dialog');
  detailButton.title=source.title;
  source.replaceWith(detailButton);
  const dialog = document.createElement('dialog');
  dialog.id='lqWeatherDialog';
  dialog.setAttribute('aria-labelledby','lqwTitle');
  dialog.innerHTML = `
    <div class="lqw-shell">
      <header class="lqw-header">
        <div><small>Île-de-France</small><h2 id="lqwTitle">Météo · Paris</h2><p id="lqwStatus" aria-live="polite">Prévisions locales</p></div>
        <div class="lqw-controls"><button type="button" id="lqwRefresh" aria-label="Actualiser la météo" title="Actualiser">↻</button><button type="button" id="lqwClose" aria-label="Fermer la météo" autofocus>×</button></div>
      </header>
      <nav class="lqw-tabs" aria-label="Sections météo">
        <button type="button" data-wx-tab="now" aria-pressed="true">Aujourd’hui</button>
        <button type="button" data-wx-tab="days" aria-pressed="false">10 jours</button>
        <button type="button" data-wx-tab="rain" aria-pressed="false">Pluie &amp; radar</button>
      </nav>
      <div class="lqw-scroll" id="lqwScroll">
        <div id="lqwData"></div>
        <section id="lqwRadar" hidden class="lqw-card lqw-radar">
          <div class="lqw-heading"><div><h3>Radar de précipitations</h3><p>Observations récentes · carte Windy animable</p></div></div>
          <div id="lqwRadarFrame" class="lqw-map"></div>
          <p>Les images radar peuvent être décalées de quelques minutes. Déplace la carte et lance l’animation pour suivre les zones pluvieuses.</p>
          <a class="lqw-link" href="https://www.directmeteo.com/Radar" target="_blank" rel="noopener noreferrer">Radar France · données Météo-France ↗</a>
          <a class="lqw-link" href="https://meteofrance.com/previsions-meteo-france/paris/75000" target="_blank" rel="noopener noreferrer">Météo-France · pluie dans l’heure ↗</a>
        </section>
        <footer class="lqw-footer">Prévisions : <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a> · Radar : <a href="https://www.windy.com/" target="_blank" rel="noopener noreferrer">Windy</a>.<br>Les prévisions restent des estimations. <a href="https://vigilance.meteofrance.fr/" target="_blank" rel="noopener noreferrer">Vigilance officielle</a>.</footer>
      </div>
    </div>`;
  document.body.append(dialog);
  const dataEl=$('lqwData'), statusEl=$('lqwStatus'), refresh=$('lqwRefresh'), radar=$('lqwRadar'), scroll=$('lqwScroll');
  let tab='now', selection=null, snapshot=null, busy=false, failed=false, opener=null, radarLoaded=false;
  try {
    const saved=JSON.parse(localStorage.getItem(STORAGE)||'null');
    if(saved && valid(saved.data) && number(saved.at)) snapshot=saved;
  } catch {}
  const kpi = (label,value,extra='') => '<div class="lqw-kpi"><small>'+safe(label)+'</small><b>'+value+'</b>'+(extra?'<small>'+safe(extra)+'</small>':'')+'</div>';
  const heading = (title,subtitle='') => '<div class="lqw-heading"><div><h3>'+safe(title)+'</h3>'+(subtitle?'<p>'+safe(subtitle)+'</p>':'')+'</div></div>';
  function weatherStrip(list) {
    if(!list.length) return '<p class="lqw-empty">Prévisions horaires indisponibles pour ce créneau.</p>';
    let prior='';
    return '<div class="lqw-strip" tabindex="0" aria-label="Prévisions heure par heure, défilement horizontal">'+list.map(r=>{
      const [icon,desc]=condition(r.weather_code,r.is_day!==0);
      const date=r.time.slice(0,10), label=prior!==date?dateLabel(date):'';
      prior=date;
      return '<div class="lqw-hour" title="'+safe(desc)+' · '+safe(format(r.precipitation,' mm',1))+' de précipitations"><small>'+safe(label||' ')+'</small><b>'+safe(time(r.time))+'</b><span class="lqw-wx-icon" aria-label="'+safe(desc)+'">'+icon+'</span><strong>'+mean(r.temperature_2m,'°')+'</strong><span class="lqw-prob">💧 '+mean(r.precipitation_probability,'%')+'</span><small>'+mean(r.wind_speed_10m,' km/h')+'</small></div>';
    }).join('')+'</div>';
  }
  function rainBars(list, interval) {
    if(!list.length||!list.some(r=>number(r.precipitation))) return '<p class="lqw-empty">Données de précipitations indisponibles.</p>';
    const max=Math.max(interval===15?0.5:1,...list.map(r=>number(r.precipitation)?r.precipitation:0));
    return '<div class="lqw-bars" tabindex="0" aria-label="Quantités de précipitations, défilement horizontal">'+list.map(r=>{
      const value=number(r.precipitation)?Math.max(0,r.precipitation):null;
      const height=value===null?0:Math.min(100,value/max*100);
      return '<div class="lqw-bar-col" aria-label="'+safe(dateLabel(r.time)+' '+time(r.time))+' : '+safe(format(value,' mm',2))+'"><b>'+mean(value,'',2)+'</b><div class="lqw-bar-track"><i style="height:'+height+'%"></i></div><small>'+safe(time(r.time))+'</small>'+(interval===60?'<span class="lqw-prob">'+mean(r.precipitation_probability,'%')+'</span>':'')+'</div>';
    }).join('')+'</div><p class="lqw-note">Hauteur = quantité de précipitations prévue en mm d’eau sur '+(interval===15?'15 minutes':'l’heure écoulée jusqu’au créneau indiqué')+(interval===60?' · % = probabilité de précipitations':'')+'.</p>';
  }
  function renderNow(d, h, daily, now) {
    const c=d.current, today=daily.find(x=>x.time===now.slice(0,10))||daily[0], upcoming=next(h,now,24);
    const [icon,desc]=condition(c.weather_code,c.is_day!==0);
    const todayDate=now.slice(0,10);
    const dir=number(c.wind_direction_10m)?['N','NE','E','SE','S','SO','O','NO'][Math.round(c.wind_direction_10m/45)%8]:'';
    const advice=tips(c,upcoming.slice(0,6),today);
    return '<section class="lqw-hero">'+
      '<div class="lqw-hero-main"><div><small>'+safe(dateLabel(todayDate,'long'))+'</small><div class="lqw-temp">'+mean(c.temperature_2m,'°')+'</div><b>'+safe(desc)+'</b><p>Ressenti '+mean(c.apparent_temperature,' °C')+'</p></div><span class="lqw-hero-icon" aria-hidden="true">'+icon+'</span></div>'+
      '<div class="lqw-hero-bottom"><span>Min. <b>'+mean(today?.temperature_2m_min,'°')+'</b></span><span>Max. <b>'+mean(today?.temperature_2m_max,'°')+'</b></span><span>Pluie <b>'+mean(today?.precipitation_probability_max,'%')+'</b></span></div></section>'+
      (advice.length?'<section class="lqw-card lqw-advice">'+heading('Conseils pour ta journée')+'<ul>'+advice.map(x=>'<li>'+safe(x)+'</li>').join('')+'</ul></section>':'')+
      '<section class="lqw-card">'+heading('Prochaines 24 h','Température, risque de pluie et vent')+weatherStrip(upcoming)+'</section>'+
      '<section class="lqw-card">'+heading('Conditions en détail')+'<div class="lqw-kpis">'+
      kpi('Vent',mean(c.wind_speed_10m,' km/h'),dir? 'Direction '+dir:'')+
      kpi('Rafales',mean(c.wind_gusts_10m,' km/h'))+
      kpi('Humidité',mean(c.relative_humidity_2m,'%'))+
      kpi('Pression au sol',mean(c.surface_pressure,' hPa'))+
      kpi('Couverture nuageuse',mean(c.cloud_cover,'%'))+
      kpi('Indice UV max.',mean(today?.uv_index_max,'',1))+
      kpi('Lever du soleil',safe(time(today?.sunrise)))+
      kpi('Coucher du soleil',safe(time(today?.sunset)))+
      '</div></section>';
  }
  function renderDays(h,daily,now) {
    if(!daily.some(x=>x.time===selection)) selection=daily[0]?.time;
    const min=Math.min(...daily.map(x=>x.temperature_2m_min).filter(number));
    const max=Math.max(...daily.map(x=>x.temperature_2m_max).filter(number));
    const spread=Math.max(1,max-min);
    const selected=daily.find(r=>r.time===selection);
    return '<section class="lqw-card">'+heading('Prévisions sur 10 jours','Pluie : probabilité maximale du jour · cumul en mm')+
      '<div class="lqw-dayrows">'+daily.map(r=>{
        const [icon,desc]=condition(r.weather_code);
        const hasRange=number(r.temperature_2m_min)&&number(r.temperature_2m_max)&&Number.isFinite(min)&&Number.isFinite(max);
        const start=hasRange?(r.temperature_2m_min-min)/spread*100:0,end=hasRange?(r.temperature_2m_max-min)/spread*100:0;
        return '<button type="button" class="lqw-dayrow" data-wx-date="'+safe(r.time)+'" aria-pressed="'+(selection===r.time)+'" aria-label="'+safe(dateLabel(r.time,'long')+' · '+desc+' · min '+format(r.temperature_2m_min,' degrés')+' · max '+format(r.temperature_2m_max,' degrés')+' · pluie '+format(r.precipitation_probability_max,'%'))+'"><span class="lqw-dayname"><b>'+safe(r.time===now.slice(0,10)?'Aujourd’hui':dateLabel(r.time))+'</b><small>'+safe(desc)+'</small></span><span class="lqw-dailyicon" aria-hidden="true">'+icon+'</span><span class="lqw-range"><span><small>'+mean(r.temperature_2m_min,'°')+'</small><b>'+mean(r.temperature_2m_max,'°')+'</b></span><i>'+(hasRange?'<em style="left:'+start+'%;width:'+Math.max(0,end-start)+'%"></em>':'')+'</i></span><span class="lqw-dayrain"><b>'+mean(r.precipitation_probability_max,'%')+'</b><small>'+mean(r.precipitation_sum,' mm',1)+'</small></span></button>';
      }).join('')+'</div></section>'+
      (selected?'<section class="lqw-card" id="lqwDayDetail">'+heading(dateLabel(selection,'long'),'Prévisions heure par heure')+weatherStrip(h.filter(r=>r.time.slice(0,10)===selection))+'<div class="lqw-kpis">'+kpi('Rafales max.',mean(selected.wind_gusts_10m_max,' km/h'))+kpi('UV max.',mean(selected.uv_index_max,'',1))+kpi('Lever du soleil',safe(time(selected.sunrise)))+kpi('Coucher du soleil',safe(time(selected.sunset)))+'</div></section>':'');
  }
  function renderRain(d,h,now) {
    const short=next(rows(d.minutely_15),now,8), longer=next(h,now,12);
    const available=longer.filter(r=>number(r.precipitation));
    const total=available.length===longer.length&&longer.length?available.reduce((a,r)=>a+r.precipitation,0):null;
    const first=longer.find(r=>number(r.precipitation)&&r.precipitation>=0.1);
    return '<section class="lqw-card">'+heading('Pluie à court terme','Prévisions du modèle, distinctes des observations radar')+
      '<div class="lqw-kpis">'+kpi('Cumul · 12 h',mean(total,' mm',1))+kpi('Premier créneau pluvieux',first?safe(time(first.time)):available.length===longer.length&&longer.length?'Non prévu':'—',first?'Se termine à cette heure':'')+'</div>'+
      '<h4>Prochaines 2 h · par 15 min</h4>'+rainBars(short,15)+
      '<h4>Prochaines 12 h · par heure</h4>'+rainBars(longer,60)+'</section>';
  }
  function showRadar() {
    if(radarLoaded) return;
    radarLoaded=true;
    const frame=document.createElement('iframe');
    frame.title='Radar de précipitations Windy — Paris et Île-de-France';
    frame.src=RADAR;
    frame.allow="geolocation 'none'";
    frame.referrerPolicy='strict-origin-when-cross-origin';
    $('lqwRadarFrame').replaceChildren(frame);
  }
  function render() {
    if(!dialog.open) return;
    radar.hidden=tab!=='rain';
    if(tab==='rain') {if(radar.nextElementSibling!==dataEl) scroll.insertBefore(radar,dataEl);showRadar();}
    else if(dataEl.nextElementSibling!==radar) scroll.insertBefore(dataEl,radar);
    if(!snapshot) {
      statusEl.textContent=busy?'Actualisation en cours…':'Météo indisponible';
      dataEl.innerHTML='<section class="lqw-card lqw-empty">'+(busy?'Chargement des prévisions…':'Impossible de charger les prévisions. Réessaie avec le bouton ↻. Le radar reste accessible.')+'</section>';
      return;
    }
    const {data:d,at}=snapshot, now=parisNow(), h=rows(d.hourly), daily=rows(d.daily);
    const stamp=new Intl.DateTimeFormat('fr-FR',{timeZone:city.timezone,day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(at));
    const stale=Date.now()-at>30*60*1000;
    statusEl.textContent=(busy?'Actualisation… · ':failed?'Hors connexion / indisponible · ':stale?'Données anciennes · ':'Actualisé · ')+stamp;
    dataEl.innerHTML=tab==='days'?renderDays(h,daily,now):tab==='rain'?renderRain(d,h,now):renderNow(d,h,daily,now);
    if(stale||failed) dataEl.insertAdjacentHTML('afterbegin','<p class="lqw-warning" role="status">Dernières données reçues. Elles peuvent ne plus refléter la situation actuelle.</p>');
  }
  async function load(force=false) {
    if(busy) return;
    if(!force&&!failed&&snapshot&&Date.now()-snapshot.at<15*60*1000) { render(); return; }
    busy=true; failed=false; refresh.disabled=true; render();
    const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),12000);
    try {
      const response=await fetch(API,{signal:ctrl.signal,cache:'no-store'});
      if(!response.ok) throw Error('HTTP '+response.status);
      const data=await response.json();
      if(!valid(data)) throw Error('Réponse incomplète');
      snapshot={data,at:Date.now()};
      try{ localStorage.setItem(STORAGE,JSON.stringify(snapshot)); }catch{}
    } catch { failed=true; }
    finally { clearTimeout(timer); busy=false; refresh.disabled=false; render(); }
  }
  function setTab(value) {
    tab=value;
    dialog.querySelectorAll('[data-wx-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wxTab===tab)));
    scroll.scrollTop=0; render();
  }
  function open(event) {
    event?.stopPropagation();
    if(dialog.open) return;
    opener=event?.currentTarget||mainButton;
    if(typeof dialog.showModal!=='function') {
      window.open('https://meteofrance.com/previsions-meteo-france/paris/75000','_blank','noopener');
      return;
    }
    dialog.showModal();
    document.body.classList.add('lqw-modal-open');
    selection=null; setTab('now');
    load();
  }
  mainButton.addEventListener('click',open);
  detailButton.addEventListener('click',open);
  $('lqwClose').addEventListener('click',()=>dialog.close());
  refresh.addEventListener('click',()=>{ if(tab==='rain'&&radarLoaded){radarLoaded=false;showRadar();} load(true); });
  dialog.addEventListener('click',e=>{
    if(e.target===dialog) { const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close(); }
    const tabButton=e.target.closest('[data-wx-tab]');
    if(tabButton) setTab(tabButton.dataset.wxTab);
    const dateButton=e.target.closest('[data-wx-date]');
    if(dateButton){selection=dateButton.dataset.wxDate;render();$('lqwDayDetail')?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  });
  dialog.addEventListener('close',()=>{
    document.body.classList.remove('lqw-modal-open');
    $('lqwRadarFrame').replaceChildren(); radarLoaded=false;
    opener?.focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&dialog.open) load();});
  setInterval(()=>{if(dialog.open&&!document.hidden)load();},15*60*1000);
})();
