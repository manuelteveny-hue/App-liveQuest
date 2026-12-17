/* Le Petit Pêcheur — Une parenthèse en mer (V437).
   V449 — unified narrative frame and cleaner conversation.
   Independent state machine; the host supplies the real save and economy.
   Test state is deliberately never attached to the persistent fishing save. */
(function (global) {
  'use strict';
  const WORLD=global.LiveQuestWorld||(typeof module!=='undefined'&&module.exports?require('./fishing-world.js'):null);
  const POKER=global.LiveQuestPoker463||(typeof module!=='undefined'&&module.exports?require('./fishing-poker-463.js'):null);
  const BOARDING_END463=4600,DEPARTURE_END463=11000;
  const HOME=WORLD.homeIsland.name,DEST=WORLD.cruise.destination;
  const ARRIVAL_MS458=6500;
  const PRICE=4800, STAGES=['locked','offer','tickets','packing','port','boarding','ship','approach','island','returnShip','returnPort','home','done'];
  const newState=()=>({version:1,stage:'locked',seaSeconds:0,delay:300+Math.floor(Math.random()*301),day:1,visits:[],memories:[],wins:[],waste:[],eco:false,bridgeInvited:false,location:'cabin'});
  function normalize(s) {
    if(!s||typeof s!=='object')return newState();
    if(!STAGES.includes(s.stage))s.stage='locked';
    if(!Number.isFinite(s.delay)||s.delay<300||s.delay>600)s.delay=300+Math.floor(Math.random()*301);
    s.seaSeconds=Math.max(0,Number(s.seaSeconds)||0);
    for(const k of ['visits','memories','wins','waste'])s[k]=Array.isArray(s[k])?[...new Set(s[k].filter(v=>typeof v==='string'))]:[];
    s.day=s.stage==='island'||s.stage==='approach'?2:['returnShip','returnPort','home','done'].includes(s.stage)?3:1;
    s.eco=!!s.eco;
    // Existing saves that have already boarded the bridge keep their access.
    s.bridgeInvited=!!s.bridgeInvited||s.visits.includes('bridge')||s.location==='bridge';
    return s;
  }
  const active=s=>STAGES.indexOf(s.stage)>=STAGES.indexOf('packing')&&s.stage!=='done';
  const eligible=(s,treasure)=>!!treasure&&s.stage==='locked';
  function tick(s,dt,treasure){if(!eligible(s,treasure))return false;s.seaSeconds=Math.min(s.delay,s.seaSeconds+Math.max(0,Math.min(dt,1)));return s.seaSeconds>=s.delay}
  function offer(s,treasure){if(!eligible(s,treasure)||s.seaSeconds<s.delay)return false;s.stage='offer';return true}
  function purchase(s,coins,treasure){if(!treasure||s.stage!=='offer'||!Number.isFinite(coins)||coins<PRICE)return null;s.stage='tickets';return coins-PRICE}
  // Detached test ticket mimics the real purchase without touching the real wallet or unlock.
  const testOffer=()=>Object.assign(newState(),{stage:'offer'});
  function purchaseTest(s){return purchase(s,PRICE,true)===0}
  function advance(s){
    const transitions={tickets:'packing',packing:'port',port:'boarding',boarding:'ship',ship:'approach',approach:'island',island:'returnShip',returnShip:'returnPort',returnPort:'home',home:'done'};
    if(!transitions[s.stage])return false;
    if(s.stage==='ship'||s.stage==='returnShip')add(s,'visits',ship[s.location]?s.location:'cabin');
    s.stage=transitions[s.stage];s.location=s.stage==='ship'?'cabin':s.stage==='island'?'village':s.stage==='returnShip'?'stars':s.location;normalize(s);if(s.stage==='ship'||s.stage==='returnShip')add(s,'visits',s.location);return true;
  }
  function add(s,k,v){if(!s[k].includes(v))s[k].push(v)}
  const ship={
    cabin:{name:'La cabine',desc:'Théo et son épouse déposent leurs valises dans leur suite face à l’océan, puis découvrent le plan du Grand Horizon.',speaker:'Son épouse',line:'On a enfin les pieds à bord ! On pose les valises et on va explorer ? Trois jours rien que tous les deux.',memory:'Photo de la cabine'},
    pool:{name:'La piscine',desc:'Le soleil est haut, les transats sont libres et Kevin surveille le plongeoir.',speaker:'Son épouse',line:'J’ai pris nos maillots ! On se baigne ? Mais laisse-moi gagner une fois au toboggan…',games:['slide','dive']},
    restaurant:{name:'Restaurant panoramique',desc:'Un dîner en amoureux face à l’océan. Le commandant vient saluer les passagers et s’arrête à leur table.',speaker:'Commandant',line:'Bonsoir à tous les deux ! Je suis le commandant du Grand Horizon. Vous passez un agréable séjour ?',games:['karaoke'],memory:'Photo du dîner'},
    casino:{name:'Le casino',desc:'Son épouse préfère profiter du paquebot. Théo retrouve Marcel au casino pour des parties amicales, sans mise de pièces.',speaker:'Marcel',line:'Je te préviens, Théo, ma stratégie est irréprochable. C’est la chance qui manque.',games:['poker']},
    bridge:{name:'Passerelle',desc:'Invités par le commandant, les amoureux découvrent la salle de navigation et son immense vue panoramique.',speaker:'Commandant',line:'Bienvenue à la passerelle ! Théo, vous connaissez la mer. Ça vous dirait de prendre la barre un instant ?',games:['steer'],memory:'Maquette du Grand Horizon'},
    stars:{name:'Pont extérieur',desc:'Au pont arrière, la vue plonge sur le sillage du Grand Horizon et le jacuzzi bouillonne.',speaker:'Son épouse',line:'Regarde… On devrait prendre le temps de faire ça plus souvent.',memory:'Photo sous les étoiles'}
  };
  // The couple can explore freely; only the crew-only bridge needs an invitation.
  const canVisit=(s,id)=>s.stage==='island'?!!island[id]:!!ship[id]&&(id!=='bridge'||s.bridgeInvited);
  function visitLocation(s,id){
    if(!['ship','returnShip','island'].includes(s.stage)||!canVisit(s,id))return false;
    if(s.stage!=='island'&&ship[s.location])add(s,'visits',s.location);
    s.location=id;add(s,'visits',id);
    if(s.stage!=='island'&&id==='restaurant')s.bridgeInvited=true;
    return true;
  }
  const island={
    aqua:{name:'Aqua Azul',desc:'Toboggans, eau turquoise et une course de bouées dans le lagon.',speaker:'Kevin',line:'Le dernier à la ligne d’arrivée paye les jus de fruits !',games:['slide','race']},
    park:{name:'Parc d’attractions',desc:'Les néons s’allument et les attractions tournent près de la grande roue.',speaker:'Gérard',line:'Je suis imbattable aux autos tamponneuses. C’est un fait scientifique.',games:['cars','balloons'],memory:'Peluche de Santa Azul'},
    village:{name:'Village de Santa Azul',desc:'Une place animée, des façades colorées et le petit commerce de Don Emilio.',speaker:'Don Emilio',line:'Bienvenue à Santa Azul ! Emportez un souvenir de notre île, et pas nos poissons, s’il vous plaît.',memory:'Chemise hawaïenne',extra:'Carte postale de Santa Azul'},
    beach:{name:'Plage secrète',desc:'À l’écart du village, un petit chemin descend vers une crique et des fonds marins clairs.',speaker:'Son épouse',line:'On a trouvé notre coin de paradis. Viens, on va explorer un peu.',games:['snorkel'],memory:'Coquillage de la crique'},
    waste:{name:'Centrale de déchets',desc:'Une zone polluée borde la centrale. Des déchets se sont échappés vers la plage.',speaker:'Don Emilio',line:'Merci de nous aider. Une île magnifique, ça se protège ensemble.'}
  };
  const pokerActors459={"bernard":"<svg viewBox=\"0 0 120 160\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M37 99Q25 102 25 119L30 143H49L55 120H68L76 143H94L96 118Q91 100 79 99Z\" fill=\"#334656\" stroke=\"#293540\" stroke-width=\"2\"/><path d=\"M30 142H49L51 149Q35 154 21 149L21 146Z M76 142H94L102 147Q104 153 85 152L76 150Z\" fill=\"#342b27\"/><g transform=\"translate(7 0) scale(1.1)\"><path d=\"M7 96Q10 79 25 75L38 69L58 69L71 75Q86 80 89 96Z\" fill=\"#ac5145\" stroke=\"#493b36\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 60L37 72Q48 83 59 72L57 60Z\" fill=\"#e0a57b\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 60L38 68Q47 75 58 68L57 60Z\" fill=\"#b97553\" stroke=\"none\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27 42Q21 39 21 46Q21 55 29 55M67 42Q75 38 75 47Q73 55 67 55\" fill=\"#e0a57b\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28 30Q31 18 48 18Q65 18 69 31L68 49Q66 61 57 66Q48 72 39 66Q29 62 27 49Z\" fill=\"#e0a57b\" stroke=\"#493b36\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M62 30Q70 37 67 50Q65 61 57 66Q51 69 47 68Q60 61 61 50Z\" fill=\"#b97553\" stroke=\"none\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 40Q20 25 31 16Q38 11 47 15L54 11L66 18Q75 25 69 43L63 31L54 27L44 30L34 27L30 42Z\" fill=\"#76503a\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 20Q44 14 55 19\" fill=\"none\" stroke=\"#8a6652\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 39Q38 37 43 39M53 39Q58 37 62 39\" fill=\"none\" stroke=\"#493b36\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"39\" cy=\"44\" rx=\"2.1\" ry=\"2.7\" fill=\"#3c342f\"/><ellipse cx=\"57\" cy=\"44\" rx=\"2.1\" ry=\"2.7\" fill=\"#3c342f\"/><path d=\"M48 43L45 51Q48 53 51 51\" fill=\"none\" stroke=\"#a56e50\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M41 58Q48 63 55 58\" fill=\"none\" stroke=\"#493b36\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M36 74Q48 84 60 74\" fill=\"none\" stroke=\"#f2d6b2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M23 27Q25 12 48 10Q66 10 72 27L68 32L28 32Z\" fill=\"#e5c581\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20 30Q46 25 72 29L79 33H23Z\" fill=\"#b88e51\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M36 72L48 92L60 72L48 79Z\" fill=\"#f4e3bf\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 80L40 76L40 85L48 82L56 85L56 76Z\" fill=\"#354f61\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"70\" cy=\"83\" rx=\"7\" ry=\"7\" fill=\"#e8c270\"/><path d=\"M67 83L69 85L73 80\" fill=\"none\" stroke=\"#80542e\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M24 79Q12 85 17 102L36 113L43 102L32 92M96 79Q108 85 103 102L84 113L77 102L88 92\" fill=\"#ac5145\" stroke=\"#493b36\" stroke-width=\"2\" stroke-linejoin=\"round\"/><ellipse cx=\"42\" cy=\"106\" rx=\"8\" ry=\"5.5\" fill=\"#e0a57b\" stroke=\"#493b36\" stroke-width=\"1.5\"/><ellipse cx=\"78\" cy=\"106\" rx=\"8\" ry=\"5.5\" fill=\"#e0a57b\" stroke=\"#493b36\" stroke-width=\"1.5\"/></svg>","marcel":"<svg viewBox=\"0 0 120 160\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M37 99Q25 102 25 119L30 143H49L55 120H68L76 143H94L96 118Q91 100 79 99Z\" fill=\"#334656\" stroke=\"#293540\" stroke-width=\"2\"/><path d=\"M30 142H49L51 149Q35 154 21 149L21 146Z M76 142H94L102 147Q104 153 85 152L76 150Z\" fill=\"#342b27\"/><g transform=\"translate(7 0) scale(1.1)\"><path d=\"M7 96Q10 79 25 75L38 69L58 69L71 75Q86 80 89 96Z\" fill=\"#7b8490\" stroke=\"#493b36\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 60L37 72Q48 83 59 72L57 60Z\" fill=\"#cfaa86\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 60L38 68Q47 75 58 68L57 60Z\" fill=\"#ac8063\" stroke=\"none\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27 42Q21 39 21 46Q21 55 29 55M67 42Q75 38 75 47Q73 55 67 55\" fill=\"#cfaa86\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28 30Q31 18 48 18Q65 18 69 31L68 49Q66 61 57 66Q48 72 39 66Q29 62 27 49Z\" fill=\"#cfaa86\" stroke=\"#493b36\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M62 30Q70 37 67 50Q65 61 57 66Q51 69 47 68Q60 61 61 50Z\" fill=\"#ac8063\" stroke=\"none\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 40Q20 25 31 16Q38 11 47 15L54 11L66 18Q75 25 69 43L63 31L54 27L44 30L34 27L30 42Z\" fill=\"#d2c9bb\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 20Q44 14 55 19\" fill=\"none\" stroke=\"#8a6652\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 39Q38 37 43 39M53 39Q58 37 62 39\" fill=\"none\" stroke=\"#493b36\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"39\" cy=\"44\" rx=\"2.1\" ry=\"2.7\" fill=\"#3c342f\"/><ellipse cx=\"57\" cy=\"44\" rx=\"2.1\" ry=\"2.7\" fill=\"#3c342f\"/><path d=\"M48 43L45 51Q48 53 51 51\" fill=\"none\" stroke=\"#a56e50\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M41 58Q48 63 55 58\" fill=\"none\" stroke=\"#493b36\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"30\" y=\"39\" width=\"17\" height=\"11\" rx=\"4\" fill=\"none\" stroke=\"#77675e\" stroke-width=\"1.7\"/><rect x=\"49\" y=\"39\" width=\"17\" height=\"11\" rx=\"4\" fill=\"none\" stroke=\"#77675e\" stroke-width=\"1.7\"/><path d=\"M47 43H49M30 42L26 40M66 42L70 40\" fill=\"none\" stroke=\"#77675e\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M36 74Q48 84 60 74\" fill=\"none\" stroke=\"#f2d6b2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 51L35 53M63 51L60 53M34 59L39 61M62 59L57 61\" fill=\"none\" stroke=\"#9d7866\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M30 73L48 88L66 73L61 94H35Z\" fill=\"#c6bdab\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M24 79Q12 85 17 102L36 113L43 102L32 92M96 79Q108 85 103 102L84 113L77 102L88 92\" fill=\"#7b8490\" stroke=\"#493b36\" stroke-width=\"2\" stroke-linejoin=\"round\"/><ellipse cx=\"42\" cy=\"106\" rx=\"8\" ry=\"5.5\" fill=\"#cfaa86\" stroke=\"#493b36\" stroke-width=\"1.5\"/><ellipse cx=\"78\" cy=\"106\" rx=\"8\" ry=\"5.5\" fill=\"#cfaa86\" stroke=\"#493b36\" stroke-width=\"1.5\"/></svg>","dealer":"<svg viewBox=\"0 0 120 160\" aria-hidden=\"true\" focusable=\"false\"><g transform=\"translate(7 0) scale(1.1)\"><path d=\"M7 96Q10 79 25 75L38 69L58 69L71 75Q86 80 89 96Z\" fill=\"#192d3e\" stroke=\"#493b36\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 60L37 72Q48 83 59 72L57 60Z\" fill=\"#ddb092\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M38 60L38 68Q47 75 58 68L57 60Z\" fill=\"#b77e67\" stroke=\"none\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27 42Q21 39 21 46Q21 55 29 55M67 42Q75 38 75 47Q73 55 67 55\" fill=\"#ddb092\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28 30Q31 18 48 18Q65 18 69 31L68 49Q66 61 57 66Q48 72 39 66Q29 62 27 49Z\" fill=\"#ddb092\" stroke=\"#493b36\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M62 30Q70 37 67 50Q65 61 57 66Q51 69 47 68Q60 61 61 50Z\" fill=\"#b77e67\" stroke=\"none\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 40L24 27Q25 12 48 12Q72 12 72 29L67 42L63 30Q51 31 42 21Q36 32 30 32L29 42Z\" fill=\"#44352f\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 20Q44 14 55 19\" fill=\"none\" stroke=\"#8a6652\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 39Q38 37 43 39M53 39Q58 37 62 39\" fill=\"none\" stroke=\"#493b36\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"39\" cy=\"44\" rx=\"2.1\" ry=\"2.7\" fill=\"#3c342f\"/><ellipse cx=\"57\" cy=\"44\" rx=\"2.1\" ry=\"2.7\" fill=\"#3c342f\"/><path d=\"M48 43L45 51Q48 53 51 51\" fill=\"none\" stroke=\"#a56e50\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M41 58Q48 63 55 58\" fill=\"none\" stroke=\"#493b36\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"30\" y=\"39\" width=\"17\" height=\"11\" rx=\"4\" fill=\"none\" stroke=\"#34414a\" stroke-width=\"1.7\"/><rect x=\"49\" y=\"39\" width=\"17\" height=\"11\" rx=\"4\" fill=\"none\" stroke=\"#34414a\" stroke-width=\"1.7\"/><path d=\"M47 43H49M30 42L26 40M66 42L70 40\" fill=\"none\" stroke=\"#34414a\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M36 72L48 92L60 72L54 73L48 80L42 73Z\" fill=\"#eee5d7\" stroke=\"#493b36\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M46 80L50 80L53 94H43Z\" fill=\"#172431\" stroke=\"#493b36\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M24 79Q12 85 17 102L36 113L43 102L32 92M96 79Q108 85 103 102L84 113L77 102L88 92\" fill=\"#eae2d4\" stroke=\"#493b36\" stroke-width=\"2\" stroke-linejoin=\"round\"/><ellipse cx=\"42\" cy=\"106\" rx=\"8\" ry=\"5.5\" fill=\"#ddb092\" stroke=\"#493b36\" stroke-width=\"1.5\"/><ellipse cx=\"78\" cy=\"106\" rx=\"8\" ry=\"5.5\" fill=\"#ddb092\" stroke=\"#493b36\" stroke-width=\"1.5\"/></svg>"};
  const games={
    slide:{name:'Toboggan',kind:'timing',text:'Appuie dans la zone turquoise à chaque virage. Trois bons passages.'},
    dive:{name:'Plongeon',kind:'timing',text:'Saute au bon moment, puis réussis deux impulsions pour entrer proprement dans l’eau.'},
    cars:{name:'Autos tamponneuses',kind:'lane',text:'Change de voie pour éviter les voitures et atteindre les fanions.'},
    balloons:{name:'Tir aux ballons',kind:'targets',text:'Éclate les six ballons jaunes. Évite les bleus !'},
    poker:{name:'Texas Hold’em',kind:'poker',text:'Trois joueurs, un paquet de 52 cartes. Les jetons de table sont fictifs et indépendants de tes pièces.'},
    race:{name:'Course de bouées',kind:'race',text:'Alterne gauche et droite pour propulser ta bouée jusqu’à l’arrivée.'},
    steer:{name:'Piloter le paquebot',kind:'lane',text:'Passe par les portes indiquées. Le commandant t’observe, un peu inquiet.'},
    snorkel:{name:'Plongée',kind:'targets',text:'Repère six coquillages dorés parmi les rochers. Ne touche pas les coraux.'},
    karaoke:{name:'Karaoké',kind:'sequence',text:'Mémorise et reproduis les notes qui s’affichent. Trois refrains !'}
  };
  const stageScenes={
    port:[WORLD.homeIsland.portName,'Son épouse','Mais Théo… il est immense, ce bateau ! On dirait un immeuble !','Monter à bord'],
    boarding:['Le Grand Horizon','Commandant','Bienvenue à bord ! Trois jours de détente, cap sur Santa Azul.','Découvrir le paquebot'],
    approach:['Santa Azul à l’horizon','Son épouse','Regarde cette île ! L’eau est tellement bleue qu’on dirait un tableau.','Débarquer sur l’île'],
    returnPort:['Retour à '+HOME,'Théo','Trois jours… et aucune sardine à vendre. Ça fait du bien.','Rentrer à la maison']
  };
  // The cutaway is intentionally an accessible overview of multiple decks.
  const shipMap444={
    bridge:{label:'Passerelle',x:219,y:96,side:'right'},pool:{label:'Piscine',x:220,y:182,side:'left'},
    restaurant:{label:'Restaurant',x:184,y:284,side:'left'},casino:{label:'Casino',x:256,y:299,side:'right'},
    cabin:{label:'La cabine',x:184,y:376,side:'left'},stars:{label:'Pont extérieur',x:220,y:461,side:'right'}
  };
  // Coordinates from the supplied 1080 × 1560 vector plan (not the legacy canvas).
  const shipMap446={
    bridge:{label:'Passerelle',x:540,y:372,side:'right',zone:[300,320,480,100]},
    pool:{label:'Piscine',x:540,y:576,side:'left',zone:[370,438,340,276]},
    restaurant:{label:'Restaurant',x:455,y:966,side:'left',zone:[386,878,150,176]},
    casino:{label:'Casino',x:625,y:966,side:'right',zone:[544,878,150,176]},
    cabin:{label:'La cabine',x:455,y:1176,side:'left',zone:[386,1080,152,200]},
    stars:{label:'Pont extérieur',x:540,y:1368,side:'right',zone:[386,1302,308,144]}
  };
  let water444=null;
  function waterTexture444(){
    if(water444)return water444;
    const texture=document.createElement('canvas');texture.width=440;texture.height=465;
    if(typeof texture.toDataURL!=='function')return null;
    const c=texture.getContext('2d');if(!c)return null;
    let seed=23;const rng=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
    // Tileable aerial water: the original fine ripples with wider, softer caustics.
    // Paint each ripple across the right/bottom tile edge so the texture stays continuous.
    const wrap=(x,y,w,draw)=>{
      for(const dx of [-440,0,440])for(const dy of [-465,0,465]){
        const a=x+dx,b=y+dy;if(a+w>=-20&&a<=460&&b>=-30&&b<=495)draw(a,b);
      }
    };
    for(let i=0;i<95;i++){
      const x=rng()*440,y=rng()*465,w=35+rng()*75,h=4+rng()*9;
      wrap(x,y,w,(a,b)=>{c.strokeStyle=i%4===0?'#147da82d':'#d7ffff30';c.lineWidth=2.2;
        c.beginPath();c.moveTo(a,b);c.bezierCurveTo(a+w*.22,b-h,a+w*.55,b+h,a+w*.8,b-h*.2);c.quadraticCurveTo(a+w*.9,b-h*.6,a+w,b);c.stroke();
        c.strokeStyle='#e2ffff17';c.lineWidth=1;c.beginPath();c.moveTo(a+w*.14,b+5);c.bezierCurveTo(a+w*.38,b-h+6,a+w*.68,b+h+4,a+w*.92,b+3);c.stroke();
      });
    }
    for(let i=0;i<620;i++){
      const x=rng()*440,y=rng()*465,w=8+rng()*38,h=1.5+rng()*2.5;
      c.strokeStyle=i%4===0?'#087fba32':'#e6ffff4d';c.lineWidth=.65+rng()*1.1;
      wrap(x,y,w,(a,b)=>{c.beginPath();c.moveTo(a,b);c.bezierCurveTo(a+w*.28,b-h,a+w*.68,b+h,a+w,b-1);c.stroke()});
    }
    water444='url("'+texture.toDataURL()+'")';return water444;
  }
  function drawCruiseLogo444(canvas){
    const c=canvas.getContext('2d');if(!c)return;const resolution=canvas.width/480||1;c.setTransform(resolution,0,0,resolution,0,0);
    const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    const P=(points,col)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()};
    P([[3,53],[103,53],[91,67],[20,67]],'#15354f');P([[5,53],[103,53],[94,58],[11,58]],'#f2eee0');
    R(20,29,70,23,'#f8f5e8');R(27,19,55,12,'#fcf8e9');R(41,12,28,9,'#faf7e9');
    R(43,4,12,9,'#447a90');R(42,4,14,3,'#c9886e');
    for(let row=0;row<3;row++)for(let i=0;i<10;i++)R(24+i*6,33+row*6,4,3,'#4c849c');
    R(30,22,48,4,'#538aa1');for(let i=0;i<5;i++)R(4+i*21,70,17,2,'#74cbd4');
  }
  function drawShipMap444(canvas,selected){
    const c=canvas.getContext('2d');if(!c)return;const resolution=canvas.width/480||1;c.setTransform(resolution,0,0,resolution,0,0);c.clearRect(0,0,440,530);
    const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    const rr=(x,y,w,h,rad,col,stroke)=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,rad);else c.rect(x,y,w,h);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}};
    const o=(x,y,rx,ry,col)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill()};
    const p=(pts,col)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()};
    const hull=()=>{c.beginPath();c.moveTo(220,13);c.bezierCurveTo(195,34,168,75,155,121);c.bezierCurveTo(149,144,147,180,147,220);c.lineTo(150,454);c.bezierCurveTo(150,481,155,505,174,513);c.quadraticCurveTo(220,526,266,513);c.bezierCurveTo(285,505,290,481,290,454);c.lineTo(293,220);c.bezierCurveTo(293,180,291,144,285,121);c.bezierCurveTo(272,75,245,34,220,13);c.closePath()};
    for(let i=0;i<17;i++){c.strokeStyle='rgba(231,255,255,'+(.26-i*.011)+')';c.lineWidth=1.5;c.beginPath();c.moveTo(151-i*2.7,398+i*3);c.bezierCurveTo(151-i*3,450,143-i*4,507,89-i*2,530);c.moveTo(289+i*2.7,398+i*3);c.bezierCurveTo(289+i*3,450,297+i*4,507,351+i*2,530);c.stroke()}
    c.save();c.shadowColor='#00577770';c.shadowBlur=15;c.shadowOffsetX=5;c.shadowOffsetY=8;hull();c.fillStyle='#f1faf9';c.fill();c.restore();
    hull();c.strokeStyle='#bdd9df';c.lineWidth=2;c.stroke();
    c.save();hull();c.clip();r(156,36,128,475,'#d1b28a');for(let y=39;y<519;y+=4){r(154,y,132,.6,'#bfa17e');for(let x=162+(y%3)*9;x<282;x+=31)r(x,y,.6,4,'#bc9e78')}c.restore();
    c.save();hull();c.strokeStyle='#fff';c.lineWidth=10;c.stroke();c.restore();
    p([[220,20],[183,60],[169,92],[271,92],[257,60]],'#d5ba95');p([[220,25],[192,57],[181,78],[259,78],[248,57]],'#e6d0ad');
    rr(205,51,30,18,3,'#f1f5ef','#9baeb0');rr(213,46,14,9,3,'#9eb1b0');
    for(let x of [190,242]){o(x,72,5,5,'#7f9093');o(x,72,2,2,'#e9eee7');rr(x-5,80,10,5,1,'#eaf1ec')}
    p([[170,104],[180,85],[260,85],[270,104],[270,117],[170,117]],'#f5fafa');p([[177,101],[185,90],[255,90],[263,101]],'#275a77');p([[181,99],[188,92],[252,92],[259,99]],'#4c9fbb');
    for(let x=189;x<260;x+=10)r(x,91,1.3,9,'#d8edef');rr(180,105,80,9,2,'#dae3e1','#adc0c5');rr(198,107,44,5,1,'#7e99a5');
    rr(168,119,104,17,5,'#edf3f1','#b2c7ca');for(let x of [180,249]){o(x,127,7,7,'#adbfc5');o(x-1,125,6,6,'#fafcf8')}
    r(216,121,3,11,'#80929c');r(208,126,19,2,'#c7d7d9');
    rr(161,140,118,92,7,'#e5e9dd','#c1cfd1');rr(167,144,106,84,5,'#dfc8a9');
    rr(190,146,60,69,12,'#f3f6eb','#a3bec4');rr(194,150,52,61,9,'#1f9fcb');rr(198,153,44,54,7,'#52c9dc');
    for(let i=0;i<12;i++)r(201+(i%4)*4,156+i*4,18,1,'#b8e9eb');
    for(let y of [149,162,175,188,201])for(let x of [172,256]){rr(x,y,11,11,1.5,'#fcfcf6','#b1b9b1');r(x+1.5,y+1.5,8,7,'#529eb6');r(x+1,y+9,9,1,'#849fa4')}
    for(let x of [178,262]){o(x,220,6,6,'#b38659');o(x,219,6,5,'#f1dbab');r(x-4,219,8,1,'#d5a967');o(x,219,1,1,'#917955')}
    for(let y=152;y<170;y+=3)r(238,y,5,1,'#d8f3ed');
    rr(163,235,114,17,5,'#f6faf8','#afc6c8');rr(182,238,23,11,4,'#8daeb9');rr(235,238,23,11,4,'#8daeb9');rr(211,233,18,18,4,'#2b536e');rr(214,235,12,6,2,'#ce735a');r(216,236,8,2,'#f4cb9a');
    rr(161,255,118,81,5,'#e9efed','#c4d2d3');rr(166,260,51,71,3,'#e9d8bd','#bac4c4');rr(223,260,51,71,3,'#bed1d4','#b5c5c6');r(218,258,4,73,'#fafcfa');
    for(let y of [269,286,303,320])for(let x of [178,204]){o(x,y,6,6,'#92785d');o(x,y,5,5,'#f9f7e9');o(x,y,3,3,'#ddc6a5');for(let dx of [-8,6])rr(x+dx,y-2,3,4,1,'#a58a69')}
    rr(225,264,47,63,3,'#395c65');for(let y of [276,296,316]){rr(231,y-6,36,12,6,'#ccaa6b');rr(233,y-5,32,10,5,'#36786a');for(let i=0;i<4;i++)r(240+i*5,y-2,3,4,'#f4e9d6')}
    rr(162,339,116,8,2,'#fafafa','#cfdbd9');rr(161,350,118,83,4,'#f3f4ed','#c3d1d1');rr(166,355,51,73,3,'#eee1c8','#c2b9a5');
    rr(171,360,24,29,2,'#a68a68');rr(173,363,20,23,2,'#faf8ef');r(175,365,7,5,'#e5e4d8');r(184,365,7,5,'#e5e4d8');r(173,375,20,11,'#79aac0');
    rr(199,361,14,19,4,'#c9d8d5');rr(201,364,10,13,3,'#67bcd2');rr(171,392,42,11,2,'#b29a7a');rr(173,394,19,7,2,'#eae8db');rr(196,394,14,7,2,'#eae8db');rr(170,408,43,16,2,'#e8cba3');
    for(let x=174;x<210;x+=13){rr(x,411,9,10,2,'#f6f5e8');r(x+2,413,5,6,'#7bb1bf')}
    r(218,353,4,76,'#fdfdfa');for(let y of [355,374,393,412]){rr(226,y,47,15,2,'#e0cba9','#beb5a4');rr(230,y+2,14,11,1,'#f9f5e9');r(230,y+8,14,4,'#88b3bd');rr(259,y+3,10,8,2,'#eae8de');r(247,y+1,1,14,'#d3bda1');r(249,y+7,5,2,'#9daeb0')}
    rr(161,437,118,61,10,'#f9faf3','#bcced0');rr(167,442,106,52,8,'#ddc29d');
    for(let x of [177,251])for(let y of [447,462,477]){rr(x,y,12,11,2,'#f5f2e7');r(x+2,y+2,8,7,'#6eaec4')}
    o(220,465,20,20,'#f1f1e7');o(220,465,16,16,'#46b8d4');o(220,465,12,12,'#9ae0e3');for(let i=0;i<8;i++){let a=i*Math.PI/4;o(220+Math.cos(a)*10,465+Math.sin(a)*10,1.5,1.5,'#e1f4ee')}
    rr(182,497,76,10,4,'#f6f9f5');rr(188,499,64,5,2,'#91b6c3');
    for(let y=145;y<449;y+=10){rr(153,y,4,6,1,'#729cac');rr(283,y,4,6,1,'#729cac')}
    for(let y=237;y<339;y+=17)for(let x of [150,284]){rr(x,y,6,13,3,'#ef925a');r(x+1,y+3,4,7,'#f2b77f');r(x+2,y+1,2,10,'#ffe2b1')}
    for(let y=348;y<432;y+=12){r(159,y,2,2,'#f8fffb');r(279,y,2,2,'#f8fffb')}
    for(const [id,l] of Object.entries(shipMap444)){const on=id===selected,x=l.x,y=l.y,left=l.side==='left';c.beginPath();c.moveTo(x,y);c.lineTo(left?80:360,y);c.strokeStyle=on?'#f9e7ad':'#e2ffff';c.lineWidth=on?2:1.3;c.stroke();o(x,y,on?9:6,on?9:6,on?'#f0d7a1':'#eefefb');o(x,y,on?4:2.5,on?4:2.5,'#17668d')}
  }
  function createUI({getState,onChange,onReturn,onTestExit,onOpen,frame,panel,root}) {
    let current=null,preview=false,scene=null,game=null,raf=0,view=null,canvas=null,body=null,lastArt=0,sceneArtRevision=-1,boardingElapsed448=0,boardingFrame448=0,arrivalElapsed458=0,arrivalFrame458=0,arrivalButton458=null,poolStarted460=0,boardingStatus463=null;
    const el=(tag,txt,cls)=>{const a=document.createElement(tag);if(txt)a.textContent=txt;if(cls)a.className=cls;return a};
    const button=(txt,fn,cls='')=>{const b=el('button',txt,cls);b.type='button';b.onclick=fn;return b};
    const changed=()=>{if(!preview)onChange(current)};
    const open=({test=false,state=null,activity=null}={})=>{
      if(view)return;
      preview=test;current=state||(!test?getState():null);
      if(!current||!active(current)||['packing','home'].includes(current.stage)||!frame||!panel||!root)return;
      normalize(current);if(['ship','returnShip'].includes(current.stage)&&current.location==='restaurant'&&!current.bridgeInvited){visitLocation(current,'restaurant');changed()}
       game=null;onOpen?.();mount();if(activity==='poker'&&['ship','returnShip'].includes(current.stage)&&current.location==='casino')startGame('poker');else render();
      view.querySelector('h2').focus({preventScroll:true});
      frame.scrollIntoView({block:'start',behavior:'instant'});
    };
    function close(){
      cancelAnimationFrame(raf);raf=0;if(game?.pokerTimer)clearTimeout(game.pokerTimer);game=null;
      view?.remove();body?.remove();view=null;current=null;canvas=null;body=null;poolStarted460=0;
      delete root.dataset.cruise442;delete root.dataset.cruiseCut442;delete root.dataset.cruiseTheme451;root.style?.removeProperty?.('--cruise-water444');
      delete document.documentElement.dataset.cruise447;delete document.documentElement.dataset.cruiseNarration448;delete document.documentElement.dataset.cruiseLight448;document.documentElement.style.removeProperty('--cruise-water447');
      document.removeEventListener('keydown',handleKey,true);
    }
    function handleKey(e){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(game?.id==='poker'){if(game.pokerTimer)clearTimeout(game.pokerTimer);game=null;render();return}if(preview){close();onTestExit?.()}}}
    function mount(){
      // Same upper landscape/quest frame as the treasure expedition. The activity
      // controls occupy the game's existing lower panel, never a floating dialog.
      view=el('section','','fishMap250 cruiseScene442');view.dataset.quest285='crossing';
      view.setAttribute('aria-labelledby','cruiseTitle437');
      body=el('section','','cruiseBody437 cruiseControls442');body.setAttribute('aria-label','Activités de la croisière');
      root.dataset.cruise442='true';
      document.documentElement.dataset.cruise447='true';
      frame.append(view);panel.append(body);
      for(const node of [view,body])for(const event of ['pointerdown','click'])node.addEventListener(event,e=>e.stopPropagation());
      document.addEventListener('keydown',handleKey,true);
    }
    function step(){advance(current);changed();game=null;if(current.stage==='home'){const test=preview;close();onReturn?.(test);return}render()}
    function visit(id){if(!visitLocation(current,id))return;changed();game=null;render();frame.scrollIntoView({block:'start',behavior:'instant'})}
    function collect(id){add(current,'memories',id);changed();render()}
    function render() {
      if(!view||!current)return;
      cancelAnimationFrame(raf);raf=0;lastArt=0;sceneArtRevision=-1;view.replaceChildren();body.replaceChildren();
      const stage=current.stage,places=stage==='island'?island:ship,loc=places[current.location]||Object.values(places)[0];
      const poker=game?.id==='poker',cut=stageScenes[stage],title=cut?cut[0]:poker?'Table de poker':loc.name,aboard=stage==='ship'||stage==='returnShip';
      const previousScene460=scene;
      scene=cut?stage:poker?'poker':(places[current.location]?current.location:Object.keys(places)[0]);
      if(scene==='pool'&&(previousScene460!=='pool'||!poolStarted460))poolStarted460=performance.now();
      root.dataset.cruiseCut442=String(!!cut);document.documentElement.dataset.cruiseNarration448=String(!!cut);document.documentElement.dataset.cruiseLight448=stage==='returnPort'?'dusk':scene==='stars'?'night':'day';
      root.dataset.cruiseTheme451=cut?'travel':scene==='stars'?'night':['restaurant','casino','poker','village'].includes(scene)?'story':stage==='island'?'island':'deck';
      boardingElapsed448=0;boardingFrame448=0;boardingStatus463=null;arrivalElapsed458=0;arrivalFrame458=0;arrivalButton458=null;
      body.hidden=!!cut;
      const header=el('header','','questHeader285 cruiseHead437'),titles=el('div','','cruiseTitles444');
      titles.append(el('small',preview?'APERÇU · CROISIÈRE TEST':'CARNET D’AVENTURES · LE GRAND HORIZON'),el('h2',title));titles.lastChild.id='cruiseTitle437';titles.lastChild.tabIndex=-1;
      header.append(titles,el('span','Jour '+current.day+' / 3','cruiseDay437'));
      if(preview)header.append(button('Quitter le test',()=>{close();onTestExit?.()},'cruiseSmall437'));
      const layout=aboard&&!game?el('div','','cruiseLayout446'):null;
      const detail=el('section','','cruiseDetail446 cruiseStoryFrame449 cruiseExpedition451');
      if(layout){layout.append(detail);view.append(layout)}else view.append(detail);
      detail.append(header);
      const route=el('div','','cruiseRoute444'),track=el('span','','cruiseTrack444'),progress=el('i');
      progress.style.width=(stage==='port'||stage==='boarding'?8:stage==='ship'?42:stage==='approach'?86:stage==='island'?100:stage==='returnShip'?60:100)+'%';
      track.append(progress);route.append(el('span',current.day===3?DEST:HOME),track,el('span',current.day===3?HOME:DEST));
      const overview=el('div','','cruiseOverview451');
      const segments=el('div','','questProgress297 cruiseSteps451');
      segments.setAttribute('aria-label','Jour '+current.day+' sur 3');
      for(let d=1;d<=3;d++){const segment=el('span');segment.dataset.state=d<current.day?'done':d===current.day?'current':'pending';segments.append(segment)}
      overview.append(route,segments);detail.append(overview);
      const artwork=el('div','','questTravel285 cruiseArt437');if(scene==='cabin')artwork.className+=' cruiseCabin452';if(scene==='casino')artwork.className+=' cruiseCasino453';const illustrated456={poker:'cruisePokerScene459',restaurant:'cruiseRestaurant456',bridge:'cruiseBridge456',pool:'cruisePool456',stars:'cruiseStern457',approach:'cruiseIsland458'};if(illustrated456[scene])artwork.className+=' '+illustrated456[scene];canvas=el('canvas');const hd455=['cabin','casino','port','boarding','returnPort','restaurant','bridge','pool','stars','approach','poker'].includes(scene),hd457=scene==='cabin'||scene==='casino'||!!illustrated456[scene];if(hd455)artwork.className+=' cruiseHD455';if(hd457)artwork.className+=' cruiseHD457';canvas.width=hd457?1440:hd455?960:480;canvas.height=canvas.width/2;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',title);
       if(scene==='approach'){const vista=el('img','','cruiseArrivalVista460');vista.src='./fishing-cruise-island-458.jpg';vista.alt='Santa Azul : le quai, le village coloré, la grande roue et les toboggans au bord de l’eau';vista.width=1536;vista.height=768;vista.draggable=false;artwork.append(vista);}
       artwork.append(canvas);
      if(scene==='casino'){
        const hit=button('Poker',()=>startGame('poker'),'cruisePokerHit459');hit.setAttribute('aria-label','Jouer à la table de poker');artwork.append(hit);
      }
      if(poker)renderPokerTable459(artwork,game);
      detail.append(artwork);
      const restaurantAfter=scene==='restaurant'&&current.visits.includes('bridge');
       const conversation=dialogue(poker?'Croupier':cut?cut[1]:restaurantAfter?'Son épouse':loc.speaker,poker?'Texas Hold’em · jetons fictifs. Deux cartes par joueur, puis les cartes communes.':cut?cut[2]:restaurantAfter?'On ne racontera à personne que je t’ai vu piloter un paquebot !':loc.line,true);
       if(scene==='restaurant'&&!restaurantAfter){
         conversation.append(el('b','Théo'),el('p','Oui, merci ! Je suis pêcheur à Saint-Célestin. J’ai moi aussi un petit bateau, mais il est loin d’être aussi grand que le vôtre !'),el('b','Commandant'),el('p','Ah, vous aussi, vous avez un bateau ! Venez, suivez-moi tous les deux. Je vais vous montrer la passerelle et les commandes du paquebot.'));
       }
       detail.append(conversation);
      if(!cut&&!poker)detail.append(el('p',restaurantAfter?'Le couple profite de la vue et reprend tranquillement son dîner.':loc.desc,'cruisePlaceCopy451'));
       if(scene==='restaurant'&&current.bridgeInvited&&!current.visits.includes('bridge')&&!game){detail.append(button('Suivre le commandant',()=>visit('bridge'),'questNext285 cruisePrimary437'));}
      if(cut&&stage==='boarding'){
        const status=el('div','Embarquement en cours…','cruiseBoarding448');status.setAttribute('role','status');detail.append(status);boardingStatus463=status;
      }else if(stage==='approach'){
        const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
        arrivalButton458=button(reduced?cut[3]:'Accostage en cours…',()=>{if(!arrivalButton458.disabled){step();if(view){view.querySelector('h2').focus({preventScroll:true});frame.scrollIntoView({block:'start',behavior:'instant'})}}},'questNext285 cruisePrimary437');
        arrivalButton458.disabled=!reduced;detail.append(arrivalButton458);
      }else if(cut){
        detail.append(button(cut[3],()=>{step();if(view){view.querySelector('h2').focus({preventScroll:true});frame.scrollIntoView({block:'start',behavior:'instant'})}},'questNext285 cruisePrimary437'));
      }else if(game){renderGame();}
      else{
        const actions=el('div','','cruiseActions437 cruiseUpperActions444');
        if(loc.games)for(const id of loc.games)actions.append(button(games[id].name+(current.wins.includes(id)?' ✓':''),()=>startGame(id)));
        if(loc.memory){const saved=current.memories.includes(loc.memory),memory=button(saved?'Souvenir conservé ✓':'Garder un souvenir · '+loc.memory,()=>collect(loc.memory));memory.disabled=saved;actions.append(memory)}
        if(loc.extra&&!current.memories.includes(loc.extra))actions.append(button('Prendre · '+loc.extra,()=>collect(loc.extra)));
        // The scene frame shows at most two contextual actions. Other controls live below the ship.
        const extraActions=el('div','','cruiseActions437 cruiseUpperActions444');
        if(aboard)for(const action of Array.from(actions.children).slice(2))extraActions.append(action);
        if(actions.children.length)detail.append(actions);
        if(!aboard){
          const nav=el('nav','','cruisePlaces437 cruisePlaces451');nav.setAttribute('aria-label','Lieux de l’île');
          for(const [id,p] of Object.entries(places)){const b=button(p.name,()=>visit(id),id===scene?'selected':'');b.setAttribute('aria-pressed',String(id===scene));nav.append(b)}
          detail.append(nav);
        }
        const footer=el('footer','','cruiseFooter437 cruiseNav451');
        const next=stage==='ship'?'Jour 2 · Cap sur Santa Azul':stage==='island'?'Jour 3 · Remonter à bord':'Retour à '+HOME;
        const nav=el('nav','','questChoices286 cruiseNavButtons451');nav.setAttribute('aria-label','Navigation de la croisière');
        if(aboard&&scene!=='cabin')nav.append(button('Retour à la cabine',()=>visit('cabin'),'questBack286'));
        if(!aboard&&scene!=='village')nav.append(button('Retour au village',()=>visit('village'),'questBack286'));
        nav.append(button(next,()=>{step();if(view)frame.scrollIntoView({block:'start',behavior:'instant'})},'questNext285 cruisePrimary437'));
        footer.append(el('small','Souvenirs '+current.memories.length+' · Activités '+current.wins.length+'/9'+(current.eco?' · Île protégée ✓':'')),nav);
        if(aboard){
          renderShipMap(layout);
          const lower=el('section','','cruiseStoryFrame449 cruiseExpedition451 cruiseLower452');
          lower.append(el('h3','À bord du Grand Horizon'),el('p',current.bridgeInvited?'Choisir un lieu à explorer':'Explorez le paquebot. La passerelle est réservée à l’équipage.','cruisePlaceCopy451'));
          if(extraActions.children.length)lower.append(extraActions);
          const destinations=el('nav','','cruisePlaces437 cruisePlaces451');
          destinations.setAttribute('aria-label','Tous les lieux à bord');
          for(const [id,p] of Object.entries(ship)){const unlocked=canVisit(current,id),b=button(p.name+(unlocked?'':' · 🔒'),()=>visit(id),id===scene?'selected':'');b.disabled=!unlocked;b.setAttribute('aria-pressed',String(id===scene));if(!unlocked)b.title='Accessible sur invitation du commandant au restaurant';destinations.append(b)}
          lower.append(destinations,footer);layout.append(lower);
        }else detail.append(footer);
        if(scene==='waste')renderEco();
        body.hidden=scene!=='waste';
      }
      animate();
    }
    function renderShipMap(target){
      const card=el('section','','cruiseMapCard445 cruiseVectorCard446');
      const heading=el('div','','cruiseMapHeading444');
      const visited=new Set(current.visits.filter(id=>ship[id]));visited.add(scene);
      heading.append(el('strong','Explorer le paquebot'),el('small',visited.size+' / 6 lieux visités'));
      const map=el('nav','','cruiseMap444 cruiseVector446');map.setAttribute('aria-label','Plan du Grand Horizon, six lieux visitables');
      const art=el('img','','cruiseMapArt444');art.src='./fishing-cruise-ship-455.svg';art.alt='';art.width=1080;art.height=1560;art.draggable=false;map.append(art);
      const svg=(tag,attrs)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n};
      const overlay=svg('svg',{viewBox:'0 0 1080 1560',class:'cruiseMapOverlay446','aria-hidden':'true'});
      map.append(overlay);
      // Each visible deck area is a pointer target, with an equivalent native keyboard button.
      for(const [id,p] of Object.entries(shipMap446)){
        const [x,y,w,h]=p.zone,on=id===scene;
        const hit=svg('rect',{x,y,width:w,height:h,rx:14,fill:on?'#ffd36a22':'transparent',stroke:on?'#ffcd55':'none','stroke-width':8,class:'cruiseDeckHit446'});
        if(canVisit(current,id))hit.addEventListener('click',()=>visit(id));else hit.setAttribute('pointer-events','none');overlay.append(hit);
      }
      for(const [id,p] of Object.entries(shipMap446)){
        const on=id===scene,x2=p.side==='left'?285:795;
        overlay.append(svg('path',{d:'M'+p.x+' '+p.y+'H'+x2,fill:'none',stroke:'#17335c','stroke-width':8,'pointer-events':'none'}),svg('path',{d:'M'+p.x+' '+p.y+'H'+x2,fill:'none',stroke:on?'#ffdc87':'#fff','stroke-width':4,'pointer-events':'none'}));
        const point=svg('circle',{cx:p.x,cy:p.y,r:20,fill:on?'#efb42c':'#153855',stroke:'#fff','stroke-width':7,'pointer-events':'none'});overlay.append(point);
        const b=button(p.label,e=>{visit(id);if(e?.detail===0)view?.querySelector('[data-cruise-location="'+id+'"]')?.focus({preventScroll:true})},'cruiseSpot446 '+p.side+(on?' selected':''));
        b.disabled=!canVisit(current,id);if(b.disabled){b.textContent=p.label+' 🔒';b.title='Sur invitation du commandant au restaurant'}
         b.dataset.cruiseLocation=id;b.style.top=(p.y/1560*100)+'%';b.setAttribute('aria-label',ship[id].name+(b.disabled?' — accès sur invitation au restaurant':''));b.setAttribute('aria-pressed',String(on));map.append(b);
      }
      card.append(heading,map);target.append(card);
    }
    function dialogue(name,line,upper=false){const d=el('div','',upper?'questVoyageDialogue313 cruiseDialogue437 cruiseNarration442':'cruiseDialogue437');d.append(el(upper?'b':'strong',name),el('p',line));return d}
    function renderEco(){
      const junk=['Bouteille en plastique','Canette','Filet abandonné','Sac plastique','Morceau de polystyrène'];
      body.append(el('h3','Une île à protéger'));
      if(current.eco){body.append(el('p','La plage est nettoyée et les déchets sont triés. Don Emilio te remercie !'));return}
      body.append(el('p','Ramasse les cinq déchets, puis trie-les dans les bons bacs.'));
      const grid=el('div','','cruiseActions437');
      for(const j of junk){const b=button(current.waste.includes(j)?'✓ '+j:'Ramasser · '+j,()=>{add(current,'waste',j);changed();render()});b.disabled=current.waste.includes(j);grid.append(b)}body.append(grid);
      if(current.waste.length===junk.length){
        body.append(el('p','Dans quel bac placer la canette ?'));
        for(const k of ['Verre','Métal','Compost'])body.append(button(k,()=>{if(k!=='Métal'){feedback('Essaie encore. Le métal se recycle séparément.');return}current.eco=true;add(current,'memories','Carte postale de l’île protégée');changed();render()}));
      }
    }
    function feedback(t){let p=body.querySelector('.cruiseFeedback437');if(!p){p=el('p','','cruiseFeedback437');p.setAttribute('role','status');body.append(p)}p.textContent=t}
    function startGame(id){
      const def=games[id],prior=game;game={id,kind:def.kind,score:0,attempt:0,started:performance.now(),lane:1,expected:1,last:null,step:0};
      if(prior?.pokerTimer)clearTimeout(prior.pokerTimer);
      if(def.kind==='targets')game.cells=Array.from({length:12},(_,i)=>i).sort(()=>Math.random()-.5).map((_,i)=>({good:i<6,hit:false})).sort(()=>Math.random()-.5);
      if(def.kind==='sequence'){game.seq=Array.from({length:3},()=>Math.floor(Math.random()*4));game.reveal=true}
      if(def.kind==='poker'){
        const stacks=prior?.poker?.result?prior.poker.players.map(p=>p.stack):undefined;
        game.poker=POKER.newHand(stacks);game.dealShown=matchMedia('(prefers-reduced-motion: reduce)').matches?6:0;
        game.betInput=null;game.pokerTimer=0;
      }
      render();(id==='poker'?frame:body).scrollIntoView({block:'start',behavior:'smooth'});
    }
    function win(message,success=true){
      if(!game)return;
      if(success){add(current,'wins',game.id);if(game.id==='balloons'||game.id==='cars')add(current,'memories','Peluche de Santa Azul');if(game.id==='steer')add(current,'memories','Maquette du Grand Horizon');if(game.id==='snorkel')add(current,'memories','Coquillage de la crique');changed()}
      game.result=message;game.success=success;render();
    }
    function pokerCard463(card,hidden=false,empty=false){
      const c=el('span',empty?'':hidden?'◆':POKER.label(card),'cruisePokerCard463'+(empty?' empty':hidden?' back':''));
      if(!empty&&!hidden)c.dataset.red=String(POKER.red(card));c.setAttribute('aria-label',empty?'Carte à venir':hidden?'Carte cachée':POKER.label(card));return c;
    }
    function renderPokerTable459(artwork,g){
      const h=g.poker,counts=[0,0,0];for(const i of h.dealOrder.slice(0,g.dealShown))counts[i]++;
      for(const [id,name,i] of [['bernard','Bernard',1],['dealer','Croupier',-1],['marcel','Marcel',2]]){
        const actor=el('div','','cruisePokerActor459 '+id);actor.innerHTML=pokerActors459[id];
        if(i>=0)actor.dataset.folded=String(h.players[i].folded);artwork.append(actor);
        if(i>=0){const p=h.players[i],tag=el('div','','cruisePokerSeat463 '+id);tag.dataset.turn=String(h.actor===i&&g.dealShown===6);tag.append(el('strong',name),el('small',p.stack+' jetons'),el('small',p.last||'Prêt'));artwork.append(tag);}
      }
      for(const i of [1,2]){const p=h.players[i],row=el('div','','cruisePokerOpp463 '+p.id);row.setAttribute('aria-label','Cartes de '+p.name);for(let n=0;n<counts[i];n++)row.append(pokerCard463(p.hole[n],!h.result?.showdown||p.folded));artwork.append(row)}
      const board=el('div','','cruisePokerBoard463');board.setAttribute('aria-label','Cartes communes');for(let i=0;i<5;i++)board.append(pokerCard463(h.board[i],false,i>=h.board.length));artwork.append(board);
      const pot=el('span','Pot · '+POKER.pot(h),'cruisePokerPot463');artwork.append(pot);
      const hand=el('div','','cruisePokerHand459 cruisePokerHero463');hand.setAttribute('aria-label','Tes deux cartes');for(let n=0;n<counts[0];n++)hand.append(pokerCard463(h.players[0].hole[n]));artwork.append(hand);
    }
    function schedulePoker463(g){
      if(g.pokerTimer)clearTimeout(g.pokerTimer);g.pokerTimer=0;
      if(g.dealShown<6){g.pokerTimer=setTimeout(()=>{if(game!==g||!view)return;g.dealShown++;render()},230);return}
      if(!g.poker.result&&g.poker.actor!==0){g.pokerTimer=setTimeout(()=>{if(game!==g||!view)return;const action=POKER.bot(g.poker);if(action){POKER.act(g.poker,...action);g.betInput=null;render()}},matchMedia('(prefers-reduced-motion: reduce)').matches?0:600)}
    }
    function renderHoldem463(g){
      const h=g.poker,p=h.players[0],wrap=el('section','','cruiseHoldem463');body.append(wrap);
      const top=el('div','','cruisePokerStatus463');top.append(el('strong',h.result?'Fin de manche':g.dealShown<6?'Distribution…':POKER.STREETS[h.street]),el('span','Tes jetons : '+p.stack),el('span','Pot : '+POKER.pot(h)));wrap.append(top);
      if(h.result){
        const r=h.result,names=r.winners.map(i=>h.players[i].name).join(' et '),win=r.winners.includes(0);
        if(win&&!g.pokerRecorded){g.pokerRecorded=true;add(current,'wins','poker');changed()}
        wrap.append(el('h3',names+(r.winners.length>1?' remportent':' remporte')+' la manche'),el('p',r.showdown?'Meilleure combinaison de cinq cartes.':'Les autres joueurs se sont couchés.'));
        if(r.showdown)for(const i of r.winners)wrap.append(el('p',h.players[i].name+' · '+r.scores[i].name+' · '+r.scores[i].cards.map(POKER.label).join(' ')));
        if(r.total)wrap.append(el('p',h.players.map((v,i)=>v.name+' +'+r.winnings[i]).join(' · ')));
        const reset=h.players.some(v=>v.stack===0);wrap.append(button(reset?'Nouvelle table · 1 000 jetons chacun':'Nouvelle manche',()=>startGame('poker'),'cruisePrimary437'));
      }else if(g.dealShown<6){wrap.append(el('p','Le croupier distribue les deux cartes, une par une.'))}
      else{
        const a=POKER.legal(h);wrap.append(el('p',h.actor===0?'À toi de jouer':h.players[h.actor].name+' réfléchit…','cruisePokerTurn463'));
        if(h.actor===0&&a){
          const actions=el('div','','cruisePokerActions463');
          const perform=(type,n)=>{if(game!==g||!POKER.act(h,type,n))return;g.betInput=null;render()};
          actions.append(button('Se coucher',()=>perform('fold'),'cruisePokerFold463'),button(a.check?'Check':'Suivre · '+a.call,()=>perform(a.check?'check':'call'),'cruisePokerCall463'));
          if(a.canRaise){
            const amount=el('input');amount.type='number';amount.inputMode='numeric';amount.min=String(a.minTo);amount.max=String(a.maxTo);amount.step='1';amount.value=String(g.betInput??a.minTo);amount.setAttribute('aria-label',h.bet?'Relancer à (jetons)':'Mise (jetons)');
            const label=el('label',h.bet?'Relancer à':'Mise','cruisePokerAmount463');label.append(amount);const raise=button(h.bet?'Relancer':'Miser',()=>{const n=Number(amount.value);if(!Number.isInteger(n)||n<a.minTo||n>a.maxTo){amount.setAttribute('aria-invalid','true');return}perform('raise',n)},'cruisePrimary437');
            amount.oninput=()=>{g.betInput=amount.value;amount.removeAttribute('aria-invalid')};
            const shortcuts=el('div','','cruisePokerShortcuts463');const set=n=>{amount.value=String(Math.max(a.minTo,Math.min(a.maxTo,n)));g.betInput=amount.value;amount.removeAttribute('aria-invalid')};
            shortcuts.append(button('Min',()=>set(a.minTo)),button('½ pot',()=>set(h.bet+Math.floor(POKER.pot(h)/2))),button('Pot',()=>set(h.bet+POKER.pot(h))),button('Tapis',()=>set(a.maxTo)));
            wrap.append(actions,label,shortcuts,raise);
          }else wrap.append(actions);
        }
      }
      if(g.dealShown===6&&h.log.length){const history=el('div','','cruisePokerLog463');history.append(el('small',h.log.slice(-3).join(' · ')));wrap.append(history)}
      wrap.append(button('Retour au casino',()=>{if(g.pokerTimer)clearTimeout(g.pokerTimer);game=null;render();frame.scrollIntoView({block:'start',behavior:'instant'})},'cruiseSmall437'));
      schedulePoker463(g);
    }
    function renderGame(){
      const g=game,d=games[g.id];if(g.kind==='poker'){renderHoldem463(g);return}body.append(el('h3',d.name),el('p',d.text));
      if(g.result){body.append(dialogue(g.success?'Théo':'Kevin',g.result),button('Rejouer',()=>startGame(g.id)),button(g.id==='poker'?'Retour au casino':'Retour au lieu',()=>{game=null;render();frame.scrollIntoView({block:'start',behavior:'instant'})},'cruisePrimary437'));return}
      const content=el('section','','cruiseGame437');body.append(content);
      if(g.kind==='timing'){
        const bar=el('div','','cruiseTiming437'),zone=el('i'),cursor=el('b');bar.append(zone,cursor);content.append(el('p','Réussites : '+g.score+'/3 · Essais : '+g.attempt+'/5'),bar);
        content.append(button('Maintenant !',()=>{const p=timingPosition(g,performance.now());g.attempt++;if(p>=.36&&p<=.64)g.score++;if(g.score>=3)win(g.id==='dive'?'Plongeon parfait !':'Quelle descente !');else if(g.attempt>=5)win('On réessaie sans se presser ?',false);else {g.started=performance.now();render()}},'cruisePrimary437'))
      }else if(g.kind==='lane'){
        const roads=el('div','','cruiseLanes437');
        for(let i=0;i<3;i++){const b=button((i===g.expected?'⚑ ':'')+(i===0?'Gauche':i===1?'Centre':'Droite'),()=>{g.attempt++;if(i===g.expected)g.score++;g.lane=i;if(g.score===5)win(g.id==='steer'?'Le commandant a retrouvé son souffle. Théo n’a coulé aucun paquebot !':'Gérard demande une revanche !');else if(g.attempt>=7)win('Un petit accrochage… On retente ?',false);else{g.expected=(g.expected+1+Math.floor(Math.random()*2))%3;render()}});b.dataset.goal=String(i===g.expected);roads.append(b)}
        content.append(el('p','Portes franchies : '+g.score+'/5 · Virage '+(g.attempt+1)+'/7'),roads)
      }else if(g.kind==='targets'){
        const grid=el('div','','cruiseTargets437');for(const c of g.cells){const b=button(c.hit?'✓':g.id==='snorkel'?(c.good?'◆':'✿'):(c.good?'●':'●'),()=>{if(c.hit)return;c.hit=true;if(c.good)g.score++;else g.attempt++;if(g.score===6)win('Six cibles, bravo !');else if(g.attempt>=3)win('Trois erreurs. Prends ton temps et recommence.',false);else render()});b.dataset.good=String(c.good);b.disabled=c.hit;b.setAttribute('aria-label',c.hit?'Déjà touché':c.good?'Cible dorée':'Cible bleue à éviter');grid.append(b)}content.append(el('p',g.score+'/6 · Erreurs : '+g.attempt+'/3'),grid)
      }else if(g.kind==='race'){
        content.append(el('p','Distance : '+Math.min(100,g.score*10)+' %'),el('progress'));
        content.querySelector('progress').max=10;content.querySelector('progress').value=g.score;
        const row=el('div','','cruiseActions437');for(const side of ['Gauche','Droite'])row.append(button(side,()=>{if(g.last===side){feedback('Alterne les deux côtés !');return}g.last=side;g.score++;if(g.score===10)win('Victoire de Théo sur sa bouée !');else render()}));content.append(row)
      }else if(g.kind==='sequence'){
        const notes=['DO','RÉ','MI','SOL'];content.append(el('p','Refrain '+(g.score+1)+'/3'));
        if(g.reveal){content.append(el('div',g.seq.map(n=>notes[n]).join('  ·  '),'cruiseNotes437'),button('Je suis prêt',()=>{g.reveal=false;g.step=0;render()}))}
        else{const row=el('div','','cruiseActions437');notes.forEach((note,i)=>row.append(button(note,()=>{if(i!==g.seq[g.step]){win('Mauvaise note ! Le public applaudit quand même.',false);return}g.step++;if(g.step===g.seq.length){g.score++;if(g.score===3){win('Le public reprend le refrain !');return}g.seq=Array.from({length:3+g.score},()=>Math.floor(Math.random()*4));g.reveal=true}render()})));content.append(el('p','Notes : '+g.step+'/'+g.seq.length),row)}
      }
      body.append(button(g.id==='poker'?'Retour au casino':'Quitter l’activité',()=>{game=null;render();frame.scrollIntoView({block:'start',behavior:'instant'})},'cruiseSmall437'))
    }
    function timingPosition(g,t){return .5+.5*Math.sin((t-g.started)*.0042)}
    function animate(){if(!view||!canvas)return;const t=performance.now();const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(scene==='boarding'){if(boardingFrame448&&!document.hidden)boardingElapsed448+=Math.min(150,Math.max(0,t-boardingFrame448));boardingFrame448=t;if(boardingStatus463&&boardingElapsed448>=BOARDING_END463)boardingStatus463.textContent='Le Grand Horizon quitte le port…';if(boardingElapsed448>=(reduced?1800:DEPARTURE_END463)){step();if(view){view.querySelector('h2').focus({preventScroll:true});frame.scrollIntoView({block:'start',behavior:'instant'})}return}}if(scene==='approach'){
      if(reduced)arrivalElapsed458=ARRIVAL_MS458;
      else if(arrivalFrame458&&!document.hidden)arrivalElapsed458=Math.min(ARRIVAL_MS458,arrivalElapsed458+Math.min(150,Math.max(0,t-arrivalFrame458)));
      arrivalFrame458=t;
      if(arrivalElapsed458>=ARRIVAL_MS458&&arrivalButton458?.disabled){arrivalButton458.disabled=false;arrivalButton458.textContent=stageScenes.approach[3]}
    }if(!lastArt||sceneArtRevision!==spriteRevision442||(!reduced&&t-lastArt>(scene==='approach'?28:65))){draw(canvas,scene,scene==='boarding'?(reduced?8800:boardingElapsed448):scene==='approach'?arrivalElapsed458:scene==='pool'?(reduced?0:Math.max(0,t-poolStarted460)):reduced?0:t,current);lastArt=t;sceneArtRevision=spriteRevision442}if(game?.kind==='timing'&&!game.result){const b=body.querySelector('.cruiseTiming437 b');if(b)b.style.left=(100*timingPosition(game,t))+'%'}raf=requestAnimationFrame(animate)}
    return {open,close,isOpen:()=>!!view,isTest:()=>preview,restore:()=>{if(active(getState()))open()},};
  }
  // The actual house sprite source is exported by the house animation module.
  // Cache decoded bitmaps, retaining its original aspect ratio and transparent edges.
  const characterImages442=new Map();let spriteRevision442=0;
  function houseImage442(name){
    if(characterImages442.has(name))return characterImages442.get(name);
    const art=global.houseTravelSprites442?.[name];
    if(!art||typeof global.Image!=='function')return null;
    const image=new global.Image(),entry={image,width:art[0],height:art[1],ready:false};characterImages442.set(name,entry);
    image.onload=()=>{entry.ready=true;spriteRevision442++};
    image.src='data:image/webp;base64,'+art[2];
    return entry;
  }
  function drawHouseCharacter442(c,person,x,y,height,walk,t,direction=1,smooth=false){
    const name=person==='theo'?'theoWalk':walk?'wifeWalk':'wifeIdle',entry=houseImage442(name);
    if(!entry?.ready)return;
    const w=height*entry.width/entry.height,bob=walk?Math.sin(t*12+(person==='wife'?1.5:0))*.9:0;
    c.save();c.translate(smooth?x:Math.round(x),smooth?y+bob:Math.round(y+bob));c.scale(person==='wife'?-direction:direction,1);
    c.imageSmoothingEnabled=smooth;if(smooth)c.imageSmoothingQuality='high';c.drawImage(entry.image,-w/2,-height,w,height);c.restore();
  }
  // Swimwear is intentionally scoped to the ship pool. The original house atlas
  // remains the source for every other cruise scene and the rest of the game.
  const SWIM_ATLAS460='./fishing-cruise-swim-460.webp';
  const swimFrames460=Object.freeze({"theoIdle":[107,6,162,308],"theoStepA":[468,6,191,308],"theoStepB":[847,6,185,308],"theoArms":[1235,6,161,308],"wifeIdle":[105,326,166,308],"wifeStepA":[469,326,190,308],"wifeStepB":[848,326,183,308],"wifeWave":[1220,326,191,308],"hands":[36,646,303,308],"walkTogether":[395,646,338,308],"hug":[810,646,259,308],"kiss":[1192,646,248,308],"highfive":[19,966,337,308],"sit":[399,966,330,308]});
  let swimImage460=null,swimReady460=false,swimRender463=null;
  function poolImage460(){
    if(swimImage460||typeof global.Image!=='function')return;
    swimImage460=new global.Image();
    swimImage460.onload=()=>{swimRender463=tintSwimShorts463(swimImage460);swimReady460=true;spriteRevision442++};
    swimImage460.onerror=()=>{swimReady460=false};
    swimImage460.src=SWIM_ATLAS460;
  }
  // A local palette swap keeps every approved frame, shading, edge and facial detail.
  // Only saturated yellow pixels in Théo's shorts region are changed to red.
  function tintSwimShorts463(image){
    const W=image.naturalWidth||image.width,H=image.naturalHeight||image.height;
    if(!W||!H||typeof document==='undefined')return image;
    try{const atlas=document.createElement('canvas');atlas.width=W;atlas.height=H;const ctx=atlas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);
      const im=ctx.getImageData(0,0,W,H),d=im.data;
      for(const [pose,[sx,sy,sw,sh]] of Object.entries(swimFrames460)){
        if(pose.startsWith('wife')||pose==='sit')continue;
        const xEnd=pose.startsWith('theo')?sx+sw:Math.ceil(sx+sw*.65);
        for(let y=Math.floor(sy+sh*.50);y<Math.ceil(sy+sh*.87);y++)for(let x=sx;x<xEnd;x++){
          const i=(y*W+x)*4,r=d[i],g=d[i+1],b=d[i+2];if(d[i+3]<8||r<=g||g<=b)continue;
          const chroma=r-b,hue=60*(g-b)/Math.max(1,chroma);if(chroma<50||chroma/r<.48||hue<33.5||hue>60||g-b<45)continue;
          d[i]=Math.round(r*.92);d[i+1]=Math.round(g*.27+8);d[i+2]=Math.round(b*.66+26);
        }
      }ctx.putImageData(im,0,0);return atlas;
    }catch(_){return image}
  }
  // Floor coordinates and animation keyframes (feet stay on the dry foreground).
  function poolPose460(time,reduced=false){
    const t=((Number(time)||0)%30000+30000)%30000/1000;
    const lerp=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u));
    const f=Math.floor(t*4.2)%2?'B':'A';
    const solo=(theo,wife,x1,x2,d1=1,d2=-1,walking=false)=>[
      {pose:theo,x:x1,y:224,h:74,flip:d1<0,bob:walking?Math.abs(Math.sin(t*13.2))*.7:0},
      {pose:wife,x:x2,y:224,h:73,flip:d2>0,bob:walking?Math.abs(Math.sin(t*13.2+1.6))*.7:0}
    ];
    const pair=(pose,x=240,h=74,bob=0)=>[{pose,x,y:224,h,flip:false,bob}];
    if(reduced)return pair('hands');
    if(t<.8)return solo('theoIdle','wifeIdle',150,330);
    if(t<4)return solo('theoStep'+f,'wifeStep'+f,lerp(150,221,(t-.8)/3.2),lerp(330,259,(t-.8)/3.2),1,-1,true);
    if(t<6)return solo('theoArms','wifeWave',221,259);
    if(t<8)return pair('hands');
    if(t<12)return pair(f==='A'?'walkTogether':'hands',lerp(240,272,(t-8)/4),74,Math.abs(Math.sin(t*13.2))*.6);
    if(t<14)return pair('hug',272);
    if(t<16)return pair('kiss',272);
    if(t<18)return pair('highfive',272);
    if(t<22)return pair('hands',272);
    if(t<24)return pair('hands',272);
    return solo('theoStep'+f,'wifeStep'+f,lerp(253,150,(t-24)/6),lerp(291,330,(t-24)/6),-1,1,true);
  }
  function drawPool460(c,time,reduced){
    poolImage460();if(!swimReady460)return;
    for(const {pose,x,y,h,flip,bob} of poolPose460(time,reduced)){
      const [sx,sy,sw,sh]=swimFrames460[pose],w=h*sw/sh;
      c.save();c.fillStyle='rgba(15,18,26,.17)';c.beginPath();c.ellipse(x,y-1,w*.38,h*.043,0,0,Math.PI*2);c.fill();c.restore();
      c.save();c.translate(x,y-bob);c.scale(flip?-1:1,1);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
      c.drawImage(swimRender463||swimImage460,sx,sy,sw,sh,-w/2,-h,w,h);c.restore();
    }
  }
  // Prepare the supplied liner once; remove only exterior near-white pixels.
  let liner453=null;
  if(typeof global.Image==='function'&&typeof document!=='undefined'){
    const source=new global.Image();
    source.onload=()=>{
      const work=document.createElement('canvas');work.width=source.naturalWidth;work.height=source.naturalHeight;
      const ctx=work.getContext('2d',{willReadFrequently:true});if(!ctx)return;
      ctx.drawImage(source,0,0);const im=ctx.getImageData(0,0,work.width,work.height),d=im.data,W=work.width,H=work.height;
      const seen=new Uint8Array(W*H),q=new Int32Array(W*H);let head=0,tail=0;
      const add=i=>{if(i<0||i>=W*H||seen[i])return;seen[i]=1;const a=i*4,min=Math.min(d[a],d[a+1],d[a+2]),max=Math.max(d[a],d[a+1],d[a+2]);if(min>=219&&max-min<=25)q[tail++]=i};
      for(let x=0;x<W;x++){add(x);add((H-1)*W+x)}for(let y=0;y<H;y++){add(y*W);add(y*W+W-1)}
      while(head<tail){const i=q[head++];d[i*4+3]=0;if(i%W)add(i-1);if(i%W<W-1)add(i+1);add(i-W);add(i+W)}
      ctx.putImageData(im,0,0);liner453=document.createElement('canvas');liner453.width=1492;liner453.height=560;
      liner453.getContext('2d').drawImage(work,24,37,1492,560,0,0,1492,560);spriteRevision442++;
    };
    source.src='./fishing-cruise-liner-453.jpg';
  }
  // Arrival is relative to scene entry, never the global animation clock.
  // Quay on the supplied 2:1 illustration spans x=24–218, y=150–165.
  function arrivalPose458(time){
    const u=Math.max(0,Math.min(1,time/ARRIVAL_MS458));
    const a=1-Math.pow(1-u,2.4);
    return {x:-224+249*a,bottom:218-48*a,width:220-39*a,wake:Math.pow(1-u,1.35)};
  }
  function departurePose463(time){const u=Math.max(0,Math.min(1,(time-BOARDING_END463)/(DEPARTURE_END463-BOARDING_END463))),ease=u*u*(3-2*u);return {x:5+495*ease,bottom:205-42*ease,wake:Math.sin(u*Math.PI/2)}}
  // Pixel-art travel vignettes, intentionally self-contained and offline.
  function draw(canvas,scene,time,s){
    const c=canvas.getContext('2d');if(!c)return;const resolution=canvas.width/480||1;c.setTransform(resolution,0,0,resolution,0,0);
    const t=time/1000,night=scene==='stars',sunset=scene==='returnPort';
    if(scene==='approach'){
      c.clearRect(0,0,480,240);
      const {x,bottom,width,wake}=arrivalPose458(time);
      if(!liner453)return;
      // Delicate wake lags behind the stern and disappears when the ship is moored.
      if(wake>0){
        c.save();c.lineCap='round';
        for(let i=0;i<5;i++){
          const length=(24+i*12)*wake;
          c.globalAlpha=wake*(.42-i*.045);c.strokeStyle=i%2?'#b8e4ed':'#e6f6f7';c.lineWidth=.85+i*.12;
          c.beginPath();c.moveTo(x+7,bottom-3+i*.9);c.quadraticCurveTo(x-length*.48,bottom-5+i*2.7,x-length,bottom-1+i*3.1);c.stroke();
        }
        c.restore();
      }
      const h=width*560/1492;
      c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(liner453,x,bottom-h,width,h);c.restore();
      return;
    }
    if(scene==='poker'){c.clearRect(0,0,480,240);return;}
    if(scene==='cabin'||scene==='casino'){
      c.clearRect(0,0,480,240);
      const cabin=scene==='cabin',speed=t*.53,phase=2.1;
      const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      const tx=(cabin?240:58)+12*Math.sin(speed),ty=(cabin?230:230)+2*Math.sin(speed*.83);
      const wx=(cabin?385:345)+11*Math.sin(speed+phase),wy=(cabin?221:223)+2*Math.sin(speed*.84+phase);
      const people=[['theo',tx,ty,cabin?105.6:106,Math.cos(speed)>=0?1:-1]];if(cabin)people.push(['wife',wx,wy,103,Math.cos(speed+phase)>=0?1:-1]);people.sort((a,b)=>a[2]-b[2]);
      for(const [who,x,y,h,dir] of people)drawHouseCharacter442(c,who,x,y,h,!reduced,t,dir,true);
      return;
    }
    if(scene==='pool'){
      c.clearRect(0,0,480,240);
      drawPool460(c,time,typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
      return;
    }
    // Illustrated interiors: independent paths stay in foreground aisles and on the dry deck.
    const routes456={
      restaurant:[[173,216,15,12,95,0],[267,217,13,12,92.5,2.1]],
      bridge:[[176,220,16,10,93.6,0],[304,220,15,10,91.2,2.1]],
      stars:[[170,163,19,6,79,0],[292,163,19,6,77,2.1]]
    };
    if(routes456[scene]){
      c.clearRect(0,0,480,240);
      const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      const people=routes456[scene].map(([cx,cy,rx,ry,h,phase],i)=>{
        const a=(reduced?0:t*.48)+phase, x=cx+Math.sin(a)*rx, y=cy+Math.cos(a)*ry;
        return [i?'wife':'theo',x,y,h+(y-cy)*.38,Math.cos(a)>=0?1:-1];
      }).sort((a,b)=>a[2]-b[2]);
      for(const [who,x,y,h,dir] of people){
        c.save();c.fillStyle='rgba(15,18,26,.18)';c.beginPath();c.ellipse(x,y-1,h*.20,h*.045,0,0,Math.PI*2);c.fill();c.restore();
        drawHouseCharacter442(c,who,x,y,h,!reduced,t,dir,true);
      }
      return;
    }
    const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
    const P=(points,col)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()};
    const C=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
    const sky=night?['#102137','#253c59','#46556c']:sunset?['#7188ac','#e0a68d','#f4c499']:['#7faec8','#b6dce0','#d3e6dc'];
    const sea=night?['#1b3d58','#254b64','#2f6075']:['#318eac','#3f9cb5','#76b9bc'];
    const harbor=['port','boarding','returnPort'].includes(scene);
    if(harbor){
      // Soft painted sky: gradient atmosphere, sun glow and layered, rounded clouds.
      const sk=c.createLinearGradient(0,0,0,125);
      sk.addColorStop(0,sunset?'#657fba':'#3c8cc2');sk.addColorStop(.54,sunset?'#b994b0':'#89c6e8');sk.addColorStop(1,sunset?'#f8ce9a':'#d9ece6');R(0,0,480,125,sk);
      const sun=c.createRadialGradient(388,36,3,388,36,42);
      sun.addColorStop(0,sunset?'#ffe9b9':'#fff8d7');sun.addColorStop(.4,'#fff5cd99');sun.addColorStop(1,'#fff5cd00');R(346,0,84,78,sun);C(388,36,12,sunset?'#ffe3aa':'#fff6d5');
      for(const [i,baseX,y,w,h] of [[0,18,18,82,17],[1,133,51,71,13],[2,249,21,102,22],[3,407,52,80,14],[4,-25,92,102,11]]){
        const x=baseX+Math.sin(t*.045+i)*5;
        const g=c.createLinearGradient(0,y-h,0,y+h);g.addColorStop(0,'#fffdf3');g.addColorStop(.6,'#f3f5ed');g.addColorStop(1,sunset?'#caa8b1aa':'#a2c6d9bb');
        c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-3,y-h*.35,x+w*.12,y-h*.57,x+w*.25,y-h*.38);c.bezierCurveTo(x+w*.28,y-h*1.35,x+w*.49,y-h*1.4,x+w*.57,y-h*.57);c.bezierCurveTo(x+w*.74,y-h*1.05,x+w*.84,y-h*.55,x+w*.87,y-h*.18);c.bezierCurveTo(x+w*1.08,y-h*.12,x+w*1.08,y+h*.35,x+w*.90,y+h*.38);c.bezierCurveTo(x+w*.60,y+h*.6,x+w*.16,y+h*.48,x,y);c.fillStyle=g;c.fill();
      }
      const sg=c.createLinearGradient(0,124,0,240);sg.addColorStop(0,sunset?'#527f98':'#367d9e');sg.addColorStop(.5,'#268da7');sg.addColorStop(1,'#185c79');R(0,124,480,116,sg);
      for(let i=0;i<100;i++){const y=126+(i*29)%110,x=(i*67+t*(i%3+2))%490,len=(4+i%12)*(0.5+(y-124)/95);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+len*.5,y-1,x+len,y);c.strokeStyle=i%4===0?'#d1edf1aa':'#9ed0d455';c.lineWidth=.55+(y-124)/190;c.stroke()}
    }else{
      R(0,0,480,240,sky[0]);R(0,53,480,67,sky[1]);R(0,96,480,29,sky[2]);
      if(night){for(let i=0;i<70;i++){let x=(i*89+17)%479,y=(i*47+7)%103;R(x,y,i%9===0?2:1,1,'#e7e5cd')}C(395,30,12,'#e8e1be');C(400,26,10,sky[0]);}else{C(386,38,19,sunset?'#ffcf98':'#f9efc8');for(let i=0;i<5;i++){let x=(i*113+8)%480,y=18+i%3*21;R(x,y,55,5,'#e1e9df');R(x+9,y-5,25,5,'#e1e9df')}}
      R(0,124,480,116,sea[0]);R(0,157,480,83,sea[1]);for(let i=0;i<85;i++){let x=(i*67+Math.floor(t*(i%3+2)))%490,y=126+(i*29)%110;R(x,y,5+i%13,1,sea[2])}
    }
    const person=(x,y,col,scale=1,walk=false)=>{c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale);const k=walk?Math.floor(Math.sin(t*5)*2):0;R(-3,-8,3,8+k,'#263b4a');R(2,-8,3,8-k,'#263b4a');R(-4,-1,4,2,'#302b2a');R(2,-1,4,2,'#302b2a');R(-5,-19,10,12,col);R(-7,-17,2,9,col);R(5,-16,2,9,col);R(-4,-27,8,7,'#e7b08c');R(-5,-28,10,3,'#5c3a2f');c.restore()};
    const hero=(x,y,scale=1,walk=false,dir=1)=>drawHouseCharacter442(c,'theo',x,y,30*scale,walk,t,dir);
    const wife=(x,y,scale=1,walk=false,dir=1)=>drawHouseCharacter442(c,'wife',x,y,29.4*scale,walk,t,dir);
    const couple=(x,y,scale=1,walk=false,bags=false)=>{const xx=x+(bags?38:22)*scale;hero(x,y,scale,walk);wife(xx,y,scale,walk);
      if(bags){for(const [bx,col] of [[x-12*scale,'#906344'],[xx+10*scale,'#7a6268']]){R(bx-2,y-14*scale,5,4,'#513f32');R(bx-5,y-11*scale,11*scale,10*scale,'#513f32');R(bx-4,y-10*scale,9*scale,8*scale,col);R(bx+1,y-10*scale,1,8*scale,'#c7a984')}}};
    const palm=(x,y,h)=>{P([[x-2,y],[x+3,y],[x+9,y-h],[x+5,y-h]],'#8b674b');for(let i=0;i<5;i++){const a=-Math.PI*.95+i*Math.PI*.42;P([[x+7,y-h],[x+7+Math.cos(a)*h*.55,y-h+Math.sin(a)*h*.45],[x+7+Math.cos(a+.22)*h*.7,y-h+Math.sin(a+.22)*h*.55]],'#426f59')}};
    const islandShape=(x,y,scale=1)=>{c.save();c.translate(x,y);c.scale(scale,scale);P([[-150,15],[-115,-12],[-82,-9],[-52,-50],[-40,-62],[-15,-57],[13,-80],[32,-62],[59,-33],[81,-30],[108,-5],[145,15]],'#628c7b');P([[-130,15],[-92,-5],[-53,9],[-18,-38],[13,-72],[32,-49],[54,-20],[100,-2],[140,15]],'#8eb18b');P([[-152,15],[-96,7],[-55,15],[0,9],[58,1],[110,7],[146,15],[125,22],[-110,23]],'#ebce93');for(let i=0;i<12;i++){let a=-98+i*17;palm(a,16,16+i%4*3)}c.restore()};
    const ship=(x,bottom,scale=1)=>{if(!liner453)return;const w=330*scale,h=w*560/1492;c.save();c.imageSmoothingEnabled=true;c.drawImage(liner453,x,bottom-h,w,h);c.restore()};
    const deck=()=>{R(0,153,480,87,'#d7c6a9');for(let x=0;x<480;x+=20)R(x,155,1,85,'#baa98b');R(0,139,480,4,'#e4e6d9');R(0,151,480,3,'#f3ead4');for(let x=0;x<480;x+=46)R(x,139,3,17,'#e9e6d8')};
    if(scene==='port'||scene==='returnPort'||scene==='boarding'){
      const depart=scene==='boarding'?departurePose463(time):null;
      if(depart&&depart.wake>0){c.save();c.lineCap='round';for(let i=0;i<6;i++){const len=(36+i*16)*depart.wake;c.globalAlpha=.5*depart.wake;c.strokeStyle=i%2?'#9ddded':'#e5f7f8';c.lineWidth=.9+i*.12;c.beginPath();c.moveTo(depart.x+18,depart.bottom-6+i*.8);c.quadraticCurveTo(depart.x-len*.5,depart.bottom-7+i*.8,depart.x-len,depart.bottom-3+i*.8);c.stroke()}c.restore()}
      ship(depart?depart.x:15,depart?depart.bottom:205,scene==='boarding'?1.42:1.36);
      // The quay is foreground geometry: its edge hides the lower hull.
      const paving=c.createLinearGradient(0,183,0,240);paving.addColorStop(0,'#bdb3a3');paving.addColorStop(.4,'#a69b8c');paving.addColorStop(1,'#817c73');
      R(0,183,480,57,paving);R(0,183,480,3,'#e2d6c1');R(0,187,480,1,'#6d665c');
      // Perspective-cut slabs, subtle grain, rounded cast-metal mooring bollards.
      for(let row=0;row<4;row++){const y=[189,197,208,222][row],h=[8,11,14,18][row],w=37+row*9;
        for(let x=-w+(row%2)*w*.5;x<480;x+=w){const shade=((Math.floor(x/w)+row*3)%5+5)%5;R(x+1,y+1,w-2,h-2,['#d9cdb515','#605c5114','#f2e6cc16','#79746512','#cabca215'][shade]);R(x,y,1,h,'#4e4b4240');R(x+1,y+1,w-1,1,'#f3e7d044')}R(0,y,480,1,'#544f4840')}
      for(let i=0;i<250;i++){const x=(i*83+11)%480,y=190+(i*37)%50;R(x,y,1+i%3*.4,.65,i%3===0?'#eee0ca44':'#4c4a432b')}
      for(let x=15;x<480;x+=90){if(x>185&&x<260)continue;c.fillStyle='#504b4166';c.beginPath();c.ellipse(x+3,191,8,2,0,0,Math.PI*2);c.fill();const metal=c.createLinearGradient(x-4,0,x+4,0);metal.addColorStop(0,'#343c40');metal.addColorStop(.45,'#859092');metal.addColorStop(1,'#394347');R(x-3,178,6,11,metal);R(x-5,177,10,3,'#667579');R(x-5,188,10,2,'#4b5150')}
      if(scene==='boarding'&&time<BOARDING_END463){
        // A short ramp connects the quay to the liner's lowest promenade.
        P([[214,188],[234,157],[248,157],[228,188]],'#9aaeb0');
        for(let i=0;i<5;i++)R(217+i*4,185-i*6,12,1,'#e7e7d8');
        c.strokeStyle='#e7e7d8';c.lineWidth=1.5;
        for(const [x,y] of [[214,188],[228,188]]){c.beginPath();c.moveTo(x,y-7);c.lineTo(x+20,y-38);c.stroke()}
        const passenger=(who,delay,col)=>{const a=Math.max(0,t-delay);if(a>=3.65)return;let x,y;
          if(a<1.6){const u=a/1.6;x=139+82*u;y=212-23*u}
          else{const u=Math.min(1,(a-1.6)/2.05);x=221+20*u;y=189-32*u}
          const size=1.28-.18*Math.max(0,Math.min(1,(a-1.6)/2.05));
          (who==='hero'?hero:wife)(x,y,size,true);R(x-13,y-12,9,10,col);R(x-10,y-15,4,3,'#493b34')};
        passenger('hero',.80,'#906344');passenger('wife',0,'#7a6268');
      }else if(scene!=='boarding')couple(56+Math.floor(t%5*5),216,1.35,true,true);return
    }
    if(scene==='aqua'||scene==='park'||scene==='village'||scene==='beach'||scene==='waste'){
      islandShape(235,130,1.45);R(0,163,480,77,scene==='waste'?'#b3ad8b':'#e2cb9a');for(let i=0;i<5;i++)palm(12+i*110,174,39+i%3*6);
      if(scene==='beach'){P([[0,218],[125,214],[228,198],[330,166],[480,165],[480,240],[0,240]],sea[0]);P([[0,226],[133,225],[242,208],[339,178],[480,177],[480,240],[0,240]],sea[1]);couple(185,189,1.4);return}
      if(scene==='aqua'){R(41,173,399,54,'#eaddbd');R(46,178,390,43,'#59b8c5');R(49,186,384,2,'#d0e7dc');for(let x of [120,287]){R(x,56,9,123,'#dfdfc8');R(x+40,56,9,123,'#dfdfc8');P([[x-8,56],[x+63,56],[x+63,63],[x-8,63]],'#e5cd72');P([[x+10,64],[x+27,64],[x+27,97],[x+54,126],[x+72,178],[x+53,178],[x+39,131],[x+10,102]],'#ca7a66')}couple(30,223,1.2)}
      if(scene==='park'){const cx=335,cy=93;C(cx,cy,63,'#9f775e');C(cx,cy,58,'#a5c7c7');for(let i=0;i<10;i++){let a=i*Math.PI/5+t*.12;let x=cx+Math.cos(a)*59,y=cy+Math.sin(a)*59;c.strokeStyle='#eee1b7';c.lineWidth=2;c.beginPath();c.moveTo(cx,cy);c.lineTo(x,y);c.stroke();R(x-6,y-2,12,10,['#ca7c6c','#e7c56e','#6b9b9b'][i%3])}P([[cx,cy],[cx-35,175],[cx-27,175],[cx+3,cy]],'#ac8064');P([[cx,cy],[cx+33,175],[cx+25,175],[cx-3,cy]],'#ac8064');R(25,144,177,53,'#bf9872');P([[16,145],[111,108],[211,145]],'#cc7462');for(let i=0;i<7;i++)C(35+i*25,145,3,'#f6e5ad');couple(215,217,1.3)}
      if(scene==='village'){for(let i=0;i<5;i++){const x=20+i*91,y=100+(i%2)*14;R(x,y,85,80,['#e2b37e','#bf8e77','#d9c589','#9eb3a4','#d9a58d'][i]);P([[x-5,y],[x+40,y-28],[x+90,y]],'#a56d5c');R(x+10,y+17,19,24,'#658891');R(x+51,y+17,19,24,'#658891');R(x+32,y+51,20,29,'#795d49')}couple(226,219,1.4)}
      if(scene==='waste'){R(42,78,327,111,'#a9aaa0');R(42,71,327,9,'#788981');R(65,107,112,82,'#757f75');R(220,109,119,38,'#697d7c');for(let i=0;i<3;i++){R(109+i*80,34,20,40,'#818a83');R(108+i*80,29,23,7,'#656e6c')}for(let i=0;i<Math.max(0,5-s.waste.length);i++){let x=96+i*61;R(x,210+i%2*8,13,6,['#7b9b9a','#bb7771','#6b7c71'][i%3]);R(x+3,206+i%2*8,6,4,'#d4cda6')}couple(34,215,1.2)}
    }
  }
  global.LiveQuestCruise437={PRICE,newState,normalize,active,eligible,tick,offer,purchase,testOffer,purchaseTest,advance,canVisit,visitLocation,createUI,stageScenes,ship,island,games,draw,arrivalPose458,ARRIVAL_MS458,drawHouseCharacter442,poolPose460,swimFrames460,departurePose463,BOARDING_END463,DEPARTURE_END463,shipMap444,drawShipMap444};
})(typeof window==='undefined'?globalThis:window);

