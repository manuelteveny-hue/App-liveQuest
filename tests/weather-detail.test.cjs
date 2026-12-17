const test = require('node:test');
const assert = require('node:assert/strict');
const {condition,rows,next,tips,valid} = require('../weather-detail.js');
test('WMO codes distinguish rain, snow, ice, storm and night',()=>{
 assert.equal(condition(0,false)[0],'🌙');
 assert.equal(condition(65)[1],'Fortes pluies');
 assert.equal(condition(66)[1],'Pluie verglaçante');
 assert.equal(condition(75)[1],'Neige');
 assert.equal(condition(99)[1],'Orage et grêle');
});
test('Forecast rows preserve zero and missing values; future intervals follow current time',()=>{
 const t=['2026-12-17T10:00','2026-12-17T11:00','2026-12-17T12:00'];
 const r=rows({time:t,precipitation:[0,0.2,null],precipitation_probability:[0,70]});
 assert.equal(r[0].precipitation,0);
 assert.equal(r[2].precipitation,null);
 assert.equal(r[2].precipitation_probability,undefined);
 assert.deepEqual(next(r,'2026-12-17T10:00',2).map(x=>x.time),t.slice(1));
 assert.deepEqual(rows(undefined),[]);
});
test('Advice reacts to model inputs without inventing a rain estimate',()=>{
 const rain=tips({apparent_temperature:2},[{time:'2026-12-17T11:00',precipitation:0.6}],{});
 assert.ok(rain.some(x=>x.includes('Parapluie')));
 assert.ok(rain.some(x=>x.includes('ressenti')));
 const missing=tips({},[{time:'2026-12-17T11:00',precipitation:null}],{});
 assert.deepEqual(missing,[]);
});
test('Incomplete API data is rejected',()=>{
 assert.equal(valid({current:{temperature_2m:8,time:'2026-12-17T10:00'}}),false);
 assert.ok(valid({current:{temperature_2m:0,time:'2026-12-17T10:00'},hourly:{time:['2026-12-17T11:00']},daily:{time:['2026-12-17']}}));
});
