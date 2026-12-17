const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../fishing-world.js');require('../fishing-cruise-437.js');
const api=global.LiveQuestCruise437;
test('casino hotspot opens illustrated poker, selection works, and return restores casino',()=>{
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(t,k)=>t[k]||(()=>{}),set:()=>true});
 function find(e,fn){if(fn(e))return e;for(const c of e.children){const f=find(c,fn);if(f)return f}return null}
 function all(e,fn){return [...(fn(e)?[e]:[]),...e.children.flatMap(c=>all(c,fn))]}
 class E{
  constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.style={setProperty(){},removeProperty(){}};this.attributes={};this.className='';this.textContent='';}
  append(...nodes){for(const node of nodes)node.parent=this;this.children.push(...nodes)}
  replaceChildren(...nodes){this.children=[];this.append(...nodes)}
  get lastChild(){return this.children.at(-1)}
  setAttribute(k,v){this.attributes[k]=v} addEventListener(){} removeAttribute(k){delete this.attributes[k]}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this)}
  scrollIntoView(){} focus(){} getContext(){return ctx} toDataURL(){return 'data:image/png;base64,test'}
  querySelector(sel){return sel==='h2'?find(this,e=>e.tagName==='h2'):null}
 }
 const root=new E('main'),frame=new E('div'),panel=new E('section');root.append(frame,panel);
 global.document={documentElement:new E('html'),createElement:tag=>new E(tag),createElementNS:(_,tag)=>new E(tag),addEventListener(){},removeEventListener(){}};
 global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};global.matchMedia=()=>({matches:false});
 const s=api.newState();s.stage='ship';s.location='casino';
 const ui=api.createUI({root,frame,panel,getState:()=>s,onChange(){},onReturn(){}});ui.open();
 const hit=find(root,e=>e.attributes['aria-label']==='Jouer à la table de poker');assert.ok(hit);hit.onclick();
 assert.ok(find(root,e=>e.className.includes('cruisePokerScene459')));
 assert.equal(all(root,e=>e.className.includes('cruisePokerActor459')).length,3);
 let cards=all(root,e=>e.className==='cruisePokerCard459');assert.equal(cards.length,5);cards[0].onclick();
 cards=all(root,e=>e.className==='cruisePokerCard459');assert.equal(cards[0].attributes['aria-pressed'],'true');
 find(root,e=>e.textContent==='Révéler le jeu').onclick();
 assert.ok(all(root,e=>e.className==='cruisePokerCard459').every(e=>e.disabled));
 find(root,e=>e.textContent==='Retour au casino').onclick();assert.ok(find(root,e=>e.attributes['aria-label']==='Jouer à la table de poker'));assert.equal(s.location,'casino');
 ui.close();
});
