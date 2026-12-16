// Run from repository root: node tests/technical-audit.mjs
import {readFile} from 'node:fs/promises';
function audit(html,sw,music){
 const lines=html.split("\n"),line=start=>{const a=lines.filter(x=>x.trimStart().startsWith(start));if(a.length!==1)throw Error("Expected one line for "+start);return a[0].trim()},block=(start,end)=>{let a=lines.findIndex(x=>x.trimStart().startsWith(start)),b=lines.findIndex((x,i)=>i>a&&x.trimStart().startsWith(end));if(a<0||b<0)throw Error("Block not found "+start);return lines.slice(a,b).join("\n")};
 const results=[];function check(name,condition){if(!condition)throw Error("FAIL "+name);results.push(name)}
 let count=0;for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)){if(/\bsrc\s*=/.test(m[1])||!m[2].trim())continue;new Function(m[2]);count++}new Function(sw);new Function(music);check("Syntaxe JavaScript",count===2);
 const reset=new Function(`
 let data={fish:{xp:400,coins:900}},root={dataset:{}},persistFish210=true,fishSaveStatus210='',fishKey210='fish',key='legacy',test=false;
 const disk={},localStorage={setItem:(k,v)=>disk[k]=v,removeItem:k=>delete disk[k]},sessionStorage={removeItem(){}},window={addEventListener(){}},document={addEventListener(){}};
 let oldStats=data.fish,fishSaveView408=()=>oldStats;
 ${line("const saveFish210=")}
 ${line("const save=()=>")}
 ${line("function resetFishing327(")}
 saveFish210();root.dataset.resetFishing327='true';const ok=resetFishing327();const post=saveFish210();return {ok,post,dedicated:JSON.parse(disk.fish),legacy:JSON.parse(disk.legacy).fish,oldStats};
 `)();check("Réinitialisation: ancienne sauvegarde non restaurée par pagehide",reset.ok&&!reset.post&&reset.dedicated.xp===0&&reset.legacy.coins===0&&reset.oldStats.xp===400);
 const scene=new Function(`
 let focused90=true,portScene251='sea',tab92='inventory',sceneBusy251=false,ad250={contest:false},document={hidden:false},mapPanel250={hidden:true},questChart305={hidden:true},morelPending418=false,morelScene400=null,morelBag400=null,secretWait250=0,phoneDialog236={hidden:true},phoneIncoming236=null,baitPanel409={hidden:true},game92={phase:'wait'},focusResolved90=false,fish={finish:0},fishSolar209=null,started=0,clear=false,mystery=false;
 const w={storyMysteryActive419:()=>mystery,morelTrafficClear418:()=>clear};
 const p={},morelRows399=[{}],morelState399=()=>p,morelStep399=()=>0,morelEligible399=()=>true,morelSceneNeed400=()=> 'cargo',morelBagReady400=()=>false,morelClearBag400=()=>{},say90=()=>{},morelBeginScene400=()=>{started++;},morelClearScene400=()=>{morelScene400=null;morelPending418=false};
 ${line("w.morelTrafficPause418=")}
 ${line("function storySeaReady419(")}
 ${line("function lunaBusy419(")}
 ${line("function storySafe419(")}
 ${block("function morelVisualTick399(","function morelTestUI399(")}
 const waiting=morelVisualTick399(.1),reserve=w.morelTrafficPause418();game92.phase='bite';clear=true;const bite=morelVisualTick399(.1);game92.phase='fight';const fight=morelVisualTick399(.1);game92.phase='wait';const begins=morelVisualTick399(.1);morelPending418=true;portScene251='house';const house=w.morelTrafficPause418();portScene251='sea';mapPanel250.hidden=false;const map=w.morelTrafficPause418();mapPanel250.hidden=true;mystery=true;const luna=morelVisualTick399(.1);return {waiting,reserve,bite,fight,begins,started,house,map,luna,pending:morelPending418};
 `)();check("Morel: attente trafic/ferrage/combat, exclusion Luna, libération hors mer",!scene.waiting&&scene.reserve&&!scene.bite&&!scene.fight&&scene.begins&&scene.started===1&&!scene.house&&!scene.map&&!scene.luna&&!scene.pending);
 const phone=new Function(`
 let focused90=true,portScene251='sea',morelScene400={},mystery=false,phoneDialog236={hidden:true},phoneIncoming236=null,phoneButton236={},opened=0,advanced=0,answered=0;const w={storyMysteryActive419:()=>mystery},phoneIdle236=()=>opened++,phoneAdvance238=()=>advanced++,phoneAnswer236=()=>answered++;
 ${line("phoneButton236.onclick=")}
 phoneButton236.onclick();morelScene400=null;mystery=true;phoneButton236.onclick();phoneDialog236.hidden=false;phoneButton236.onclick();phoneDialog236.hidden=true;mystery=false;phoneButton236.onclick();return {opened,advanced,answered};
 `)();check("Téléphone: nouvelles fenêtres bloquées pendant les cinématiques",phone.opened===1&&phone.advanced===1&&phone.answered===0);
 const resume=new Function(`
 let fishingTest396=false,progressSignature240=()=> 'sig',species=[{}];${line("function restoreResume240(")} return true;}
 const snap={signature:'sig',game:{phase:'wait',index:0,bite:0,window:1,progress:0,taps:0,target:0,elapsed:0,deadline:0,lastTap:0},clock:0,motion:0,biteAt:4,testGear:true};
 const rejectTest=restoreResume240(snap)===false;const normal=restoreResume240({...snap,testGear:false});const legacy=restoreResume240({...snap,testGear:undefined});fishingTest396=true;return {rejectTest,normal,legacy,rejectReal:restoreResume240({...snap,testGear:false})===false,acceptTest:restoreResume240(snap)};
 `)();check("Reprise: distinction test et partie normale",resume.rejectTest&&resume.normal&&resume.legacy&&resume.rejectReal&&resume.acceptTest);
 const bait=new Function('globalMath',`
 ${line("const species=")} ${line("const total94=")}
 let stats={bait402:{sardine:2},activeBait402:'sardine'},portScene251='sea',tab92='inventory',ad250={contest:false},game92={},bag=false,saves=0;
 const w={saveFish:()=>saves++},morelBagReady400=()=>bag,object94=i=>species[i][5],Math=globalMath;
 ${block("const bait402=","function setBait409(")}
 ${block("function targetBait402(","// V406")}
 const first=loadBait412(),repeat=loadBait412(),after=stats.bait402.sardine;Math.random=()=>0;const applied=applyBait402(),index=game92.index;Math.random=()=>.99;applyBait402();const same=game92.index===index;game92={};bag=true;const noBag=loadBait412();bag=false;const last=loadBait412();return {first,repeat,after,applied,index,same,noBag,last,stock:stats.bait402.sardine,active:stats.activeBait402,multiplier:baitMultiplier409('sardine'),target:baitTargetChance414(bait402[0]),saves};
 `);const fakeMath=Object.create(Math);const b=bait(fakeMath);
 check("Appâts: une consommation par lancer, ciblage réel, −35 % attente maximale",b.first==='sardine'&&b.repeat===null&&b.after===1&&b.applied&&[2,3,8].includes(b.index)&&b.same&&b.noBag===null&&b.last==='sardine'&&b.stock===0&&b.active===null&&Math.abs(b.multiplier-.65)<1e-8&&b.target>.45);
 return results;
}
const [html,sw,music]=await Promise.all(['index.html','sw.js','fishing-music-422.js'].map(file=>readFile(new URL('../'+file,import.meta.url),'utf8')));
for(const result of audit(html,sw,music))console.log('PASS '+result);
