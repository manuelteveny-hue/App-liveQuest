/* Dedicated local calendar. Public defaults contain no case identifiers. */
(()=>{
'use strict';
const anchor=document.querySelector('.shortcuts [data-view="renouveau"]');
if(!anchor||document.querySelector('#quiet')||typeof view!=='function'||(typeof marineTestMode70!=='undefined'&&marineTestMode70))return;
const key='lq-quiet-v1', gift='lq-xmas-26';
const rows=`1220 1700 Préparer le dossier|20 minutes. Réunir les derniers courriers, les relevés de banque et les contacts utiles. Garder les pièces dans un dossier privé. Prévenir un proche, puis couper pour la soirée.
1221 0900 Appeler l’Urssaf · 3957|Prendre les courriers du 28 octobre et du 9 décembre. Demander la raison de l’affiliation, les dates retenues, les déclarations attendues et le détail du calcul provisoire. Noter la référence de l’appel et demander la marche à suivre par écrit.
1221 0930 Joindre le comptable|Transmettre les courriers et la liste complète des engagements, même sans facture. Comparer les dettes immédiatement dues aux fonds disponibles et aux reports acceptés. Demander un point daté aujourd’hui, y compris TVA et cotisations.
1221 1000 Contacter un avocat indépendant|Faire évaluer aujourd’hui la cessation des paiements, sa date possible et les démarches immédiates. Si indisponible, contacter le greffe sans attendre. Vérifier les paiements envisagés et limiter les nouveaux engagements.
1221 1100 Répondre aux Finances publiques|Retrouver la demande du 10 novembre. Confirmer sa prise en charge à l’inspecteur, vérifier le canal et le délai. Avec le comptable, réunir factures, écritures fournisseur, TVA, comptes de tiers et justificatifs. Conserver la preuve de réponse.
1221 1400 Vérifier la paie avec un spécialiste|Appeler France Travail Spectacle et un gestionnaire de paie du spectacle. Comparer les dates d’avril, les tournages et les affiliations. Vérifier séparément les contrats, paiements et déclarations mensuelles. Ne rien antidater.
1221 1700 Vérifier les suites urgentes|Noter qui a répondu et la prochaine action. Relancer immédiatement si une échéance peut être dépassée. Les dates du calendrier sont des créneaux de travail, les délais officiels restent prioritaires.
1222 0930 Reconstituer les paiements|Pour chaque projet, noter date, mission, montant, payeur, moyen de paiement, accord et justificatifs. Distinguer les sommes déjà versées du reste dû. Transmettre au cabinet par un canal sécurisé.
1222 1130 Contrôler les déclarations|Vérifier avec le cabinet les DSN attendues, les accusés de réception, le prélèvement à la source, la TVA et la CFE. Confirmer la réponse au courrier fiscal. Demander les soldes mis à jour.
1222 1400 Vérifier l’avis de stationnement|Retrouver l’avis du 26 novembre. Vérifier tout règlement antérieur, les délais et la suite à donner sur le portail officiel. Si contestation envisagée, vérifier la procédure avant paiement.
1223 1000 Rapprocher les factures|Comparer banque, factures et relances. Isoler les montants contestés, les prestations sans facture et les reports à confirmer. Archiver les preuves des dossiers déjà soldés. Éviter les doublons.
1223 1430 Relancer les clients|Demander les dates de virement par écrit. Séparer les anciennes créances du budget de production futur. Confirmer qui commande et paie chaque nouvelle prestation.
1228 1000 Refaire le point de trésorerie|Relever ce qui est réellement encaissé. Actualiser le tableau des 13 prochaines semaines et valider les échéances avec le cabinet. Reprendre tout dossier sans réponse.
1230 1100 Clore la semaine administrative|Vérifier les preuves de dépôt, les retours du greffe et les réponses des organismes. Programmer les suites aux dates confirmées.
0104 1000 Revoir les échéances de janvier|Vérifier les réponses de décembre et les échéances sociales. Fixer un suivi avec les conseils. Contrôler les délais des avis encore ouverts.
0108 1100 Préparer les comptes|Rapprocher les mouvements bancaires et les justificatifs. Pointer les factures manquantes, frais, contrats en cours et paiements personnels avec le comptable.
0112 1000 Vérifier les régularisations|Demander les confirmations écrites de dépôt, les soldes actualisés et le calendrier de paie. Relancer les demandes restées sans réponse.
0118 1030 Lire les statuts avec le conseil|Lister les règles de départ, préavis, décisions collectives, cession de titres, cautions et pouvoirs. Distinguer la fin du mandat du sort des actions.
0125 1000 Faire le point avec les associés|Recueillir séparément les intentions de chacun si le contexte le permet. Faire confirmer les engagements et les contrats en cours par écrit.
0201 1000 Comparer les options de sortie|Avec le conseil, distinguer départ individuel et fermeture collective. Vérifier la faisabilité financière et juridique. Suivre en priorité toute procédure déjà engagée.
0208 1100 Organiser les dossiers|Classer les contrats, droits, archives, accès professionnels et matériels. Définir les responsables de reprise sans partager de mot de passe.
0215 1000 Actualiser les comptes|Rapprocher les encaissements et les restes à payer. Vérifier les provisions, les contestations et la prise en charge des obligations sociales.
0222 1100 Préparer les documents de départ|Demander au conseil de relire les courriers, les modalités de notification et les formalités. Prévoir un calendrier de passation réaliste.
0301 1000 Choisir le cadre de l’annonce|Choisir un échange à distance depuis un lieu sûr avec un proche prévenu. Prévoir une discussion accompagnée si besoin et une façon de mettre fin à l’échange.
0308 1100 Valider le message|Relire le texte avec le conseil et confirmer les destinataires. Préparer une réponse brève aux objections et conserver une copie.
0315 1000 Annoncer la décision|Créneau cible à adapter. Utiliser le canal validé dans un cadre sûr. Éviter tout tête-à-tête imposé. Conserver la preuve d’envoi et distinguer annonce et formalités.
0322 1030 Confirmer les suites|Vérifier la réception des documents et les décisions restant à prendre. Organiser la passation avec un tiers si nécessaire.
0330 1000 Vérifier le jalon de mars|Avant le 1er avril, vérifier que la décision a été communiquée en sécurité. En cas de blocage, passer par le conseil et fixer les prochaines étapes.
0406 1100 Contrôler les formalités|Selon la voie retenue, vérifier procès-verbaux, enregistrements et dossiers déposés. Demander les justificatifs à la personne chargée du suivi.
0419 1000 Vérifier la passation|Faire confirmer la remise des dossiers, le relais sur les contrats et la mise à jour des accès et délégations.
0503 1000 Suivre les dossiers ouverts|Avec les conseils, vérifier les soldes, les échéances restantes, les justificatifs de règlement et les démarches en cours.
0517 1000 Ranger les justificatifs|Classer les preuves de dépôt et de réception, vérifier les obligations de conservation et identifier les pièces encore manquantes.
0601 1000 Faire le bilan des démarches|Séparer les sujets clos des sujets encore ouverts. Pour chaque suite, choisir un interlocuteur et une date.
0618 1100 Préparer le bilan des six mois|Noter ce qui est réglé, ce qui demande encore du suivi et le temps retrouvé. Préparer le rendez-vous du lendemain.`.split('\n').map(line=>{
 const [day,time]=line.split(' '),[title,detail]=line.slice(10).split('|');
 return {id:day+time,date:(day.startsWith('12')?'2026':'2027')+'-'+day.slice(0,2)+'-'+day.slice(2)+'T'+time.slice(0,2)+':'+time.slice(2),title,detail};
});
const nav=document.createElement('button'),root=document.createElement('section');
nav.dataset.view='quiet';nav.textContent='Retour à la tranquillité';nav.style.flexBasis='auto';
anchor.after(nav);root.id='quiet';root.hidden=true;document.getElementById('renouveau').after(root);
const style=document.createElement('style');style.textContent=`
#quiet{color:#f6fbff;letter-spacing:normal;display:grid;gap:12px;padding:4px 0 32px;text-align:left;min-width:0}
#quiet[hidden]{display:none!important}
#quiet *{box-sizing:border-box}
#quiet .qt-panel,#quiet article{background:#10233e;border:1px solid #264466;border-radius:20px;padding:15px;min-width:0}
#quiet .qt-hero{background:radial-gradient(circle at 88% 0%,#155c9a,transparent 58%),#10264a}
#quiet h2,#quiet h3,#quiet p{margin:0;color:inherit;letter-spacing:normal;text-transform:none}
#quiet h2{font-size:23px;margin:6px 0 12px;line-height:1.15}
#quiet h3{font-size:16px;line-height:1.35}
#quiet p,#quiet small{font-size:13px;line-height:1.5;color:#c4d6ec}
#quiet .qt-flex{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
#quiet button{margin:0;width:auto;min-width:0;min-height:36px;border-radius:11px;padding:7px 10px;background:#1a375b;color:#eff8ff;border:none;font-size:13px;line-height:1.25;box-shadow:none;letter-spacing:normal}
#quiet button:focus-visible{outline:2px solid #fff}
#quiet button[aria-pressed=true],#quiet button.qt-next{color:#06162e;background:#ffcf41}
#quiet .qt-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center;margin:10px 0 0}
#quiet .qt-days button{padding:3px 0;background:#122d4e;position:relative}
#quiet .qt-days button[aria-pressed=true]{background:#ffcf41}
#quiet .qt-days .busy:after{content:'';position:absolute;bottom:3px;left:45%;height:5px;width:5px;border-radius:50%;background:#48d6ff}
#quiet .qt-days .finished:after{background:#62f7ad}
#quiet .qt-days button[aria-pressed=true]:after{background:#081b35}
#quiet .qt-today{box-shadow:inset 0 0 0 1px #58dbff}
#quiet .qt-track{height:6px;background:#061934;border-radius:8px;overflow:hidden;margin:10px 0 13px}
#quiet .qt-track div{height:100%;background:#ffcf41}
#quiet article{margin-top:9px;padding:14px}
#quiet article p{margin:8px 0}
#quiet .qt-check{flex:0 0 36px;border:1px solid #66b2ef;font-size:17px}
#quiet .done .qt-check{background:#77edbc;color:#0c2433}
#quiet .done h3{text-decoration:line-through}
#quiet strong{color:#63dcff;font-size:13px}
#quiet .qt-left{justify-content:flex-start}
#quiet .qt-wide{width:100%;text-align:left;padding:11px 12px;white-space:normal}
#quiet summary{cursor:pointer;color:#9ddbff;font-size:13px;padding:6px 0}
#quiet input{width:100%;max-width:100%;min-width:0;display:block;font:inherit;color:white;background:#091c35;border:1px solid #305778;margin:5px 0 10px;padding:9px;border-radius:10px;color-scheme:dark}
#quiet .qt-opts{flex-wrap:wrap;margin-top:8px}
#quiet .qt-opts button{font-size:12px}
#quiet .qt-warn{color:#ffdc81}
`;document.head.append(style);
const today=()=>new Date().toLocaleDateString('sv-SE'),short=d=>d.slice(0,10),fmt=(d,opts)=>new Date(d+'T12:00').toLocaleDateString('fr-FR',opts),label=d=>fmt(d,{weekday:'long',day:'numeric',month:'long'}),pad=x=>String(x).padStart(2,'0');
let edits={},warning='',selected='',mode='day',month;
function read(){try{edits=JSON.parse(localStorage.getItem(key)||'{}')}catch{warning='Stockage local indisponible.'}}
read();
const tasks=()=>rows.map(r=>({...r,...edits[r.id]})).sort((a,b)=>a.date.localeCompare(b.date));
function select(d){selected=d;month=d.slice(0,7);mode='day'}
function near(){const list=tasks().filter(x=>!x.done);return list.find(x=>short(x.date)>=today())||list[0]}
select(short(near()?.date||today()));
function sync(change){
 try{
 agendaPersist110();
 if(!localStorage.getItem(gift)){
 const x={t:'Acheter les cadeaux de Noël',date:'2026-12-22T16:00',before:30};
 if(+new Date(x.date)>Date.now()){agendaImportItem107(x);syncAgendaReminders104();window.save();if(agendaDisk110()?.events.some(e=>e.t===x.t&&e.date===x.date))localStorage.setItem(gift,'1')}
 }
 for(const r of tasks()){
 const id='quiet-'+r.id, at=+new Date(r.date)-1800000;
 const old=s.reminders.find(z=>z.id===id);
 if(change===r.id&&old&&!old.sent)s.reminders.splice(s.reminders.indexOf(old),1);
 if(r.done||r.mute||at<=Date.now()||s.reminders.some(z=>z.id===id)||(!change&&localStorage.getItem(key+'-seeded')))continue;
 if(change&&change!==r.id)continue;
 s.reminders.push({id,scope:'quiet',body:'Tranquillité · '+r.title+' · '+r.date.slice(11),at,sent:false});
 }
 window.save();extras();reminderList();
 if(!change)localStorage.setItem(key+'-seeded','1');
 }catch(e){warning='Vérifie les rappels et le stockage local.';console.warn('LiveQuest calendar',e)}
}
sync();
function edit(id,patch){
 edits[id]={...edits[id],...patch};
 try{localStorage.setItem(key,JSON.stringify(edits))}catch{warning='Modifications non enregistrées sur cet appareil.'}
 sync(id);draw()
}
function draw(){
 const all=tasks(),left=all.filter(x=>!x.done),count=all.length-left.length,late=left.filter(x=>+new Date(x.date)<Date.now()),next=near();
 const [y,m]=month.split('-').map(Number),offset=(new Date(y,m-1,1).getDay()+6)%7;
 let cells='LMMJVSD'.split('').map(v=>'<small>'+v+'</small>').join('')+'<i></i>'.repeat(offset);
 for(let i=1;i<=new Date(y,m,0).getDate();i++){
 const d=month+'-'+pad(i),day=all.filter(x=>short(x.date)===d);
 cells+='<button data-day="'+d+'" aria-label="'+label(d)+', '+day.length+' étapes" aria-pressed="'+(mode==='day'&&d===selected)+'" class="'+(day.length?'busy ':'')+(day.length&&day.every(x=>x.done)?'finished ':'')+(d===today()?'qt-today':'')+'">'+i+'</button>'
 }
 const show=mode==='late'?late:mode==='all'?all:all.filter(x=>short(x.date)===selected);
 root.innerHTML=`<div class="qt-panel qt-hero"><div class="qt-flex"><strong>MON PLAN · 6 MOIS</strong><small>${count} / ${all.length}</small></div>
 <h2>Retour à la tranquillité</h2><p>Une étape à la fois · Décision avant le 1er avril</p><div class="qt-track"><div style="width:${100*count/all.length}%"></div></div>
 ${next?'<button class="qt-next qt-wide" data-day="'+short(next.date)+'">'+label(short(next.date))+' · '+next.date.slice(11)+'<br>'+next.title+' →</button>':'Toutes les étapes sont cochées.'}
 ${warning?'<p class="qt-warn">'+warning+'</p>':''}</div>
 <div class="qt-panel"><div class="qt-flex"><button aria-label="Mois précédent" data-step="-1">‹</button><h3>${fmt(month+'-01',{month:'long',year:'numeric'})}</h3><button aria-label="Mois suivant" data-step="1">›</button></div>
 <div class="qt-days">${cells}</div><div class="qt-flex qt-opts"><button data-day="${today()}">Aujourd’hui</button><button data-mode="late" aria-pressed="${mode==='late'}">À reprendre · ${late.length}</button><button data-mode="all" aria-pressed="${mode==='all'}">Tout voir</button></div></div>
 <div><h3>${mode==='day'?label(selected):mode==='late'?'À reprendre':'Toutes les étapes'}</h3>
 ${show.map(x=>{
 const alarm=s.reminders.find(z=>z.id==='quiet-'+x.id&&!z.sent&&z.at>Date.now());
 return `<article data-id="${x.id}" class="${x.done?'done':''}"><div class="qt-flex qt-left"><button class="qt-check" data-act="check" aria-label="Terminer · ${x.title}" aria-pressed="${!!x.done}">${x.done?'✓':'○'}</button><div><strong>${mode==='day'?'':label(short(x.date))+' · '}${x.date.slice(11)}</strong><h3>${x.title}</h3></div></div><p>${x.detail}</p>
 <div class="qt-flex qt-opts"><small>${x.done?'Terminé':alarm?'Rappel 30 min avant':x.mute?'Rappel désactivé':+new Date(x.date)<Date.now()?'À reprendre':'Sans rappel à venir'}</small>${!x.done&&+new Date(x.date)>Date.now()+1800000?'<button data-act="bell">'+(alarm?'Désactiver':'Activer')+'</button>':''}</div>
 <details><summary>Déplacer cette étape</summary><form><input type="datetime-local" required aria-label="Nouvelle date" value="${x.date}"><button>Enregistrer</button></form></details></article>`
 }).join('')||'<p>Aucune étape ici. Tu peux souffler.</p>'}</div>
 <small>Horaires locaux proposés · Les délais officiels restent prioritaires. Suivi sur cet appareil. Pour les alertes, autorise les notifications dans Rappels et garde LiveQuest ouvert.</small>`;
}
root.onclick=e=>{
 const b=e.target.closest('button');if(!b||b.closest('form'))return;
 const {step,day,mode:filter,act}=b.dataset;
 if(step){const [y,m]=month.split('-').map(Number),d=new Date(y,m-1+Number(step),1),v=d.getFullYear()+'-'+pad(d.getMonth()+1);select(short(tasks().find(x=>x.date.startsWith(v)&&!x.done)?.date||v+'-01'))}
 if(day)select(day);if(filter)mode=filter;
 if(act){const id=b.closest('article').dataset.id,x=tasks().find(z=>z.id===id);return edit(id,act==='check'?{done:!x.done}:{mute:b.textContent==='Désactiver'})}
 draw();
};
root.onsubmit=e=>{e.preventDefault();const date=e.target.querySelector('input').value;if(!Number.isFinite(+new Date(date)))return;select(short(date));edit(e.target.closest('article').dataset.id,{date})};
const previous=view;
window.view=function(v){previous(v);root.hidden=v!=='quiet';if(!root.hidden){draw();nav.scrollIntoView({block:'nearest',inline:'center'})}};
nav.onclick=()=>window.view('quiet');
const go=()=>{if(location.hash==='#tranquillite')nav.click()};
addEventListener('hashchange',go);go();
addEventListener('storage',e=>{if(e.key===key){read();if(!root.hidden)draw()}});
})();
