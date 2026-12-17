/* LiveQuest fishing persistence: isolated progress generations. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.LiveQuestFishingSave470=api;
})(typeof window==='undefined'?globalThis:window,function(){
 'use strict';
 const KEYS=Object.freeze({
  journal:'livequest-world-journal-v1',
  legacyProgress:'livequest-fishing-progress-v1',
  legacyResume:'livequest-fishing-session-v1',
  progress:'livequest-fishing-progress-v2',
  resume:'livequest-fishing-session-v2',
  generation:'livequest-fishing-generation-v2',
  test:'livequest-fishing-test396',
  departure:'livequest-angler-departure247'
 });
 const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
 const valid=value=>object(value)&&Number.isFinite(value.xp)&&value.xp>=0;
 const slot=(key,generation)=>generation?key+':'+generation:key;
 const fresh=()=>({xp:0,coins:0,restartDec15:true});
 const read=(storage,key)=>{try{return JSON.parse(storage.getItem(key)||'null')}catch{return null}};
 const ignore=fn=>{try{fn()}catch{}};
 function create(local,session,{makeId=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}={}){
  let generation='',blocked=false;
  try{generation=local.getItem(KEYS.generation)||''}catch{}
  const isCurrent=()=>{try{return !blocked&&!!local&&(local.getItem(KEYS.generation)||'')===generation}catch{return false}};
  function load(){
   const current=read(local,slot(KEYS.progress,generation));
   if(valid(current))return current;
   // A reset generation is authoritative. Never fall back to a pre-reset save.
   if(generation)return fresh();
   const legacy=read(local,KEYS.legacyProgress);
   if(valid(legacy))return legacy;
   const journal=read(local,KEYS.journal);
   return object(journal?.fish)?journal.fish:null;
  }
  function save(progress){
   if(!isCurrent()||!object(progress))return false;
   try{local.setItem(slot(KEYS.progress,generation),JSON.stringify(progress));return true}catch{return false}
  }
  function saveJournal(data,progress){
   if(!isCurrent()||!object(progress))return false;
   try{local.setItem(KEYS.journal,JSON.stringify({...data,fish:progress}));return true}catch{return false}
  }
  function loadResume(){
   if(!isCurrent())return null;
   const current=read(local,slot(KEYS.resume,generation));
   return object(current)?current:(!generation?read(local,KEYS.legacyResume):null);
  }
  function saveResume(record){
   if(!isCurrent())return false;
   try{local.setItem(slot(KEYS.resume,generation),JSON.stringify(record));return true}catch{return false}
  }
  function clearResume(){
   if(!isCurrent())return false;
   ignore(()=>local.removeItem(slot(KEYS.resume,generation)));
   if(!generation)ignore(()=>local.removeItem(KEYS.legacyResume));
   return true;
  }
  function reset({continueInPlace=false}={}){
   if(!local)return null;
   // The new slot is written first; only publishing its generation commits the reset.
   // A stale tab retains its old generation and cannot overwrite the newly active slot.
   let prior;
   try{prior=local.getItem(KEYS.generation)||''}catch{return null}
   let next=String(makeId());
   if(!next||next===prior)next=(next||'reset')+'-'+Math.random().toString(36).slice(2);
   const zero=fresh(),nextKey=slot(KEYS.progress,next);
   try{
    local.setItem(nextKey,JSON.stringify(zero));
    try{local.setItem(KEYS.generation,next)}catch(e){ignore(()=>local.removeItem(nextKey));throw e}
   }catch{return null}
   blocked=!continueInPlace;
   generation=next;
   // Clear only game storage; the legacy world journal keeps observations and audio preferences.
   ignore(()=>local.setItem(KEYS.legacyProgress,JSON.stringify(zero)));
   const journal=read(local,KEYS.journal);
   if(object(journal))ignore(()=>local.setItem(KEYS.journal,JSON.stringify({...journal,fish:zero})));
   if(prior!==next)ignore(()=>local.removeItem(slot(KEYS.progress,prior)));
   ignore(()=>local.removeItem(slot(KEYS.resume,prior)));
   ignore(()=>local.removeItem(slot(KEYS.resume,next)));
   ignore(()=>local.removeItem(KEYS.legacyResume));
   ignore(()=>session.removeItem(KEYS.test));
   ignore(()=>session.removeItem(KEYS.departure));
   return zero;
  }
  return {load,save,saveJournal,loadResume,saveResume,clearResume,reset,isCurrent,generation:()=>generation};
 }
 return {create,KEYS,slot,fresh};
});
