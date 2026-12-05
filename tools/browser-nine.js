// playwright-cli -s=nine run-code --filename tools/browser-nine.js
async page => {
 const origin=new URL(page.url()).origin;
 if(!['localhost','127.0.0.1'].includes(new URL(origin).hostname))throw Error('Local verification only');
 const results=[];
 for(const [device,language,viewport] of [['desktop','de',{width:1280,height:800}],['touch','en',{width:390,height:844}]]){
  const mobile=device==='touch',context=await page.context().browser().newContext({viewport,hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?2:1,serviceWorkers:'block'});
  try{
   await context.route('**/*',route=>{const r=route.request(),u=new URL(r.url());if(u.origin!==origin||!['GET','HEAD'].includes(r.method()))return route.abort();if(u.pathname.endsWith('/online.json'))return route.fulfill({json:{apiBase:''}});return route.continue();});
   const tab=await context.newPage(),errors=[];tab.on('pageerror',e=>errors.push(e.message));
   await tab.addInitScript(()=>{const seed=sessionStorage.getItem('nine-test-seed');if(seed){localStorage.setItem('emerald-hollows.save.v2',seed);sessionStorage.removeItem('nine-test-seed');}});
   await tab.goto(origin);const ready=tab.locator('[data-action="continue"]:enabled');await ready.waitFor();
   const press=async l=>mobile?l.tap():l.click();
   const seed=async last=>{
    await tab.evaluate(async({last,language})=>{const {LEVELS}=await import('/src/levels.ts'),{defaultSave,serializeSave}=await import('/src/storage.ts'),{levelHash}=await import('/src/core/simulation.ts');const s=defaultSave();s.language=language;s.music=0;s.sfx=0;for(const l of LEVELS.slice(0,last))s.training[l.id]={ticks:100,points:l.quota,levelHash:levelHash(l)};sessionStorage.setItem('nine-test-seed',serializeSave(s));},{last,language});
    await tab.reload();await ready.waitFor();await press(tab.locator('[data-action="levels"]').first());
   };
   const card=id=>tab.locator('.level-card').nth(id-1);
   await seed(80);
   if(await tab.locator('.level-card').count()<90||!await card(81).locator('[data-action="level"]').isEnabled()||!await card(82).locator('[data-action="level"]').isDisabled())throw Error('Unlock 80 → 81');
   await seed(89);
   const heading=tab.getByRole('heading',{name:language==='de'?'IX · Die gebrochenen Wege':'IX · The Broken Ways',exact:true});await heading.scrollIntoViewIfNeeded();
   const before=await tab.evaluate(()=>localStorage.getItem('emerald-hollows.save.v2'));
   await tab.evaluate(async()=>{
    const source=performance.getEntriesByType('resource').find(r=>r.name.includes('/src/scene.ts'));
    const {CaveScene}=await import(source.name),render=CaveScene.prototype.renderState;
    const qa=window.nineQA={hold:false,captured:false};
    CaveScene.prototype.renderState=function(state,alpha){
     render.call(this,state,alpha);if(!state.sliders)return;
     if(qa.scene!==this){qa.scene=this;const advance=this.clock.advance.bind(this.clock);this.clock.advance=(delta,step)=>qa.hold?1:advance(Math.min(1600,delta*50),step);}
     if(!qa.captured&&state.tick>=5&&this.bridge.active()){qa.captured=true;qa.hold=true;qa.capture=true;}
    };
   });
   const runs=[];
   for(let id=81;id<=90;id++){
    const choices=await card(id).locator('[data-action="replay"]').evaluateAll(bs=>bs.map(b=>b.dataset.variant||'main'));
    for(const variant of choices){
     await tab.evaluate(()=>Object.assign(window.nineQA,{hold:false,capture:false,captured:false}));
     await press(card(id).locator('[data-action="replay"]'+(variant==='main'?':not([data-variant])':'[data-variant="'+variant+'"]')));
     const dialog=tab.getByRole('dialog');await press(dialog.locator('[data-action="reveal-hint"]'));
     const expected=await tab.evaluate(async({id,language})=>{const{LEVELS}=await import('/src/levels.ts');const l=LEVELS.find(l=>l.id===String(id));return language==='de'?l.hint:l.english.hint;},{id,language});
     if(await dialog.locator('#optional-hint').innerText()!==expected)throw Error('Hint '+id+' '+language);
     await press(dialog.locator('[data-action="resume"]'));
     await tab.waitForFunction(()=>window.nineQA.capture||window.nineQA.scene?.bridge.simulation().state.status!=='playing');
     if(await tab.evaluate(()=>window.nineQA.capture)){
      if(variant==='main'&&[81,87,90].includes(id))await tab.screenshot({path:'output/playwright/nine-'+device+'-'+id+'.png'});
      await tab.evaluate(()=>{window.nineQA.capture=false;window.nineQA.hold=false;});
     }
     await dialog.locator('[data-action="export"]').waitFor();
     const r=await tab.evaluate(()=>{const scene=window.nineQA.scene,s=scene.bridge.simulation().state;return {status:s.status,ticks:s.tick,barMoves:s.sliders.moves,labels:scene.sliders.bars.map(b=>b.label.text),stops:scene.sliders.stops.map(t=>t.text),overflow:document.documentElement.scrollWidth>innerWidth+1};});
     if(r.status!=='won'||r.overflow||!r.labels.length||r.stops.length!==r.labels.length*2)throw Error('Replay '+id+' '+variant+JSON.stringify(r));
     runs.push({id,variant,...r});await press(dialog.locator('[data-action="levels"]'));
    }
   }
   if(await tab.evaluate(()=>localStorage.getItem('emerald-hollows.save.v2'))!==before)throw Error('Replay changed profile');
   if(errors.length)throw Error(errors.join(';'));
   results.push({device,language,viewport,unlocks:true,replayProfileUnchanged:true,runs,errors});
  }finally{await context.close();}
 }
 return {physicalPhoneTest:false,results};
}
