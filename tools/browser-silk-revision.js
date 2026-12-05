// Playwright CLI run-code. Run against a local Vite server and its current replay files.
async (page) => {
  const base = new URL(page.url()).origin;
  const reports = [];
  const query = new URL(page.url()).searchParams;
  const first = Number(query.get('first') || 41), last = Number(query.get('last') || 50);
  for (const [device, language, viewport] of [
    ['desktop','de',{width:1280,height:800}], ['touch','en',{width:390,height:844}]
  ]) {
    const mobile = device === 'touch';
    const context = await page.context().browser().newContext({viewport, hasTouch:mobile, isMobile:mobile, deviceScaleFactor:mobile?2:1, serviceWorkers:'block'});
    try {
      const tab = await context.newPage(), errors = [];
      tab.on('pageerror', e => errors.push(e.message));
      await context.route('**/online.json', request => request.fulfill({json:{apiBase:''}}));
      await tab.goto(base);
      await tab.locator('[data-action="continue"]:enabled').waitFor();
      const seed = await tab.evaluate(async lang => {
        const {LEVELS} = await import('/src/levels.ts');
        const {defaultSave,serializeSave} = await import('/src/storage.ts');
        const {levelHash} = await import('/src/core/simulation.ts');
        const save = defaultSave(); save.language = lang; save.music = 0; save.sfx = 0;
        for (const cave of LEVELS) save.training[cave.id] = {ticks:100, points:cave.quota, levelHash:levelHash(cave)};
        return serializeSave(save);
      },language);
      await tab.addInitScript(raw => localStorage.setItem('emerald-hollows.save.v2', raw), seed);
      await tab.reload();
      await tab.locator('[data-action="continue"]:enabled').waitFor();
      await tab.evaluate(async () => {
        const src = performance.getEntriesByType('resource').find(e => e.name.includes('/src/scene.ts')).name;
        const {CaveScene}=await import(src), render=CaveScene.prototype.renderState;
        CaveScene.prototype.renderState=function(...args) {
          render.apply(this,args);
          if (window.silkQA !== this) {
            window.silkQA = this;
            const advance = this.clock.advance.bind(this.clock);
            this.clock.advance = (delta,step) => advance(delta * (window.silkQASpeed ?? 40),step);
          }
        };
      });
      await tab.locator('[data-action="levels"]').first().click();
      if (await tab.locator('.level-card').count() !== 50) throw Error('Missing caves');
      const heading = await tab.locator('.chapter-heading').last().innerText();
      if (!heading.includes(mobile?'Silk':'Seide')) throw Error(heading);
      const results=[];
      let introView;
      if (first===41) {
        await tab.locator('[data-action="level"][data-level="40"]').click();
        const dialog=tab.getByRole('dialog');
        // Observe the actual camera once the introductory briefing has been dismissed.
        await tab.evaluate(()=>{window.silkQASpeed=0;});
        await dialog.locator('[data-action="resume"]').click();
        await tab.waitForFunction(()=>window.silkQA?.lookoutTime>=250, null, {timeout:8000});
        introView=await tab.evaluate(()=>{
          const scene=window.silkQA, area=scene.cameras.main.worldView, state=scene.bridge.simulation().state;
          const spider=state.entities.find(e=>e.kind==='spider');
          const inView=p=>area.contains(p.x*64+1,p.y*64+1)&&area.contains((p.x+1)*64-1,(p.y+1)*64-1);
          return {player:inView(state.player),spider:inView(spider),firstWeb:inView({x:2,y:9})};
        });
        if(!Object.values(introView).every(Boolean))throw Error('Intro camera '+JSON.stringify(introView));
        await tab.screenshot({path:'output/playwright/silk-revision-41-'+device+'.png'});
        await tab.locator('[data-action="levels"]').first().click();
        await tab.evaluate(()=>{window.silkQASpeed=40;});
      }
      for(let index=first-1;index<last;index++) {
        const selector='[data-action="replay"][data-level="'+index+'"]';
        const buttons=await tab.locator(selector).evaluateAll(list=>list.map(b=>b.dataset.variant || 'main'));
        for (const variant of buttons) {
          const start=tab.locator(selector+(variant==='main'?':not([data-variant])':'[data-variant="'+variant+'"]'));
          await start.click();
          const modal=tab.getByRole('dialog');
          await modal.locator('[data-action="reveal-hint"]').click({timeout:5000});
          const expected=await tab.evaluate(async ({index,language})=>{
            const {LEVELS}=await import('/src/levels.ts');
            const cave=LEVELS[index];
            return language==='de'?cave.hint:cave.english.hint;
          },{index,language});
          const text=await modal.locator('#optional-hint').innerText();
          if (!text || text!==expected) throw Error('Hint '+index+' '+language);
          await modal.locator('[data-action="resume"]').click();
          try {
            await modal.locator('[data-action="export"]').waitFor({timeout:40000});
          } catch (error) {
            const status=await tab.evaluate(()=>({status:window.silkQA?.bridge.simulation()?.state.status,tick:window.silkQA?.bridge.simulation()?.state.tick,notice:document.querySelector('#notice')?.textContent}));
            throw Error([device,index+1,variant,JSON.stringify(status),String(error)].join(' '));
          }
          const result = await tab.evaluate(()=>{
            const sim=window.silkQA.bridge.simulation();
            return {id:sim.level.id,ticks:sim.state.tick,status:sim.state.status,overflow:document.documentElement.scrollWidth>innerWidth+1};
          });
          if(result.id!==String(index+1) || result.status!=='won' || result.overflow) throw Error(JSON.stringify(result));
          results.push([result.id,variant,result.ticks]);
          await modal.locator('[data-action="levels"]').click();
        }
      }
      const finaleViews=[];
      if (last===50) {
        await tab.locator('[data-action="level"][data-level="49"]').click();
        await tab.evaluate(()=>{window.silkQASpeed=0;});
        await tab.getByRole('dialog').locator('[data-action="resume"]').click();
        await tab.evaluate(async()=>{window.silkQARoute=(await(await fetch('./replays/50.json')).json()).inputs;window.silkQACursor=0;});
        for (const [x,y,targets] of [[36,29,[[35,29],[35,28],[35,27]]],[5,5,[[5,5],[6,5],[6,4]]]]) {
          await tab.evaluate(({x,y})=>{
            const scene=window.silkQA,sim=scene.bridge.simulation();
            while(sim.state.player.x!==x||sim.state.player.y!==y){
              if(sim.state.status!=='playing'||window.silkQACursor>=window.silkQARoute.length)throw Error('Missing viewing point '+x+','+y);
              sim.step(window.silkQARoute[window.silkQACursor++]);
            }
            scene.prevPlayer={...sim.state.player};scene.clock.reset();scene.bridge.changed([]);
          },{x,y});
          await tab.waitForFunction(({x,y})=>{const s=window.silkQA,p=s.bridge.simulation().state.player;
            return s.lookoutTime>=250&&s.lookout===s.bridge.simulation().level.lookouts.find(site=>site.at.x===x&&site.at.y===y).room&&p.x===x&&p.y===y;
          },{x,y});
          const visible=await tab.evaluate(targets=>{
            const a=window.silkQA.cameras.main.worldView;
            return targets.every(([x,y])=>a.contains(x*64+1,y*64+1)&&a.contains((x+1)*64-1,(y+1)*64-1));
          },targets);
          if(!visible)throw Error('Clipped finale view '+device+' '+x+','+y);
          finaleViews.push([x,y]);
          if(x===36) {
            const hudVisible=await tab.evaluate(()=>{
              const canvas=document.querySelector('#stage').getBoundingClientRect();
              return [...document.querySelectorAll('.hud nav button')].every(b=>{
                const box=b.getBoundingClientRect();
                return box.bottom<=canvas.top+1 && b.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2));
              });
            });
            if(!hudVisible)throw Error('Cave canvas covers HUD controls on '+device);
            await tab.screenshot({path:'output/playwright/silk-revision-50-'+device+'.png'});
          }
        }
        await tab.locator('[data-action="levels"]').first().click();
      }
      await tab.locator('[data-action="level"][data-level="42"]').click();
      await tab.evaluate(()=>{window.silkQASpeed=0;});
      await tab.getByRole('dialog').locator('[data-action="resume"]').click();
      await tab.evaluate(async () => {
        const replay=await(await fetch('./replays/43.json')).json();
        const scene=window.silkQA,sim=scene.bridge.simulation();
        for(const input of replay.inputs){sim.step(input);if(sim.state.silk.hasTorch)break;}
        if(!sim.state.silk.hasTorch)throw Error('Missing torch');
        scene.prevPlayer={...sim.state.player};scene.clock.reset();scene.bridge.changed([]);window.silkQASpeed=1;
      });
      const button=tab.locator('.equip-button');
      if(mobile)await button.tap();else await tab.keyboard.press('e');
      await tab.waitForFunction(()=>window.silkQA.bridge.simulation().state.silk.tool==='torch');
      if(mobile)await button.tap();else await tab.keyboard.press('e');
      await tab.waitForFunction(()=>window.silkQA.bridge.simulation().state.silk.tool==='pickaxe');
      if(errors.length)throw Error(errors.join('\n'));
      reports.push({device,language,viewport,heading,introView,finaleViews,torchSwitch:true,runs:results});
    } finally {await context.close();}
  }
  return reports;
}
