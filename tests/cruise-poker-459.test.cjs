const {test}=require('node:test');const assert=require('node:assert/strict');require('../fishing-world.js');require('../fishing-cruise-437.js');const api=global.LiveQuestCruise437;
test('casino opens Hold’em; cards deal one by one, betting advances the board, and exit restores casino',()=>{
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(t,k)=>t[k]||(()=>{}),set:()=>true});
 function find(e,fn){if(fn(e))return e;for(const c of e.children){const f=find(c,fn);if(f)return f}return null}
 function all(e,fn){return [...(fn(e)?[e]:[]),...e.children.flatMap(c=>all(c,fn))]}
 class E{constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.style={setProperty(){},removeProperty(){}};this.attributes={};this.className='';this.textContent='';}
  append(...nodes){for(const node of nodes)node.parent=this;this.children.push(...nodes)} replaceChildren(...nodes){this.children=[];this.append(...nodes)}get lastChild(){return this.children.at(-1)}setAttribute(k,v){this.attributes[k]=v}addEventListener(){}removeAttribute(k){delete this.attributes[k]}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this)}scrollIntoView(){}focus(){}getContext(){return ctx}toDataURL(){return 'data:image/png;base64,test'}querySelector(sel){return sel==='h2'?find(this,e=>e.tagName==='h2'):null}}
 const root=new E('main'),frame=new E('div'),panel=new E('section');root.append(frame,panel);
 const realTimeout=global.setTimeout,realClear=global.clearTimeout,realRandom=Math.random;let sid=0,pending=new Map();const tick=()=>{const p=pending.entries().next().value;if(p){pending.delete(p[0]);p[1]();return true}return false};const flush=()=>{let n=0;while(tick()&&n++<100);assert.ok(n<100)};
 global.setTimeout=fn=>{pending.set(++sid,fn);return sid};global.clearTimeout=id=>pending.delete(id);Math.random=()=>.99;
 global.document={documentElement:new E('html'),createElement:tag=>new E(tag),createElementNS:(_,tag)=>new E(tag),addEventListener(){},removeEventListener(){}};
 global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};global.matchMedia=()=>({matches:false});
 const s=api.newState();s.stage='ship';s.location='casino';const ui=api.createUI({root,frame,panel,getState:()=>s,onChange(){},onReturn(){}});
 try{ui.open();const click=text=>{const b=find(root,e=>e.tagName==='button'&&e.textContent===text);assert.ok(b,text);b.onclick()};
 const hit=find(root,e=>e.attributes['aria-label']==='Jouer à la table de poker');assert.ok(hit);hit.onclick();
 assert.ok(find(root,e=>e.className.includes('cruisePokerScene459')));assert.equal(all(root,e=>e.className.includes('cruisePokerActor459')).length,3);
 const row=cls=>find(root,e=>e.className.includes(cls)),hero=()=>row('cruisePokerHero463'),board=()=>row('cruisePokerBoard463'),opp=id=>find(root,e=>e.className.includes('cruisePokerOpp463 '+id));
 assert.equal(hero().children.length,0);assert.equal(board().children.length,5);
 tick();assert.equal(opp('marcel').children.length,1);tick();assert.equal(hero().children.length,1);tick();assert.equal(opp('bernard').children.length,1);flush();assert.equal(hero().children.length,2);assert.equal(opp('marcel').children.length,2);assert.equal(opp('bernard').children.length,2);
 assert.notEqual(hero().children[0].textContent,hero().children[1].textContent);assert.ok(opp('bernard').children.every(e=>e.className.includes('back')));
 click('Check');flush();assert.equal(board().children.filter(e=>!e.className.includes('empty')).length,3);
 click('Check');flush();assert.equal(board().children.filter(e=>!e.className.includes('empty')).length,4);
 click('Check');flush();assert.equal(board().children.filter(e=>!e.className.includes('empty')).length,5);
 click('Check');flush();assert.ok(find(root,e=>e.textContent==='Fin de manche'));click('Nouvelle manche');flush();
 const input=find(root,e=>e.tagName==='input'&&e.type==='number');assert.ok(input);input.value='42';input.oninput();click('Miser');assert.ok(find(root,e=>e.textContent==='Pot · 42'));flush();
 click('Retour au casino');assert.ok(find(root,e=>e.attributes['aria-label']==='Jouer à la table de poker'));assert.equal(s.location,'casino');assert.equal(pending.size,0);
 ui.close();let changes=0;const preview=api.createUI({root,frame,panel,getState:()=>{throw Error('preview must not load real cruise')},onChange(){changes++},onReturn(){}});preview.open({test:true,state:Object.assign(api.newState(),{stage:'ship',location:'casino'}),activity:'poker'});assert.ok(preview.isTest());assert.ok(find(root,e=>e.className.includes('cruisePokerScene459')));flush();assert.equal(hero().children.length,2);assert.equal(changes,0);preview.close();assert.equal(pending.size,0);
 }finally{ui.close();global.setTimeout=realTimeout;global.clearTimeout=realClear;Math.random=realRandom;delete global.document;delete global.requestAnimationFrame;delete global.cancelAnimationFrame;delete global.matchMedia}
});
