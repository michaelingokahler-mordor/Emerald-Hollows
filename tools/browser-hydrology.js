// Playwright CLI run-code --filename tools/browser-hydrology.js
// Open a local Vite origin first. device, from and through can narrow a run.
async page => {
  const url = new URL(page.url());
  if (!['127.0.0.1','localhost','[::1]'].includes(url.hostname)) throw Error('A local Vite server is required');
  const reports = [];
  for (const [device, language, viewport] of [
    ['desktop','de',{width:1280,height:800}], ['touch','en',{width:390,height:844}]
  ]) {
    if (url.searchParams.has('device') && url.searchParams.get('device') !== device) continue;
    const mobile = device === 'touch';
    const context = await page.context().browser().newContext({
      viewport, hasTouch:mobile, isMobile:mobile, deviceScaleFactor:mobile ? 2 : 1, serviceWorkers:'block'
    });
    try {
      const tab = await context.newPage(), errors = [];
      tab.on('pageerror', error => errors.push(error.message));
      await context.route('**/*', route => {
        const request = route.request(), target = new URL(request.url());
        if (target.origin !== url.origin || !['HEAD','GET'].includes(request.method())) return route.abort();
        if (target.pathname.endsWith('/online.json')) return route.fulfill({json:{apiBase:''}});
        return route.continue();
      });
      await tab.goto(url.origin);
      const ready = tab.locator('[data-action="continue"]:enabled');
      const levels = tab.locator('[data-action="levels"]').first();
      const press = async button => mobile ? button.tap() : button.click();
      const control = (id, action='level') => tab.locator(`[data-action="${action}"][data-level="${id-1}"]`);
      await tab.addInitScript(()=>{
        const seed=sessionStorage.getItem('hydrology-qa-seed');
        if(seed){localStorage.setItem('emerald-hollows.save.v2',seed);sessionStorage.removeItem('hydrology-qa-seed');}
      });
      const seedThrough = async last => {
        await tab.evaluate(async ({last,language}) => {
          const {LEVELS} = await import('/src/levels.ts');
          const {defaultSave,serializeSave} = await import('/src/storage.ts');
          const {levelHash} = await import('/src/core/simulation.ts');
          const save = defaultSave(); save.language=language; save.music=0; save.sfx=0;
          for (const level of LEVELS.slice(0,last)) save.training[level.id]={ticks:100, points:level.quota, levelHash:levelHash(level)};
          sessionStorage.setItem('hydrology-qa-seed',serializeSave(save));
        }, {last,language});
        await tab.reload(); await ready.waitFor(); await press(levels);
      };
      await ready.waitFor(); await press(levels);
      const campaignSize = await tab.locator('.level-card').count();
      if (campaignSize < 60 || !await control(51).isDisabled()) throw Error('Initial campaign lock');
      await seedThrough(50);
      if (!await control(51).isEnabled() || !await control(52).isDisabled()) throw Error('Cave 50 completion did not unlock exactly its successor');
      const chapter = await tab.locator('.chapter-heading').nth(5).innerText();
      await seedThrough(59);
      const progress = () => tab.evaluate(() => {
        const data = JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data;
        return JSON.stringify([data.timed,data.training,data.pending,data.lastLevel,data.suspended]);
      });
      const initialProgress = await progress();
      await tab.evaluate(async () => {
        const sceneUrl = performance.getEntriesByType('resource').find(item=>item.name.includes('/src/scene.ts')).name;
        const {CaveScene} = await import(sceneUrl), render = CaveScene.prototype.renderState;
        // Alter only wall-clock playback speed. Each replay frame still traverses the real input, rule and UI paths.
        const qa = window.hydroQA = {target:'',hold:false,capture:null,stations:{
          'shaft-choice':[[8,3],[5,4],[13,4],[9,2]],
          'west-crossing':[[6,4],[7,4],[8,4],[8,9],[8,10]],
          'east-crossing':[[15,5],[14,5],[13,5],[13,9],[13,10]],
          'sorting-window':[[9,23],[10,23],[10,21],[10,24],[12,24],[8,23]],
          'west-bench':[[3,6],[4,6],[5,3],[9,9]],
          'east-bench':[[16,6],[15,3],[13,3],[13,6],[9,9]],
          'western-release':[[8,5],[9,5],[10,5],[10,8],[10,10],[6,8],[21,8]],
          'eastern-release':[[19,3],[17,3],[17,8],[17,10],[6,8],[21,8]],
          'crown':[[22,3],[21,3],[21,5],[20,6],[18,5]],
          'repair-rock':[[12,3],[13,3],[15,6],[18,5]],
          'east-pillar':[[21,6],[20,5],[20,6],[20,9]],
          'upper-catch':[[6,4],[7,4],[11,4],[11,7],[10,8]],
          'lower-catch':[[9,15],[10,15],[17,13],[17,17],[16,18]]
        }};
        CaveScene.prototype.renderState = function(state,alpha) {
          render.call(this,state,alpha);
          if (qa.scene !== this) {
            qa.scene=this;
            const advance=this.clock.advance.bind(this.clock);
            this.clock.advance=(delta,step)=>{
              if(qa.controlled){
                if(!qa.steps)return 1;
                qa.steps--;return advance(100,step);
              }
              return qa.hold ? 1 : advance(qa.target ? Math.min(100,delta*8) : Math.min(1200,delta*55),step);
            };
          }
          if (!qa.target || qa.hold || !this.bridge.active() || state.status!=='playing') return;
          const area=this.cameras.main.worldView, level=this.bridge.simulation().level;
          const visible=(x,y)=>area.contains(x*64+2,y*64+2)&&area.contains((x+1)*64-2,(y+1)*64-2);
          let found;
          const station=qa.stations[qa.target];
          if (station && state.player.x===station[0][0] && state.player.y===station[0][1]) found={x:state.player.x,y:state.player.y};
          for (let y=0;y<state.terrain.length && !found;y++) for(let x=0;x<state.terrain[y].length && !found;x++) {
            const obj=this.grounds[y][x], texture=obj.texture.key;
            if (!obj.visible || !visible(x,y)) continue;
            if (qa.target==='acid' && texture==='mine-acid') found={x,y,texture};
            if (qa.target==='waterline' && texture==='mine-water-surface' && !state.hydrology?.opened) found={x,y,texture};
            if (qa.target==='lowered' && texture==='mine-water-surface' && level.map[y-1]?.[x]==='~' &&
                state.terrain[y-1][x]==='empty' && !this.grounds[y-1][x].visible && visible(x,y-1)) found={x,y,texture};
            if (qa.target==='sinking' && texture==='mine-quicksand') {
              const rock=this.bridge.simulation().entityAt(x,y);
              const age=rock?.sandEnteredTick===undefined ? 0 : state.tick-rock.sandEnteredTick;
              const sprite=rock && this.entities.get(rock.id);
              if(age>=2 && age<5 && sprite?.visible && sprite.displayHeight<60) found={x,y,texture,age,height:sprite.displayHeight};
            }
          }
          if(found){qa.capture={...found,tick:state.tick};qa.hold=true;}
        };
      });
      const results=[], captures=[];
      const from=Number(url.searchParams.get('from') ?? 51),through=Number(url.searchParams.get('through') ?? 60);
      if(!Number.isInteger(from)||!Number.isInteger(through)||from<51||through>60||from>through)throw Error('Invalid cave range');
      for (let id=from;id<=through;id++) {
        const nextUnlocked=id<campaignSize && await control(id+1).isEnabled();
        const selector=control(id,'replay');
        const variants=await selector.evaluateAll(buttons=>buttons.map(b=>b.dataset.variant || 'main'));
        if (!variants.includes('main') || id===57 && !variants.includes('recovery')) throw Error('Missing replay button for '+id);
        for(const variant of variants) {
          const targets=variant==='main' ? ({51:['acid'],52:['waterline','lowered'],53:['west-crossing','sinking','east-crossing'],55:['sorting-window','west-bench','east-bench'],57:['western-release'],58:['crown'],59:['east-pillar'],60:['upper-catch','lower-catch']}[id] ?? []) :
            ({'52-patient':['shaft-choice'],'57-safeShot':['eastern-release'],'58-detour':['repair-rock']}[id+'-'+variant] ?? []);
          const arm=async target=>tab.evaluate(target=>{Object.assign(window.hydroQA,{target,hold:false,capture:null});},target);
          await arm(targets[0] ?? '');
          const choice=tab.locator(`[data-action="replay"][data-level="${id-1}"]${variant==='main'?':not([data-variant])':'[data-variant="'+variant+'"]'}`);
          await press(choice);
          const modal=tab.getByRole('dialog');
          try {await modal.locator('[data-action="reveal-hint"]').waitFor({timeout:6000});}
          catch {throw Error(`${device} ${id} ${variant}: ${await tab.locator('#notice').innerText()}`);}
          await press(modal.locator('[data-action="reveal-hint"]'));
          const expected=await tab.evaluate(async ({id,language})=>{
            const {LEVELS}=await import('/src/levels.ts'), level=LEVELS[id-1];
            return language==='de'? level.hint : level.english.hint;
          },{id,language});
          if(!expected || await modal.locator('#optional-hint').innerText()!==expected)throw Error('Incorrect '+language+' hint for '+id);
          await press(modal.locator('[data-action="resume"]'));
          for(let index=0;index<targets.length;index++){
            const target=targets[index];
            await tab.waitForFunction(()=>window.hydroQA.capture || window.hydroQA.scene?.bridge.simulation().state.status!=='playing', null, {timeout:30000});
            const captured=await tab.evaluate(()=>window.hydroQA.capture);
            if(!captured)throw Error(`Missing visible ${target} in cave ${id} on ${device}`);
            if(await tab.evaluate(target=>Object.hasOwn(window.hydroQA.stations,target),target)){
              // Authored lookouts engage after a short stationary observation.
              try{
                await tab.waitForFunction(target=>{
                  const qa=window.hydroQA, area=qa.scene.cameras.main.worldView;
                  return qa.stations[target].every(([tx,ty])=>
                    area.contains(tx*64+2,ty*64+2)&&area.contains((tx+1)*64-2,(ty+1)*64-2));
                },target,{timeout:3500});
              }catch{throw Error(`${device} ${id} ${target}: camera clips the control, outlet or target`);}
            }
            await tab.screenshot({path:`output/playwright/hydrology-${device}-${id}-${target}.png`});
            captures.push({id,target,...captured});
            await arm(targets[index+1] ?? '');
          }
          await modal.locator('[data-action="export"]').waitFor({timeout:45000});
          const result=await tab.evaluate(()=>{
            const sim=window.hydroQA.scene.bridge.simulation(), replay=sim.exportReplay();
            return {id:sim.level.id,ticks:sim.state.tick,status:sim.state.status,points:sim.state.points,
              levelHash:replay.levelHash,stateHash:replay.expectedHash,overflow:document.documentElement.scrollWidth>innerWidth+1};
          });
          if(result.id!==String(id)||result.status!=='won'||result.overflow ||
              !!(await modal.locator('[data-action="next"]').count()) !== nextUnlocked)throw Error(JSON.stringify(result));
          results.push({id,variant,ticks:result.ticks,points:result.points,levelHash:result.levelHash,stateHash:result.stateHash});
          await press(modal.locator('[data-action="levels"]'));
          if(initialProgress!==await progress())throw Error('Replay altered local progress '+id);
        }
      }
      // Enter a live cave and operate the sluice through the actual input buffer.
      // A budgeted clock leaves time to inject the simultaneous mobile contacts.
      await tab.evaluate(()=>{window.hydroQA.controlled=true;window.hydroQA.steps=0;});
      await press(control(52));await press(tab.getByRole('dialog').locator('[data-action="resume"]'));
      const approach=await tab.evaluate(async()=>{
        const {Simulation}=await import('/src/core/simulation.ts');
        const live=window.hydroQA.scene.bridge.simulation(), expected=new Simulation(live.level);
        const proof=await (await fetch('/replays/52.json')).json();
        const groups=[];
        for(const input of proof.inputs){
          const direction={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight'}[input.direction];
          const keys=[...(input.snap?['Space']:[]),...(direction?[direction]:[])];
          const previous=groups.at(-1);
          if(previous && previous.keys.join()===keys.join())previous.ticks++;
          else groups.push({keys,ticks:1});
          expected.step(input);
          if(expected.state.hydrology.opened)return groups;
        }
        throw Error('The published route never operates the sluice');
      });
      const cdp=mobile?await context.newCDPSession(tab):undefined;
      const hold=async keys=>{
        if(!mobile){for(const key of keys)await tab.keyboard.down(key);return;}
        const points=[];
        for(const [id,key] of keys.entries()){
          const button=await tab.locator(`[data-key="${key}"]`).boundingBox();
          if(!button)throw Error('Missing touch button '+key);
          points.push({id:id+1,x:button.x+button.width/2,y:button.y+button.height/2});
          await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points});
        }
      };
      const release=async keys=>{
        if(mobile)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        else for(const key of keys)await tab.keyboard.up(key);
      };
      const playTicks=async count=>{
        await tab.evaluate(n=>{window.hydroQA.steps=n;},count);
        await tab.waitForFunction(()=>window.hydroQA.steps===0);
      };
      for(const {keys,ticks} of approach){
        if(keys.length)await hold(keys);
        await playTicks(ticks);
        if(keys.length)await release(keys);
      }
      const sluice=await tab.evaluate(()=>{
        const state=window.hydroQA.scene.bridge.simulation().state;
        return {opened:state.hydrology.opened,current:state.tick,next:state.hydrology.nextDrainTick};
      });
      if(!sluice.opened || sluice.next<=sluice.current)throw Error('Failed to operate live sluice '+device);
      await press(tab.locator('[data-action="pause"]'));
      const checkpointHash=await tab.evaluate(()=>window.hydroQA.scene.bridge.simulation().exportReplay().expectedHash);
      await tab.waitForFunction(expected=>JSON.parse(localStorage.getItem('emerald-hollows.save.v2')).data.suspended?.expectedHash===expected,checkpointHash);
      await tab.reload();await ready.waitFor();
      await tab.evaluate(async()=>{
        const sceneUrl=performance.getEntriesByType('resource').find(item=>item.name.includes('/src/scene.ts')).name;
        const {CaveScene}=await import(sceneUrl), render=CaveScene.prototype.renderState;
        CaveScene.prototype.renderState=function(...args){
          render.apply(this,args);window.hydroResume=this.bridge.simulation();
        };
      });
      await press(ready);
      await tab.getByRole('dialog',{name:'Pause',exact:true}).waitFor();
      const verified=await tab.evaluate(()=>{
        const sim=window.hydroResume;
        return {hash:sim.exportReplay().expectedHash,hydrology:sim.state.hydrology};
      });
      if(verified.hash!==checkpointHash||!verified.hydrology.opened||verified.hydrology.nextDrainTick!==sluice.next)throw Error('Lost sluice checkpoint after reload');
      await press(tab.getByRole('dialog').locator('[data-action="levels"]'));
      if(errors.length)throw Error(errors.join('\n'));
      reports.push({device,language,viewport,chapter,unlockChecked:true,progressPreserved:true,results,captures,liveSluice:sluice,restoredCheckpoint:verified.hash,errors});
    } finally {await context.close();}
  }
  return reports;
}
