/* Run with node --test tests/cruise-437.test.cjs */
const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../fishing-cruise-437.js');
const api=global.LiveQuestCruise437;
test('offer only after the treasure and five to ten active fishing minutes',()=>{
 const s=api.newState();assert.ok(s.delay>=300&&s.delay<=600);s.delay=300;
 for(let i=0;i<600;i++)api.tick(s,1,false);
 assert.equal(s.seaSeconds,0);assert.equal(api.offer(s,false),false);
 for(let i=0;i<299;i++)api.tick(s,1,true);
 assert.equal(api.offer(s,true),false);assert.equal(api.tick(s,1,true),true);
 assert.equal(api.offer(s,true),true);assert.equal(api.offer(s,true),false);
});
test('ticket purchase only once and never overdraws balance',()=>{
 const s=api.newState();s.stage='offer';
 assert.equal(api.purchase(s,4799,true),null);assert.equal(api.purchase(s,6000,false),null);
 assert.equal(api.purchase(s,6000,true),1200);assert.equal(s.stage,'tickets');
 assert.equal(api.purchase(s,6000,true),null);assert.equal(api.active(s),false);
});
test('test tickets are available immediately, purchased once and isolated from real state',()=>{
 const real=api.newState(),sample=api.testOffer(),snapshot=JSON.stringify(real);
 assert.equal(sample.stage,'offer');assert.equal(api.purchaseTest(sample),true);assert.equal(sample.stage,'tickets');assert.equal(api.purchaseTest(sample),false);assert.equal(JSON.stringify(real),snapshot);
});
test('complete three-day route; persistence preserves activities and memories',()=>{
 const s=api.newState();s.stage='tickets';
 for(const stage of ['packing','port','boarding','ship','approach','island','returnShip','returnPort','home','done']){
   assert.equal(api.advance(s),true);assert.equal(s.stage,stage);
   assert.equal(api.active(s),stage!=='done');
   if(stage==='island'){s.memories.push('Coquillage');s.wins.push('snorkel');s.eco=true;}
   const copy=api.normalize(JSON.parse(JSON.stringify(s)));
   assert.deepEqual(copy,s);
 }
 assert.equal(api.advance(s),false);assert.equal(s.day,3);assert.deepEqual(s.memories,['Coquillage']);assert.equal(s.eco,true);
});
test('all eleven locations and nine mini-games are valid and reachable',()=>{
 assert.equal(Object.keys(api.ship).length,6);assert.equal(Object.keys(api.island).length,5);
 const ids=new Set(Object.values({...api.ship,...api.island}).flatMap(p=>p.games||[]));assert.equal(ids.size,9);
 assert.deepEqual([...ids].sort(),Object.keys(api.games).sort());
});
test('test mode uses a detached state and never invokes save/finish hooks',()=>{
 let activeDialog=null;const fakeCtx=new Proxy({},{get:()=>()=>{},set:()=>true});
 class Element{
   constructor(tag){this.tagName=tag;this.children=[];this.style={};this.dataset={};this.open=false;this.textContent='';}
   append(...nodes){this.children.push(...nodes)}
   replaceChildren(...nodes){this.children=nodes}
   get lastChild(){return this.children.at(-1)}
   setAttribute(){}
   removeAttribute(){}
   addEventListener(){}
   showModal(){this.open=true;activeDialog=this}
   close(){this.open=false}
   remove(){}
   focus(){}
   getContext(){return fakeCtx}
   querySelector(sel){return sel==='h2'?find(this,e=>e.tagName==='h2'):null}
 }
 function find(e,fn){if(fn(e))return e;for(const child of e.children){const found=find(child,fn);if(found)return found}return null}
 const click=(label)=>{const b=find(activeDialog,e=>e.tagName==='button'&&e.textContent===label);assert.ok(b,label);b.onclick()};
 global.document={body:new Element('body'),createElement:tag=>new Element(tag)};
 global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};global.matchMedia=()=>({matches:false});
 const state=api.newState();const snapshot=JSON.stringify(state);let saves=0,ends=0,tests=0;
 const ui=api.createUI({getState:()=>state,onChange:()=>saves++,onReturn:test=>{assert.equal(test,true);tests++},onTestExit:()=>ends++});
 ui.open({test:true});assert.equal(ui.isOpen(),false);
 const testState=api.testOffer();assert.equal(api.purchaseTest(testState),true);api.advance(testState);ui.open({test:true,state:testState});assert.equal(ui.isOpen(),false);api.advance(testState);
 ui.open({test:true,state:testState});assert.equal(ui.isOpen(),true);
 for(const label of ['Monter à bord','Découvrir le paquebot','Garder un souvenir · Photo de la cabine','Jour 2 · Cap sur Santa Azul','Débarquer sur l’île','Centrale de déchets'])click(label);
 for(const waste of ['Bouteille en plastique','Canette','Filet abandonné','Sac plastique','Morceau de polystyrène'])click('Ramasser · '+waste);
 click('Métal');
 for(const label of ['Jour 3 · Remonter à bord','Retour à Anse Blanche','Rentrer à la maison'])click(label);
 assert.equal(ui.isOpen(),false);assert.equal(testState.stage,'home');api.advance(testState);assert.equal(testState.stage,'done');assert.equal(saves,0);assert.equal(ends,0);assert.equal(tests,1);assert.equal(JSON.stringify(state),snapshot);
});
