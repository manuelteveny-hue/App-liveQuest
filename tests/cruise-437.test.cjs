/* Run with node --test tests/cruise-437.test.cjs */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const world=require('../fishing-world.js');
require('../fishing-cruise-437.js');
test('canonical world distinguishes home island, treasure adventure and cruise',()=>{
 assert.equal(world.homeIsland.name,'Saint-Célestin');
 assert.equal(world.homeIsland.portName,'Port de Saint-Célestin');
 assert.equal(world.homeIsland.radioName,'Radio Saint-Célestin FM');
 assert.equal(world.firstAdventure.place,'Anse Blanche');
 assert.equal(world.cruise.destination,'Santa Azul');
 assert.equal(world.boat.name,'Luigi');
});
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
 const gradient={addColorStop(){}};const fakeCtx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(t,k)=>t[k]||(()=>{}),set:()=>true});
 class Element{
   constructor(tag){this.tagName=tag;this.children=[];this.style={setProperty(){},removeProperty(){}};this.dataset={};this.hidden=false;this.textContent='';this.className='';this.parent=null;}
   append(...nodes){for(const node of nodes)node.parent=this;this.children.push(...nodes)}
   replaceChildren(...nodes){this.children=[];this.append(...nodes)}
   get lastChild(){return this.children.at(-1)}
   setAttribute(){}
   removeAttribute(){}
   addEventListener(){}
   remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this)}
   scrollIntoView(){}
   focus(){}
   getContext(){return fakeCtx}
   toDataURL(){return 'data:image/png;base64,test'}
   querySelector(sel){return sel==='h2'?find(this,e=>e.tagName==='h2'):null}
 }
 function find(e,fn){if(fn(e))return e;for(const child of e.children){const found=find(child,fn);if(found)return found}return null}
 const root=new Element('main'),frame=new Element('div'),panel=new Element('section');root.append(frame,panel);
 const click=(label)=>{const b=find(root,e=>e.tagName==='button'&&e.textContent===label);assert.ok(b,label);b.onclick()};
 global.document={body:new Element('body'),documentElement:new Element('html'),hidden:false,createElement:tag=>new Element(tag),createElementNS:(_,tag)=>new Element(tag),addEventListener(){},removeEventListener(){}};
 const realPerformance=global.performance;let clock=100,scheduled;global.performance={now:()=>clock};
 global.requestAnimationFrame=callback=>{scheduled=callback;return 1};global.cancelAnimationFrame=()=>{scheduled=null};global.matchMedia=()=>({matches:true});
 const state=api.newState();const snapshot=JSON.stringify(state);let saves=0,ends=0,tests=0;
 const ui=api.createUI({root,frame,panel,getState:()=>state,onChange:()=>saves++,onReturn:test=>{assert.equal(test,true);tests++},onTestExit:()=>ends++});
 ui.open({test:true});assert.equal(ui.isOpen(),false);
 const testState=api.testOffer();assert.equal(api.purchaseTest(testState),true);api.advance(testState);ui.open({test:true,state:testState});assert.equal(ui.isOpen(),false);api.advance(testState);
 ui.open({test:true,state:testState});assert.equal(ui.isOpen(),true);
 assert.equal(root.dataset.cruise442,'true');assert.equal(root.dataset.cruiseCut442,'true');
 assert.ok(find(frame,e=>e.tagName==='canvas'));assert.ok(find(frame,e=>e.tagName==='button'&&e.textContent==='Monter à bord'));
 assert.equal(find(root,e=>e.tagName==='dialog'),null);
 click('Monter à bord');for(let i=0;i<13;i++){const fn=scheduled;clock+=150;fn?.()}
 assert.equal(root.dataset.cruiseCut442,'false');assert.ok(find(root,e=>e.tagName==='button'&&e.textContent==='La cabine'));
 // The new upper scene and lower interactive ship map must remain in their host frames.
 const mapCard=find(root,e=>e.className.includes('cruiseMapCard445'));assert.ok(mapCard);
 const map=find(mapCard,e=>e.className.includes('cruiseMap444'));
 assert.ok(map);assert.equal(map.children.filter(e=>e.tagName==='button').length,6);
 assert.ok(find(frame,e=>e.className==='cruiseArt437'||e.className?.includes('cruiseArt437')));
 // The latest story progression unlocks the bridge through the restaurant.
 click(api.shipMap444.restaurant.label);assert.equal(testState.bridgeInvited,true);
 for(const [id,p] of Object.entries(api.shipMap444)){
   click(p.label);assert.equal(testState.location,id);
   const selected=find(root,e=>e.tagName==='button'&&e.className?.includes('cruiseSpot446')&&e.className.includes('selected'));
   assert.equal(selected.textContent,p.label);
 }
 click('Piscine');click('Toboggan');assert.ok(find(panel,e=>e.className==='cruiseGame437'));
 click('Quitter l’activité');click('La cabine');

 for(const label of ['Garder un souvenir · Photo de la cabine','Jour 2 · Cap sur Santa Azul','Débarquer sur l’île','Centrale de déchets'])click(label);
 for(const waste of ['Bouteille en plastique','Canette','Filet abandonné','Sac plastique','Morceau de polystyrène'])click('Ramasser · '+waste);
 click('Métal');
 for(const label of ['Jour 3 · Remonter à bord','Retour à '+world.homeIsland.name,'Rentrer à la maison'])click(label);
 assert.equal(ui.isOpen(),false);assert.equal(root.dataset.cruise442,undefined);assert.equal(frame.children.length,0);assert.equal(panel.children.length,0);assert.equal(testState.stage,'home');api.advance(testState);assert.equal(testState.stage,'done');assert.equal(saves,0);assert.equal(ends,0);assert.equal(tests,1);assert.equal(JSON.stringify(state),snapshot);
 global.performance=realPerformance;delete global.document;delete global.requestAnimationFrame;delete global.cancelAnimationFrame;delete global.matchMedia;
});

test('all non-pool cruise scenes retain the unchanged original house sprites',()=>{
 const fs=require('node:fs'),source=fs.readFileSync(require.resolve('../fishing-house-wife-353.js'),'utf8');
 // The shared export uses the actual art object consumed by the house actors.
 const original=JSON.parse(source.match(/const art=(\{.*?\});/)[1]);
 const match=source.match(/window.houseTravelSprites442=Object.freeze\(\{theoWalk:art.theoWalk,wifeIdle:art.wifeIdle,wifeWalk:art.wifeWalk\}\)/);assert.ok(match);
 global.houseTravelSprites442=original;
 global.Image=class {set src(value){this.value=value;this.onload()}};
 const expectedTheo='data:image/webp;base64,'+original.theoWalk[2];
 const validWife=new Set(['data:image/webp;base64,'+original.wifeIdle[2],'data:image/webp;base64,'+original.wifeWalk[2]]);
 const s=api.newState();
 for(const scene of ['port','boarding','returnPort',...Object.keys(api.ship).filter(x=>x!=='pool'),...Object.keys(api.island)]){
   const drawn=[];const gradient={addColorStop(){}};const ctx=new Proxy({drawImage:(img,...args)=>drawn.push({src:img.value,args}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(target,key)=>target[key]||(()=>{}),set:()=>true});
   api.draw({getContext:()=>ctx},scene,1000,s);
   assert.equal(drawn.length,scene==='casino'?1:2,scene);assert.ok(drawn.some(x=>x.src===expectedTheo),scene+' Théo');if(scene!=='casino')assert.ok(drawn.some(x=>validWife.has(x.src)),scene+' épouse');
   assert.ok(drawn.every(x=>x.args[2]>0&&x.args[3]>0),scene+' proportions');
 }
 delete global.Image;delete global.houseTravelSprites442;
});
