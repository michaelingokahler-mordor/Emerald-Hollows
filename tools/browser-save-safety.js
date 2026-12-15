// Playwright run-code against the local production build on port 4192.
async page=>{
  const origin='http://127.0.0.1:4192',key='emerald-hollows.save.v2';
  const context=await page.context().browser().newContext({serviceWorkers:'block'});
  const errors=[],uploads=[];
  const profileA='11111111-1111-4111-8111-111111111111',profileB='22222222-2222-4222-8222-222222222222';
  const token='a'.repeat(64);
  let accept=false;
  await context.route('**/*',route=>{
    const req=route.request(),url=new URL(req.url());
    if(url.origin!==origin)return route.abort();
    const id=req.headers().authorization?.slice(7,43);
    if(url.pathname==='/online.json')return route.fulfill({json:{apiBase:origin}});
    if(url.pathname==='/profile')return route.fulfill({json:{nickname:id===profileA?'Alice':'Bob',records:[],archivedRecords:[]}});
    if(url.pathname==='/runs'){
      uploads.push(id);
      return route.fulfill(accept?{status:201,json:{id:req.postDataJSON().id}}:{status:503,json:{}});
    }
    if(url.pathname.endsWith('/verify'))return route.fulfill({json:{status:'confirmed'}});
    return route.continue();
  });
  const button=(tab,action)=>tab.locator('[data-action="'+action+'"]').first();
  const ready=tab=>tab.locator('[data-action="continue"]:enabled').waitFor();
  const copies=tab=>tab.evaluate(k=>JSON.stringify([localStorage.getItem(k),localStorage.getItem(k+'.backup')]),key);
  const data=tab=>tab.evaluate(k=>JSON.parse(localStorage.getItem(k)).data,key);
  const check=(ok,message)=>{if(!ok)throw Error(message);};
  try{
    const old=await context.newPage(),tab=await context.newPage();
    for(const t of [old,tab])t.on('pageerror',error=>errors.push(String(error)));
    await old.goto(origin);
    await ready(old);
    // Seed an existing signed-in profile and one authentic unsent proof.
    const queued=await old.evaluate(async({key,profileA,token})=>{
      const replay=await(await fetch('/replays/01.json')).json();
      const run={id:crypto.randomUUID(),replay,status:'pending'};
      localStorage.setItem(key,JSON.stringify({version:2,profile:{id:profileA,token},pending:[run]}));
      return run;
    },{key,profileA,token});
    await old.reload();
    await ready(old);
    await tab.goto(origin);
    await ready(tab);
    await button(tab,'profile').click();
    const file=buffer=>tab.locator('#save-import').setInputFiles({name:'save.json',mimeType:'application/json',buffer});
    await file(Buffer.from(JSON.stringify({version:2,language:'de',timed:{'01':{ticks:36,points:8}},training:{'02':{ticks:50,points:10}}})));
    await button(old,'reload').waitFor();
    await tab.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).data?.timed['01'],key);
    const saved=await copies(tab);
    await Promise.all([old.waitForEvent('close'),old.close({runBeforeUnload:true})]);
    check(await copies(tab)===saved,'Stale tab changed main or backup');
    await file(Buffer.alloc(0));
    await tab.locator('#notice').getByText(/beschädigt/).waitFor();
    await button(tab,'home').click();
    check(await copies(tab)===saved,'Empty import or subsequent navigation changed a copy');
    await button(tab,'profile').click();
    const recover=async(id,name)=>{
      await tab.locator('#recovery').fill(id+'.'+token);
      await button(tab,'recover').click();
      await tab.waitForFunction(name=>document.querySelector('#nickname')?.value===name,name);
    };
    const exact=async()=>check(JSON.stringify((await data(tab)).pending)===JSON.stringify([queued]),'Changed or lost pending run');
    await recover(profileA,'Alice');
    await exact();
    await recover(profileB,'Bob');
    check(!(await data(tab)).pending.length,'Other account inherited an upload');
    await tab.reload();
    await ready(tab);
    await button(tab,'profile').click();
    await recover(profileA,'Alice');
    await exact();
    accept=true;
    await button(tab,'sync').click();
    await tab.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).data.pending[0]?.status==='confirmed',key);
    check(uploads.length>=2&&uploads.every(id=>id===profileA),'Wrong account used to upload proof');
    // Queue two different changes to the same revision before either can write.
    const other=await context.newPage();
    other.on('pageerror',error=>errors.push(String(error)));
    await other.goto(origin);
    await ready(other);
    await button(tab,'home').click();
    for(const t of [tab,other])await button(t,'settings').click();
    const [before]=JSON.parse(await copies(tab));
    await tab.evaluate(k=>new Promise(held=>{
      navigator.locks.request(k,()=>new Promise(release=>{window.releaseSaveLock=release;held();}));
    }),key);
    const volume=(t,n)=>t.locator('[data-volume=music]').evaluate((el,n)=>{
      el.value=String(n);
      el.dispatchEvent(new Event('input',{bubbles:true}));
    },n);
    await volume(tab,0.3);
    await tab.waitForFunction(async k=>(await navigator.locks.query()).pending.some(lock=>lock.name===k),key);
    await volume(other,0.7);
    await tab.waitForFunction(async k=>(await navigator.locks.query()).pending.filter(lock=>lock.name===k).length===2,key);
    // A renderer may acquire the lock before its localStorage cache updates.
    // Freeze its view until reload so only the shared revision can catch this.
    await other.evaluate(([k,old])=>{
      const get=Storage.prototype.getItem;
      Storage.prototype.getItem=function(key){return key===k?old:get.call(this,key);};
    },[key,before]);
    await tab.evaluate(()=>window.releaseSaveLock());
    await button(other,'reload').waitFor();
    check((await data(tab)).music===0.3&&JSON.parse(await copies(tab))[1]===before,'Simultaneous writes lost primary or backup');
    await button(other,'reload').click();
    await ready(other);
    await button(other,'settings').click();
    check(await other.locator('[data-volume=music]').inputValue()==='0.3','Reload failed to adopt the winning save');
    check(!errors.length,errors.join('\n'));
    return {status:'PASS',checks:['stale tab close','empty file','same profile recovery','switch and reload','upload with original profile','simultaneous writes and reload']};
  }finally{await context.close();}
}
