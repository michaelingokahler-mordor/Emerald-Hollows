// Run with playwright-cli run-code --filename tools/browser-magic.js on the local Vite origin.
async page => {
  const origin=new URL(page.url()).origin;
  if(!['localhost','127.0.0.1'].includes(new URL(origin).hostname))throw Error('Local browser verification only');
  const results=[];
  for(const [device,language,viewport]of [['desktop','de',{width:1280,height:800}],['touch','en',{width:390,height:844}]]){
    const mobile=device==='touch';
    const context=await page.context().browser().newContext({viewport,hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?2:1,serviceWorkers:'block'});
    try{
      await context.route('**/*',route=>{
        const request=route.request(),url=new URL(request.url());
        if(url.origin!==origin||!['GET','HEAD'].includes(request.method()))return route.abort();
        if(url.pathname.endsWith('/online.json'))return route.fulfill({json:{apiBase:''}});
        return route.continue();
      });
      const tab=await context.newPage(),errors=[];
      tab.on('pageerror',error=>errors.push(error.message));
      await tab.addInitScript(()=>{
        const seed=sessionStorage.getItem('runes-browser-seed');
        if(seed){localStorage.setItem('emerald-hollows.save.v2',seed);sessionStorage.removeItem('runes-browser-seed');}
      });
      await tab.goto(origin);
      const ready=tab.locator('[data-action="continue"]:enabled');
      await ready.waitFor();
      const press=async locator=>mobile?locator.tap():locator.click();
      const seed=async last=>{
        await tab.evaluate(async ({last,language})=>{
          const {LEVELS}=await import('/src/levels.ts');
          const {defaultSave,serializeSave}=await import('/src/storage.ts');
          const {levelHash}=await import('/src/core/simulation.ts');
          const save=defaultSave();save.language=language;save.music=0;save.sfx=0;
          for(const l of LEVELS.slice(0,last))save.training[l.id]={ticks:100,points:l.quota,levelHash:levelHash(l)};
          sessionStorage.setItem('runes-browser-seed',serializeSave(save));
        },{last,language});
        await tab.reload();await ready.waitFor();await press(tab.locator('[data-action="levels"]').first());
      };
      await seed(70);
      const card=id=>tab.locator('.level-card').nth(id-1);
      if(await tab.locator('.level-card').count()<80||!await card(71).locator('[data-action="level"]').isEnabled()||!await card(72).locator('[data-action="level"]').isDisabled())throw Error('Unlock after70 '+JSON.stringify([await tab.locator('.level-card').count(),await card(71).locator('[data-action="level"]').isEnabled(),await card(72).locator('[data-action="level"]').isDisabled()]));
      await seed(79);
      const heading=language==='de'?'VIII · Die Runengalerien':'VIII · The Rune Galleries';
      if(!await tab.getByRole('heading',{name:heading,exact:true}).isVisible())await tab.getByRole('heading',{name:heading,exact:true}).scrollIntoViewIfNeeded();
      const before=await tab.evaluate(()=>localStorage.getItem('emerald-hollows.save.v2'));
      await tab.evaluate(async()=>{
        const source=performance.getEntriesByType('resource').find(r=>r.name.includes('/src/scene.ts'));
        const {CaveScene}=await import(source.name),render=CaveScene.prototype.renderState;
        const qa=window.runeQA={hold:false,capture:null,seen:{},captured:false};
        CaveScene.prototype.renderState=function(state,alpha){
          render.call(this,state,alpha);
          if(!state.magic)return;
          if(qa.scene!==this){
            qa.scene=this;
            const advance=this.clock.advance.bind(this.clock);
            this.clock.advance=(delta,step)=>{
              if(qa.budget!==undefined){if(!qa.budget)return 1;qa.budget--;return advance(100,step);}
              return qa.hold?1:advance(100,step);
            };
          }
          const level=this.bridge.simulation().level;
          if(this.magic?.ink.visible){
            for(const group of level.magic.groups){
              const start=state.magic.groups[group.id].startedAt;
              qa.seen[start===undefined?'sleeping':state.tick<start+group.durationTicks?'active':'spent']=true;
            }
          }
          const captureHere=level.id==='80'?state.player.x===11&&state.player.y===15:['71','76'].includes(level.id)&&state.magic.converted>0;
          if(!qa.captured&&captureHere&&this.bridge.active()){
            qa.captured=true;qa.hold=true;qa.capture=level.id;
          }
        };
      });
      const runs=[];
      for(let id=71;id<=80;id++){
        const choices=await card(id).locator('[data-action="replay"]').evaluateAll(buttons=>buttons.map(button=>button.dataset.variant||'main'));
        for(const variant of choices){
          await tab.evaluate(()=>Object.assign(window.runeQA,{hold:false,capture:null,captured:false}));
          await press(card(id).locator('[data-action="replay"]'+(variant==='main'?':not([data-variant])':'[data-variant="'+variant+'"]')));
          const dialog=tab.getByRole('dialog');
          await press(dialog.locator('[data-action="reveal-hint"]'));
          const expected=await tab.evaluate(async({id,language})=>{const{LEVELS}=await import('/src/levels.ts');const l=LEVELS.find(l=>l.id===String(id));return language==='de'?l.hint:l.english.hint;},{id,language});
          if(await dialog.locator('#optional-hint').innerText()!==expected)throw Error('Hint '+id+' '+language);
          await press(dialog.locator('[data-action="resume"]'));
          await tab.waitForFunction(()=>window.runeQA.capture||window.runeQA.scene?.bridge.simulation().state.status!=='playing',null,{timeout:45000});
          if(await tab.evaluate(()=>window.runeQA.capture)){
            // Let the camera finish framing the captured work station.
            await tab.waitForTimeout(250);
            if(['71','80'].includes(String(id))){
              const framed=await tab.evaluate(()=>{
                const scene=window.runeQA.scene,room=scene.activeView,view=scene.cameras.main.worldView;
                return !!room&&view.contains(room.x*64,room.y*64)&&view.contains((room.x+room.width)*64,(room.y+room.height)*64);
              });
              if(!framed)throw Error('Rune work station outside viewport '+device+' '+id);
            }
            if(variant==='main')await tab.screenshot({path:'output/playwright/runes-'+device+'-'+id+'.png'});
            await tab.evaluate(()=>{window.runeQA.capture=null;window.runeQA.hold=false;});
          }
          await dialog.locator('[data-action="export"]').waitFor({timeout:45000});
          const result=await tab.evaluate(()=>{
            const sim=window.runeQA.scene.bridge.simulation();
            return {status:sim.state.status,ticks:sim.state.tick,converted:sim.state.magic.converted,lost:sim.state.magic.lost,
              labels:window.runeQA.scene.magic.labels.map(label=>label.text.text),overflow:document.documentElement.scrollWidth>innerWidth+1};
          });
          if(result.status!=='won'||result.overflow||!result.labels.length)throw Error('Rendered replay '+id+' '+variant+JSON.stringify(result));
          runs.push({id,variant,...result});
          await press(dialog.locator('[data-action="levels"]'));
        }
      }
      if(await tab.evaluate(()=>localStorage.getItem('emerald-hollows.save.v2'))!==before)throw Error('Replay viewing changed profile');
      const seen=await tab.evaluate(()=>window.runeQA.seen);
      if(!seen.sleeping||!seen.active||!seen.spent)throw Error('Missing rendered wall state '+JSON.stringify(seen));
      if(errors.length)throw Error('Page errors '+errors.join(';'));
      results.push({device,language,viewport,unlocks:true,replayProfileUnchanged:true,seen,runs,errors});
    }finally{await context.close();}
  }
  return {physicalPhoneTest:false,results};
}
