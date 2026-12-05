async(page)=>{
 const context=await page.context().browser().newContext({viewport:{width:1280,height:800}}),tab=await context.newPage();
 const errors=[],uploads=[],rankingRequests=new Map();let configRequests=0;
 tab.on('pageerror',e=>errors.push(String(e)));
 await context.route('**/online.json',route=>{configRequests++;return route.fulfill({json:{apiBase:'http://127.0.0.1:4192'}});});
 await context.route('**/runs',route=>{const body=route.request().postDataJSON();uploads.push(body);return route.fulfill({status:201,json:{id:body.id}});});
 await context.route('**/runs/*/verify',route=>route.fulfill({json:{status:'confirmed'}}));
 await context.route('**/leaderboard/*',route=>{rankingRequests.set(new URL(route.request().url()).pathname.split('/').pop(),route);});
 try{
  await tab.goto('http://127.0.0.1:4192/');
  await tab.locator('[data-action="continue"]:not(:disabled)').waitFor();
  await tab.evaluate(async()=>{await navigator.serviceWorker.ready;});
  // Read an immutable real proof. No public profile, API or existing browser data.
  const proof=await tab.evaluate(async()=>await(await fetch('./replays/01.json')).json());
  const seed={version:2,language:'en',lastLevel:0,practice:false,timed:{'01':{ticks:36,points:8,score:8,levelHash:proof.levelHash}},training:{},music:0,sfx:0,nickname:'Saved miner',
   profile:{id:'11111111-1111-4111-8111-111111111111',token:'a'.repeat(64)},
   pending:[{id:'22222222-2222-4222-8222-222222222222',replay:proof,status:'pending'}],branchProgress:{}};
  await tab.addInitScript(save=>{if(!navigator.onLine&&!sessionStorage.getItem('offline-test-seed')){localStorage.setItem('emerald-hollows.save.v2',JSON.stringify(save));sessionStorage.setItem('offline-test-seed','1');}},seed);
  await context.setOffline(true);await tab.reload();
  await tab.locator('[data-action="continue"]:not(:disabled)').waitFor();
  const waiting=await tab.evaluate(()=>{const raw=JSON.parse(localStorage.getItem('emerald-hollows.save.v2'));return raw.data??raw;});
  if(waiting.pending[0].status!=='pending'||uploads.length)throw Error('Offline proof changed');
  await context.setOffline(false);
  await tab.waitForFunction(()=>{const raw=JSON.parse(localStorage.getItem('emerald-hollows.save.v2'));return raw.data?.pending[0]?.status==='confirmed';},{},{timeout:15000});
  const restored=await tab.evaluate(()=>JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data);
  if(uploads.length!==1||JSON.stringify(uploads[0].replay)!==JSON.stringify(proof))throw Error('Reconnect did not upload the exact saved proof');
  for(const key of ['profile','timed','training','nickname'])if(JSON.stringify(restored[key])!==JSON.stringify(seed[key]))throw Error('Reconnect changed '+key);
  await tab.locator('[data-action="continue"]').click();
  await tab.getByRole('button',{name:'Enter cave',exact:true}).click();
  await tab.keyboard.press('ArrowRight');
  await tab.waitForFunction(()=>JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data.suspended?.inputs.length>=10);
  await tab.getByRole('button',{name:'Pause',exact:true}).click();
  const before=await tab.evaluate(()=>JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data.suspended.expectedHash);
  await tab.reload();await tab.locator('[data-action="continue"]:not(:disabled)').waitFor();
  await tab.locator('[data-action="continue"]').click();
  await tab.getByRole('dialog',{name:'Pause',exact:true}).waitFor();
  const after=await tab.evaluate(()=>JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data.suspended.expectedHash);
  if(before!==after)throw Error('Reload changed the suspended attempt');
  await tab.getByRole('dialog').locator('[data-action="levels"]').click();
  await tab.locator('[data-action="home"]').click();
  await tab.getByRole('button',{name:'Best times',exact:true}).click();
  let deadline=Date.now()+10000;
  while(!rankingRequests.has('01')){if(Date.now()>deadline)throw Error('No cave 01 ranking request');await tab.waitForTimeout(10);}
  await tab.locator('#ranking-level').selectOption('1');
  deadline=Date.now()+10000;
  while(!rankingRequests.has('02')){if(Date.now()>deadline)throw Error('No cave 02 ranking request');await tab.waitForTimeout(10);}
  await rankingRequests.get('02').fulfill({json:{entries:[{nickname:'Cave02 miner',ticks:30,points:10,score:10,rank:1}]}});
  await tab.locator('.ranking').getByText('Cave02 miner',{exact:true}).waitFor();
  await rankingRequests.get('01').fulfill({json:{entries:[{nickname:'Cave01 miner',ticks:20,points:8,score:8,rank:1}]}});
  await tab.waitForLoadState('networkidle');
  const table=await tab.locator('.ranking').innerText();
  if(!table.includes('Cave02 miner')||table.includes('Cave01 miner')||await tab.locator('#ranking-level').inputValue()!=='1')throw Error('Stale leaderboard replaced the selected cave');
  if(errors.length)throw Error(errors.join('\n'));
  return {status:'PASS',configRequests,uploads:uploads.length,checks:['production offline launch','automatic reconnect','exact queued proof upload','unchanged profile and records','checkpoint and exact pause/reload','out-of-order leaderboard responses'],errors,publicApiContacted:false};
 }finally{await context.setOffline(false);await context.close();}
}
