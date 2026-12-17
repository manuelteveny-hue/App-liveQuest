const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../fishing-world.js');require('../fishing-cruise-437.js');
const api=global.LiveQuestCruise437;
test('the bridge opens only after meeting the commander at the restaurant; save and return preserve access',()=>{
 const s=api.newState();s.stage='boarding';api.advance(s);
 assert.equal(s.location,'cabin');
 for(const id of ['pool','casino','stars','restaurant'])assert.equal(api.canVisit(s,id),true);
 assert.equal(api.canVisit(s,'bridge'),false);
 assert.equal(api.visitLocation(s,'bridge'),false);assert.equal(s.location,'cabin');
 for(const id of ['pool','stars','casino'])assert.equal(api.visitLocation(s,id),true);
 assert.equal(api.canVisit(s,'bridge'),false);
 assert.equal(api.visitLocation(s,'restaurant'),true);assert.equal(s.bridgeInvited,true);
 const restored=api.normalize(JSON.parse(JSON.stringify(s)));
 assert.equal(api.visitLocation(restored,'bridge'),true);
 assert.equal(api.shipMap444.bridge.label,'Passerelle');
 assert.equal(api.ship.bridge.name,'Passerelle');
 const old=api.normalize({stage:'ship',location:'cabin',visits:['bridge']});assert.equal(api.canVisit(old,'bridge'),true);
 api.advance(restored);api.advance(restored);api.advance(restored);
 assert.equal(restored.stage,'returnShip');assert.equal(api.canVisit(restored,'bridge'),true);
});
test('restaurant invitation enables the map and arrival shows the supplied vista with separate canvas',()=>{
 const ctx=new Proxy({},{get:(_,k)=>()=>{},set:()=>true});
 function find(e,fn){if(fn(e))return e;for(const child of e.children){const found=find(child,fn);if(found)return found}return null}
 class E{
  constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.style={setProperty(){},removeProperty(){}};this.attributes={};this.className='';this.textContent='';}
  append(...nodes){for(const node of nodes)node.parent=this;this.children.push(...nodes)}
  replaceChildren(...nodes){this.children=[];this.append(...nodes)}
  get lastChild(){return this.children.at(-1)}
  setAttribute(k,v){this.attributes[k]=v} addEventListener(){} removeAttribute(k){delete this.attributes[k]}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this)}
  scrollIntoView(){} focus(){} getContext(){return ctx}
  querySelector(sel){return sel==='h2'?find(this,e=>e.tagName==='h2'):null}
 }
 const root=new E('main'),frame=new E('div'),panel=new E('section');root.append(frame,panel);
 global.document={documentElement:new E('html'),createElement:tag=>new E(tag),createElementNS:(_,tag)=>new E(tag),addEventListener(){},removeEventListener(){}};
 global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};global.matchMedia=()=>({matches:true});
 const s=api.newState();s.stage='ship';s.location='cabin';let saves=0;
 const ui=api.createUI({root,frame,panel,getState:()=>s,onChange(){saves++},onReturn(){}});ui.open();
 const mapButton=id=>find(root,e=>e.dataset.cruiseLocation===id);
 assert.equal(mapButton('bridge').disabled,true);
 mapButton('bridge').onclick();assert.equal(s.location,'cabin');
 mapButton('restaurant').onclick();assert.equal(s.bridgeInvited,true);
 assert.equal(mapButton('bridge').disabled,false);
 assert.ok(find(root,e=>e.textContent.includes('Venez tous les deux me rendre visite')));
 find(root,e=>e.textContent==='Rejoindre la passerelle').onclick();assert.equal(s.location,'bridge');
 assert.ok(find(root,e=>e.textContent==='Piloter le paquebot'));
 find(root,e=>e.textContent==='Jour 2 · Cap sur Santa Azul').onclick();
 const vista=find(root,e=>e.className==='cruiseArrivalVista460');
 assert.equal(vista.src,'./fishing-cruise-island-458.jpg');assert.equal(vista.parent.children[1].tagName,'canvas');
 assert.equal(s.stage,'approach');assert.ok(saves>=3);
 ui.close();
});
