'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {recipes,quantity,summary,dayKey,matches,suggestions,normalize,cost,validRecipe} = require('../cuisine.js');

const dahl = recipes.find(r=>r.id==='dahl-courgette');
const local = {id:'local-42',title:'Riz au citron',minutes:15,price:1.15,
  ingredients:[[70,'g','riz basmati'],[0.5,'','citron']],steps:['Cuire le riz.','Presser le citron.']};
const meal = (day,r=dahl,n=1)=>({day,recipe:r.id,title:r.title,n,cents:cost(r,n)});

test('nine complete recipes in photo sheet order, including the rice and lentil dahl',()=>{
  assert.deepEqual(recipes.map(r=>r.id),[
    'dahl-courgette','pates-thon-citron','chakchouka-pois-chiches','croque-moutarde','semoule-pois-chiches',
    'galettes-courgette','riz-tomate-oeuf','pancakes-banane','veloute-carottes'
  ]);
  for(const r of recipes) {
    assert.ok(validRecipe({...r,id:'local-'+r.id}),r.id);
    assert.ok(r.steps.length>=3 && r.tip.trim(),r.id);
  }
  assert.deepEqual(dahl.ingredients.slice(0,2),[[55,'g','lentilles corail'],[50,'g','riz basmati']]);
});

test('search combines title and ingredients regardless of accents, ligatures or case',()=>{
  const results = query=>recipes.filter(r=>matches(r,query)).map(r=>r.id);
  assert.deepEqual(results('  '),recipes.map(r=>r.id));
  assert.deepEqual(results('PATES, thon'),['pates-thon-citron']);
  assert.deepEqual(results('pâtes CITRON'),results('pates citron'));
  assert.deepEqual(results('oeufs, courgettes'),['galettes-courgette']);
  assert.deepEqual(results('ŒUF doré'),['riz-tomate-oeuf']);
  assert.deepEqual(results('curry riz lentilles'),[dahl.id]);
  assert.deepEqual(results('riz chocolat'),[]);
});

test('pantry ignores staples, lists missing ingredients and ranks ready dishes first',()=>{
  assert.deepEqual(suggestions(recipes,[]),[]);
  assert.deepEqual(suggestions(recipes,['sel','eau','huile d’olive']),[]);
  const pantry=['lentilles corail','riz basmati','courgette','oignon','ail','curry'];
  assert.equal(suggestions(recipes,pantry.slice(0,3))[0].r.id,dahl.id);
  const top=suggestions(recipes,pantry)[0];
  assert.equal(top.r.id,dahl.id);
  assert.deepEqual(top.missing,['citron']);
  assert.equal(top.count,6);
  const ready=suggestions([...recipes,local],[...pantry,'citron','citron']);
  assert.deepEqual(ready.slice(0,2).map(x=>[x.r.id,x.missing]),[[dahl.id,[]],[local.id,[]]]);
  assert.ok(!ready.some(x=>x.r.id==='pancakes-banane'));
});

test('servings scale French fractions, plural units and prices in integer cents',()=>{
  assert.equal(cost(dahl),150);
  assert.equal(cost(local,3),345);
  assert.equal(cost(recipes.find(r=>r.id==='pancakes-banane'),8),760);
  assert.equal(quantity([55,'g','lentilles corail'],2),'110 g');
  assert.equal(quantity([1,'gousse','ail'],2),'2 gousses');
  assert.equal(quantity([1,'pincée','sel'],1),'1 pincée');
  const lemon=[0.25,'','citron'];
  assert.deepEqual([1,2,3,5,8].map(n=>quantity(lemon,n)),['¼','½','¾','1 ¼','2']);
  assert.equal(quantity([0.3,'kg','riz'],3),'0,9 kg');
});

test('history counts separate meals on the same day once for streaks, with monthly spending per portion',()=>{
  const meals=[
    meal('2027-01-02'),meal('2026-12-31',local,2),meal('2027-01-01',dahl,2),
    meal('2027-01-01',local),meal('2026-12-30'),meal('2027-01-05')
  ];
  const overall={count:6,unique:2,best:4};
  assert.deepEqual(summary(meals,'2026-12'),{...overall,portions:3,total:380});
  assert.deepEqual(summary(meals,'2027-01'),{...overall,portions:5,total:715});
  assert.deepEqual(summary(meals,'2027-02'),{...overall,portions:0,total:0});
  assert.deepEqual(summary([]),{count:0,unique:0,best:0,portions:0,total:0});
});

test('day keys use local dates and the seven-day streak spans a daylight saving transition',()=>{
  const meals=Array.from({length:7},(_,i)=>meal(dayKey(new Date(2026,2,27+i,0,15))));
  assert.equal(meals[0].day,'2026-03-27');
  assert.equal(meals[6].day,'2026-04-02');
  assert.equal(summary(meals,'2026-04').best,7);
  assert.equal(summary(meals.filter((_,i)=>i!==3)).best,3);
});

test('persistence round trip retains notes, favorites, pantry, comparator and historical costs after deletion',()=>{
  const state={items:[local],notes:{[local.id]:'Un peu moins de citron', [dahl.id]:'Cuisson douce'},
    favs:[local.id,dahl.id],pantry:['riz basmati','citron'],meals:[meal('2026-12-27',local,3)],compare:850};
  const copy=normalize(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(copy,state);
  const deleted=normalize({...copy,items:[]});
  assert.deepEqual(deleted.favs,[dahl.id]);
  assert.deepEqual(deleted.notes,{[dahl.id]:'Cuisson douce'});
  assert.deepEqual(deleted.meals,state.meals);
  assert.equal(summary(deleted.meals,'2026-12').total,345);
});

test('validation rejects incomplete recipes, invalid quantities and malformed saved records',()=>{
  assert.ok(validRecipe(local));
  for(const change of [{id:dahl.id},{id:['local-1']},{title:' '},{price:NaN},{minutes:0},{steps:[]},{steps:[' ']},
    {ingredients:[]},{ingredients:[[0,'g','riz']]},{ingredients:[[-2,'g','riz']]},{ingredients:[[3,'',' ']]}])
    assert.ok(!validRecipe({...local,...change}),JSON.stringify(change));
  const ok=meal('2026-12-27');
  const copy=normalize({items:[null,local,{}],pantry:[false,'ail'],notes:{[local.id]:42},compare:-5,
    meals:[ok,null,...[{day:'27/12/2026'},{day:'2026-02-31'},{day:['2026-12-27']},{n:0},{n:0.5},{cents:-1},{cents:2.5}].map(changes=>({...ok,...changes}))]});
  assert.deepEqual(copy,{items:[local],pantry:['ail'],notes:{},favs:[],compare:null,meals:[ok]});
  assert.deepEqual(normalize(null),normalize());
});

test('mobile navigation, portions, meal undo, notes and favorites stay in the cuisine store',()=>{
  const fs=require('node:fs'),vm=require('node:vm');
  const read=path=>fs.readFileSync(require.resolve('../'+path),'utf8');
  const html=read('index.html'),sw=read('sw.js');
  assert.match(html,/data-view="cuisine"/);
  assert.match(html,/function view\(v\).+'renouveau','cuisine'/);
  for(const file of ['cuisine.js','cuisine.css']){
    const version=html.match(new RegExp(file.replace('.','\\.')+'\\?v=\\d+'))[0];
    assert.ok(sw.includes(version));
  }
  assert.ok(sw.includes(read('cuisine.css').match(/cuisine\.webp\?v=\d+/)[0]));
  const store=new Map([['livequest-v1','existing state']]);
  const listeners={},nodes={},nav={hidden:true,scrollIntoView(){}},qty=dahl.ingredients.map(()=>({previousElementSibling:{}}));
  const root={hidden:true,querySelector:k=>nodes[k]??={},querySelectorAll:()=>qty,
    focus(){},setAttribute(){},addEventListener:(k,fn)=>listeners[k]=fn};
  let home;
  const context={
    document:{getElementById:id=>id==='cuisine'?root:{after:el=>home=el},querySelector:()=>nav,
      createElement:()=>({addEventListener(k,fn){this[k]=fn;}})},
    localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
    window:{scrollY:0,scrollTo(){},addEventListener(){}},location:{hash:'#cuisine'},
    view:k=>{root.hidden=k!=='cuisine';},MutationObserver:class{observe(){}}
  };
  vm.runInNewContext(read('cuisine.js'),context);
  const state=()=>JSON.parse(store.get('livequest-cuisine-v1'));
  const click=(dataset,id)=>listeners.click({target:{closest:()=>({dataset,id,setAttribute(){}})}});
  assert.equal(root.hidden,false);assert.equal(nav.hidden,false);
  assert.equal(nodes['#ck-results'].innerHTML.match(/data-open=/g).length,9);
  click({open:dahl.id});click({},'ck-plus');
  assert.equal(qty[0].textContent,'110 g');
  assert.equal(qty[1].textContent,'100 g');
  click({fav:dahl.id});listeners.input({target:{id:'ck-note',value:'Cuisson douce'}});
  click({cook:''});click({cook:''});
  assert.equal(state().meals.length,1);assert.equal(state().meals[0].cents,300);
  click({undo:''});assert.deepEqual(state().meals,[]);
  click({back:''});click({filter:'favs'});
  assert.equal(nodes['#ck-results'].innerHTML.match(/data-open=/g).length,1);
  click({page:'pantry'});click({ingredient:'courgette'});
  assert.match(root.innerHTML,/À prévoir/);assert.deepEqual(state().pantry,['courgette']);
  click({page:'stats'});assert.match(root.innerHTML,/Mon budget du mois/);
  click({new:''});assert.match(root.innerHTML,/Ingrédients pour une personne/);
  click({cancel:''});click({home:''});assert.equal(root.hidden,true);
  home.click();assert.equal(root.hidden,false);
  assert.equal(state().notes[dahl.id],'Cuisson douce');
  assert.deepEqual([...store.keys()],['livequest-v1','livequest-cuisine-v1']);
  assert.equal(store.get('livequest-v1'),'existing state');
});

