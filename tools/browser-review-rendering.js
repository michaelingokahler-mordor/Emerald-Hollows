async(page)=>{
 const browser=page.context().browser(),results=[];
 for(const renderer of ['webgl','canvas']){
  const context=await browser.newContext({viewport:{width:1280,height:800}});
  const tab=await context.newPage(),errors=[];
  tab.on('pageerror',e=>errors.push(String(e)));
  // The test never contacts a public API or uses an existing browser profile.
  await context.route('**/online.json',r=>r.fulfill({json:{apiBase:'http://127.0.0.1:4191'}}));
  if(renderer==='canvas')await context.addInitScript(()=>{
   const original=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){return /webgl/i.test(type)?null:original.call(this,type,...args);};
  });
  try{
   await tab.goto('http://127.0.0.1:4191/');
   await tab.locator('[data-action="continue"]:not(:disabled)').waitFor();
   const seed=await tab.evaluate(async()=>{
    const {LEVELS}=await import('/src/levels.ts'),{defaultSave,serializeSave}=await import('/src/storage.ts'),{levelHash}=await import('/src/core/simulation.ts');
    const save=defaultSave();save.nickname='Preserved miner';save.music=0;save.sfx=0;
    for(const l of LEVELS)save.training[l.id]={ticks:10,points:l.quota,score:l.quota,levelHash:levelHash(l)};
    save.timed['01']={ticks:36,points:8,score:8,levelHash:levelHash(LEVELS[0])};
    return serializeSave(save);
   });
   await tab.addInitScript(raw=>{if(!sessionStorage.getItem('review-seed')){localStorage.setItem('emerald-hollows.save.v2',raw);sessionStorage.setItem('review-seed','1');}},seed);
   await tab.reload();await tab.locator('[data-action="continue"]:not(:disabled)').waitFor();
   const before=await tab.evaluate(()=>JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data);
   await tab.evaluate(async()=>{
    const moduleUrl=performance.getEntriesByType('resource').map(entry=>entry.name).find(name=>name.includes('/src/scene.ts'));
    const {CaveScene}=await import(moduleUrl),original=CaveScene.prototype.renderState;
    window.__reviewSeen={white:false,gold:false,trap:false,canvasColours:false};
    CaveScene.prototype.renderState=function(...args){
     original.apply(this,args);window.__reviewScene=this;
     for(const e of args[0].entities){if(e.kind==='crystal-crawler')window.__reviewSeen.white=true;if(e.kind==='key-crawler')window.__reviewSeen.gold=true;if(args[0].beetles?.brains[e.id]?.trapTicks)window.__reviewSeen.trap=true;if(this.game.renderer.type===1&&this.entities.get(e.id)?.texture.key.startsWith('canvas-shell-'))window.__reviewSeen.canvasColours=true;}
     if(!this.clock._review){const advance=this.clock.advance.bind(this.clock);this.clock.advance=(delta,step)=>advance(delta*40,step);this.clock._review=true;}
    };
   });
   await tab.getByRole('button',{name:'The forty caves',exact:true}).click();
   const caves=[];
   for(const id of [6,9,21,36]){
    await tab.locator(`[data-action="replay"][data-level="${id-1}"]:not([data-variant])`).click();
    await tab.getByRole('button',{name:'Start solution',exact:true}).click();
    await tab.getByRole('dialog').filter({hasText:'SOLUTION REPLAY COMPLETE'}).waitFor({timeout:30000});
    const proof=await tab.evaluate(()=>{const scene=window.__reviewScene,sim=scene.bridge.simulation();return {id:sim.level.id,status:sim.state.status,ticks:sim.state.tick,renderer:scene.game.renderer.type};});
    if(proof.status!=='won'||proof.renderer!==(renderer==='canvas'?1:2))throw Error('Wrong replay/renderer '+JSON.stringify(proof));
    caves.push(proof);
    await tab.getByRole('dialog').locator('[data-action="levels"]').click();
   }
   const observed=await tab.evaluate(()=>window.__reviewSeen);
   if(!observed.white||!observed.gold||!observed.trap)throw Error('Missing affected beetle rendering: '+JSON.stringify(observed));
   if(renderer==='canvas'&&!observed.canvasColours)throw Error('Canvas still uses uncoloured atlas pixels');
   const after=await tab.evaluate(()=>JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data);
   for(const key of ['timed','training','nickname'])if(JSON.stringify(before[key])!==JSON.stringify(after[key]))throw Error('Replay changed '+key);
   if(errors.length)throw Error(errors.join('\n'));
   results.push({renderer,caves,observed,recordsPreserved:true,errors});
  }finally{await context.close();}
 }
 return {status:'PASS',results,note:'Accelerated automated replay rendering, not human device/game-feel approval.'};
}
