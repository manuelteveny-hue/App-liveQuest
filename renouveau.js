(function quitModule(){
'use strict';
const KEY='livequest-renouveau-v1', DAY=86400000;
const kinds={cannabis:{name:'Cannabis',unit:'joints',color:'#9FEE66'},tabac:{name:'Tabac',unit:'cigarettes',color:'#54D9FF'}};
const milestones=[1/24, .5,1,2,3,7,14,30,60,90,180,365];
const titles=['Première heure','Une demi-journée','Premier jour','Deux jours','Trois jours','Première semaine','Deux semaines','Premier mois','Deux mois','Trois mois','Six mois','Un an'];
const health={
 tabac:[[20/1440,'20 min','Le cœur commence à bénéficier de l’arrêt.'],[.5,'12 h','Le monoxyde de carbone sanguin peut revenir vers un niveau normal, en l’absence d’autres fumées.'],[2,'48 h','Le goût et l’odorat peuvent s’améliorer.'],[14,'2 à 12 semaines','La circulation et la fonction pulmonaire tendent à s’améliorer.'],[30,'1 à 9 mois','La toux et l’essoufflement peuvent diminuer progressivement.'],[365,'1 an','Le risque coronarien est généralement bien inférieur à celui d’une personne qui continue à fumer.'],[3650,'10 ans','Le risque de cancer du poumon diminue fortement par rapport à la poursuite du tabagisme.']],
 cannabis:[[0,'Dès l’arrêt','Tu cesses de t’exposer au cannabis consommé. Note ton sommeil, ton humeur et ta concentration.'],[3,'Premiers jours','Le manque peut se manifester : irritabilité, troubles du sommeil, anxiété ou envie de consommer.'],[7,'1re semaine','Les symptômes peuvent encore être marqués. Protège tes routines et demande du soutien si nécessaire.'],[14,'2e semaine','Le sommeil et d’autres symptômes tendent à s’apaiser progressivement chez beaucoup de personnes.'],[28,'1 à 4 semaines','La phase de sevrage physique s’atténue souvent ; les envies peuvent persister.'],[90,'3 mois et au-delà','Prends du recul sur ton énergie, ton humeur et ta concentration, sans attendre une évolution identique pour tous.']]
};
const messages=['Tu n’as pas à gagner toute l’année aujourd’hui. Seulement cette journée.','Une envie est un signal, pas un ordre. Tu peux choisir ta réponse.','Ton argent, ton temps, ton attention : tu les récupères un jour à la fois.','Un jour difficile ne retire rien aux efforts déjà faits.','Ta prochaine décision compte davantage que la précédente.','Ce que tu construis vaut plus qu’un automatisme.','Sois fier de chaque petit pas, même quand personne ne le voit.'];
const quests=['Sortir marcher 10 minutes','Boire un verre d’eau et changer d’environnement','Préparer une activité pour le moment où l’envie arrive','Parler à quelqu’un de confiance','Faire une vraie pause sans fumée','Noter une chose positive de ta journée','Prévoir une soirée calme et un horaire de coucher régulier'];
const fresh=()=>({version:1,selected:'cannabis',tracks:{cannabis:{start:null,qty:null,budget:null,lapses:[]},tabac:{start:null,qty:null,budget:null,lapses:[]}},journal:{},urges:[],reason:'',target:null});
const num=(v,max)=>v===null||v===''||v===undefined?null:Number.isFinite(Number(v))&&Number(v)>=0?Math.min(max,Number(v)):null;
const stamp=v=>Number.isFinite(Number(v))&&Number(v)>0?Number(v):null;
function normalize(raw){
 const z=fresh();if(!raw||typeof raw!=='object')return z;
 z.selected=kinds[raw.selected]?raw.selected:'cannabis';
 for(const k of Object.keys(kinds)){
  const x=raw.tracks?.[k]||{}, t=z.tracks[k];
  t.start=stamp(x.start);t.qty=num(x.qty,200);t.budget=num(x.budget,1000);
  t.lapses=Array.isArray(x.lapses)?x.lapses.filter(a=>a&&stamp(a.at)&&num(a.qty,200)>0).map(a=>({at:Number(a.at),qty:num(a.qty,200),cost:num(a.cost,1000)})).sort((a,b)=>a.at-b.at):[];
 }
 z.reason=typeof raw.reason==='string'?raw.reason.slice(0,350):'';z.target=num(raw.target,1000000);
 if(raw.journal&&typeof raw.journal==='object')for(const [d,j] of Object.entries(raw.journal)){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!j||typeof j!=='object')continue;
  z.journal[d]={mood:num(j.mood,5),sleep:num(j.sleep,12),craving:num(j.craving,10),note:typeof j.note==='string'?j.note.slice(0,500):'',done:!!j.done,checked:!!j.checked};
 }
 z.urges=Array.isArray(raw.urges)?raw.urges.filter(a=>a&&stamp(a.at)).slice(-500).map(a=>({at:Number(a.at),kind:kinds[a.kind]?a.kind:'cannabis',intensity:num(a.intensity,10),trigger:String(a.trigger||'').slice(0,120),helped:!!a.helped})):[];
 return z;
}
function stats(t,now=Date.now()){
 if(!t.start||t.start>now) return {active:false,elapsed:0,streak:0,best:0,avoided:null,saved:null,slips:0};
 const logs=t.lapses.filter(e=>e.at>=t.start&&e.at<=now);
 let last=t.start,best=0,used=0,spent=0,unknown=false;
 for(const e of logs){best=Math.max(best,e.at-last);last=e.at;used+=e.qty;if(e.cost==null)unknown=true;else spent+=e.cost}
 const elapsed=now-t.start,streak=now-last;
 return {active:true,elapsed,streak,best:Math.max(best,streak),avoided:t.qty==null?null:Math.max(0,Math.floor(t.qty*elapsed/DAY-used+1e-8)),saved:t.budget==null||unknown?null:t.budget*elapsed/DAY-spent,slips:logs.length};
}
const isPlanned=(t,now=Date.now())=>Boolean(t.start&&t.start>now);
const getStatus=(t,now=Date.now())=>isPlanned(t,now)?'Arrêt programmé':t.start?'Suivi lancé':'À démarrer';
if(typeof module!=='undefined'&&module.exports){module.exports={fresh,normalize,stats,isPlanned,getStatus,DAY};return}
const root=document.getElementById('renouveau'); if(!root)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const euro=v=>v==null?'À renseigner':new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(v);
const localDate=d=>{const x=new Date(d),pad=n=>String(n).padStart(2,'0');return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`};
const dateValue=v=>{const d=new Date(v||Date.now()),pad=n=>String(n).padStart(2,'0');return `${localDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`};
const duration=ms=>{const m=Math.max(0,Math.floor(ms/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return `${d}j ${String(h).padStart(2,'0')}h ${String(m%60).padStart(2,'0')}m`};
const countdown=(start,now=Date.now())=>duration(Math.ceil(Math.max(0,start-now)/60000)*60000);
const fmtDate=t=>new Date(t).toLocaleString('fr-FR',{dateStyle:'medium',timeStyle:'short'});
const dayIndex=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)};
let state=fresh(), storageOK=true, tab='overview', flash='', timerEnd=0, timerFinished=false;
try{state=normalize(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{storageOK=false}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true}catch{storageOK=false}}
const track=()=>state.tracks[state.selected],today=()=>localDate(Date.now());
const entry=()=>state.journal[today()]||{mood:null,sleep:null,craving:null,note:'',done:false,checked:false};
const getTotal=now=>{const vals=Object.values(state.tracks).map(t=>stats(t,now)).filter(x=>x.active);return vals.length?vals.every(x=>x.saved!=null)?vals.reduce((s,x)=>s+x.saved,0):null:Object.values(state.tracks).some(t=>isPlanned(t,now))?0:null};
const button=(txt,act,cls='')=>`<button type="button" class="${cls}" data-rq-act="${act}">${txt}</button>`;
const metric=(name,value,id='')=>`<div class="rq-metric"><small>${name}</small><b ${id?'id="'+id+'"':''}>${value}</b></div>`;
const section=(title,body)=>`<section class="rq-card"><h3>${title}</h3>${body}</section>`;
const subTabs=[['overview','Suivi'],['health','Santé'],['journal','Journal'],['sos','SOS envie'],['settings','Réglages']];
const style=document.createElement('style');style.textContent=`

#rqHomeWidget{display:block;width:100%;margin:12px 0;padding:15px 16px;text-align:left;background:linear-gradient(130deg,#172e35,#111d30 78%);border:1px solid #536c5a;border-radius:20px;box-shadow:none;color:#f4f7fc;min-width:0;font:inherit;cursor:pointer}
#rqHomeWidget:active{opacity:.82}#rqHomeWidget:focus-visible{outline:2px solid #9fee66;outline-offset:3px}
#rqHomeWidget .rq-home-head{display:flex;align-items:center;gap:11px;margin-bottom:11px}
#rqHomeWidget .rq-home-icon{background:#9fee6620;color:#9fee66;width:35px;height:35px;border-radius:11px;display:grid;place-items:center;flex:none;font-size:20px;font-weight:700}
#rqHomeWidget .rq-home-title{flex:1;min-width:0;display:block}
#rqHomeWidget .rq-home-title b{display:block;font-size:18px;line-height:1.15;letter-spacing:-.4px}#rqHomeWidget small{display:block;color:#aabbd2;font-size:11px;line-height:1.3}
#rqHomeWidget .rq-home-title small{margin-top:3px}#rqHomeWidget .rq-home-arrow{font-size:27px;color:#c2d3e4;line-height:1}
#rqHomeWidget .rq-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
#rqHomeWidget .rq-home-stat{display:block;background:#ffffff0b;border:1px solid #ffffff0f;border-radius:11px;padding:9px 10px;overflow:hidden;min-width:0}
#rqHomeWidget .rq-home-stat b{display:block;font-size:clamp(12px,3.8vw,16px);line-height:1.2;font-variant-numeric:tabular-nums;margin-top:3px;font-weight:750;color:#9fee66;overflow-wrap:anywhere}
#rqHomeWidget .rq-home-stat[data-rq-home-kind="tabac"] b{color:#54d9ff}
#rqHomeWidget .rq-home-foot{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-top:10px;font-size:12px;color:#aabbd2}
#rqHomeWidget .rq-home-foot b{color:#f4f7fc;font-weight:700;font-variant-numeric:tabular-nums;text-align:right}
#renouveau{--rq-accent:#9fee66;--rq-bg:#0d192d;--rq-line:#26394f;--rq-muted:#aabbd2;color:#f5f8ff;margin:15px 0 24px;font-size:14px;min-width:0}
#renouveau *{box-sizing:border-box}#renouveau h2,#renouveau h3,#renouveau p{margin:0}#renouveau h2{font-size:30px;letter-spacing:-1.4px}#renouveau h3{font-size:17px;letter-spacing:-.3px}#renouveau p{line-height:1.55}#renouveau small{color:var(--rq-muted);font-size:12px;line-height:1.5}#renouveau a{color:#8ae5ff;text-decoration:underline}#renouveau button{font-size:13px;font-weight:650;min-height:44px;border-radius:12px;cursor:pointer;background:#22334c;color:#f4f8ff;border:1px solid #354760;padding:10px 12px;white-space:normal;line-height:1.2}
#renouveau button:focus-visible,#renouveau input:focus-visible,#renouveau select:focus-visible,#renouveau textarea:focus-visible{outline:2px solid var(--rq-accent);outline-offset:2px}#renouveau .rq-primary{background:var(--rq-accent);color:#07141a;border-color:transparent}#renouveau .rq-wide{width:100%}#renouveau .rq-subtle{background:transparent}#renouveau .rq-danger{color:#ffb6bf;background:#2c1e30;border-color:#654454}
#renouveau .rq-title{display:flex;justify-content:space-between;align-items:end;gap:12px;margin:6px 0 16px}#renouveau .rq-title small{display:block;color:var(--rq-accent);font-weight:750;margin-bottom:4px}#renouveau .rq-brand{font-weight:800;font-size:13px;color:var(--rq-accent);border:1px solid #466143;border-radius:30px;padding:7px 10px}
#renouveau .rq-switch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}#renouveau .rq-switch button{display:flex;justify-content:space-between;align-items:center;text-align:left;min-height:62px}#renouveau .rq-switch button[aria-pressed=true]{border-color:var(--rq-accent);background:#193644;color:var(--rq-accent)}#renouveau .rq-switch small{display:block;margin-top:3px;font-size:10px}
#renouveau .rq-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:0 0 13px}#renouveau .rq-tabs button{font-size:11px;padding:8px 3px;border:0;background:#ffffff09;min-height:40px}#renouveau .rq-tabs button[aria-selected=true]{background:#e8f1fa;color:#081526}
#renouveau .rq-card{background:var(--rq-bg);border:1px solid var(--rq-line);border-radius:19px;padding:17px;margin:10px 0;min-width:0}#renouveau .rq-card>h3{margin-bottom:13px}#renouveau .rq-hero{position:relative;overflow:hidden;padding:22px 18px;background:radial-gradient(ellipse at 92% 10%,#2b6b6740,transparent 58%),linear-gradient(145deg,#172e43,#0c192c);border-color:#3e565c}#renouveau .rq-eyebrow{font-size:10px;letter-spacing:1.3px;color:var(--rq-accent);font-weight:750;text-transform:uppercase}#renouveau .rq-big{font-size:clamp(34px,8.5vw,47px);font-weight:800;letter-spacing:-2px;color:var(--rq-accent);font-variant-numeric:tabular-nums;line-height:1.1;margin:7px 0}#renouveau .rq-track{height:8px;background:#ffffff16;border-radius:8px;overflow:hidden;margin:11px 0 5px}#renouveau .rq-track i{display:block;height:100%;border-radius:8px;background:var(--rq-accent);transition:width .25s ease}
#renouveau .rq-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:9px 0}#renouveau .rq-row>div{min-width:0}#renouveau .rq-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}#renouveau .rq-metric{min-width:0;background:#ffffff08;border:1px solid #ffffff0f;border-radius:13px;padding:13px;overflow-wrap:anywhere}#renouveau .rq-metric small{display:block}#renouveau .rq-metric b{font-size:19px;display:block;margin-top:5px;font-variant-numeric:tabular-nums}#renouveau .rq-metric b.rq-accent{color:var(--rq-accent)}
#renouveau .rq-actionrow{display:flex;gap:8px;margin-top:12px}#renouveau .rq-actionrow>*{flex:1;min-width:0}#renouveau .rq-list{display:grid;gap:0}#renouveau .rq-step{display:grid;grid-template-columns:33px 1fr;gap:10px;padding:11px 0;border-bottom:1px solid #ffffff0b;align-items:start}#renouveau .rq-step:last-child{border-bottom:0}#renouveau .rq-dot{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;border:1px solid #3c526a;color:#9eb0ca;font-size:15px}#renouveau .rq-step[data-done=true] .rq-dot{background:var(--rq-accent);border:0;color:#061a18}#renouveau .rq-step b{display:block;line-height:1.3}#renouveau .rq-step small{display:block;margin-top:4px}#renouveau .rq-step[data-done=true] b{color:var(--rq-accent)}
#renouveau .rq-medal{border:1px solid #354760;border-radius:12px;padding:12px 8px;text-align:center;min-height:82px;display:grid;place-content:center;gap:5px}#renouveau .rq-medal[data-done=true]{border-color:var(--rq-accent);color:var(--rq-accent);background:#b3ff7310}#renouveau .rq-medal span{font-size:24px}#renouveau .rq-medal small{font-size:11px}
#renouveau .rq-form{display:grid;gap:12px;margin-top:10px}#renouveau label{display:grid;gap:6px;color:#e3edf9;font-size:13px;font-weight:600;min-width:0}#renouveau input:not([type=checkbox]),#renouveau textarea,#renouveau select{display:block;width:100%;min-width:0;max-width:100%;border:1px solid #354760;color:#fff;background:#071528;border-radius:10px;padding:11px;font-size:16px;box-sizing:border-box;color-scheme:dark}#renouveau textarea{min-height:78px;resize:vertical}#renouveau input[type=checkbox]{accent-color:var(--rq-accent);width:20px;height:20px;flex-shrink:0}#renouveau .rq-check{display:flex;align-items:center;gap:10px;font-weight:500;line-height:1.45}#renouveau .rq-flash{background:#193447;color:#c6f7ec;border:1px solid #427e77;padding:12px;border-radius:10px;margin-bottom:10px}#renouveau .rq-caption{font-size:11px;color:var(--rq-muted);line-height:1.5;margin-top:10px}#renouveau .rq-week{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:12px 0}#renouveau .rq-week>div{text-align:center;background:#ffffff08;border-radius:9px;padding:7px 2px;font-size:11px;color:#aabbd2}#renouveau .rq-week b{display:grid;place-items:center;height:26px;margin-top:5px;color:#89a2c2}#renouveau .rq-week [data-checked=true] b{color:var(--rq-accent)}#renouveau .rq-sos{width:120px;height:120px;margin:16px auto;display:grid;place-items:center;border:2px solid var(--rq-accent);border-radius:50%;color:var(--rq-accent);background:#9fee6609;font-size:30px;font-weight:800;font-variant-numeric:tabular-nums}#renouveau details{border-top:1px solid #ffffff16;margin-top:12px;padding-top:12px}#renouveau summary{cursor:pointer;font-weight:650;color:#d4e4f8;min-height:30px}#renouveau .rq-help p{margin:8px 0}
#renouveau .rq-quote{font-size:19px;font-weight:650;line-height:1.35;letter-spacing:-.4px;margin:8px 0 15px}
@media(max-width:350px){#renouveau .rq-tabs button{font-size:10px}#renouveau .rq-card{padding:13px}#renouveau .rq-metric{padding:9px}#renouveau .rq-metric b{font-size:17px}}
`;document.head.append(style);

const homeWidget=document.getElementById('rqHomeWidget');
function updateHomeWidget(now=Date.now()){
 if(!homeWidget||document.getElementById('homeView')?.hidden)return;
 const setHome=(id,value)=>{const el=document.getElementById(id);if(el&&el.textContent!==value)el.textContent=value};
 for(const [kind,id] of [['cannabis','rqHomeCannabis'],['tabac','rqHomeTabac']]){
  const t=state.tracks[kind],st=stats(t,now);
  setHome(id,st.active?duration(st.streak):isPlanned(t,now)?'Dans '+countdown(t.start,now):'À démarrer');
 }
 const total=getTotal(now);
 setHome('rqHomeSaved',total==null?'À renseigner':euro(total));
}
if(homeWidget){
 homeWidget.addEventListener('click',()=>{if(typeof view==='function'){view('renouveau');window.scrollTo({top:0,behavior:'auto'})}});
 const home=document.getElementById('homeView');
 if(home)new MutationObserver(()=>{if(!home.hidden)updateHomeWidget()}).observe(home,{attributes:true,attributeFilter:['hidden']});
 updateHomeWidget();
}

function intro(t){const k=kinds[state.selected];return `<section class="rq-card rq-hero"><div class="rq-eyebrow">Point de départ</div><div class="rq-big">Jour 0</div><p>Quand tu es prêt, lance ton compteur ${k.name.toLowerCase()}. Tu peux choisir l’heure de ta dernière consommation, puis entrer tes anciennes habitudes.</p><div class="rq-actionrow">${button("Démarrer maintenant","start","rq-primary")}${button("Choisir la date","settings")}</div></section>`}
function planned(t,now){const k=kinds[state.selected];return `<section class="rq-card rq-hero"><div class="rq-eyebrow">${k.name} · Arrêt programmé</div><div class="rq-big" id="rq-countdown">${countdown(t.start,now)}</div><p>Avant ton départ le <b>${fmtDate(t.start)}</b>.</p><small>Ton compteur, tes économies et tes paliers démarreront automatiquement à cette date.</small><div class="rq-actionrow">${button('Modifier la date','settings','rq-primary')}${button('Démarrer maintenant','start')}</div></section>`}
function overview(){
 const t=track(), st=stats(t), now=Date.now(), k=kinds[state.selected], nextIndex=milestones.findIndex(m=>m*DAY>st.streak), next=nextIndex<0?365:milestones[nextIndex], j=entry(), total=getTotal(now), target=state.target;
 return (st.active?`<section class="rq-card rq-hero"><div class="rq-eyebrow">${k.name} · Depuis la dernière consommation</div><div class="rq-big" id="rq-clock">${duration(st.streak)}</div><small>Départ : ${fmtDate(t.start)} · Record : <span id="rq-best">${duration(st.best)}</span></small><div class="rq-track" role="progressbar" aria-label="Prochain objectif" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100,Math.floor(st.streak/(next*DAY)*100))}"><i id="rq-nextbar" style="width:${Math.min(100,st.streak/(next*DAY)*100)}%"></i></div><div class="rq-row"><small id="rq-nexttitle">${nextIndex<0?'Tous les paliers atteints':'Prochain cap : '+titles[nextIndex]}</small><small id="rq-nexttime">${nextIndex<0?'Bravo !':duration(next*DAY-st.streak)}</small></div><div class="rq-grid">${metric('Économies estimées',euro(st.saved),'rq-saved')}${metric(k.unit+' évité(e)s',st.avoided==null?'À renseigner':st.avoided,'rq-avoided')}</div><div class="rq-actionrow">${button('SOS envie','sos','rq-primary')}${button('Noter un écart','lapse')}</div></section>`:isPlanned(t,now)?planned(t,now):intro(t))+
 section('Mon budget retrouvé',`<div class="rq-grid">${metric('Par jour',euro(t.budget))}${metric('Par semaine',euro(t.budget==null?null:t.budget*7))}${metric('Sur 30 jours',euro(t.budget==null?null:t.budget*30))}${metric('Sur un an',euro(t.budget==null?null:t.budget*365))}</div><div class="rq-row"><span>Total depuis les départs</span><b id="rq-total">${euro(total)}</b></div>${target>0?`<small>Objectif : ${euro(target)}</small><div class="rq-track"><i id="rq-target" style="width:${total==null?0:Math.min(100,Math.max(0,total/target*100))}%"></i></div>`:''}<p class="rq-caption">Projections à consommation nulle. Cumul estimé au prorata du temps, dépenses des écarts déduites. Évite de compter deux fois le tabac inclus dans les joints. ${button('Modifier mon budget','settings','rq-subtle')}</p>`) +
 section('Ta mission du jour',`<p class="rq-quote">« ${esc(messages[dayIndex()%messages.length])} »</p>${state.reason?`<p><small>Mon pourquoi</small><br>${esc(state.reason)}</p>`:''}<label class="rq-check"><input type="checkbox" id="rq-quest" ${j.done?'checked':''}> ${quests[dayIndex()%quests.length]}</label><div class="rq-actionrow">${button(j.checked?'Modifier mon bilan':'Faire mon bilan','journal','rq-primary')}${button('Mon pourquoi','settings')}</div>`) +
 section('Les caps de ton aventure',`<div class="rq-grid">${milestones.map((m,i)=>`<div class="rq-medal" data-done="${st.active&&st.best>=m*DAY}"><span>${st.active&&st.best>=m*DAY?'★':'◇'}</span><b>${titles[i]}</b><small>${st.active&&st.best>=m*DAY?'Acquis':'À atteindre'}</small></div>`).join('')}</div><p class="rq-caption">Les caps déjà franchis restent acquis même après un écart, tant que ta date de départ ne change pas.</p>`);
}
function healthView(){
 const st=stats(track()), k=state.selected;
 return section('Les repères de récupération',`<p class="rq-caption">Ces repères sont des tendances générales, pas des mesures de ton organisme ni des garanties. ${k==='tabac'?'Les bénéfices respiratoires dépendent aussi de l’arrêt des autres fumées.':'Le sevrage varie beaucoup selon les personnes.'}</p><div class="rq-list">${health[k].map(([d,title,desc])=>`<div class="rq-step" data-done="${st.active&&st.streak>=d*DAY}"><span class="rq-dot">${st.active&&st.streak>=d*DAY?'✓':'·'}</span><div><b>${title}</b><small>${desc}</small></div></div>`).join('')}</div><small>Un repère surligné indique uniquement un délai écoulé.</small><p class="rq-caption">Sources : ${k==='tabac'?'<a href="https://www.who.int/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation" target="_blank" rel="noopener noreferrer">OMS</a> · <a href="https://www.tabac-info-service.fr/" target="_blank" rel="noopener noreferrer">Tabac Info Service</a>':'<a href="https://www.drogues-info-service.fr/Vos-Questions-Nos-Reponses/arret-cannabis54" target="_blank" rel="noopener noreferrer">Drogues Info Service</a>'}.</p>`)+support();
}
function support(){return `<section class="rq-card rq-help"><h3>Tu n’as pas à faire ça seul</h3><p>Pour le tabac, un médecin ou un pharmacien peut t’aider à choisir un accompagnement et des substituts nicotiniques adaptés, y compris si tes joints contenaient du tabac.</p><p><a href="tel:3989">39 89 · Tabac Info Service</a></p><p>Pour le cannabis, un médecin ou un CSAPA peut t’accompagner. Si ton sommeil, ton humeur ou ton anxiété deviennent difficiles à gérer, consulte.</p><p><a href="tel:0800231313">0 800 23 13 13 · Drogues Info Service</a></p><small>En cas de détresse médicale immédiate, appelle le 15 ou le 112.</small></section>`}
function journal(){
 const j=entry(), days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const ds=localDate(d);return {label:d.toLocaleDateString('fr-FR',{weekday:'short'}),j:state.journal[ds],date:ds}});
 const recent=Object.entries(state.journal).filter(([,v])=>v.checked).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,14);
 return section('Mon bilan quotidien',`<small>${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</small><div class="rq-week">${days.map(d=>`<div data-checked="${!!d.j?.checked}"><span>${d.label}</span><b aria-label="${d.date} ${d.j?.checked?'bilan fait':'non renseigné'}">${d.j?.checked?'✓':'–'}</b></div>`).join('')}</div><form class="rq-form" data-rq-form="journal"><label>Humeur<select name="mood" required><option value="">Choisir</option>${['Très difficile','Difficile','Moyenne','Bonne','Excellente'].map((m,i)=>`<option value="${i+1}" ${j.mood===i+1?'selected':''}>${m}</option>`).join('')}</select></label><div class="rq-grid"><label>Sommeil (heures)<input name="sleep" type="number" min="0" max="12" step=".5" value="${esc(j.sleep)}" placeholder="Facultatif"></label><label>Envie de fumer (0–10)<input name="craving" type="number" min="0" max="10" value="${esc(j.craving)}" placeholder="Facultatif"></label></div><label>Qu’est-ce qui t’a aidé aujourd’hui ?<textarea name="note" maxlength="500" placeholder="Écris librement…">${esc(j.note)}</textarea></label><button class="rq-primary" type="submit">Enregistrer mon bilan</button></form>`)+section('Historique',recent.length?recent.map(([d,v])=>`<div class="rq-step"><span class="rq-dot">✓</span><div><b>${d.split('-').reverse().join('/')}</b><small>Humeur ${v.mood??'—'}/5 · Sommeil ${v.sleep??'—'} h · Envie ${v.craving??'—'}/10</small>${v.note?`<p>${esc(v.note)}</p>`:''}</div></div>`).join(''):'<small>Ton premier bilan apparaîtra ici.</small>')+section('Envies enregistrées',state.urges.length?state.urges.slice(-12).reverse().map(v=>`<div class="rq-step"><span class="rq-dot">${v.helped?'✓':'·'}</span><div><b>${kinds[v.kind].name} · ${fmtDate(v.at)}</b><small>Intensité ${v.intensity??'—'}/10 · ${esc(v.trigger||'Sans déclencheur noté')}${v.helped?' · Exercice terminé':''}</small></div></div>`).join(''):'<small>Tu peux en noter depuis SOS envie.</small>');
}
function sos(){
 return section('Une envie ? Fais une pause.',`<p>Tu n’as pas besoin de lutter contre l’envie de front. Prends quelques minutes : éloigne-toi de ce qui déclenche l’envie, bois un verre d’eau, respire tranquillement sans te forcer ou contacte un proche.</p><div class="rq-sos" id="rq-timer">${timerEnd?timerText():timerFinished?'✓':'3:00'}</div><div class="rq-actionrow">${button(timerEnd?'Étendre de 3 min':'Lancer 3 minutes','timer','rq-primary')}${button('Arrêter le minuteur','timer-stop')}</div><p class="rq-caption" id="rq-timerstatus">${timerFinished?'Pause terminée. Comment te sens-tu ?':'Le but est de créer un peu de distance, pas de faire disparaître l’envie à tout prix.'}</p><form class="rq-form" data-rq-form="urge"><label>Intensité (0–10)<input type="number" name="intensity" min="0" max="10" required value="5"></label><label>Déclencheur<select name="trigger"><option value="">Non renseigné</option><option>Stress</option><option>Ennui</option><option>Après un repas</option><option>Soirée / entourage</option><option>Habitude</option><option>Autre</option></select></label><label class="rq-check"><input type="checkbox" name="helped" ${timerFinished?'checked':''}> J’ai fait une pause ou choisi une alternative</label><button type="submit" class="rq-primary">Noter cette envie</button></form>`)+support();
}
function settings(){
 const t=track(), k=kinds[state.selected];
 return section('Paramètres · '+k.name,`<form class="rq-form" data-rq-form="settings"><label>Date et heure d’arrêt (passée ou à venir)<input type="datetime-local" name="start" value="${t.start?dateValue(t.start):dateValue(Date.now())}" required></label><small>Choisis ta dernière consommation ou programme ton arrêt dans le futur. Le suivi commencera à la date et à l’heure choisies.</small><div class="rq-grid"><label>${k.unit} par jour avant l’arrêt<input type="number" name="qty" value="${esc(t.qty)}" placeholder="Ex. 10" min="0" max="200" step=".1"></label><label>Ancien budget journalier (€)<input type="number" name="budget" value="${esc(t.budget)}" placeholder="Ex. 8,50" min="0" max="1000" step=".01"></label></div><small>Le budget cannabis ne doit pas inclure les dépenses tabac déjà comptées dans l’autre suivi. Les estimations ne sont pas un relevé bancaire.</small><button type="submit" class="rq-primary">Enregistrer la date et les paramètres</button></form><details><summary>Historique des écarts (${t.lapses.length})</summary>${t.lapses.length?t.lapses.slice().reverse().map(e=>`<div class="rq-row"><small>${fmtDate(e.at)} · ${e.qty} ${k.unit} · ${euro(e.cost)}</small></div>`).join(''):'<small>Aucun écart enregistré.</small>'}${t.start?button('Annuler le dernier écart','undo','rq-subtle'):''}</details>`) +section('Ma motivation',`<form class="rq-form" data-rq-form="motivation"><label>Pourquoi j’arrête<textarea name="reason" maxlength="350" placeholder="Ce qui compte pour moi…">${esc(state.reason)}</textarea></label><label>Objectif d’économies (€)<input type="number" name="target" min="0" max="1000000" step="1" value="${esc(state.target)}" placeholder="Un projet qui te motive"></label><button type="submit" class="rq-primary">Enregistrer</button></form>`)+section('Confidentialité',`<p>Le suivi est conservé sur cet appareil dans le navigateur, sans compte ni synchronisation. Il n’est pas publié sur GitHub. Effacer les données du navigateur peut le supprimer.</p><div class="rq-actionrow">${button('Effacer ce suivi','reset','rq-danger')}</div>`);
}
function lapse(){
 const t=track(), k=kinds[state.selected]; if(!stats(t).active)return settings();
 return section('Un écart ne définit pas ton parcours',`<p>Enregistre seulement ce qui s’est réellement passé. Le compteur depuis la dernière consommation repartira de maintenant ; le record, les efforts et les notes restent.</p><form class="rq-form" data-rq-form="lapse"><label>Quantité consommée (${k.unit})<input type="number" name="qty" required min=".1" max="200" step=".1" value="1"></label><label>Coût réel (€), si connu<input type="number" name="cost" min="0" max="1000" step=".01" placeholder="Estimé si possible"></label><small>Sans montant, une approximation est calculée à partir de ton budget et de ta consommation de référence. Si aucun prix ne peut être estimé, le cumul n’est pas chiffré.</small><button class="rq-primary" type="submit">Enregistrer et continuer</button>${button('Annuler','overview')}</form>`);
}
function render(){
 if(root.hidden)return;
 root.style.setProperty('--rq-accent',kinds[state.selected].color);
 root.innerHTML=`<div class="rq-title"><div><small>MA SANTÉ</small><h2>Renouveau.</h2></div><span class="rq-brand">✦ LiveQuest</span></div><div class="rq-switch">${Object.keys(kinds).map(k=>`<button type="button" data-rq-kind="${k}" aria-pressed="${state.selected===k}"><span>${kinds[k].name}<small>${getStatus(state.tracks[k])}</small></span><span>${state.selected===k?'●':'○'}</span></button>`).join('')}</div><div class="rq-tabs" role="tablist" aria-label="Renouveau">${subTabs.map(([id,text])=>`<button type="button" role="tab" data-rq-act="${id}" aria-selected="${tab===id}">${text}</button>`).join('')}</div>${!storageOK?'<p class="rq-flash" role="alert">Stockage indisponible : les modifications peuvent être perdues au rechargement.</p>':''}${flash?`<p class="rq-flash" role="status">${esc(flash)}</p>`:''}<div role="tabpanel">${({overview,health:healthView,journal,sos,settings,lapse}[tab]||overview)()}</div>`;
}
function timerText(){const s=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
function tick(){
 updateHomeWidget();
 if(timerEnd&&Date.now()>=timerEnd){timerEnd=0;timerFinished=true;if(!root.hidden&&tab==='sos'){const e=root.querySelector('#rq-timerstatus');if(e)e.textContent='Pause terminée. Comment te sens-tu ?'}}
 if(root.hidden)return;
 const set=(id,v)=>{const e=root.querySelector('#'+id);if(e)e.textContent=v};
 if(tab==='sos')set('rq-timer',timerEnd?timerText():timerFinished?'✓':'3:00');
 const now=Date.now(),t=track(),st=stats(t,now);
 for(const k of Object.keys(kinds)){
  const el=root.querySelector('[data-rq-kind="'+k+'"] small'),status=getStatus(state.tracks[k],now);
  if(el&&el.textContent!==status)el.textContent=status;
 }
 if(tab!=='overview')return;
 if(st.active&&!root.querySelector('#rq-clock')||!st.active&&root.querySelector('#rq-clock')){render();return}
 if(isPlanned(t,now))set('rq-countdown',countdown(t.start,now));
 const total=getTotal(now),nextIndex=milestones.findIndex(m=>m*DAY>st.streak),next=nextIndex<0?365:milestones[nextIndex];
 set('rq-clock',duration(st.streak));set('rq-best',duration(st.best));set('rq-saved',euro(st.saved));set('rq-avoided',st.avoided==null?'À renseigner':st.avoided);set('rq-total',euro(total));set('rq-nexttitle',nextIndex<0?'Tous les paliers atteints':'Prochain cap : '+titles[nextIndex]);set('rq-nexttime',nextIndex<0?'Bravo !':duration(next*DAY-st.streak));
 const b=root.querySelector('#rq-nextbar');if(b){const pct=Math.min(100,st.streak/(next*DAY)*100);b.style.width=pct+'%';b.parentElement.setAttribute('aria-valuenow',String(Math.floor(pct)))}
 const target=root.querySelector('#rq-target');if(target)target.style.width=(total!=null&&state.target>0?Math.min(100,Math.max(0,total/state.target*100)):0)+'%';
 root.querySelectorAll('.rq-medal').forEach((el,i)=>{const unlocked=st.active&&st.best>=milestones[i]*DAY;el.dataset.done=String(unlocked);el.querySelector('span').textContent=unlocked?'★':'◇';el.querySelector('small').textContent=unlocked?'Acquis':'À atteindre'});
}
root.addEventListener('click',e=>{
 const k=e.target.closest('[data-rq-kind]')?.dataset.rqKind;
 if(k&&kinds[k]){state.selected=k;tab='overview';flash='';save();render();return}
 const a=e.target.closest('[data-rq-act]')?.dataset.rqAct;if(!a)return;
 flash='';
 if(a==='start'){const t=track();if(!t.start||isPlanned(t)){if(t.start&&!confirm('Démarrer ton arrêt maintenant au lieu de la date programmée ?'))return;t.start=Date.now();save();flash='Ton suivi commence. Tu peux renseigner tes habitudes dans les réglages.'}tab='overview'}
 else if(a==='timer'){timerEnd=Date.now()+180000;timerFinished=false;tick();return}
 else if(a==='timer-stop'){timerEnd=0;timerFinished=false;tick();return}
 else if(a==='undo'){const t=track();if(t.lapses.length&&confirm('Annuler uniquement le dernier écart enregistré ?')){t.lapses.pop();save();flash='Dernier écart annulé.'}}
 else if(a==='reset'){if(confirm('Effacer définitivement les dates, budgets, écarts, bilans et motivations de Renouveau sur cet appareil ?')){state=fresh();save();tab='overview';flash='Les données Renouveau ont été effacées.'}}
 else if(['overview','health','journal','sos','settings','lapse'].includes(a)){tab=a}
 render();
});
root.addEventListener('change',e=>{if(e.target.id==='rq-quest'){state.journal[today()]={...entry(),done:e.target.checked};save();if(!storageOK){flash='Impossible d’enregistrer la mission.';render()}}});
root.addEventListener('submit',e=>{
 const form=e.target;if(!form.dataset.rqForm)return;e.preventDefault();const f=new FormData(form),t=track(),now=Date.now();
 switch(form.dataset.rqForm){
 case 'settings':{const start=+new Date(String(f.get('start')));if(!Number.isFinite(start)||start<=0){flash='Choisis une date et une heure valides.';render();return}
  if(t.start&&Math.abs(start-t.start)<60000){/* preserve exact seconds from original start */}
  else if(t.start&&t.lapses.length&&!confirm('Changer le début du suivi modifie les calculs historiques. Continuer ?'))return;
  else t.start=start;
  t.qty=num(f.get('qty'),200);t.budget=num(f.get('budget'),1000);tab='overview';flash=isPlanned(t,now)?'Arrêt programmé le '+fmtDate(t.start)+'.':'Paramètres enregistrés.';break}
 case 'motivation':state.reason=String(f.get('reason')||'').trim().slice(0,350);state.target=num(f.get('target'),1000000);flash='Motivation enregistrée.';break;
 case 'journal':state.journal[today()]={...entry(),mood:num(f.get('mood'),5),sleep:num(f.get('sleep'),12),craving:num(f.get('craving'),10),note:String(f.get('note')||'').trim().slice(0,500),checked:true};flash='Bilan enregistré. Un pas de plus.';break;
 case 'urge':state.urges.push({at:now,kind:state.selected,intensity:num(f.get('intensity'),10),trigger:String(f.get('trigger')||''),helped:f.get('helped')==='on'});state.urges=state.urges.slice(-500);timerEnd=0;timerFinished=false;flash='Envie enregistrée. Merci de prendre soin de toi.';break;
 case 'lapse':{const q=num(f.get('qty'),200);if(!stats(t,now).active||!q)return;let cost=num(f.get('cost'),1000);if(cost==null&&t.qty>0&&t.budget!=null)cost=Math.round(t.budget/t.qty*q*100)/100;t.lapses.push({at:now,qty:q,cost});tab='overview';flash='Écart enregistré. Tu peux reprendre dès maintenant.';break}
 default:return;
 }
 save();render();
});
new MutationObserver(()=>{if(!root.hidden){tab='overview';flash='';render();}}).observe(root,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('storage',e=>{if(e.key===KEY){try{state=normalize(JSON.parse(e.newValue||'null'));updateHomeWidget();render()}catch{}}});
setInterval(tick,1000);
if(location.hash==='#renouveau'&&typeof view==='function')view('renouveau');
window.addEventListener('hashchange',()=>{if(location.hash==='#renouveau'&&typeof view==='function')view('renouveau')});
if(!root.hidden)render();
})();
