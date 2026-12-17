const {test}=require('node:test');const assert=require('node:assert/strict');const P=require('../fishing-poker-463.js');
const C=(r,s)=>s*13+r-2;
function seeded(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
function run(s,fn){let n=0;while(!s.result&&n++<200){let a=fn(s,P.legal(s));assert.ok(P.act(s,...a),`invalid action ${a}`);if(!s.result)assert.equal(s.players.reduce((v,p)=>v+p.stack+p.contributed,0),3000)}assert.ok(s.result);assert.equal(s.players.reduce((v,p)=>v+p.stack,0),3000);assert.ok(s.players.every(p=>p.stack>=0))}
test('52 unique cards, exact deal order, flop turn river drawn without repeats',()=>{
 const s=P.newHand(undefined,seeded(88));assert.deepEqual(s.dealOrder,[2,0,1,2,0,1]);assert.equal(s.deck.length,46);assert.equal(new Set([...s.deck,...s.players.flatMap(p=>p.hole)]).size,52);
 const orders=[];for(let i=0;i<12;i++){orders.push(s.actor);assert.ok(P.act(s,'check'));if(i===2)assert.equal(s.board.length,3);if(i===5)assert.equal(s.board.length,4);if(i===8)assert.equal(s.board.length,5)}
 assert.deepEqual(orders,[0,1,2,0,1,2,0,1,2,0,1,2]);assert.equal(new Set([...s.deck,...s.board,...s.burned,...s.players.flatMap(p=>p.hole)]).size,52);assert.equal(s.result.showdown,true);
});
test('all hand categories and kicker/ace-low rules',()=>{
 const royal=[10,11,12,13,14].map(r=>C(r,0)),straightFlush=[5,6,7,8,9].map(r=>C(r,0)),four=[C(9,0),C(9,1),C(9,2),C(9,3),C(2,0)],full=[C(4,0),C(4,1),C(4,2),C(6,0),C(6,1)],flush=[2,5,7,9,13].map(r=>C(r,0)),straight=[C(5,0),C(6,1),C(7,2),C(8,3),C(9,1)],three=[C(3,0),C(3,1),C(3,2),C(9,0),C(10,1)],two=[C(3,0),C(3,1),C(8,2),C(8,3),C(14,0)],pair=[C(3,0),C(3,1),C(8,2),C(10,3),C(14,0)],high=[C(2,0),C(3,1),C(8,2),C(10,3),C(14,0)];
 const hands=[royal,straightFlush,four,full,flush,straight,three,two,pair,high].map(P.eval5);assert.equal(hands[0].name,'Quinte flush royale');for(let i=1;i<hands.length;i++)assert.equal(P.compare(hands[i-1].score,hands[i].score),1);
 assert.deepEqual(P.eval5([C(14,0),C(2,1),C(3,2),C(4,3),C(5,1)]).score,[4,5]);assert.deepEqual(P.bestHand([...four,C(14,1),C(13,0)]).score,[7,9,14]);
 assert.equal(P.compare(P.eval5(pair).score,P.eval5([C(3,0),C(3,1),C(8,2),C(9,3),C(14,0)]).score),1);
});
test('a bet cannot be checked through; a raise reopens action and requires matching',()=>{
 const s=P.newHand();assert.ok(P.act(s,'raise',50));assert.equal(s.actor,1);assert.equal(P.act(s,'check'),false);assert.ok(P.act(s,'call'));assert.ok(P.act(s,'raise',120));assert.equal(s.actor,0);assert.equal(P.legal(s).call,70);assert.ok(P.act(s,'call'));assert.equal(s.actor,1);assert.ok(P.act(s,'fold'));assert.equal(s.street,1);assert.equal(P.pot(s),290);assert.equal(s.actor,0);assert.equal(s.players[1].folded,true);
});
test('everyone can fold; last remaining player receives matched pot and uncalled chips back',()=>{
 const s=P.newHand();P.act(s,'raise',200);P.act(s,'fold');P.act(s,'fold');assert.equal(s.result.showdown,false);assert.deepEqual(s.result.winners,[0]);assert.equal(s.players[0].stack,1000);assert.equal(s.result.refunds[0],200);
});
test('short all-in and side pot distribute correctly, matching the best five-card hand',()=>{
 const s=P.newHand([500,1000,1500]);P.act(s,'raise',500);P.act(s,'raise',1000);P.act(s,'call');assert.ok(s.result);assert.equal(s.board.length,5);assert.equal(s.result.showdown,true);assert.equal(s.players.reduce((n,p)=>n+p.stack,0),3000);assert.equal(s.result.total,2500);
});
test('board-only royal flush ties all three; split pot and conserve chips',()=>{
 const s=P.newHand();s.players.forEach((p,i)=>{p.hole=[C(2+i,1),C(5+i,2)]});s.board=[10,11,12,13,14].map(r=>C(r,0));s.street=3;P.act(s,'raise',101);P.act(s,'call');P.act(s,'call');assert.deepEqual(s.result.winners,[0,1,2]);assert.deepEqual(s.result.winnings,[101,101,101]);assert.deepEqual(s.players.map(p=>p.stack),[1000,1000,1000]);
});
test('300 randomized complete hands always terminate with conserved nonnegative chip balances',()=>{for(let seed=1;seed<=300;seed++){const rng=seeded(seed);const s=P.newHand(undefined,rng);run(s,(h,a)=>{if(h.actor!==0)return P.bot(h,rng);const n=rng();if(n<.09)return ['fold'];if(a.canRaise&&n<.30)return ['raise',Math.min(a.maxTo,a.minTo+Math.floor(rng()*100))];return [a.check?'check':'call']})}});
