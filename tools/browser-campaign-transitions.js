// playwright-cli run-code --filename tools/browser-campaign-transitions.js on local Vite.
async page=>{
 const origin=new URL(page.url()).origin;if(!['127.0.0.1','localhost'].includes(new URL(origin).hostname))throw Error('Local test only');
 const reports=[];
 for(const [device,language,viewport] of [['desktop','de',{width:1280,height:800}],['touch','en',{width:390,height:844}]]){
  const context=await page.context().browser().newContext({viewport,hasTouch:device==='touch',isMobile:device==='touch',serviceWorkers:'block'});
  try{
   await context.route('**/*',r=>{const q=r.request(),u=new URL(q.url());if(u.origin!==origin||!['GET','HEAD'].includes(q.method()))return r.abort();if(u.pathname.endsWith('/online.json'))return r.fulfill({json:{apiBase:''}});return r.continue();});
   const tab=await context.newPage(),errors=[];tab.on('pageerror',e=>errors.push(e.message));
   await tab.addInitScript(()=>{const seed=sessionStorage.getItem('campaign-test-seed');if(seed){localStorage.setItem('emerald-hollows.save.v2',seed);sessionStorage.removeItem('campaign-test-seed');}});
   const press=async l=>device==='touch'?l.tap():l.click(),ready=tab.locator('[data-action="continue"]:enabled'),card=id=>tab.locator('.level-card').nth(id-1);
   await tab.goto(origin);await ready.waitFor();await press(tab.locator('[data-action="levels"]'));
   if(await tab.locator('.level-card').count()!==100||await tab.locator('.chapter-heading').count()!==10)throw Error('Missing caves/chapters');
   if(!await card(1).locator('[data-action="level"]').isEnabled()||!await card(2).locator('[data-action="level"]').isDisabled())throw Error('Fresh profile unlock');
   const transitions=[];
   for(const id of [10,20,30,40,50,60,70,80,90,100]){
    await tab.evaluate(async({id,language})=>{
     const {LEVELS}=await import('/src/levels.ts'),{defaultSave,serializeSave}=await import('/src/storage.ts'),{levelHash}=await import('/src/core/simulation.ts');
     const s=defaultSave();s.language=language;s.practice=false;s.music=0;s.sfx=0;
     for(const l of LEVELS.slice(0,id-1))s.timed[l.id]={ticks:100,points:l.quota,levelHash:levelHash(l)};
     sessionStorage.setItem('campaign-test-seed',serializeSave(s));
    },{id,language});
    await tab.reload();await ready.waitFor();await press(tab.locator('[data-action="levels"]'));
    if(!await card(id).locator('[data-action="level"]').isEnabled()||id<100&&!await card(id+1).locator('[data-action="level"]').isDisabled())throw Error('Pre-win unlock '+id);
    await tab.evaluate(async id=>{
     const resource=performance.getEntriesByType('resource').find(r=>r.name.includes('/src/scene.ts')),{CaveScene}=await import(resource.name);
     const proof=await(await fetch('/replays/'+String(id).padStart(2,'0')+'.json')).json();
     const qa=window.campaignQA={frames:proof.inputs.slice(),expectedHash:proof.expectedHash};
     const begin=CaveScene.prototype.begin;
     CaveScene.prototype.begin=function(){begin.call(this);qa.scene=this;this.bridge.input=()=>qa.frames.shift()??{};const advance=this.clock.advance.bind(this.clock);this.clock.advance=(delta,step)=>advance(Math.min(1600,delta*50),step);};
    },id);
    await press(card(id).locator('[data-action="level"]'));
    const dialog=tab.getByRole('dialog');await press(dialog.locator('[data-action="resume"]'));
    await dialog.locator('[data-action="export"]').waitFor({timeout:45000});
    const result=await tab.evaluate(async id=>{
     const {hash}=await import('/src/core/simulation.ts'),{parseSave}=await import('/src/storage.ts');const s=window.campaignQA.scene.bridge.simulation().state;
     const save=parseSave(localStorage.getItem('emerald-hollows.save.v2'),true),record=save.timed[String(id).padStart(2,'0')];
     return {id,status:s.status,practice:s.practice,hashMatches:hash(s)===window.campaignQA.expectedHash,recordedTicks:record?.ticks,ticks:s.tick,overflow:document.documentElement.scrollWidth>innerWidth+1};
    },id);
    if(result.status!=='won'||result.practice||!result.hashMatches||result.recordedTicks!==result.ticks||result.overflow)throw Error('Win '+JSON.stringify(result));
    if(id===100){if(await dialog.locator('[data-action="next"]').count()||!await dialog.locator('[data-action="credits"]').isVisible())throw Error('Final ending');}
    else{
     await press(dialog.locator('[data-action="next"]'));
     const next=await tab.evaluate(()=>window.campaignQA.scene.bridge.simulation().level.id);
     if(Number(next)!==id+1)throw Error('Wrong successor '+id+' → '+next);
     if(id===80){const label=await tab.locator('.hud .eyebrow').first().innerText();if(label!==(language==='de'?'DIE GEBROCHENEN WEGE':'THE BROKEN WAYS'))throw Error('Wrong IX HUD '+label);}
     result.next=next;
    }
    await tab.reload();await ready.waitFor();await press(tab.locator('[data-action="levels"]'));
    if(id<100&&!await card(id+1).locator('[data-action="level"]').isEnabled())throw Error('Unlock lost after reload '+id);
    if(id<90&&!await card(id+2).locator('[data-action="level"]').isDisabled())throw Error('Skipped cave '+id);
    transitions.push({...result,persistedUnlock:true});
   }
   if(errors.length)throw Error(errors.join(';'));reports.push({device,language,registeredCaves:100,chapterHeadings:10,transitions,errors});
  }finally{await context.close();}
 }
 return {automated:true,physicalPhone:false,reports};
}
