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
const {worldPoint,visibleTiles,parseMetadata}=require('../radar-widget.js');
test('Radar tiles share the projected position of higher zoom basemap',()=>{
 const width=380,height=310,zoom=8;
 const tiles=visibleTiles(width,height,zoom,7);
 const center=worldPoint(48.8566,2.3522,zoom);
 const t=tiles.find(t=>t.x===Math.floor(center.x/512)&&t.y===Math.floor(center.y/512));
 assert.equal(t.size,512);
 assert.ok(Math.abs(t.left+center.x-t.x*512-width/2)<.00001);
 assert.ok(Math.abs(t.top+center.y-t.y*512-height/2)<.00001);
 assert.ok(tiles.length>0&&tiles.length<=6);
});
test('Radar metadata retains the last six valid observation frames only',()=>{
 const frames=Array.from({length:10},(_,i)=>({time:i,path:'/v2/radar/'+i}));
 const result=parseMetadata({host:'https://tilecache.rainviewer.com',radar:{past:frames,nowcast:[{time:11,path:'/v2/radar/11'}]}});
 assert.deepEqual(result.frames.map(f=>f.time),[4,5,6,7,8,9]);
 assert.throws(()=>parseMetadata({host:'https://other.invalid',radar:{past:frames}}));
});
