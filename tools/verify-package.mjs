import {readFile,readdir,writeFile} from 'node:fs/promises';
import {unzipSync} from 'fflate';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const checksum=b=>createHash('sha256').update(b).digest('hex');
const results=[];
const {version}=JSON.parse(await readFile('package.json','utf8'));
for(const kind of ['web','source']){
  const name=`emerald-hollows-${version}-${kind}.zip`;
  const raw=await readFile('release/'+name),zip=unzipSync(raw),keys=Object.keys(zip);
  assert(keys.every(k=>!k.startsWith('/')&&!k.includes('..')&&!k.includes('node_modules')&&!k.includes('.env')&&!k.includes('/private/')&&!k.includes('.wrangler')&&!k.includes('.dev.vars')));
  const prefix=kind==='web'?'web/':'public/';
  for(const file of await readdir('public/assets'))assert.equal(checksum(zip[prefix+'assets/'+file]),checksum(await readFile('public/assets/'+file)));
  assert(zip[prefix+'replays/10-crush.json']);assert(zip[prefix+'replays/18-shortcut.json']);assert(zip[prefix+'replays/24-east.json']);assert(zip[prefix+'replays/25-discovery.json']);
  assert(zip['docs/RULES.md']);assert(zip['docs/PRUEFBERICHT-0.11.md']);assert(zip['artifacts/beetle-revision-verification.json']);assert(zip['artifacts/browser-production-v011.json']);
  for(const name of await readdir('public/replays'))assert.equal(checksum(zip[prefix+'replays/'+name]),checksum(await readFile('public/replays/'+name)));
  for(const report of ['campaign-v012-verification.json','campaign-v012-phases.json','campaign-v012-checks.json'])assert(zip['artifacts/'+report]);
  assert(zip['docs/PRUEFBERICHT-0.12.md']);
  assert(zip['docs/KAPITEL-6-GIFTIGE-TIEFEN.md']);
  assert(zip['artifacts/hydrology-verification.json']);assert(zip['artifacts/root-verification.json']);assert(zip['artifacts/root-browser-verification.json']);
  for(const file of ['hydrology-revision-verification.json','hydrology-revision-bypasses.json','browser-hydrology-revision.json','hydrology-bypass-search.json']) assert(zip['artifacts/'+file],file);
  for(const doc of ['CREDITS.md','REGELN.md','LEVELS-UND-LOESUNGEN.md','MEDIEN.md','PRUEFBERICHT.md','PHASER-LICENSE.txt','EVENTEMITTER3-LICENSE.txt'])assert(zip['docs/'+doc]);
  if(kind==='web'){assert(zip['Start-Emerald-Hollows.cmd']);assert.equal(checksum(zip['serve.mjs']),checksum(await readFile('tools/serve.mjs')));assert(zip['web/index.html']);}
  else{assert(zip['src/core/simulation.ts']);assert(zip['tests/simulation.test.ts']);assert(zip['package-lock.json']);}
  const sums=await readFile('release/SHA256SUMS.txt','utf8');assert(sums.includes(checksum(raw)+'  '+name));
  results.push({package:name,status:'PASS',files:keys.length,bytes:raw.length,sha256:checksum(raw)});
}
await writeFile('release/package-verification.json',JSON.stringify({checkedAt:new Date().toISOString(),results},null,2)+'\n');
console.log(JSON.stringify(results,null,2));
