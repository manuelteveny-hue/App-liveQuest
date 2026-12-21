/* Ologram workspace — private records stay on the device; no embedded business data. */
(function(){
'use strict';
const root=document.getElementById('ologram'); if(!root)return;
const key='livequest-ologram-v1', kinds=['projects','tasks','goals','invoices','links','documents','debts'], labels={projects:'Projets',tasks:'Tâches',goals:'Objectifs',invoices:'Facturation',links:'Liens utiles',documents:'Documents',debts:'Dettes'}, tabs=[['home','Accueil'],['projects','Projets'],['tasks','Tâches'],['agenda','Agenda'],['finance','Finances']];
let data={};let storageError='';try{data=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{storageError='Lecture locale impossible. Exporte tes données avant de réessayer.'}for(const k of kinds)if(!Array.isArray(data[k]))data[k]=[];
let selectedDetail221=false;let tab='home', selected=day(), cursor=new Date(selected+'T12:00:00'), projectFilter='', editing=null;
const el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a}, btn=(txt,fn,cls='')=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b}, uid=()=>globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);
const style=el('style');style.textContent='body.professional{background:#080F20!important}#ologram{color:#f4f7fc}#ologram h1{margin:12px 0 6px;font-size:32px;letter-spacing:-1.3px}#ologram h2{margin:0 0 12px;font-size:19px}#ologram .og-top{display:flex;align-items:center;justify-content:space-between;gap:12px}#ologram button{background:#142440;color:#e8f0ff;border:1px solid #293b59;min-height:40px;font-size:14px}#ologram button.og-primary,#ologram button.og-active{background:#0055ff;color:white;border-color:#0055ff}#ologram .og-nav{display:flex;gap:7px;overflow-x:auto;margin:18px 0;scrollbar-width:none}#ologram .og-nav button{white-space:nowrap;flex:none;padding:10px 14px}#ologram .og-card{background:#142440;border:1px solid #304a75;border-radius:20px;padding:16px;margin:12px 0}#ologram .og-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#ologram .og-metric{display:flex;flex-direction:column;align-items:flex-start;padding:15px;gap:7px;border-radius:16px;text-align:left}#ologram .og-metric b{font-size:26px}#ologram .og-row{display:flex;align-items:center;gap:9px;padding:12px 0;border-bottom:1px solid #293b59}#ologram .og-row:last-child{border:0}#ologram .og-row{flex-wrap:wrap}#ologram .og-row .og-content{flex:1 1 50%;min-width:120px}#ologram .og-row button{font-size:12px;padding:8px}#ologram .og-content{flex:1;min-width:0;overflow-wrap:anywhere;display:flex;flex-direction:column;gap:5px}#ologram .og-content small{line-height:1.4;white-space:pre-wrap}#ologram .og-form{display:grid;grid-template-columns:1fr;gap:9px}#ologram .og-form label{display:grid;gap:5px;font-size:13px;color:#a6bad7}#ologram input,#ologram textarea,#ologram select{min-width:0;width:100%;font:inherit;background:#0c172b;color:#f4f7fc;border:1px solid #304a75;border-radius:10px;padding:10px}#ologram textarea{min-height:75px}#ologram .og-actions{display:flex;flex-wrap:wrap;gap:8px}#ologram .og-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center}#ologram .og-calendar button{padding:5px 0;min-width:0;min-height:42px;font-size:13px;position:relative}#ologram .og-calendar button.og-dot:after{content:"";position:absolute;bottom:3px;left:calc(50% - 2px);width:4px;height:4px;border-radius:50%;background:#79b2ff}#ologram .og-calendar .og-active:after{background:white}#ologram .og-calbar{background:#9e414c;border-radius:12px;padding:7px;display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}#ologram .og-calbar button{background:#722f39;border:0}#ologram .og-status{font-size:12px;color:#91a4c3}#ologram .og-error{color:#ffb5a7}#ologram a{color:#8fbbff}#ologram .og-note{white-space:pre-wrap}#ologram .og-done{text-decoration:line-through;opacity:.65}#ologram .og-sub{font-size:13px;color:#91a4c3}';document.head.append(style);const sharedStyle=el('style');sharedStyle.textContent="\n#ologram #ogCalendar96{width:100%;height:clamp(200px,50vw,250px);border-radius:16px;background:#fff;color:#20242c;display:flex;flex-direction:column;overflow:hidden;isolation:isolate;box-shadow:none}\n\n#ologram #ogCalendar96 .calTop96{flex:0 0 36px;display:grid;grid-template-columns:40px 1fr 40px;align-items:center;background:#c95f59;color:#fff;text-align:center}\n\n#ologram #ogCalendar96 .calTop96 strong{color:#fff;font-size:16px;font-weight:650;letter-spacing:-.25px;text-transform:capitalize}\n\n#ologram #ogCalendar96 button{appearance:none;-webkit-appearance:none;touch-action:manipulation;border:0;border-radius:0;padding:0;box-shadow:none;background:transparent;color:inherit;min-width:0;min-height:0;font:inherit}\n\n#ologram #ogCalendar96 .calTop96 button{height:36px;display:grid;place-items:center}\n\n#ologram #ogCalendar96 .calTop96 svg{width:17px;height:17px}\n\n#ologram #ogCalendar96 .calWeek96{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:center;text-align:center;height:22px;flex-shrink:0;color:#626974;font-size:11px;font-weight:600;background:#fff}\n\n#ologram #ogCalendar96 .calGrid96{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-template-rows:repeat(var(--cal-rows,6),minmax(0,1fr));flex:1;min-height:0;margin:0 5px 5px;border-top:1px solid #e8e9ed;border-left:1px solid #e8e9ed}\n\n#ologram #ogCalendar96 .calDay96{position:relative;display:grid;place-items:center;font-size:13px;font-weight:550;line-height:1;border-right:1px solid #e8e9ed;border-bottom:1px solid #e8e9ed;color:#262a32}\n\n#ologram #ogCalendar96 .calDay96.out96{color:#a7abb2;font-weight:400}\n\n#ologram #ogCalendar96 .calDay96.today96:not(.selected96){color:#b84b46;font-weight:750}\n\n#ologram #ogCalendar96 .calDay96.selected96{background:#c95f59;color:#fff;border-radius:5px;font-weight:700}\n\n#ologram #ogCalendar96 .calDay96.hasEvents96>span{transform:translateY(-3px)}\n\n#ologram #ogCalendar96 .calDay96.hasEvents96{padding-bottom:1px}\n\n#ologram #ogCalendar96 .calDot96{pointer-events:none}\n\n#ologram #ogCalendar96 .calGrid96{border-color:transparent}\n\n#ologram #ogCalendar96 .calDay96:nth-child(7n+1){border-left:1px solid #e8e9ed}\n\n#ologram #ogCalendar96 .calDay96:nth-child(-n+7){border-top:1px solid #e8e9ed}\n#ologram #ogCalendar96.calendarReveal97 .calDay96{animation:none!important}\n\n#ologram #ogCalendar96 .calDot96{position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:5px;height:5px;border-radius:50%;background:#76a663}\n\n#ologram #ogCalendar96 .selected96 .calDot96{background:#fff}\n\n#ologram #ogCalendar96 button:focus-visible{outline:2px solid #334b80;outline-offset:-2px;z-index:1}\n\n#ologram #ogCalendar96 .calDay96.hasEvents96:not(.selected96){background:#e8f4ff;color:#24587e}\n\n#ologram #ogCalendar96 .calDay96.today96:not(.selected96){background:#fff0eb;color:#ad4e43}\n\n#ologram #ogCalendar96 .calDay96 .calDot96{background:#438ac0}\n\n#ologram #ogCalendar96 .calDay96.today96 .calDot96{background:#c95f59}\n\n#ologram #ogCalendar96 .calDay96.selected96 .calDot96{background:#fff}\n\n.goalHeroHead109{display:flex;align-items:center;justify-content:space-between;gap:12px}\n\n.goalHeroHead109>span{display:flex;align-items:center;gap:7px;color:#8ab5ff;font-size:10px;font-weight:650;letter-spacing:1px}\n\n.goalHeroHead109 svg,#goals .goalPin109 svg{width:18px;height:18px;display:block}\n\n#ologram #ogGoalHeroUnpin109{width:34px;height:34px;display:grid;place-items:center;padding:0;border:1px solid #0055ff55;border-radius:9px;background:#0055ff18;color:#8ab5ff}\n\n.goalHeroMain109{min-width:0;display:flex;align-items:center;gap:15px}\n\n.goalHeroTarget211{width:clamp(58px,19vw,84px);height:auto;aspect-ratio:1;flex:0 0 auto;display:block}\n\n.goalHeroCopy211{flex:1;min-width:0}\n.goalHeroMain109{gap:10px}\n.goalHeroTarget211{width:54px}\n\n#ogGoalHeroTitle109{font-size:clamp(22px,6vw,32px);font-weight:650;letter-spacing:-.7px;line-height:1.13;margin:0 0 8px;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n\n#ogGoalHeroDetail109{font-size:12px;color:#a8bdd9;line-height:1.4;margin:0}\n\n.goalHeroFoot109{color:#7d94b4;font-size:11px}\nbody.professional{background:#050a14!important}\n#ologram{--og-bg:#0c1525;--og-border:#1d2b42;--og-text:#edf1f8}\n#ologram .og-top{margin:0 0 11px}#ologram .og-top button{background:transparent;border:0;padding:4px 0;color:#9badc8;font-size:12px;min-height:36px}\n#ologram .og-hero{position:relative;width:100%;height:clamp(200px,50vw,250px);overflow:hidden;border-radius:16px;isolation:isolate;margin:0 0 12px}\n#ologram .og-brand{height:100%;display:flex;align-items:center;justify-content:center;text-align:center;background:#090f1c;border:1px solid #23354f;border-radius:16px}\n#ologram .og-brand h1{font-size:clamp(25px,7vw,35px);font-weight:700;letter-spacing:-1.3px;margin:0;color:#f5f6fa}\n#ologram .og-card{background:#0d1728;border-color:#1d2e47;border-radius:17px;padding:15px;margin:10px 0}\n#ologram .og-card h2{font-size:18px;letter-spacing:-.3px}\n#ologram .og-nav{margin:8px 0 16px;gap:6px;scroll-snap-type:x mandatory}\n#ologram .og-nav button{background:#111c2c;border:1px solid #20304a;border-radius:11px;min-height:41px;padding:8px 13px;font-size:13px;font-weight:650;scroll-snap-align:start}\n#ologram .og-nav button.og-active{background:#0055ff;border-color:#0055ff}\n#ologram button{background:#111d30;border-color:#26364d}\n#ologram button.og-primary{background:#0055ff;border-color:#0055ff}\n#ologram .og-metric{background:#0d1728;border:1px solid #23334d}\n#ologram .og-row{border-color:#ffffff12}#ologram .og-content b{font-size:14px}#ologram .og-content small{font-size:12px;color:#91a4c3}\n#ologram .og-card .agendaLine102 .del{background:transparent;border:0;min-height:32px}\n#ologram .og-agenda-head{display:flex;align-items:center;justify-content:space-between;margin:0 0 8px;gap:8px}\n#ologram .og-agenda-head h2{margin:0}\n#ologram .og-agenda-head button{width:34px;height:34px;min-height:34px;padding:0;border-radius:10px;background:#0055ff;color:white;border:0;font-size:22px}\n#ologram .og-card .agendaSub102{font-size:11px;color:#91a4c3;margin:4px 0 12px}\n#ologram #ogCalendar96{background:#0b1525;color:#dce6f4;border:1px solid #253550}\n#ologram #ogCalendar96 .calTop96{background:#8c4548}\n#ologram #ogCalendar96 .calWeek96{background:#0b1525;color:#9aabc1}\n#ologram #ogCalendar96 .calDay96{color:#d5deeb;border-color:#253147}\n#ologram #ogCalendar96 .calDay96:nth-child(7n+1),#ologram #ogCalendar96 .calDay96:nth-child(-n+7){border-color:#253147}\n#ologram #ogCalendar96 .calDay96.out96{color:#4b5a70}\n#ologram #ogCalendar96 .calDay96.hasEvents96:not(.selected96){background:#152b44;color:#a8d1ff}\n#ologram #ogCalendar96 .calDay96.today96:not(.selected96){background:#34232e;color:#f1aaa7}\n#ologram #ogCalendar96 .calDay96.selected96{background:#a75859;color:#fff}\n#ologram #ogGoal109{position:relative;width:100%;height:100%;display:flex;flex-direction:column;justify-content:space-between;padding:18px 19px;border-radius:16px;background:#0b1425;border:1px solid #284779;overflow:hidden;color:#f4f7fc}\n#ologram #ogGoalHeroUnpin109{min-height:34px}\n#ologram .og-import{display:grid;gap:8px;margin-top:8px}#ologram .og-import textarea{min-height:58px;font-size:12px}\n";document.head.append(sharedStyle);const monoStyle=el('style');monoStyle.textContent="\n/* Ologram: original black-and-white art direction, scoped to this workspace. */\nbody.professional{background:#000!important;color:#fff;color-scheme:dark}\n#ologram{color:#fff;--og-bg:#111;--og-border:#282828;--og-text:#fff}\n#ologram .og-top{margin-bottom:10px}#ologram .og-top small{color:#737373;letter-spacing:1.2px;font-size:10px}\n#ologram .og-top button{background:transparent;color:#aaa;border:0}\n#ologram .og-brand{justify-content:flex-start;align-items:center;text-align:left;background:#080808;border:1px solid #252525;padding:22px}\n#ologram .og-brand h1{white-space:pre-line;font-size:clamp(38px,11vw,57px);font-weight:750;line-height:.96;letter-spacing:-.065em;margin:0;color:#fff}\n#ologram .og-card,#ologram .og-metric{background:#101010;border:1px solid #282828;box-shadow:none}\n#ologram button,#ologram .og-nav button{background:#181818;color:#efefef;border-color:#303030}\n#ologram button.og-primary,#ologram button.og-active,#ologram .og-nav button.og-active,#ologram .og-agenda-head button{background:#fff;color:#000;border-color:#fff}\n#ologram .og-card h2,#ologram .og-content b,#ologram .og-metric b{color:#fff}\n#ologram small,#ologram .og-content small,#ologram .og-status,#ologram .og-sub,#ologram .og-card .agendaSub102,#ologram .og-form label{color:#a1a1a1}\n#ologram .og-error{color:#fff;text-decoration:underline}\n#ologram a{color:#eee;text-decoration:underline;text-underline-offset:3px}\n#ologram input,#ologram textarea,#ologram select{background:#080808;color:#fff;border-color:#363636}\n#ologram .og-row{border-color:#252525}\n#ologram .agendaLine102{--agendaAccent:#d4d4d4!important;--agendaTint:#1a1a1a!important;border-left-color:#777;background:#1a1a1a}\n#ologram .agendaTime102,#ologram .agendaCopy102 b{color:#eee}\n#ologram .agendaCopy102 small,#ologram .agendaCopy102 small[data-detail=\"reminder\"],#ologram .agendaEmpty102,#ologram .agendaLine102 .del{color:#aaa}\n#ologram #ogCalendar96{background:#101010;color:#ddd;border:1px solid #333}\n#ologram #ogCalendar96 .calTop96{background:#f1f1f1;color:#111}\n#ologram #ogCalendar96 .calTop96 strong{color:#111}\n#ologram #ogCalendar96 .calWeek96{background:#101010;color:#aaa}\n#ologram #ogCalendar96 .calDay96{color:#ddd;border-color:#292929}\n#ologram #ogCalendar96 .calDay96:nth-child(7n+1),#ologram #ogCalendar96 .calDay96:nth-child(-n+7){border-color:#292929}\n#ologram #ogCalendar96 .calDay96.out96{color:#565656}\n#ologram #ogCalendar96 .calDay96.hasEvents96:not(.selected96){background:#262626;color:#fff}\n#ologram #ogCalendar96 .calDay96.today96:not(.selected96){background:#343434;color:#fff}\n#ologram #ogCalendar96 .calDay96.selected96{background:#eee;color:#080808}\n#ologram #ogCalendar96 .calDay96 .calDot96,#ologram #ogCalendar96 .calDay96.today96 .calDot96{background:#ddd}\n#ologram #ogCalendar96 .calDay96.selected96 .calDot96{background:#111}\n#ologram #ogCalendar96 button:focus-visible{outline-color:#aaa}\n#ologram #ogGoal109{background:#101010;border-color:#303030;color:#fff}\n#ologram .goalHeroHead109>span,#ologram #ogGoalHeroDetail109,#ologram .goalHeroFoot109{color:#aaa}\n#ologram #ogGoalHeroUnpin109{background:#222;border-color:#444;color:#eee}\n#ologram .goalHeroTarget211{filter:grayscale(1)}\nbody.professional #eventDialog102{background:#111;color:#fff;border-color:#333}\nbody.professional #eventDialog102 :is(input,select){background:#080808;color:#fff;border-color:#333}\nbody.professional #eventDialog102 button{background:#fff;color:#000;border-color:#fff}\nbody.professional #eventDialog102 label,body.professional #eventDialog102 small{color:#bbb}\nbody.professional #eventDialog102 h2{color:#fff}\n";document.head.append(monoStyle);const accentStyle=el('style');accentStyle.textContent="\n/* Monochrome UI, original full-colour illustrations and selective reminder accents. */\n#ologram .goalHeroTarget211{filter:none}\n#ologram .goalHeroHead109>span{color:#8ab5ff}\n#ologram #ogGoalHeroUnpin109{color:#8ab5ff;border-color:#416297}\n#ologram #ogCalendar96 .calTop96{background:#c95f59;color:#fff}\n#ologram #ogCalendar96 .calTop96 strong{color:#fff}\n#ologram #ogCalendar96 .calDay96.today96:not(.selected96){background:#382426;color:#f6b6ad}\n#ologram #ogCalendar96 .calDay96.hasEvents96:not(.selected96){background:#172a38;color:#b5d8f6}\n#ologram #ogCalendar96 .calDay96.selected96{background:#c95f59;color:#fff}\n#ologram #ogCalendar96 .calDay96 .calDot96{background:#78b5e3}\n#ologram #ogCalendar96 .calDay96.today96 .calDot96{background:#e18c84}\n#ologram #ogCalendar96 .calDay96.selected96 .calDot96{background:#fff}\n#ologram .agendaLine102:has([data-detail=\"reminder\"]),#ologram .og-reminder-accent{border-left-color:#e1b66f}\n#ologram .agendaCopy102 small[data-detail=\"reminder\"]{color:#e1b66f}\n#ologram .og-reminder-accent .agendaTime102{color:#e1b66f}\n";document.head.append(accentStyle);const dashStyle=el('style');dashStyle.textContent="\n#ologram .og-dash-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 14px}\n#ologram .og-dash-head h2{margin:0}\n#ologram .og-dash-head button{font-size:11px;min-height:32px;padding:5px 9px}\n#ologram .og-dashboard-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}\n#ologram .og-dashboard-summary button{min-width:0;display:grid;gap:4px;text-align:left;background:#171717;border:1px solid #282828;padding:11px 9px;border-radius:12px}\n#ologram .og-dashboard-summary b{font-size:23px;letter-spacing:-.7px;font-variant-numeric:tabular-nums}\n#ologram .og-dashboard-summary small{font-size:10px;line-height:1.25}\n#ologram .og-progress-track{height:5px;background:#303030;border-radius:99px;overflow:hidden;flex:1}\n#ologram .og-progress-fill{height:100%;background:#79b9a2;border-radius:99px;transition:width .25s ease}\n#ologram .og-progress-line{display:flex;align-items:center;gap:10px;margin:8px 0}\n#ologram .og-progress-line small{min-width:36px;text-align:right;font-size:12px;color:#ddd}\n#ologram .og-dash-project{border-bottom:1px solid #272727;padding:12px 0;min-width:0}\n#ologram .og-dash-project:last-child{border:0;padding-bottom:0}\n#ologram .og-project-open{width:100%;display:flex;align-items:center;gap:8px;text-align:left;background:transparent;border:0;padding:0;min-height:30px}\n#ologram .og-project-open b{flex:1;font-size:14px;overflow-wrap:anywhere}\n#ologram .og-project-open span{font-size:11px;color:#aaa}\n#ologram .og-project-meta{display:flex;gap:6px;align-items:center;flex-wrap:wrap}\n#ologram .og-chip{display:inline-flex;align-items:center;gap:4px;padding:3px 7px;border-radius:6px;background:#242424;color:#ccc;font-size:10px;line-height:1.2}\n#ologram .og-chip[data-status=\"En cours\"]{background:#1b303a;color:#a6d8f6}\n#ologram .og-chip[data-status=\"Terminé\"]{background:#20332a;color:#a4d6af}\n#ologram .og-chip[data-status=\"Planning\"]{background:#2c293a;color:#c7b9f4}\n#ologram .og-chip[data-status=\"En pause\"]{background:#342c22;color:#e5c28d}\n#ologram .og-chip[data-status=\"Haute\"]{background:#382426;color:#f0a8a0}\n#ologram .og-task-inline{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #222}\n#ologram .og-task-inline:last-child{border:0}\n#ologram .og-task-inline button{width:28px;height:28px;min-height:28px;padding:0;border-radius:8px;font-size:15px;flex-shrink:0}\n#ologram .og-task-inline button[data-done=\"true\"]{color:#a7d6b7;background:#1f3025;border-color:#36513e}\n#ologram .og-task-inline div{flex:1;min-width:0}\n#ologram .og-task-inline b{display:block;font-size:12px;line-height:1.35;overflow-wrap:anywhere}\n#ologram .og-task-inline small{display:block;margin-top:3px;font-size:10px}\n#ologram .og-task-inline b[data-done=\"true\"]{text-decoration:line-through;color:#777}\n#ologram .og-dash-tabs{display:flex;gap:5px;flex-wrap:wrap;margin:7px 0 8px}\n#ologram .og-dash-tabs button{font-size:11px;min-height:31px;padding:5px 9px;border-radius:9px}\n#ologram .og-dash-tabs button.og-active{background:#eee;color:#111}\n#ologram .og-history-chart{display:block;width:100%;height:auto;margin:8px 0 0;overflow:visible}\n#ologram .og-history-caption{font-size:11px;color:#aaa}\n#ologram .og-task-group h3{font-size:13px;margin:0 0 3px;color:#eee}\n#ologram .og-task-group{padding:10px 0;border-bottom:1px solid #282828}\n#ologram .og-task-group:last-child{border:0}\n#ologram .og-home-tools{display:flex;gap:8px;flex-wrap:wrap}\n#ologram .og-home-tools button{flex:1;font-size:12px;min-height:37px}\n";document.head.append(dashStyle);const notionStyle=el('style');notionStyle.textContent="\n#ologram .og-notion-intro{display:grid;gap:12px}\n#ologram .og-notion-intro h2{font-size:15px;letter-spacing:.1px;margin:0}\n#ologram .og-notion-intro .og-home-tools button{min-height:40px}\n#ologram .og-priority-project{background:#151515;border:1px solid #2b2b2b;border-radius:12px;padding:12px;margin:8px 0}\n#ologram .og-priority-project:last-child{margin-bottom:0}\n#ologram .og-priority-project .og-project-open{align-items:flex-start}\n#ologram .og-priority-project .og-project-open b{font-size:15px}\n#ologram .og-priority-project .og-task-inline:last-child{padding-bottom:0}\n#ologram .og-quick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}\n#ologram .og-quick-grid button{display:flex;align-items:center;text-align:left;gap:9px;min-width:0;min-height:52px;padding:9px;background:#171717;border-color:#2a2a2a;border-radius:10px}\n#ologram .og-quick-grid button span:first-child{font-size:19px;flex-shrink:0}\n#ologram .og-quick-grid button b{font-size:12px;flex:1;overflow-wrap:anywhere}\n#ologram .og-quick-grid button small{color:#777;font-size:12px}\n#ologram .og-resource-link{display:block;padding:12px 0;border-bottom:1px solid #282828;overflow-wrap:anywhere}\n#ologram .og-notion-tagline{font-size:10px;letter-spacing:1.6px;color:#aaa;margin:0}\n#ologram .og-section-note{font-size:11px;color:#aaa;line-height:1.4;margin:0 0 7px}\n";document.head.append(notionStyle);const menuStyle=el('style');menuStyle.textContent="\n/* The original LifeQuest shortcut rail, in Ologram's monochrome palette. */\n#ologram .og-nav{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px;margin:8px 0 16px}\n#ologram .og-nav::-webkit-scrollbar{display:none}\n#ologram .og-nav button{flex:0 0 calc((100% - 16px)/3);min-width:0;min-height:44px;white-space:nowrap;scroll-snap-align:start;font-size:13px;font-weight:650;padding:10px 6px;border-radius:11px;background:#ffffff0b;color:#b8b8b8;border:1px solid #252525}\n#ologram .og-nav button.og-active{background:#ffffffed;color:#080808;border-color:#ffffffed}\n#ologram .og-note-editor{min-height:180px;resize:vertical;line-height:1.55}\n#ologram .og-note-save-status{display:block;margin-top:8px;font-size:11px}\n#ologram .og-reminder-redirect{margin:8px 0 0;width:100%;font-size:12px}\n";document.head.append(menuStyle);const recStyle=el('style');recStyle.textContent="\n#ologram .rec-entry{display:flex;align-items:center;width:100%;text-align:left;gap:12px;padding:14px;background:#141414;border:1px solid #554534;border-radius:14px;margin:10px 0}\n#ologram .rec-entry strong{display:block;color:white;font-size:15px}\n#ologram .rec-entry small{display:block;color:#c3ab8b;margin-top:4px;font-size:11px}\n#ologram .rec-kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:12px 0}\n#ologram .rec-kpi{padding:10px;border:1px solid #2e2e2e;border-radius:11px;background:#171717;min-width:0}\n#ologram .rec-kpi b{font-size:clamp(14px,4.6vw,23px);display:block;letter-spacing:-.7px;overflow-wrap:anywhere}\n#ologram .rec-kpi small{font-size:10px}\n#ologram .rec-chart{width:100%;height:auto;display:block;margin:10px 0}\n#ologram .rec-check{display:flex;gap:9px;align-items:flex-start;padding:11px 0;border-bottom:1px solid #292929}\n#ologram .rec-check input{width:18px;height:18px;flex-shrink:0;margin:2px 0;accent-color:#79b9a2}\n#ologram .rec-check b,#ologram .rec-row b{display:block;font-size:13px;overflow-wrap:anywhere}\n#ologram .rec-check small,#ologram .rec-row small{font-size:11px;line-height:1.45;display:block;margin-top:4px}\n#ologram .rec-filters,#ologram .rec-row-edit{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7px;margin:9px 0}\n#ologram .rec-filters input{grid-column:1/-1}\n#ologram .rec-row{padding:11px 0;border-bottom:1px solid #292929}\n#ologram .rec-warning{border-left:2px solid #d4ad72;padding-left:10px;font-size:12px;color:#ddd;line-height:1.5}\n";document.head.append(recStyle);
const back=document.getElementById('backPersonal');back.textContent='← Personnel';root.replaceChildren();const top=el('div','og-top');top.append(back,el('strong','og-brand-mini432','Ologram.'));const more=btn('Plus',()=>{projectFilter='';setTab('more')},'og-more432');more.setAttribute('aria-label','Menu Ologram : notes, ressources et réglages');top.append(more);const hero=el('div','og-hero');root.append(top,hero);const nav=el('nav','og-nav'), panel=el('div'), status=el('p','og-status');nav.setAttribute('aria-label','Navigation Ologram');root.append(nav,panel,status);let renderedHero='';
const persist=()=>{try{const previous=localStorage.getItem(key);if(previous){try{const old=JSON.parse(previous);if(kinds.some(k=>Array.isArray(old[k])&&old[k].length)&&!localStorage.getItem('livequest-ologram-safety-262'))localStorage.setItem('livequest-ologram-safety-262',previous)}catch{}}localStorage.setItem(key,JSON.stringify(data));storageError='';return true}catch{storageError='Sauvegarde impossible sur cet appareil. Exporte une copie.';return false}};
function ogTaskKey221(x){return JSON.stringify([agendaNorm220(x.title),x.project||'',x.date||''])}
function ogSameTask221(a,b){return a.id===b.id||ogTaskKey221(a)===ogTaskKey221(b)||!!(a.url&&b.url&&a.url===b.url&&agendaNorm220(a.title)===agendaNorm220(b.title))}
function ogCleanTasks221(){const out=[];let changed=false;for(const x of data.tasks){const old=out.find(y=>ogSameTask221(y,x));if(!old){out.push(x);continue}changed=true;const notes=[old.notes,x.notes].filter(Boolean);if(notes.length)old.notes=[...new Set(notes)].join('\n');if(x.status==='Terminé')old.status='Terminé';if(x.dailyFocusPinned429){old.dailyFocusPinned429=true;old.homePriority=true;old.priority='Haute';if(x.focusGroup)old.focusGroup=x.focusGroup}for(const p of ['url','project','date'])if(!old[p]&&x[p])old[p]=x[p]}if(changed){try{if(!localStorage.getItem('livequest-ologram-before-dedup-221'))localStorage.setItem('livequest-ologram-before-dedup-221',JSON.stringify(data))}catch{}data.tasks=out;persist()}return changed}

const setTab=(t)=>{const change=tab!==t;if(t==='agenda'&&change)selectedDetail221=false;tab=t;editing=null;renderOG();if(change)window.scrollTo(0,0)};
const card=(title)=>{const c=el('section','og-card');if(title)c.append(el('h2','',title));panel.append(c);return c};
const empty=(c,t)=>c.append(el('small','',t));
const safeUrl=(url)=>{try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}};
function linkNode(url){const href=safeUrl(url);if(!href)return null;const a=el('a','','Ouvrir la source ↗');a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a}
function field(form,label,name,type='text',value='',opts){const wrap=el('label','',label);let input;if(type==='select'){input=el('select');for(const opt of opts){const o=el('option','',opt);o.value=opt;input.append(o)}}else if(type==='textarea')input=el('textarea');else{input=el('input');input.type=type;if(type==='number'){input.min='0';input.step='.01'}}input.name=name;input.value=value??'';wrap.append(input);form.append(wrap);return input}
function row(c,title,detail,actions=[],url='',done=false){const r=el('div','og-row'),b=el('div','og-content');b.append(el('b',done?'og-done':'',title));if(detail)b.append(el('small','',detail));const a=linkNode(url);if(a)b.append(a);r.append(b,...actions);c.append(r);return r}
function projectName(id){return data.projects.find(p=>p.id===id)?.title||''}
const statuses={projects:['À vérifier','Planning','En cours','En pause','Terminé','Archivé'],tasks:['À vérifier','À faire','En cours','Terminé','Archivé'],goals:['À faire','En cours','Terminé','Archivé'],invoices:['À vérifier','À établir','Envoyée','Payée','En retard','Annulée'],documents:['À vérifier','Référence','Archivé'],links:['Référence','Archivé']};
function formRecord(c,k,old,preset=''){const f=el('form','og-form');field(f,k==='invoices'?'Facture / référence':'Titre','title','text',old?.title).required=true;if(k!=='projects'&&k!=='links'){const p=field(f,'Projet associé','project','select','', ['']);for(const pr of data.projects){const o=el('option','',pr.title);o.value=pr.id;p.append(o)}p.value=old?.project||preset||''}field(f,'État','status','select',old?.status||statuses[k][0],statuses[k]);if(k==='tasks'||k==='projects'){field(f,'Priorité','priority','select',old?.priority||'Moyenne',['Basse','Moyenne','Haute']);field(f,'Afficher en priorité sur l’accueil','homePriority','select',old?.homePriority?'Oui':'Non',['Non','Oui'])}if(k==='tasks'){const pr=data.projects.find(x=>x.id===(old?.project||preset));if(pr){const defs=focusDefs273(pr),choices=[...defs,otherFocus273];const sel=field(f,'Objectif associé','focusGroup','select','',['']);for(const d of choices){const opt=el('option','',d[1]);opt.value=d[0];sel.append(opt)}sel.options[0].textContent='Classement automatique';sel.value=old?.focusGroup||''}}if(!['links','documents'].includes(k))field(f,'Échéance','date','date',old?.date);if(k==='invoices'){field(f,'Montant (€)','amount','number',old?.amount);field(f,'Type','direction','select',old?.direction||'Client',['Client','Fournisseur'])}field(f,'Notes','notes','textarea',old?.notes);field(f,'Lien source (facultatif)','url','url',old?.url);const actions=el('div','og-actions'),submit=el('button','og-primary',old?'Enregistrer':'Ajouter');submit.type='submit';actions.append(submit,btn('Annuler',()=>{editing=null;renderOG()}));f.append(actions);f.onsubmit=e=>{e.preventDefault();const x=Object.fromEntries(new FormData(f));x.title=x.title.trim();if(!x.title)return;if(x.url&&!safeUrl(x.url)){alert('Lien non valide');return}if(x.amount!==undefined)x.amount=x.amount===''?null:Number(x.amount);if(x.homePriority!==undefined)x.homePriority=x.homePriority==='Oui';if(k==='tasks'&&data.tasks.some(y=>y!==old&&ogSameTask221(y,x))){alert('Cette tâche existe déjà.');return}if(old)Object.assign(old,x);else data[k].push({id:uid(),...x});persist();editing=null;renderOG()};c.append(f)}
const isClosed=x=>['Terminé','Archivé','Annulée','Payée'].includes(x.status);
function records(k,c,filter=''){const items=data[k].filter(x=>!filter||x.project===filter).sort((a,b)=>Number(isClosed(a))-Number(isClosed(b))||Number(!!b.pinned)-Number(!!a.pinned));if(!items.length)empty(c,'Aucun élément enregistré.');for(const x of items){let details=[x.status,projectName(x.project),x.date,x.amount!=null?Number(x.amount).toLocaleString('fr-FR',{style:'currency',currency:'EUR'}):'',x.direction,x.notes].filter(Boolean).join(' · ');const actions=[];if(k==='goals'||k==='tasks'){const check=btn(x.status==='Terminé'?'✓':'□',()=>{const r=check.closest('.og-row');if(r)animateTaskCheck435(x,check,r,r.querySelector('.og-content small'),false,r,'Terminé')});check.classList.add('og-task-check436');check.setAttribute('aria-label',(x.status==='Terminé'?'Réouvrir ':'Terminer ')+x.title);actions.push(check)}if(k==='goals')actions.push(btn(x.pinned?'★':'☆',()=>{const was=!!x.pinned;for(const g of data.goals)g.pinned=false;x.pinned=!was;persist();renderOG()}));if(k==='projects')actions.push(btn('Ouvrir',()=>{projectFilter=x.id;renderOG()},'og-primary'));actions.push(btn('Modifier',()=>{editing={k,id:x.id};renderOG()}));const recordRow=row(c,x.title,details,actions,x.url,x.status==='Terminé');if(k==='goals'||k==='tasks')recordRow.classList.add('og-checkable436');if(k==='tasks'){const mark=taskProjectMark454(x);if(mark)recordRow.prepend(mark)}if(editing?.k===k&&editing.id===x.id){formRecord(c,k,x);c.append(btn('Supprimer',()=>{if(confirm('Supprimer cet élément ? Les autres données sont conservées.')){data[k]=data[k].filter(a=>a.id!==x.id);persist();editing=null;if(k==='projects')projectFilter='';renderOG()}}))}}}
function collection(k,filter=''){const c=card(labels[k]);c.append(btn('+ Ajouter',()=>{editing={k,id:null};renderOG()},'og-primary'));if(editing?.k===k&&!editing.id)formRecord(c,k,null,filter);records(k,c,filter);return c}
function appointments(c,events){events=[...new Map(events.map(e=>[agendaEventKey220(e),e])).values()];if(!events.length)empty(c,'Aucun rendez-vous.');for(const e of events){const r=agendaReminder102(e);c.append(agendaRow102(e.t,e.date,r&&reminderActive105(r)?'Rappel à '+agendaTime102(r.at):'Rendez-vous commun',()=>{if(!confirm('Supprimer ce rendez-vous des deux agendas ?'))return;const i=s.events.indexOf(e);if(i>=0)s.events.splice(i,1);s.reminders=s.reminders.filter(x=>x.sent||!agendaReminderMatches107(x,e));save();extras();reminderList();renderOG()}))}}
function reminderCard(c){const list=s.reminders.filter(r=>(r.scope==='ologram'||r.ologramShared===true)&&!s.events.some(e=>agendaReminderMatches107(r,e))).sort((a,b)=>a.at-b.at);const scroll=el('div','og-scroll261');scroll.setAttribute('aria-label','Liste des rappels professionnels');scroll.tabIndex=0;c.append(el('small','',list.length+' rappel(s)'),scroll);if(!list.length)empty(scroll,'Aucun rappel professionnel.');for(const r of list){const line=agendaRow102(r.body,r.at,'Rappel · '+(r.sent?'Envoyé':r.at>Date.now()?'À venir':'Passé'),()=>{if(!confirm('Supprimer ce rappel professionnel ?'))return;s.reminders=s.reminders.filter(x=>x.id!==r.id);save();renderOG()});line.classList.add('og-reminder-accent');scroll.append(line)}const f=el('form','og-form');field(f,'Objet','title').required=true;field(f,'Date et heure','at','datetime-local',selected+'T09:00').required=true;const b=el('button','og-primary','Créer le rappel professionnel');b.type='submit';f.append(b);f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));const at=+new Date(v.at);if(!v.title.trim()||!Number.isFinite(at)||at<=Date.now()){alert('Indique une date future.');return}agendaPersist110();const added=agendaAddManual220(v.title.trim(),at,'ologram');save();renderOG();if(!added)alert('Ce rappel existe déjà.')};c.append(f)}

function cloneHeader(id,prefix){const n=document.getElementById(id).cloneNode(true);n.hidden=false;for(const x of [n,...n.querySelectorAll('[id]')])if(x.id)x.id=prefix+x.id[0].toUpperCase()+x.id.slice(1);return n}
function proDue(){return [...data.tasks,...data.goals,...data.invoices,...data.projects].filter(x=>x.date&&!isClosed(x))}
function calendarHeader(){const c=cloneHeader('questCalendar96','og');c.id='ogCalendar96';const g=c.querySelector('.calGrid96'),month=c.querySelector('strong');const move=n=>{cursor=new Date(cursor.getFullYear(),cursor.getMonth()+n,1,12);selected=calendarDate96(cursor);selectedDetail221=true;renderOG()};c.querySelector('#ogCalPrev96').onclick=()=>move(-1);c.querySelector('#ogCalNext96').onclick=()=>move(1);const y=cursor.getFullYear(),m=cursor.getMonth(),first=new Date(y,m,1,12),off=(first.getDay()+6)%7,rows=Math.ceil((off+new Date(y,m+1,0).getDate())/7),due=proDue();month.textContent=first.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});g.replaceChildren();g.style.setProperty('--cal-rows',rows);for(let i=0;i<rows*7;i++){const d=new Date(y,m,1-off+i,12),k=calendarDate96(d),count=s.events.filter(e=>e.date.slice(0,10)===k).length+due.filter(x=>x.date===k).length+s.reminders.filter(r=>r.scope==='ologram'&&calendarDate96(new Date(r.at))===k).length;const b=btn('',()=>{const same=selectedDetail221&&k===selected;selected=k;cursor=d;selectedDetail221=true;renderOG();if(same)openEvent102(k)},'calDay96'+(d.getMonth()!==m?' out96':'')+(k===day()?' today96':'')+(k===selected?' selected96':'')+(count?' hasEvents96':''));b.append(el('span','',String(d.getDate())));if(count)b.append(el('i','calDot96'));b.setAttribute('aria-label',d.toLocaleDateString('fr-FR',{dateStyle:'full'})+(count?' · '+count+' éléments':''));b.setAttribute('aria-pressed',String(k===selected));g.append(b)}return c}
function goalHeader(){const c=cloneHeader('questGoal109','og');c.id='ogGoal109';const pinned=data.goals.find(x=>x.pinned&&!isClosed(x));c.querySelector('#ogGoalHeroTitle109').textContent=pinned?.title||'Aucun objectif épinglé';c.querySelector('#ogGoalHeroDetail109').textContent=pinned?'Ton objectif professionnel à garder en tête.':'Épingle un objectif dans la liste pour le retrouver ici.';c.querySelector('#ogGoalHeroCount109').textContent=data.goals.filter(x=>!isClosed(x)).length+' en cours · '+data.goals.filter(isClosed).length+' terminé(s) ou archivé(s)';const unpin=c.querySelector('#ogGoalHeroUnpin109');unpin.hidden=!pinned;unpin.onclick=()=>{if(pinned){pinned.pinned=false;persist();renderOG()}};return c}
function renderHeader(){if(tab!=='agenda'&&tab!=='goals'){hero.hidden=true;renderedHero='';return}hero.hidden=false;const mode=tab==='agenda'?'agenda':tab==='goals'?'goals':'brand';const change=renderedHero!==mode;let n;if(mode==='agenda')n=calendarHeader();else if(mode==='goals')n=goalHeader();else{n=el('div','og-brand');n.append(el('h1','','Ologram\nProduction.'))}hero.replaceChildren(n);if(change&&renderedHero&&n.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)n.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});renderedHero=mode}

function agenda(){const c=card(''),h=el('div','og-agenda-head');h.append(el('h2','',selectedDetail221?new Date(selected+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}):'À venir'),btn('+',()=>openEvent102(selected)));c.append(h);if(selectedDetail221){c.append(btn('← Tous les rendez-vous à venir',()=>{selectedDetail221=false;renderOG()}));const items=s.events.filter(e=>e.date.slice(0,10)===selected).sort((a,b)=>a.date.localeCompare(b.date));const due=proDue().filter(x=>x.date===selected);if(items.length)appointments(c,items);else if(!due.length)empty(c,'Aucun rendez-vous.');for(const x of due)row(c,x.title,'Échéance professionnelle · '+x.status)}else{c.append(el('p','agendaSub102','Aujourd’hui et les 4 prochains jours · rendez-vous communs'));const base=new Date(day()+'T12:00:00');for(let i=0;i<5;i++){const d=new Date(base);d.setDate(d.getDate()+i);const k=calendarDate96(d),items=s.events.filter(e=>e.date.slice(0,10)===k&&+new Date(e.date)>Date.now()).sort((a,b)=>a.date.localeCompare(b.date)),due=proDue().filter(x=>x.date===k);if(i>1&&!items.length&&!due.length)continue;const group=agendaGroup102(c,k);if(!items.length&&!due.length)group.append(agendaEmpty102('Aucun rendez-vous'));else if(items.length)appointments(group,items);for(const x of due)row(group,x.title,'Échéance professionnelle · '+x.status)}}const reminderLink=card('');reminderLink.append(btn('Voir les rappels professionnels',()=>setTab('reminders'),'og-reminder-redirect'))}
function mergePrivate(incoming){if(incoming.version!==1||!kinds.some(k=>Array.isArray(incoming[k])))throw Error('Format non reconnu');const prepared={};for(const k of kinds){if(incoming[k]!==undefined&&!Array.isArray(incoming[k]))throw Error('Collection invalide');prepared[k]=(incoming[k]||[]).map(x=>{if(!x||typeof x.id!=='string'||typeof x.title!=='string'||!x.title.trim())throw Error('Élément invalide');const clean={id:x.id.slice(0,180),title:x.title.slice(0,300)};for(const p of ['status','project','date','notes','url','direction','priority','shortcut'])if(typeof x[p]==='string')clean[p]=x[p].slice(0,12000);if(clean.url&&!safeUrl(clean.url))delete clean.url;if(x.amount!==null&&x.amount!==undefined&&Number.isFinite(Number(x.amount)))clean.amount=Number(x.amount);if(x.pinned===true)clean.pinned=true;if(x.homePriority===true)clean.homePriority=true;if(k==='tasks'&&x.dailyFocusPinned429===true)clean.dailyFocusPinned429=true;if(k==='projects'&&Array.isArray(x.calendarEvents))clean.calendarEvents=cleanProjectEvents266(x.calendarEvents);if(k==='projects'&&Array.isArray(x.team))clean.team=cleanTeam270(x.team);if(k==='projects'&&cleanBudget273(x.budget273))clean.budget273=cleanBudget273(x.budget273);if(k==='projects'&&cleanProductionBudget464(x.productionBudget464))clean.productionBudget464=cleanProductionBudget464(x.productionBudget464);if(k==='projects'&&typeof x.focusSelected273==='string')clean.focusSelected273=x.focusSelected273.slice(0,100);if(k==='tasks'&&typeof x.focusGroup==='string')clean.focusGroup=x.focusGroup.slice(0,100);if(Array.isArray(x.aliases))clean.aliases=x.aliases.filter(a=>typeof a==='string').slice(0,15).map(a=>a.slice(0,300));return clean})}const projectMap=new Map();const norm=agendaNorm220;for(const x of prepared.projects){const names=[x.title,...(x.aliases||[])].map(norm),old=data.projects.find(y=>y.id===x.id||(x.url&&y.url===x.url)||names.includes(norm(y.title)));if(old){projectMap.set(x.id,old.id);if(!old.budget273&&x.budget273)old.budget273=x.budget273;if(!old.productionBudget464&&x.productionBudget464)old.productionBudget464=x.productionBudget464;if(!old.focusSelected273&&x.focusSelected273)old.focusSelected273=x.focusSelected273;if(x.team?.length){const prev=cleanTeam270(old.team);old.team=[...prev,...x.team.filter(m=>!prev.some(n=>n.id===m.id||agendaNorm220(n.name)===agendaNorm220(m.name)&&agendaNorm220(n.role)===agendaNorm220(m.role)))]}if(!old.notes&&x.notes)old.notes=x.notes;if(x.calendarEvents?.length){const prev=cleanProjectEvents266(old.calendarEvents);const ids=new Set(prev.map(e=>e.id));old.calendarEvents=[...prev,...x.calendarEvents.filter(e=>!ids.has(e.id))]}if(old.seed262&&x.notes&&old.notes?.startsWith('Dossier en développement.')){old.notes=x.notes;delete old.seed262}if(!old.url&&x.url)old.url=x.url;if(x.homePriority&&old.homePriority===undefined){old.homePriority=true;if(!old.priority||old.priority==='Moyenne')old.priority='Haute'}}else{data.projects.push(x);projectMap.set(x.id,x.id)}}for(const k of kinds.filter(k=>k!=='projects')){for(const x of prepared[k]){if(projectMap.has(x.project))x.project=projectMap.get(x.project);const old=data[k].find(y=>y.id===x.id||(k==='tasks'&&(ogSameTask221(y,x)||(x.homePriority&&norm(y.title)===norm(x.title)&&(y.project||'')===(x.project||'')&&(!x.date||!y.date))))||(k==='links'&&x.url&&x.url===y.url));if(old){if(k==='tasks'&&!old.focusGroup&&x.focusGroup)old.focusGroup=x.focusGroup;if(k==='tasks'&&x.dailyFocusPinned429&&old.dailyFocusPinned429===undefined)old.dailyFocusPinned429=true;if(old.seed262&&x.notes){if(!old.notes)old.notes=x.notes;if(k==='tasks'&&x.id.startsWith(chessId271+'-')&&chessRows271.some(a=>chessId271+'-'+a[0]===x.id&&old.title===a[1]))old.title=x.title;delete old.seed262}if(x.homePriority&&old.homePriority===undefined){old.homePriority=true;if(!old.priority||old.priority==='Moyenne')old.priority='Haute'}if(!old.shortcut&&x.shortcut)old.shortcut=x.shortcut;if(!old.url&&x.url)old.url=x.url}else data[k].push(x)}}if(typeof incoming.note==='string'&&!data.note)data.note=incoming.note.slice(0,100000);if(!persist())throw Error(storageError);if(Array.isArray(incoming.reminders)){agendaPersist110();let changed=false;for(const item of incoming.reminders.slice(0,20)){if(!item||typeof item.body!=='string'||!item.body.trim()||item.body.length>300||typeof item.at!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(item.at))continue;const at=+new Date(item.at);if(!Number.isFinite(at)||at<=Date.now())continue;changed=agendaAddManual220(item.body.trim(),at,'ologram')||changed}if(changed){save();reminderList();extras()}}renderOG()}
function readPrivateLink(raw=location.href,automatic=false){try{const u=new URL(raw,location.href);if(u.origin!==location.origin||u.pathname.replace(/\/$/,'').replace(/\/index\.html$/,'')!==location.pathname.replace(/\/$/,'').replace(/\/index\.html$/,''))throw Error('Ce lien ne correspond pas à LifeQuest');const params=new URLSearchParams(u.hash.slice(1)),payload=params.get('ogImport');if(params.has('ogPlan')){privateProductionBudgetLink464(raw,automatic);return}if(!payload){if(!automatic)throw Error('Aucune donnée Ologram dans ce lien');return}if(payload.length>500000)throw Error('Import trop volumineux');const incoming=JSON.parse(payload);mergePrivate(incoming);if(automatic){params.delete('ogImport');history.replaceState(null,'',location.pathname+location.search+(params.size?'#'+params.toString():''))}view('ologram');tab='home';projectFilter='';renderOG();alert('Données Ologram importées sur cet appareil, sans doublons.')}catch(e){if(!automatic||location.hash.includes('ogImport=')||location.hash.includes('ogPlan='))alert('Import impossible : '+e.message)}}
function backup(c){const actions=el('div','og-actions'),input=el('input');input.type='file';input.accept='.json,application/json';input.hidden=true;const download=()=>{const a=el('a'),u=URL.createObjectURL(new Blob([JSON.stringify({version:1,...data},null,2)],{type:'application/json'}));a.href=u;a.download='Ologram-sauvegarde.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};const f=el('form','og-import'),t=el('textarea');t.placeholder='Colle ici ton lien privé Ologram';t.required=true;const b=el('button','og-primary','Importer les données');b.type='submit';f.append(t,b);f.hidden=true;f.onsubmit=e=>{e.preventDefault();readPrivateLink(t.value.trim())};actions.append(btn('Importer un lien privé',()=>{f.hidden=!f.hidden;if(!f.hidden)t.focus()},'og-primary'),btn('Fichier',()=>input.click()),btn('Exporter',download));c.append(actions,f,input);input.onchange=async()=>{const file=input.files[0];if(!file)return;try{if(file.size>5e6)throw Error('Fichier trop volumineux');mergePrivate(JSON.parse(await file.text()))}catch(e){alert('Import impossible : '+e.message)}finally{input.value=''}};empty(c,'Données locales privées. Les imports fusionnent les fiches sans remplacer les fiches existantes.')}


let dashFilter222='active',taskFilter222='open';
const dashHistoryKey222='livequest-ologram-progress-v1';
function dashStats222(tasks){const list=tasks.filter(x=>x.status!=='Archivé');const done=list.filter(x=>x.status==='Terminé').length;return {total:list.length,done,open:list.length-done,pct:list.length?Math.round(done/list.length*100):null}}
function dashHistory222(){let hist=[];try{const x=JSON.parse(localStorage.getItem(dashHistoryKey222)||'[]');if(Array.isArray(x))hist=x.filter(x=>x&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&Number.isFinite(x.pct)&&x.pct>=0&&x.pct<=100)}catch{}const stats=dashStats222(data.tasks);if(stats.pct!==null){const current={date:day(),pct:stats.pct,done:stats.done,total:stats.total};hist=hist.filter(x=>x.date!==current.date);hist.push(current);hist.sort((a,b)=>a.date.localeCompare(b.date));hist=hist.slice(-90);try{localStorage.setItem(dashHistoryKey222,JSON.stringify(hist))}catch{}}return hist}
function dashHeading222(c,title,action,fn){const head=el('div','og-dash-head');head.append(el('h2','',title));if(action)head.append(btn(action,fn));c.append(head)}
function dashChip222(t){const e=el('span','og-chip',t);e.dataset.status=t;return e}
function dashBar222(parent,stats){const line=el('div','og-progress-line'),track=el('div','og-progress-track'),fill=el('div','og-progress-fill');fill.style.width=(stats.pct??0)+'%';track.append(fill);track.setAttribute('role','progressbar');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','100');if(stats.pct!==null)track.setAttribute('aria-valuenow',String(stats.pct));line.append(track,el('small','',stats.pct===null?'—':stats.pct+'%'));parent.append(line)}
/* A checked task is saved first, then acknowledged visually before refreshing the view. */
const taskAnimations435=new Set();
function shouldFadeTask435(r){
 if(tab==='home')return true;
 if(tab==='tasks')return ['open','due','priority'].includes(taskView261);
 if(tab==='projects'&&projectFilter){
  if(projectTab263==='overview')return !!r.closest('.og-focus-actions273,.og-card');
  if(projectTab263==='tasks')return projectTasks263==='open';
  if(projectTab263==='planning')return true;
 }
 return false
}
function animateTaskCheck435(t,b,r,detail,vanish=false,wrapper=r,finishedLabel='Terminée'){
 if(b.disabled)return;
 const old=t.status,completed=t.status==='Terminé';t.status=completed?'À faire':'Terminé';
 if(!persist()){t.status=old;renderOG();alert(storageError||'Impossible de sauvegarder cette tâche.');return}
 if(completed){renderOG();return}
 b.disabled=true;b.textContent='✓';b.dataset.done='true';b.setAttribute('aria-label','Validée : '+t.title);
 r.classList.add('og-task-complete435');b.classList.add('og-check-confirm435');
 if(detail){detail.textContent=finishedLabel;detail.classList.add('og-check-meta435');detail.setAttribute('role','status')}
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const token={r,wrapper};taskAnimations435.add(token);
 const finish=()=>{taskAnimations435.delete(token);if(!root.hidden&&r.isConnected&&!Array.from(taskAnimations435).some(x=>x.r.isConnected))renderOG()};
 setTimeout(()=>{if(!r.isConnected){taskAnimations435.delete(token);return}if(vanish&&!reduced){wrapper.classList.add('og-task-fade435');setTimeout(finish,300)}else finish()},reduced?450:650);
}
function taskReminderLabel457(t){const r=s.reminders.find(x=>x.taskId===t.id&&!x.sent&&Number.isFinite(Number(x.at)));return r?'Rappel à '+new Date(Number(r.at)).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):''}
function dashTask222(parent,t){
 const r=el('div','og-task-inline og-checkable436'),done=t.status==='Terminé',date=t.date?new Date(t.date+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short'}):'',copy=el('div'),title=el('b','',t.title),detail=el('small','',[t.status,date,taskReminderLabel457(t)].filter(Boolean).join(' · '));
 const b=btn(done?'✓':'○',()=>animateTaskCheck435(t,b,r,detail,shouldFadeTask435(r),r.closest('.og-p-task263,.og-home-task432')||r,['Terminée',date].filter(Boolean).join(' · ')));
 b.classList.add('og-task-check436');b.dataset.done=String(done);b.setAttribute('aria-label',(done?'Réouvrir ':'Terminer ')+t.title);title.dataset.done=String(done);copy.append(title);if(detail.textContent)copy.append(detail);r.append(b);const mark=taskProjectMark454(t);if(mark)r.append(mark);r.append(copy);
 if(t.priority&&t.priority!=='Moyenne')r.append(dashChip222(t.priority));parent.append(r)
}
function dashChart222(c,hist){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 310 108');svg.setAttribute('class','og-history-chart');svg.setAttribute('role','img');svg.setAttribute('aria-label','Historique de la proportion de tâches terminées');const add=(tag,attrs,txt)=>{const a=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))a.setAttribute(k,String(v));if(txt!==undefined)a.textContent=txt;svg.append(a);return a};for(const p of [0,50,100]){const y=88-p*.72;add('line',{x1:30,x2:304,y1:y,y2:y,stroke:'#303030','stroke-dasharray':'3 4'});add('text',{x:0,y:y+3,fill:'#777','font-size':9},p+'%')}const list=hist.slice(-14),points=list.map((x,i)=>[list.length===1?167:30+i*274/(list.length-1),88-x.pct*.72]);if(points.length>1){const path=points.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');add('path',{d:path+' L '+points.at(-1)[0]+' 88 L '+points[0][0]+' 88 Z',fill:'#79b9a2','fill-opacity':.10});add('path',{d:path,stroke:'#79b9a2','stroke-width':2,fill:'none','stroke-linejoin':'round','stroke-linecap':'round'})}for(const [i,p] of points.entries()){const dot=add('circle',{cx:p[0],cy:p[1],r:3,fill:'#79b9a2'});const title=document.createElementNS(ns,'title');title.textContent=list[i].date+' : '+list[i].pct+' %';dot.append(title)}if(list.length){const fmt=d=>d.slice(8,10)+'/'+d.slice(5,7);add('text',{x:points[0][0],y:104,fill:'#888','font-size':9,'text-anchor':list.length===1?'middle':'start'},fmt(list[0].date));if(list.length>1)add('text',{x:304,y:104,fill:'#888','font-size':9,'text-anchor':'end'},fmt(list.at(-1).date))}c.append(svg,el('small','og-history-caption',list.length>1?'Progression quotidienne réelle · '+list.length+' relevés':list.length?'Premier relevé enregistré. La courbe se construit au fil des jours.':'Aucune tâche enregistrée : pas encore de données.'))}
function dashTabs222(c,items,current,fn){const r=el('div','og-dash-tabs');for(const [v,t] of items)r.append(btn(t,()=>fn(v),current===v?'og-active':''));c.append(r)}

const quick223=[['projects','🎬','Projets','Projets & productions'],['planning','📅','Planning','Tâches & planning'],['teams','👥','Équipes','Équipes & collaborateurs'],['invoices','🧾','Factures','Devis & facturation'],['finance','💶','Finances','Comptabilité & finances'],['payments','🧩','À régler','Encaissements et paiements'],['clients','🤝','Clients','Clients & commercial'],['legal','📁','Juridique','Administration & juridique'],['creation','🎨','Création','Création & ressources'],['archives','🗄️','Archives','Archives']];
let resource223='';
function openProject223(p){if(!p)return;rotateFocus274(p);projectReturn263=tab==='home'?'home':'projects';tab='projects';projectFilter=p.id;projectTab263='overview';projectTasks263='open';editing=null;renderOG();window.scrollTo(0,0)}
function quickOpen223(k){projectFilter='';editing=null;if(k==='projects'||k==='invoices'){setTab(k);return}if(k==='planning'){setTab('agenda');return}resource223=k;setTab('resource')}
function quickGrid223(){const c=card('');dashHeading222(c,'Accès rapides');const g=el('div','og-quick-grid');for(const [k,icon,title] of quick223){const b=btn('',()=>quickOpen223(k));b.append(el('span','',icon),el('b','',title),el('small','','›'));g.append(b)}c.append(g)}
function priority223(){const c=card('');dashHeading222(c,'En priorité','Projets',()=>{projectFilter='';setTab('projects')});const displayed=new Set(),projects=data.projects.filter(p=>!isClosed(p)&&(p.homePriority||p.priority==='Haute'||data.tasks.some(t=>t.project===p.id&&!isClosed(t)&&(t.homePriority||t.priority==='Haute'))));if(!projects.length)empty(c,'Passe un projet ou une tâche en priorité haute pour le retrouver ici.');for(const p of projects){const wrap=el('div','og-priority-project'),open=btn('',()=>openProject223(p),'og-project-open');open.append(el('b','',p.title),el('span','','›'));wrap.append(open);const tasks=data.tasks.filter(t=>t.project===p.id&&t.status!=='Archivé'),urgent=tasks.filter(t=>!isClosed(t)&&(t.homePriority||t.priority==='Haute')),stat=dashStats222(tasks);dashBar222(wrap,stat);wrap.append(el('small','',stat.total?stat.done+' / '+stat.total+' tâches terminées':'Aucune tâche renseignée'));for(const t of urgent){dashTask222(wrap,t);displayed.add(t.id)}if(!urgent.length)empty(wrap,'Aucune tâche prioritaire à faire.');c.append(wrap)}return displayed}
function resourcePage223(){const meta=quick223.find(x=>x[0]===resource223),k=resource223,c=card('');dashHeading222(c,meta?.[3]||'Ressources','Accueil',()=>setTab('home'));if(k==='payments')debtRegistry427(c);if(k==='finance')c.append(btn('Consulter le registre des dettes',()=>quickOpen223('payments'),'og-primary'));const links=data.links.filter(x=>x.shortcut===k);for(const x of links){const a=linkNode(x.url);if(a){a.className='og-resource-link';a.textContent='Ouvrir dans Notion · '+x.title+' ↗';c.append(a)}}if(!links.length)empty(c,'Aucune page source importée pour cette rubrique.');if(k==='finance'||k==='payments'){c.append(el('h2','','Factures enregistrées (suivi séparé)'));const fmt=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});for(const d of ['Client','Fournisseur']){const items=data.invoices.filter(x=>x.direction===d&&!['Payée','Annulée'].includes(x.status)),known=items.filter(x=>Number.isFinite(x.amount));row(c,d==='Client'?'À encaisser':'À payer',known.length?fmt(known.reduce((n,x)=>n+x.amount,0))+' · '+known.length+' facture(s) renseignée(s)':'Aucun montant renseigné');for(const x of items)row(c,x.title,[x.status,x.amount==null?'Montant non renseigné':fmt(x.amount)].join(' · '))}c.append(btn('Gérer les factures',()=>setTab('invoices'),'og-primary'))}else if(k==='archives'){for(const [kind,title] of [['projects','Projets'],['tasks','Tâches'],['documents','Documents']]){const rows=data[kind].filter(x=>x.status==='Archivé');if(rows.length){const a=card(title);for(const x of rows)row(a,x.title,x.notes||x.status,[],x.url)}}}else{const docs=data.documents.filter(x=>x.shortcut===k);for(const x of docs)row(c,x.title,x.notes||x.status,[],x.url);c.append(btn('Documents et liens',()=>setTab('documents')))}}


/* Compact production overview; private project delivery remains device-local. */
const compact261=el('style');compact261.textContent=
'#homeReminderRows102,#reminderList,#reminderArchiveList105{max-height:min(42vh,310px);overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin}'+
'#ologram .og-scroll261{max-height:min(46vh,320px);overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin;padding-right:3px}'+
'#ologram .og-project261{display:grid;gap:6px;padding:12px 0;border-bottom:1px solid #282828}#ologram .og-project261:last-child{border:0}'+
'#ologram .og-project261 .og-progress-line{margin:3px 0}#ologram .og-project261 .og-project-open{padding:3px 0}'+
'#ologram .og-project261 small{font-size:11px;line-height:1.35}#ologram .og-section261{margin:8px 0 0}'+
'#ologram .og-collapse261{margin-top:12px;border-top:1px solid #292929;padding-top:12px}#ologram .og-collapse261>summary{cursor:pointer;font-size:13px;font-weight:650;color:#ddd;padding:5px 0}'+
'#ologram .og-inbox261{border-color:#5a5141}#ologram .og-inbox261 p{font-size:12px;color:#bbb;line-height:1.4;margin:4px 0 10px}#ologram .og-inbox261 input{font-size:16px}'+
'#ologram .og-search261{margin:9px 0}#ologram .og-count261{font-size:11px;color:#aaa;margin:0 0 8px}'+
'#ologram .og-project261 .og-project-open b{font-size:15px}';
document.head.append(compact261);
let projectSearch261='',projectView261='active',taskView261='open',inboxBusy261=false;
const inboxMarker261='project-inbox-01';

/* User-requested direct project entry. Only title and generic production actions
   are public; client-specific budget, contacts and creative brief remain encrypted. */
const novyId262='novy-moon-clip-2026-12-14';
function novyProject262(){return data.projects.find(p=>p.id===novyId262||/\bnov[yi]\s+moon\b/i.test(p.title))}
const novyTasks262=[
 ['groupe','Groupe WhatsApp créé','2026-12-14','Terminé'],
 ['maquettes','Recevoir les maquettes et premix','2026-12-14','À faire'],
 ['refs','Recevoir les références artistiques et besoins spécifiques','2026-12-14','À faire'],
 ['relance','Relancer Novy Moon si éléments manquants','2026-12-15','À faire'],
 ['ecoute','Écouter les titres et sélectionner les morceaux candidats','2026-12-16','À faire'],
 ['financement','Clarifier financement, budget et modalités de paiement','2026-12-17','À faire'],
 ['real','Identifier et proposer un réalisateur adapté','2026-12-17','À faire'],
 ['brainstorm','Organiser le brainstorming artiste / réalisateur','2026-12-18','À faire'],
 ['concept','Préparer synopsis, moodboard et traitement visuel','2026-12-21','À faire'],
 ['scenario','Comparer les scénarios : 1 clip premium / 2 clips','2026-12-21','À faire'],
 ['lieux','Pré-chiffrer lieux, studio, décors et déplacements','2026-12-22','À faire'],
 ['devis','Préparer le devis et le plan de financement','2026-12-22','À faire'],
 ['validation','Obtenir validation du concept, du nombre de clips et du devis','','À faire'],
 ['fonds','Confirmer accord de financement et sécuriser l’acompte','','À faire'],
 ['sortie','Arbitrer la fenêtre de sortie du clip','','À faire'],
 ['equipe','Constituer l’équipe et vérifier disponibilités','','À faire'],
 ['preprod','Finaliser préproduction et feuille de service','','À faire'],
 ['tournage','Planifier et réaliser le tournage','','À faire'],
 ['post','Organiser montage, étalonnage et VFX éventuels','','À faire'],
 ['livraison','Livrer le ou les clips et clôturer la production','','À faire']
];
function restoreProjects262(manual=false){
 let added=0;
 for(const backupKey of ['livequest-ologram-before-dedup-221','livequest-ologram-safety-262']){
  try{const old=JSON.parse(localStorage.getItem(backupKey)||'null');if(!old)continue;
   const before=data.projects.length+data.tasks.length;const payload={version:1};for(const k of kinds)if(Array.isArray(old[k]))payload[k]=old[k];if(typeof old.note==='string')payload.note=old.note;
   if(kinds.some(k=>Array.isArray(payload[k])&&payload[k].length)){mergePrivate(payload);added+=Math.max(0,data.projects.length+data.tasks.length-before)}
  }catch{}
 }
 if(manual)alert(added?added+' projet(s) ou tâche(s) retrouvés dans les copies locales.':'Aucune fiche supplémentaire retrouvée dans les copies locales. Tu peux restaurer le fichier privé depuis Documents.');
 return added
}
function seedNovy262(){
 const marker='novy-project-visible-262';if(Array.isArray(data.receivedPackages)&&data.receivedPackages.includes(marker))return;
 let p=novyProject262();
 if(!p){p={id:novyId262,title:'NOVY MOON — Clip musical',status:'Planning',priority:'Haute',homePriority:true,notes:'Dossier en développement. Recevoir les éléments, valider la direction artistique et préparer le devis. Les détails confidentiels du brief et du budget sont dans le dossier privé.',seed262:true};data.projects.unshift(p)}
 for(const [suffix,title,date,status] of novyTasks262){const id=novyId262+'-'+suffix;const t={id,title,date,status,project:p.id,priority:['maquettes','refs','relance','financement','real','devis'].includes(suffix)?'Haute':'Moyenne',homePriority:['maquettes','refs','relance','financement'].includes(suffix),seed262:true};if(!data.tasks.some(x=>x.id===id||ogSameTask221(x,t)))data.tasks.push(t)}
 data.receivedPackages=[...new Set([...(Array.isArray(data.receivedPackages)?data.receivedPackages:[]),marker])];persist()
}

/* Visible project template; personal names, financial specifics and meeting notes stay private. */
const chessId271='chess-serie-2026',chessRows271=[["meeting","Réunion de relance et alignement de l’équipe","2026-12-14","Terminé","Moyenne",false],["intent-edit","Condenser la note d’intention de production","2026-12-14","Terminé","Moyenne",false],["retro","Revoir et transmettre le rétroplanning postproduction","2026-12-16","À faire","Haute",true],["bible-share","Partager la bible actuelle au groupe","2026-12-16","À faire","Haute",true],["intent-final","Finaliser la note d’intention de production (1 page)","2026-12-18","À faire","Haute",false],["feedback","Collecter les retours internes sur la bible","2026-12-21","À faire","Haute",false],["review","Arbitrer une relecture éditoriale externe","","À faire","Moyenne",false],["bible-revise","Intégrer les retours et consolider la bible","","À faire","Haute",false],["bible-approval","Valider la bible avant toute diffusion externe","","À faire","Haute",false],["trailer-link","Renouveler le lien de visionnage de la BA","2026-12-16","À faire","Haute",false],["v2","Livrer la V2 de la bande-annonce","2026-12-24","En cours","Haute",true],["screening","Visionner la V2 et arbitrer les retours","2026-12-26","À faire","Haute",false],["post-next","Planifier les corrections BA après visionnage","","À faire","Moyenne",false],["deck","Créer le dossier de présentation synthétique (environ 10 pages)","","À faire","Haute",false],["ppt","Préparer une présentation PowerPoint synthétique","","À faire","Moyenne",false],["velvet","Clarifier une piste de production","2026-12-18","À faire","Haute",false],["prospect","Établir la liste des producteurs et diffuseurs à solliciter","","À faire","Moyenne",false],["pitch","Envoyer dossier court et BA aux contacts qualifiés","","À faire","Haute",false],["followup","Organiser les rendez-vous et suivre les retours des prospects","","À faire","Moyenne",false],["comms","Formaliser les règles de communication de l’équipe","2026-12-16","À faire","Haute",false],["payroll","Vérifier le suivi administratif et la paie","2026-12-18","À vérifier","Haute",true],["cast","Recenser les acteurs et vérifier leurs contrats / déclarations","2026-12-21","À faire","Haute",false],["payroll-plan","Établir le calendrier de règlement des salaires et cotisations","","À faire","Haute",false],["contracts","Faire le point sur contrats, droits et cessions","","À faire","Moyenne",false],["budget","Mettre à jour le budget et les engagements financiers","","À faire","Haute",false]];
function chessProject271(){return data.projects.find(p=>p.id===chessId271||/^chess(?:\s|$)/i.test(p.title))}
function seedChess271(){
 const marker='chess-visible-271';if(data.receivedPackages?.includes(marker))return;
 let p=chessProject271();if(!p){p={id:chessId271,title:'CHESS — Série',status:'En cours',priority:'Haute',homePriority:true,seed262:true,notes:'Dossier en développement. Finaliser la bible, la note d’intention et la bande-annonce. Préparer un dossier court et une présentation pour les productions intéressées.\n\nPlanning : 24 décembre, cible V2 ; 25 ou 26 décembre, visionnage à confirmer. Les 16, 18 et 21 décembre sont des dates de suivi proposées. Les informations confidentielles et les noms de l’équipe sont accessibles via le dossier privé.',calendarEvents:[{id:'chess-meeting-14',title:'Réunion de relance — tenue',date:'2026-12-14',type:'Rendez-vous',notes:'Réunion tenue.'},{id:'chess-v2-window',title:'Créneau possible de visionnage V2',date:'2026-12-25',type:'Rendez-vous',notes:'Alternative au 26 décembre ; un seul rendez-vous, date et heure à confirmer.'}]};data.projects.unshift(p)}
 for(const [suffix,title,date,status,priority,homePriority] of chessRows271){const id=chessId271+'-'+suffix,t={id,title,date,status,priority,homePriority,project:p.id,seed262:true};if(!data.tasks.some(x=>x.id===id||ogSameTask221(x,t)))data.tasks.push(t)}
 data.receivedPackages=[...new Set([...(Array.isArray(data.receivedPackages)?data.receivedPackages:[]),marker])];persist()
}
function chessShortcut271(){const p=chessProject271();if(!p||isClosed(p))return;const c=card('');c.classList.add('og-feature-section263');dashHeading222(c,'Projet à la une','Tous les projets',()=>{projectFilter='';setTab('projects')});featuredProject263(c,p)}
function novyShortcut262(){
 const p=novyProject262();if(!p||isClosed(p))return;
 const c=card('');c.classList.add('og-feature-section263');dashHeading222(c,'Projet à la une','Tous les projets',()=>{projectFilter='';setTab('projects')});
 featuredProject263(c,p);
}
function recoveryShortcut262(){
 const c=card('');dashHeading222(c,'Récupération des données');const a=el('div','og-home-tools');a.append(btn('Restaurer les projets',()=>restoreProjects262(true)),btn('Restaurer les rappels',()=>{if(typeof agendaRestore262==='function')agendaRestore262(true);renderOG()}));c.append(a,el('small','','Fusionne les copies locales sans réinitialiser les données.'));
}

function inboxDone261(){return Array.isArray(data.receivedPackages)&&data.receivedPackages.includes(inboxMarker261)}
function inbox261(parent){
 if(inboxDone261())return;
 const c=parent||card('Dossier privé disponible');c.classList.add('og-inbox261');
 c.append(el('p','','Un dossier privé est prêt. Colle sa clé ici, une seule fois, depuis ton raccourci LiveQuest. Le projet et les tâches resteront sur cet appareil.'));
 const f=el('form','og-form'),i=field(f,'Clé privée du projet','key','password');i.autocomplete='off';i.autocapitalize='none';i.spellcheck=false;i.required=true;
 const b=el('button','og-primary',inboxBusy261?'Déverrouillage…':'Ajouter le projet');b.type='submit';b.disabled=inboxBusy261;const msg=el('small','og-status');f.append(b,msg);c.append(f);
 f.onsubmit=async e=>{e.preventDefault();if(inboxBusy261)return;const value=i.value.trim().replace(/[\s-]/g,'');if(!/^[a-f0-9]{64}$/i.test(value)){msg.textContent='Clé incorrecte : 64 caractères hexadécimaux.';return}inboxBusy261=true;b.disabled=true;b.textContent='Déverrouillage…';try{
 if(!globalThis.crypto?.subtle||!globalThis.DecompressionStream)throw Error('Navigateur incompatible : utilise l’import JSON depuis Documents.');
 const hex=x=>Uint8Array.from(x.match(/../g).map(v=>parseInt(v,16)));
 const k=await crypto.subtle.importKey('raw',hex(value),'AES-GCM',false,['decrypt']);
 const response=await fetch('./og-project-inbox-01.enc.json',{cache:'no-store'});if(!response.ok)throw Error('Dossier indisponible : actualise LifeQuest.');
 const packet=await response.json();if(packet.version!==1||packet.algorithm!=='AES-256-GCM'||packet.compression!=='gzip'||!/^[a-f0-9]{24}$/i.test(packet.nonce)||typeof packet.ciphertext!=='string')throw Error('Dossier invalide.');
 let plain;try{plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:hex(packet.nonce)},k,Uint8Array.from(atob(packet.ciphertext),ch=>ch.charCodeAt(0)))}catch{throw Error('Clé incorrecte ou dossier altéré.')}
 const decoded=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 const incoming=JSON.parse(decoded);if(incoming.version!==1||incoming.projects?.length!==1||!Array.isArray(incoming.tasks)||!Array.isArray(incoming.documents))throw Error('Format du projet invalide.');
 const existing=novyProject262();if(existing&&(!existing.notes||existing.notes.startsWith('Dossier en développement.'))){existing.notes=incoming.projects[0].notes;delete existing.seed262}for(const t of incoming.tasks){const old=data.tasks.find(x=>x.id===t.id);if(old?.seed262){if(!old.notes)old.notes=t.notes;delete old.seed262}}mergePrivate(incoming);data.receivedPackages=[...new Set([...(Array.isArray(data.receivedPackages)?data.receivedPackages:[]),inboxMarker261])];if(!persist())throw Error(storageError);i.value='';if(tab!=='projects'||!projectFilter){tab='home';projectFilter=''}renderOG();
 }catch(err){msg.textContent=err.message;msg.classList.add('og-error')}finally{inboxBusy261=false;b.disabled=false;b.textContent='Ajouter le projet';if(inboxDone261())renderOG()}};
}
function dueSort261(a,b){return (a.date||'9999').localeCompare(b.date||'9999')||Number(b.priority==='Haute')-Number(a.priority==='Haute')||a.title.localeCompare(b.title,'fr')}
function projectsSorted261(items){const featured=[novyProject262(),chessProject271()];const rank=p=>{const i=featured.indexOf(p);return !isClosed(p)&&i>=0?i:2};return items.slice().sort((a,b)=>Number(isClosed(a))-Number(isClosed(b))||rank(a)-rank(b)||Number(!!b.homePriority||b.priority==='Haute')-Number(!!a.homePriority||a.priority==='Haute')||a.title.localeCompare(b.title,'fr'))}
function projectCard261(parent,p,edit=false){
 const wrap=el('div','og-project261'),open=btn('',()=>openProject223(p),'og-project-open');open.append(el('b','',p.title),el('span','','›'));wrap.append(open);
 const ts=data.tasks.filter(t=>t.project===p.id),stat=dashStats222(ts),meta=el('div','og-project-meta');
 meta.append(dashChip222(p.status||'À vérifier'));if(p.homePriority||p.priority==='Haute')meta.append(dashChip222('Haute'));if(p.date)meta.append(el('small','','Échéance '+p.date));wrap.append(meta);
 dashBar222(wrap,stat);wrap.append(el('small','',stat.done+' / '+stat.total+' tâches terminées'));
 const next=ts.filter(t=>!isClosed(t)).sort(dueSort261)[0];if(next)wrap.append(el('small','','À suivre : '+next.title+(next.date?' · '+next.date:'')));
 if(edit){wrap.append(btn('Modifier',()=>{editing={k:'projects',id:p.id};renderOG()}));if(editing?.k==='projects'&&editing.id===p.id){formRecord(wrap,'projects',p);wrap.append(btn('Supprimer',()=>{if(confirm('Supprimer ce projet ? Ses autres données sont conservées.')){data.projects=data.projects.filter(x=>x.id!==p.id);persist();editing=null;renderOG()}}))}}
 parent.append(wrap)
}
function privateProjectInbox270(){
 const marker='project-inbox-02';if(data.receivedPackages?.includes(marker))return;
 const c=card('Nouveau projet privé disponible');c.classList.add('og-inbox261');c.append(el('p','','Colle la clé privée reçue avec ton projet. Les informations seront enregistrées uniquement sur cet appareil.'));
 const f=el('form','og-form'),i=field(f,'Clé privée du projet','key','password');i.required=true;i.autocomplete='off';i.autocapitalize='none';i.spellcheck=false;const b=el('button','og-primary','Ajouter le projet');b.type='submit';const msg=el('small','og-status');f.append(b,msg);c.append(f);
 f.onsubmit=async e=>{e.preventDefault();if(b.disabled)return;const value=i.value.trim().replace(/[\s-]/g,'');if(!/^[a-f0-9]{64}$/i.test(value)){msg.textContent='Clé incorrecte : 64 caractères.';return}b.disabled=true;try{
 const hex=x=>Uint8Array.from(x.match(/../g).map(v=>parseInt(v,16)));if(!globalThis.crypto?.subtle||!globalThis.DecompressionStream)throw Error('Navigateur incompatible : importe le fichier JSON privé.');
 const k=await crypto.subtle.importKey('raw',hex(value),'AES-GCM',false,['decrypt']);const response=await fetch('./og-project-inbox-02.enc.json',{cache:'no-store'});if(!response.ok)throw Error('Dossier indisponible : actualise LifeQuest.');const packet=await response.json();if(packet.version!==1||packet.algorithm!=='AES-256-GCM'||packet.compression!=='gzip'||!/^[a-f0-9]{24}$/i.test(packet.nonce)||typeof packet.ciphertext!=='string')throw Error('Dossier invalide.');let plain;try{plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:hex(packet.nonce)},k,Uint8Array.from(atob(packet.ciphertext),ch=>ch.charCodeAt(0)))}catch{throw Error('Clé incorrecte ou dossier altéré.')}
 const incoming=JSON.parse(await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text());if(incoming.version!==1||incoming.projects?.length!==1||!Array.isArray(incoming.tasks))throw Error('Format du projet invalide.');mergePrivate(incoming);data.receivedPackages=[...new Set([...(Array.isArray(data.receivedPackages)?data.receivedPackages:[]),marker])];if(!persist())throw Error(storageError);const p=data.projects.find(x=>x.id===incoming.projects[0].id||agendaNorm220(x.title)===agendaNorm220(incoming.projects[0].title));if(p)openProject223(p);else renderOG()
 }catch(err){msg.textContent=err.message;msg.classList.add('og-error')}finally{b.disabled=false}};
}
function projectList261(){
 const c=card('');c.classList.add('og-page432');dashHeading222(c,'Projets','+ Nouveau',()=>{editing={k:'projects',id:null};renderOG()});
 dashTabs222(c,[['active','Actifs'],['priority','Prioritaires'],['closed','Terminés'],['all','Tous']],projectView261,v=>{projectView261=v;editing=null;renderOG()});
 const q=el('input','og-search261');q.type='search';q.placeholder='Rechercher un projet';q.value=projectSearch261;q.setAttribute('aria-label','Rechercher un projet');c.append(q);
 if(editing?.k==='projects'&&!editing.id)formRecord(c,'projects',null);
 const result=el('div','og-project-list432');c.append(result);
 const draw=()=>{result.replaceChildren();let list=projectsSorted261(data.projects).filter(p=>(projectView261==='all'||(projectView261==='closed'?isClosed(p):projectView261==='priority'?!isClosed(p)&&(p.homePriority||p.priority==='Haute'):!isClosed(p)))&&agendaNorm220(p.title).includes(agendaNorm220(projectSearch261)));
 if(!list.length)empty(result,'Aucun projet dans cette vue.');for(const p of list)projectTile432(result,p,true)};
 q.oninput=()=>{projectSearch261=q.value;draw()};draw();
 const importLink=el('div','og-text-links432');importLink.append(btn('Importer un projet privé',()=>setTab('settings'),'og-discreet432'));c.append(importLink)
}
let taskSearch432='',taskProject432='';
function taskList261(){
 const c=card('');c.classList.add('og-page432');dashHeading222(c,'Tâches','+ Ajouter',()=>{editing={k:'tasks',id:null};renderOG()});
 const today=day();
 dashTabs222(c,[['open','À faire'],['due','Aujourd’hui'],['priority','Prioritaires'],['done','Terminées'],['all','Toutes']],taskView261,v=>{taskView261=v;editing=null;renderOG()});
 const filters=el('div','og-filter-row432'),q=el('input','og-search261');q.type='search';q.placeholder='Rechercher une tâche';q.value=taskSearch432;q.setAttribute('aria-label','Rechercher une tâche');filters.append(q);
 const select=el('select');select.setAttribute('aria-label','Filtrer par projet');for(const [id,title] of [['','Tous les projets'],['__none','Sans projet'],...data.projects.map(p=>[p.id,p.title])]){const opt=el('option','',title);opt.value=id;select.append(opt)}select.value=taskProject432;filters.append(select);c.append(filters);
 if(editing?.k==='tasks'&&!editing.id)formRecord(c,'tasks',null,taskProject432==='__none'?'':taskProject432);
 const result=el('div','og-task-list432');c.append(result);
 const draw=()=>{result.replaceChildren();const groups=new Map(),query=agendaNorm220(taskSearch432);
 const list=data.tasks.filter(t=>{if(t.status==='Archivé')return false;if(taskProject432&&(taskProject432==='__none'?!!t.project:t.project!==taskProject432))return false;if(query&&!agendaNorm220(t.title+' '+(t.notes||'')+' '+projectName(t.project)).includes(query))return false;return taskView261==='all'||(taskView261==='done'?isClosed(t):!isClosed(t)&&(taskView261==='due'?!!(t.date&&t.date<=today)||(!t.date&&!!t.dailyFocusPinned429):taskView261==='priority'?!!t.homePriority||t.priority==='Haute'||!!(t.date&&t.date<=today):true))}).sort((a,b)=>Number(isClosed(a))-Number(isClosed(b))||urgency273(b)-urgency273(a)||dueSort261(a,b));
 result.append(el('small','og-count261',list.length+' tâche(s)'));
 for(const t of list){const k=t.project||'';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(t)}
 let first=true;for(const [id,items] of groups){const d=el('details','og-collapse261 og-task-group432');d.open=first||!!query||!!taskProject432||taskView261==='due'||items.some(t=>t.dailyFocusPinned429&&!isClosed(t)||editing?.k==='tasks'&&editing.id===t.id)||groups.size===1;
 first=false;const summary=el('summary','',(projectName(id)||'Sans projet')+' · '+items.length),mark=taskProjectMark454({project:id});if(mark){mark.setAttribute('aria-hidden','true');summary.prepend(mark)}d.append(summary);for(const t of items)projectTaskRow263(d,t,true);result.append(d)}
 if(!list.length)empty(result,'Aucune tâche dans cette vue.')};
 q.oninput=()=>{taskSearch432=q.value;draw()};select.onchange=()=>{taskProject432=select.value;editing=null;draw()};draw()
}
let dailyFocusId457='';
function dashboard222(){
 const hist=dashHistory222(),stats=dashStats222(data.tasks),today=day(),active=projectsSorted261(data.projects.filter(p=>!isClosed(p))),pending=data.tasks.filter(t=>!isClosed(t)).sort((a,b)=>urgency273(b)-urgency273(a)||dueSort261(a,b));
 const greeting=el('div','og-home-heading432');greeting.append(el('h1','','Aujourd’hui'),el('small','',new Date(today+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})));panel.append(greeting);
 const priorityFocus=pending.filter(t=>t.dailyFocusPinned429||(t.date&&t.date<=today)||t.homePriority||t.priority==='Haute'),focusList=priorityFocus.length?priorityFocus:pending;
 const daily=focusList.find(t=>t.id===dailyFocusId457)||focusList[0];dailyFocusId457=daily?.id||'';
 const focus=card('');focus.classList.add('og-daily432');dashHeading222(focus,'Daily Focus','Toutes les tâches',()=>{taskView261='open';taskProject432='';taskSearch432='';setTab('tasks')});
 if(daily){
  const upper=el('div','og-daily-meta432');upper.append(el('small','',projectName(daily.project)||'Tâche professionnelle'));
  const urgent=!!(daily.date&&daily.date<=today)||(!daily.date&&daily.dailyFocusPinned429);if(urgent)upper.append(dashChip222('Urgent'));else if(daily.priority==='Haute')upper.append(dashChip222('Haute'));focus.append(upper);
  dashTask222(focus,daily);
  const controls=el('div','og-daily-controls457'),p=data.projects.find(x=>x.id===daily.project);if(p)controls.append(btn('Ouvrir le projet',()=>openProject223(p),'og-focus-open432'));
   if(focusList.length>1){const move=(restore=false)=>{dailyFocusId457=focusList[(focusList.indexOf(daily)+1)%focusList.length].id;renderOG();if(restore)panel.querySelector('.og-daily-next457')?.focus({preventScroll:true})};const more=btn((focusList.indexOf(daily)+1)+' / '+focusList.length+'  ›',()=>move(true),'og-daily-next457');more.setAttribute('aria-label','Afficher le Daily Focus suivant');controls.append(more);focus.classList.add('og-daily-cycle457');focus.addEventListener('click',e=>{if(!e.target.closest('button,a,input,select,textarea,summary'))move()})}
   focus.append(controls);
 }else empty(focus,'Aucune tâche à faire.');
 const projects=card('');projects.classList.add('og-home-projects432');dashHeading222(projects,'Projets en cours','Tout voir',()=>{projectFilter='';projectView261='active';setTab('projects')});
 const priority=priorityProject273(active),list=priority?[priority,...active.filter(p=>p!==priority)]:active;
 for(const p of list.slice(0,3))projectTile432(projects,p,false);
 if(!list.length)empty(projects,'Aucun projet actif.');
 const actions=card('');actions.classList.add('og-home-actions432');dashHeading222(actions,'Prochaines actions','Tout voir',()=>{taskView261='open';taskProject432='';taskSearch432='';setTab('tasks')});
 const next=pending.filter(t=>t!==daily).slice(0,3);for(const t of next){const r=el('div','og-home-task432');r.append(el('small','og-task-project432',projectName(t.project)||'Sans projet'));dashTask222(r,t);actions.append(r)}if(!next.length)empty(actions,'Rien d’autre à traiter.');
 const upcoming=card('');upcoming.classList.add('og-home-upcoming432');dashHeading222(upcoming,'Agenda & rappels','Agenda',()=>setTab('agenda'));
 const events=s.events.filter(e=>Number.isFinite(+new Date(e.date))&&+new Date(e.date)>=Date.now()).map(e=>({title:e.t,at:+new Date(e.date),type:'Rendez-vous'}));
 const reminders=s.reminders.filter(r=>Number.isFinite(Number(r.at))&&Number(r.at)>=Date.now()&&!r.sent).map(r=>({title:r.body,at:Number(r.at),type:'Rappel'}));
 const up=[...events,...reminders].sort((a,b)=>a.at-b.at);for(const x of up.slice(0,2))row(upcoming,x.title,new Date(x.at).toLocaleString('fr-FR',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+x.type);
 if(!up.length)empty(upcoming,'Aucun rendez-vous ou rappel à venir.');
 const missed=s.reminders.filter(r=>Number.isFinite(Number(r.at))&&Number(r.at)<Date.now()&&!r.sent).length;if(missed)upcoming.append(btn(missed+' rappel(s) à vérifier dans l’historique',()=>setTab('reminders'),'og-discreet432'));else upcoming.append(btn('Tous les rappels',()=>setTab('reminders'),'og-discreet432'));
 const pinned=data.goals.find(x=>x.pinned&&!isClosed(x));if(pinned){const p=card('');dashHeading222(p,'Objectif prioritaire','Voir',()=>setTab('goals'));row(p,pinned.title,pinned.status)}
 const analytics=card('');analytics.classList.add('og-stats432');const details=el('details','og-collapse261');details.append(el('summary','','Progression et statistiques'));const sum=el('div','og-dashboard-summary');for(const [label,value,go] of [['Projets actifs',active.length,'projects'],['Tâches à faire',stats.open,'tasks'],['Terminées',stats.done,'tasks']]){const b=btn('',()=>{projectFilter='';if(go==='tasks'){taskView261=label==='Terminées'?'done':'open';taskProject432='';taskSearch432=''}setTab(go)});b.append(el('b','',String(value)),el('small','',label));sum.append(b)}details.append(sum);dashBar222(details,stats);dashChart222(details,hist);analytics.append(details)
}
function notes224(){const c=card('Notes importantes'),t=el('textarea','og-note-editor'),message=el('small','og-note-save-status','Enregistrement automatique sur cet appareil.');t.placeholder='Écris ici tes notes professionnelles…';t.value=typeof data.note==='string'?data.note:'';t.setAttribute('aria-label','Notes professionnelles');t.addEventListener('input',()=>{data.note=t.value;message.textContent=persist()?'Notes professionnelles enregistrées.':'Sauvegarde impossible sur cet appareil.'});c.append(t,message)}
function reminders224(){agendaPersist110();const c=card('Rappels professionnels');reminderCard(c);const common=card('Rendez-vous communs');empty(common,'Les rappels liés à un rendez-vous commun restent attachés à ce rendez-vous, sans deuxième création.');common.append(btn('Voir l’agenda',()=>setTab('agenda'),'og-reminder-redirect'))}


const recKey='livequest-ologram-recovery-v1',recStatuses=['À rechercher','Demandé','Reçu','Validé comptable','À clarifier'];
let rec={rows:[],checks:{},context:{},source:'',coverageStart:'',coverageEnd:''};
try{const x=JSON.parse(localStorage.getItem(recKey)||'null');if(x&&Array.isArray(x.rows))rec={...rec,...x,checks:x.checks||{},context:x.context||{}}}catch{}
let recTab='overview',recYear='all',recCategory='all',recStatus='all',recSearch='',recPage=0;
const recMoney=n=>Number(n).toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
function recSave(){try{localStorage.setItem(recKey,JSON.stringify(rec));return true}catch{alert('Sauvegarde Recovery impossible. Exporte une copie.');return false}}
function recSum(rows){return rows.reduce((a,r)=>a+Number(r.debit||0)-Number(r.credit||0),0)}
function recStats(rows){const received=rows.filter(r=>['Reçu','Validé comptable'].includes(r.status)),validated=rows.filter(r=>r.status==='Validé comptable');return {total:recSum(rows),received:recSum(received),validated:recSum(validated),count:rows.length,receivedCount:received.length,validatedCount:validated.length}}
function recMerge(p){if(!p||p.version!==1||p.kind!=='ologram-recovery'||!Array.isArray(p.rows)||p.rows.length>15000)throw Error('Fichier Recovery non reconnu');const prepared=p.rows.map(x=>{if(typeof x.id!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x.date)||typeof x.category!=='string'||typeof x.label!=='string'||!Number.isFinite(x.debit)||!Number.isFinite(x.credit))throw Error('Écriture non valide');return {id:x.id,date:x.date,category:x.category,label:x.label,debit:x.debit,credit:x.credit,reference:String(x.reference||''),lettering:String(x.lettering||''),status:recStatuses.includes(x.status)?x.status:'À rechercher',note:typeof x.note==='string'?x.note:''}});const ids=new Map(rec.rows.map(x=>[x.id,x]));for(const x of prepared)if(!ids.has(x.id))ids.set(x.id,x);rec.rows=[...ids.values()];if(p.context&&typeof p.context==='object'){for(const k of ['notes','asOf'])if(typeof p.context[k]==='string'&&!rec.context[k])rec.context[k]=p.context[k];if(Number.isInteger(p.context.creationYear))rec.context.creationYear=p.context.creationYear}if(p.checks&&typeof p.checks==='object')for(const [k,v] of Object.entries(p.checks))if(v===true)rec.checks[k]=true;for(const k of ['source','coverageStart','coverageEnd'])if(typeof p[k]==='string')rec[k]=p[k];if(!recSave())throw Error('Enregistrement impossible');recPage=0;renderOG()}

async function recUnlock229(keyText){const clean=String(keyText).trim().replace(/\s|-/g,'');if(!/^[a-f0-9]{64}$/i.test(clean))throw Error('Clé privée incorrecte : copie les 64 caractères.');if(!globalThis.crypto?.subtle)throw Error('Ouvre LifeQuest via son adresse HTTPS.');const hex=x=>Uint8Array.from(x.match(/../g).map(v=>parseInt(v,16)));const key=await crypto.subtle.importKey('raw',hex(clean),{name:'AES-GCM'},false,['decrypt']);const response=await fetch('./recovery-private.enc.json',{cache:'no-store'});if(!response.ok)throw Error('Le paquet Recovery est indisponible sur cette version.');const packet=await response.json();if(packet.version!==1||packet.algorithm!=='AES-256-GCM'||!/^[a-f0-9]{24}$/i.test(packet.nonce)||typeof packet.ciphertext!=='string')throw Error('Paquet chiffré invalide.');let plain;try{plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:hex(packet.nonce),tagLength:128},key,Uint8Array.from(atob(packet.ciphertext),c=>c.charCodeAt(0)))}catch{throw Error('Clé incorrecte ou paquet altéré.')}const data=JSON.parse(new TextDecoder().decode(plain));if(data.kind!=='ologram-recovery'||data.rows.length!==251)throw Error('Données inattendues.');recMerge(data)}
function recUnlockForm229(c){const wrap=el('div','og-card');wrap.style.margin='10px 0';wrap.append(el('h2','','Charger mes données privées'));empty(wrap,'Les écritures sont déjà intégrées sous forme chiffrée. Colle ta clé privée une seule fois ; le déchiffrement se fait sur ton appareil.');const f=el('form','og-form'),input=el('input');input.type='password';input.autocomplete='off';input.autocapitalize='none';input.spellcheck=false;input.placeholder='Clé privée Recovery';input.required=true;input.setAttribute('aria-label','Clé privée Recovery');const submit=el('button','og-primary','Déverrouiller mes données');submit.type='submit';const msg=el('small','','');f.append(input,submit,msg);f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;msg.textContent='Déchiffrement local…';try{await recUnlock229(input.value);input.value='';alert('Données Recovery chargées sur cet appareil, sans doublons.')}catch(err){msg.textContent=err.message;submit.disabled=false}};wrap.append(f);c.append(wrap)}

function recImport(c){recUnlockForm229(c);const f=el('input');f.type='file';f.accept='.json,application/json';f.hidden=true;f.onchange=async()=>{try{if(!f.files[0])return;if(f.files[0].size>10000000)throw Error('Fichier trop volumineux');recMerge(JSON.parse(await f.files[0].text()));alert('Données Recovery importées sans doublons.')}catch(e){alert('Import impossible : '+e.message)}finally{f.value=''}};const actions=el('div','og-actions');actions.append(btn('Importer le fichier Recovery',()=>f.click(),'og-primary'),btn('Exporter la sauvegarde',()=>{const a=el('a'),u=URL.createObjectURL(new Blob([JSON.stringify({version:1,kind:'ologram-recovery',...rec},null,2)],{type:'application/json'}));a.href=u;a.download='Ologram-Recovery-sauvegarde.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}));c.append(actions,f);empty(c,'Les écritures d’origine sont intégrées à GitHub uniquement sous forme chiffrée. Les données déchiffrées et tes statuts restent dans le stockage local de cet appareil ; aucun mot de passe n’est enregistré.')}
function recEntry(){const b=btn('',()=>setTab('recovery'),'rec-entry'),i=el('span','','◈'),copy=el('div');i.style.color='#d4ad72';i.style.fontSize='23px';copy.style.flex='1';copy.append(el('strong','','Ologram Recovery'),el('small','',rec.rows.length?recMoney(recStats(rec.rows).total-recStats(rec.rows).received)+' à documenter · suivi comptable et sortie':'Comptabilité · justificatifs · stratégie de sortie'));b.append(i,copy,el('span','','›'));panel.append(b)}
const recPlan=[['urgence','Évaluer la situation avec le comptable','Établir la trésorerie disponible, les dettes réellement exigibles et les échéances fiscales et sociales. Vérifier immédiatement une éventuelle cessation des paiements.'],['extractions','Rassembler les sources','Exporter relevés bancaires, grand livre, balance, journaux, factures et contrats depuis la création ; identifier les périodes non couvertes.'],['collecte','Récupérer les justificatifs','Traiter par catégorie et montant, solliciter prestataires et associés, rapprocher chaque pièce de son paiement. Conserver les demandes et réponses.'],['rapprochement','Faire valider les écritures','Transmettre les pièces au comptable, distinguer dépenses, avances, factures non payées, TVA et comptes courants.'],['cloture','Préparer les comptes','Obtenir bilan et compte de résultat fiables, vérifier créances, dettes, fiscalité et obligations sociales.'],['statuts','Préparer la sortie','Relire statuts et pacte, vérifier mandat, préavis, agrément, valorisation des actions et garanties avec un avocat. Démission et cession des actions sont distinctes.'],['passation','Organiser la passation','Formaliser les décisions, inventorier accès, contrats et dossiers, prévoir la continuité et les formalités applicables.'],['archives','Archiver les preuves','Conserver les documents comptables selon les obligations applicables et garder une trace écrite de la passation.']];
function recChart(c,rows){const by=new Map();for(const r of rows){const k=r.date.slice(0,7);by.set(k,(by.get(k)||0)+r.debit-r.credit)}if(!by.size)return;const keys=[...by.keys()].sort(),start=new Date(keys[0]+'-01T12:00:00'),end=new Date(keys.at(-1)+'-01T12:00:00'),months=[];for(let d=new Date(start);d<=end&&months.length<120;d.setMonth(d.getMonth()+1)){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');months.push({k,v:by.get(k)||0})}const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 145');svg.setAttribute('class','rec-chart');svg.setAttribute('role','img');svg.setAttribute('aria-label','Écritures par mois, net débit moins crédit');const add=(tag,attr,txt)=>{const a=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attr))a.setAttribute(k,String(v));if(txt!==undefined)a.textContent=txt;svg.append(a);return a};const lo=Math.min(0,...months.map(x=>x.v)),hi=Math.max(1,...months.map(x=>x.v)),y=v=>112-(v-lo)/(hi-lo)*92,step=296/months.length;for(const v of [lo,0,hi]){add('line',{x1:39,x2:335,y1:y(v),y2:y(v),stroke:'#333','stroke-dasharray':'3 4'});add('text',{x:0,y:y(v)+3,fill:'#aaa','font-size':9},(v/1000).toFixed(1)+'k')}months.forEach((m,i)=>{const x=40+i*step,bar=add('rect',{x,y:Math.min(y(0),y(m.v)),width:Math.max(1,step-3),height:Math.abs(y(m.v)-y(0)),rx:2,fill:m.k.startsWith('2025')?'#8ba9d6':'#d4ad72'});const title=document.createElementNS(ns,'title');title.textContent=m.k+' : '+recMoney(m.v);bar.append(title);if(i===0||m.k.endsWith('-01')||i===months.length-1||months.length<7)add('text',{x:x+step/2,y:127,fill:'#aaa','font-size':8,'text-anchor':'middle'},m.k.slice(5)+'/'+m.k.slice(2,4))});c.append(svg);empty(c,'Montants nets du fichier fourni. Un mois sans écriture dans cet extrait ne prouve pas une absence d’activité.')}
function recOverview(){const rows=rec.rows,stats=recStats(rows),c=card('État de la récupération');if(!rows.length){empty(c,'Déverrouille le dossier Recovery déjà intégré pour afficher tes montants et graphiques.');recImport(c);return}const grid=el('div','rec-kpis');for(const [label,val] of [['Écritures recensées',String(stats.count)],['Montant net listé',recMoney(stats.total)],['Pièces reçues / validées',String(stats.receivedCount)+' / '+stats.count],['Restant à documenter',recMoney(stats.total-stats.received)]]){const a=el('div','rec-kpi');a.append(el('b','',val),el('small','',label));grid.append(a)}c.append(grid);dashBar222(c,{pct:Math.round(stats.receivedCount/stats.count*100)});empty(c,'Validation comptable : '+stats.validatedCount+' / '+stats.count+' écritures · '+recMoney(stats.validated));c.append(el('p','rec-warning','Extrait de comptes fournisseurs, pas un bilan. Ce montant n’est ni le chiffre d’affaires, ni la trésorerie, ni la dette réelle. Les pièces ne sont pas présumées manquantes : leur statut reste à vérifier.'));const hist=card('Historique depuis la création');const years=[...new Set(rows.map(r=>r.date.slice(0,4)))].sort();if(rec.context.creationYear)empty(hist,String(rec.context.creationYear)+' · Création (année à confirmer) — données antérieures à l’export non disponibles.');for(const y of years){const yr=rows.filter(r=>r.date.startsWith(y));row(hist,y+' · '+recMoney(recSum(yr)),yr.length+' écritures répertoriées')}recChart(hist,rows);empty(hist,'Période annoncée : '+(rec.coverageStart||'—')+' → '+(rec.coverageEnd||'—')+' · dates disponibles : '+rows.map(r=>r.date).sort()[0]+' → '+rows.map(r=>r.date).sort().at(-1));const categories=card('Répartition par catégorie');for(const x of [...new Set(rows.map(r=>r.category))].map(k=>({k,v:recSum(rows.filter(r=>r.category===k))})).sort((a,b)=>b.v-a.v)){const r=el('div','rec-row');r.append(el('small','',x.k+' · '+recMoney(x.v)));dashBar222(r,{pct:stats.total>0?Math.max(0,Math.min(100,Math.round(x.v/stats.total*100))):null});categories.append(r)}if(rec.context.notes)card('Contexte à confirmer').append(el('p','og-note',rec.context.notes));const src=card('Sources et sauvegarde');empty(src,rec.source||'Source non précisée');recImport(src)}
function recPlanPage(){const c=card('Plan d’action');dashBar222(c,{pct:Math.round(recPlan.filter(x=>rec.checks[x[0]]).length/recPlan.length*100)});for(const [i,[id,title,detail]] of recPlan.entries()){const label=el('label','rec-check'),check=el('input');check.type='checkbox';check.checked=!!rec.checks[id];check.onchange=()=>{rec.checks[id]=check.checked;recSave();renderOG()};const copy=el('div');copy.append(el('b','',(i+1)+'. '+title),el('small','',detail));label.append(check,copy);c.append(label)}const legal=card('Vigilance juridique');legal.append(el('p','rec-warning','Si l’entreprise ne peut plus faire face à ses dettes exigibles avec son actif disponible, fais examiner la situation sans attendre avec le comptable et un avocat. Ne pas attendre la récupération de toutes les pièces pour traiter cette urgence.'))}
function recRows(){const c=card('Justificatifs à suivre'),filters=el('div','rec-filters'),makeSelect=(values,current,fn)=>{const x=el('select');for(const [value,title] of values){const o=el('option','',title);o.value=value;x.append(o)}x.value=current;x.onchange=()=>{fn(x.value);recPage=0;renderOG()};return x};const search=el('input');search.placeholder='Rechercher un mouvement…';search.value=recSearch;search.onchange=()=>{recSearch=search.value;recPage=0;renderOG()};const years=[...new Set(rec.rows.map(r=>r.date.slice(0,4)))].sort(),cats=[...new Set(rec.rows.map(r=>r.category))].sort();filters.append(makeSelect([['all','Toutes les années'],...years.map(x=>[x,x])],recYear,x=>recYear=x),makeSelect([['all','Toutes catégories'],...cats.map(x=>[x,x])],recCategory,x=>recCategory=x),makeSelect([['all','Tous les statuts'],...recStatuses.map(x=>[x,x])],recStatus,x=>recStatus=x),search);c.append(filters);const rows=rec.rows.filter(r=>(recYear==='all'||r.date.startsWith(recYear))&&(recCategory==='all'||r.category===recCategory)&&(recStatus==='all'||r.status===recStatus)&&(!recSearch||agendaNorm220(r.label+' '+r.category+' '+r.reference).includes(agendaNorm220(recSearch)))).sort((a,b)=>b.date.localeCompare(a.date));empty(c,rows.length+' écritures · '+recMoney(recSum(rows)));const pages=Math.max(1,Math.ceil(rows.length/30));recPage=Math.min(recPage,pages-1);for(const r of rows.slice(recPage*30,recPage*30+30)){const box=el('div','rec-row');box.append(el('b','',r.label||r.category),el('small','',r.date+' · '+r.category+' · '+recMoney(r.debit-r.credit)));const controls=el('div','rec-row-edit'),sel=el('select');for(const st of recStatuses){const o=el('option','',st);o.value=st;sel.append(o)}sel.value=r.status||'À rechercher';sel.onchange=()=>{r.status=sel.value;recSave();renderOG()};const note=el('input');note.placeholder='Note / référence pièce';note.value=r.note||'';note.onchange=()=>{r.note=note.value;recSave()};controls.append(sel,note);box.append(controls);c.append(box)}if(pages>1){const p=el('div','og-actions');p.append(btn('‹ Précédent',()=>{recPage=Math.max(0,recPage-1);renderOG()}),el('small','',(recPage+1)+' / '+pages),btn('Suivant ›',()=>{recPage=Math.min(pages-1,recPage+1);renderOG()}));c.append(p)}if(!rec.rows.length)recImport(c)}
function recoveryPage(){const c=card('Ologram Recovery');empty(c,'Reconstituer les justificatifs, sécuriser la comptabilité et préparer la suite.');dashTabs222(c,[['overview','Vue globale'],['rows','Justificatifs'],['plan','Plan d’action']],recTab,v=>{recTab=v;renderOG()});if(recTab==='rows')recRows();else if(recTab==='plan')recPlanPage();else recOverview()}


/* 263: project-level workspace, separate from the company navigation. */
let projectTab263='overview',projectTasks263='open',projectReturn263='projects';
const projectStyle263=el('style');projectStyle263.textContent=
'#ologram .og-project-context263{display:grid;gap:12px;margin:12px 0 16px}'+
'#ologram .og-project-back263{font-size:12px;min-height:32px;align-self:start;justify-self:start;background:transparent;border:0;padding:4px 0;color:#aaa}'+
'#ologram .og-project-title263{font-size:clamp(34px,10vw,50px);line-height:1.04;letter-spacing:-.055em;overflow-wrap:anywhere;margin:0;color:#fff;font-weight:750}'+
'#ologram .og-project-context263 .og-project-meta{gap:7px}'+
'#ologram .og-project-nav263{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;margin-top:3px}'+
'#ologram .og-project-nav263 button{flex:none;white-space:nowrap;min-height:40px;padding:8px 13px;font-size:12px}'+
'#ologram .og-feature263{display:grid;width:100%;text-align:left;gap:10px;padding:17px;border-radius:16px;background:#1a1a1a;border:1px solid #414141;color:white}'+
'#ologram .og-feature263 .og-feature-title263{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;font-size:24px;line-height:1.1;letter-spacing:-.7px;overflow-wrap:anywhere}'+
'#ologram .og-feature263 .og-feature-copy263{font-size:12px;font-weight:400;color:#b9b9b9;line-height:1.4}'+
'#ologram .og-feature263 .og-progress-line{margin:0}#ologram .og-feature263 .og-project-meta{font-weight:500}'+
'#ologram .og-feature263 .og-feature-next263{display:grid;gap:4px;border-top:1px solid #333;padding-top:10px;font-size:12px;font-weight:500}'+
'#ologram .og-feature263 .og-feature-next263 small{font-size:10px;color:#a6a6a6}'+
'#ologram .og-feature-section263{padding:14px}#ologram .og-create263{margin:16px 0 0;padding-top:14px;border-top:1px solid #333}#ologram .og-create263>button{width:100%}'+
'#ologram .og-p-kpis263{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}'+
'#ologram .og-p-kpis263 button{display:grid;gap:5px;text-align:left;padding:10px;min-width:0;background:#191919}#ologram .og-p-kpis263 b{font-size:25px}#ologram .og-p-kpis263 small{font-size:10px;line-height:1.25}'+
'#ologram .og-p-task263{border-bottom:1px solid #282828;padding-bottom:6px}#ologram .og-p-task263:last-child{border:0}'+
'#ologram .og-p-task263 .og-task-inline{border:0}#ologram .og-p-task263 details{margin-left:36px;font-size:11px;color:#aaa}'+
'#ologram .og-p-task263 details>summary{cursor:pointer;padding:4px 0}#ologram .og-p-task263 details p{white-space:pre-wrap;overflow-wrap:anywhere}'+
'#ologram .og-p-brief263{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55;font-size:13px;color:#ddd}'+
'#ologram .og-p-navhint263{font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:#888}';
document.head.append(projectStyle263);
function projectName263(p){return p.title.replace(/\s*[—–]\s*Clip musical\s*$/i,'')}
function projectTasksList263(p){return data.tasks.filter(t=>t.project===p.id&&t.status!=='Archivé')}
function pDate263(value){return value&&/^\d{4}-\d{2}-\d{2}$/.test(value)?new Date(value+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'}):''}
function featuredProject263(parent,p){
 const ts=projectTasksList263(p),stat=dashStats222(ts),pending=ts.filter(t=>!isClosed(t)).sort(dueSort261),b=btn('',()=>openProject223(p),'og-feature263');
 b.setAttribute('aria-label','Ouvrir le projet '+p.title);
 b.append(el('small','og-p-navhint263','PRODUCTION · PROJET ACTIF'));
 const heading=el('span','og-feature-title263');heading.append(el('b','',projectName263(p)),el('span','','↗'));b.append(heading);
 const meta=el('span','og-project-meta');meta.append(dashChip222(p.status||'À vérifier'));if(p.homePriority||p.priority==='Haute')meta.append(dashChip222('Haute'));b.append(meta);
 b.append(el('span','og-feature-copy263',p===novyProject262()?'Clip musical · Développement créatif & préparation de production':p===chessProject271()?'Série · Développement & postproduction':'Suivi de production'));
 dashBar222(b,stat);b.append(el('small','',stat.done+' / '+stat.total+' tâches terminées'));
 if(p.date)b.append(el('small','','Échéance : '+pDate263(p.date)));
 if(pending.length){const next=el('span','og-feature-next263'),g=chosenFocus273(p);next.append(el('small','',g?'FOCUS DU PROJET':'PROCHAINE ACTION'),el('span','',g?.title||pending[0].title));b.append(next)}
 b.append(el('span','og-feature-copy263','Ouvrir le tableau de bord ›'));parent.append(b)
}
function projectSetTab263(t){projectTab263=t;editing=null;renderOG();window.scrollTo(0,0)}
function projectContext263(p){
 const h=el('section','og-project-context263 og-context432'),back=btn('‹ '+(projectReturn263==='home'?'Accueil':'Projets'),()=>{const dest=projectReturn263;projectFilter='';setTab(dest);window.scrollTo(0,0)},'og-project-back263');
 h.append(back,el('h1','og-project-title263',projectName263(p)));
 const meta=el('div','og-project-meta');meta.append(dashChip222(p.status||'À vérifier'));if(p.homePriority||p.priority==='Haute')meta.append(dashChip222('Haute'));if(p.date)meta.append(el('small','og-date266','Échéance '+pDate263(p.date)));h.append(meta);
 const selected=['tasks','focus'].includes(projectTab263)?'tasks':['brief','team','finance','documents','dossier'].includes(projectTab263)?'dossier':projectTab263;
 const n=el('nav','og-project-nav263 og-project-nav432');n.setAttribute('aria-label','Navigation du projet');
 for(const [id,title] of [['overview','Vue d’ensemble'],['tasks','Actions'],['planning','Planning'],['dossier','Dossier']]){const b=btn(title,()=>projectSetTab263(id),selected===id?'og-active':'');if(selected===id)b.setAttribute('aria-current','page');n.append(b)}
 h.append(n);panel.append(h)
}
function projectActionNav432(){
 const n=el('div','og-subnav432');for(const [id,title] of [['tasks','Tâches'],['focus','Objectifs']]){const b=btn(title,()=>projectSetTab263(id),projectTab263===id?'og-active':'');if(projectTab263===id)b.setAttribute('aria-current','page');n.append(b)}panel.append(n)
}
function projectDossier432(p){
 const c=card('');dashHeading222(c,'Dossier de production');const countMembers=cleanTeam270(p.team).length;
 for(const [id,title,sub] of [['brief','Brief & références','Note de production, direction artistique, liens'],['team','Équipe',countMembers+' membre(s)'],['finance','Budget & facturation','Prévisionnel et écritures du projet'],['documents','Documents',data.documents.filter(x=>x.project===p.id).length+' document(s)']])sectionLink432(c,title,sub,()=>projectSetTab263(id));
}
function projectDossierBack432(){
 const n=el('div','og-dossier-back432');n.append(btn('‹ Dossier de production',()=>projectSetTab263('dossier'),'og-discreet432'));panel.append(n)
}
function projectTaskRow263(parent,t,allowDelete=false){
 const r=el('div','og-p-task263');r.dataset.taskId=t.id;dashTask222(r,t);
 const d=el('details');d.open=editing?.k==='tasks'&&editing.id===t.id;d.append(el('summary','','Détails'));
 if(t.notes)d.append(el('p','',t.notes));const link=linkNode(t.url);if(link)d.append(link);
 d.append(btn('Modifier',()=>{editing={k:'tasks',id:t.id};renderOG()}));
 if(editing?.k==='tasks'&&editing.id===t.id){formRecord(d,'tasks',t);if(allowDelete)d.append(btn('Supprimer',()=>{if(confirm('Supprimer cette tâche ?')){data.tasks=data.tasks.filter(x=>x.id!==t.id);persist();editing=null;renderOG()}}))}
 r.append(d);parent.append(r)
}

/* 266 — project calendar, independent from the personal/company agenda. */
const calStyle266=el('style');calStyle266.textContent=
'#ologram .og-project-context263{gap:8px;margin:9px 0 12px}#ologram .og-project-title263{font-size:clamp(34px,10vw,50px);margin:0}'+
'#ologram .og-project-nav263{margin:5px 0 0;padding:0 0 4px}#ologram .og-project-nav263 button{min-height:36px;border-radius:9px;padding:7px 12px}'+
'#ologram .og-date266,#ologram small.og-date266{color:#c6a9f3}'+
'#ologram .og-p-summary266{display:flex;align-items:center;gap:12px;margin:4px 0 12px}#ologram .og-p-summary266 strong{font-size:36px;letter-spacing:-1.6px;color:#a8d7ba;line-height:1}#ologram .og-p-summary266 div{display:grid;gap:4px}'+
'#ologram .og-p-summary266 small{font-size:11px}#ologram .og-p-quick266{display:flex;gap:8px;margin-top:8px}#ologram .og-p-quick266 button{flex:1;min-height:35px;font-size:12px;background:#191919}'+
'#ologram .og-pcal266{border:1px solid #392e4a;background:#151219;padding:12px;border-radius:15px;margin-top:8px}'+
'#ologram .og-pcal-head266{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px}#ologram .og-pcal-head266 strong{font-size:14px;color:#e5d7fa;text-transform:capitalize}'+
'#ologram .og-pcal-head266 button{min-height:33px;width:33px;padding:0;color:#d4b8ff;background:#241e30;border-color:#47375a;font-size:17px;border-radius:8px}'+
'#ologram .og-pcal-grid266{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center}#ologram .og-pcal-grid266>small{font-size:10px;color:#9e90b0;padding:2px 0 5px}'+
'#ologram .og-pcal-grid266 button{position:relative;display:grid;place-items:center;min-height:34px;padding:2px 0 5px;border:1px solid transparent;border-radius:7px;font-size:12px;background:#211d27;color:#ddd;min-width:0}'+
'#ologram .og-pcal-grid266 button[data-out=true]{color:#625d69;background:transparent}#ologram .og-pcal-grid266 button[data-today=true]{border-color:#8e72b8;color:#e0c8ff}'+
'#ologram .og-pcal-grid266 button[data-has=true]{background:#352945;color:#e0c6ff}#ologram .og-pcal-grid266 button[data-selected=true]{background:#c5a6ed;color:#20162e;font-weight:750;border-color:#c5a6ed}'+
'#ologram .og-pcal-dot266{position:absolute;width:4px;height:4px;bottom:3px;background:#c6a9f3;border-radius:50%}#ologram .og-pcal-grid266 button[data-selected=true] .og-pcal-dot266{background:#40265d}'+
'#ologram .og-pcal-foot266{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:10px}#ologram .og-pcal-foot266 small{color:#bfa5e2;font-size:11px}#ologram .og-pcal-foot266 button{min-height:30px;font-size:11px;padding:5px 9px;border-color:#47375a;color:#d9bffb;background:#241e30}'+
'#ologram .og-date-row266{display:flex;align-items:flex-start;gap:12px;padding:10px 0;border-bottom:1px solid #262329}#ologram .og-date-row266:last-child{border:0}'+
'#ologram .og-date-tile266{flex:0 0 45px;min-height:48px;display:grid;align-content:center;justify-items:center;gap:1px;border-radius:9px;background:#282135;border:1px solid #473758;color:#d7bdfb}#ologram .og-date-tile266 b{font-size:20px;line-height:1;font-variant-numeric:tabular-nums}#ologram .og-date-tile266 small{font-size:9px;color:#c2a8e4;text-transform:uppercase}'+
'#ologram .og-date-copy266{display:grid;gap:4px;min-width:0;flex:1;padding-top:3px}#ologram .og-date-copy266 b{font-size:13px;overflow-wrap:anywhere;line-height:1.35}#ologram .og-date-copy266 small{font-size:11px;line-height:1.3}#ologram .og-date-copy266 .og-late266{color:#e6bc7c}#ologram .og-date-copy266 .og-done266{color:#9bcaa9}'+
'#ologram .og-date-row266 button{font-size:11px;min-height:30px;padding:5px 8px}#ologram .og-pcal-form266{margin-top:12px;border-top:1px solid #392e4a;padding-top:12px}'+
'#ologram .og-p-brief263{margin:8px 0 12px}#ologram .og-brief-heading266{font-size:13px;color:#c6a9f3;margin:17px 0 4px}'+
'#ologram .og-brief-copy266{color:#ddd;font-size:13px;line-height:1.55;white-space:pre-wrap;margin:0 0 9px}#ologram .og-priority266 .og-dash-head h2{color:#e3c18a}';
document.head.append(calStyle266);
const classicProjectCal267=el('style');classicProjectCal267.textContent="#ologram #projectCalendar267{width:100%;height:clamp(200px,50vw,250px);border-radius:16px;background:#fff;color:#20242c;display:flex;flex-direction:column;overflow:hidden;isolation:isolate;box-shadow:none}\n#ologram #projectCalendar267 .calTop96{flex:0 0 36px;display:grid;grid-template-columns:40px 1fr 40px;align-items:center;background:#c95f59;color:#fff;text-align:center}\n#ologram #projectCalendar267 .calTop96 strong{color:#fff;font-size:16px;font-weight:650;letter-spacing:-.25px;text-transform:capitalize}\n#ologram #projectCalendar267 button{appearance:none;-webkit-appearance:none;touch-action:manipulation;border:0;border-radius:0;padding:0;box-shadow:none;background:transparent;color:inherit;min-width:0;min-height:0;font:inherit}\n#ologram #projectCalendar267 .calTop96 button{height:36px;display:grid;place-items:center}\n#ologram #projectCalendar267 .calTop96 svg{width:17px;height:17px}\n#ologram #projectCalendar267 .calWeek96{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:center;text-align:center;height:22px;flex-shrink:0;color:#626974;font-size:11px;font-weight:600;background:#fff}\n#ologram #projectCalendar267 .calGrid96{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-template-rows:repeat(var(--cal-rows,6),minmax(0,1fr));flex:1;min-height:0;margin:0 5px 5px;border-top:1px solid #e8e9ed;border-left:1px solid #e8e9ed}\n#ologram #projectCalendar267 .calDay96{position:relative;display:grid;place-items:center;font-size:13px;font-weight:550;line-height:1;border-right:1px solid #e8e9ed;border-bottom:1px solid #e8e9ed;color:#262a32}\n#ologram #projectCalendar267 .calDay96.out96{color:#a7abb2;font-weight:400}\n#ologram #projectCalendar267 .calDay96.today96:not(.selected96){color:#b84b46;font-weight:750}\n#ologram #projectCalendar267 .calDay96.selected96{background:#c95f59;color:#fff;border-radius:5px;font-weight:700}\n#ologram #projectCalendar267 .calDay96.hasEvents96>span{transform:translateY(-3px)}\n#ologram #projectCalendar267 .calDay96.hasEvents96{padding-bottom:1px}\n#ologram #projectCalendar267 .calDot96{pointer-events:none}\n#ologram #projectCalendar267 .calGrid96{border-color:transparent}\n#ologram #projectCalendar267 .calDay96:nth-child(7n+1){border-left:1px solid #e8e9ed}\n#ologram #projectCalendar267 .calDay96:nth-child(-n+7){border-top:1px solid #e8e9ed}\n#ologram #projectCalendar267 .calDot96{position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:5px;height:5px;border-radius:50%;background:#76a663}\n#ologram #projectCalendar267 .selected96 .calDot96{background:#fff}\n#ologram #projectCalendar267 button:focus-visible{outline:2px solid #334b80;outline-offset:-2px;z-index:1}\n#ologram #projectCalendar267 .calDay96.hasEvents96:not(.selected96){background:#e8f4ff;color:#24587e}\n#ologram #projectCalendar267 .calDay96.today96:not(.selected96){background:#fff0eb;color:#ad4e43}\n#ologram #projectCalendar267 .calDay96 .calDot96{background:#438ac0}\n#ologram #projectCalendar267 .calDay96.today96 .calDot96{background:#c95f59}\n#ologram #projectCalendar267 .calDay96.selected96 .calDot96{background:#fff}\n#ologram #projectCalendar267{color-scheme:light}\n#ologram #projectCalendar267 .calDay96.hasEvents96:not(.selected96){background:#f1e9fa;color:#694691}\n#ologram #projectCalendar267 .calDay96.today96:not(.selected96){background:#fff0eb;color:#ad4e43}\n#ologram #projectCalendar267 .calDay96 .calDot96,#ologram #projectCalendar267 .calDay96.today96 .calDot96{background:#9c70cf}\n#ologram #projectCalendar267 .calDay96.selected96 .calDot96{background:#fff}\n#ologram #projectCalendar267 button:focus-visible{outline-color:#9468c7}\n#ologram .og-pcal-foot266{margin-top:11px}\n";document.head.append(classicProjectCal267);
const pcalStates266=new Map(),eventTypes266=['Rendez-vous','Jalon','Tournage','Livraison','Autre'];
function cleanProjectEvents266(events){return Array.isArray(events)?events.filter(x=>x&&typeof x.id==='string'&&typeof x.title==='string'&&x.title.trim()&&pDate263(x.date)).map(x=>({id:x.id.slice(0,180),title:x.title.slice(0,300),date:x.date,time:/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(x.time||'')?x.time:'',type:eventTypes266.includes(x.type)?x.type:'Autre',notes:typeof x.notes==='string'?x.notes.slice(0,12000):''})):[]}
function projectCalendarItems266(p){
 const out=projectTasksList263(p).filter(t=>pDate263(t.date)).map(t=>({id:t.id,title:t.title,date:t.date,kind:'task',status:t.status,task:t}));
 for(const e of cleanProjectEvents266(p.calendarEvents))out.push({...e,kind:'event'});
 const linked=new Set(Array.isArray(p.reminderIds)?p.reminderIds:[]);
 for(const r of s.reminders){const at=Number(r.at);if(!linked.has(r.id)||!Number.isFinite(at))continue;const d=new Date(at);out.push({id:'reminder-'+r.id,title:r.body,date:pcalKey266(d),time:String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),kind:'reminder',type:'Rappel personnel',reminder:r});}
 if(pDate263(p.date))out.push({id:'deadline-'+p.id,title:'Échéance du projet',date:p.date,kind:'deadline',status:p.status});
 return out.sort((a,b)=>a.date.localeCompare(b.date)||(a.time||'').localeCompare(b.time||'')||a.title.localeCompare(b.title,'fr'))
}
function pcalKey266(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function pcalState266(p){if(!pcalStates266.has(p.id)){const today=day();pcalStates266.set(p.id,{selected:today,month:today.slice(0,7),form:false,eventId:''})}return pcalStates266.get(p.id)}
function pcalDateRow266(parent,item,p,allowEdit=false,showTile=true){
 const r=el('div','og-date-row266'),tile=el('div','og-date-tile266'),date=new Date(item.date+'T12:00:00');tile.append(el('b','',String(date.getDate()).padStart(2,'0')),el('small','',date.toLocaleDateString('fr-FR',{month:'short'})));if(showTile)r.append(tile);
 const copy=el('div','og-date-copy266'),done=item.kind==='task'&&isClosed(item.task),past=item.date<day()&&!done;
 copy.append(el('b',done?'og-done':'',item.title),el('small',done?'og-done266':past&&item.kind==='task'?'og-late266':'og-date266',[item.kind==='task'?'Tâche':item.kind==='deadline'?'Échéance':item.type,item.task?.priority==='Haute'?'Priorité haute':'',item.kind==='task'?taskReminderLabel457(item.task):'',item.time,item.kind==='reminder'?(item.reminder.sent?'Notification envoyée':Number(item.reminder.at)<Date.now()?'À rattraper':'Notification prévue'):'',done?'Terminée':past&&item.kind==='task'?'En retard':'',date.getFullYear()!==new Date().getFullYear()?String(date.getFullYear()):''].filter(Boolean).join(' · ')));
 if(item.notes&&allowEdit)copy.append(el('small','',item.notes));r.append(copy);
 if(allowEdit&&item.kind==='event')r.append(btn('Modifier',()=>{const st=pcalState266(p);st.selected=item.date;st.month=item.date.slice(0,7);st.form=true;st.eventId=item.id;renderOG()}));
 if(allowEdit&&item.kind==='task'){r.classList.add('og-checkable436');const check=btn(done?'✓':'○',()=>animateTaskCheck435(item.task,check,r,copy.querySelector('small'),!r.closest('.og-card')?.querySelector('#projectCalendar267'),r,'Tâche · Terminée'));check.classList.add('og-task-check436');check.setAttribute('aria-label',(done?'Réouvrir ':'Terminer ')+item.title);r.append(check)}parent.append(r)
}
function projectCalendar266(p){
 const c=card('');dashHeading222(c,'Agenda du projet',projectTab263==='overview'?'Planning':undefined,()=>projectSetTab263('planning'));
 const st=pcalState266(p),items=projectCalendarItems266(p),month=new Date(st.month+'-01T12:00:00'),offset=(month.getDay()+6)%7,days=new Date(month.getFullYear(),month.getMonth()+1,0).getDate(),rows=Math.ceil((offset+days)/7);

 const cal=cloneHeader('questCalendar96','project');cal.id='projectCalendar267';cal.classList.remove('calendarReveal97');cal.setAttribute('aria-label','Calendrier du projet '+p.title);
 const grid=cal.querySelector('.calGrid96'),heading=cal.querySelector('.calTop96 strong');
 const move=n=>{const d=new Date(month.getFullYear(),month.getMonth()+n,1,12);st.month=pcalKey266(d).slice(0,7);st.selected=st.month+'-01';st.form=false;st.eventId='';renderOG()};
 const prev=cal.querySelector('#projectCalPrev96'),next=cal.querySelector('#projectCalNext96');prev.onclick=()=>move(-1);next.onclick=()=>move(1);prev.setAttribute('aria-label','Mois précédent');next.setAttribute('aria-label','Mois suivant');
 heading.textContent=month.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});grid.replaceChildren();grid.style.setProperty('--cal-rows',rows);
 for(let i=0;i<rows*7;i++){const d=new Date(month.getFullYear(),month.getMonth(),i-offset+1,12),key=pcalKey266(d),n=items.filter(x=>x.date===key).length,b=btn('',()=>{st.selected=key;st.month=key.slice(0,7);st.form=false;st.eventId='';renderOG()},'calDay96'+(d.getMonth()!==month.getMonth()?' out96':'')+(key===day()?' today96':'')+(key===st.selected?' selected96':'')+(n?' hasEvents96':''));
  b.append(el('span','',String(d.getDate())));if(n)b.append(el('i','calDot96'));b.setAttribute('aria-pressed',String(key===st.selected));b.setAttribute('aria-label',pDate263(key)+(n?' · '+n+' élément(s)':''));grid.append(b)}
 c.append(cal);
 const foot=el('div','og-pcal-foot266');foot.append(el('small','','● Dates du projet'),btn('Aujourd’hui',()=>{st.selected=day();st.month=st.selected.slice(0,7);st.form=false;st.eventId='';renderOG()}),btn('+ Date',()=>{st.form=!st.form;st.eventId='';renderOG()}));c.append(foot);
 const selectedItems=items.filter(x=>x.date===st.selected);c.append(el('h3','og-brief-heading266',pDate263(st.selected)));if(selectedItems.length)dateGroup273(c,st.selected,selectedItems,p,true,false);if(!selectedItems.length)empty(c,'Aucune date pour cette journée.');
 if(st.form){const old=cleanProjectEvents266(p.calendarEvents).find(e=>e.id===st.eventId),f=el('form','og-form og-pcal-form266');field(f,'Titre','title','text',old?.title||'').required=true;field(f,'Date','date','date',old?.date||st.selected).required=true;field(f,'Heure (facultatif)','time','time',old?.time||'');field(f,'Type','type','select',old?.type||'Rendez-vous',eventTypes266);field(f,'Notes (facultatif)','notes','textarea',old?.notes||'');const a=el('div','og-actions'),submit=el('button','og-primary','Enregistrer');submit.type='submit';a.append(submit,btn('Annuler',()=>{st.form=false;st.eventId='';renderOG()}));if(old)a.append(btn('Supprimer',()=>{if(confirm('Supprimer cette date de ce projet uniquement ?')){p.calendarEvents=cleanProjectEvents266(p.calendarEvents).filter(e=>e.id!==old.id);persist();st.form=false;st.eventId='';renderOG()}}));f.append(a);f.onsubmit=e=>{e.preventDefault();const x=Object.fromEntries(new FormData(f));x.title=x.title.trim();if(!x.title||!pDate263(x.date))return;const events=cleanProjectEvents266(p.calendarEvents),entry={id:old?.id||uid(),...x};p.calendarEvents=[...events.filter(v=>v.id!==entry.id),entry];persist();st.selected=entry.date;st.month=entry.date.slice(0,7);st.form=false;st.eventId='';renderOG()};c.append(f)}
 return c
}
function projectDeadlines266(p,limit=0){
 const c=card('');dashHeading222(c,limit?'Échéances à venir':'Échéances du projet',limit?'Tout voir':undefined,()=>projectSetTab263('planning'));
 const today=day(),items=projectCalendarItems266(p).filter(x=>x.kind!=='task'||!isClosed(x.task)),up=items.filter(x=>x.date>=today),late=items.filter(x=>x.date<today&&x.kind==='task');const groups=groupDates273([...late,...up]),list=limit?groups.slice(0,limit):groups;
 for(const [date,items] of list)dateGroup273(c,date,items,p,!limit);if(!list.length)empty(c,'Aucune échéance ouverte à venir.');
 if(!limit){const past=projectCalendarItems266(p).filter(x=>x.date<today&&x.kind!=='task'||x.kind==='task'&&isClosed(x.task));if(past.length){const d=el('details','og-collapse261');d.append(el('summary','','Historique des dates · '+past.length));for(const [date,items] of groupDates273(past))dateGroup273(d,date,items,p,true);c.append(d)}}
}
const novyBriefSections266=[
 ['Le projet','Production d’un ou plusieurs clips musicaux. L’artiste souhaite être accompagné de la conception à la livraison, avec un réalisateur adapté et une équipe de production complète. Le nombre de clips dépendra des morceaux, du concept et du budget.'],
 ['Direction artistique','Construire une proposition visuelle sombre, énergique et contemporaine, cohérente avec l’identité musicale de l’artiste. Préciser le traitement après écoute des maquettes et échange avec le réalisateur.'],
 ['Production','Proposer un réalisateur, organiser un brainstorming, préparer un synopsis et un moodboard, puis établir un devis. Définir les lieux, l’équipe, le matériel, le stylisme, les décors, le maquillage et les besoins en postproduction.'],
 ['Calendrier','Réception des éléments musicaux, choix des morceaux et de la direction artistique, validation du devis et des conditions de production, préproduction, tournage et livraison. Les dates de sortie seront confirmées avec l’artiste.'],
 ['Points à valider','Nombre de clips, calendrier de diffusion, financement, modalités de paiement et lieu du tournage. Ne pas engager la production avant validation.']
];
function renderBrief266(c,p){
 const n=p===novyProject262(),isSeed=n&&(!p.notes||p.notes.startsWith('Dossier en développement.'));if(isSeed){for(const [title,copy] of novyBriefSections266)c.append(el('h3','og-brief-heading266',title),el('p','og-brief-copy266',copy));c.append(el('small','','Synthèse de l’échange du 14 décembre · Les détails confidentiels sont dans le dossier privé.'))}
 else if(p.notes)c.append(el('p','og-p-brief263',p.notes));else empty(c,'Aucun brief renseigné.');
}

/* 273 — project focus groups, local budget estimate and daily planning. */
const focusTemplates273={
 chess:[
 ['ba','Bande-annonce V2','Finaliser le montage, organiser le visionnage et arbitrer les corrections.','film',['retro','trailer-link','v2','screening','post-next'],/bande.annonce|\bba\b|visionnage|postproduction|post.production|rétroplanning/],
 ['bible','Finaliser la bible','Consolider la note d’intention, recueillir les retours et valider le document.','book',['intent-edit','bible-share','intent-final','feedback','review','bible-revise','bible-approval'],/bible|note d.intention|relecture|éditorial/],
 ['pitch','Préparer le dossier de présentation','Construire le dossier court, la présentation et la stratégie de prospection.','pitch',['deck','ppt','velvet','prospect','pitch','followup'],/powerpoint|présentation|prospect|diffuseur|velvet|dossier court|dossier de présentation/],
 ['admin','Sécuriser la production','Vérifier les contrats, déclarations, échéances financières et budget.','admin',['payroll','cast','payroll-plan','contracts','budget','declaration-20261216'],/contrat|cachet|intermitt|paie|salaire|cotisation|budget|administr|acteur|cession|d[ée]clar|france[\s-]*travail/],
 ['coord','Coordonner l’équipe','Formaliser les échanges, les responsabilités et les réunions.','team',['meeting','comms'],/réunion|communication|coordination|équipe/]
 ],
 novy:[
 ['creative','Définir la direction artistique','Recevoir les éléments, choisir les titres, le réalisateur et les concepts.','film',['groupe','maquettes','refs','relance','ecoute','real','brainstorm','concept'],/maquette|premix|référence|écout|réalisateur|brainstorm|concept|moodboard|synopsis|whatsapp/],
 ['finance','Valider le budget et le financement','Arbitrer le nombre de clips, préparer le devis et confirmer le financement.','admin',['financement','scenario','devis','validation','fonds'],/budget|financ|devis|acompte|nombre de clips|scénarios/],
 ['prep','Préparer le tournage','Définir les lieux, les équipes, la feuille de service et le calendrier.','team',['lieux','sortie','equipe','preprod','tournage'],/lieux|studio|équipe|tournage|préproduction|feuille de service|sortie/],
 ['delivery','Postproduction et livraison','Organiser les finitions et la livraison du ou des clips.','pitch',['post','livraison'],/montage|étalonnage|vfx|postproduction|livr/]
 ]};
const otherFocus273=['other','Autres actions','Retrouver les actions qui ne sont pas encore classées.','target',[],/$^/];
function focusDefs273(p){return p===chessProject271()?focusTemplates273.chess:p===novyProject262()?focusTemplates273.novy:[]}
function focusKey273(p,t){const defs=focusDefs273(p);if(t.focusGroup==='other'||defs.some(d=>d[0]===t.focusGroup))return t.focusGroup;const id=String(t.id||'');for(const d of defs)if(d[4].some(s=>id===(p===chessProject271()?chessId271:novyId262)+'-'+s))return d[0];return defs.find(d=>d[5].test(t.title||''))?.[0]||'other'}
function focusGroups273(p,items=projectTasksList263(p)){const defs=[...focusDefs273(p),otherFocus273];return defs.map(d=>({id:d[0],title:d[1],copy:d[2],art:d[3],tasks:items.filter(t=>focusKey273(p,t)===d[0])})).filter(g=>g.tasks.length)}
function urgency273(t){const date=t.date,days=date&&pDate263(date)?Math.round((+new Date(date+'T12:00:00')-+new Date(day()+'T12:00:00'))/86400000):null;return (t.dailyFocusPinned429&&!isClosed(t)?1000:0)+(t.priority==='Haute'?15:t.priority==='Basse'?0:5)+(t.homePriority?8:0)+(t.status==='En cours'?6:0)+(days===null?0:days<0?35:days===0?30:days<=3?22:days<=7?10:2)}
function focusScore273(g){const open=g.tasks.filter(t=>!isClosed(t));return open.length?Math.max(...open.map(urgency273)):-1}
function sortedFocus273(p){return focusGroups273(p).sort((a,b)=>focusScore273(b)-focusScore273(a))}
function chosenFocus273(p){const groups=sortedFocus273(p);return groups.find(g=>g.id===p.focusSelected273)||groups[0]}
function nextFocus274(groups,previous,random=Math.random){const open=groups.filter(g=>g.id!=='other'&&g.tasks.some(t=>!isClosed(t))),fallback=groups.filter(g=>g.tasks.some(t=>!isClosed(t)));const candidates=open.length?open:fallback;if(!candidates.length)return null;const fresh=candidates.filter(g=>g.id!==previous),pool=fresh.length?fresh:candidates;const weights=pool.map(g=>1+Math.max(0,focusScore273(g))/30),total=weights.reduce((a,b)=>a+b,0);let pick=random()*total;for(let i=0;i<pool.length;i++){pick-=weights[i];if(pick<0)return pool[i].id}return pool[pool.length-1].id}
function rotateFocus274(p){if(!focusDefs273(p).length)return;const groups=sortedFocus273(p),pinned=groups.find(g=>g.tasks.some(t=>t.dailyFocusPinned429&&!isClosed(t))),selected=groups.find(g=>g.id===p.focusSelected273&&g.tasks.some(t=>!isClosed(t))),next=pinned?.id||selected?.id||groups.find(g=>g.tasks.some(t=>!isClosed(t)))?.id;if(next&&next!==p.focusSelected273){p.focusSelected273=next;persist()}}
function projectUrgency273(p){const tasks=projectTasksList263(p).filter(t=>!isClosed(t));return (p.priority==='Haute'?18:p.priority==='Basse'?0:6)+(p.homePriority?6:0)+(p.status==='En cours'?12:0)+(tasks.length?Math.max(...tasks.map(urgency273)):0)+(p.date?urgency273({date:p.date,priority:p.priority}):0)}
function priorityProject273(active){return active.slice().sort((a,b)=>projectUrgency273(b)-projectUrgency273(a))[0]}
function homeProject273(active){const p=priorityProject273(active);if(!p)return;const c=card('');c.classList.add('og-feature-section263');dashHeading222(c,'Projet prioritaire','Tous les projets',()=>{projectFilter='';setTab('projects')});featuredProject263(c,p);c.append(el('small','og-focus-hint273','Sélection automatique selon l’urgence des échéances, l’importance et l’état du projet.'))}
function focusArt273(type){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 128 112');svg.setAttribute('aria-hidden','true');svg.classList.add('og-focus-art273');const shape=(tag,attrs)=>{const a=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))a.setAttribute(k,v);svg.append(a);return a};shape('circle',{cx:73,cy:54,r:43,fill:'#223b54'});shape('circle',{cx:73,cy:54,r:35,fill:'none',stroke:'#476d92','stroke-dasharray':'3 6'});const common={fill:'none',stroke:'#b9ddff','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'};
if(type==='film'){shape('rect',{x:40,y:40,width:64,height:41,rx:7,...common});shape('path',{d:'M40 40 L43 27 L105 36 L102 48 M52 29 L62 39 M73 32 L82 43 M93 35 L102 45',...common});shape('path',{d:'M68 54 L80 61 L68 69 Z',fill:'#d5eaff'})}
else if(type==='book'){shape('path',{d:'M40 29 Q57 25 72 38 Q87 25 104 29 V78 Q87 74 72 85 Q57 74 40 78 Z M72 38 V85 M47 44 Q59 43 65 48 M47 55 Q59 54 65 59 M80 48 Q91 43 97 44 M80 59 Q91 54 97 55',...common})}
else if(type==='admin'){shape('rect',{x:47,y:26,width:53,height:64,rx:7,...common});shape('path',{d:'M57 42 H89 M57 52 H89 M57 65 L64 72 L77 59 M82 72 H89',...common})}
else if(type==='pitch'){shape('rect',{x:38,y:28,width:70,height:49,rx:5,...common});shape('path',{d:'M73 77 V91 M59 91 H87 M49 64 L62 51 L73 57 L94 39 M87 39 H94 V46',...common})}
else if(type==='team'){shape('circle',{cx:73,cy:39,r:12,...common});shape('circle',{cx:47,cy:49,r:8,...common});shape('circle',{cx:99,cy:49,r:8,...common});shape('path',{d:'M55 81 V73 Q55 58 73 58 Q91 58 91 73 V81 M33 77 V70 Q33 59 47 59 M113 77 V70 Q113 59 99 59',...common})}
else{shape('circle',{cx:73,cy:54,r:25,...common});shape('circle',{cx:73,cy:54,r:12,...common});shape('path',{d:'M73 54 L102 25 M94 25 H102 V33',...common})}
shape('path',{d:'M22 30 V40 M17 35 H27 M112 86 V96 M107 91 H117',stroke:'#82afd8','stroke-width':2,'stroke-linecap':'round'});return svg}
function projectFocus273(p){
 const groups=sortedFocus273(p),g=chosenFocus273(p);if(!g)return;const i=Math.max(0,groups.findIndex(x=>x.id===g.id)),stat=dashStats222(g.tasks),c=card('');c.classList.add('og-focus-shell273','og-focus-compact274');dashHeading222(c,'Daily focus','Détails',()=>openFocusDetail275(p,g.id));
 const hero=el('div','og-focus-hero273'),copy=el('div','og-focus-copy273');copy.append(el('small','og-focus-kicker273',stat.open?'OBJECTIF '+(i+1)+' / '+groups.length:'OBJECTIF TERMINÉ'),el('h3','',g.title),el('p','',g.copy));hero.append(copy,focusArt273(g.art));c.append(hero);
 const m=el('div','og-focus-meta273');m.append(el('small','',stat.done+' / '+stat.total+' actions'));c.append(m);dashBar222(c,stat);
 const controls=el('div','og-focus-controls273'),select=id=>{p.focusSelected273=id;persist();renderOG()},change=delta=>select(groups[(i+delta+groups.length)%groups.length].id);const prev=btn('‹',()=>change(-1)),next=btn('›',()=>change(1));prev.setAttribute('aria-label','Focus précédent');next.setAttribute('aria-label','Focus suivant');prev.disabled=next.disabled=groups.length<2;const middle=el('div','og-focus-dots273');for(let j=0;j<groups.length;j++){const dot=btn('',()=>select(groups[j].id),j===i?'current':'');dot.setAttribute('aria-label',groups[j].title);dot.setAttribute('aria-pressed',String(j===i));middle.append(dot)}controls.append(prev,middle,next);c.append(controls);
 const task=missionTask276(g);if(task){const detail=el('div','og-focus-actions273');dashTask222(detail,task);const launch=btn('Attaquer la tâche ↗',()=>showMission276(p,g,task),'og-mission-launch276');detail.append(launch);c.append(detail)}
 let start=null,skipUntil=0,tapTimer=null;
 const cancelTap=()=>{if(tapTimer!==null){clearTimeout(tapTimer);tapTimer=null}};
 const current=()=>c.isConnected&&tab==='projects'&&projectFilter===p.id&&projectTab263==='overview';
 c.addEventListener('click',e=>{if(e.target.closest?.('button,a,input,select,textarea,summary')){cancelTap();return}if(Date.now()<skipUntil||!current())return;if(tapTimer!==null){cancelTap();openFocusDetail275(p,g.id);return}tapTimer=setTimeout(()=>{tapTimer=null;if(current()&&groups.length>1)change(1)},300)});
 c.addEventListener('dblclick',e=>{if(!e.target.closest?.('button,a,input,select,textarea,summary'))e.preventDefault()});
 c.addEventListener('touchstart',e=>{if(e.target.closest?.('button,a,input,select,textarea,summary')){start=null;return}const t=e.changedTouches[0];start=t?{x:t.clientX,y:t.clientY}:null},{passive:true});
 c.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(start&&t&&groups.length>1){const dx=t.clientX-start.x,dy=t.clientY-start.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){cancelTap();skipUntil=Date.now()+450;if(current())change(dx<0?1:-1)}else if(Math.abs(dy)>20){cancelTap();skipUntil=Date.now()+350}}start=null},{passive:true});
 c.addEventListener('touchcancel',()=>{start=null;cancelTap()},{passive:true});
 hero.tabIndex=0;hero.setAttribute('role','button');hero.setAttribute('aria-label','Focus suivant. Pour les détails, utiliser le bouton Détails.');hero.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cancelTap();if(groups.length>1)change(1)}});c.append(el('small','og-focus-gesture275','Fais défiler les objectifs ou ouvre leurs détails.'));
}

function missionTask276(g){return g?.tasks.filter(t=>!isClosed(t)).sort((a,b)=>urgency273(b)-urgency273(a)||dueSort261(a,b))[0]||null}
function startMission276(p,g,t){if(!data.projects.some(x=>x.id===p.id)||!data.tasks.some(x=>x.id===t.id&&x.project===p.id)||isClosed(t))return;const old=t.status;t.status='En cours';if(!persist()){t.status=old;alert(storageError||'Impossible de sauvegarder la tâche.');return}openFocusDetail275(p,g.id);requestAnimationFrame(()=>{const target=Array.from(panel.querySelectorAll('[data-task-id]')).find(x=>x.dataset.taskId===t.id);if(target){const group=target.closest('details.og-focus-group273');if(group)group.open=true;const details=target.querySelector('details');if(details)details.open=true;target.classList.add('og-mission-target276');target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}})}
function showMission276(p,g=chosenFocus273(p),t=missionTask276(g)){if(root.hidden||tab!=='projects'||projectFilter!==p.id||projectTab263!=='overview'||!g||!t||isClosed(t))return;panel.querySelector('.og-mission-pop276')?.remove();const pop=el('aside','og-mission-pop276');pop.setAttribute('aria-label','Mission du projet');const content=el('div','og-mission-content276'),head=el('div','og-mission-head276'),signal=el('span','og-mission-signal276','✦'),label=el('div','og-mission-label276');label.append(el('small','','DAILY FOCUS'),el('b','',t.status==='En cours'?'On reprend la mission ?':'Une mission t’attend !'));const close=btn('×',()=>pop.remove(),'og-mission-close276');close.setAttribute('aria-label','Fermer la mission');head.append(signal,label,close);content.append(head);const task=el('div','og-mission-task276');task.append(el('small','',g.title),el('strong','',t.title));const meta=[t.priority==='Haute'?'Priorité haute':'',t.date?pDate263(t.date):''].filter(Boolean).join(' · ');if(meta)task.append(el('small','',meta));content.append(task);const actions=el('div','og-mission-buttons276');actions.append(btn('Plus tard',()=>pop.remove()),btn(t.status==='En cours'?'Reprendre ↗':'C’est parti ↗',()=>startMission276(p,g,t),'og-mission-go276'));content.append(actions);pop.append(content);panel.append(pop);pop.addEventListener('keydown',e=>{if(e.key==='Escape')pop.remove()})}
function openFocusDetail275(p,id){p.focusSelected273=id;persist();projectSetTab263('focus');requestAnimationFrame(()=>{const target=Array.from(panel.querySelectorAll('[data-focus-id]')).find(x=>x.dataset.focusId===id);if(target){target.open=true;target.scrollIntoView({block:'nearest',behavior:'instant'})}})}
function projectFocusPage273(p){const c=card('Objectifs du projet'),groups=sortedFocus273(p);if(!groups.length){empty(c,'Ajoute des tâches pour créer un premier objectif.');return}for(const g of groups){const stat=dashStats222(g.tasks),d=el('details','og-focus-group273');d.dataset.focusId=g.id;d.open=g.id===chosenFocus273(p)?.id||g.tasks.some(t=>editing?.k==='tasks'&&editing.id===t.id);const summary=el('summary');summary.append(el('b','',g.title),el('small','',stat.done+'/'+stat.total));d.append(summary);dashBar222(d,stat);d.append(el('small','',g.copy),btn('Choisir comme focus',()=>{p.focusSelected273=g.id;persist();projectSetTab263('overview')}));for(const t of g.tasks.slice().sort((a,b)=>Number(isClosed(a))-Number(isClosed(b))||urgency273(b)-urgency273(a)))projectTaskRow263(d,t);c.append(d)}}
function groupedTasks273(c,p,list){for(const g of focusGroups273(p,list).sort((a,b)=>focusScore273(b)-focusScore273(a))){const d=el('details','og-focus-group273');d.open=g.id===chosenFocus273(p)?.id||g.tasks.some(t=>editing?.k==='tasks'&&editing.id===t.id);const summary=el('summary');summary.append(el('b','',g.title),el('small','',g.tasks.length+' tâche(s)'));d.append(summary);for(const t of g.tasks.slice().sort((a,b)=>urgency273(b)-urgency273(a)||dueSort261(a,b)))projectTaskRow263(d,t);c.append(d)}}
function groupDates273(items){const groups=new Map();for(const x of items){if(!groups.has(x.date))groups.set(x.date,[]);groups.get(x.date).push(x)}return [...groups.entries()]}
function dateGroup273(parent,date,items,p,allowEdit=false,showTile=true){const r=el('div','og-day-group273');if(showTile){const d=new Date(date+'T12:00:00'),tile=el('div','og-date-tile266');tile.append(el('b','',String(d.getDate()).padStart(2,'0')),el('small','',d.toLocaleDateString('fr-FR',{month:'short'})));r.append(tile)}const details=el('div','og-day-details273');for(const item of items.slice().sort((a,b)=>Number(a.kind==='task'&&isClosed(a.task))-Number(b.kind==='task'&&isClosed(b.task))||(b.task?urgency273(b.task):40)-(a.task?urgency273(a.task):40)))pcalDateRow266(details,item,p,allowEdit,false);r.append(details);parent.append(r)}
function cleanBudget273(b){if(!b||typeof b!=='object')return null;const parse=v=>v===''||v===null||v===undefined?null:Number(v),min=parse(b.min),max=parse(b.max);if([min,max].some(v=>v!==null&&(!Number.isFinite(v)||v<0||v>1e10))||min!==null&&max!==null&&min>max)return null;return {min,max,status:['Non validé','À confirmer','Validé'].includes(b.status)?b.status:'Non validé',notes:typeof b.notes==='string'?b.notes.slice(0,12000):''}}
function extractBudget273(p){if(p!==novyProject262()||!p.notes)return null;const n=p.notes.replace(/\u202f|\u00a0/g,' ');const match=n.match(/(?:budget|enveloppe)[^\n]{0,80}?(\d{1,3}(?:[ .]\d{3})|\d{4,7})\s*(?:€|euros?)?\s*(?:à|[-–—])\s*(\d{1,3}(?:[ .]\d{3})|\d{4,7})\s*(?:€|euros?)/i);if(!match)return null;return cleanBudget273({min:Number(match[1].replace(/[ .]/g,'')),max:Number(match[2].replace(/[ .]/g,'')),status:'Non validé',notes:'Montant annoncé pour les clips ; financement et nombre de clips à confirmer.'})}

/* Detailed production forecasts are private device records, never embedded in the public app. */
function cleanProductionBudget464(raw){
 if(!raw||typeof raw!=='object'||!Array.isArray(raw.groups)||raw.groups.length<1||raw.groups.length>25)return null;
 const money=v=>typeof v==='number'||typeof v==='string'&&v.trim()!==''?Number(v):NaN;
 const client=money(raw.client),target=money(raw.target),valid=v=>Number.isFinite(v)&&v>=0&&v<=1e9;
 if(!valid(client)||!valid(target))return null;
 const trim=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
 const id=trim(raw.id,100),notes=trim(raw.notes,3000),groups=[];
 if(!id)return null;
 for(const g of raw.groups){
  const title=trim(g?.title,100);
  if(!title||!Array.isArray(g.lines)||!g.lines.length||g.lines.length>50)return null;
  const lines=[];
  for(const l of g.lines){const name=trim(l?.name,120),amount=money(l?.amount);if(!name||!valid(amount))return null;lines.push({name,amount:Math.round(amount*100)/100})}
  groups.push({title,lines});
 }
 return {id,client:Math.round(client*100)/100,target:Math.round(target*100)/100,notes,groups};
}
function productionTotals464(b){
 const cents=n=>Math.round(n*100),cost=b.groups.reduce((total,g)=>total+g.lines.reduce((sum,l)=>sum+cents(l.amount),0),0);
 return {cost:cost/100,margin:(cents(b.client)-cost)/100,remaining:(cents(b.target)-cost)/100};
}
function projectProductionBudget464(p){
 const b=cleanProductionBudget464(p.productionBudget464);if(!b)return false;
 const c=card('Budget prévisionnel détaillé'),fmt=v=>v.toLocaleString('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:2}),totals=productionTotals464(b);
 const hero=el('div','og-budget-hero273');hero.append(el('small','','BUDGET CLIENT ESTIMÉ'),el('strong','',fmt(b.client)),dashChip222('À confirmer'));c.append(hero);
 const summary=el('div','og-budget-summary464');
 for(const [label,value] of [['Coûts prévisionnels',totals.cost],['Objectif de dépenses',b.target],['Marge brute prévisionnelle',totals.margin]]){
  const item=el('div','og-budget-summary-item464');item.append(el('small','',label),el('b',value<0?'og-error':'',fmt(value)));summary.append(item);
 }
 c.append(summary);
 const meter=el('div','og-budget-meter464'),fill=el('div','');fill.style.width=(b.target>0?Math.min(100,totals.cost/b.target*100):totals.cost?100:0)+'%';if(totals.remaining<0)fill.classList.add('over');meter.append(fill);c.append(meter,el('small',totals.remaining<0?'og-error':'og-sub',totals.remaining<0?'Dépassement de l’objectif : '+fmt(-totals.remaining):'Reste dans l’objectif : '+fmt(totals.remaining)));
 for(const g of b.groups){
  const section=el('details','og-budget-group464');section.open=true;const heading=el('summary');heading.append(el('b','',g.title),el('strong','',fmt(g.lines.reduce((s,l)=>s+l.amount,0))));section.append(heading);
  for(const l of g.lines){const item=el('div','og-budget-line464');item.append(el('span','',l.name),el('b','',fmt(l.amount)));section.append(item)}c.append(section);
 }
 if(b.notes)c.append(el('p','og-p-brief263',b.notes));
 empty(c,'Prévisionnel uniquement : aucune facture ni dépense réelle créée.');
 c.append(btn('Modifier le prévisionnel',()=>{editing={k:'productionBudget464',id:p.id};renderOG()},'og-primary'));
 if(editing?.k==='productionBudget464'&&editing.id===p.id){
  const f=el('form','og-form');
  field(f,'Budget client estimé (€)','client','number',b.client).required=true;
  field(f,'Objectif de dépenses (€)','target','number',b.target).required=true;
  b.groups.forEach((g,i)=>{f.append(el('b','',g.title));g.lines.forEach((l,j)=>{field(f,l.name+' (€)','line-'+i+'-'+j,'number',l.amount).required=true})});
  field(f,'Hypothèses / financement','notes','textarea',b.notes);
  const a=el('div','og-actions'),submit=el('button','og-primary','Enregistrer');submit.type='submit';a.append(submit,btn('Annuler',()=>{editing=null;renderOG()}));f.append(a);
  f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f)),next=cleanProductionBudget464({...b,client:v.client,target:v.target,notes:v.notes,groups:b.groups.map((g,i)=>({...g,lines:g.lines.map((l,j)=>({...l,amount:v['line-'+i+'-'+j]}))}))});if(!next){alert('Vérifie les montants.');return}const old=p.productionBudget464;p.productionBudget464=next;if(!persist()){p.productionBudget464=old;alert(storageError||'Impossible de sauvegarder le budget.');return}editing=null;renderOG()};c.append(f);
 }
 const old=cleanBudget273(p.budget273)||extractBudget273(p);
 if(old){const d=el('details','og-budget-group464'),h=el('summary','','Enveloppe précédente (historique)');d.append(h,el('p','og-p-brief263',[old.min!==null?fmt(old.min):'',old.max!==null&&old.max!==old.min?fmt(old.max):'',old.notes].filter(Boolean).join(' · ')));c.append(d)}
 return true;
}
function privateProductionBudgetLink464(raw=location.href,automatic=true){
 const u=new URL(raw,location.href),normalize=p=>p.replace(/\/$/,'').replace(/\/index\.html$/,'');
 if(u.origin!==location.origin||normalize(u.pathname)!==normalize(location.pathname))throw Error('Ce lien ne correspond pas à LifeQuest.');
 const params=new URLSearchParams(u.hash.slice(1)),payload=params.get('ogPlan');if(!payload)return false;
 if(payload.length>25000)throw Error('Prévisionnel trop volumineux.');
 const pack=JSON.parse(payload),p=data.projects.find(x=>x.id===pack.project)||(pack.project===novyId262?novyProject262():null),b=cleanProductionBudget464(pack.budget);
 if(!p||!b)throw Error('Projet ou budget non reconnu.');
 const old=p.productionBudget464;
 if(!old||old.id!==b.id){
  if(old&&!confirm('Remplacer le prévisionnel actuel par cette nouvelle version ?'))return true;
  p.productionBudget464=b;
  if(!persist()){if(old)p.productionBudget464=old;else delete p.productionBudget464;throw Error(storageError||'Stockage indisponible.')}
 }
 if(automatic){params.delete('ogPlan');history.replaceState(null,'',location.pathname+location.search+(params.size?'#'+params.toString():''))}
 view('ologram');openProject223(p);projectSetTab263('finance');return true;
}
function automaticProductionBudget464(){if(!location.hash.includes('ogPlan='))return;try{privateProductionBudgetLink464()}catch(e){alert('Import impossible : '+e.message)}}
const planStyle464=el('style');planStyle464.textContent=`
#ologram .og-budget-summary464{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:12px 0}
#ologram .og-budget-summary-item464{display:flex;flex-direction:column;gap:4px;padding:10px;background:rgba(127,127,127,.08);border:1px solid rgba(127,127,127,.25);border-radius:11px;min-width:0}
#ologram .og-budget-summary-item464:last-child{grid-column:1/-1}
#ologram .og-budget-summary-item464 b{font-size:17px;font-variant-numeric:tabular-nums}
#ologram .og-budget-meter464{height:6px;border-radius:20px;overflow:hidden;background:rgba(127,127,127,.25);margin-bottom:5px}
#ologram .og-budget-meter464>div{height:100%;background:#76a663;border-radius:20px}#ologram .og-budget-meter464>div.over{background:#d97676}
#ologram .og-budget-group464{margin:12px 0;border:1px solid rgba(127,127,127,.27);border-radius:12px;padding:10px}
#ologram .og-budget-group464>summary{cursor:pointer;line-height:1.5;font-size:13px}
#ologram .og-budget-group464>summary strong{float:right;font-variant-numeric:tabular-nums}
#ologram .og-budget-line464{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid rgba(127,127,127,.16);font-size:13px}
#ologram .og-budget-line464:first-of-type{margin-top:7px}#ologram .og-budget-line464 b{white-space:nowrap;font-variant-numeric:tabular-nums}
`;document.head.append(planStyle464);

function projectBudget273(p){const c=card('Budget prévisionnel'),b=cleanBudget273(p.budget273)||extractBudget273(p)||{min:null,max:null,status:'Non validé',notes:''},fmt=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:2});const value=b.min===null&&b.max===null?'À estimer':b.min!==null&&b.max!==null&&b.min!==b.max?fmt(b.min)+' – '+fmt(b.max):fmt(b.min??b.max);const top=el('div','og-budget-hero273');top.append(el('small','','ENVELOPPE PRÉVISIONNELLE'),el('strong','',value),dashChip222(b.status));c.append(top);if(b.notes)c.append(el('p','og-p-brief263',b.notes));empty(c,'Estimation distincte des factures et dépenses réelles.');c.append(btn('Modifier le budget',()=>{editing={k:'budget273',id:p.id};renderOG()},'og-primary'));if(editing?.k==='budget273'&&editing.id===p.id){const f=el('form','og-form');field(f,'Montant minimum (€)','min','number',b.min);field(f,'Montant maximum (€)','max','number',b.max);field(f,'État de validation','status','select',b.status,['Non validé','À confirmer','Validé']);field(f,'Hypothèses / financement','notes','textarea',b.notes);const a=el('div','og-actions'),submit=el('button','og-primary','Enregistrer');submit.type='submit';a.append(submit,btn('Annuler',()=>{editing=null;renderOG()}));f.append(a);f.onsubmit=e=>{e.preventDefault();const next=cleanBudget273(Object.fromEntries(new FormData(f)));if(!next){alert('Vérifie les montants : minimum inférieur ou égal au maximum.');return}p.budget273=next;persist();editing=null;renderOG()};c.append(f)}}
function privateBudgetLink273(){const params=new URLSearchParams(location.hash.slice(1)),value=params.get('ogBudget');if(!value)return;const p=novyProject262(),m=value.match(/^(\d{1,8})-(\d{1,8})$/);if(!p||!m)return;const budget=cleanBudget273({min:m[1],max:m[2],status:'Non validé',notes:'Enveloppe annoncée pour les clips. Choix entre un ou deux clips à confirmer. Financement à finaliser avant déblocage.'});if(!budget)return;if(!p.budget273){p.budget273=budget;if(!persist())return}params.delete('ogBudget');history.replaceState(null,'',location.pathname+location.search+(params.size?'#'+params.toString():''));view('ologram');openProject223(p);projectSetTab263('finance')}

function projectOverview263(p){
 const ts=projectTasksList263(p),stats=dashStats222(ts),pending=ts.filter(t=>!isClosed(t)).sort((a,b)=>urgency273(b)-urgency273(a)||dueSort261(a,b));
 projectFocus273(p);
 const progress=card('');progress.classList.add('og-progress-summary432');dashHeading222(progress,'Avancement','Actions',()=>{projectTasks263='open';projectSetTab263('tasks')});progress.append(el('small','',stats.done+' / '+stats.total+' tâches terminées'));dashBar222(progress,stats);
 if(!chosenFocus273(p)){const urg=card('Priorités');for(const t of pending.slice(0,3))dashTask222(urg,t);if(!pending.length)empty(urg,'Aucune tâche ouverte.')}
 projectCalendar266(p);
 const next=card('');dashHeading222(next,'Échéances','Planning',()=>projectSetTab263('planning'));const future=projectCalendarItems266(p).filter(x=>x.date>=day()&&(x.kind!=='task'||!isClosed(x.task))).sort((a,b)=>a.date.localeCompare(b.date));const shown=future.filter(x=>x.date>day()).slice(0,3);for(const item of shown)row(next,item.title,pDate263(item.date));if(!shown.length)empty(next,'Aucune échéance après aujourd’hui.');
}
function cleanTeam270(items){return Array.isArray(items)?items.filter(m=>m&&typeof m.id==='string'&&typeof m.name==='string'&&m.name.trim()).slice(0,500).map(m=>({id:m.id.slice(0,180),name:m.name.trim().slice(0,300),role:typeof m.role==='string'?m.role.trim().slice(0,300):'',notes:typeof m.notes==='string'?m.notes.slice(0,12000):''})):[]}
function projectTeam270(p){const c=card('Équipe du projet'),members=cleanTeam270(p.team);c.append(el('small','',members.length+' membre(s) · stockage privé sur cet appareil'));c.append(btn('+ Ajouter un membre',()=>{editing={k:'team',id:null};renderOG()},'og-primary'));const editor=(old)=>{const f=el('form','og-form');field(f,'Nom','name','text',old?.name).required=true;field(f,'Fonction','role','text',old?.role).required=true;field(f,'Notes (facultatif)','notes','textarea',old?.notes);const a=el('div','og-actions'),b=el('button','og-primary','Enregistrer');b.type='submit';a.append(b,btn('Annuler',()=>{editing=null;renderOG()}));f.append(a);f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));if(!v.name.trim()||!v.role.trim())return;const m={id:old?.id||uid(),name:v.name.trim(),role:v.role.trim(),notes:v.notes};p.team=cleanTeam270([...members.filter(x=>x.id!==m.id),m]);persist();editing=null;renderOG()};c.append(f)};if(editing?.k==='team'&&!editing.id)editor(null);for(const m of members){row(c,m.name,[m.role,m.notes].filter(Boolean).join(' · '),[btn('Modifier',()=>{editing={k:'team',id:m.id};renderOG()}),btn('Retirer',()=>{if(confirm('Retirer ce membre du projet ?')){p.team=members.filter(x=>x.id!==m.id);persist();editing=null;renderOG()}})]);if(editing?.k==='team'&&editing.id===m.id)editor(m)}if(!members.length)empty(c,'Aucun membre renseigné. Ajoute les producteurs, réalisateurs, auteurs, techniciens ou acteurs.');}
function projectPage263(p){
 projectContext263(p);
 if(projectTab263==='dossier'){projectDossier432(p);return}
 if(['tasks','focus'].includes(projectTab263))projectActionNav432();
 if(['brief','team','finance','documents'].includes(projectTab263))projectDossierBack432();
 if(projectTab263==='overview'){projectOverview263(p);return}
 if(projectTab263==='team'){projectTeam270(p);return}
 if(projectTab263==='focus'){projectFocusPage273(p);return}
 if(projectTab263==='tasks'){
  const c=card('Tâches du projet');const ts=projectTasksList263(p),stat=dashStats222(ts);dashBar222(c,stat);
  dashTabs222(c,[['open','À faire'],['done','Terminées'],['all','Toutes']],projectTasks263,v=>{projectTasks263=v;editing=null;renderOG()});
  const list=ts.filter(t=>projectTasks263==='all'||(projectTasks263==='done'?isClosed(t):!isClosed(t))).sort(dueSort261);
  c.append(el('small','',list.length+' tâche(s)'),btn('+ Ajouter une tâche',()=>{editing={k:'tasks',id:null};renderOG()}));if(editing?.k==='tasks'&&!editing.id)formRecord(c,'tasks',null,p.id);groupedTasks273(c,p,list);if(!list.length)empty(c,'Aucune tâche dans cette vue.');return
 }

 if(projectTab263==='planning'){
  projectCalendar266(p);projectDeadlines266(p);
  const undated=projectTasksList263(p).filter(t=>!isClosed(t)&&!pDate263(t.date));if(undated.length){const u=card('À planifier');groupedTasks273(u,p,undated)}return
 }
 if(projectTab263==='brief'){
  const c=card('Brief du projet');renderBrief266(c,p);
  const link=linkNode(p.url);if(link)c.append(link);c.append(btn('Modifier la fiche',()=>{editing={k:'projects',id:p.id};renderOG()}));if(editing?.k==='projects'&&editing.id===p.id)formRecord(c,'projects',p);
  if(p===novyProject262()&&!inboxDone261()){const d=el('details','og-collapse261');d.append(el('summary','','Brief complet : références, budget et calendrier de sortie'));c.append(d);inbox261(d)}return
 }
 if(projectTab263==='finance'){
  if(!projectProductionBudget464(p))projectBudget273(p);
  const c=card('Budget & facturation');const invoices=data.invoices.filter(x=>x.project===p.id&&!['Annulée'].includes(x.status)),fmt=v=>v.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});for(const [title,dir] of [['Facturation client','Client'],['Coûts fournisseurs','Fournisseur']]){const known=invoices.filter(x=>x.direction===dir&&Number.isFinite(x.amount));row(c,title,known.length?fmt(known.reduce((n,x)=>n+x.amount,0)):'Non renseigné')};
  if(p===novyProject262()&&!inboxDone261())c.append(btn('Accéder au brief et au budget privés',()=>projectSetTab263('brief')));
  else c.append(btn('Consulter le brief budgétaire',()=>projectSetTab263('brief')));
  collection('invoices',p.id);return
 }
 collection('documents',p.id)
}

const focusStyle273=el('style');focusStyle273.textContent="\n#ologram .og-focus-shell273{border:1px solid #514064;background:linear-gradient(145deg,#221b2c,#17151b 70%);padding:16px}\n#ologram .og-focus-hero273{display:flex;align-items:center;gap:4px;min-height:108px}\n#ologram .og-focus-copy273{flex:1;min-width:0}#ologram .og-focus-copy273 h3{margin:5px 0;font-size:23px;line-height:1.13;color:#fff;letter-spacing:-.7px}#ologram .og-focus-copy273 p{font-size:12px;line-height:1.4;color:#c5bacc;margin:6px 0}#ologram .og-focus-kicker273{color:#c3a3e9;letter-spacing:1.3px;font-size:9px;font-weight:650}\n#ologram .og-focus-art273{width:37%;max-width:126px;flex-shrink:0;height:auto}#ologram .og-focus-meta273{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin:9px 0 5px}#ologram .og-focus-meta273 b{color:#d8b8ff}\n#ologram .og-focus-controls273{display:flex;justify-content:space-between;align-items:center;margin:10px 0}#ologram .og-focus-controls273>button{width:36px;min-height:34px;padding:0;border-color:#554363;background:#2c2337;font-size:22px;color:#dec6fc}#ologram .og-focus-controls273>button:disabled{opacity:.35}#ologram .og-focus-dots273{display:flex;gap:8px;align-items:center}#ologram .og-focus-dots273 button{width:10px;height:10px;min-height:10px;padding:0;border:0;border-radius:20px;background:#574765}#ologram .og-focus-dots273 button.current{width:22px;background:#c6a4ef}\n#ologram .og-focus-actions273{border-top:1px solid #46374e;margin-top:8px}#ologram .og-focus-link273{width:100%;margin-top:8px;background:#2c2337;color:#e3ccff;border-color:#554363;font-size:12px}#ologram .og-focus-hint273{display:block;font-size:10px;margin-top:8px}\n#ologram .og-focus-group273{margin:10px 0;border:1px solid #343037;border-radius:12px;padding:12px;background:#1a181d}#ologram .og-focus-group273 summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:8px;color:#e9d8fc;font-size:13px}#ologram .og-focus-group273 summary::-webkit-details-marker{display:none}#ologram .og-focus-group273 summary:before{content:'›';font-size:18px;color:#b590df}#ologram .og-focus-group273[open] summary:before{transform:rotate(90deg)}#ologram .og-focus-group273 summary b{flex:1}#ologram .og-focus-group273>button{margin:7px 0;min-height:32px;font-size:11px}\n#ologram .og-day-group273{display:flex;align-items:flex-start;gap:12px;padding:10px 0;border-bottom:1px solid #302b34}#ologram .og-day-group273:last-child{border:0}#ologram .og-day-details273{flex:1;min-width:0}#ologram .og-day-details273 .og-date-row266{padding:7px 0;gap:6px;border-color:#28252b}#ologram .og-day-details273 .og-date-row266:first-child{padding-top:0}#ologram .og-day-details273 .og-date-copy266{padding-top:0}#ologram .og-budget-hero273{border:1px solid #4e405f;background:#251f30;border-radius:14px;padding:16px;display:grid;gap:8px;margin-bottom:12px}#ologram .og-budget-hero273 strong{color:#e1caff;font-size:clamp(22px,6vw,32px);line-height:1.2;overflow-wrap:anywhere}#ologram .og-budget-hero273 small{font-size:10px;color:#bd9de0;letter-spacing:1px}#ologram .og-budget-hero273 .og-chip{justify-self:start}\n";focusStyle273.textContent+="\n#ologram .og-focus-compact274{padding:12px;margin:9px 0}\n#ologram .og-focus-compact274 .og-dash-head{margin:0 0 3px;min-height:0}\n#ologram .og-focus-compact274 .og-dash-head h2{font-size:15px;margin:0}\n#ologram .og-focus-compact274 .og-dash-head button{min-height:30px;font-size:11px;padding:4px 8px}\n#ologram .og-focus-compact274 .og-focus-hero273{min-height:65px;gap:6px;touch-action:pan-y}\n#ologram .og-focus-compact274 .og-focus-copy273 h3{font-size:19px;margin:3px 0;letter-spacing:-.45px}\n#ologram .og-focus-compact274 .og-focus-copy273 p{font-size:11px;line-height:1.35;margin:3px 0}\n#ologram .og-focus-compact274 .og-focus-art273{width:26%;max-width:84px}\n#ologram .og-focus-compact274 .og-focus-meta273{margin:4px 0 3px;font-size:11px}\n#ologram .og-focus-compact274 .og-progress-line{margin:3px 0}\n#ologram .og-focus-compact274 .og-focus-controls273{margin:5px 0 0}\n#ologram .og-focus-compact274 .og-focus-controls273>button{width:32px;min-height:30px;font-size:20px}\n#ologram .og-focus-compact274 .og-focus-dots273 button{position:relative;min-width:10px;overflow:visible}\n#ologram .og-focus-compact274 .og-focus-dots273 button:after{content:'';position:absolute;inset:-9px -4px}\n#ologram .og-focus-compact274 .og-focus-actions273{margin-top:5px}\n#ologram .og-focus-compact274 .og-focus-actions273 .og-task-inline{padding:6px 0 0;border:0}\n#ologram .og-focus-compact274 .og-focus-actions273 .og-task-inline b{font-size:12px;line-height:1.3}\n#ologram .og-focus-compact274 .og-focus-actions273 .og-task-inline small{font-size:10px}\n";focusStyle273.textContent+="\n#ologram .og-focus-compact274{border-color:#344d69;background:linear-gradient(145deg,#192c41,#111c2a 76%);touch-action:manipulation;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}\n#ologram .og-focus-compact274 .og-focus-copy273 p{color:#b4c6da}\n#ologram .og-focus-compact274 .og-focus-kicker273,#ologram .og-focus-compact274 .og-focus-meta273 b{color:#a7d1ff}\n#ologram .og-focus-compact274 .og-focus-controls273>button,#ologram .og-focus-compact274 .og-dash-head button{border-color:#42617e;background:#20384e;color:#c5e1ff}\n#ologram .og-focus-compact274 .og-focus-dots273 button{background:#405b73}#ologram .og-focus-compact274 .og-focus-dots273 button.current{background:#a7d1ff}\n#ologram .og-focus-compact274 .og-focus-actions273{border-color:#344a60}\n#ologram .og-focus-compact274 .og-progress-track{background:#30465d}#ologram .og-focus-compact274 .og-progress-fill{background:#85b9ed}\n#ologram .og-focus-compact274 .og-focus-gesture275{display:block;color:#9eb4ca;font-size:9px;text-align:center;margin:5px 0 0}\n#ologram .og-focus-compact274 .og-focus-hero273{touch-action:pan-y}#ologram .og-focus-compact274 .og-focus-hero273:focus-visible{outline:2px solid #a7d1ff;outline-offset:3px;border-radius:6px}\n";focusStyle273.textContent+="\n#ologram .og-focus-compact274 .og-mission-launch276{display:block;width:100%;margin:7px 0 0;padding:7px 10px;min-height:33px;border-color:#41617c;background:#243c53;color:#c5e1ff;font-size:12px}\n#ologram .og-mission-pop276{position:fixed;z-index:90;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));width:min( calc(100% - 32px), 480px);transform:translateX(-50%);border:1px solid #547da3;border-radius:20px;background:#172b3f;color:#f4f8ff;box-shadow:0 12px 40px #0009;isolation:isolate;animation:ogMissionEnter276 .32s cubic-bezier(.2,.8,.2,1) both}\n#ologram .og-mission-content276{padding:14px;display:grid;gap:12px}\n#ologram .og-mission-head276{display:flex;align-items:center;gap:10px}\n#ologram .og-mission-signal276{display:grid;place-items:center;flex:0 0 40px;height:40px;border-radius:12px;background:#294c6b;color:#bce1ff;font-size:25px;animation:ogMissionSpark276 .65s ease-out both}\n#ologram .og-mission-label276{flex:1;display:grid;gap:3px;min-width:0}#ologram .og-mission-label276 small{font-size:9px;letter-spacing:1.6px;color:#a6cfff}#ologram .og-mission-label276 b{font-size:16px;line-height:1.2;color:#fff}\n#ologram .og-mission-close276{padding:0;width:30px;min-height:30px;border:0;background:transparent;color:#a9c2d8;font-size:21px}\n#ologram .og-mission-task276{display:grid;gap:4px;padding:12px;border:1px solid #34516e;background:#102234;border-radius:12px}#ologram .og-mission-task276 strong{color:#f3f8ff;font-size:17px;line-height:1.3;overflow-wrap:anywhere}#ologram .og-mission-task276 small{font-size:11px;color:#adc6de}\n#ologram .og-mission-buttons276{display:grid;grid-template-columns:1fr 1.65fr;gap:8px}#ologram .og-mission-buttons276 button{min-height:42px;border-radius:11px;background:#23384d;border-color:#3e5870;color:#d4e5f6}\n#ologram .og-mission-buttons276 .og-mission-go276{background:#a9d2fa;color:#142a40;border-color:#a9d2fa;font-weight:750}\n#ologram .og-mission-target276{border:1px solid #79b4ef;border-radius:12px;padding:8px;margin:6px 0;background:#172b3f;outline:none}\n@keyframes ogMissionEnter276{from{opacity:0;transform:translate(-50%,18px) scale(.98)}to{opacity:1;transform:translate(-50%,0) scale(1)}}\n@keyframes ogMissionSpark276{0%{transform:scale(.7);opacity:.4}70%{transform:scale(1.09)}100%{transform:scale(1);opacity:1}}\n@media(prefers-reduced-motion:reduce){#ologram .og-mission-pop276,#ologram .og-mission-signal276{animation:none}}\n";document.head.append(focusStyle273);

/* Collapse a user-confirmed duplicate from the private register without exposing creditor data. */
function mergeDebtAlias430(){
 const rows=data.debts,keep=rows.find(x=>x.id==="debt-20261216-m-20"),duplicate=rows.find(x=>x.id==="debt-20261216-y-01");
 if(!keep||!duplicate)return false;
 // An already-recorded payment must survive the consolidation.
 if(duplicate.status==='Payée')keep.status='Payée';
 const oldNotes=String(duplicate.notes||'').trim();
 if(oldNotes&&!String(keep.notes||'').includes(oldNotes))keep.notes=[keep.notes,oldNotes].filter(Boolean).join('\n');
 data.debts=rows.filter(x=>x.id!==duplicate.id);
 persist();
 return true;
}

function sectionLink432(parent,title,sub,fn,tag=''){
 const b=btn('',fn,'og-section-link432'),copy=el('span','og-link-copy432');copy.append(el('b','',title));if(sub)copy.append(el('small','',sub));b.append(copy);if(tag)b.append(el('span','og-link-tag432',tag));b.append(el('span','og-link-arrow432','›'));parent.append(b);return b
}
function projectMark432(p){
 const initials=String(p.title||'').trim().split(/\s+|[-—–]/).filter(Boolean).slice(0,2).map(x=>x[0]?.toUpperCase()).join('')||'P';
 const kind=p===chessProject271()?'chess':p===novyProject262()?'novy':/^belly/i.test(p.title||'')?'belly':'custom';
 const mark=el('span','og-project-mark432',({chess:'CH',novy:'NM',belly:'B'})[kind]||initials);mark.dataset.project=kind;return mark;
}
function taskProjectMark454(t){
 const p=t.project&&data.projects.find(pr=>pr.id===t.project);if(!p)return null;
 const mark=projectMark432(p);mark.classList.add('og-task-project-mark454');mark.title=p.title;mark.setAttribute('role','img');mark.setAttribute('aria-label','Projet : '+p.title);return mark;
}
function projectTile432(parent,p,edit=false){
 const wrap=el('div','og-project-tile432'),open=btn('',()=>openProject223(p),'og-project-tile-main432');
 const mark=projectMark432(p);mark.setAttribute('aria-hidden','true');
 const copy=el('span','og-project-tile-copy432'),ts=projectTasksList263(p),stat=dashStats222(ts);
 copy.append(el('b','',projectName263(p)),el('small','',p.status||'À vérifier'));
 if(stat.total)dashBar222(copy,stat);else copy.append(el('small','','Aucune tâche'));
 open.append(mark,copy,el('span','og-link-arrow432','›'));open.setAttribute('aria-label','Ouvrir le projet '+p.title);wrap.append(open);
 if(edit){const b=btn('Modifier',()=>{editing={k:'projects',id:p.id};renderOG()},'og-discreet432 og-tile-edit432');b.setAttribute('aria-label','Modifier la fiche '+p.title);wrap.append(b);if(editing?.k==='projects'&&editing.id===p.id){formRecord(wrap,'projects',p);wrap.append(btn('Supprimer',()=>{if(confirm('Supprimer ce projet ? Ses autres données sont conservées.')){data.projects=data.projects.filter(x=>x.id!==p.id);persist();editing=null;renderOG()}}))}}parent.append(wrap)
}
function morePage432(){
 const c=card('');dashHeading222(c,'Espace de travail');
 for(const [title,sub,id] of [['Objectifs','Objectifs professionnels et progression','goals'],['Rappels','Notifications et historique','reminders'],['Notes','Notes professionnelles','notes'],['Documents & liens','Documents, références et liens Notion','documents']])sectionLink432(c,title,sub,()=>setTab(id));
 const r=card('Ressources');for(const [k,,title,sub] of quick223.filter(x=>['teams','clients','legal','creation','archives'].includes(x[0])))sectionLink432(r,title,sub,()=>quickOpen223(k));
 const pref=card('');sectionLink432(pref,'Réglages & sauvegardes','Imports, restauration, export et données privées',()=>setTab('settings'));
}
function settingsPage432(){
 const h=card('');dashHeading222(h,'Réglages & sauvegardes','Retour',()=>setTab('more'));empty(h,'Tes données restent sur cet appareil. Les imports fusionnent les fiches existantes.');
 const b=card('Sauvegarde de l’espace Ologram');backup(b);
 recoveryShortcut262();
 const imp=card('Imports privés');empty(imp,'Ajouter ou compléter les dossiers de production sans réinitialiser tes données.');
 privateProjectInbox270();if(!inboxDone261())inbox261();
 sectionLink432(imp,'Documents et liens','Consulter les fichiers et leurs sources',()=>setTab('documents'));
}
function financeRoute432(viewName){
 projectFilter='';if(viewName==='invoices'){setTab('invoices');return}if(viewName==='recovery'){setTab('recovery');return}if(viewName==='payments'){resource223='payments';setTab('resource');return}setTab('finance')
}
function financeLinks432(parent,keys){
 const links=data.links.filter(x=>keys.includes(x.shortcut));if(!links.length)return;
 const d=el('details','og-collapse261');d.append(el('summary','','Sources et liens'));for(const x of links){const a=linkNode(x.url);if(a){a.className='og-resource-link';a.textContent='Ouvrir '+x.title;d.append(a)}}parent.append(d)
}
function invoiceSummary432(parent){
 const fmt=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'}),grid=el('div','og-fin-grid432');
 for(const [direction,title] of [['Client','À encaisser'],['Fournisseur','Factures à payer']]){
  const rows=data.invoices.filter(x=>x.direction===direction&&!['Payée','Annulée'].includes(x.status)),known=rows.filter(x=>Number.isFinite(x.amount)),cell=el('div','og-fin-stat432');cell.append(el('small','',title),el('strong','',known.length?fmt(known.reduce((n,x)=>n+x.amount,0)):'—'),el('small','',rows.length+' facture(s) ouverte(s)'));grid.append(cell)
 }parent.append(grid)
}
function financeWorkspace432(mode='overview'){
 const h=card('');h.classList.add('og-fin-nav432');dashHeading222(h,'Finances');const nav=el('div','og-fin-tabs432');for(const [id,label] of [['overview','Vue globale'],['payments','Dettes'],['invoices','Factures'],['recovery','Recovery']]){const b=btn(label,()=>financeRoute432(id),id===mode?'og-active':'');if(id===mode)b.setAttribute('aria-current','page');nav.append(b)}h.append(nav);
 if(mode==='payments'){const c=card('');c.classList.add('og-fin-debt432');debtRegistry427(c);financeLinks432(c,['payments','finance']);return}
 if(mode==='invoices'){const c=card('Facturation');invoiceSummary432(c);financeLinks432(c,['invoices','finance']);collection('invoices');return}
 if(mode==='recovery'){recoveryPage();return}
 const debt=card('');dashHeading222(debt,'Dettes & règlements','Ouvrir',()=>financeRoute432('payments'));const totals=debtTotals427(data.debts),value=el('div','og-fin-amount432');value.append(el('small','','Reste à payer'),el('strong','',data.debts.length||data.receivedPackages?.includes(debtMarker427)?debtMoney427(totals.open/100):'—'),el('small','',totals.count+' poste(s) à payer'));debt.append(value);if(!data.debts.length&&!data.receivedPackages?.includes(debtMarker427))empty(debt,'Registre privé à importer dans Dettes.');
 const invoices=card('');dashHeading222(invoices,'Facturation','Ouvrir',()=>financeRoute432('invoices'));invoiceSummary432(invoices);empty(invoices,'Suivi séparé du registre des dettes : ne pas additionner ces montants automatiquement.');
 const recCard=card('');sectionLink432(recCard,'Ologram Recovery','Justificatifs, suivi comptable et plan d’action',()=>financeRoute432('recovery'));financeLinks432(recCard,['finance','payments','invoices'])
}
function renderOG(){
 mergeDebtAlias430();ogCleanTasks221();if(tab!=='home')dashHistory222();
 const financeActive=tab==='finance'||tab==='invoices'||tab==='recovery'||tab==='resource'&&['finance','payments'].includes(resource223);
 root.dataset.ogView=tab;
 nav.replaceChildren();for(const [id,title] of tabs){const active=id==='finance'?financeActive:tab===id,b=btn(title,()=>{projectFilter='';if(id==='tasks'){taskProject432='';taskSearch432=''}setTab(id);window.scrollTo(0,0)},active?'og-active':'');if(active)b.setAttribute('aria-current','page');nav.append(b)}
 renderHeader();panel.replaceChildren();status.textContent=storageError||'Données privées · stockage sur cet appareil';status.classList.toggle('og-error',!!storageError);
 if(tab==='home')dashboard222();else if(tab==='agenda')agenda();else if(tab==='notes')notes224();else if(tab==='reminders')reminders224();else if(tab==='more')morePage432();else if(tab==='settings')settingsPage432();
 else if(financeActive)financeWorkspace432(tab==='invoices'?'invoices':tab==='recovery'?'recovery':tab==='resource'&&resource223==='payments'?'payments':'overview');
 else if(tab==='resource')resourcePage223();else if(tab==='projects'&&projectFilter&&data.projects.some(p=>p.id===projectFilter))projectPage263(data.projects.find(p=>p.id===projectFilter));else if(tab==='projects')projectList261();else if(tab==='tasks')taskList261();else if(tab==='documents'){collection('documents');collection('links');sectionLink432(card(''),'Sauvegardes et import','Gérer les données de l’espace',()=>setTab('settings'))}else collection(tab)
}
/* Layout-only refresh. No changes to calendar markup, event handling or storage schema. */
const layout432=el('style');layout432.textContent=`
#ologram .og-top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin:6px 0 12px}
#ologram .og-top .og-brand-mini432{font-size:24px;color:#f5f5f5;letter-spacing:-1.3px;line-height:1;font-weight:800;justify-self:center}
#ologram .og-top #backPersonal,#ologram .og-top .og-more432{background:transparent;border:0;color:#a6a6a6;min-height:44px;font-size:12px;padding:4px 0;white-space:nowrap;box-shadow:none}
#ologram .og-top #backPersonal{justify-self:start}#ologram .og-top .og-more432{justify-self:end}
#ologram .og-hero[hidden]{display:none!important}
#ologram .og-nav{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;overflow:visible!important;position:sticky;top:0;z-index:16;background:#050505;padding:7px 0 9px;margin:5px 0 14px;scroll-snap-type:none;scrollbar-width:none;border-bottom:1px solid #222}
#ologram .og-nav button{flex:none!important;min-width:0!important;width:100%;min-height:42px;padding:7px 1px!important;font-size:12px!important;font-weight:600;white-space:nowrap;background:#101010;color:#a9a9a9;border:1px solid #202020;border-radius:10px}
#ologram .og-nav button.og-active{background:#eee;color:#111;border-color:#eee}
#ologram .og-home-heading432{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:12px 0}
#ologram .og-home-heading432 h1{font-size:30px;letter-spacing:-1.3px;margin:0}
#ologram .og-home-heading432 small{font-size:11px;color:#a7a7a7;text-transform:capitalize;text-align:right}
#ologram .og-daily432{background:linear-gradient(135deg,#16283b,#101b28 70%);border:1px solid #31465b;border-radius:17px;padding:16px;margin:12px 0 16px}
#ologram .og-daily432 .og-dash-head{margin:0 0 12px}#ologram .og-daily432 .og-dash-head h2{color:#e5f1fc;font-size:17px}
#ologram .og-daily432 .og-dash-head button{background:transparent;border-color:#415366;color:#b9c9d8;font-size:11px;padding:4px 7px;min-height:30px}
#ologram .og-daily-meta432{display:flex;justify-content:space-between;align-items:center;gap:5px;margin:3px 0 5px}
#ologram .og-daily-meta432 small{font-size:11px;color:#a9bed1}#ologram .og-daily-meta432 .og-chip[data-status="Urgent"]{background:#612a32;color:#ffc6cb;border-color:#793840}
#ologram .og-daily432 .og-task-inline{border:0;padding:7px 0 11px;gap:9px}
#ologram .og-daily432 .og-task-inline b{font-size:18px;line-height:1.28;color:#f4f8fc;letter-spacing:-.3px}
#ologram .og-daily432 .og-task-inline>span.og-chip{display:none}
 #ologram .og-daily-cycle457{cursor:pointer}
 #ologram .og-daily-controls457{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
 #ologram .og-daily-next457{min-height:40px;padding:8px 12px;color:#c4d5e6;background:transparent;border:1px solid #415366;border-radius:9px;font-size:12px;margin-left:auto}
#ologram .og-focus-open432{min-height:40px;padding:8px 14px!important;font-weight:650;font-size:13px;background:#dce9f5!important;color:#13263c!important;border-color:#dce9f5!important;border-radius:9px}
#ologram .og-home-projects432,#ologram .og-home-actions432,#ologram .og-home-upcoming432,#ologram .og-stats432,#ologram .og-page432{padding:14px;background:#101010;border:1px solid #242424;border-radius:16px;margin:12px 0}
#ologram .og-home-projects432 .og-dash-head,#ologram .og-home-actions432 .og-dash-head,#ologram .og-home-upcoming432 .og-dash-head{margin:0 0 6px}
#ologram .og-home-projects432 .og-dash-head h2,#ologram .og-home-actions432 .og-dash-head h2,#ologram .og-home-upcoming432 .og-dash-head h2{font-size:17px}
#ologram .og-home-projects432 .og-dash-head button,#ologram .og-home-actions432 .og-dash-head button,#ologram .og-home-upcoming432 .og-dash-head button{border:0;background:transparent;color:#aaa;font-size:12px;min-height:35px;padding:4px 0}
#ologram .og-project-tile432{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:5px;border-bottom:1px solid #262626;padding:9px 0}
#ologram .og-project-tile432:last-child{border-bottom:0}
#ologram .og-project-tile-main432{width:100%;min-width:0;border:0!important;background:transparent!important;box-shadow:none!important;text-align:left;display:flex;align-items:center;gap:10px;padding:1px 0!important;min-height:60px}
#ologram .og-project-mark432{width:53px;height:53px;flex:0 0 53px;border-radius:10px;background:#232323;border:1px solid #333;display:grid;place-items:center;color:#fff;font-size:19px;letter-spacing:-1px;font-weight:800}
#ologram .og-project-mark432[data-project="chess"]{background:repeating-linear-gradient(45deg,#161616 0,#161616 7px,#272727 7px,#272727 14px);border-color:#3e3e3e}
#ologram .og-project-mark432[data-project="novy"]{background:radial-gradient(circle at 64% 30%,#60748d 0 12%,#25364b 13% 36%,#101826 38%);border-color:#364559}
#ologram .og-project-mark432[data-project="belly"]{background:linear-gradient(140deg,#333,#121212);border-color:#3b3b3b}
#ologram .og-project-mark432.og-task-project-mark454{box-sizing:border-box;width:28px;height:28px;flex:0 0 28px;border-radius:6px;font-size:10px;letter-spacing:-.3px;line-height:1;font-weight:800;align-self:center}
#ologram .og-task-group432>summary>.og-task-project-mark454{display:inline-grid;vertical-align:middle;margin-right:8px;width:24px;height:24px;font-size:10px}
#ologram .og-project-tile-copy432{min-width:0;flex:1;display:grid;gap:3px}
#ologram .og-project-tile-copy432 b{font-size:14px;color:#f0f0f0;line-height:1.3;overflow-wrap:anywhere}
#ologram .og-project-tile-copy432 small{font-size:11px;color:#aaa;line-height:1.3}
#ologram .og-project-tile-copy432 .og-progress-line{margin:3px 0 0}
#ologram .og-project-tile-copy432 .og-progress-track{height:3px;background:#303030}
#ologram .og-project-tile-copy432 .og-progress-fill{background:#8aa2b5}
#ologram .og-link-arrow432{color:#888;font-size:20px;flex-shrink:0;line-height:1}
#ologram .og-tile-edit432{min-height:38px;align-self:start;margin-top:8px}
#ologram .og-project-tile432>.og-form{grid-column:1/-1}
#ologram .og-project-list432{margin-top:8px}
#ologram .og-home-task432{border-bottom:1px solid #252525;padding:8px 0}#ologram .og-home-task432:last-child{border-bottom:0;padding-bottom:0}
#ologram .og-task-project432{display:block;color:#9da7af;font-size:11px;margin:0 0 0 34px}
#ologram .og-home-task432 .og-task-inline{border:0;padding:6px 0}
#ologram .og-task-inline b{font-size:13px;line-height:1.4;overflow-wrap:anywhere}
#ologram .og-task-inline>div{min-width:0}
#ologram .og-task-inline>button{width:32px;min-width:32px;min-height:36px;border-radius:9px}
#ologram .og-discreet432{background:transparent!important;border:0!important;box-shadow:none!important;color:#b1bac1!important;min-height:36px;padding:5px 0!important;font-size:12px!important;text-align:left}
#ologram .og-text-links432{margin-top:9px}
#ologram .og-section-link432{display:flex;width:100%;justify-content:space-between;align-items:center;text-align:left;gap:12px;border:0;border-bottom:1px solid #2a2a2a;border-radius:0;padding:12px 0;background:transparent;box-shadow:none;min-height:56px}
#ologram .og-section-link432:last-child{border-bottom:0}
#ologram .og-link-copy432{display:grid;gap:4px;flex:1;min-width:0}
#ologram .og-link-copy432 b{font-size:14px;color:#eee}#ologram .og-link-copy432 small{font-size:12px;color:#aaa;line-height:1.4}
#ologram .og-link-tag432{font-size:11px;color:#a8b8c5}
#ologram .og-context432{margin:9px 0 13px;gap:6px}
#ologram .og-context432 .og-project-title263{font-size:clamp(28px,7vw,39px)!important;margin:1px 0 2px;letter-spacing:-1px;line-height:1.15}
#ologram .og-context432 .og-project-back263{font-size:12px;min-height:38px}
#ologram .og-project-nav432{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;overflow:visible!important;margin:6px 0 0}
#ologram .og-project-nav432 button{min-width:0;min-height:40px;font-size:11px;padding:5px 2px!important;white-space:normal;line-height:1.2}
#ologram .og-subnav432{display:flex;gap:6px;margin:8px 0;max-width:100%}#ologram .og-subnav432 button{flex:1;min-height:38px;font-size:12px}
#ologram .og-dossier-back432{margin:0 0 4px}
#ologram .og-focus-compact274 .og-focus-copy273 h3{font-size:19px;line-height:1.2}#ologram .og-focus-compact274 .og-focus-art273{width:22%;max-width:68px}
#ologram .og-focus-compact274 .og-focus-gesture275{color:#a7b6c6;font-size:10px}
#ologram .og-progress-summary432 .og-dash-head{margin-bottom:5px}
#ologram .og-filter-row432{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;margin:10px 0}
#ologram .og-filter-row432 input,#ologram .og-filter-row432 select{font-size:12px;min-height:40px}
#ologram .og-task-group432{background:transparent;border-width:0 0 1px;border-radius:0;margin:6px 0;padding:7px 0;border-color:#2b2b2b}#ologram .og-task-group432 summary{padding:4px 0}
#ologram .og-task-list432 .og-p-task263,#ologram .og-focus-group273 .og-p-task263{padding:5px 0}
#ologram .og-p-task263>details>summary{font-size:11px;color:#a9a9a9;margin-left:35px;padding:3px 0}
#ologram .og-p-task263>details:not([open]){border:0}
#ologram .og-fin-tabs432{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
#ologram .og-fin-tabs432 button{min-width:0;min-height:40px;padding:6px 3px;font-size:12px;white-space:normal;line-height:1.2}
#ologram .og-fin-grid432{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0}
#ologram .og-fin-stat432,#ologram .og-fin-amount432{display:grid;gap:6px;padding:12px;border-radius:12px;background:#171717;border:1px solid #2d2d2d;min-width:0}
#ologram .og-fin-stat432 strong,#ologram .og-fin-amount432 strong{font-size:clamp(20px,5.5vw,29px);font-variant-numeric:tabular-nums;letter-spacing:-1px;color:#eee;overflow-wrap:anywhere}
#ologram .og-fin-stat432 small,#ologram .og-fin-amount432 small{font-size:11px;color:#aaa}
#ologram .og-fin-debt432{padding:0!important;border:0!important;background:transparent!important}
#ologram .og-fin-debt432>.og-card{margin:0!important}
@media(max-width:350px){#ologram .og-nav button{font-size:10.5px!important}#ologram .og-home-heading432 h1{font-size:25px}#ologram .og-project-nav432 button{font-size:10px}}
`;document.head.append(layout432);
/* One-time administrative task delivery. Keep cast identity in private device records. */
function seedChessDeclaration428(){
 const marker='chess-administrative-declaration-2026-12-16';
 if(Array.isArray(data.receivedPackages)&&data.receivedPackages.includes(marker))return;
 const p=chessProject271();if(!p)return;
 const task={id:chessId271+'-declaration-20261216',title:'Déclarer le comédien intermittent auprès de France Travail',project:p.id,date:'2026-12-16',status:'À faire',priority:'Haute',homePriority:true,focusGroup:'admin'};
 const existing=data.tasks.find(x=>x.id===task.id||(x.project===p.id&&(agendaNorm220(x.title)===agendaNorm220(task.title)||(x.date===task.date&&/france[\s-]*travail/i.test(x.title||'')&&/d[ée]clar|r[ée]gular/i.test(x.title||'')))));
 if(!existing)data.tasks.unshift(task);
 else if(!isClosed(existing)){existing.date=task.date;existing.priority='Haute';existing.homePriority=true;existing.focusGroup='admin'}
 const previous=data.receivedPackages;
 data.receivedPackages=[...new Set([...(Array.isArray(previous)?previous:[]),marker])];
 if(!persist())data.receivedPackages=previous;
}
/* One-time follow-up on the existing declaration task; preserve private local notes. */
function updateChessFranceTravail457(){
 const marker='chess-france-travail-call-linked-2026-12-18';
 if(Array.isArray(data.receivedPackages)&&data.receivedPackages.includes(marker))return;
 const p=chessProject271();if(!p)return;
 const title='Déclarer le comédien intermittent auprès de France Travail',id=chessId271+'-declaration-20261216',callId=chessId271+'-france-travail-call-20261217';
 let task=data.tasks.find(t=>t.project===p.id&&(t.id===id||agendaNorm220(t.title)===agendaNorm220(title)||(/france[\s-]*travail/i.test(t.title||'')&&/d[ée]clar|r[ée]gular/i.test(t.title||'')&&!/\b(appeler|contacter|appel)\b/i.test(t.title||''))));
 if(!task){task={id,title,project:p.id,status:'À faire'};data.tasks.unshift(task)}
 const duplicates=data.tasks.filter(t=>t!==task&&t.project===p.id&&(t.id===callId||(t.date==='2026-12-17'&&agendaNorm220(t.title)==='appeler france travail')));
 const note='Appeler France Travail le vendredi 18 décembre à 10 h : faire le point sur le dossier employeur, le numéro de recouvrement, le numéro d’objet et les démarches de régularisation des cachets.';
 task.notes=[...new Set([task.notes,...duplicates.map(t=>t.notes),note].filter(Boolean))].join('\n\n');
 Object.assign(task,{date:'2026-12-18',priority:'Haute',homePriority:true,focusGroup:'admin',dailyFocusPinned429:true});
 if(isClosed(task))task.status='En cours';
 p.focusSelected273='admin';
 const ids=new Set(duplicates.map(t=>t.id));data.tasks=data.tasks.filter(t=>!ids.has(t.id));
 agendaPersist110();
 const at=+new Date('2026-12-18T10:00:00+01:00'),body='CHESS — Appeler France Travail : régularisation des cachets',rid='chess-france-travail-call-20261218-10h';
 let reminder=s.reminders.find(r=>r.id===rid||(!r.sent&&!r.eventDate&&(r.taskId===task.id||ids.has(r.taskId))&&/france[\s-]*travail/i.test(r.body||'')))||s.reminders.find(r=>Number(r.at)===at&&!r.eventDate&&/france[\s-]*travail/i.test(r.body||'')&&/chess|intermittent|cachets/i.test(r.body||''));
 if(!reminder){reminder={id:rid,body,at,sent:false,scope:'ologram',taskId:task.id};s.reminders.push(reminder)}
 else if(!reminder.sent){Object.assign(reminder,{body,at,scope:'ologram',taskId:task.id})}
 p.reminderIds=[...new Set([...(Array.isArray(p.reminderIds)?p.reminderIds:[]),reminder.id])];
 save();reminderList();extras();
 const previous=data.receivedPackages;
 data.receivedPackages=[...new Set([...(Array.isArray(previous)?previous:[]),marker])];
 if(!persist())data.receivedPackages=previous;
}
/* Daily focus request: promote the existing task, without adding a second copy. */
function pinChessDeclaration429(){
 const marker='chess-administrative-daily-focus-2026-12-16';
 if(Array.isArray(data.receivedPackages)&&data.receivedPackages.includes(marker))return;
 const p=chessProject271();if(!p)return;
 const title='Déclarer le comédien intermittent auprès de France Travail',id=chessId271+'-declaration-20261216';
 let task=data.tasks.find(t=>t.project===p.id&&(t.id===id||agendaNorm220(t.title)===agendaNorm220(title)||(t.date==='2026-12-16'&&/france[\s-]*travail/i.test(t.title||'')&&/d[ée]clar|r[ée]gular/i.test(t.title||''))));
 if(!task){task={id,title,project:p.id,date:'2026-12-16',status:'À faire'};data.tasks.unshift(task)}
 if(!isClosed(task)){task.focusGroup='admin';task.date='2026-12-16';task.priority='Haute';task.homePriority=true;task.dailyFocusPinned429=true;p.focusSelected273='admin'}
 const previous=data.receivedPackages;
 data.receivedPackages=[...new Set([...(Array.isArray(previous)?previous:[]),marker])];
 if(!persist())data.receivedPackages=previous;
}
/* One-time additive project delivery. Never replace the local workspace or agenda. */
function seedBelly304(){
 const marker='belly-vfx-2026-12-15-v2';
 if(Array.isArray(data.receivedPackages)&&data.receivedPackages.includes(marker))return;
 const id='belly-2026',date='2026-12-15',title='BELLY — Leto & Taslim';
 let p=data.projects.find(x=>x.id===id||/^belly(?:\s|$|[-—–])/i.test(String(x.title||'').trim()));
 if(!p){p={id,title,status:'En cours',priority:'Haute',homePriority:true};data.projects.unshift(p)}
 const task={id:id+'-vfx',title:'Réaliser les effets spéciaux / VFX',project:p.id,date,status:'À faire',priority:'Haute',homePriority:true};
 const existing=data.tasks.find(x=>x.id===task.id||(x.project===p.id&&(/\bvfx\b|effets sp[eé]ciaux/i.test(x.title||''))&&(!x.date||x.date===date)));
 if(!existing)data.tasks.unshift(task);
 else if(!existing.date)existing.date=date;
 if(!persist())return;
 agendaPersist110();
 const at=+new Date('2026-12-15T09:00:00+01:00'),body='BELLY — Leto & Taslim : travailler en priorité sur les effets spéciaux / VFX';
 let reminder=s.reminders.find(r=>Number(r.at)===at&&/\bbelly\b/i.test(r.body||'')&&/\bvfx\b|effets sp[eé]ciaux/i.test(r.body||''));
 if(!reminder){reminder={id:'belly-vfx-reminder-20261215',body,at,sent:false,ologramShared:true};s.reminders.push(reminder)}
 else{reminder.ologramShared=true;if(reminder.scope==='ologram')delete reminder.scope}
 p.reminderIds=[...new Set([...(Array.isArray(p.reminderIds)?p.reminderIds:[]),reminder.id])];
 save();reminderList();extras();
 data.receivedPackages=[...new Set([...(Array.isArray(data.receivedPackages)?data.receivedPackages:[]),marker])];
 persist();
}

/* Record delivery of the VFX version and keep client feedback as an open action. */
function updateBellyFeedback457(){
 const marker='belly-vfx-delivered-2026-12-17';
 if(Array.isArray(data.receivedPackages)&&data.receivedPackages.includes(marker))return;
 const p=data.projects.find(x=>x.id==='belly-2026'||/^belly(?:\s|$|[-—–])/i.test(String(x.title||'').trim()));if(!p)return;
 const done=data.tasks.find(t=>t.project===p.id&&(t.id==='belly-2026-vfx'||agendaNorm220(t.title)==='realiser les effets speciaux / vfx'));
 if(done){done.status='Terminé';done.notes=[...new Set([done.notes,'Version avec les effets spéciaux envoyée le 17 décembre.'].filter(Boolean))].join('\n');done.homePriority=false}
 const task={id:'belly-2026-vfx-feedback',title:'Attendre le retour sur la version VFX envoyée',project:p.id,date:'',status:'En cours',priority:'Moyenne',homePriority:false,notes:'Version envoyée : attendre les retours avant les éventuelles corrections.'};
 if(!data.tasks.some(t=>t.id===task.id||(t.project===p.id&&agendaNorm220(t.title)===agendaNorm220(task.title))))data.tasks.push(task);
 const previous=data.receivedPackages;
 data.receivedPackages=[...new Set([...(Array.isArray(previous)?previous:[]),marker])];
 if(!persist())data.receivedPackages=previous;
}

/* Private debt register: the public source contains no creditor names or amounts. */
const debtMarker427='debt-register-2026-12-16';
let debtBusy427=false,debtFilter427='open',debtSearch427='';
const debtMoney427=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
function debtCents427(x){const value=Number(x.amount);return Number.isFinite(value)&&value>=0?Math.round(value*100):0}
function debtTotals427(rows){return rows.reduce((a,x)=>{const amount=debtCents427(x);if(x.status!=='Annulée'){a.total+=amount;if(x.status==='Payée')a.paid+=amount;else{a.open+=amount;a.count++}}return a},{total:0,paid:0,open:0,count:0})}
function openDebts427(){view('ologram');projectFilter='';resource223='payments';setTab('resource')}
async function debtUnlock427(value){
 if(debtBusy427)throw Error('Import déjà en cours.');
 const clean=String(value).trim().replace(/[\s-]/g,'');
 if(!/^[a-f0-9]{64}$/i.test(clean))throw Error('Clé privée incorrecte : 64 caractères attendus.');
 if(!globalThis.crypto?.subtle)throw Error('Ouvre LiveQuest sur son adresse HTTPS.');
 debtBusy427=true;
 try{
  const hex=x=>Uint8Array.from(x.match(/../g).map(v=>parseInt(v,16)));
  const k=await crypto.subtle.importKey('raw',hex(clean),'AES-GCM',false,['decrypt']);
  const response=await fetch('./og-debt-register-01.enc.json',{cache:'no-store'});
  if(!response.ok)throw Error('Dossier indisponible : actualise LiveQuest.');
  const packet=await response.json();
  if(packet.version!==1||packet.algorithm!=='AES-256-GCM'||!/^[a-f0-9]{24}$/i.test(packet.nonce)||typeof packet.ciphertext!=='string')throw Error('Dossier invalide.');
  let plain;
  try{plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:hex(packet.nonce)},k,Uint8Array.from(atob(packet.ciphertext),ch=>ch.charCodeAt(0)))}catch{throw Error('Clé incorrecte ou dossier altéré.')}
  const incoming=JSON.parse(new TextDecoder().decode(plain));
  if(incoming.version!==1||!Array.isArray(incoming.debts)||!incoming.debts.length||incoming.debts.length>10000||incoming.debts.some(x=>!x||typeof x.id!=='string'||typeof x.title!=='string'||!x.title.trim()||!Number.isFinite(x.amount)||x.amount<0||x.status!=='À payer'))throw Error('Registre invalide.');
  const ids=new Set(incoming.debts.map(x=>x.id));if(ids.size!==incoming.debts.length)throw Error('Registre invalide : doublons.');
  // Match existing local creditor entries by ID or normalized title. Never overwrite local payments.
  const norm=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
  const fresh=incoming.debts.filter(x=>!data.debts.some(y=>y.id===x.id||norm(y.title)===norm(x.title)));
  if(fresh.length)mergePrivate({version:1,debts:fresh});reconcileLedger21();
  data.receivedPackages=[...new Set([...(Array.isArray(data.receivedPackages)?data.receivedPackages:[]),debtMarker427])];
  if(!persist())throw Error(storageError);
  openDebts427();
 }finally{debtBusy427=false}
}
function debtHash427(){
 const params=new URLSearchParams(location.hash.slice(1)),value=params.get('ogDebts');if(!value)return;
 // Do not keep the key in browser history or local storage.
 params.delete('ogDebts');history.replaceState(null,'',location.pathname+location.search+(params.size?'#'+params.toString():''));
 openDebts427();if(data.receivedPackages?.includes(debtMarker427))return;
 debtUnlock427(value).catch(err=>{openDebts427();alert('Import impossible : '+err.message)});
}
function debtEdit427(parent,old){
 const f=el('form','og-form');
 field(f,'Créancier / poste','title','text',old?.title||'').required=true;
 field(f,'Montant (€)','amount','number',old?.amount??'').required=true;
 field(f,'État','status','select',old?.status||'À payer',['À payer','Payée','Annulée']);
 field(f,'Notes / justificatif','notes','textarea',old?.notes||'');
 const a=el('div','og-actions'),submit=el('button','og-primary',old?'Enregistrer':'Ajouter');submit.type='submit';a.append(submit,btn('Annuler',()=>{editing=null;renderOG()}));f.append(a);
 f.onsubmit=e=>{e.preventDefault();const x=Object.fromEntries(new FormData(f)),n=Number(x.amount);x.title=x.title.trim();if(!x.title||!x.amount.trim()||!Number.isFinite(n)||n<0)return;x.amount=Math.round(n*100)/100;
 if(old)Object.assign(old,x);else data.debts.push({id:uid(),...x});
 persist();editing=null;renderOG()};parent.append(f)
}
async function importReview473(){
 const hash=new URLSearchParams(location.hash.slice(1)),secret=hash.get('ogReview');
 if(!secret)return;
 hash.delete('ogReview');history.replaceState(null,'',location.pathname+location.search+(hash.size?'#'+hash:''));
 try{
 const raw=Uint8Array.from(atob('ixqtmR+EAkcKQ1kqgPqwajtsrykMUF3xleDPJkW7hTFCImr1YGw0D57/G9FyCDm9AuQMVCMlq8SjlUCYcJ+yeWJcULdHiIv/DHLmle45biSvFPpVrstnnlVMEorPAug7Ari7aoaiS30MS1aaenFTrAT6NF+aYBX/yQVoaefqw3rXKKWpLDAm6ubzXfuLnIND4N3PV3xPnlluC8TpzsS/QK8cxws+E78mgPMl3pyGbSAeaRD/TMYY/9taYk3gnQZ6OFhuPKqRxxb4PVSlZuOA+pusVyBbUB9pRmQ8DVP3yJ+tdxJx88J7hNYxjSPENYUckO7ji1zVysCrbv4RQgU2N2J93dgY8xOmwFZ7CtQpY9kmJSbqMyRr5cPAi9sd8DcPl9SabUCrdLFWJXARrNTSSKOShdANTlVqoKb2xUEy10+2/RkTnxvV73oNCCuvFNLO+bnm+q1jRtQ8WHmp1fSn74SZlaIxDp0kPG4CWPM/yJ5Si1c+sJTnCFd8NPzBgPO/2locSUtswgozuPUQFZ8Y8Iml9mdOo8aHBGYu0Ym9GCveOQryYWKENXHUAcWoroRJ0100iMGiwRc7nx6RTgbx3ts8JTG+sP04s86wOojRH0lixDhwHgr0YcwjmxHvZ3tuz0/iNfZMbjBENg0mrrtmbnSIjDsLoLEJ2NgNWKGQRpIpxZeyaJglin2QaYYmCq7J6zAt2dr29J56EkDsMc7cJOKrDGowh0fhst2UVMksQQk+X3OaYA2zSjkf4Ys1wM7F2L7sYvWqKPG2nhcBTgDlYr0DEsNhE9oYcYzgbrXwUboZ3Zh+yVb8VRoVThjO7CMB3nHQ8q/EjULCwtFl64N1sRMFUArwZMJsW8mUpCyfMm3unJckE7fcGdrJLGoXzFwKFZPGWLSGjlQG0BSKLutFfooCX3NJJ7AaPEM0if7YAqqkJ8l5e1+OX0SoZgv/OQAeDjddyQcx9U7Srungie5f6MmIfAg7xbYKoYiWqt9/PKLewPhMCNqoIuSaMXQuwo2dY0nKHTtMvrUOG2hHaZPwJvKxNeGFv+1A9pcj6EDrnO7FaK/k6k5JkDqMFOGtnd3vzcvJeZuxqWqomDI/AE7de+KoSK1bRYpJOboSdmTSHBOdmeSRqyFQMrhAPB1uYmu374ZuKdB30frE/wLBVQt3V0tFFdqnfwmHTjvg/W/hzILOKG4M6YQRLU916EnAWxlW0WpVgNzNYyqIk2HhCosegDtElCSZv9IICNyzCE1VU2tuvj27Kjkk6jQJHecYsOnRYELPlv2cXd9JXrS0qXr+BjmXJrVCi+qUyL/7aJ72m2Aa52/Cun9gVAwTlMG0FOeliyH0aVAS6T0t3tpM/avtfIdYs6OdIEOKqtEZqYMv0fkLGDyxo98Oee8fHAYPAA9ALt2IU93UILsdyyBMQDikPiy3cjeALcsZbhdXTgKAPYd0iO1kbZugOOzewUSGKgxB+SCXcKdJhxews7Nh3jZdOSGlogOeVhxFaC7jFlyYaYw2DExuosThzTGcUxc3CtjoJHSZ2m5nNPL+hkMkJdgXqcv0AAKNp8Zl30jNy3KeNhUMns2RLFtx9a08kW64d+cvgdgbtRSFWv4fRXv8dD2Oxu9qibdVn3ZhMqRWphxeSBS/C4Qg/31Eu0uNF0+NjkzJSTJf52TBIkj1XuaOe4sy1mMNzlkCCQHHlq0jRi/kEEmTNW6FPH8jQ+jkbQYkFxqA+cmQuzDzrrNqEcB0lPd9Ps2iD67R9+aiLbrK9Q/E0NVUtqlArP6CVp2SHFWgUjz60CTehOcS/AmS9POOur5qiL+KWbdRO1gQGzD5mRh/bBfR7kyX7GwFEw+ldFAuE4CzeCacJTAlRNHDTCwPdPxS2NUI0m1L8Uyc5JrwnYZY475m8tBOAYjwQiqfZsp22A5JMDkKCcwJnXEZw+7NH8aFSPYEFx6nE5wV35ceqj46/p7xmdsNs4D7mh81Pu5CM2x0BUbq5Eez+Q6roR6jQPFtTZDJ3zbY0T6tWlhYeDeCD9GjS/rATKyXKAu3DBEcKBncMcwEqMalg/xN8uR3Uo65WgvSwM7xyma5mtAsWqdaz7EyKZc8aqY8Rb25OdP+crgI0njRectb/NWOSB6O3urbe7A2Ps07jt2MvYy9FU/V8hOigWBd9oQdrAzIvpMIZeaG8yugflk3YqkJlz+9rKiQ2fM/AmJNDKaxm0IOZogVfTtOArmqEktBSp6ut+yd4ZxaQ7cczFPcBUaYN6dgUAcub7ZZwAKKDiHMrsrPrZOPkRhVB4kD1BlqWbHt/EF+CiixyNVg/wlXxk5QsKzBdm/NuG3iIhwStCZJdjLZTYOvZ6hKFIoZddOUSIM//LY+kA8CsHWPkxjLw5YOonyZgKCSx6VAlqUTqeRW5MWXXDYVTpDdlK2E5F5+Jp1l1t16qm1QMVAvoBpQi0dV11fZCsU3Ivs2tCJNrPkq01Xc97vOCKsaZ0SaVSEE6UaOk21X8x9z1q9Jc//sg5huBPkrdqIAHZgcS15GfTwTHyJSi/SMlRaxDwtuj3jSvQg7W0qCDffdaA5URKl/3SUOCZj7mkbBdYOK2k7ez2rWN1NR9HZV5yupZzOPs1pIAUerNJZo07cEkAbaJpmomZId20kxKeHC/kDLL9N/bIVqIzgJIw8tCDfLF+xCvvP6ccsofYn5tr78KvJhXM2zwUpPPB9AJbRKg4R4H7SdE8Y0JGuuqYh6Ur+sxbsW3HCZxRIneEfsIElIzBXfNT8+YXqg4wIUUSi3IspeJjke34xGqO11nvICt0zWybn8rHQjgvh15enBfJNVpbTtMKQx7HrLjzlpUTYZ843rE03tjZEKe91wxQpLdvMcs9P6yWEW6S/3q/Sl2cWUKYefFtmieVm0kYwZH+gIxYP6jYVbwzFqzm64K15GJdCjvgTj2fKFMlIb5GScjqzz/qwnFQiYHYtO77aRm7puZDE2K/IiO0rztrzTC2Os2I725sMxR8vbk22+DVOEnJvqYazWGRRl8QbpOLUw3R2DE5xZQkIgwhaTWYecZE6K7cAvBw3mRHCQLznHfTuQ2YwEuOUeiUF0au2Av7WPyQ5tW7SKA00177dj6HSG5qm+5JpGCQRTRpkg7cia0oiD2wt4buQXDxI4TYlI+t5hQxi12sIXNYV36zzFBfP9TiOTgiCbChGFHpsU2SS54+pcUMGcSZ/vlACrsWXOqRDgilFZYDZjfb0EeasmEKeedwNti0NfEuGBrEluwqmjHTTYPzzWcEuH+8ukYlg5bmrpCHckFIytcsVRYubH9d4AxqZbvBeivaGMmxQ1rGAs05ccXovYfKPTlpvQMkjyUQfNDVVTgdC9n8A2UYqLNqtNR8UjQCa8ApObiCD6xgoJi7x5FStfeFqq0UJoAf7NTU7KJ6hSD5Pcc4QkgbM6/FGL5ps4rzOezjzjbdKJD5TiLfeYWJIakyJtHCbi5y1AeMZOP3isi7zuGL9YB5KlDYodBA+E4Uo4KuLIggUsN3+6s1E97hU4i2D4aBY0nyqg02P24kwDDmi8x89HcST4uuAbKxcIh2hh6QPXFw0cz9yEBpwZKkfMIqlBrs+EpxUXduy25tPhzIsD4DBlpJouowSx/1hcF31kQKsbwoVh9HL8glIOh7RYDZN7svPUaSiMGoTm3HeFrRUh9LILHjqhXu6kkfIP5BWbZEuvRErryS2rfaSTLyS+ujGcqu63eLJYkLEn6ZKVhMfdISuVBOhlD74fB10U12QE/GMw4Z2ivQQ0AqB3HMFZaLMl6W5mHGu9X8ycoJvN+Fabmuk7va330z1kmqV7f31K2nZ1nP16CoReFF4FaoyWER5nndf3uVjV6Re8n37sWo6rchd49+7nPVWmYfhkzUCozCvgDwNlrIghs8Z86v09rcXmBPEDZ7JiQPEtCnNq3FKt+JAGUp8sj8rM6ncJM1LSiecg07akhLDhKKWT0cySf7D/WiDJ/iEUuP2oLJ163TDslS1MxVyIJRuA1MUQ6wAHKx0pzug8IbUYIHTDCMorhuZ5HOuDtu5GwQbWoJrPNwf+3+EIiOpYCVw5nQNBzBS+QSLk1hMug7KA1EgAlQo+sszUXcZRdas2+T3tiRU7YgLS4wi7hruJzAjWbq0gXwPhLVGaqtQK9jJphQ+Peqpg0DtOhEV/bls68b+1nM7x1I75yVBhQ5ssPYmz4yc7+q3f2UEVk6BS+G0rcSLp4A6lCgzzHw7Y4WntnJxW8YqDLCYJ2BuK0iCuI8M8hYMiiL4qspVNVunFlzPemdvQ1ocx47qMkyyKlqDTHMzSga/m2n3FfhjLhTkqsKbbUxGxixkEThh/vvwGX8x+Vo8/GwKazbVA4/HaPG6sVJdbYIzHMuL3eqhDV5VkrXTgB9C4vKly3g3sWBJ/kxo8y0qCevfhlVaAzOXJTFND3fVJAafT/Fw34l1S9L9jnYiHRiDnWB84Indrgc7tEDfPlK1mlfAvoENAgG4Q2UgpEClAEyCUBefj2Uf2URxAKbtzZEKRXJAvpWGpcSMAQbbOU8C3GRdH5gRAfWPgRd3ti714J1gPVGJa08JoHxqDQhTgDCaQilOAqZa753fZSZc88f6kT8cgC1G7aX685XFrM1CLC4jsx+iuI1tR+EZVqw/T21ljJNAfNvXh/iz2yLK9jfvIt+yDfDnmQOaRG3NMJg3ZnrB5hjCQsnU6dMzeBahh/k6eG8/Nt6Cr6FU8VCBzVAYkQN9qWu/X8WQaOUE+S8HPYeY7Ih+XQhxN9VYFa1jfYJe+GPfsEvwIOk+LffhF4MwlfxkzBNhG0iMxuOyp/6gHJs/3PN8AIXMw3Lbau3B/i/Byv2kbjrtfLyVGL+uMcbNLatAqrZejB+xBfMutS3FctqiYM8RuwRlENuBAUMrAFFMv4L5mrG6DsAKr0BS9Z2VBhcJhm+Ro6jqao7G3mNFsJBLrHTt4nZBYOZa7N5BSsxBN9DYiMdYhIA6wGV+cxCGer/T+WPbd6ReGnsd1PWUHHq+mQiP+a8GBMjtwOe4BkPr0m2jYEbMuniv7lto73P89IEBhZAp5n9KCPtdaMmuQ2oOaSYLUOL2A7VRbWw1ccOTUwSDkAfeVUIFGaSkLS+Bvcpr7nQuLsby/cZx9nHmoPza7IYD8iQevPcfwicqoujnXUkPP/etX8T2CcXE4zaqOErg+cOstFFnztlyiGOo='),c=>c.charCodeAt(0));
 const k=await crypto.subtle.importKey('raw',Uint8Array.from(secret.match(/../g),v=>parseInt(v,16)),'AES-GCM',false,['decrypt']);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},k,raw.slice(12));
 const previousReview=data.review473; data.review473=JSON.parse(new TextDecoder().decode(plain));
 const initialRows=data.debts.slice();
 for(const item of data.review473.additions){
 if(item&&!data.debts.some(x=>x.id===item.id||String(x.title).trim().toLowerCase().split(/[^a-z]+/).includes(item.title.toLowerCase())))data.debts.push({...item});
 }
 reconcileLedger21();
 if(!persist()){data.debts=initialRows;data.review473=previousReview;throw Error()}
 openDebts427()
 }catch{alert('Actualisation impossible. Vérifie le lien privé et le stockage local.')}
}
function reconcileLedger21(){
 const r=data.review473;
 if(!r?.rules)return;
 const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 for(const [names,amounts,paid,reference] of r.rules){
 const candidates=data.debts.filter(x=>names.includes(norm(x.title)));
 if(candidates.length!==1)continue;
 const old=candidates[0];
 if(old.status!=='À payer'||!amounts.includes(Number(old.amount))||String(old.notes||'').includes('[Q21]'))continue;
 data.debts[data.debts.indexOf(old)]={...old,status:'Payée',amount:paid,notes:[old.notes,'[Q21] 21/12/2026 • '+reference+' • Montant initial '+debtMoney427(Number(old.amount))].filter(Boolean).join('\n')};
 }
}
function spread473(rows,budget){
 let left=budget;
 return rows.slice().sort((a,b)=>a.due-b.due).map((x,i)=>{
 const give=Math.min(x.due,Math.floor(left/(rows.length-i)));left-=give;
 return {...x,give}
 })
}
function showReview473(wrap){
 const r=data.review473;if(!r)return;
 const box=el('div','og-form'),money=c=>debtMoney427(c/100);
 wrap.append(box);
 if(r.ledger){
 const total=r.ledger.reduce((a,x)=>a+Math.round(x[2]*100),0);
 box.append(el('h3','','Solde Qonto • '+debtMoney427(r.balance)),el('small','',r.receipt),el('strong','','Débits • '+money(total)));
 const history=el('details','');history.append(el('summary','','Voir les débits et les justificatifs'));
 for(const [name,to,value,ref,detail] of r.ledger){
 const row=el('div','');row.style.cssText='padding:10px 0;border-bottom:1px solid #879acf55';
 row.append(el('strong','',name+' · '+debtMoney427(value)),el('div','',to+' • '+ref),el('small','',detail));history.append(row)
 }
 const link=el('a','','Ouvrir le suivi dans Drive');link.href=r.sheet;link.target='_blank';link.rel='noopener noreferrer';
 box.append(history,link,el('small','',r.note+' '+r.checks),el('small','','Le registre local conserve les lignes ambiguës ou divergentes pour vérification.'))
 }
 if(!r.ledger)for(const line of [r.receipt,r.note,r.extra.title+' · '+debtMoney427(r.extra.amount)+' • '+r.extra.notes,r.checks])box.append(el('p','',line));
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 let section=box;
 if(r.dispatch){
 const sum=r.dispatch.reduce((a,x)=>a+Math.round(x[1]*100),0);
 box.append(el('h3','','Répartition proposée · 21/12'),el('strong','',money(sum)+' prévus · '+money(Math.round(r.balance*100)-sum)+' restants'),el('small','','Simulation initiale indépendante des règlements saisis. Aucun virement.'));
 for(const [name,value] of r.dispatch){
 const row=el('div','');row.style.cssText='display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid #879acf55';
 row.append(el('span','',name),el('strong','',debtMoney427(value)));box.append(row)
 }
 if(r.clarification)box.append(el('p','',r.clarification));
 if(r.ledger)return;
 section=el('details','');section.append(el('summary','','Autres simulations sur le registre local'));box.append(section)
 }
 const matches=r.targets.map(t=>data.debts.filter(x=>new RegExp(t[1]).test(norm(x.title))));
 if(!matches[2].length)box.append(btn('Ajouter cette estimation au registre',()=>{
 if(!confirm('Uniquement après vérification des doublons. Ajouter le montant estimé ?'))return;
 data.debts.push({...r.extra,id:'review473-extra',status:'À payer'});
 if(!persist()){data.debts.pop();alert(storageError)}renderOG()
 }));
 const others=data.debts.filter(x=>!matches.flat().includes(x)&&!['Payée','Annulée'].includes(x.status)&&debtCents427(x)>0);
 const sel=field(section,'Simulation • aucun virement','scenario','select','Équilibré',['Prudent','Équilibré','Priorité à '+r.targets[1][0]]);
 const out=el('div','');section.append(out);
 function draw(){
 out.replaceChildren();
 const [budget,...caps]=r.plans[sel.selectedIndex];let rest=budget*100;
 const fixed=matches.map((m,i)=>{
 const due=m.length===0?r.targets[i][2]*100:m.length===1&&!['Payée','Annulée'].includes(m[0].status)?debtCents427(m[0]):0;
 const give=Math.min(due,caps[i]*100);rest-=give;
 return {title:r.targets[i][0]+(!m.length?' (hors registre)':m.length>1?' (doublon possible, exclu)':due?'':' (clos)'),due,give}
 });
 const lines=spread473(others.map(x=>({title:x.title,due:debtCents427(x)})),rest);
 const all=[...fixed,...lines],sum=all.reduce((a,x)=>a+x.give,0);
 out.append(el('h3','','Prévu '+money(sum)+' · Conservé '+money(Math.round(r.balance*100)-sum)),el('p','','Autres postes • enveloppe '+money(rest)+' · même acompte plafonné au solde par ligne. Vérifier les cachets et les doublons avant tout règlement.'));
 if(!data.receivedPackages?.includes(debtMarker427))out.append(el('p','','Registre initial à charger ci-dessous. Simulation partielle sur les lignes disponibles.'));
 for(const x of all){
 const row=el('div','');row.style.cssText='padding:10px 0;border-bottom:1px solid #879acf55;overflow-wrap:anywhere';
 row.append(el('strong','',x.title+' · '+money(x.give)),el('div','',x.due?'Reste estimé '+money(x.due-x.give):'Exclu'));out.append(row)
 }
 }
 sel.onchange=draw;draw()
}
function debtRegistry427(parent){
 const wrap=el('section','og-card');wrap.style.margin='12px 0';wrap.append(el('h2','','Dettes à régler'));parent.append(wrap);
 showReview473(wrap);const rows=data.debts,totals=debtTotals427(rows),loaded=data.receivedPackages?.includes(debtMarker427);
 if(!loaded){
  wrap.append(el('p','','Un registre privé est prêt à être importé. La clé déchiffre les montants uniquement sur cet appareil.'));
  const f=el('form','og-form'),i=field(f,'Clé privée du registre','key','password');i.required=true;i.autocomplete='off';i.autocapitalize='none';i.spellcheck=false;
  const b=el('button','og-primary','Charger les dettes');b.type='submit';const msg=el('small','og-status');f.append(b,msg);wrap.append(f);
  f.onsubmit=async e=>{e.preventDefault();if(b.disabled)return;b.disabled=true;b.textContent='Déverrouillage…';try{await debtUnlock427(i.value)}catch(err){msg.textContent=err.message;msg.classList.add('og-error')}finally{b.disabled=false;b.textContent='Charger les dettes'}};
 }
 if(loaded||rows.length){const summary=el('div','rec-kpis');for(const [label,value] of [['Reste à payer',debtMoney427(totals.open/100)],['Montant recensé',debtMoney427(totals.total/100)],['Déjà réglé',debtMoney427(totals.paid/100)],['Postes à payer',String(totals.count)]]){const k=el('div','rec-kpi');k.append(el('b','',value),el('small','',label));summary.append(k)}wrap.append(summary);}
 empty(wrap,'Liste déclarative à rapprocher avec les justificatifs et la comptabilité. Ne pas additionner automatiquement aux factures.');
 wrap.append(btn('+ Ajouter une dette',()=>{editing={k:'debts'};renderOG()},'og-primary'));
 if(editing?.k==='debts'&&!editing.id)debtEdit427(wrap,null);
 const filters=el('div','og-form'),search=field(filters,'Rechercher','search','search',debtSearch427),sel=field(filters,'Afficher','filter','select',debtFilter427,['open','all','paid','cancelled']);
 for(const [i,t] of ['À payer','Toutes','Réglées','Annulées'].entries())sel.options[i].textContent=t;
 const list=el('div');wrap.append(filters,list);
 const draw=()=>{list.replaceChildren();let visible=rows.filter(x=>{const state=x.status==='Payée'?'paid':x.status==='Annulée'?'cancelled':'open';return(debtFilter427==='all'||debtFilter427===state)&&(agendaNorm220(x.title).includes(agendaNorm220(debtSearch427))||agendaNorm220(x.notes||'').includes(agendaNorm220(debtSearch427)))}).sort((a,b)=>debtCents427(b)-debtCents427(a)||a.title.localeCompare(b.title,'fr'));
  if(!visible.length)empty(list,'Aucun poste correspondant.');
  for(const x of visible){const paid=x.status==='Payée',cancelled=x.status==='Annulée',details=[debtMoney427(debtCents427(x)/100),paid?'Réglée':cancelled?'Annulée':'À payer',x.notes].filter(Boolean).join(' · ');
   const actions=[btn('Modifier',()=>{editing={k:'debts',id:x.id};renderOG()})];
   if(!cancelled)actions.push(btn(paid?'Réouvrir':'Régler',()=>{if(!confirm(paid?'Repasser ce poste en dette à payer ?':'Marquer ce poste comme intégralement réglé ?'))return;x.status=paid?'À payer':'Payée';persist();renderOG()}));
   row(list,x.title,details,actions,'',paid||cancelled);
   if(editing?.k==='debts'&&editing.id===x.id)debtEdit427(list,x)
  }
 };
 search.oninput=()=>{debtSearch427=search.value;draw()};sel.onchange=()=>{debtFilter427=sel.value;editing=null;draw()};draw();
}

/* Scoped acknowledgement: no changes to the calendar layout itself. */
const checkStyle435=el('style');checkStyle435.textContent=`
#ologram .og-task-inline.og-checkable436{box-sizing:border-box;padding:8px!important;gap:10px}
#ologram .og-date-row266.og-checkable436,#ologram .og-row.og-checkable436{box-sizing:border-box;padding-inline:8px}
#ologram .og-task-check436{box-sizing:border-box;display:grid;place-items:center;flex:0 0 32px;width:32px;height:36px;min-width:32px;min-height:36px;padding:0!important;line-height:1;font-size:16px!important;border-radius:9px;box-shadow:none!important}
#ologram .og-task-complete435{background:rgba(24,93,177,.16)!important;border-radius:10px;box-shadow:inset 0 0 0 1px rgba(80,153,243,.42);transition:background .16s ease,box-shadow .16s ease}
#ologram .og-task-complete435 b{color:#afdaff!important;text-decoration:none!important;opacity:1!important}
#ologram button.og-check-confirm435{background:#2167d8!important;border:1px solid #5699eb!important;color:#fff!important;opacity:1!important;box-shadow:none!important;outline:none;font-weight:750;animation:og-check-pop435 .22s ease-out both}
#ologram .og-check-meta435{color:#9bcaff!important;opacity:1!important;text-decoration:none!important}
#ologram .og-task-fade435{opacity:0!important;transform:translateY(-3px);pointer-events:none;transition:opacity .28s ease,transform .28s ease!important}
@keyframes og-check-pop435{0%{transform:scale(.92)}100%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){#ologram button.og-check-confirm435{animation:none}#ologram .og-task-fade435{transform:none;transition:none!important}}
`;document.head.append(checkStyle435);
const observer=new MutationObserver(()=>{if(!root.hidden){agendaPersist110();renderOG()}});observer.observe(root,{attributes:true,attributeFilter:['hidden']});window.addEventListener('storage',e=>{if(e.key===key){try{const next=JSON.parse(e.newValue);if(next&&kinds.every(k=>Array.isArray(next[k])))data=next}catch{}if(!root.hidden)renderOG()}});document.getElementById('eventForm').addEventListener('submit',()=>{if(!root.hidden&&tab==='agenda')queueMicrotask(()=>{selected=calendarSelected96;cursor=new Date(selected+'T12:00:00');renderOG()})});window.addEventListener('hashchange',()=>{readPrivateLink(location.href,true);privateBudgetLink273();debtHash427();importReview473()});if(!data.projects.length||!data.tasks.length)restoreProjects262();seedNovy262();seedChess271();seedChessDeclaration428();pinChessDeclaration429();updateChessFranceTravail457();seedBelly304();updateBellyFeedback457();renderOG();if(location.hash.includes('ogPlan='))setTimeout(automaticProductionBudget464,0);if(location.hash.includes('ogBudget='))setTimeout(privateBudgetLink273,0);if(location.hash.includes('ogImport='))setTimeout(()=>readPrivateLink(location.href,true),0);if(location.hash.includes('ogReview='))importReview473();if(location.hash.includes('ogDebts='))setTimeout(debtHash427,0);
})();