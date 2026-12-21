'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {parseList,normalize,totals,cents}=require('../noel-2026.js');
const list=Array.from({length:10},(_,i)=>'Cadeau '+(i+1)+' : '+[50,50,50,50,50,30,25,25,15,15][i]).join('\n');
test('ten gifts: original target 360, no checked gifts or spending',()=>{
 const s=parseList(list);assert.equal(s.target,36000);
 assert.deepEqual(totals(s),{forecast:36000,spent:0,remaining:36000,variance:0,toBuy:36000,count:0,total:10});
});
test('editing changes the forecast; only checked items count as spent; uncheck reverses spending',()=>{
 const s=parseList(list);s.items[0].amount=4200;s.items[0].done=true;s.items[1].amount=6000;
 assert.deepEqual(totals(s),{forecast:36200,spent:4200,remaining:31800,variance:-200,toBuy:32000,count:1,total:10});
 s.items[0].amount=3999;assert.equal(totals(s).spent,3999);
 s.items[0].done=false;assert.equal(totals(s).spent,0);assert.equal(totals(s).forecast,35999);
});
test('cents, local French decimals, zero and validation',()=>{
 assert.equal(cents('9,99'),999);assert.equal(cents('0'),0);assert.equal(cents(''),null);assert.equal(cents('-1'),null);
 assert.throws(()=>parseList('Cadeau : -1'));assert.throws(()=>parseList('Cadeau : 10\ncadeau : 20'));
 assert.equal(parseList('Cadeau : 12,40 €').items[0].amount,1240);
});
test('reload preserves edits, checked states, original amount and archive',()=>{
 const s=parseList(list);s.items[0].amount=1234;s.items[0].done=true;s.archived=true;
 const copy=normalize(JSON.parse(JSON.stringify(s)));assert.deepEqual(copy,s);
 assert.equal(totals(copy).spent,1234);assert.equal(copy.items[0].target,5000);
});
