/* LiveQuest · Cuisine. Recipe photos use a 3 × 3 sheet in catalogue order. */
(function cuisine() {
'use strict';
const recipes = [
  {
    "id": "dahl-courgette",
    "title": "Dahl de lentilles corail, riz et courgette",
    "minutes": 25,
    "price": 1.5,
    "ingredients": [
      [55, "g", "lentilles corail"],
      [50, "g", "riz basmati"],
      [1, "", "courgette"],
      [1, "", "oignon"],
      [1, "gousse", "ail"],
      [2, "c. à café", "curry"],
      [0.25, "", "citron"],
      [10, "ml", "huile d’olive"],
      [280, "ml", "eau"],
      [1, "pincée", "sel"]
    ],
    "steps": [
      "Émince l’oignon et coupe la courgette en petits dés. Fais revenir l’oignon 3 min dans l’huile, puis ajoute la courgette et laisse dorer 4 min.",
      "Ajoute l’ail haché et le curry. Remue 30 secondes à feu doux.",
      "Rince les lentilles et le riz. Choisis un basmati qui cuit en 10 à 12 min. Verse le tout dans la casserole avec l’eau et le sel. Porte à frémissement.",
      "Couvre à moitié. Laisse frémir 10 à 12 min à feu doux en remuant bien le fond toutes les 2 min. Si le mélange accroche, ajoute un trait d’eau chaude.",
      "Goûte un grain de riz après 10 min. Dès qu’il est tendre, coupe le feu, ajoute un filet de citron et laisse reposer 2 min."
    ],
    "tip": "Garde le dahl un peu fluide en fin de cuisson. Il épaissit encore dans l’assiette."
  },
  {
    "id": "pates-thon-citron",
    "title": "Pâtes au thon, ail et citron",
    "minutes": 15,
    "price": 1.8,
    "ingredients": [
      [100, "g", "pâtes"],
      [80, "g", "thon au naturel"],
      [1, "gousse", "ail"],
      [0.5, "", "citron"],
      [15, "ml", "huile d’olive"],
      [1, "pincée", "sel"]
    ],
    "steps": [
      "Fais cuire les pâtes dans l’eau bouillante salée selon le temps indiqué sur le paquet. Réserve une tasse d’eau de cuisson avant de les égoutter.",
      "Pendant ce temps, émince l’ail. Fais-le blondir 1 min à feu doux dans l’huile, puis ajoute le thon égoutté et émietté.",
      "Ajoute les pâtes et deux cuillerées d’eau de cuisson par personne. Mélange vivement 1 min pour lier la sauce.",
      "Hors du feu, presse le citron sur les pâtes, goûte et sers aussitôt."
    ],
    "tip": "Pour une sauce plus onctueuse, écrase une partie du thon dans l’huile avant d’ajouter les pâtes."
  },
  {
    "id": "chakchouka-pois-chiches",
    "title": "Chakchouka aux pois chiches",
    "minutes": 20,
    "price": 1.65,
    "ingredients": [
      [2, "", "œuf"],
      [100, "g", "pois chiches cuits"],
      [200, "g", "tomates concassées"],
      [0.5, "", "oignon"],
      [1, "gousse", "ail"],
      [1, "c. à café", "paprika"],
      [10, "ml", "huile d’olive"],
      [1, "pincée", "sel"]
    ],
    "steps": [
      "Émince l’oignon et fais-le fondre dans l’huile 4 min à feu moyen dans une petite poêle.",
      "Ajoute l’ail haché et le paprika. Remue 30 secondes, puis verse les tomates, les pois chiches égouttés et le sel.",
      "Laisse mijoter à découvert 6 min, jusqu’à ce que la sauce épaississe.",
      "Creuse un petit puits par œuf dans la sauce et casse un œuf dans chacun. Couvre et cuis à feu doux 5 à 7 min, jusqu’à ce que les blancs soient pris."
    ],
    "tip": "Pour une portion, une poêle de 20 cm garde assez de sauce autour des œufs. Ajuste sa taille au nombre de portions."
  },
  {
    "id": "croque-moutarde",
    "title": "Croque à la poêle, jambon et moutarde",
    "minutes": 10,
    "price": 1.35,
    "ingredients": [
      [2, "tranche", "pain de mie"],
      [1, "tranche", "jambon blanc"],
      [40, "g", "emmental"],
      [1, "c. à café", "moutarde"],
      [10, "g", "beurre"]
    ],
    "steps": [
      "Tartine une face du pain de moutarde. Répartis la moitié de l’emmental râpé, ajoute le jambon puis le reste du fromage. Referme le croque.",
      "Fais fondre la moitié du beurre à feu moyen-doux. Pose le croque dans la poêle, couvre et laisse dorer 3 min.",
      "Soulève le croque, ajoute le reste du beurre et retourne-le. Poursuis 2 à 3 min à découvert, jusqu’à ce que le fromage fonde et que le pain croustille."
    ],
    "tip": "Attends une minute avant de le couper en diagonale pour que le fromage reste bien en place."
  },
  {
    "id": "semoule-pois-chiches",
    "title": "Semoule citronnée, concombre et pois chiches",
    "minutes": 10,
    "price": 1.4,
    "ingredients": [
      [70, "g", "semoule de couscous précuite"],
      [80, "ml", "eau"],
      [100, "g", "pois chiches cuits"],
      [0.25, "", "concombre"],
      [1, "", "tomate"],
      [0.5, "", "citron"],
      [15, "ml", "huile d’olive"],
      [1, "pincée", "sel"]
    ],
    "steps": [
      "Verse l’eau bouillante sur la semoule dans un saladier. Sale, couvre et laisse gonfler 5 min.",
      "Pendant ce temps, coupe la tomate et le concombre en petits dés. Rince puis égoutte les pois chiches.",
      "Égrène la semoule à la fourchette avec l’huile et le jus du citron. Ajoute les légumes et les pois chiches, puis mélange."
    ],
    "tip": "Garde le jus de la tomate sur la planche et ajoute-le à la semoule avec le citron."
  },
  {
    "id": "galettes-courgette",
    "title": "Galettes de courgette à l’emmental",
    "minutes": 20,
    "price": 1.45,
    "ingredients": [
      [1, "", "courgette"],
      [1, "", "œuf"],
      [30, "g", "farine"],
      [30, "g", "emmental"],
      [1, "gousse", "ail"],
      [10, "ml", "huile d’olive"],
      [1, "pincée", "sel"]
    ],
    "steps": [
      "Râpe la courgette, sale-la et laisse-la dégorger 5 min dans une passoire. Presse-la bien entre tes mains.",
      "Bats l’œuf avec la farine. Incorpore la courgette, l’ail haché et l’emmental râpé.",
      "Fais chauffer l’huile à feu moyen. Dépose la pâte en petits tas dans une grande poêle et aplatis-les légèrement. Prévois quatre galettes par personne.",
      "Laisse dorer 3 à 4 min par face. Le centre doit être pris et les bords croustillants."
    ],
    "tip": "Presse la courgette dans un torchon propre pour extraire le maximum d’eau et obtenir des bords bien dorés."
  },
  {
    "id": "riz-tomate-oeuf",
    "title": "Riz à la tomate et œuf doré",
    "minutes": 20,
    "price": 1.1,
    "ingredients": [
      [75, "g", "riz basmati"],
      [120, "g", "tomates concassées"],
      [100, "ml", "eau"],
      [0.5, "", "oignon"],
      [1, "", "œuf"],
      [0.5, "c. à café", "paprika"],
      [10, "ml", "huile d’olive"],
      [1, "pincée", "sel"]
    ],
    "steps": [
      "Émince l’oignon et fais-le revenir 3 min dans la moitié de l’huile. Ajoute le riz rincé et le paprika. Mélange 1 min.",
      "Verse les tomates, l’eau et le sel. Porte à frémissement, couvre et laisse cuire à feu doux 10 à 12 min. Si le riz est encore ferme et la casserole sèche, ajoute un peu d’eau.",
      "Pendant les dernières minutes, chauffe le reste d’huile dans une poêle. Casse un œuf par personne et laisse cuire 3 à 4 min, jusqu’à ce que le blanc soit pris et les bords dorés.",
      "Égrène le riz à la fourchette et dépose l’œuf dessus."
    ],
    "tip": "Pour relever le riz, remplace le paprika par la même quantité de curry."
  },
  {
    "id": "pancakes-banane",
    "title": "Pancakes banane et chocolat",
    "minutes": 15,
    "price": 0.95,
    "ingredients": [
      [1, "", "banane"],
      [1, "", "œuf"],
      [35, "g", "farine"],
      [15, "g", "chocolat noir"],
      [5, "g", "beurre"]
    ],
    "steps": [
      "Écrase la banane bien mûre à la fourchette. Ajoute l’œuf et fouette, puis incorpore la farine.",
      "Hache le chocolat. Fais fondre le beurre à feu moyen-doux dans une grande poêle.",
      "Forme quatre petits pancakes par personne. Travaille en plusieurs fois si besoin. Laisse cuire environ 2 min, jusqu’à ce que les bords se raffermissent.",
      "Retourne les pancakes et répartis le chocolat dessus. Laisse cuire encore 2 min, jusqu’à ce que le cœur soit cuit et le chocolat fondant."
    ],
    "tip": "Fais des pancakes de la taille de ta paume. Ils seront plus faciles à retourner."
  },
  {
    "id": "veloute-carottes",
    "title": "Velouté de carottes au curry",
    "minutes": 25,
    "price": 1.15,
    "ingredients": [
      [2, "", "carotte"],
      [40, "g", "lentilles corail"],
      [0.5, "", "oignon"],
      [1, "c. à café", "curry"],
      [10, "ml", "huile d’olive"],
      [350, "ml", "eau"],
      [1, "pincée", "sel"]
    ],
    "steps": [
      "Rince les lentilles. Épluche les carottes et coupe-les en fines rondelles. Émince l’oignon.",
      "Fais fondre l’oignon dans l’huile pendant 3 min. Ajoute le curry et remue 30 secondes.",
      "Ajoute les carottes, les lentilles, le sel et l’eau. Laisse frémir à couvert 15 à 18 min, jusqu’à ce que les carottes s’écrasent à la fourchette.",
      "Retire du feu et mixe au mixeur plongeant. Allonge avec un peu d’eau chaude si besoin."
    ],
    "tip": "Pour une texture plus rustique, écrase les légumes au presse-purée directement dans la casserole."
  }
];

const KEY = 'livequest-cuisine-v1';
const money = cents => (cents/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
const cost = (r,n=1) => Math.round(r.price*100)*n;
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[’']/g,' ');
const tokens = s => fold(s).split(/[\s,·-]+/).filter(Boolean).map(w=>w.length>3?w.replace(/s$/,''):w);
const matches = (r,query) => {
  const text=fold([r.title,...r.ingredients.map(row=>row[2])].join(' '));
  return tokens(query).every(t=>text.includes(t));
};
const needed = r => [...new Set(r.ingredients.map(i=>i[2]).filter(x=>!['eau','sel','huile d’olive'].includes(x)))];
function suggestions(book,pantry) {
  return book.map(r=>{
    const names=needed(r), missing=names.filter(name=>!pantry.includes(name));
    return {r,missing,count:names.length-missing.length};
  }).filter(x=>x.count).sort((a,b)=>
    // Prioritize complete dishes, then the largest share of ingredients on hand.
    b.count*a.missing.length-a.count*b.missing.length || b.count-a.count || a.r.minutes-b.r.minutes);
}
function quantity([qty,unit],n) {
  const q=+(qty*n).toFixed(2), whole=Math.floor(q);
  const fraction={0.25:'¼',0.5:'½',0.75:'¾'}[q-whole];
  const value=fraction?(whole?whole+' ':'')+fraction:q.toLocaleString('fr-FR');
  if(q>=2 && ['gousse','tranche','pincée'].includes(unit)) unit+='s';
  return value+(unit?' '+unit:'');
}
function dayKey(date=new Date()) {
  return [date.getFullYear(),date.getMonth()+1,date.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
}
function summary(meals,month=dayKey().slice(0,7)) {
  const days=new Set(meals.map(m=>m.day));
  const monthly=meals.filter(m=>m.day.slice(0,7)===month);
  let best=0,streak=0,prev;
  for(const key of [...days].sort()) {
    const d=Date.parse(key+'T00:00:00Z');
    streak=d-prev===86400000?streak+1:1;
    best=Math.max(best,streak);
    prev=d;
  }
  return {count:meals.length,unique:new Set(meals.map(m=>m.recipe)).size,best,
    portions:monthly.reduce((s,m)=>s+m.n,0),total:monthly.reduce((s,m)=>s+m.cents,0)};
}
const positive = x=>Number.isFinite(x) && x>0;
const validRecipe = r=>r && typeof r.id==='string' && /^local-[a-z0-9-]+$/.test(r.id) && typeof r.title==='string' && r.title.trim() &&
  positive(r.price) && positive(r.minutes) && Array.isArray(r.ingredients) && r.ingredients.length &&
  r.ingredients.every(i=>Array.isArray(i)&&positive(i[0])&&typeof i[1]==='string'&&typeof i[2]==='string'&&i[2].trim()) &&
  Array.isArray(r.steps) && r.steps.length && r.steps.every(s=>typeof s==='string'&&s.trim());
function validDay(s) {
  if(typeof s!=='string'||!/^\d{4}-\d\d-\d\d$/.test(s))return false;
  const time=Date.parse(s+'T00:00:00Z');
  return Number.isFinite(time)&&new Date(time).toISOString().slice(0,10)===s;
}
function normalize(raw={}) {
  const arr=k=>Array.isArray(raw?.[k])?raw[k]:[];
  const items=arr('items').filter(validRecipe);
  const ids=new Set([...recipes,...items].map(r=>r.id));
  const notes=Object.fromEntries(Object.entries(raw?.notes||{}).filter(([id,v])=>ids.has(id)&&typeof v==='string'));
  return {items,notes,favs:arr('favs').filter(id=>ids.has(id)),pantry:arr('pantry').filter(v=>typeof v==='string'),
    meals:arr('meals').filter(m=>m&&typeof m.title==='string'&&typeof m.recipe==='string'&&
      validDay(m.day)&&Number.isSafeInteger(m.cents)&&positive(m.cents)&&Number.isInteger(m.n)&&positive(m.n)),
    compare:positive(raw?.compare)?raw.compare:null};
}
if(typeof module!=='undefined'&&module.exports) {
  module.exports={recipes,quantity,summary,dayKey,matches,suggestions,normalize,cost,validRecipe};
  return;
}
const root=document.getElementById('cuisine'), nav=document.querySelector('[data-view="cuisine"]');
if(!root||!nav||typeof view!=='function'||(typeof marineTestMode70!=='undefined'&&marineTestMode70))return;
const $=selector=>root.querySelector(selector);
const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const toggle=(array,value)=>array.includes(value)?array.filter(x=>x!==value):[...array,value];
const titleCase=s=>s[0].toLocaleUpperCase('fr-FR')+s.slice(1);
const home=document.createElement('button');
home.id='cuisineHome';
home.type='button';
const anchor=document.getElementById('rqHomeWidget');
if(anchor)anchor.after(home);
let state=normalize(), storageError=false, unreadable=false;
try {state=normalize(JSON.parse(localStorage.getItem(KEY)||'{}'));}
catch {storageError=true;unreadable=true;}
const book=()=>[...recipes,...state.items];
const allIngredients=()=>[...new Set(book().flatMap(needed))].sort((a,b)=>a.localeCompare(b,'fr'));
let page='list', current=null, servings=1, filter='all', query='', returnY=0, recent=null;
function warn() {
  const warning=$('#ck-warning');
  if(warning)warning.hidden=!storageError;
}
function save() {
  if(!unreadable)try{localStorage.setItem(KEY,JSON.stringify(state));storageError=false;}catch{storageError=true;}
  warn();
}
function icon(name,size=20) {
  const paths={
    heart:'M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1A5.5 5.5 0 1 0 3.1 12.5L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z',
    clock:'M12 6v6l4 2 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
    home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3Z',
    plus:'M5 12h14M12 5v14',right:'M9 5l7 7-7 7',back:'M19 12H5m7-7-7 7 7 7',
    check:'M5 12l5 5L20 6',
  };
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}
function photo(r) {
  const i=recipes.indexOf(r);
  if(i<0)return '<span class="ck-photo ck-custom" aria-hidden="true">🍽️</span>';
  return '<span class="ck-photo" aria-hidden="true"><span style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span></span>';
}
function homeCard() {
  const n=state.meals.length;
  home.innerHTML=photo(recipes[0])+'<span><b>Cuisine.</b><small>'+book().length+' recettes · '+
    (n?n+' plat'+(n>1?'s préparés':' préparé'):'Que cuisiner ce soir ?')+'</small></span>'+icon('right');
}
function favButton(r) {
  return '<button class="ck-heart" data-fav="'+r.id+'" aria-label="Favori, '+esc(r.title)+'" aria-pressed="'+state.favs.includes(r.id)+'">'+icon('heart')+'</button>';
}
const meta=r=>'<span class="ck-meta">'+icon('clock',14)+r.minutes+' min <span>·</span> ≈ '+money(cost(r))+'</span>';
function card(r,first=false,match=null) {
  const text=match?(match.missing.length?'À prévoir · '+match.missing.map(esc).join(', '):'Tout est là'):'';
  return '<article class="ck-recipe'+(first?' ck-lead':'')+'">'+
    '<button data-open="'+r.id+'">'+photo(r)+'<span class="ck-caption">'+
    (first?'<small>À la une</small>':'')+'<b>'+esc(r.title)+'</b>'+meta(r)+
    (match?'<small class="ck-match" data-ready="'+!match.missing.length+'">'+text+'</small>':'')+
    '</span></button>'+favButton(r)+'</article>';
}
function setResults() {
  const rows=book().filter(r=>matches(r,query)&&(filter==='all'||filter==='favs'&&state.favs.includes(r.id)||
    filter==='fast'&&r.minutes<=15||filter==='cheap'&&cost(r)<=150));
  $('#ck-results').innerHTML=rows.length?rows.map((r,i)=>card(r,!i&&!query&&filter==='all')).join(''):
    '<div class="ck-empty">'+(filter==='favs'&&!state.favs.length?'Touche le cœur d’une recette pour la garder ici.':'Aucune recette pour cette recherche.')+
    '<button data-clear>Voir toutes les recettes</button></div>';
}
function catalogue() {
  return '<label class="ck-search">'+icon('search')+'<input type="search" aria-label="Rechercher une recette ou un ingrédient" placeholder="Recette ou ingrédient" value="'+esc(query)+'"></label>'+
    '<div class="ck-filters">'+[['all','Toutes'],['favs','Favoris'],['fast','≤ 15 min'],['cheap','≤ 1,50 €']].map(([key,label])=>
    '<button data-filter="'+key+'" aria-pressed="'+(filter===key)+'">'+label+'</button>').join('')+'</div>'+
    '<div id="ck-results" aria-live="polite"></div><p class="ck-muted">Prix indicatifs par portion. Photos d’illustration.</p>';
}
function fridge() {
  const matches=suggestions(book(),state.pantry);
  return '<div class="ck-line"><h3>Qu’est-ce qu’il te reste ?</h3><button data-reset '+(!state.pantry.length?'disabled':'')+'>Effacer</button></div>'+
    '<p class="ck-muted">Coche tes ingrédients. On suppose que tu as de l’eau, du sel et de l’huile d’olive.</p>'+
    '<div class="ck-chips">'+allIngredients().map(name=>'<button data-ingredient="'+esc(name)+'" aria-pressed="'+state.pantry.includes(name)+'">'+
    esc(name)+'</button>').join('')+'</div>'+
    (matches.length?'<h3>Avec ce que tu as</h3><div class="ck-suggestions">'+matches.map(m=>card(m.r,false,m)).join('')+'</div>':'');
}
function comparison(stats) {
  if(!stats.portions||!state.compare)return '';
  const saving=state.compare*stats.portions-stats.total;
  return (saving>=0?'Économie estimée de ':'Surcoût estimé de ')+money(Math.abs(saving))+' ce mois-ci.';
}
function tracking() {
  const stats=summary(state.meals);
  const goals=[['Apprenti cuisinier','plat préparé',stats.count,1],['Chef du dimanche','recettes différentes',stats.unique,5],
    ['Autonome','jours consécutifs',stats.best,7],['Chef confirmé','plats préparés',stats.count,30]];
  return '<div class="ck-panel"><h3>Mon budget du mois</h3><div class="ck-kpis"><div><b>'+money(stats.total)+'</b><small>Coût estimé</small></div><div><b>'+
    stats.portions+'</b><small>Portion'+(stats.portions===1?'':'s')+'</small></div><div><b>'+(stats.portions?money(Math.round(stats.total/stats.portions)):'—')+'</b><small>Par portion</small></div></div>'+
    '<label class="ck-line">Prix habituel d’un repas acheté (€)<input id="ck-compare" type="text" inputmode="decimal" maxlength="6" placeholder="Facultatif" value="'+
    (state.compare?String(state.compare/100).replace('.',','):'')+'"></label><p class="ck-info" id="ck-saving">'+comparison(stats)+'</p></div>'+
    '<h3>Mes trophées</h3>'+goals.map(([title,label,value,goal])=>'<div class="ck-goal" data-done="'+(value>=goal)+'"><span>'+
      (value>=goal?icon('check'):'☆')+'</span><div><b>'+title+'</b><small>'+goal+' '+label+'</small></div><b>'+Math.min(value,goal)+' / '+goal+'</b></div>').join('')+
    '<h3>Mes préparations</h3>'+(stats.count?[...state.meals].reverse().map((m,i)=>{
      const date=new Date(m.day+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'});
      return '<div class="ck-log"><div><b>'+esc(m.title)+'</b><small>'+date+' · '+m.n+' pers. · ≈ '+money(m.cents)+'</small></div>'+
        '<button data-remove="'+(stats.count-i-1)+'" aria-label="Retirer '+esc(m.title)+' du suivi">Retirer</button></div>';
    }).join(''):'<p class="ck-muted">Ouvre une recette et touche « J’ai cuisiné ce plat » pour démarrer ton suivi.</p>');
}


function portionLabel() {
  $('#ck-count').textContent=servings+' pers.';
  $('#ck-cost').textContent='≈ '+money(cost(current,servings))+' au total';
  $('#ck-minus').disabled=servings===1;
  $('#ck-plus').disabled=servings===8;
  root.querySelectorAll('[data-qty]').forEach((el,i)=>{
    const row=current.ingredients[i];
    el.textContent=quantity(row,servings);
    const plural=!row[1]&&row[0]*servings>=2&&/^(courgette|œuf|oignon|citron|concombre|tomate|banane|carotte)$/.test(row[2]);
    el.previousElementSibling.textContent=titleCase(row[2])+(plural?'s':'');
  });
}
function mealButton() {
  $('#ck-meal').innerHTML=recent?'<div class="ck-line"><b>✓ Ajouté au suivi · '+recent.n+' pers.</b><button data-undo>Annuler</button></div><button data-page="stats">Voir mon suivi</button>':
    '<button class="ck-main" data-cook>'+icon('check')+' J’ai cuisiné ce plat</button>';
}
function detail(r) {
  return '<div class="ck-line"><button data-back>'+icon('back',17)+' '+(page==='pantry'?'Mon frigo':'Recettes')+'</button>'+
    (state.items.includes(r)?'<button data-edit>Modifier</button>':'')+'</div>'+
    '<article class="ck-detail"><div class="ck-hero">'+photo(r)+favButton(r)+'</div><h2>'+esc(r.title)+'</h2>'+meta(r)+
    '<div class="ck-panel"><div class="ck-line"><h3>Ingrédients</h3><div class="ck-counter"><button id="ck-minus" aria-label="Retirer une portion">−</button>'+
    '<output aria-live="polite" id="ck-count"></output><button aria-label="Ajouter une portion" id="ck-plus">+</button></div></div>'+
    r.ingredients.map(()=>'<label class="ck-item"><input type="checkbox"><span></span><b data-qty></b></label>').join('')+
    '<p class="ck-info" id="ck-cost"></p></div><h3>Préparation</h3><div class="ck-steps">'+
    r.steps.map((s,i)=>'<label class="ck-step"><input type="checkbox" aria-label="Étape '+(i+1)+' terminée"><b aria-hidden="true">'+(i+1)+'</b><span>'+esc(s)+'</span></label>').join('')+
    '</div>'+(r.tip?'<p class="ck-tip">'+esc(r.tip)+'</p>':'')+
    '<label class="ck-field">Mes notes<textarea maxlength="1800" id="ck-note" placeholder="Pour la prochaine fois…">'+esc(state.notes[r.id]||'')+'</textarea></label>'+
    '<div id="ck-meal" aria-live="polite"></div><button class="ck-wide" data-back>Retour '+(page==='pantry'?'au frigo':'aux recettes')+'</button></article>';
}
function ingredientRow([amount='',unit='',name='']=[]) {
  return '<div class="ck-row"><input required inputmode="decimal" aria-label="Quantité" placeholder="50" value="'+String(amount).replace('.',',')+'" maxlength="6">'+
    '<input aria-label="Unité" placeholder="g" value="'+esc(unit)+'" maxlength="18">'+
    '<input required aria-label="Ingrédient" placeholder="Riz" value="'+esc(name)+'" maxlength="52" list="ck-names">'+
    '<button type="button" aria-label="Retirer cet ingrédient" data-drop>×</button></div>';
}
function editor(r) {
  return '<div class="ck-line"><h2>'+(r?'Modifier la recette':'Nouvelle recette')+'</h2><button data-cancel>Annuler</button></div>'+
    '<form id="ck-form"><label class="ck-field">Nom du plat<input name="title" required maxlength="80" placeholder="Ma recette" value="'+esc(r?.title||'')+'"></label>'+
    '<div class="ck-pair"><label class="ck-field">Durée (min)<input required type="number" min="1" max="1440" inputmode="numeric" name="minutes" value="'+(r?.minutes||'')+'"></label>'+
    '<label class="ck-field">Coût par part (€)<input required inputmode="decimal" maxlength="6" name="price" placeholder="1,50" value="'+(r?String(r.price).replace('.',','):'')+'"></label></div>'+
    '<h3>Ingrédients pour une personne</h3><p class="ck-muted">Quantité, unité facultative et ingrédient.</p><datalist id="ck-names">'+
    allIngredients().map(name=>'<option value="'+esc(name)+'"></option>').join('')+'</datalist>'+
    '<div id="ck-rows">'+(r?r.ingredients.map(ingredientRow).join(''):ingredientRow())+'</div>'+
    '<button type="button" data-more>+ Ajouter un ingrédient</button>'+
    '<label class="ck-field">Préparation<textarea name="steps" required maxlength="4000" placeholder="Une étape par ligne">'+esc(r?.steps.join('\n')||'')+'</textarea></label>'+
    '<p role="alert" id="ck-error"></p><button class="ck-main" type="submit">Enregistrer la recette</button>'+
    (r?'<button type="button" data-delete>Supprimer cette recette</button>':'')+'</form>';
}
function decimal(s) {
  const clean=s.trim().replace(',','.');
  return /^\d{1,5}(\.\d{1,2})?$/.test(clean)?Number(clean):NaN;
}
function saveRecipe(form) {
  const data=new FormData(form);
  const ingredients=Array.from(form.querySelectorAll('.ck-row'),row=>{
    const [qty,unit,name]=row.querySelectorAll('input');
    return [decimal(qty.value),unit.value.trim(),name.value.trim().toLocaleLowerCase('fr-FR')];
  });
  const r={id:current?.id||'local-'+Date.now(),title:data.get('title').trim(),ingredients,
    price:decimal(data.get('price')),minutes:Number(data.get('minutes')),
    steps:data.get('steps').split('\n').map(s=>s.trim()).filter(Boolean)};
  if(!validRecipe(r)) {
    $('#ck-error').textContent='Vérifie le nom, les étapes et les quantités. Utilise des nombres positifs avec deux décimales au maximum.';
    return;
  }
  state.items=[r,...state.items.filter(x=>x.id!==r.id)];
  save();
  homeCard();
  page='list'; filter='all'; query='';
  open(r);
}
let editing=false;
function render() {
  const content=editing?editor(current):current?detail(current):
    '<div class="ck-line ck-title"><h2>Cuisine<span>.</span></h2><div class="ck-actions">'+
    '<button data-new>'+icon('plus',16)+' Recette</button><button data-home aria-label="Retour à l’accueil">'+icon('home',18)+'</button></div></div>'+
    '<div class="ck-pages">'+[['list','Recettes'],['pantry','Mon frigo'],['stats','Suivi']].map(([key,title])=>
    '<button data-page="'+key+'" aria-pressed="'+(page===key)+'">'+title+'</button>').join('')+'</div>'+
    (page==='list'?catalogue():page==='pantry'?fridge():tracking());
  root.innerHTML='<div id="ck-warning" role="alert" hidden>Stockage indisponible. Les modifications risquent d’être perdues à la fermeture.</div>'+
    content+'<p class="ck-local">Tes données de cuisine restent sur cet appareil.</p>';
  warn();
  if(!editing) {
    if(current){portionLabel();mealButton();}
    else if(page==='list')setResults();
  }
}
function top() {
  root.setAttribute('tabindex','-1');
  root.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function open(r) {
  if(!r)return;
  returnY=editing?0:window.scrollY;
  current=r; servings=1; recent=null; editing=false;
  render();top();
}
function go(pageId) {
  current=recent=null; editing=false; page=pageId;
  render();top();
}
function back() {
  current=recent=null;editing=false;render();
  window.scrollTo(0,returnY);
}
root.addEventListener('submit',e=>{
  if(e.target.id!=='ck-form')return;
  e.preventDefault();saveRecipe(e.target);
});
root.addEventListener('input',e=>{
  const input=e.target;
  if(input.id==='ck-note'){state.notes[current.id]=input.value;save();}
  if(input.id==='ck-compare'){
    const value=decimal(input.value);
    if(input.value.trim()&&!positive(value)){
      $('#ck-saving').textContent='Indique un prix positif, par exemple 8,50 €.';
      return;
    }
    state.compare=value?Math.round(value*100):null;
    save();$('#ck-saving').textContent=comparison(summary(state.meals));
  }
  if(input.type==='search'){query=input.value;setResults();}
});
root.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  const d=b.dataset;
  if('home' in d){
    view('home');
    const start=document.querySelector('[data-view="home"]');
    start?.scrollIntoView({block:'nearest',inline:'start'});
    window.scrollTo(0,0);return;
  }
  if(d.page)return go(d.page);
  if('back' in d)return back();
  if('new' in d||'edit' in d) {
    editing=true;render();top();return;
  }
  if('cancel' in d){editing=false;current=book().find(r=>r.id===current?.id)||null;recent=null;render();top();return;}
  if('delete' in d){
    if(!current||!state.items.some(r=>r.id===current.id)||!confirm('Supprimer cette recette et ses notes ? Les préparations passées resteront dans ton suivi.'))return;
    state.items=state.items.filter(r=>r.id!==current.id);
    state.favs=state.favs.filter(id=>id!==current.id);
    delete state.notes[current.id];
    state.pantry=state.pantry.filter(v=>allIngredients().includes(v));
    save();homeCard();go('list');return;
  }
  if('more' in d){
    $('#ck-rows').insertAdjacentHTML('beforeend',ingredientRow());
    $('#ck-rows').lastElementChild.querySelector('input').focus();return;
  }
  if('drop' in d){
    const row=b.closest('.ck-row');
    if($('#ck-rows').children.length===1)row.querySelectorAll('input').forEach(x=>x.value='');
    else row.remove();
    return;
  }
  if(d.open)return open(book().find(r=>r.id===d.open));
  if(d.filter||'clear' in d){
    if(!d.filter)query='';
    filter=d.filter||'all';render();return;
  }
  if(d.fav){
    state.favs=toggle(state.favs,d.fav);
    save();b.setAttribute('aria-pressed',String(state.favs.includes(d.fav)));
    if(!current&&page==='list'&&filter==='favs')setResults();
    return;
  }
  if(b.id==='ck-plus'||b.id==='ck-minus') {
    servings=Math.max(1,Math.min(8,servings+(b.id==='ck-plus'?1:-1)));
    portionLabel();return;
  }
  if('ingredient' in d||'reset' in d){
    state.pantry=d.ingredient?toggle(state.pantry,d.ingredient):[];
    save();render();return;
  }
  if('cook' in d&&current&&!recent){
    recent={recipe:current.id,title:current.title,day:dayKey(),n:servings,cents:cost(current,servings)};
    state.meals.push(recent);save();homeCard();mealButton();return;
  }
  if('undo' in d){
    state.meals=state.meals.filter(m=>m!==recent);
    recent=null;save();homeCard();mealButton();return;
  }
  if('remove' in d&&confirm('Retirer cette préparation du suivi et du budget ?')){
    state.meals.splice(Number(d.remove),1);save();homeCard();render();
  }
});
// The main router also handles agenda links. Only clear our own fragment.
new MutationObserver(()=>{
  if(root.hidden && location.hash==='#cuisine') {
    history.replaceState(history.state,'',location.pathname+location.search);
  }
  if(!root.hidden&&!current&&!editing&&page==='stats')render();
}).observe(root,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('storage',e=>{
  if(e.key!==KEY||storageError)return;
  let next;
  try { next=normalize(JSON.parse(e.newValue||'{}')); } catch {return;}
  const index=recent?state.meals.indexOf(recent):-1;
  const old=current;
  state=next;
  homeCard();
  if(editing)return; // Keep unsaved form fields while merging other changes.
  if(current) {
    current=book().find(r=>r.id===current.id);
    if(!current)return back();
    if(JSON.stringify(old)!==JSON.stringify(current)){recent=null;render();return;}
    if(recent) {
      recent=JSON.stringify(next.meals[index])===JSON.stringify(recent)?next.meals[index]:null;
      mealButton();
    }
    $('.ck-heart').setAttribute('aria-pressed',String(state.favs.includes(current.id)));
    if(document.activeElement!==$('#ck-note'))$('#ck-note').value=state.notes[current.id]||'';
    return;
  }
  if(page==='list'){setResults();return;}
  if(document.activeElement!==$('#ck-compare'))render();
});
function enter() {
  view('cuisine');
  nav.scrollIntoView({block:'nearest',inline:'center'});
  window.scrollTo(0,0);
}
homeCard();
render();
nav.hidden=false;
home.addEventListener('click',enter);
function route() {
  if(location.hash==='#cuisine')enter();
}
window.addEventListener('hashchange',route);
route();
})();

