'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const {fresh,normalize,stats,healthProgress,discoveryProgress,cannabisDays,cannabisTimeline,cannabisReminderPlan,DAY}=require('../renouveau.js');
const now=+new Date('2026-12-21T14:00:00+01:00');
const t={start:now-4*DAY,qty:5,budget:10,lapses:[]};
test('one distinct health card each day for the first 28 days; milestones sorted',()=>{
 assert.deepEqual(cannabisDays.slice(0,28).map(x=>x[0]),Array.from({length:28},(_,i)=>i+1));
 assert.equal(cannabisTimeline(t,now).current[1],'Rêves');
 assert.equal(cannabisTimeline(t,now).next[0],5);
 assert.equal(healthProgress('cannabis',t,now).done,5);
 assert.equal(discoveryProgress('cannabis',t,now).done,8);
});
test('urine time markers unlock only on exact duration, and reset after an actual lapse',()=>{
 assert.equal(cannabisTimeline({...t,start:now-7*DAY+1},now).urineDone,0);
 assert.equal(cannabisTimeline({...t,start:now-7*DAY},now).urineDone,1);
 assert.equal(cannabisTimeline({...t,start:now-70*DAY},now).urineDone,5);
 assert.equal(cannabisTimeline({...t,start:now-80*DAY,lapses:[{at:now-DAY,qty:1,cost:0}]},now).urineDone,0);
 assert.equal(cannabisTimeline({...t,start:now+DAY},now).urineDone,0);
});
test('reminders happen after unlock, at local 09:00, with no duplicates, and respect opt-out',()=>{
 const plan=cannabisReminderPlan(t,now);assert.ok(plan.length>20);
 assert.equal(new Set(plan.map(r=>r.id)).size,plan.length);
 for(const r of plan){const d=Number(r.id.split('-').at(-1));assert.ok(r.at>=t.start+d*DAY);assert.ok(r.at>now);assert.equal(new Date(r.at).getHours(),9);}
 assert.deepEqual(cannabisReminderPlan(t,now,false),[]);
 assert.deepEqual(cannabisReminderPlan(fresh().tracks.cannabis,now),[]);
});
test('normalization preserves existing settings and measured journal ratings; optional fields stay absent as null',()=>{
 const a=normalize({tracks:{cannabis:t},dailyReminders:false,journal:{'2026-12-21':{mood:4,sleep:7,appetite:3,dreams:5,checked:true}}});
 assert.equal(a.tracks.cannabis.start,t.start);assert.equal(a.tracks.cannabis.qty,5);
 assert.equal(a.journal['2026-12-21'].dreams,5);assert.equal(a.journal['2026-12-21'].breath,null);
 assert.equal(a.dailyReminders,false);assert.equal(stats(a.tracks.cannabis,now).avoided,20);
});
test('browser integration renders daily, dynamic urine, journal stats and schedules local reminders without changing dates',()=>{
 const src=fs.readFileSync(require.resolve('../renouveau.js'),'utf8'),listeners={},storage=new Map([['livequest-renouveau-v1',JSON.stringify({tracks:{cannabis:t},journal:{}})]]);
 const root={hidden:false,innerHTML:'',style:{setProperty(){}},addEventListener(n,f){listeners[n]=f},querySelector(){return null},scrollIntoView(){}};
 const localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
 class FakeDate extends Date{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}}
 const existing={id:'normal',at:now+DAY,body:'Rappel normal',sent:false};
 const context={Date:FakeDate,document:{getElementById:id=>id==='renouveau'?root:null,createElement:()=>({}),head:{append(){}}},window:{save(){},addEventListener(){}},s:{reminders:[existing]},localStorage,location:{hash:''},MutationObserver:class{observe(){}},setInterval(){},agendaPersist110(){},agendaImportItem107(){},syncAgendaReminders104(){},agendaDisk110(){return {events:[]}},console};
 vm.runInNewContext(src,context);
 assert.match(root.innerHTML,/Ton point santé du jour/);assert.match(root.innerHTML,/Retour des rêves intenses/);
 assert.equal(context.s.reminders[0],existing);assert.ok(context.s.reminders.some(r=>r.kind==='renouveauDaily'));
 function click(action){listeners.click({target:{closest(sel){return sel==='[data-rq-act]'?{dataset:{rqAct:action}}:null}}})}
 click('health');assert.match(root.innerHTML,/Traces urinaires/);assert.match(root.innerHTML,/Mes étapes par thème/);
 click('journal');assert.match(root.innerHTML,/Mes statistiques/);assert.match(root.innerHTML,/name="dreams"/);
 click('settings');assert.match(root.innerHTML,/rq-daily-reminders/);
 listeners.change({target:{id:'rq-daily-reminders',checked:false}});
 assert.ok(!context.s.reminders.some(r=>r.kind==='renouveauDaily'));assert.equal(context.s.reminders[0],existing);
 assert.equal(JSON.parse(storage.get('livequest-renouveau-v1')).tracks.cannabis.start,t.start);
});
