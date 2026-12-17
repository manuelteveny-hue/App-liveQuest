const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {create,KEYS,slot,fresh}=require('../fishing-save-470.js');
function storage(initial={}){
 const values=new Map(Object.entries(initial));
 return {values,getItem:k=>values.has(k)?values.get(k):null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)};
}
const json=JSON.stringify, old={xp:7000,coins:9800,total:48,records:[{weight:25}],species:{Thon:{count:5}},owned:['rod4'],adventure250:{fragments:[0,1,2,3],treasureFound:true,house284:{unlocked:true},cruise437:{stage:'ship',location:'casino'}},bottles232:[{id:'one'}],phone237:{seen:['quest']}};
test('Migrates an existing fishing save without erasing progress or the unfinished session',()=>{
 const local=storage({[KEYS.legacyProgress]:json(old),[KEYS.legacyResume]:json({v:1,at:1,tab:'adventure'})}), session=storage();
 const x=create(local,session);
 assert.deepEqual(x.load(),old);assert.equal(x.loadResume().tab,'adventure');
 assert.ok(x.save(old));
 assert.deepEqual(create(local,session).load(),old);
});
test('Reset clears all fishing state, keeps other LiveQuest data and blocks pagehide from restoring the old game',()=>{
 const journal={entries:{cargo:{count:8}},audio:true,fish:old};
 const local=storage({[KEYS.legacyProgress]:json(old),[KEYS.legacyResume]:json({v:1,tab:'house'}),[KEYS.journal]:json(journal),'livequest-v1':'agenda and goals','renouveau':'health data'});
 const session=storage({[KEYS.test]:'1',[KEYS.departure]:'saved',unrelated:'keep'});
 const x=create(local,session,{makeId:()=> 'reset-test'});
 const stale=create(local,session);
 assert.ok(x.save(old));assert.ok(x.saveResume({v:1,tab:'house'}));assert.deepEqual(x.reset(),fresh());
 assert.equal(x.save(old),false);assert.equal(x.saveJournal(journal,old),false);assert.equal(x.saveResume({v:1,tab:'house'}),false);
 assert.equal(stale.save(old),false);assert.equal(stale.saveJournal(journal,old),false);assert.equal(stale.saveResume({v:1,tab:'house'}),false);
 assert.equal(local.getItem(KEYS.legacyResume),null);assert.equal(session.getItem(KEYS.test),null);assert.equal(session.getItem(KEYS.departure),null);
 assert.equal(local.getItem('livequest-v1'),'agenda and goals');assert.equal(local.getItem('renouveau'),'health data');assert.equal(session.getItem('unrelated'),'keep');
 assert.deepEqual(JSON.parse(local.getItem(KEYS.journal)),{...journal,fish:fresh()});
 // An old build can still write legacy keys, but the new generation is authoritative.
 local.setItem(KEYS.legacyProgress,json(old));local.setItem(KEYS.legacyResume,json({v:1,tab:'house'}));
 const restarted=create(local,session);
 assert.deepEqual(restarted.load(),{xp:0,coins:0,restartDec15:true});assert.equal(restarted.loadResume(),null);
 assert.ok(restarted.save({...fresh(),coins:5,xp:2,total:1}));
 assert.equal(create(local,session).load().coins,5);
});
test('A repeated manual reset also replaces the last generation and keeps it at zero',()=>{
 const local=storage(),session=storage();let n=0;
 const a=create(local,session,{makeId:()=>String(++n)});assert.ok(a.reset());
 const b=create(local,session,{makeId:()=>String(++n)});assert.ok(b.save({...fresh(),coins:543,xp:55}));assert.ok(b.saveResume({v:1,tab:'records'}));assert.ok(b.reset());
 assert.deepEqual(create(local,session).load(),fresh());assert.equal(create(local,session).loadResume(),null);
 assert.equal(local.getItem(slot(KEYS.progress,'1')),null);
});
test('If committing a reset fails, the existing save stays intact',()=>{
 const local=storage({[KEYS.legacyProgress]:json(old)}),session=storage();
 const set=local.setItem;local.setItem=(k,v)=>{if(k===KEYS.generation)throw Error('quota');set(k,v)};
 const x=create(local,session,{makeId:()=> 'fail'});assert.equal(x.reset(),null);assert.deepEqual(x.load(),old);assert.equal(local.getItem(slot(KEYS.progress,'fail')),null);
});
test('Missing or damaged post-reset progress does not fall back into the old adventure',()=>{
 const local=storage({[KEYS.generation]:'new',[KEYS.legacyProgress]:json(old),[KEYS.legacyResume]:json({tab:'house'})});
 assert.deepEqual(create(local,storage()).load(),fresh());assert.equal(create(local,storage()).loadResume(),null);
});
test('Legacy one-time restart can continue in the same document without blocking the new game',()=>{
 const local=storage({[KEYS.legacyProgress]:json(old)});const x=create(local,storage(),{makeId:()=> 'legacy-reset'});
 assert.deepEqual(x.reset({continueInPlace:true}),fresh());assert.ok(x.save({...fresh(),coins:2}));
 assert.equal(create(local,storage()).load().coins,2);
});
test('App wiring delegates save, resume and reset to the same guarded persistence',()=>{
 const html=fs.readFileSync(require.resolve('../index.html'),'utf8'),sw=fs.readFileSync(require.resolve('../sw.js'),'utf8');
 assert.match(html,/fishing-save-470\.js\?v=470/);assert.match(sw,/fishing-save-470\.js\?v=470/);
 assert.match(html,/fishStore470\.save\(fishSaveView408\(\)\)/);
 assert.match(html,/fishStore470\.saveJournal\(data,fishSaveView408\(\)\)/);
 assert.match(html,/fishStore470\.reset\(\)/);
 assert.match(html,/w\.writeFishResume470\(/);
 assert.match(html,/reset\.textContent='Nouvelle partie…';location\.replace\('\.\/\?play=fishing'\)/);
});
