/* Référentiel officiel de l'univers du Petit Pêcheur (V450).
 * Saint-Célestin désigne l'île principale, sa maison, son village, son port,
 * les trois premiers concours et les eaux de pêche habituelles.
 * L'Anse Blanche est une expédition distincte (la première carte au trésor).
 * Santa Azul est la destination de la croisière du Grand Horizon.
 * Ne jamais substituer le nom d'une aventure au nom de l'île principale.
 */
(function (global) {
  'use strict';
  const name='Saint-Célestin';
  const world=Object.freeze({
    homeIsland:Object.freeze({name,portName:'Port de '+name,radioName:'Radio '+name+' FM',watersName:'Eaux de '+name}),
    firstAdventure:Object.freeze({name:'Le trésor de l’Anse Blanche',place:'Anse Blanche'}),
    cruise:Object.freeze({ship:'Grand Horizon',destination:'Santa Azul'}),
    boat:Object.freeze({name:'Luigi'})
  });
  global.LiveQuestWorld=world;
  if(typeof module!=='undefined'&&module.exports)module.exports=world;
})(typeof globalThis!=='undefined'?globalThis:this);
