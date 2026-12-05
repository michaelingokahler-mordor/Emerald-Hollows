// Apply only chapter-ten registration edits to the CURRENT checkout. Used to
// merge with concurrent chapter authors without replacing their source files.
import {readFileSync,writeFileSync} from 'node:fs';
const changes=[];
function edit(path,fn){const before=readFileSync(path,'utf8'),after=fn(before);if(before!==after)changes.push({path,before,after});}
function replaceOnce(s,from,to){if(!s.includes(from))throw Error('Missing integration anchor: '+from);return s.replace(from,to);}
edit('src/levels.ts',s=>{
  if(!s.includes("from './chapter-ten'"))s="import {HEART_CAVES} from './chapter-ten';\n"+s;
  const start=s.indexOf('export const LEVELS =');if(start<0)throw Error('Missing level catalogue');
  const tail=s.slice(start);if(tail.includes('HEART_CAVES'))return s.includes('.sort((a,b)=>Number(a.id)-Number(b.id))')?s:s.replace(/(\.concat\([^;]+HEART_CAVES[^;]*\))(;)/,'$1.sort((a,b)=>Number(a.id)-Number(b.id))$2');
  const match=tail.match(/\.concat\(([^;]+)\);/);if(!match)throw Error('Missing chapter concat');
  return s.slice(0,start)+tail.replace(match[0],'.concat('+match[1]+',HEART_CAVES).sort((a,b)=>Number(a.id)-Number(b.id));');
});
edit('src/replay-choices.ts',s=>s.includes('HEART_REPLAY_CHOICES')?s:
  "import {HEART_REPLAY_CHOICES} from './heart-replay-choices';\n"+replaceOnce(s,'Record<string,Record<string,[string,string]>>={','Record<string,Record<string,[string,string]>>={\n  ...HEART_REPLAY_CHOICES,'));
edit('src/campaign.ts',s=>s.includes('Number(next)!==Number(id)+1')?s:replaceOnce(s,
  'return index<0?undefined:campaign.main[index+1];',
  "const next=index<0?undefined:campaign.main[index+1];\n  // Do not skip an unfinished numeric chapter during parallel development.\n  return next&&/^\\d+$/.test(id)&&/^\\d+$/.test(next)&&Number(next)!==Number(id)+1?undefined:next;"));
edit('src/main.ts',s=>{
  if(!s.includes("import './heart-ui.css'"))s="import './heart-ui.css';\n"+s;
  if(!s.includes("Number(l.id)>=91?'DAS HERZ DES BERGES'"))s=replaceOnce(s,"save.practice?'ÜBUNG OHNE ZEITLIMIT':","save.practice?'ÜBUNG OHNE ZEITLIMIT':Number(l.id)>=91?'DAS HERZ DES BERGES':");
  if(!s.includes('Number(l.id)>=91?"X · Das Herz des Berges"'))s=replaceOnce(s,'${i===0?"I · Die alte Mine"','${Number(l.id)>=91?"X · Das Herz des Berges":i===0?"I · Die alte Mine"');
  return s.replace('/ KAPITEL I–VIII','/ KAPITEL I–X').replace('/ KAPITEL I–IX','/ KAPITEL I–X');
});
edit('src/i18n.ts',s=>s.includes("'DAS HERZ DES BERGES'")?s:replaceOnce(s,'const english:Record<string,string>={',
  "const english:Record<string,string>={\n 'DAS HERZ DES BERGES':'THE HEART OF THE MOUNTAIN','X · Das Herz des Berges':'X · The Heart of the Mountain','/ KAPITEL I–X':'/ CHAPTERS I–X',\n"));
edit('package.json',s=>{const p=JSON.parse(s);p.scripts['verify:heart']='tsx tools/verify-heart.ts';if(!p.scripts['verify:levels'].includes('verify-heart.ts'))p.scripts['verify:levels']+=' && tsx tools/verify-heart.ts';return JSON.stringify(p,null,2)+'\n';});
for(const c of changes)if(readFileSync(c.path,'utf8')!==c.before)throw Error('Concurrent edit; retry: '+c.path);
for(const c of changes){writeFileSync(c.path,c.after);console.log('Integrated chapter ten: '+c.path);}
