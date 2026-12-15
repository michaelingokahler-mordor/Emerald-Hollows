// Playwright CLI run-code --filename tools/browser-roots.js on a local Vite origin.
async page => {
  const url = new URL(page.url());
  if (!['localhost','127.0.0.1'].includes(url.hostname)) throw Error('A local Vite origin is required');
  const reports = [];
  for (const [device, language, viewport] of [
    ['desktop','de',{width:1280,height:800}], ['touch','en',{width:390,height:844}]
  ]) {
    if(url.searchParams.has('device') && url.searchParams.get('device')!==device) continue;
    const mobile=device==='touch';
    const context=await page.context().browser().newContext({viewport,hasTouch:mobile,isMobile:mobile,
      deviceScaleFactor:mobile?2:1,serviceWorkers:'block'});
    try {
      const tab=await context.newPage(), errors=[];
      tab.on('pageerror',e=>errors.push(e.message));
      await context.route('**/*', route=>{
        const request=route.request(), target=new URL(request.url());
        if(target.origin!==url.origin || !['HEAD','GET'].includes(request.method()))return route.abort();
        if(target.pathname.endsWith('/online.json'))return route.fulfill({json:{apiBase:''}});
        return route.continue();
      });
      await tab.goto(url.origin);
      const ready=tab.locator('[data-action="continue"]:enabled');
      const select=tab.locator('[data-action="levels"]').first();
      const press=async button=>mobile?button.tap():button.click();
      const card=id=>tab.locator('.level-card').nth(id-1);
      const explore=id=>card(id).locator('[data-action="level"]');
      await tab.addInitScript(()=>{
        const seed=sessionStorage.getItem('roots-browser-seed');
        if(seed){localStorage.setItem('emerald-hollows.save.v2',seed);sessionStorage.removeItem('roots-browser-seed');}
      });
      async function seedThrough(last){
        await tab.evaluate(async ({last,language})=>{
          const {LEVELS}=await import('/src/levels.ts');
          const {serializeSave,defaultSave}=await import('/src/storage.ts');
          const {levelHash}=await import('/src/core/simulation.ts');
          const save=defaultSave();
          save.language=language;save.music=0;save.sfx=0;
          for(const l of LEVELS.slice(0,last))save.training[l.id]={ticks:100,points:l.quota,levelHash:levelHash(l)};
          sessionStorage.setItem('roots-browser-seed',serializeSave(save));
        },{last,language});
        await tab.reload();await ready.waitFor();await press(select);
      }
      await ready.waitFor();
      await seedThrough(60);
      const campaignSize=await tab.locator('.level-card').count();
      if(campaignSize<70 || !await explore(61).isEnabled() || !await explore(62).isDisabled())throw Error('Unlock after cave 60: '+JSON.stringify([campaignSize,await explore(61).isEnabled(),await explore(62).isEnabled()]));
      await seedThrough(69);
      const expectedHeading=language==='de'?'VII · Die Wurzelkammern':'VII · The Root Chambers';
      if(await tab.locator('.chapter-heading').nth(6).innerText()!==expectedHeading)throw Error('Chapter title');
      const progress=()=>tab.evaluate(()=>localStorage.getItem('emerald-hollows.save.v2'));
      const initial=await progress();
      await tab.evaluate(async ()=>{
        const source=performance.getEntriesByType('resource').find(r=>r.name.includes('/src/scene.ts'));
        const {CaveScene}=await import(source.name);
        const render=CaveScene.prototype.renderState;
        const qa=window.rootQA={hold:false,record:false,seen:{},views:[],pending:null};
        CaveScene.prototype.renderState=function(s,alpha){
          render.call(this,s,alpha);
          if(!s.roots)return;
          if(qa.scene!==this){
            qa.scene=this;
            const advance=this.clock.advance.bind(this.clock);
            this.clock.advance=(delta,step)=>{
              if(qa.budget!==undefined){
                if(qa.budget===0)return 1;
                qa.budget--;
                return advance(100,step);
              }
              return qa.hold?1:advance(Math.min(qa.record?100:1600,delta*60),step);
            };
          }
          if(!qa.record || !this.bridge.active() || s.status!=='playing')return;
          const area=this.cameras.main.worldView;
          const visible=p=>area.contains((p.x+.5)*64,(p.y+.5)*64);
          const colonies=s.roots.colonies;
          const visibleTips=colonies.some(c=>c.targets.some(visible));
          if(this.roots?.ink.visible && visibleTips && !qa.seen.tip)qa.seen.tip=s.tick||1;
          if(this.roots?.ink.visible && s.terrain.some((row,y)=>row.some((t,x)=>t==='crust'&&visible({x,y}))))qa.seen.crust=s.tick;
          const level=this.bridge.simulation().level;
          let station=(level.lookouts??[]).find(q=>q.at.x===s.player.x && q.at.y===s.player.y);
          if(!station && level.id==='63'){
            const lever=level.mechanisms?.levers.find(l=>l.view && Math.abs(l.x-s.player.x)+Math.abs(l.y-s.player.y)===1);
            if(lever)station={at:{x:s.player.x,y:s.player.y},room:lever.view};
          }
          if(station && !qa.views.some(q=>q.x===station.at.x && q.y===station.at.y)){
            qa.views.push(station.at);qa.pending=station;qa.hold=true;
          }
        };
      });
      const results=[];
      const start=Number(url.searchParams.get('from')??61), end=Number(url.searchParams.get('through')??70);
      if(!Number.isInteger(start)||!Number.isInteger(end)||start<61||end>70||start>end)throw Error('Cave range 61–70 required');
      for(let id=start;id<=end;id++){
        const nextUnlocked=id<campaignSize && await explore(id+1).isEnabled();
        const choices=await card(id).locator('[data-action="replay"]').evaluateAll(buttons=>buttons.map(b=>b.dataset.variant||'main'));
        for(const variant of choices){
          await tab.evaluate(({id,variant})=>{
            Object.assign(window.rootQA,{hold:false,pending:null,seen:{},views:[],record:variant==='main'});
          },{id,variant});
          const choice=card(id).locator('[data-action="replay"]'+(variant==='main'?':not([data-variant])':'[data-variant="'+variant+'"]'));
          await press(choice);
          const modal=tab.getByRole('dialog');
          await press(modal.locator('[data-action="reveal-hint"]'));
          const hint=await tab.evaluate(async ({id,language})=>{
            const {LEVELS}=await import('/src/levels.ts'), level=LEVELS[id-1];
            return language==='de'?level.hint:level.english.hint;
          },{id,language});
          if(await modal.locator('#optional-hint').innerText()!==hint)throw Error('Hint '+id+' '+language);
          await press(modal.locator('[data-action="resume"]'));
          const captures=[];
          for(;;){
            await tab.waitForFunction(()=>window.rootQA.pending||window.rootQA.scene?.bridge.simulation().state.status!=='playing',null,{timeout:45000});
            const station=await tab.evaluate(()=>window.rootQA.pending);
            if(!station)break;
            await tab.waitForFunction(()=>{
              const {scene,pending}=window.rootQA, r=pending.room, area=scene.cameras.main.worldView;
              return area.contains(r.x*64+2,r.y*64+2)&&area.contains((r.x+r.width)*64-2,(r.y+r.height)*64-2);
            },null,{timeout:4500});
            if((id===63||id===70) && !captures.length) await tab.screenshot({path:'output/playwright/roots-'+device+'-'+id+'.png'});
            captures.push(station.at);
            await tab.evaluate(()=>{window.rootQA.pending=null;window.rootQA.hold=false;});
          }
          await modal.locator('[data-action="export"]').waitFor();
          const result=await tab.evaluate(()=>{
            const {scene,seen}=window.rootQA, sim=scene.bridge.simulation();
            return {status:sim.state.status,ticks:sim.state.tick,hash:sim.exportReplay().expectedHash,seen,overflow:document.documentElement.scrollWidth>innerWidth+1};
          });
          if(result.status!=='won' || result.overflow || !!(await modal.locator('[data-action="next"]').count())!==nextUnlocked)throw Error('Result '+id+' '+variant);
          if(variant==='main' && (id===63||id===70) && !captures.length)throw Error('No framed workstation '+id);
          results.push({id,variant,...result,captures});
          await press(modal.locator('[data-action="levels"]'));
        }
      }
      if(await progress()!==initial)throw Error('Watching the routes changed the player profile');
      if(!results.some(r=>r.seen.tip)||!results.some(r=>r.seen.crust))throw Error('Missing root front or crust in the viewport');
      await tab.evaluate(()=>{window.rootQA.record=false;window.rootQA.budget=0;});
      await press(explore(67));
      const dialog=tab.getByRole('dialog');
      await press(dialog.locator('[data-action="resume"]'));
      // Use the player's controls to dig the first earth plug and wake the bud.
      if(mobile){
        const up=await tab.locator('[data-key="ArrowUp"]').boundingBox();
        const input=await context.newCDPSession(tab);
        await input.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:up.x+up.width/2,y:up.y+up.height/2}]});
        await tab.evaluate(()=>window.rootQA.budget=1);
        await tab.waitForFunction(()=>window.rootQA.budget===0);
        await input.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      }else{
        await tab.keyboard.down('ArrowUp');
        await tab.evaluate(()=>window.rootQA.budget=1);
        await tab.waitForFunction(()=>window.rootQA.budget===0);
        await tab.keyboard.up('ArrowUp');
      }
      const pulse=await tab.evaluate(()=>window.rootQA.scene.bridge.simulation().state.roots.colonies[0].nextPulse);
      if(pulse!==13)throw Error('Live input did not wake the bud on tick one');
      await press(tab.locator('[data-action="pause"]'));
      const checkpointHash=await tab.evaluate(()=>window.rootQA.scene.bridge.simulation().exportReplay().expectedHash);
      await tab.waitForFunction(expected=>JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data.suspended?.expectedHash===expected,checkpointHash);
      await tab.reload();await ready.waitFor();
      await tab.evaluate(async()=>{
        const source=performance.getEntriesByType('resource').find(r=>r.name.includes('/src/scene.ts'));
        const {CaveScene}=await import(source.name),render=CaveScene.prototype.renderState;
        CaveScene.prototype.renderState=function(s,alpha){render.call(this,s,alpha);window.restoredRoot=this.bridge.simulation();};
      });
      await press(ready);
      await tab.getByRole('dialog',{name:'Pause',exact:true}).waitFor();
      const restored=await tab.evaluate(()=>({hash:window.restoredRoot.exportReplay().expectedHash,pulse:window.restoredRoot.state.roots.colonies[0].nextPulse}));
      if(restored.hash!==checkpointHash||restored.pulse!==pulse)throw Error('Restored bud differs from the paused game');
      if(errors.length)throw Error(errors.join('\n'));
      reports.push({device,language,viewport,unlockChecked:true,progressPreserved:true,liveWakeRestored:restored,results});
    } finally {await context.close();}
  }
  return reports;
}
