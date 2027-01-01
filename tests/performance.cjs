const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const url='http://127.0.0.1:17361/index.html?debug=1';
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try {
    const p=await browser.newPage({viewport:{width:1440,height:900}});
    const errors=[];
    p.on('pageerror',e=>{errors.push(e.message);console.error(e)});
    p.setDefaultTimeout(12000);
    const click=s=>p.locator(s).click();
    const snap=name=>p.screenshot({path:path.join(process.env.TEMP,'fish-'+name+'.png')});
    const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem(slot)).game);
    await p.goto(url);
    for(const id of [5001,5002,5003,5004,5005]) {
      await p.selectOption('#xpId',String(id));await click('#xpAdd');
    }
    await p.evaluate(()=>{
      for(const id of [3002,3003,3004,3040,3041]) game.completed.push({id,week:1});
      for(const [k,v] of Object.entries({学业:350,心情:72,智慧值:900,亲密度:100,精力:0})) setPanel(game,config,k,v);
      game.pending=[];
      updateView();
    });
    await click('#collapse');
    await click('.advance');
    for (const id of [3010,3008,3009,3015,3016]) await click('[data-add="'+id+'"]');
    const base=await p.evaluate(()=>localStorage.getItem(slot));
    const routes=[];
    for (const route of ['normal','skip','reload']) {
      if (routes.length) {
        await p.evaluate(save=>localStorage.setItem(slot,save),base);
        await p.reload();await click('#collapse');await click('.advance');
      }
      await click('[data-confirm-plan]');await click('dialog .primary');
      for(let i=0;i<5;i++){
        await p.waitForFunction(n=>game.schedule.phase==='playing'&&game.schedule.index===n,i);
        const before=await state();
        assert(await p.isDisabled('[data-finish-week]'));
        assert.equal(await p.locator('.stat').count(),5);
        await p.waitForFunction(()=>document.querySelector('.illustration img').naturalWidth===720);
        if (route==='normal' && i===1) await snap('research');
        assert.equal(before.schedule.active.extra.id,[5002,5001,5003,5004,5005][i]);
        if(route==='normal') {
          await p.waitForSelector('.speaking .narration');
          if(i===0) {
            assert(await p.locator('.surface > .pet').isHidden());
            assert.equal(await p.locator('.window .pet,.show-pet').count(),0);
            await p.waitForSelector('.slide-bubble');
            await p.waitForTimeout(480);await snap('study');
            assert.equal(await p.locator('.fish-line').count(),0);
          }
        } else {
          if(route==='reload' && i===0) {
            await p.waitForSelector('.speaking');
            await click('.advance');
            await p.waitForSelector('.surface .apps');
            await click('.advance');
            await p.reload();await click('#collapse');
            assert.deepEqual((await state()).schedule.active,before.schedule.active);
          }
          await p.evaluate(()=>{const btn=document.querySelector('[data-skip-show]');btn.click();btn.click();});
        }
        await p.waitForSelector('.paid');
        if(i===0) {
          const text=await p.innerText('.payout');
          assert.match(text,/学业进度/);assert.match(text,/帮助/);assert.equal((await state()).stats.亲密度,100);
          if(route==='normal') await snap('payout');
          if(route==='reload') {
            await p.reload();
            assert.equal((await state()).schedule.results.length,1);
          }
        }
      }
      await p.waitForSelector('.week-report');
      assert.equal(await p.locator('.week-report .receipt').count(),5);
      assert.equal((await state()).week,1);
      assert.equal(await p.locator('.week-report [data-locate]').count(),4);
      await p.locator('.week-report [data-locate]:enabled').first().click();
      assert(await p.isEnabled('[data-finish-week]'));
      if(route==='reload') {
        await p.reload();
        await p.waitForSelector('.week-report');
        assert.equal((await state()).week,1);
      }
      await p.evaluate(()=>{const b=document.querySelector('[data-finish-week]');b.click();b.click();});
      await p.waitForSelector('.receipts');
      assert(await p.isHidden('.stats'));
      const g=await state();
      assert.equal(g.week,2);assert.equal(g.weeks.length,1);assert.equal(g.weeks[0].results.length,5);
      assert.equal(g.log.filter(r=>r.position).length,5);
      routes.push(g);
      assert.deepEqual(g,routes[0]);
      console.log('PASS',route,g.stats);
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
