// Playwright CLI run-code. Use an isolated context and a local Vite server.
async(page)=>{
 const browser=page.context().browser(),reports=[];
 for(const [name,viewport,language] of [['desktop',{width:1280,height:800},'de'],['touch',{width:390,height:844},'en']]){
  const context=await browser.newContext({viewport,hasTouch:name==='touch',isMobile:name==='touch',deviceScaleFactor:name==='touch'?2:1});
  const tab=await context.newPage(),errors=[];
  tab.on('pageerror',error=>errors.push(String(error)));
  await context.route('**/online.json',r=>r.fulfill({json:{apiBase:'http://127.0.0.1:4215'}}));
  try{
   await tab.goto('http://127.0.0.1:4215/');
   const ready=tab.locator('[data-action="continue"]:not(:disabled)');
   await ready.waitFor();
   const seed=await tab.evaluate(async language=>{
     const {LEVELS}=await import('/src/levels.ts'),{defaultSave,serializeSave}=await import('/src/storage.ts'),{levelHash}=await import('/src/core/simulation.ts');
     const save=defaultSave();save.music=0;save.sfx=0;save.language=language;
     for(const l of LEVELS)save.training[l.id]={ticks:100,points:l.quota,levelHash:levelHash(l)};
     return serializeSave(save);
   },language);
   await tab.addInitScript(raw=>localStorage.setItem('emerald-hollows.save.v2',raw),seed);
   await tab.reload();await ready.waitFor();
   await tab.evaluate(async()=>{
     const src=performance.getEntriesByType('resource').find(e=>e.name.includes('/src/scene.ts')).name;
     const {CaveScene}=await import(src),render=CaveScene.prototype.renderState;
     CaveScene.prototype.renderState=function(...args){
       render.apply(this,args);window.__campaignScene=this;
       if(!this.clock.accelerated){
         const advance=this.clock.advance.bind(this.clock);
         this.clock.advance=(delta,step)=>advance(delta*95,step);
         this.clock.accelerated=true;
       }
     };
   });
   await tab.locator('[data-action="levels"]').first().click();
   const variants=[[3,'upper'],[4,'right'],[4,'recovery'],[16,'long'],[22,'lowerBank'],[32,'bend'],[33,'western'],[39,'lower']];
   const runs=[...Array.from({length:40},(_,i)=>[i+1,undefined]),...variants],results=[];
   for(const [id,variant] of runs){
     const key=String(id).padStart(2,'0');
     await tab.locator(`[data-action="replay"][data-level="${id-1}"]${variant?'[data-variant="'+variant+'"]':':not([data-variant])'}`).click();
     const modal=tab.getByRole('dialog');
     try{await modal.locator('[data-action="reveal-hint"]').click({timeout:5000});}
     catch(error){throw Error(name+' '+key+' '+(variant??'main')+' briefing: '+await tab.locator('#notice').innerText()+' / '+String(error));}
     const actual=await modal.locator('#optional-hint').innerText();
     const expected=await tab.evaluate(async({key,language})=>{
       const {LEVELS}=await import('/src/levels.ts'),{translate}=await import('/src/i18n.ts');
       const l=LEVELS.find(l=>l.id===key);
       return {hint:translate(l.hint,language),keys:!!(l.passages?.doors.length||l.passages?.keys.length||l.keyCarriers?.length)};
     },{key,language});
     if(actual!==expected.hint||!actual)throw Error(key+' mismatched '+language+' hint');
     if(!!await tab.locator('#keys-status').count()!==expected.keys)throw Error(key+' key inventory visibility');
     await modal.locator('[data-action="resume"]').click();
     await modal.locator('[data-action="export"]').waitFor({timeout:30000});
     const result=await tab.evaluate(()=>{
       const sim=window.__campaignScene.bridge.simulation();
       return {id:sim.level.id,ticks:sim.state.tick,status:sim.state.status,overflow:document.documentElement.scrollWidth>window.innerWidth+1};
     });
     if(result.id!==key||result.status!=='won'||result.overflow)throw Error(name+' '+JSON.stringify(result));
     results.push([key,variant??'main',result.ticks]);
     await modal.locator('[data-action="levels"]').click();
   }
   // Stationary UI framing fixtures: use the actual camera, dimensions and
   // rendered level. Separately from the input replays above, place the miner
   // on each authored viewpoint and give the observation timer time to settle.
   const framing=[];
   for(let id=1;id<=40;id++){
     const sites=await tab.evaluate(async id=>(await import('/src/levels.ts')).LEVELS[id-1].lookouts??[],id);
     if(!sites.length)continue;
     await tab.locator(`[data-action="level"][data-level="${id-1}"]`).click();
     for(const {at,room} of sites){
       await tab.evaluate(at=>{const s=window.__campaignScene;s.bridge.simulation().state.player={...at,direction:'down'};s.prevPlayer={...at};},at);
       await tab.waitForFunction(({at,room})=>{
         const s=window.__campaignScene;
         return s?.lookoutTime>=250&&s.lookout?.x===room.x&&s.lookout?.y===room.y&&s.player.x===(at.x+.5)*64&&s.player.y===(at.y+.5)*64;
       },{at,room});
       const camera=await tab.evaluate(()=>{
         const scene=window.__campaignScene,c=scene.cameras.main;
         return {x:c.scrollX+c.width/2-c.width/c.zoom/2,y:c.scrollY+c.height/2-c.height/c.zoom/2,w:c.width/c.zoom,h:c.height/c.zoom,cell:64*c.zoom/devicePixelRatio};
       });
       const x=room.x*64,y=room.y*64;
       if(x<camera.x-2||y<camera.y-2||x+room.width*64>camera.x+camera.w+2||y+room.height*64>camera.y+camera.h+2)throw Error(name+' '+id+' clipped '+JSON.stringify({at,room,camera}));
       framing.push([id,at.x,at.y,Math.round(camera.cell*10)/10]);
     }
     await tab.getByRole('dialog').locator('[data-action="levels"]').click();
   }
   if(errors.length)throw Error(errors.join('\n'));
   reports.push({name,language,runs:results,lookouts:framing});
  }finally{await context.close();}
 }
 return reports;
}
