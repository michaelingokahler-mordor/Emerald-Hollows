// Playwright CLI run-code --filename tools/browser-heart.js on the isolated Vite origin.
async page => {
  const origin=new URL(page.url()).origin;
  if(!origin.startsWith('http://127.0.0.1:'))throw Error('Local QA origin required');
  const reports=[];
  for(const [device,language,viewport] of [['desktop','de',{width:1280,height:800}],['touch','en',{width:390,height:844}]]){
    const mobile=device==='touch',context=await page.context().browser().newContext({viewport,hasTouch:mobile,isMobile:mobile,serviceWorkers:'block'});
    try{
      const tab=await context.newPage(),errors=[];tab.on('pageerror',e=>errors.push(e.message));
      await context.route('**/*',route=>{
        const request=route.request(),u=new URL(request.url());
        if(u.origin!==origin||!['GET','HEAD'].includes(request.method()))return route.abort();
        if(u.pathname.endsWith('/online.json'))return route.fulfill({json:{apiBase:''}});
        return route.continue();
      });
      await tab.goto(origin);
      await tab.addInitScript(()=>{
        const seed=sessionStorage.getItem('heart-browser-seed');
        if(seed){localStorage.setItem('emerald-hollows.save.v2',seed);sessionStorage.removeItem('heart-browser-seed');}
      });
      const press=async b=>mobile?b.tap():b.click();
      await tab.locator('[data-action="continue"]:enabled').waitFor();
      await tab.evaluate(async language=>{
        const {LEVELS}=await import('/src/levels.ts'),{defaultSave,serializeSave}=await import('/src/storage.ts'),{levelHash}=await import('/src/core/simulation.ts');
        const save=defaultSave();save.language=language;save.music=0;save.sfx=0;
        for(const l of LEVELS)save.training[l.id]={ticks:100,points:l.quota,levelHash:levelHash(l)};
        sessionStorage.setItem('heart-browser-seed',serializeSave(save));
      },language);
      await tab.reload();await tab.locator('[data-action="continue"]:enabled').waitFor();
      await tab.evaluate(async()=>{
        const resource=performance.getEntriesByType('resource').find(r=>r.name.includes('/src/scene.ts'));
        const {CaveScene}=await import(resource.name),render=CaveScene.prototype.renderState;
        window.heartQA={hold:true,views:[],pending:null};
        CaveScene.prototype.renderState=function(s,alpha){
          render.call(this,s,alpha);const qa=window.heartQA,level=this.bridge.simulation().level;
          if(Number(level.id)<91)return;
          if(qa.scene!==this){qa.scene=this;const advance=this.clock.advance.bind(this.clock);this.clock.advance=(delta,step)=>qa.hold?1:advance(100,step);}
          if(!this.bridge.active()||s.status!=='playing')return;
          const station=(level.lookouts??[]).find(q=>q.at.x===s.player.x&&q.at.y===s.player.y)
            ??level.mechanisms?.levers.find(l=>l.view&&Math.abs(l.x-s.player.x)+Math.abs(l.y-s.player.y)===1);
          const room=station?.room??station?.view;
          if(room&&!qa.views.some(r=>r.x===room.x&&r.y===room.y&&r.width===room.width&&r.height===room.height)){
            qa.views.push(room);qa.pending=room;qa.hold=true;
          }
        };
      });
      await press(tab.locator('[data-action="levels"]').first());
      const heading=language==='de'?'X · Das Herz des Berges':'X · The Heart of the Mountain';
      if(errors.length)throw Error(errors.join('\n'));
      await tab.getByRole('heading',{name:heading,exact:true}).waitFor();
      if(errors.length)throw Error(errors.join('\n'));
      const profile=await tab.evaluate(()=>localStorage.getItem('emerald-hollows.save.v2'));
      const results=[];
      for(let id=Number(new URL(page.url()).searchParams.get('from')??91);id<=Number(new URL(page.url()).searchParams.get('through')??100);id++){
        const card=tab.locator('.level-card').filter({has:tab.locator('.number',{hasText:new RegExp('^'+id+'$')})});
        await tab.evaluate(()=>Object.assign(window.heartQA,{hold:true,views:[],pending:null}));
        await press(card.locator('[data-action="replay"]:not([data-variant])'));
        const dialog=tab.getByRole('dialog');await press(dialog.locator('[data-action="reveal-hint"]')).catch(async()=>{throw Error('Hint dialog '+id+': '+(await tab.locator('body').innerText()).slice(-2500)+' errors: '+errors.join(';'));});
        const hint=await tab.evaluate(async({id,language})=>{const{LEVELS}=await import('/src/levels.ts');const l=LEVELS.find(l=>l.id===String(id));return language==='de'?l.hint:l.english.hint;},{id,language});
        if(await dialog.locator('#optional-hint').innerText()!==hint)throw Error('Wrong hint '+id);
        await press(dialog.locator('[data-action="resume"]'));
        const clipped=await tab.evaluate(()=>{const stage=document.querySelector('#stage').getBoundingClientRect();return [...document.querySelectorAll('.hud h1,.hud .objective-status,.hud nav')].filter(e=>e.getBoundingClientRect().top<0||e.getBoundingClientRect().bottom>stage.top).map(e=>e.id||e.tagName);});
        if(clipped.length)throw Error('Clipped HUD '+id+' '+clipped.join(','));
        if([91,93,97,99,100].includes(id))await tab.screenshot({path:'output/playwright/heart-'+device+'-'+id+'.png'});
        await tab.evaluate(()=>window.heartQA.hold=false);
        const framed=[];
        for(;;){
          await tab.waitForFunction(()=>window.heartQA.pending||window.heartQA.scene?.bridge.simulation().state.status!=='playing',null,{timeout:45000});
          const room=await tab.evaluate(()=>window.heartQA.pending);if(!room)break;
          await tab.waitForFunction(()=>{const{scene,pending:r}=window.heartQA,a=scene.cameras.main.worldView;return a.contains(r.x*64+2,r.y*64+2)&&a.contains((r.x+r.width)*64-2,(r.y+r.height)*64-2);},null,{timeout:5000}).catch(async()=>{throw Error('Frame '+device+' '+id+' '+JSON.stringify(await tab.evaluate(()=>{const q=window.heartQA;return {room:q.pending,view:q.scene.cameras.main.worldView,active:q.scene.activeView,player:q.scene.bridge.simulation().state.player};})));});
          framed.push(room);await tab.screenshot({path:'output/playwright/heart-'+device+'-'+id+'-station-'+framed.length+'.png'});
          await tab.evaluate(()=>{window.heartQA.pending=null;window.heartQA.hold=false;});
        }
        await dialog.locator('[data-action="export"]').waitFor();
        const result=await tab.evaluate(()=>{const sim=window.heartQA.scene.bridge.simulation();return {status:sim.state.status,ticks:sim.state.tick,hash:sim.exportReplay().expectedHash,overflow:document.documentElement.scrollWidth>innerWidth+1};});
        if(result.status!=='won'||result.overflow)throw Error(id+' '+JSON.stringify(result));
        if(id===100&&await dialog.locator('[data-action="next"]').count())throw Error('Final cave still offers a next level');
        results.push({id,...result,framed});await press(dialog.locator('[data-action="levels"]'));
      }
      if(profile!==await tab.evaluate(()=>localStorage.getItem('emerald-hollows.save.v2')))throw Error('Watching replays changed profile');
      if(errors.length)throw Error(errors.join('\n'));
      reports.push({device,language,viewport,results,errors,profilePreserved:true});
    }finally{await context.close();}
  }
  return reports;
}
