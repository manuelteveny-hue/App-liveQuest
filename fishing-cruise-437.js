/* Le Petit Pêcheur — Une parenthèse en mer (V437).
   Independent state machine; the host supplies the real save and economy.
   Test state is deliberately never attached to the persistent fishing save. */
(function (global) {
  'use strict';
  const PRICE=4800, STAGES=['locked','offer','tickets','packing','port','boarding','ship','approach','island','returnShip','returnPort','home','done'];
  const newState=()=>({version:1,stage:'locked',seaSeconds:0,delay:300+Math.floor(Math.random()*301),day:1,visits:[],memories:[],wins:[],waste:[],eco:false,location:'cabin'});
  function normalize(s) {
    if(!s||typeof s!=='object')return newState();
    if(!STAGES.includes(s.stage))s.stage='locked';
    if(!Number.isFinite(s.delay)||s.delay<300||s.delay>600)s.delay=300+Math.floor(Math.random()*301);
    s.seaSeconds=Math.max(0,Number(s.seaSeconds)||0);
    for(const k of ['visits','memories','wins','waste'])s[k]=Array.isArray(s[k])?[...new Set(s[k].filter(v=>typeof v==='string'))]:[];
    s.day=s.stage==='island'||s.stage==='approach'?2:['returnShip','returnPort','home','done'].includes(s.stage)?3:1;
    s.eco=!!s.eco;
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
    s.stage=transitions[s.stage];s.location=s.stage==='ship'?'cabin':s.stage==='island'?'village':s.stage==='returnShip'?'stars':s.location;normalize(s);return true;
  }
  function add(s,k,v){if(!s[k].includes(v))s[k].push(v)}
  const ship={
    cabin:{name:'La cabine',desc:'Une cabine avec vue sur la mer, deux valises et enfin un lit qui ne tangue pas. Ou presque.',speaker:'Son épouse',line:'Trois jours rien que tous les deux, Théo. Même ta canne à pêche prend des vacances.',memory:'Photo de la cabine'},
    pool:{name:'La piscine',desc:'Le soleil est haut, les transats sont libres et Kevin surveille le plongeoir.',speaker:'Kevin',line:'Le grand plongeon de 10 mètres ? Tranquille, chef. Enfin… presque.',games:['slide','dive']},
    restaurant:{name:'Restaurant panoramique',desc:'La mer s’étend par-delà les grandes baies vitrées. Le dîner est compris dans le billet.',speaker:'Madame de Saint-Clair',line:'Un pêcheur à table ! J’espère que vous ne comptez pas demander le poids du poisson.',games:['karaoke'],memory:'Photo du dîner'},
    casino:{name:'Le casino',desc:'Marcel a trouvé une table. Les parties de vacances sont amicales, sans mise de pièces.',speaker:'Marcel',line:'Je te préviens, Théo, ma stratégie est irréprochable. C’est la chance qui manque.',games:['poker']},
    bridge:{name:'Passerelle du commandant',desc:'Un gouvernail bien trop grand pour le petit bateau de Théo.',speaker:'Commandant',line:'Je vous laisse la barre trente secondes. Ne touchez surtout pas au bouton rouge.',games:['steer'],memory:'Maquette du Grand Horizon'},
    stars:{name:'Pont des étoiles',desc:'Le vent tombe. Les constellations apparaissent une à une au-dessus du bateau.',speaker:'Son épouse',line:'Regarde… On devrait prendre le temps de faire ça plus souvent.',memory:'Photo sous les étoiles'}
  };
  const island={
    aqua:{name:'Aqua Azul',desc:'Toboggans, eau turquoise et une course de bouées dans le lagon.',speaker:'Kevin',line:'Le dernier à la ligne d’arrivée paye les jus de fruits !',games:['slide','race']},
    park:{name:'Parc d’attractions',desc:'Les néons s’allument et les attractions tournent près de la grande roue.',speaker:'Gérard',line:'Je suis imbattable aux autos tamponneuses. C’est un fait scientifique.',games:['cars','balloons'],memory:'Peluche de Santa Azul'},
    village:{name:'Village de Santa Azul',desc:'Une place animée, des façades colorées et le petit commerce de Don Emilio.',speaker:'Don Emilio',line:'Bienvenue à Santa Azul ! Emportez un souvenir de notre île, et pas nos poissons, s’il vous plaît.',memory:'Chemise hawaïenne',extra:'Carte postale de Santa Azul'},
    beach:{name:'Plage secrète',desc:'À l’écart du village, un petit chemin descend vers une crique et des fonds marins clairs.',speaker:'Son épouse',line:'On a trouvé notre coin de paradis. Viens, on va explorer un peu.',games:['snorkel'],memory:'Coquillage de la crique'},
    waste:{name:'Centrale de déchets',desc:'Une zone polluée borde la centrale. Des déchets se sont échappés vers la plage.',speaker:'Don Emilio',line:'Merci de nous aider. Une île magnifique, ça se protège ensemble.'}
  };
  const games={
    slide:{name:'Toboggan',kind:'timing',text:'Appuie dans la zone turquoise à chaque virage. Trois bons passages.'},
    dive:{name:'Plongeon',kind:'timing',text:'Saute au bon moment, puis réussis deux impulsions pour entrer proprement dans l’eau.'},
    cars:{name:'Autos tamponneuses',kind:'lane',text:'Change de voie pour éviter les voitures et atteindre les fanions.'},
    balloons:{name:'Tir aux ballons',kind:'targets',text:'Éclate les six ballons jaunes. Évite les bleus !'},
    poker:{name:'Poker amical',kind:'poker',text:'Échange jusqu’à trois cartes, puis révèle ton jeu. Aucune mise ni perte de pièces.'},
    race:{name:'Course de bouées',kind:'race',text:'Alterne gauche et droite pour propulser ta bouée jusqu’à l’arrivée.'},
    steer:{name:'Piloter le paquebot',kind:'lane',text:'Passe par les portes indiquées. Le commandant t’observe, un peu inquiet.'},
    snorkel:{name:'Plongée',kind:'targets',text:'Repère six coquillages dorés parmi les rochers. Ne touche pas les coraux.'},
    karaoke:{name:'Karaoké',kind:'sequence',text:'Mémorise et reproduis les notes qui s’affichent. Trois refrains !'}
  };
  const stageScenes={
    port:['Au port','Son épouse','Mais Théo… il est immense, ce bateau ! On dirait un immeuble !','Monter à bord'],
    boarding:['Le Grand Horizon','Commandant','Bienvenue à bord ! Trois jours de détente, cap sur Santa Azul.','Découvrir le paquebot'],
    approach:['Santa Azul à l’horizon','Son épouse','Regarde cette île ! L’eau est tellement bleue qu’on dirait un tableau.','Débarquer sur l’île'],
    returnPort:['Retour à Anse Blanche','Théo','Trois jours… et aucune sardine à vendre. Ça fait du bien.','Rentrer à la maison']
  };
  function createUI({getState,onChange,onReturn,onTestExit,onOpen,frame,panel,root}) {
    let current=null,preview=false,scene=null,game=null,raf=0,view=null,canvas=null,body=null,lastArt=0,sceneArtRevision=-1;
    const el=(tag,txt,cls)=>{const a=document.createElement(tag);if(txt)a.textContent=txt;if(cls)a.className=cls;return a};
    const button=(txt,fn,cls='')=>{const b=el('button',txt,cls);b.type='button';b.onclick=fn;return b};
    const changed=()=>{if(!preview)onChange(current)};
    const open=({test=false,state=null}={})=>{
      if(view)return;
      preview=test;current=state||(!test?getState():null);
      if(!current||!active(current)||['packing','home'].includes(current.stage)||!frame||!panel||!root)return;
      game=null;onOpen?.();mount();render();
      view.querySelector('h2').focus({preventScroll:true});
      frame.scrollIntoView({block:'start',behavior:'instant'});
    };
    function close(){
      cancelAnimationFrame(raf);raf=0;game=null;
      view?.remove();body?.remove();view=null;current=null;canvas=null;body=null;
      delete root.dataset.cruise442;delete root.dataset.cruiseCut442;
      document.removeEventListener('keydown',handleKey,true);
    }
    function handleKey(e){if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(preview){close();onTestExit?.()}}}
    function mount(){
      // Same upper landscape/quest frame as the treasure expedition. The activity
      // controls occupy the game's existing lower panel, never a floating dialog.
      view=el('section','','fishMap250 cruiseScene442');view.dataset.quest285='crossing';
      view.setAttribute('aria-labelledby','cruiseTitle437');
      body=el('section','','cruiseBody437 cruiseControls442');body.setAttribute('aria-label','Activités de la croisière');
      root.dataset.cruise442='true';frame.append(view);panel.append(body);
      for(const node of [view,body])for(const event of ['pointerdown','click'])node.addEventListener(event,e=>e.stopPropagation());
      document.addEventListener('keydown',handleKey,true);
    }
    function step(){advance(current);changed();game=null;if(current.stage==='home'){const test=preview;close();onReturn?.(test);return}render()}
    function visit(id){const places=current.stage==='island'?island:ship;if(!places[id])return;current.location=id;add(current,'visits',id);changed();game=null;render();frame.scrollIntoView({block:'start',behavior:'instant'})}
    function collect(id){add(current,'memories',id);changed();render()}
    function render() {
      if(!view||!current)return;
      cancelAnimationFrame(raf);raf=0;lastArt=0;sceneArtRevision=-1;view.replaceChildren();body.replaceChildren();
      const stage=current.stage,places=stage==='island'?island:ship,loc=places[current.location]||Object.values(places)[0];
      const cut=stageScenes[stage],title=cut?cut[0]:loc.name;
      scene=cut?stage:current.location;
      root.dataset.cruiseCut442=String(!!cut);
      body.hidden=!!cut;
      const header=el('header','','questHeader285 cruiseHead437'),titles=el('div');
      titles.append(el('small',preview?'CARNET D’AVENTURES · TEST':'UNE PARENTHÈSE EN MER'),el('h2',title));titles.lastChild.id='cruiseTitle437';titles.lastChild.tabIndex=-1;
      header.append(titles,el('span','Jour '+current.day+' / 3','cruiseDay437'));
      if(preview)header.append(button('Quitter le test',()=>{close();onTestExit?.()},'cruiseSmall437'));
      view.append(header);
      const artwork=el('div','','questTravel285 cruiseArt437');canvas=el('canvas');canvas.width=480;canvas.height=240;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',title);artwork.append(canvas);view.append(artwork);
      view.append(dialogue(cut?cut[1]:loc.speaker,cut?cut[2]:loc.line,true));
      if(cut){
        view.append(button(cut[3],()=>{step();if(view){view.querySelector('h2').focus({preventScroll:true});frame.scrollIntoView({block:'start',behavior:'instant'})}},'questNext285 cruisePrimary437'));
      }else if(game){renderGame();}
      else{
        const nav=el('nav','','cruisePlaces437');nav.setAttribute('aria-label',stage==='island'?'Lieux de l’île':'Lieux du paquebot');
        for(const [id,p] of Object.entries(places)){const b=button(p.name,()=>visit(id),id===current.location?'selected':'');b.setAttribute('aria-pressed',String(id===current.location));nav.append(b)}
        body.append(nav,el('p',loc.desc));
        if(loc.games){const options=el('div','','cruiseActions437');for(const id of loc.games)options.append(button(games[id].name+(current.wins.includes(id)?' ✓':''),()=>startGame(id)));body.append(options)}
        if(loc.memory&&!current.memories.includes(loc.memory))body.append(button('Garder un souvenir · '+loc.memory,()=>collect(loc.memory)));
        if(loc.extra&&!current.memories.includes(loc.extra))body.append(button('Prendre · '+loc.extra,()=>collect(loc.extra)));
        if(scene==='waste')renderEco();
        const footer=el('footer','','cruiseFooter437');
        const next=stage==='ship'?'Jour 2 · Cap sur Santa Azul':stage==='island'?'Jour 3 · Remonter à bord':'Retour à Anse Blanche';
        footer.append(el('small','Souvenirs '+current.memories.length+' · Activités '+current.wins.length+'/9'+(current.eco?' · Île protégée ✓':'')),button(next,()=>{step();if(view)frame.scrollIntoView({block:'start',behavior:'instant'})},'cruisePrimary437'));body.append(footer);
      }
      animate();
    }
    function dialogue(name,line,upper=false){const d=el('div','',upper?'questVoyageDialogue313 cruiseDialogue437 cruiseNarration442':'cruiseDialogue437');d.append(el(upper?'b':'strong',name),el('p','« '+line+' »'));return d}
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
      const def=games[id];game={id,kind:def.kind,score:0,attempt:0,started:performance.now(),lane:1,expected:1,last:null,step:0};
      if(def.kind==='targets')game.cells=Array.from({length:12},(_,i)=>i).sort(()=>Math.random()-.5).map((_,i)=>({good:i<6,hit:false})).sort(()=>Math.random()-.5);
      if(def.kind==='sequence'){game.seq=Array.from({length:3},()=>Math.floor(Math.random()*4));game.reveal=true}
      if(def.kind==='poker'){game.deck=Array.from({length:52},(_,i)=>i);for(let i=game.deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[game.deck[i],game.deck[j]]=[game.deck[j],game.deck[i]]}game.cards=game.deck.splice(0,5);game.selected=[]}
      render();
    }
    function win(message,success=true){
      if(!game)return;
      if(success){add(current,'wins',game.id);if(game.id==='balloons'||game.id==='cars')add(current,'memories','Peluche de Santa Azul');if(game.id==='steer')add(current,'memories','Maquette du Grand Horizon');if(game.id==='snorkel')add(current,'memories','Coquillage de la crique');changed()}
      game.result=message;game.success=success;render();
    }
    function renderGame(){
      const g=game,d=games[g.id];body.append(el('h3',d.name),el('p',d.text));
      if(g.result){body.append(dialogue(g.success?'Théo':'Kevin',g.result),button('Rejouer',()=>startGame(g.id)),button('Retour au lieu',()=>{game=null;render()},'cruisePrimary437'));return}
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
      }else if(g.kind==='poker'){
        const rank=['2','3','4','5','6','7','8','9','10','V','D','R','A'],suit=['♠','♥','♣','♦'],row=el('div','','cruisePoker437');
        g.cards.forEach((c,i)=>{const b=button(rank[c%13]+suit[Math.floor(c/13)],()=>{if(g.selected.includes(i))g.selected=g.selected.filter(x=>x!==i);else if(g.selected.length<3)g.selected.push(i);render()});b.dataset.red=String([1,3].includes(Math.floor(c/13)));b.setAttribute('aria-pressed',String(g.selected.includes(i)));row.append(b)});content.append(row,button('Révéler le jeu',()=>{for(const i of g.selected)g.cards[i]=g.deck.pop();const counts={};for(const c of g.cards)counts[c%13]=(counts[c%13]||0)+1;const pair=Math.max(...Object.values(counts))>=2;win('Ton jeu : '+g.cards.map(c=>rank[c%13]+suit[Math.floor(c/13)]).join(' · ')+(pair?' — Une combinaison ! Marcel s’incline.':' — Carte haute. Marcel remporte cette manche.'),pair)},'cruisePrimary437'))
      }
      body.append(button('Quitter l’activité',()=>{game=null;render()},'cruiseSmall437'))
    }
    function timingPosition(g,t){return .5+.5*Math.sin((t-g.started)*.0042)}
    function animate(){if(!view||!canvas)return;const t=performance.now();const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!lastArt||sceneArtRevision!==spriteRevision442||(!reduced&&t-lastArt>65)){draw(canvas,scene,reduced?0:t,current);lastArt=t;sceneArtRevision=spriteRevision442}if(game?.kind==='timing'&&!game.result){const b=body.querySelector('.cruiseTiming437 b');if(b)b.style.left=(100*timingPosition(game,t))+'%'}raf=requestAnimationFrame(animate)}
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
  function drawHouseCharacter442(c,person,x,y,height,walk,t,direction=1){
    const name=person==='theo'?'theoWalk':walk?'wifeWalk':'wifeIdle',entry=houseImage442(name);
    if(!entry?.ready)return;
    const w=height*entry.width/entry.height,bob=walk?Math.sin(t*12+(person==='wife'?1.5:0))*.9:0;
    c.save();c.translate(Math.round(x),Math.round(y+bob));c.scale(person==='wife'?-direction:direction,1);
    c.imageSmoothingEnabled=false;c.drawImage(entry.image,-w/2,-height,w,height);c.restore();
  }
  // Pixel-art travel vignettes, intentionally self-contained and offline.
  function draw(canvas,scene,time,s){
    const c=canvas.getContext('2d');if(!c)return;
    const t=time/1000,night=scene==='stars',sunset=scene==='returnPort';
    const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
    const P=(points,col)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()};
    const C=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
    const sky=night?['#102137','#253c59','#46556c']:sunset?['#7188ac','#e0a68d','#f4c499']:['#7faec8','#b6dce0','#d3e6dc'];
    const sea=night?['#1b3d58','#254b64','#2f6075']:['#318eac','#3f9cb5','#76b9bc'];
    R(0,0,480,240,sky[0]);R(0,53,480,67,sky[1]);R(0,96,480,29,sky[2]);
    if(night){for(let i=0;i<70;i++){let x=(i*89+17)%479,y=(i*47+7)%103;R(x,y,i%9===0?2:1,1,'#e7e5cd')}C(395,30,12,'#e8e1be');C(400,26,10,sky[0]);}else{C(386,38,19,sunset?'#ffcf98':'#f9efc8');for(let i=0;i<5;i++){let x=(i*113+8)%480,y=18+i%3*21;R(x,y,55,5,'#e1e9df');R(x+9,y-5,25,5,'#e1e9df')}}
    R(0,124,480,116,sea[0]);R(0,157,480,83,sea[1]);for(let i=0;i<85;i++){let x=(i*67+Math.floor(t*(i%3+2)))%490,y=126+(i*29)%110;R(x,y,5+i%13,1,sea[2])}
    const person=(x,y,col,scale=1,walk=false)=>{c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale);const k=walk?Math.floor(Math.sin(t*5)*2):0;R(-3,-8,3,8+k,'#263b4a');R(2,-8,3,8-k,'#263b4a');R(-4,-1,4,2,'#302b2a');R(2,-1,4,2,'#302b2a');R(-5,-19,10,12,col);R(-7,-17,2,9,col);R(5,-16,2,9,col);R(-4,-27,8,7,'#e7b08c');R(-5,-28,10,3,'#5c3a2f');c.restore()};
    const hero=(x,y,scale=1,walk=false,dir=1)=>drawHouseCharacter442(c,'theo',x,y,30*scale,walk,t,dir);
    const wife=(x,y,scale=1,walk=false,dir=1)=>drawHouseCharacter442(c,'wife',x,y,29.4*scale,walk,t,dir);
    const couple=(x,y,scale=1,walk=false,bags=false)=>{const xx=x+22*scale;hero(x,y,scale,walk);wife(xx,y,scale,walk);
      if(bags){for(const [bx,col] of [[x-12*scale,'#906344'],[xx+10*scale,'#7a6268']]){R(bx-2,y-14*scale,5,4,'#513f32');R(bx-5,y-11*scale,11*scale,10*scale,'#513f32');R(bx-4,y-10*scale,9*scale,8*scale,col);R(bx+1,y-10*scale,1,8*scale,'#c7a984')}}};
    const palm=(x,y,h)=>{P([[x-2,y],[x+3,y],[x+9,y-h],[x+5,y-h]],'#8b674b');for(let i=0;i<5;i++){const a=-Math.PI*.95+i*Math.PI*.42;P([[x+7,y-h],[x+7+Math.cos(a)*h*.55,y-h+Math.sin(a)*h*.45],[x+7+Math.cos(a+.22)*h*.7,y-h+Math.sin(a+.22)*h*.55]],'#426f59')}};
    const islandShape=(x,y,scale=1)=>{c.save();c.translate(x,y);c.scale(scale,scale);P([[-150,15],[-115,-12],[-82,-9],[-52,-50],[-40,-62],[-15,-57],[13,-80],[32,-62],[59,-33],[81,-30],[108,-5],[145,15]],'#628c7b');P([[-130,15],[-92,-5],[-53,9],[-18,-38],[13,-72],[32,-49],[54,-20],[100,-2],[140,15]],'#8eb18b');P([[-152,15],[-96,7],[-55,15],[0,9],[58,1],[110,7],[146,15],[125,22],[-110,23]],'#ebce93');for(let i=0;i<12;i++){let a=-98+i*17;palm(a,16,16+i%4*3)}c.restore()};
    const ship=(x,y,scale=1)=>{c.save();c.translate(x,y);c.scale(scale,scale);P([[0,0],[330,0],[305,33],[36,33]],'#335268');P([[4,0],[330,0],[317,14],[18,14]],'#e5e6db');R(30,-96,252,95,'#e7e6d9');R(48,-114,207,18,'#f3edda');R(86,-134,135,20,'#f3edda');R(135,-157,36,23,'#507e91');R(137,-161,33,7,'#c87362');R(32,-12,250,6,'#35566b');for(let j=0;j<5;j++){R(34,-91+j*16,244,2,'#b3c2c0');for(let i=0;i<22;i++)R(38+i*10,-87+j*16,6,6,j%2?'#47758c':'#7199a6')}R(47,-107,208,3,'#718e9b');for(let i=0;i<13;i++)R(57+i*14,-103,9,5,'#47758c');R(90,-127,116,11,'#40697f');R(263,-111,2,22,'#647f87');R(264,-111,17,9,'#b86655');R(41,18,259,3,'#5d7983');c.restore()};
    const deck=()=>{R(0,153,480,87,'#d7c6a9');for(let x=0;x<480;x+=20)R(x,155,1,85,'#baa98b');R(0,139,480,4,'#e4e6d9');R(0,151,480,3,'#f3ead4');for(let x=0;x<480;x+=46)R(x,139,3,17,'#e9e6d8')};
    if(scene==='port'||scene==='returnPort'||scene==='boarding'){ship(scene==='boarding'?19:56,154,scene==='boarding'?1.41:1.16);R(0,190,480,50,'#968674');R(0,186,480,5,'#c6b7a0');for(let x=0;x<480;x+=45){R(x,190,3,50,'#7c7568');R(x+15,179,6,15,'#59636a')}if(scene==='boarding'){P([[204,186],[251,135],[275,135],[224,186]],'#9aaeb0');for(let i=0;i<7;i++)R(210+i*7,180-i*7,22,2,'#e7e7d8')}couple(scene==='boarding'?210:56+Math.floor(t%5*5),216,1.35,true,true);return}
    if(scene==='approach'){islandShape(302,130,1.15);ship(-23+Math.floor(Math.sin(t*.3)*7),194,.64);return}
    if(scene==='cabin'||scene==='restaurant'||scene==='casino'||scene==='bridge'){
      R(0,0,480,240,scene==='casino'?'#495264':'#d5c8b3');R(0,171,480,69,'#b49a7b');
      for(let x=0;x<480;x+=80)R(x,171,1,69,'#967f69');
      if(scene!=='casino'){R(25,15,430,121,'#6b858b');R(32,22,416,107,sky[1]);R(32,82,416,47,sea[0]);for(let x=32;x<450;x+=104)R(x,22,5,107,'#e6d9c0');R(25,132,430,5,'#e5d7c0');}
      if(scene==='cabin'){R(62,133,180,70,'#e9dfce');R(62,124,180,25,'#ede7d6');R(71,129,67,18,'#f6efdb');R(154,129,67,18,'#f6efdb');R(63,166,178,36,'#6f98a6');R(63,201,180,4,'#796d61');R(340,142,87,59,'#9d7c58');R(350,154,67,2,'#e9cda6');couple(290,199,1.4)}
      if(scene==='restaurant'){for(let x of [70,234,390]){R(x-22,149,44,55,'#886b50');R(x-44,140,88,13,'#e9dcba');R(x-13,137,20,3,'#f4f0dc');R(x+20,125,3,15,'#899da3')}couple(171,201,1.3)}
      if(scene==='casino'){for(let i=0;i<13;i++)R(i*40,6,23,4,'#d9b670');R(95,110,290,92,'#977050');R(104,116,272,77,'#396d60');for(let x=145;x<340;x+=40){R(x,137,22,30,'#f4e9d8');R(x+5,143,4,5,'#bd6460')}couple(44,205,1.5);person(412,205,'#6789a2',1.5)}
      if(scene==='bridge'){R(38,147,404,58,'#6c7d80');for(let i=0;i<8;i++){R(51+i*49,156,33,14,'#395764');R(62+i*49,177,7,5,i===5?'#bc6965':'#e0d59a')}C(250,148,22,'#344e5a');C(250,148,15,'#a8b8b2');C(250,148,5,'#344e5a');couple(252,215,1.6);person(365,213,'#e9e9d9',1.6)}return
    }
    if(scene==='pool'||scene==='stars'){deck();if(scene==='pool'){R(88,163,304,58,'#e9e6d5');R(96,167,288,50,'#5aaec5');R(100,174,280,2,'#bbe5dc');R(100,199,280,2,'#98d4d7');for(let x of [22,416]){R(x,172,40,9,'#b87559');R(x,181,40,7,'#f2dfca')}R(310,68,8,97,'#c6c6b2');P([[310,75],[348,75],[348,82],[318,82]],'#e4e3d2');hero(328,74,1.2);wife(403,209,1.2)}else{couple(230,194,1.8);for(let i=0;i<10;i++)R(100+i*30,151,6,2,'#d7be82')}return}
    if(scene==='aqua'||scene==='park'||scene==='village'||scene==='beach'||scene==='waste'){
      islandShape(235,130,1.45);R(0,163,480,77,scene==='waste'?'#b3ad8b':'#e2cb9a');for(let i=0;i<5;i++)palm(12+i*110,174,39+i%3*6);
      if(scene==='beach'){P([[0,218],[125,214],[228,198],[330,166],[480,165],[480,240],[0,240]],sea[0]);P([[0,226],[133,225],[242,208],[339,178],[480,177],[480,240],[0,240]],sea[1]);couple(185,189,1.4);return}
      if(scene==='aqua'){R(41,173,399,54,'#eaddbd');R(46,178,390,43,'#59b8c5');R(49,186,384,2,'#d0e7dc');for(let x of [120,287]){R(x,56,9,123,'#dfdfc8');R(x+40,56,9,123,'#dfdfc8');P([[x-8,56],[x+63,56],[x+63,63],[x-8,63]],'#e5cd72');P([[x+10,64],[x+27,64],[x+27,97],[x+54,126],[x+72,178],[x+53,178],[x+39,131],[x+10,102]],'#ca7a66')}couple(30,223,1.2)}
      if(scene==='park'){const cx=335,cy=93;C(cx,cy,63,'#9f775e');C(cx,cy,58,'#a5c7c7');for(let i=0;i<10;i++){let a=i*Math.PI/5+t*.12;let x=cx+Math.cos(a)*59,y=cy+Math.sin(a)*59;c.strokeStyle='#eee1b7';c.lineWidth=2;c.beginPath();c.moveTo(cx,cy);c.lineTo(x,y);c.stroke();R(x-6,y-2,12,10,['#ca7c6c','#e7c56e','#6b9b9b'][i%3])}P([[cx,cy],[cx-35,175],[cx-27,175],[cx+3,cy]],'#ac8064');P([[cx,cy],[cx+33,175],[cx+25,175],[cx-3,cy]],'#ac8064');R(25,144,177,53,'#bf9872');P([[16,145],[111,108],[211,145]],'#cc7462');for(let i=0;i<7;i++)C(35+i*25,145,3,'#f6e5ad');couple(215,217,1.3)}
      if(scene==='village'){for(let i=0;i<5;i++){const x=20+i*91,y=100+(i%2)*14;R(x,y,85,80,['#e2b37e','#bf8e77','#d9c589','#9eb3a4','#d9a58d'][i]);P([[x-5,y],[x+40,y-28],[x+90,y]],'#a56d5c');R(x+10,y+17,19,24,'#658891');R(x+51,y+17,19,24,'#658891');R(x+32,y+51,20,29,'#795d49')}couple(226,219,1.4)}
      if(scene==='waste'){R(42,78,327,111,'#a9aaa0');R(42,71,327,9,'#788981');R(65,107,112,82,'#757f75');R(220,109,119,38,'#697d7c');for(let i=0;i<3;i++){R(109+i*80,34,20,40,'#818a83');R(108+i*80,29,23,7,'#656e6c')}for(let i=0;i<Math.max(0,5-s.waste.length);i++){let x=96+i*61;R(x,210+i%2*8,13,6,['#7b9b9a','#bb7771','#6b7c71'][i%3]);R(x+3,206+i%2*8,6,4,'#d4cda6')}couple(34,215,1.2)}
    }
  }
  global.LiveQuestCruise437={PRICE,newState,normalize,active,eligible,tick,offer,purchase,testOffer,purchaseTest,advance,createUI,stageScenes,ship,island,games,draw,drawHouseCharacter442};
})(typeof window==='undefined'?globalThis:window);
