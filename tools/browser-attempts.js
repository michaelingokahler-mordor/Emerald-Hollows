// Playwright run-code against the local production build on port 4192.
async page=>{
  const origin='http://127.0.0.1:4192',key='emerald-hollows.save.v2';
  const context=await page.context().browser().newContext({serviceWorkers:'block'});
  const tab=await context.newPage(),errors=[];
  tab.on('pageerror',error=>errors.push(String(error)));
  await context.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin)return route.abort();
    if(url.pathname==='/online.json')return route.fulfill({json:{apiBase:''}});
    return route.continue();
  });
  const click=action=>tab.locator('[data-action="'+action+'"]').first().click();
  const ready=()=>tab.locator('[data-action="continue"]:enabled').waitFor();
  const copies=()=>tab.evaluate(k=>[localStorage.getItem(k),localStorage.getItem(k+'.backup')],key);
  const check=(ok,message)=>{if(!ok)throw Error(message);};
  try{
    await tab.goto(origin);
    await ready();
    await click('continue');
    await click('resume');
    await tab.keyboard.press('ArrowRight');
    await tab.waitForFunction(k=>JSON.parse(localStorage.getItem(k))?.data.suspended?.inputs.length>=10,key);
    await tab.keyboard.press('Escape');
    await tab.getByRole('dialog').locator('[data-action=levels]').click();
    await tab.evaluate(k=>navigator.locks.request(k,()=>{}),key);
    const paused=await copies();
    await click('level');
    await tab.getByRole('dialog').locator('[data-action=levels]').click();
    await click('home');
    await tab.reload();
    await ready();
    check(JSON.stringify(await copies())===JSON.stringify(paused),'Preview changed save or backup');
    await click('continue');
    await tab.getByRole('dialog').locator('[data-action=restart]').waitFor();
    await tab.getByRole('dialog').locator('[data-action=levels]').click();

    // Delay JSON parsing even after fetch resolves, so aborting the network alone cannot pass.
    await tab.evaluate(()=>{
      const fetch=window.fetch;
      window.fetch=async(...args)=>{
        const response=await fetch(...args);
        if(response.url.endsWith('/replays/01.json')&&!window.releaseSolution){
          const proof=await response.json();
          response.json=()=>new Promise(resolve=>{window.releaseSolution=()=>resolve(proof);});
        }
        return response;
      };
    });
    await click('replay');
    await tab.waitForFunction(()=>window.releaseSolution!==undefined);
    await click('level');
    await click('resume');
    await tab.waitForFunction(k=>!JSON.parse(localStorage.getItem(k)).data.suspended,key);
    await tab.evaluate(()=>window.releaseSolution());
    await tab.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).data.suspended?.inputs.length>=10,key);
    check(await tab.locator('body.playing').count()===1,'Late solution replaced active play');
    await click('levels');
    await tab.evaluate(k=>navigator.locks.request(k,()=>{}),key);
    const beforeReplay=await copies();
    await click('replay');
    const dialog=tab.getByRole('dialog');
    await dialog.locator('[data-action=resume]').click();
    await dialog.locator('[data-action=export]').waitFor();
    check(!await dialog.locator('[data-action=next]').count(),'Replay offered a locked cave');
    await dialog.getByRole('button',{name:'Play it yourself',exact:true}).click();
    await dialog.getByRole('button',{name:'Enter cave',exact:true}).waitFor();
    check(JSON.stringify(await copies())===JSON.stringify(beforeReplay),'Solution or briefing changed the saved attempt');
    await dialog.locator('[data-action=resume]').click();
    await tab.locator('body.playing').waitFor();
    check(await tab.locator('.hud .level-number').innerText()==='01','Wrong cave after replay');
    check(!errors.length,errors.join('\n'));
    return {status:'PASS',checks:['preview and reload','resume','enter new cave','late solution ignored','new solution loads','locked successor','play the same cave']};
  }finally{await context.close();}
}
