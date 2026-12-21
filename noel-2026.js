/* Mission Noël — local-only shopping checklist; no personal defaults in public source. */
(function christmasChecklist(){
'use strict';
const KEY='livequest-noel-2026-v1', PREFIX='#noel-2026=', CUTOFF=+new Date('2026-12-26T00:00:00');
const euro=new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'});
const money=n=>euro.format(n/100);
const cents=v=>{const s=String(v??'').trim().replace(/\s/g,'').replace(',','.');return /^\d+(?:\.\d{1,2})?$/.test(s)&&Number(s)<=10000?Math.round(Number(s)*100):null};
const finite=v=>Number.isSafeInteger(v)&&v>=0&&v<=1000000?v:null;
function blank(){return {version:1,target:0,items:[],archived:false,autoArchived:false}}
function parseList(raw){
 const lines=String(raw??'').trim().split(/\r?\n/).filter(l=>l.trim());
 if(!lines.length||lines.length>60)throw Error('Ajoute entre 1 et 60 cadeaux, un par ligne.');
 const names=new Set();
 const items=lines.map((l,i)=>{
  const m=l.trim().match(/^([^:;]{1,60})\s*[:;]\s*(\d+(?:[,.]\d{1,2})?)\s*€?$/);
  if(!m||!m[1].trim()||cents(m[2])===null)throw Error('Ligne '+(i+1)+' : utilise le format Prénom : 25.');
  const name=m[1].trim(),key=name.toLocaleLowerCase('fr-FR');if(names.has(key))throw Error('Prénom en double : '+name);names.add(key);
  const target=cents(m[2]);return {id:'g'+(i+1),name,target,amount:target,done:false};
 });
 const target=items.reduce((sum,x)=>sum+x.target,0);
 if(target>1000000)throw Error('Le budget total ne peut pas dépasser 10 000 €.');
 return {...blank(),target,items};
}
function normalize(raw){
 if(!raw||!Array.isArray(raw.items))return blank();
 const items=[],ids=new Set();
 for(const x of raw.items.slice(0,60)){
  if(!x||typeof x.name!=='string'||!x.name.trim()||typeof x.id!=='string'||!x.id||ids.has(x.id)||finite(x.amount)===null||finite(x.target)===null)continue;
  ids.add(x.id);items.push({id:x.id,name:x.name.trim().slice(0,60),target:x.target,amount:x.amount,done:!!x.done});
 }
 const target=finite(raw.target)??items.reduce((sum,x)=>sum+x.target,0);
 return {version:1,target,items,archived:!!raw.archived,autoArchived:!!raw.autoArchived};
}
function totals(state){
 const forecast=state.items.reduce((sum,x)=>sum+x.amount,0),bought=state.items.filter(x=>x.done),spent=bought.reduce((sum,x)=>sum+x.amount,0);
 return {forecast,spent,remaining:state.target-spent,variance:state.target-forecast,toBuy:forecast-spent,count:bought.length,total:state.items.length};
}
if(typeof module!=='undefined'&&module.exports){module.exports={parseList,normalize,totals,cents,money,blank};return}
const home=document.getElementById('homeView');
if(!home||document.getElementById('lq-christmas-2026')||(typeof marineTestMode70!=='undefined'&&marineTestMode70))return;
let state=blank(),storageOK=true;
try{state=normalize(JSON.parse(localStorage.getItem(KEY)||'null'));}catch{storageOK=false}
if(Date.now()>=CUTOFF&&!state.items.length&&!location.hash.startsWith(PREFIX))return;
if(Date.now()>=CUTOFF&&state.items.length&&!state.autoArchived){state.archived=true;state.autoArchived=true;persist();}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true}catch{storageOK=false}}
const style=document.createElement('style');style.textContent=`
#lq-christmas-2026{--x-gold:#ffcf61;--x-muted:#b8c5dc;--x-line:#354966;background:linear-gradient(145deg,#192d47,#101d32 74%);border:1px solid #53627a;border-radius:20px;padding:15px;margin:12px 0;color:#f5f8ff;text-align:left;min-width:0}
#lq-christmas-2026 *{box-sizing:border-box}#lq-christmas-2026 h2,#lq-christmas-2026 p{margin:0}#lq-christmas-2026 h2{color:#fff;font-size:19px;letter-spacing:-.4px}#lq-christmas-2026 small{color:var(--x-muted);font-size:11px;line-height:1.45}#lq-christmas-2026 button{background:#243955;color:#f7faff;border:1px solid var(--x-line);border-radius:11px;min-height:42px;padding:8px 11px;font-size:12px;font-weight:650;cursor:pointer}#lq-christmas-2026 button.x-primary{background:var(--x-gold);color:#182033;border-color:transparent}#lq-christmas-2026 button:focus-visible,#lq-christmas-2026 input:focus-visible,#lq-christmas-2026 textarea:focus-visible{outline:2px solid var(--x-gold);outline-offset:2px}
#lq-christmas-2026 .x-head{display:flex;gap:11px;align-items:center}#lq-christmas-2026 .x-icon{background:#ffcf6120;width:41px;height:41px;border-radius:13px;display:grid;place-items:center;flex:none;font-size:22px}#lq-christmas-2026 .x-heading{flex:1;min-width:0}#lq-christmas-2026 .x-heading small{display:block;color:var(--x-gold);font-weight:650}
#lq-christmas-2026 .x-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:13px 0 9px}#lq-christmas-2026 .x-metric{background:#ffffff08;border:1px solid #ffffff13;border-radius:12px;padding:10px;display:grid;gap:4px;min-width:0}#lq-christmas-2026 .x-metric b{font-size:clamp(16px,5vw,22px);font-variant-numeric:tabular-nums;letter-spacing:-.7px;overflow-wrap:anywhere}#lq-christmas-2026 .x-metric b[data-over=true]{color:#ff95a8}#lq-christmas-2026 .x-metric.x-spent b{color:var(--x-gold)}
#lq-christmas-2026 .x-progress-label{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-top:12px}#lq-christmas-2026 .x-progress-label b{color:var(--x-gold);font-size:13px}#lq-christmas-2026 .x-bar{width:100%;height:8px;border-radius:10px;background:#ffffff1a;overflow:hidden;margin:7px 0 12px}#lq-christmas-2026 .x-bar span{height:100%;display:block;background:var(--x-gold);border-radius:10px;transition:width .2s}
#lq-christmas-2026 .x-row{display:flex;align-items:center;gap:9px;padding:9px 0;border-bottom:1px solid #ffffff12;min-height:54px}#lq-christmas-2026 .x-check{display:flex;align-items:center;gap:10px;min-width:0;flex:1;cursor:pointer}#lq-christmas-2026 .x-check input{width:23px;height:23px;flex:none;accent-color:var(--x-gold);margin:0}#lq-christmas-2026 .x-name{display:block;color:#f6f8ff;font-size:15px;font-weight:680;overflow-wrap:anywhere}#lq-christmas-2026 .x-row[data-done=true] .x-name{text-decoration:line-through;color:#9eb0c8}#lq-christmas-2026 .x-price{display:flex;align-items:center;gap:5px;flex:none;font-size:12px;color:var(--x-muted)}#lq-christmas-2026 input[type=number]{background:#091528;color:#fff;border:1px solid var(--x-line);border-radius:9px;padding:8px;font-size:16px;width:86px;text-align:right;min-height:42px;font-variant-numeric:tabular-nums;color-scheme:dark;flex:none}#lq-christmas-2026 .x-row[data-done=true] input[type=number]{border-color:#b69b4d}
#lq-christmas-2026 .x-foot{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}#lq-christmas-2026 .x-foot button{flex:1}#lq-christmas-2026 textarea{display:block;min-height:100px;width:100%;margin:8px 0;background:#091528;color:#fff;border:1px solid var(--x-line);border-radius:10px;padding:10px;font-size:16px;font-family:inherit;resize:vertical}#lq-christmas-2026 details{margin:12px 0 0;padding-top:10px;border-top:1px solid #ffffff17}#lq-christmas-2026 summary{cursor:pointer;font-size:13px;font-weight:650;min-height:32px}#lq-christmas-2026 .x-target-edit{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0}#lq-christmas-2026 .x-note{font-size:12px;color:var(--x-muted);line-height:1.45;margin:8px 0}#lq-christmas-2026 .x-alert{color:#ffb1ba;font-size:12px;margin:8px 0}#lq-christmas-2026 [hidden]{display:none!important}
`;document.head.append(style);
const root=document.createElement('section');root.id='lq-christmas-2026';root.setAttribute('aria-label','Mission Noël');
const anchor=document.getElementById('rqHomeWidget');if(anchor&&anchor.parentElement===home)anchor.after(root);else home.prepend(root);
function render(){
 root.innerHTML=`<div class="x-head"><span class="x-icon" aria-hidden="true">🎁</span><div class="x-heading"><small>Jusqu’au 24 décembre au matin</small><h2>Mission Noël</h2></div><button type="button" id="x-toggle">${state.archived?'Rouvrir':'Replier'}</button></div><div id="x-body"><div class="x-metrics"><div class="x-metric"><small>Budget visé</small><b id="x-target"></b></div><div class="x-metric x-spent"><small>Déjà dépensé</small><b id="x-spent"></b></div><div class="x-metric"><small>Budget en cours</small><b id="x-forecast"></b></div><div class="x-metric"><small>Reste sur budget</small><b id="x-remaining"></b></div></div><div class="x-progress-label"><small>Cadeaux achetés</small><b id="x-count"></b></div><div class="x-bar" role="progressbar" aria-label="Cadeaux achetés" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div><div id="x-list"></div><p class="x-note" id="x-caption"></p><details id="x-import"><summary>${state.items.length?'Réglages et import de liste':'Charger ma liste de cadeaux'}</summary><p class="x-note">Colle la liste privée : un prénom et un montant par ligne, au format Prénom : 25. Elle est enregistrée uniquement sur cet appareil.</p><textarea id="x-text" aria-label="Liste des cadeaux à importer" placeholder="Prénom : 25"></textarea><button type="button" id="x-load" class="x-primary">Importer la liste</button><div class="x-target-edit"><label for="x-budget">Budget visé (€)</label><input id="x-budget" type="number" min="0" max="10000" step=".01"></div></details><div class="x-foot"><button type="button" id="x-archive">Archiver la mission</button></div><p class="x-alert" id="x-error" role="status"></p></div>`;
 const body=root.querySelector('#x-body');body.hidden=state.archived;
 const list=root.querySelector('#x-list');
 if(!state.items.length){const p=document.createElement('p');p.className='x-note';p.textContent='Ta liste n’est pas encore chargée sur cet appareil. Importe-la ci-dessous.';list.append(p);root.querySelector('#x-import').open=true;}
 for(const item of state.items){
  const row=document.createElement('div');row.className='x-row';row.dataset.done=String(item.done);
  const label=document.createElement('label');label.className='x-check';const c=document.createElement('input');c.type='checkbox';c.checked=item.done;c.setAttribute('aria-label','Cadeau acheté : '+item.name);
  const txt=document.createElement('span'),name=document.createElement('span'),original=document.createElement('small');name.className='x-name';name.textContent=item.name;original.textContent='Prévu : '+money(item.target);txt.append(name,original);label.append(c,txt);
  const price=document.createElement('label');price.className='x-price';const input=document.createElement('input');input.type='number';input.inputMode='decimal';input.min='0';input.max='10000';input.step='.01';input.value=String(item.amount/100);input.setAttribute('aria-label','Montant du cadeau pour '+item.name);price.append(input,document.createTextNode('€'));row.append(label,price);list.append(row);
  c.addEventListener('change',()=>{item.done=c.checked;row.dataset.done=String(item.done);persist();update()});
  input.addEventListener('input',()=>{const v=cents(input.value);if(v!==null){item.amount=v;persist();update()}});
  input.addEventListener('change',()=>{const v=cents(input.value);if(v===null){input.value=String(item.amount/100);message('Saisis un montant positif valide.');return}item.amount=v;persist();update();input.value=String(item.amount/100)});
 }
 const budget=root.querySelector('#x-budget');budget.value=String(state.target/100);
 budget.addEventListener('input',()=>{const v=cents(budget.value);if(v!==null){state.target=v;persist();update()}});
 budget.addEventListener('change',()=>{budget.value=String(state.target/100)});
 root.querySelector('#x-toggle').onclick=()=>{state.archived=!state.archived;persist();render()};
 root.querySelector('#x-archive').onclick=()=>{state.archived=true;state.autoArchived=true;persist();render()};
 root.querySelector('#x-load').onclick=()=>{importLocal(root.querySelector('#x-text').value)};
 update();
}
function message(msg){const el=root.querySelector('#x-error');if(el)el.textContent=msg}
function update(){
 const t=totals(state);
 const set=(id,value)=>{const el=root.querySelector('#'+id);if(el)el.textContent=value};
 set('x-target',money(state.target));set('x-forecast',money(t.forecast));set('x-spent',money(t.spent));set('x-remaining',money(t.remaining));set('x-count',t.count+' / '+t.total);
 root.querySelector('#x-forecast').dataset.over=String(t.variance<0);root.querySelector('#x-remaining').dataset.over=String(t.remaining<0);
 const percent=t.total?Math.round(t.count/t.total*100):0,bar=root.querySelector('.x-bar');
 bar.setAttribute('aria-valuenow',String(percent));bar.querySelector('span').style.width=percent+'%';
 set('x-caption',t.total?'Cadeaux restant à acheter : '+money(t.toBuy)+' · '+(t.variance<0?'Dépassement prévu : '+money(-t.variance):'Marge prévisionnelle : '+money(t.variance)):'');
 if(!storageOK)message('Stockage local indisponible : tes modifications peuvent être perdues au rechargement.');
}
function importLocal(text){
 let next;try{next=parseList(text)}catch(e){message(e.message);return false}
 if(state.items.length){
  const same=state.items.length===next.items.length&&state.items.every((x,i)=>x.name===next.items[i].name&&x.target===next.items[i].target);
  if(same){state.archived=false;persist();render();return true}
  if(!window.confirm('Remplacer ta liste actuelle ? Les cases et montants déjà enregistrés seront remplacés.'))return false;
 }
 state=next;persist();render();return true;
}
function importHash(){
 if(!location.hash.startsWith(PREFIX))return;
 let text;try{text=decodeURIComponent(location.hash.slice(PREFIX.length))}catch{message('Lien d’import invalide.');return}
 if(importLocal(text)){try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
}
window.addEventListener('hashchange',importHash);
window.addEventListener('storage',e=>{if(e.key===KEY){try{state=normalize(JSON.parse(e.newValue||'null'));render()}catch{}}});
render();importHash();
})();
