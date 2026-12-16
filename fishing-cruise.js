/* Santa Azul: isolated cruise domain, host integration required. */
(function(root){
"use strict";
const PRICE=4800;
const places=Object.freeze([
["pool","Piscine", [1,3]],["cabin","Cabine",[1,2,3]],["restaurant","Restaurant panoramique",[1,3]],["casino","Casino",[1,3]],["bridge","Passerelle",[1,3]],["stars","Pont des étoiles",[1,3]],["waterpark","Aqua Azul",[2]],["funfair","Parc d’attractions",[2]],["village","Village",[2]],["beach","Plage secrète",[2]],["plant","Centrale de déchets",[2]]
]);
const games=Object.freeze({slide:"waterpark",dive:"pool",bumper:"funfair",balloons:"funfair",poker:"casino",tubes:"waterpark",helm:"bridge",snorkel:"beach",karaoke:"restaurant"});
const souvenirs=Object.freeze(["maquette","peluche","coquillage","photo","chemise","carte-postale","diplome"]);
function initial(){return {version:1,phase:"locked",seaSeconds:0,day:0,place:null,eco:0,souvenirs:[],scores:{}};}
function step(state,event){
const s=JSON.parse(JSON.stringify(state)), e=event||{};
switch(e.type){
case "SEA_TICK":
 if(s.phase==="locked"&&e.questComplete&&e.returnedHome&&Number.isFinite(e.seconds)&&e.seconds>0){s.seaSeconds+=e.seconds;if(s.seaSeconds>=420)s.phase="offer";}
 break;
case "CALL_ACCEPTED": if(s.phase==="offer")s.phase="shop";break;
case "PURCHASE": if(s.phase==="shop"&&e.paid===PRICE)s.phase="tickets";break;
case "DEPART": if(s.phase==="tickets"&&e.atHome&&e.confirmed)s.phase="luggage";break;
case "CONTINUE":
 if(s.phase==="luggage")s.phase="harbor";
 else if(s.phase==="harbor")s.phase="boarding";
 else if(s.phase==="boarding"){s.phase="cruise";s.day=1;s.place="cabin";}
 else if(s.phase==="arrival"){s.phase="cruise";s.day=2;s.place="village";}
 else if(s.phase==="return"){s.phase="complete";s.place=null;}
 break;
case "VISIT": if(s.phase==="cruise"&&places.some(p=>p[0]===e.place&&p[2].includes(s.day))&&(e.place!=="plant"||s.eco>=1))s.place=e.place;break;
case "REST": if(s.phase==="cruise"&&s.place==="cabin"){if(s.day===1)s.phase="arrival";else if(s.day===2){s.day=3;}else s.phase="return";}break;
case "ECO": {const route=["village","plant","beach","plant","village"];if(s.phase==="cruise"&&s.day===2&&s.eco<route.length&&s.place===route[s.eco])s.eco++;break;}
case "SCORE": if(s.phase==="cruise"&&Object.hasOwn(games,e.game)&&games[e.game]===s.place&&Number.isFinite(e.score)&&e.score>=0)s.scores[e.game]=Math.max(s.scores[e.game]||0,e.score);break;
case "SOUVENIR": if(s.phase==="cruise"&&souvenirs.includes(e.item)&&!s.souvenirs.includes(e.item))s.souvenirs.push(e.item);break;
}
return s;
}
function active(s){return ["luggage","harbor","boarding","cruise","arrival","return"].includes(s.phase);}
root.SantaAzul=Object.freeze({PRICE,places,games,souvenirs,initial,step,active});
})(typeof globalThis!=="undefined"?globalThis:window);
