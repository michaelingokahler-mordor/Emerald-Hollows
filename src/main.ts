import {SLIDER_HELP_DE} from './slider-help';
import {recordGameStatistic} from './game-statistics';
import './heart-ui.css';
import {MAGIC_HELP_HTML,nearestRune,runeStatus} from './magic-help';
import {HYDRO_HELP_HTML} from './hydro-help';
import {ROOT_HELP_HTML} from './root-help';
import {SILK_HELP_HTML} from './silk-help';
import {BEETLE_HELP_HTML} from './beetle-help';
import Phaser from 'phaser';
import { LEVELS } from './levels';
import {mainReplayLabels,replayChoices} from './replay-choices';
import {captureAttempt,resumeAttempt} from './attempt';
import { Simulation, levelHash, hash } from './core/simulation';
import { rulesFor, type GameEvent, type Replay } from './core/types';
import { CaveScene } from './scene';
import { InputBuffer } from './input';
import {browserSaveLocks} from './save-locks';
import { defaultSave, importProgress, recordWin, openSaveSession, SAVE_KEY, setProfile, exportSave, normalizeName, validName, compactRuns, currentRecord } from './storage';
import { nextLevel, unlockedLevels } from './campaign';
import { OnlineService, type RankedEntry } from './online';
import { installTouch } from './touch';
import { registerOffline } from './pwa';
import {scoreBreakdown} from './core/scoring';
import { localize, translate } from './i18n';
import './style.css';

const app=document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML='<div id="stage" aria-label="Spielfeld"></div><div id="ui"></div><div id="touch" aria-label="Touchsteuerung"><div class="dpad"><button data-key="ArrowUp" aria-label="Nach oben">▲</button><button data-key="ArrowLeft" aria-label="Nach links">◀</button><button data-key="ArrowDown" aria-label="Nach unten">▼</button><button data-key="ArrowRight" aria-label="Nach rechts">▶</button></div><button class="equip-button" data-key="KeyE" aria-label="Ausrüstung wechseln" hidden>⇄<br><small>Ausrüstung</small></button><button class="dig-button" data-key="Space" aria-label="Nebenan graben: halten und Richtung drücken">Graben<br><small>halten + Richtung</small></button></div><div id="notice" role="status" data-verbatim></div>';
const stage=document.querySelector<HTMLDivElement>('#stage')!,ui=document.querySelector<HTMLDivElement>('#ui')!;
let noticeTimeout:number|undefined;let noticeSource='';
let session:ReturnType<typeof openSaveSession>|undefined;
try{session=openSaveSession(localStorage,browserSaveLocks(SAVE_KEY,localStorage,navigator.locks));}catch{/* Storage is unavailable. Play in memory. */}
const save=session?.save??defaultSave();
let stale=false;
if(session?.recovered)notice('Beschädigten Speicher erkannt. Die letzte lesbare Sicherung wurde geladen.');
let simulation:Simulation|undefined,index=save.lastLevel,screen='home',ready=false,replay:Replay|undefined,replayCursor=0;
let loadingReplay:AbortController|undefined;let blockedUntil=0;let runeLossUntil=0;
const input=new InputBuffer();
const online=new OnlineService();let ranking:RankedEntry[]=[],rankingLevel=0,rankingRequest=0,rankingMessage='',recoveryCode='';
const clearTouch=installTouch(document.querySelector('#touch')!,input,()=>screen==='play'&&!replay);
function unlocked():Set<string>{return unlockedLevels([...Object.keys(save.timed),...Object.keys(save.training)]);}
function download(name:string,text:string):void{const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function checkpoint():void{
  if(stale||!simulation||replay||simulation.state.status!=='playing'||!simulation.inputs.length)return;
  if(save.suspended?.inputs.length===simulation.inputs.length)return;
  save.suspended=captureAttempt(simulation);
  void persist();
}
async function sync():Promise<void>{if(stale)return;await online.sync(save,persist);if(screen==='profile'||screen==='ranking')render();}
async function loadRanking():Promise<void>{
  const request=++rankingRequest,level=LEVELS[rankingLevel].id;
  ranking=[];rankingMessage='Bestzeiten werden geladen …';render();
  try{
    const result=await online.request('/leaderboard/'+level);
    if(request!==rankingRequest)return;
    ranking=result.entries;rankingMessage=ranking.length?'Nur servergeprüfte Normalspiel-Durchläufe.':'Noch keine bestätigten Bestzeiten für diese Höhle.';
  }catch(e){if(request!==rankingRequest)return;rankingMessage=e instanceof Error?e.message:'Rangliste nicht erreichbar.';}
  if(screen==='ranking')render();
}
const escapeHtml=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
function saveConflict():void{
  if(stale)return;
  stale=true;
  input.clear();
  render();
}
async function persist():Promise<boolean>{
  if(stale)return false;
  try{
    if(session){
      if(await session.persist(save))return true;
      saveConflict();
      return false;
    }
  }catch{/* Still allow an export if the browser blocks storage or runs out of space. */}
  notice('Der Browser kann Fortschritt gerade nicht speichern. Bitte exportiere eine Sicherung unter Profil & Sicherung.');
  return false;
}
function notice(text:string):void{noticeSource=text;document.querySelector('#notice')!.textContent=translate(text,save.language);window.clearTimeout(noticeTimeout);noticeTimeout=window.setTimeout(()=>{noticeSource='';document.querySelector('#notice')!.textContent='';},9000);}
const scene=new CaveScene({simulation:()=>simulation,active:()=>screen==='play',input:()=>replay?replay.inputs[replayCursor++]??{}:input.consume(performance.now()),changed,ready:()=>{ready=true;render();recordGameStatistic('game_loaded');},interrupted:()=>pause(),volume:()=>({music:save.music,sfx:save.sfx})});
const game=new Phaser.Game({type:Phaser.AUTO,parent:stage,backgroundColor:'#101b20',width:1280,height:720,scene:[scene],antialias:true,pixelArt:false,scale:{mode:Phaser.Scale.NONE},audio:{disableWebAudio:false},render:{roundPixels:false}});
const observer=new ResizeObserver(()=>resize());observer.observe(stage);
function resize():void{if(ready&&stage.clientWidth&&stage.clientHeight)scene.resize(stage.clientWidth,stage.clientHeight,window.devicePixelRatio||1);}
window.addEventListener('resize',resize);
function button(action:string,label:string,classes='',extra=''):string{return `<button class="${classes}" data-action="${action}" ${extra}>${label}</button>`;}
function brand():string{return '<div class="eyebrow"><span class="gem-mark"></span> LATHMAR: EMERALD HOLLOWS <span class="muted">/ KAPITEL I–X</span></div>';}
function footer():string{return '<footer><div class="footer-campaign"><span>'+LEVELS.length+' HÖHLEN. '+Math.ceil(LEVELS.length/10)+' KAPITEL.</span><small>Geplante Vollversion: 120 Level · 100 Hauptlevel + 20 Geheimlevel</small></div><span class="footer-production">DEMO 0.16.0 · GRAFIK & AUDIO MIT RUNWAY</span></footer>';}
function start(i:number,solution?:Replay):void{
  if(!ready||!LEVELS[i]||!unlocked().has(LEVELS[i].id))return;index=i;replay=solution;replayCursor=0;
  simulation=new Simulation(LEVELS[i],solution?false:save.practice);
  blockedUntil=0;runeLossUntil=0;input.clear();screen='ready';render();scene.begin();resize();
}
function resume():void{
  const newAttempt=screen==='ready'&&!replay;
  if(newAttempt){
    // Opening the briefing alone must leave the previous checkpoint intact.
    save.lastLevel=index;
    delete save.suspended;
    void persist();
  }
  input.clear();scene.clock.reset();screen='play';render();scene.startMusic();
  if(newAttempt)recordGameStatistic('run_start');
}
function pause():void{if(screen==='play'){screen='pause';input.clear();clearTouch();scene.clock.reset();checkpoint();render();}}
function changed(_events:GameEvent[]):void{
  if(_events.some(e=>e.type==='torch'))notice('Fackel gefunden. E oder Ausrüstung wechselt das Werkzeug. Mit Fackel kannst du nicht graben.');
  if(_events.some(e=>e.type==='sealed'))notice(simulation?.level.passages?.secret?.branch==='twisted-elves'?'Der Elfen-Geheimzweig wird später geöffnet. Der normale Ausgang führt zu 76.':'Der Zwergen-Geheimzweig wird später geöffnet. Der normale Ausgang führt zu 26.');
  if(_events.some(e=>e.type==='blocked'&&simulation?.state.terrain[e.y-1]?.[e.x]==='magic-wall')){runeLossUntil=simulation!.state.tick+25;notice('Ladung verloren! Räume den Auslass direkt unter der Zauberwand frei.');}
  if(_events.some(e=>e.type==='blocked'||e.type==='sealed'))blockedUntil=simulation!.state.tick+25;
  const s=simulation!.state;updateHud();
  if(s.status==='playing'){if(s.tick%10===0&&!replay)checkpoint();return;}
  input.clear();
  if(s.status==='won'){
    if(replay){if(hash(s)!==replay.expectedHash){notice('Der Lösungsdurchlauf weicht vom geprüften Ergebnis ab.');screen='error';}else screen='won';}
    else{recordWin(save,LEVELS[index].id,s.tick,s.points,s.practice,scoreBreakdown(LEVELS[index],s).total);delete save.suspended;if(!s.practice&&save.profile){save.pending=compactRuns([...save.pending,{id:crypto.randomUUID(),replay:simulation!.exportReplay(),status:'pending'}]);}persist();screen='won';void sync();}
  }else{if(!replay){delete save.suspended;persist();}screen='dead';}
  render();
}
function hud():string{
  const l=LEVELS[index];return `<header class="hud"><div class="level-heading"><span class="level-number">${l.id}</span><div><span class="eyebrow">${replay?'LÖSUNGSDURCHLAUF':save.practice?'ÜBUNG OHNE ZEITLIMIT':Number(l.id)>=91?'DAS HERZ DES BERGES':index>=80?'DIE GEBROCHENEN WEGE':index>=70?'DIE RUNENGALERIEN':index>=60?'DIE WURZELKAMMERN':index>=50?'DIE GIFTIGEN TIEFEN':index>=40?'DIE SEIDENSTOLLEN':index>=30?'DIE HUNGRIGEN ADERN':index>=20?'DIE TORHALLEN':index>=10?'DIE VERLASSENEN FÖRDERGÄNGE':'DIE ALTE MINE'}</span><h1>${l.name}</h1>${l.magic?'<span id="magic-status" class="objective-status"></span>':''}${l.objective?'<span id="objective" class="objective-status"></span>':''}${l.mechanisms&&(!l.silk||l.mechanisms.levers.length)?'<span id="mechanism-status" class="objective-status"></span>':''}${l.passages?.doors.length||l.passages?.keys.length||l.keyCarriers?.length?'<span id="keys-status" class="objective-status"></span>':''}</div></div><div class="meters"><div><span class="eyebrow">KRISTALLE</span><strong id="quota">0 / ${l.quota}</strong><small id="score" class="score-meter"></small></div><div><span class="eyebrow">ZEIT</span><strong id="timer">—</strong></div></div><nav>${l.silk?.torch?button('equip','Hacke','quiet','id="tool-status"'):''}${button('hint','Hinweis','quiet')}${button('pause','Pause','quiet')}${button('levels','Höhlen','quiet')}</nav></header><div class="controls"><span><kbd>WASD</kbd> / <kbd>↑↓←→</kbd> Bewegen</span><span><kbd>Leertaste</kbd> ${l.silk?.torch?'+ Richtung · Werkzeug':'+ Richtung · nebenan graben'} ${l.silk?.torch?'<kbd>E</kbd> Wechsel':''}</span><span><kbd>R</kbd> Neustart &nbsp; <kbd>Esc</kbd> Pause</span></div>`;
}
const objectiveText={trap:'Krabbler lebend einsperren',crush:'Krabbler mit einem Abwurf treffen','crystal-crush':'Kristallkrabbler in Diamant verwandeln'};
function updateHud():void{
  if(!simulation)return;const s=simulation.state;
  const tool=document.querySelector<HTMLButtonElement>('#tool-status');if(tool&&s.silk){tool.textContent=translate(s.silk.tool==='torch'?'Fackel':'Hacke',save.language)+(s.silk.hasTorch?' · E':'');tool.disabled=!s.silk.hasTorch||screen!=='play'||!!replay;}
  const touchEquip=document.querySelector<HTMLButtonElement>('.equip-button');if(touchEquip)touchEquip.hidden=!s.silk?.hasTorch;
  const dig=document.querySelector<HTMLButtonElement>('.dig-button');if(dig){dig.innerHTML=translate(s.silk?.tool==='torch'?'Entzünden':'Graben',save.language)+'<br><small>'+translate('halten + Richtung',save.language)+'</small>';dig.setAttribute('aria-label',translate(s.silk?.tool==='torch'?'Netz entzünden: halten und Richtung drücken':'Nebenan graben: halten und Richtung drücken',save.language));}
  const keysStatus=document.querySelector('#keys-status');if(keysStatus&&s.passages)keysStatus.textContent=translate('Schlüssel',save.language)+` · ☀ ${s.passages.inventory.sun} · ☾ ${s.passages.inventory.moon}`;
  const mechanismStatus=document.querySelector('#mechanism-status');if(mechanismStatus){const stocks=Object.entries(s.mechanisms?.stocks??{}).map(([id,n])=>`${simulation!.level.mechanisms?.dispensers.find(d=>d.id===id)?.label??id}: ${n}`).join(' · ');mechanismStatus.textContent=translate(s.tick<runeLossUntil?'Auslass blockiert · Ladung verloren':s.tick<blockedUntil?s.passages?'Blockiert: Schloss, Ankunft oder Tor prüfen.':'Blockiert: Tor, Ausgabe oder Vorrat prüfen.':stocks?'Steinvorrat':simulation.level.mechanisms?.levers.length?s.silk?'Werkzeug + Richtung: Hebel bedienen':'Graben + Richtung: Hebel bedienen':'Schlüssel öffnen passende Schlösser',save.language)+(s.tick<blockedUntil||!stocks?'':' · '+stocks);}
  const magic=document.querySelector('#magic-status'),group=nearestRune(simulation.level,s);
  if(magic&&group){const status=runeStatus(group.durationTicks,s.magic?.groups[group.id]?.startedAt,s.tick);magic.textContent=translate('Zauberwand',save.language)+' '+group.label+' · '+translate(status.phase==='sleeping'?'Bereit':status.phase==='spent'?'Erloschen':'Aktiv',save.language)+(status.phase==='active'?' · '+status.seconds+' s':'');}
  const quota=document.querySelector('#quota'),timer=document.querySelector('#timer');
  const score=document.querySelector('#score');if(score)score.textContent=translate('Punkte',save.language)+': '+scoreBreakdown(LEVELS[index],s).total;
  const task=LEVELS[index].objective,target=document.querySelector('#objective');if(task&&target)target.textContent=`${s.objectiveDone?'✓':'○'} ${translate(objectiveText[task],save.language)}`;
  if(quota){quota.textContent=`${s.points} / ${LEVELS[index].quota}`;quota.classList.toggle('complete',s.open);}
  if(timer){const seconds=Math.ceil(s.remainingTicks/10);timer.textContent=s.practice?'∞':`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;timer.classList.toggle('urgent',!s.practice&&seconds<30);}
}
function modal(kicker:string,title:string,body:string,actions:string):string{return `<div class="veil"><section class="modal${body.includes('guide-message')?' guide-modal':''}" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}"><div class="eyebrow">${kicker}</div><h2>${title}</h2>${body}<div class="actions">${actions}</div></section></div>`;}
function guideMessage(text:string,hidden=false):string{
  const extra=LEVELS[index].followUpHint;
  const hint=`<p>${text}</p>`+(extra?`<details><summary>Weiterer Hinweis</summary><p>${extra.de}</p></details>`:'');
  const speech=hidden?`<button class="secondary hint-reveal" data-action="reveal-hint" aria-expanded="false" aria-controls="optional-hint">Hint</button><div id="optional-hint" hidden>${hint}</div>`:hint;
  return `<div class="guide-message"><img class="guide-portrait" src="${import.meta.env.BASE_URL}assets/pseudodragon-guide.webp" alt="Grün-roter Pseudodrache" width="192" height="192"><div class="guide-speech"><span class="eyebrow gold">DEIN HÖHLENBEGLEITER</span>${speech}</div></div>`;
}
function settings():string{return `<label class="field">Language / Sprache <select id="language"><option value="en" ${save.language==='en'?'selected':''}>English</option><option value="de" ${save.language==='de'?'selected':''}>Deutsch</option></select></label><label class="slider">Musik <input type="range" data-volume="music" aria-label="Musiklautstärke" min="0" max="1" step="0.01" value="${save.music}"></label><label class="slider">Geräusche <input type="range" data-volume="sfx" aria-label="Geräuschlautstärke" min="0" max="1" step="0.01" value="${save.sfx}"></label>`;}
function render():void{
  if(stale)screen='conflict';
  if(screen!=='levels'&&loadingReplay){
    loadingReplay.abort();
    loadingReplay=undefined;
  }
  const inGame=['ready','play','pause','hint','won','dead','error'].includes(screen);
  document.documentElement.lang=save.language;
  document.body.classList.toggle('objective-level',inGame&&(!!LEVELS[index].objective||!!LEVELS[index].mechanisms));
  clearTouch();document.body.classList.toggle('playing',screen==='play'&&!replay);
  stage.classList.toggle('visible',inGame);document.body.classList.toggle('in-game',inGame);
  if(screen==='conflict'){
    ui.innerHTML='<section class="page">'+modal('LATHMAR: EMERALD HOLLOWS','Neuerer Spielstand in einem anderen Tab',
      '<p>Dieser Tab speichert nicht mehr. Lade den aktuellen Spielstand neu. Vorher kannst du die lokalen Erfolge dieses Tabs als Datei sichern.</p>',
      button('reload','Spielstand neu laden','primary')+button('save-export','Spielstand exportieren','secondary'))+'</section>';
  }else if(screen==='home'){
    const completed=Object.keys(save.timed).length;
    ui.innerHTML=`<section class="home">${brand()}<div class="hero-copy"><div class="eyebrow gold">EIN ABENTEUER IN LATHMAR</div><h1>Emerald<br><em>Hollows</em><span class="title-dot">.</span></h1><p class="tagline">Jeder Stein hat sein Gewicht.<br>Jeder Schritt seine Folgen.</p><p class="intro">Grabe dich durch die alte Mine. Sammle ihre Kristalle.<br>Und finde einen Weg zurück ans Licht.</p><div class="home-actions">${button('continue',save.suspended||completed||save.lastLevel?'Abenteuer fortsetzen <span>→</span>':'In die Mine <span>→</span>','primary',ready?'':'disabled')}${button('levels',LEVELS.length+' Höhlen','secondary')}</div><div class="home-links">${button('settings','Einstellungen','text-button')}${button('help','So wird gespielt','text-button')}${button('new','Neues Spiel','text-button')}${button('profile','Profil & Sicherung','text-button')}${button('ranking','Bestzeiten','text-button')}${button('credits','Credits','text-button')}${button('language',save.language==='de'?'English':'Deutsch','text-button')}</div><div class="progress-note">${ready?`${completed} / ${LEVELS.length} Höhlen im Normalspiel geschafft`:'Die Mine wird vorbereitet …'}</div></div><div class="art-caption"><span class="gold">01—${LEVELS.at(-1)!.id}</span> &nbsp; ${Math.ceil(LEVELS.length/10)} KAPITEL<br><small>Ein Höhlenrätsel mit Amiga-Seele.</small></div>${footer()}</section>`;
  }else if(screen==='levels'){
    ui.innerHTML=`<section class="page">${brand()}<div class="page-title"><div><div class="eyebrow gold">DEIN WEG DURCH DEN BERG</div><h1>${LEVELS.length} Höhlen</h1></div>${button('home','← Zurück','secondary')}</div><div class="mode-row"><label><input id="practice" type="checkbox" ${save.practice?'checked':''}> Übungsmodus ohne Zeitlimit</label><span>Erfolge öffnen die nächste Höhle. Übungszeiten und Normalspiel bleiben getrennt.</span></div><div class="level-grid">${LEVELS.map((l,i)=>{const record=currentRecord(save,l.id),available=unlocked().has(l.id);return `${i%10===0?`<h2 class="chapter-heading">${Number(l.id)>=91?"X · Das Herz des Berges":i===0?"I · Die alte Mine":i===10?"II · Die verlassenen Fördergänge":i===20?"III · Die Torhallen":i===30?"IV · Die hungrigen Adern":i===40?"V · Die Seidenstollen" :i===50?"VI · Die giftigen Tiefen":i===60?"VII · Die Wurzelkammern":i===70?"VIII · Die Runengalerien":"IX · Die gebrochenen Wege"}</h2>`:""}<article class="level-card"><div class="card-top"><span class="number">${l.id}</span><span class="difficulty">${'◆'.repeat(l.difficulty)}${'◇'.repeat(3-l.difficulty)}</span></div><p class="eyebrow">${l.subtitle}</p><h2>${l.name}</h2><div class="card-meta"><span>${l.quota} Kristallpunkte</span><span>${save.practice?'Ohne Zeitlimit':Math.floor(l.timeSeconds/60)+':'+String(l.timeSeconds%60).padStart(2,'0')+' min'}</span></div><div class="record">${record?`<span>✓ Geschafft · ${(record.ticks/10).toFixed(1)} s</span> · <span>${record.score??record.points} Punkte${record.score===undefined?"†":""}</span>`:(save.practice?save.training:save.timed)[l.id]?'Karte überarbeitet · neu entdecken':available?'Noch unerforscht':'Erst die vorherige Höhle abschließen'}</div><div class="card-actions">${button('level','Erkunden <span>→</span>','primary',`data-level="${i}" ${ready&&available?'':'disabled'}`)}${button('replay',mainReplayLabels[l.id]?.[0]??'Lösung ansehen','text-button',`data-level="${i}" ${ready&&available&&!loadingReplay?'':'disabled'}`)}${Object.entries(replayChoices[l.id]??{}).map(([variant,[label]])=>button('replay',label,'text-button',`data-level="${i}" data-variant="${variant}" ${ready&&available&&!loadingReplay?'':'disabled'}`)).join('')}</div></article>`;}).join('')}</div><p class="muted legacy-score">† Ältere lokale Werte enthalten nur Kristallpunkte. Neue Durchläufe und die Online-Wiederherstellung ergänzen die Gegnerwertung.</p>${footer()}</section>`;
  }else if(screen==='profile'){
    const pending=save.pending.filter(r=>r.status==='pending').length,confirmed=save.pending.filter(r=>r.status==='confirmed').length;
    ui.innerHTML=`<section class="page">${brand()}<div class="page-title"><div><div class="eyebrow gold">DEIN ABENTEUER BLEIBT ERHALTEN</div><h1>Profil & Sicherung</h1></div>${button('home','← Zurück','secondary')}</div><div class="profile-grid"><section class="level-card"><h2>Dein Name</h2><label class="field">Spielername <input id="nickname" maxlength="24" autocomplete="nickname" value="${escapeHtml(save.nickname)}" placeholder="Zum Beispiel: Minenwanderer"></label><p class="muted">2–24 Zeichen: Buchstaben, Zahlen, Leerzeichen, _ und -. Keine E-Mail nötig. Dein Name und bestätigte Zeiten sind in der öffentlichen Rangliste sichtbar, sobald du ein Online-Profil anlegst.</p><div class="actions">${button('save-name','Namen speichern','primary')}${!save.profile?button('create-profile','Online-Profil anlegen','secondary',online.base?'':'disabled'):button('show-code','Wiederherstellungscode','secondary')}</div><p role="status">${escapeHtml(online.message)}</p>${save.profile?`<p>${pending} wartend · ${confirmed} zuletzt bestätigt</p>${button('sync','Jetzt abgleichen','quiet')}`:''}${recoveryCode?`<label class="field">Dein geheimer Wiederherstellungscode <textarea readonly rows="4">${escapeHtml(recoveryCode)}</textarea></label><p>Bewahre ihn privat auf. Wer diesen Code besitzt, kann dein Profil verwenden.</p>${button('download-code','Code als Datei sichern','secondary')}`:''}</section><section class="level-card"><h2>Sicher ist sicher</h2><p>Das Spiel speichert automatisch und hält eine zweite lokale Kopie bereit. Exportiere zusätzlich eine Datei, bevor du Browserdaten löschst oder das Gerät wechselst.</p><div class="actions">${button('save-export','Spielstand exportieren','primary')}<label class="secondary file-button">Sicherung importieren<input id="save-import" type="file" accept="application/json,.json"></label></div><p class="muted">Importe übernehmen persönliche Erfolge, aber keine öffentlichen Rekorde. Online-Profile und Codes bleiben getrennt.</p><h2>Profil wiederherstellen</h2><label class="field">Wiederherstellungscode <input id="recovery" autocomplete="off" type="password" placeholder="ID.geheimer-Code"></label>${button('recover','Profil laden','secondary',online.base?'':'disabled')}</section><section class="level-card"><h2>Auf den Home-Bildschirm</h2><p>Android: im Browsermenü „App installieren“ oder „Zum Startbildschirm“. iPhone/iPad: Teilen → „Zum Home-Bildschirm“.</p><p>Nach der ersten vollständigen Installation sind alle enthaltenen Höhlen offline spielbar. Bestzeiten werden beim nächsten Online-Start abgeglichen. Updates werden nach dem Schließen aller Spielfenster übernommen.</p></section></div>${footer()}</section>`;
  }else if(screen==='ranking'){
    ui.innerHTML=`<section class="page">${brand()}<div class="page-title"><h1>Bestzeiten</h1>${button('home','← Zurück','secondary')}</div><label class="field">Höhle <select id="ranking-level">${LEVELS.map((l,i)=>`<option value="${i}" ${i===rankingLevel?'selected':''}>${l.id} – ${escapeHtml(l.name)}</option>`).join('')}</select></label><p>${escapeHtml(rankingMessage)}</p><table class="ranking"><thead><tr><th>Platz</th><th>Name</th><th>Zeit</th><th>Punkte</th></tr></thead><tbody>${ranking.map(r=>`<tr><td>${r.rank}</td><td data-verbatim>${escapeHtml(r.nickname)}</td><td>${(r.ticks/10).toFixed(1)} s</td><td>${r.score??r.points??"—"}</td></tr>`).join('')}</tbody></table><p class="muted">Die kürzere Zeit gewinnt. Bei gleicher Zeit entscheidet die höhere Punktzahl; stimmen beide überein, teilen sich die Spieler den Platz. Übung, Lösungswiedergaben und importierte Bestzeiten zählen nicht.</p>${button('profile','Profil & Sicherung','secondary')}${footer()}</section>`;
  }else if(screen==='credits'){
    ui.innerHTML=`<section class="page credits">${brand()}<div class="page-title"><div><div class="eyebrow gold">DIE MENSCHEN UND WERKZEUGE HINTER DEM SPIEL</div><h1>Credits</h1></div>${button('home','← Zurück','secondary')}</div><article class="credits-content"><h2>Lathmar: Emerald Hollows</h2><p>© 2026 Sabnock Works Independent Game Studio by Michael Kahler</p><h3>Spielstudio</h3><p><a href="https://sabnockworks.com/" target="_blank" rel="noopener">Sabnock Works · sabnockworks.com</a></p><h3>Produktion, Spielgestaltung und Entwicklung</h3><p>Michael Kahler</p><h3>Programmierunterstützung</h3><p>OpenAI ChatGPT / Codex</p><h3>Grafik, Musik und Geräusche</h3><p>Runway AI</p><h3>Zusätzliche Spielgrafik</h3><p>Spinnen, Netze, Kokons, Rubine, Feuer und Runen: eigene Vektorgrafik für Emerald Hollows.</p><h3>Inspiration</h3><p>Emerald Mine</p><p><a href="https://boulder-dash.com/history/" target="_blank" rel="noopener">Boulder Dash · Peter Liepa with Chris Gray</a></p><p>Alle Höhlen und die Spielumsetzung wurden für Emerald Hollows neu erstellt.</p><h3>Technik</h3><p><a href="${import.meta.env.BASE_URL}licenses/PHASER-LICENSE.txt" target="_blank" rel="noopener">Phaser · MIT</a> · <a href="${import.meta.env.BASE_URL}licenses/EVENTEMITTER3-LICENSE.txt" target="_blank" rel="noopener">EventEmitter3 · MIT</a></p><p>TypeScript · Vite · Vitest</p>${button('home','Zurück zur Mine','primary')}</article>${footer()}</section>`;
  }else if(screen==='settings'||screen==='help'||screen==='new'){
    const contents=screen==='settings'?settings():screen==='new'?'<p>Deine lokalen Erfolge und der laufende Versuch werden zurückgesetzt. Online-Rekorde und dein Profil bleiben bestehen.</p>':'<p>Bewege dich mit <b>WASD oder den Pfeiltasten</b> in alle vier Richtungen. Erde verschwindet beim Betreten. Es gibt keine Sprünge.</p><p><b>Leertaste + Richtung</b> gräbt oder sammelt direkt neben dir. Ein Smaragd zählt 1, ein Diamant 3. Sobald deine Quote erfüllt ist, öffnet sich die Tür.</p><p>Schiebe einzelne ruhende Felsen seitlich in freie Felder. Fallende Felsen und Kristalle sind tödlich. Felsen rollen von runden Unterlagen ab: bei zwei freien Seiten nach links.</p><p>Ein geschobener Fels fällt in diesem Takt nicht. Halte die Richtung, um ihn über einen offenen Schacht weiterzuschieben. Sobald du den Schub unterbrichst, wirkt die Schwerkraft wieder.</p><p>Blaue Krabbler bevorzugen rechts, lila Krabbler links. Halte Abstand oder zerquetsche sie mit einem fallenden Stein. Mit <b>R</b> beginnst du jederzeit neu.</p><p>Kapitel II: Gleiche Kennzeichen verbinden Hebel und Tore. Graben + Richtung schaltet den benachbarten Hebel einmal; vor dem nächsten Zug loslassen. Belegte Tore schließen nicht.</p><p>Blau und Lila verschmelzen bei direktem seitlichem Kontakt zu einem Kristallkäfer. Die Verschmelzung selbst gibt keine Punkte.</p><p>Ein Steinspender gibt pro Hebelzug genau einen Stein ab. Sein Vorrat ist begrenzt. Bei belegter Ausgabe, leerem Vorrat oder während des Nachladens wird kein Stein verbraucht.</p><p>Kapitel III: Sonnenschlüssel und Mondschlüssel öffnen jeweils ein passendes Schloss und werden verbraucht. Gleiche Buchstaben verbinden Teleporter. Nur der Miner reist; belegte Ankünfte verhindern den Transfer. Verlasse eine Ankunft vor der Rückreise. DW in 25 bleibt bis zum Ausbau des Geheimzweigs versiegelt.</p>'+BEETLE_HELP_HTML+SILK_HELP_HTML+HYDRO_HELP_HTML+ROOT_HELP_HTML+MAGIC_HELP_HTML+'<h2>Steinriegel</h2><p>'+SLIDER_HELP_DE+'</p><p>Mobil: Halte Graben und berühre gleichzeitig eine Richtung, um nebenan zu graben.</p>';
    ui.innerHTML=`<section class="page">${brand()}${modal('LATHMAR: EMERALD HOLLOWS',screen==='settings'?'Dein Abenteuer, dein Klang':screen==='new'?'Neu beginnen?':'Ein guter erster Schritt',contents,(screen==='new'?button('reset','Fortschritt zurücksetzen','primary'):'')+button('home','Zurück','secondary'))}</section>`;
  }else{
    const l=LEVELS[index],s=simulation!.state;let overlay='';
    if(screen==='ready')overlay=modal(`HÖHLE ${l.id} / ${LEVELS.length}`,l.name,`<p class="subtitle">${l.subtitle}</p>${guideMessage(l.hint,true)}<div class="briefing"><span>◆ ${l.quota} Punkte</span><span>${replay?'Aufgezeichnete Lösung':s.practice?'Ohne Zeitlimit':`${l.timeSeconds} Sekunden`}</span></div>`,button('resume',replay?'Lösung starten':'Höhle betreten','primary')+button('levels','Höhlenübersicht','secondary'));
    if(screen==='pause')overlay=modal('EIN MOMENT ZUM DURCHATMEN','Pause',settings(),button('resume','Weiterspielen','primary')+button('restart','Neu starten','secondary')+button('levels','Höhlenübersicht','text-button'));
    if(screen==='hint')overlay=modal('EIN KLEINER ANSTOSS','Sieh genau hin',guideMessage(l.hint),button('resume','Zurück in die Höhle','primary'));
    if(screen==='dead')overlay=modal('DER BERG HAT ZEIT','Noch ein Versuch',`<p>${s.deathReason}</p>${guideMessage(l.hint,true)}`,button('restart','Erneut versuchen','primary')+button('practice-restart','Ohne Zeitlimit üben','secondary')+button('levels','Höhlenübersicht','text-button'));
    if(screen==='won'){
      const allDone=Object.keys(save.timed).length===LEVELS.length;
      const next=nextLevel(l.id);
      const ending=next===undefined;
      const canAdvance=!ending&&unlocked().has(next);
      const title=ending?'Das Herz der Mine':canAdvance?'Ein Stück tiefer':'Jetzt bist du dran';
      const message=ending?'Du hast den letzten Ausgang erreicht. Die alte Mine gibt ihre Schätze nur den Aufmerksamen preis.':
        canAdvance?'Der Weg ist frei. Die nächste Höhle wartet.':'Schließe diese Höhle selbst ab, um die nächste freizuschalten.';
      const primary=ending?'':canAdvance?button('next','Nächste Höhle →','primary'):
        button('level','Selbst spielen','primary',`data-level="${index}"`);
      const score=scoreBreakdown(l,s);
      overlay=modal(replay?'LÖSUNG ERFOLGREICH ABGESPIELT':ending?'ZURÜCK ANS LICHT':'HÖHLE GESCHAFFT',title,
        `<p>${message}</p><div class="result"><span><strong>${score.total}</strong> Punkte</span><span><strong>${(s.tick/10).toFixed(1)} s</strong> ${replay?'Lösungsdauer':s.practice?'Übungszeit':'Spielzeit'}</span></div>`+
        `<p class="score-breakdown"><span>Kristallpunkte:</span> ${s.points} · <span>Gegnerbonus:</span> ${score.enemyPoints}</p>`+
        `<p class="muted">${replay?'Dieser Durchlauf zählt nicht als eigener Erfolg.':s.practice?'Übungserfolg gespeichert. Zeitrekorde bleiben unverändert.':allDone?'Alle Höhlen im Normalspiel geschafft!':`${Object.keys(save.timed).length} von ${LEVELS.length} Höhlen im Normalspiel geschafft.`}</p>`,
        primary+button('levels','Höhlenübersicht',ending?'primary':'secondary')+button('export','Replay speichern','text-button')+(ending?button('credits','Credits','text-button'):'')
      );
    }
    if(screen==='error')overlay=modal('PRÜFUNG','Durchlauf abgebrochen','<p>Die Wiedergabe stimmt nicht mit dem gespeicherten Ergebnis überein.</p>',button('levels','Höhlenübersicht','primary'));
    ui.innerHTML=hud()+overlay;
    updateHud();
  }
  localize(app,save.language);if(noticeSource)document.querySelector('#notice')!.textContent=translate(noticeSource,save.language);
  if(screen!=='play')requestAnimationFrame(()=>(ui.querySelector<HTMLButtonElement>('button.primary:not(:disabled)')??ui.querySelector<HTMLButtonElement>('button:not(:disabled)'))?.focus({preventScroll:true}));
  resize();
}
ui.addEventListener('click',async event=>{
  const el=(event.target as HTMLElement).closest<HTMLButtonElement>('button[data-action]');if(!el)return;
  const action=el.dataset.action;
  if(action==='reload'){location.reload();return;}
  if(action==='reveal-hint'){const hint=document.getElementById('optional-hint');if(hint){hint.hidden=!hint.hidden;el.setAttribute('aria-expanded',String(!hint.hidden));}return;}
  if(action==='language'){save.language=save.language==='de'?'en':'de';persist();render();}
  else if(action==='level')start(Number(el.dataset.level));
  else if(action==='continue'){if(save.suspended){try{const r=save.suspended;index=LEVELS.findIndex(l=>l.id===r.levelId);simulation=resumeAttempt(LEVELS[index],r);replay=undefined;save.practice=r.practice;screen='pause';render();scene.begin();resize();}catch{delete save.suspended;start(save.lastLevel);}}else{const i=unlocked().has(LEVELS[save.lastLevel].id)?save.lastLevel:0;start(i);}}
  else if(action==='equip'&&screen==='play'&&!replay&&simulation?.state.silk?.hasTorch)input.down('KeyE',false,performance.now());
  else if(action==='resume')resume();
  else if(action==='restart')start(index,replay);
  else if(action==='practice-restart'){save.practice=true;persist();start(index);}
  else if(action==='next'){const next=nextLevel(LEVELS[index].id);if(next)start(LEVELS.findIndex(l=>l.id===next));}
  else if(action==='pause')pause();
  else if(action==='hint'){checkpoint();input.clear();screen='hint';render();}
  else if(action==='reset'){save.timed={};save.training={};save.lastLevel=0;delete save.suspended;persist();start(0);}
  else if(action==='export'&&simulation){const blob=new Blob([JSON.stringify(simulation.exportReplay(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`emerald-hollows-${LEVELS[index].id}-replay.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  else if(action==='replay'){
    const i=Number(el.dataset.level),level=LEVELS[i];
    const variant=el.dataset.variant;
    const suffix=variant&&Object.hasOwn(replayChoices[level.id]??{},variant)?'-'+variant:'';
    const request=new AbortController();
    loadingReplay=request;
    render();
    try{
      const response=await fetch(`${import.meta.env.BASE_URL}replays/${level.id}${suffix}.json`,{signal:request.signal});
      if(!response.ok)throw new Error('Download');
      const solution=await response.json() as Replay;
      if(loadingReplay!==request||screen!=='levels')return;
      if(solution.levelId!==level.id||solution.rulesVersion!==rulesFor(level)||solution.levelHash!==levelHash(level))throw new Error('Version');
      start(i,solution);
    }catch{
      if(loadingReplay===request)notice('Die aufgezeichnete Lösung konnte nicht geladen werden.');
    }finally{
      if(loadingReplay===request){loadingReplay=undefined;render();}
    }
  }else if(action==='ranking'){checkpoint();input.clear();screen='ranking';void loadRanking();}else if(['home','levels','settings','help','new','profile','credits'].includes(action??'')){checkpoint();input.clear();recoveryCode='';screen=action!;render();}
});
ui.addEventListener('click',async event=>{
  const button=(event.target as HTMLElement).closest<HTMLButtonElement>('button[data-action]');if(!button)return;
  const action=button.dataset.action;
  try{
    if(action==='save-name'||action==='create-profile'){
      const name=normalizeName(document.querySelector<HTMLInputElement>('#nickname')!.value);
      if(!validName(name))throw new Error('Bitte 2–24 Zeichen verwenden: Buchstaben, Zahlen, Leerzeichen, _ oder -.');
      if(action==='create-profile'){
        button.disabled=true;const result=await online.request('/profiles',{nickname:name});setProfile(save,{id:result.id,token:result.token});recoveryCode=`${result.id}.${result.token}`;online.message='Online-Profil angelegt. Sichere jetzt deinen geheimen Code.';
      }else if(save.profile){await online.request('/profile',{nickname:name},save.profile);}
      save.nickname=name;persist();render();
    }else if(action==='show-code'&&save.profile){recoveryCode=`${save.profile.id}.${save.profile.token}`;render();}
    else if(action==='download-code'&&save.profile){download('emerald-hollows-profil-privat.json',JSON.stringify({game:'Lathmar: Emerald Hollows',nickname:save.nickname,recoveryCode:`${save.profile.id}.${save.profile.token}`},null,2));}
    else if(action==='save-export')download('emerald-hollows-spielstand.json',exportSave(save));
    else if(action==='sync'){button.disabled=true;await sync();}
    else if(action==='recover'){
      const code=document.querySelector<HTMLInputElement>('#recovery')!.value.trim();
      const match=/^([0-9a-f-]{36})\.([0-9a-f]{64})$/.exec(code);if(!match)throw new Error('Bitte den vollständigen Wiederherstellungscode einsetzen.');
      button.disabled=true;const profile={id:match[1],token:match[2]};const restored=await online.request('/profile',undefined,profile);
      setProfile(save,profile);
      recoveryCode='';
      save.nickname=restored.nickname;
      for(const r of restored.archivedRecords??[])if(!save.timed[r.level_id])save.timed[r.level_id]={ticks:r.ticks,points:r.points,score:r.score,levelHash:r.level_hash};
      for(const r of restored.records)recordWin(save,r.level_id,r.ticks,r.points,false,r.score??r.points);
      if(await persist())online.message='Profil und bestätigte Bestzeiten wiederhergestellt.';
      render();
    }
  }catch(error){notice(error instanceof Error?error.message:'Die Aktion konnte nicht abgeschlossen werden.');button.disabled=false;}
});
ui.addEventListener('change',async event=>{
  const el=event.target as HTMLInputElement;
  if(el.id==='language'&&(el.value==='de'||el.value==='en')){save.language=el.value;persist();render();}
  if(el.id==='ranking-level'){rankingLevel=Number(el.value);void loadRanking();}
  if(el.id==='practice'){save.practice=el.checked;persist();render();}
  if(el.id==='save-import'&&el.files?.[0]){
    try{
      if(el.files[0].size>2_000_000)throw new Error('Die Sicherungsdatei ist zu groß.');
      const imported=importProgress(await el.files[0].text(),save);
      Object.assign(save,imported);
      simulation=undefined;
      if(await persist())notice('Persönliche Erfolge importiert. Öffentliche Rekorde wurden nicht verändert.');
      render();
    }catch{
      el.value='';
      notice('Die Sicherung ist beschädigt oder stammt aus einer unbekannten Version. Dein Spielstand bleibt erhalten.');
    }
  }
});
ui.addEventListener('input',event=>{const el=event.target as HTMLInputElement;const key=el.dataset.volume;if(key==='music'||key==='sfx'){save[key]=Number(el.value);scene.applyVolumes();persist();}});
window.addEventListener('keydown',event=>{
  if(['INPUT','SELECT','TEXTAREA'].includes((event.target as HTMLElement).tagName))return;
  if(event.code==='Escape'){event.preventDefault();if(screen==='play')pause();else if(['pause','hint'].includes(screen))resume();return;}
  if(event.code==='KeyR'&&['play','pause','dead'].includes(screen)){event.preventDefault();start(index,replay);return;}
  if(screen!=='play'||replay)return;
  if(event.code==='KeyE'&&simulation?.state.silk?.hasTorch){event.preventDefault();input.down(event.code,event.repeat,performance.now());return;}
  if(['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','KeyW','KeyA','KeyS','KeyD','Space'].includes(event.code)){event.preventDefault();input.down(event.code,event.repeat,performance.now());}
});
window.addEventListener('keyup',event=>input.up(event.code));
window.addEventListener('blur',()=>{input.clear();pause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){input.clear();pause();}});
window.addEventListener('storage',event=>{
  if(session&&(event.key===SAVE_KEY||event.key===null)&&!session.isCurrent())saveConflict();
});
window.addEventListener('pagehide',checkpoint);
window.addEventListener('game-interrupt',pause);
window.addEventListener('orientationchange',()=>{pause();input.clear();});
window.addEventListener('online',()=>{void sync();});
window.addEventListener('beforeunload',()=>{checkpoint();game.destroy(true);},{once:true});
void online.configure().then(()=>{void sync();if(screen==='profile')render();});
void registerOffline(notice);
render();
