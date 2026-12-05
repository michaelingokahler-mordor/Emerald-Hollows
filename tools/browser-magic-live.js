// Run: playwright-cli --session runes-live run-code --filename tools/browser-magic-live.js
// Uses a fresh local-only context for each device. Rule-clock budgeting freezes
// idle browser frames; all game inputs still enter through real controls.
async page => {
 const origin=new URL(page.url()).origin;
 if(!['127.0.0.1','localhost'].includes(new URL(origin).hostname))throw Error('Local verification only');
 const results=[];
 for(const mobile of [false,true]){
  const context=await page.context().browser().newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:800},hasTouch:mobile,isMobile:mobile,serviceWorkers:'block'});
  try{
   const blockedRequests=[],errors=[];
   await context.route('**/*',route=>{
    const request=route.request(),url=new URL(request.url());
    if(url.origin!==origin||request.method()!=='GET'){blockedRequests.push(request.method()+' '+url.pathname);return route.abort();}
    if(url.pathname.endsWith('/online.json'))return route.fulfill({json:{apiBase:''}});
    return route.continue();
   });
   const tab=await context.newPage();tab.on('pageerror',e=>errors.push(e.message));
   await tab.addInitScript(()=>{const seed=sessionStorage.getItem('runes-live-seed');if(seed){localStorage.setItem('emerald-hollows.save.v2',seed);sessionStorage.removeItem('runes-live-seed');}});
   await tab.goto(origin);await tab.locator('[data-action="continue"]:enabled').waitFor();
   await tab.evaluate(async()=>{
    const {LEVELS}=await import('/src/levels.ts'),{defaultSave,serializeSave}=await import('/src/storage.ts'),{levelHash}=await import('/src/core/simulation.ts');
    const save=defaultSave();save.music=0;save.sfx=0;
    for(const l of LEVELS.slice(0,70))save.training[l.id]={ticks:100,points:l.quota,levelHash:levelHash(l)};
    sessionStorage.setItem('runes-live-seed',serializeSave(save));
   });
   await tab.reload();await tab.locator('[data-action="continue"]:enabled').waitFor();
   const install=()=>tab.evaluate(async()=>{
    const resource=performance.getEntriesByType('resource').find(r=>r.name.includes('/src/scene.ts'));
    if(!resource)throw Error('Scene module missing');
    const {CaveScene}=await import(resource.name),render=CaveScene.prototype.renderState;
    const qa=window.runeLive={budget:0,frames:[]};
    CaveScene.prototype.renderState=function(state,alpha){
     render.call(this,state,alpha);
     if(!state.magic)return;
     if(qa.scene!==this){qa.scene=this;const advance=this.clock.advance.bind(this.clock);this.clock.advance=(_delta,step)=>{if(!qa.budget)return 1;qa.budget--;return advance(100,step);};}
    };
   });
   await install();
   const press=async locator=>mobile?locator.tap():locator.click();
   await press(tab.locator('[data-action="levels"]').first());
   const card=tab.locator('.level-card').nth(70);await card.scrollIntoViewIfNeeded();
   await press(card.locator('[data-action="level"]'));
   await press(tab.getByRole('dialog').locator('[data-action="resume"]'));
   await tab.waitForFunction(()=>window.runeLive.scene?.bridge.active());
   const initial=await tab.evaluate(()=>structuredClone(window.runeLive.scene.bridge.simulation().state));
   if(initial.tick!==0||initial.magic.groups.A.startedAt!==undefined)throw Error('Fresh clock moved');
   const cdp=mobile?await context.newCDPSession(tab):undefined;
   const center=async code=>{const box=await tab.locator('[data-key="'+code+'"]').boundingBox();if(!box)throw Error('Control missing '+code);return {x:box.x+box.width/2,y:box.y+box.height/2,radiusX:2,radiusY:2,force:1};};
   const keyCode={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight'};
   let touchContacts=0;
   const frame=async(direction,snap=false)=>{
    const before=await tab.evaluate(()=>window.runeLive.scene.bridge.simulation().state.tick),code=direction&&keyCode[direction];
    if(mobile){
     const points=[];
     if(snap){points.push({...await center('Space'),id:1});await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points});touchContacts++;}
     if(code){points.push({...await center(code),id:2});await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points});touchContacts++;}
    }else{if(snap)await tab.keyboard.down('Space');if(code)await tab.keyboard.down(code);}
    await tab.evaluate(()=>{window.runeLive.budget=1;});
    await tab.waitForFunction(t=>window.runeLive.scene.bridge.simulation().state.tick===t+1,before);
    if(mobile){if(code||snap)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
    else{if(code)await tab.keyboard.up(code);if(snap)await tab.keyboard.up('Space');}
    const result=await tab.evaluate(()=>{const s=window.runeLive.scene.bridge.simulation().state;return {tick:s.tick,player:{x:s.player.x,y:s.player.y},magic:structuredClone(s.magic),status:s.status,lastInput:structuredClone(window.runeLive.scene.lastInput)};});
    if(result.status!=='playing'||result.lastInput.direction!==direction||!!result.lastInput.snap!==snap)throw Error('Input frame mismatch '+JSON.stringify({direction,snap,result}));
    return result;
   };
   // Clear the lower outlet from its protected niche, climb the left stairs,
   // cut the upper support, retreat and let the existing falling pass activate A.
   const moves=[['up'],['up'],['right'],['right'],['right',true],['left'],['left'],['up'],['up'],['up'],['right'],['right'],['right',true],['left'],[]];
   const frames=[];for(const [direction,snap]of moves)frames.push(await frame(direction,!!snap));
   const activated=await tab.evaluate(()=>structuredClone(window.runeLive.scene.bridge.simulation().state));
   if(activated.magic.converted!==1||activated.magic.lost!==0||activated.magic.groups.A.startedAt!==15)throw Error('Activation mismatch '+JSON.stringify(activated.magic));
   if(mobile)await press(tab.locator('[data-action="pause"]'));else await tab.keyboard.press('Escape');
   await tab.getByRole('dialog').locator('[data-action="resume"]').waitFor();
   const saved=await tab.evaluate(()=>({state:structuredClone(window.runeLive.scene.bridge.simulation().state),suspended:JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data.suspended,active:window.runeLive.scene.bridge.active()}));
   if(saved.active||!saved.suspended||saved.suspended.levelId!=='71'||JSON.stringify(saved.state)!==JSON.stringify(activated))throw Error('Pause/checkpoint failed');
   await tab.reload();await tab.locator('[data-action="continue"]:enabled').waitFor();await install();
   await press(tab.locator('[data-action="continue"]'));
   await tab.getByRole('dialog').locator('[data-action="resume"]').waitFor();
   const restored=await tab.evaluate(()=>structuredClone(window.runeLive.scene.bridge.simulation().state));
   if(JSON.stringify(restored)!==JSON.stringify(saved.state))throw Error('Reload changed suspended simulation');
   await press(tab.getByRole('dialog').locator('[data-action="resume"]'));
   const resumed=await frame();
   if(resumed.magic.groups.A.startedAt!==15||resumed.tick!==16)throw Error('Resume reset active window');
   if(mobile){await press(tab.locator('[data-action="pause"]'));await press(tab.getByRole('dialog').locator('[data-action="restart"]'));}
   else await tab.keyboard.press('r');
   await tab.getByRole('dialog').locator('[data-action="resume"]').waitFor();
   const restarted=await tab.evaluate(()=>structuredClone(window.runeLive.scene.bridge.simulation().state));
   if(restarted.tick!==0||restarted.magic.groups.A.startedAt!==undefined||restarted.magic.converted!==0||restarted.magic.lost!==0)throw Error('Restart retained magic clock');
   if(errors.length)throw Error(errors.join('; '));
   results.push({device:mobile?'touch-emulation':'desktop-keyboard',liveInputs:true,frames,touchContacts,activation:{tick:activated.tick,startedAt:activated.magic.groups.A.startedAt,converted:activated.magic.converted,lost:activated.magic.lost},pauseSavedAt:saved.state.tick,saveInputs:saved.suspended.inputs.length,reloadStateIdentical:true,resumed,restarted:{tick:restarted.tick,magic:restarted.magic},blockedRequests,errors});
  }finally{await context.close();}
 }
 return {physicalPhoneTest:false,results};
}
