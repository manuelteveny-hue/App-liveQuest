/* Grand Horizon — Texas Hold'em amical, jetons de table uniquement. */
(function(global){
 'use strict';
 const IDS=['theo','bernard','marcel'],NAMES=['Théo','Bernard','Marcel'],SUITS=['♠','♥','♣','♦'],RANKS=['2','3','4','5','6','7','8','9','10','V','D','R','A'],STREETS=['Pré-flop','Flop','Turn','River'],START=1000,MIN=10;
 const cards=()=>Array.from({length:52},(_,i)=>i),rank=c=>c%13+2,suit=c=>Math.floor(c/13),label=c=>RANKS[c%13]+SUITS[suit(c)],red=c=>[1,3].includes(suit(c));
 function shuffle(rng=Math.random){const d=cards();for(let i=d.length-1;i>0;i--){const j=Math.min(i,Math.floor(Math.max(0,rng())*(i+1)));[d[i],d[j]]=[d[j],d[i]]}return d}
 function compare(a,b){for(let i=0;i<Math.max(a.length,b.length);i++){const delta=(a[i]||0)-(b[i]||0);if(delta)return Math.sign(delta)}return 0}
 function eval5(cs){
  const rs=cs.map(rank).sort((a,b)=>b-a),count=new Map();for(const r of rs)count.set(r,(count.get(r)||0)+1);
  const groups=[...count].sort((a,b)=>b[1]-a[1]||b[0]-a[0]);const unique=[...new Set(rs)];let straight=0;
  if(unique.length===5){if(unique[0]-unique[4]===4)straight=unique[0];else if(unique.join(',')==='14,5,4,3,2')straight=5}
  const flush=cs.every(c=>suit(c)===suit(cs[0]));let score;
  if(flush&&straight)score=[8,straight];else if(groups[0][1]===4)score=[7,groups[0][0],groups[1][0]];
  else if(groups[0][1]===3&&groups[1][1]===2)score=[6,groups[0][0],groups[1][0]];
  else if(flush)score=[5,...rs];else if(straight)score=[4,straight];else if(groups[0][1]===3)score=[3,groups[0][0],...groups.slice(1).map(g=>g[0]).sort((a,b)=>b-a)];
  else if(groups[0][1]===2&&groups[1][1]===2)score=[2,Math.max(groups[0][0],groups[1][0]),Math.min(groups[0][0],groups[1][0]),groups[2][0]];
  else if(groups[0][1]===2)score=[1,groups[0][0],...groups.slice(1).map(g=>g[0]).sort((a,b)=>b-a)];else score=[0,...rs];
  return {score,cards:cs.slice(),name:score[0]===8&&score[1]===14?'Quinte flush royale':['Carte haute','Paire','Double paire','Brelan','Suite','Couleur','Full','Carré','Quinte flush'][score[0]]};
 }
 function bestHand(cs){if(cs.length<5)return null;let best=null;for(let a=0;a<cs.length-4;a++)for(let b=a+1;b<cs.length-3;b++)for(let c=b+1;c<cs.length-2;c++)for(let d=c+1;d<cs.length-1;d++)for(let e=d+1;e<cs.length;e++){const h=eval5([cs[a],cs[b],cs[c],cs[d],cs[e]]);if(!best||compare(h.score,best.score)>0)best=h}return best}
 const live=s=>s.players.map((p,i)=>!p.folded?i:-1).filter(i=>i>=0),eligible=s=>live(s).filter(i=>s.players[i].stack>0),pot=s=>s.players.reduce((n,p)=>n+p.contributed,0);
 function newHand(stacks=[START,START,START],rng=Math.random){
  if(stacks.length!==3||stacks.some(x=>!Number.isInteger(x)||x<=0))stacks=[START,START,START];
  const deck=shuffle(rng),s={deck,players:IDS.map((id,i)=>({id,name:NAMES[i],stack:stacks[i],hole:[],streetBet:0,contributed:0,folded:false,last:''})),board:[],burned:[],dealOrder:[],street:0,actor:0,bet:0,minRaise:MIN,pending:[0,1,2],acted:[],log:[],result:null};
  for(let n=0;n<2;n++)for(const i of [2,0,1]){s.players[i].hole.push(deck.pop());s.dealOrder.push(i)}return s;
 }
 function legal(s){if(s.result||s.actor==null)return null;const p=s.players[s.actor],toCall=Math.max(0,s.bet-p.streetBet),maxTo=p.streetBet+p.stack,fullMin=s.bet?s.bet+s.minRaise:MIN;const canRaise=!s.acted.includes(s.actor)&&maxTo>s.bet&&eligible(s).some(i=>i!==s.actor);return {check:toCall===0,call:Math.min(toCall,p.stack),owed:toCall,canRaise,minTo:Math.min(fullMin,maxTo),maxTo,fullMin,fold:true}}
 function pay(p,n){p.stack-=n;p.streetBet+=n;p.contributed+=n}
 function addLog(s,i,action,n=0){const p=s.players[i];p.last=action+(n?' '+n:'');s.log.push(`${p.name} : ${p.last}`)}
 function after(s,actor){
  if(live(s).length===1){settle(s,false);return}
  const possible=eligible(s);s.pending=[...new Set(s.pending)].filter(i=>possible.includes(i));
  if(possible.length===1&&s.players[possible[0]].streetBet>=s.bet)s.pending=[];
  if(s.pending.length){for(let k=1;k<=3;k++){const i=(actor+k)%3;if(s.pending.includes(i)){s.actor=i;return}}}
  advanceStreet(s);
 }
 function advanceStreet(s){
  if(s.street===3){settle(s,true);return}
  s.street++;s.burned.push(s.deck.pop());const n=s.street===1?3:1;for(let i=0;i<n;i++)s.board.push(s.deck.pop());
  s.bet=0;s.minRaise=MIN;s.acted=[];for(const p of s.players){p.streetBet=0;p.last=''}s.pending=eligible(s);s.log.push(STREETS[s.street]);
  if(s.pending.length<2){advanceStreet(s);return}s.actor=s.pending[0];
 }
 function act(s,type,amount){const a=legal(s);if(!a)return false;const i=s.actor,p=s.players[i];
  if(type==='check'&&!a.check||type==='call'&&!a.call||type==='raise'&&(!a.canRaise||!Number.isInteger(amount)||amount<a.minTo||amount>a.maxTo))return false;
  if(!['check','call','raise','fold'].includes(type))return false;
  s.pending=s.pending.filter(j=>j!==i);if(!s.acted.includes(i))s.acted.push(i);
  if(type==='fold'){p.folded=true;addLog(s,i,'Se couche')}
  else if(type==='check')addLog(s,i,'Check');
  else if(type==='call'){pay(p,a.call);addLog(s,i,p.stack?'Suit':'Tapis',a.call)}
  else {const before=s.bet,raise=amount-before;pay(p,amount-p.streetBet);s.bet=amount;const full=raise>=s.minRaise;if(full){s.minRaise=raise;s.acted=[i];s.pending=eligible(s).filter(j=>j!==i)}else s.pending=[...new Set([...s.pending,...eligible(s).filter(j=>j!==i&&s.players[j].streetBet<s.bet)])];addLog(s,i,p.stack?(before?'Relance à':'Mise'):'Tapis à',amount)}
  after(s,i);return true;
 }
 function settle(s,showdown){const active=live(s),scores={};if(showdown)for(const i of active)scores[i]=bestHand([...s.players[i].hole,...s.board]);
  const winnings=[0,0,0],refunds=[0,0,0],total=pot(s),winners=new Set();const levels=[...new Set(s.players.map(p=>p.contributed).filter(x=>x>0))].sort((a,b)=>a-b);let prev=0;
  function best(allowed){if(!showdown)return allowed.slice(0,1);let top=[];for(const i of allowed){if(!top.length||compare(scores[i].score,scores[top[0]].score)>0)top=[i];else if(compare(scores[i].score,scores[top[0]].score)===0)top.push(i)}return top}
  for(const level of levels){const contributors=s.players.map((p,i)=>p.contributed>=level?i:-1).filter(i=>i>=0),each=level-prev,value=each*contributors.length;prev=level;
   if(contributors.length===1){refunds[contributors[0]]+=value;continue}const allowed=contributors.filter(i=>active.includes(i));if(!allowed.length){for(const i of contributors)refunds[i]+=each;continue}const w=best(allowed);for(const [n,i] of w.entries()){winners.add(i);winnings[i]+=Math.floor(value/w.length)+(n<value%w.length?1:0)}
  }
  if(!winners.size)for(const i of best(active))winners.add(i);for(let i=0;i<3;i++)s.players[i].stack+=winnings[i]+refunds[i];
  s.result={showdown,winners:[...winners],scores,winnings,refunds,total};s.actor=null;s.pending=[];
 }
 function bot(s,rng=Math.random){const a=legal(s);if(!a||s.actor===0)return null;const p=s.players[s.actor],rs=p.hole.map(rank);let strength;
  if(s.board.length){const h=bestHand([...p.hole,...s.board]);strength=h.score[0]>=3?.87:h.score[0]===2?.70:h.score[0]===1?.49:.20+Math.max(...rs)/100;}
  else strength=rs[0]===rs[1]?.55+rs[0]/42:.16+(rs[0]+rs[1])/56+(suit(p.hole[0])===suit(p.hole[1])?.07:0);
  const roll=rng(),pressure=a.call/Math.max(1,pot(s)+a.call);
  if(a.owed&&strength+roll*.23<pressure+.20)return ['fold'];
  if(a.canRaise&&roll<(.05+strength*.19)&&strength>.40){const target=Math.min(a.maxTo,Math.max(a.minTo,s.bet+Math.max(MIN,Math.floor(pot(s)*.35/10)*10)));return ['raise',target]}
  return [a.check?'check':'call'];
 }
 global.LiveQuestPoker463=Object.freeze({IDS,NAMES,SUITS,RANKS,STREETS,START,MIN,shuffle,label,rank,suit,red,eval5,bestHand,compare,newHand,legal,act,bot,pot});if(typeof module!=='undefined'&&module.exports)module.exports=global.LiveQuestPoker463;
})(typeof window==='undefined'?globalThis:window);
