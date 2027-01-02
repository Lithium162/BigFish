const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const url='http://127.0.0.1:17361/index.html';
async function test(channel) {
  const chrome=process.env.CHROME_PATH || 'D:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser=await chromium.launch(channel==='chrome' && fs.existsSync(chrome)?{executablePath:chrome,headless:true}:{channel,headless:true});
  try {
    const p=await browser.newPage({viewport:{width:1440,height:900}});
    async function dragSlot(index,target) {
      const box=await p.locator('[data-drag="'+index+'"]').boundingBox();
      const dest=await p.locator(target).first().boundingBox();
      await p.mouse.move(box.x+box.width/2,box.y+box.height/2);
      await p.mouse.down();
      await p.mouse.move(dest.x+dest.width/2,dest.y+dest.height/2,{steps:8});
      await p.mouse.up();
    }
    const errors=[];
    p.on('pageerror',e=>{errors.push(e.message); console.error(e);});
    p.setDefaultTimeout(15000);
    const $=s=>p.locator(s),click=s=>$(s).click(),show=s=>$(s).first().waitFor();
    async function fullscreen() {
      const screen=await $('#desktop').boundingBox();
      const bar=await $('footer').boundingBox();
      assert.equal(bar.y+bar.height,screen.y+screen.height);
      assert.deepEqual(await $('.window').boundingBox(),{...screen,height:bar.y-screen.y});
      assert.equal(await $('.advance').innerText(),'返回桌面');
      assert(await $('.surface').isHidden());
      assert.equal(await $('header button').count(),1);
    }
    async function app(i) {
      if (await $('.window').isVisible()) await click('.advance');
      await click('.apps [data-app="'+i+'"]');
      await fullscreen();
    }
    const contact=i=>click('[data-contact="'+i+'"]');
    async function tankMotion() {
      await show('fish-tank svg');
      assert(await $('.surface > .pet').isHidden());
      assert.equal(await $('.window .pet,fish-tank canvas').count(),0);
      const still=await p.evaluate(()=>['lock14','torso','fish'].map(id=>{
        const attr=id==='lock14'?'d':'transform';
        return [id,attr,document.getElementById(id).getAttribute(attr)];
      }));
      await p.waitForFunction(frame=>frame.every(([id,attr,value])=>
        document.getElementById(id).getAttribute(attr)!==value),still);
    }
    const action=i=>click('[data-action="'+i+'"]');
    const snap=name=>p.screenshot({animations:'disabled',path:path.join(process.env.TEMP,name+'.png')});
    const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem(slot)).game);
    const confirm=async()=>{await click('dialog .primary');await p.waitForFunction(()=>!dialog.open);};
    async function takeExams(w){
      await click('.exam-intro [data-turn]');
      for(let i=0;i<(w===8?1:2);i++){
        assert.equal(await $('[data-strategy]').count(),3);
        await click('[data-strategy="0"]');
        await reload();
      }
      assert.equal(await $('.exam-marks strong').count(),w===8?1:2);
      const results=(await read()).exams;
      if(w===8)assert.equal(await $('.exam-marks strong').innerText(),results[0].grade);
      else {
        assert(results.slice(1).every(r=>!r.revealed));
        assert.doesNotMatch(await $('.exam-marks').innerText(),/优秀|良好|合规|不合格/);
      }
      await click('[data-turn]');
      if(w===15)await click('.exam-intro [data-turn]');
    }
    const nextWeek=async()=>{
      const w=(await read()).week;
      if (await $('.window').isVisible()) await click('.advance');
      await click('.advance');await confirm();
      if(w===8 || w===15) await takeExams(w);
      await p.waitForFunction(n=>game.week===n,w+1);
    };
    const change=async(s,v)=>{await $(s).fill(String(v));await $(s).press('Tab');};
    const waitEnd=i=>p.waitForFunction(id=>game.completed.some(e=>e.id===id),i,{timeout:20000});
    const join=async()=>{await app(1);await action(3023);await confirm();await waitEnd(3023);};
    const ordinary=()=>p.evaluate(()=>localStorage.getItem('qtalk.v7.normal'));
    const legacy=['qtalk.v5.normal','qtalk.v5.test','qtalk.v5.config','qtalk.v5.presets','qtalk.v3.normal','qtalk.v3.test','qtalk.v3.config','qtalk.v3.presets','qtalk.v1.normal','qtalk.v1.test','qtalk.config','qtalk.presets','qtalk.v2.normal','qtalk.v2.test','qtalk.v2.config','qtalk.v2.presets'];
    const add=id=>click('[data-add="'+id+'"]');
    const study=Array(5).fill(3010);
    const reload=async()=>{
      const before=await read();
      await p.reload();
      assert.deepEqual(await read(),before);
    };
    async function plan() {
      if (await $('.window').isVisible()) await click('.advance');
      await click('.advance');
      await fullscreen();
      assert.equal(await $('h1').textContent(),'周日程');
    }
    async function fill(ids=study) {
      await plan();
      for(const id of ids) await add(id);
    }
    async function execute(blocked=false) {
      const w=(await read()).week;
      await p.evaluate(()=>config.instant=true);
      await click('[data-confirm-plan]');await confirm();
      if(blocked) return show('[data-retry]');
      await click('[data-finish-week]:enabled');
      if(w===8 || w===15) await takeExams(w);
      await p.waitForFunction(n=>game.week===n,w+1);
      await show('.receipts');
      assert.equal(await $('[data-week="'+w+'"] [data-slot]').count(),5);
      assert.equal((await read()).week,w+1);
    }
    async function greeting(id,choice) {
      await app(0);
      await contact(await p.evaluate(id=>eventById(game,id).chat,id));
      await action(choice);await waitEnd(id);
      await click('[data-plan-open]');
    }
    async function desktop() {
      assert.match(await $('.wall').evaluate(el=>getComputedStyle(el).backgroundImage),/coast\.png/);
      await click('.start-button');
      assert.deepEqual(await $('#launchers button').allTextContents(),await $('.apps button').allTextContents());
      await p.keyboard.press('Escape');
      assert(await $('#launchers').isHidden());
      await click('.start-button');
      await click('#launchers [data-app="3"]');
      assert(await $('#launchers').isHidden());
      assert.equal(await $('h1').textContent(),'日历');
      assert.equal(await $('.calendar div').count(),16);
      assert.deepEqual(await $('.calendar small').allTextContents(),['期中','期末','结算']);
      assert(await $('.receipts').isVisible());
      assert.equal(await $('.week-grid').count(),0);
      await snap('semester-'+channel);
      await fullscreen();
      const before=await read();
      await click('.advance');
      assert(await $('.apps').isVisible());
      assert.equal(await $('.advance').innerText(),'安排本周日程');
      assert.deepEqual(await read(),before);
      await click('.clock');
      await $('header').dblclick();
      await fullscreen();
      for (const key of ['1','2','3','4','5','ArrowLeft','ArrowRight']) {
        await p.keyboard.down(key);
        assert.equal(await $('.keyboard .pressed').count(),1);
        await p.keyboard.up(key);
        assert.equal(await $('.keyboard .pressed').count(),0);
        assert.equal(p.url(),url);
        await fullscreen();
      }
      await p.keyboard.press('Escape');
      assert(await $('.window').isHidden());
    }
    async function opening() {
      await click('.advance');
      assert.equal(await $('.candidate').count(),0);
      assert.equal(await $('.no-plans').innerText(),'暂无日程');
      await snap('weekly-locked-'+channel);
      await app(0);await contact(await p.evaluate(()=>eventById(game,3002).chat));
      await show('[data-action="4007"]');
      await click('[data-plan-open]');
      assert.equal(await $('.candidate').count(),0);
      assert.equal((await read()).schedule.ids.length,0);
      await greeting(3002,4007);
      assert.equal(await $('[data-add]:enabled').count(),1);
      await add(3010);await add(3010);
      await reload();await click('.advance');
      assert.equal(await $('[data-drag]').count(),2);
      assert.equal(await $('.buffs .buff').count(),5);
      await click('[data-remove="1"]');
      assert.equal(await $('[data-drag]').count(),1);
      await add(3010);
      await dragSlot(1,'.choices');
      for(let i=0;i<4;i++) await add(3010);
      const before=await read();
      await snap('weekly-plan-'+channel);
      await execute();
      const s=await read();
      assert.equal(s.stats.心情,30);
      assert(s.stats.学业>20);
      assert.equal(s.weeks[0].results[4].after.精力,6);
      assert.deepEqual(s.history,before.history);
      assert.deepEqual(s.weeks[0].results.map(r=>r.id),study);
      assert.equal(s.report.repeat.length,1);
      assert.deepEqual(s.report.repeat,[3039]);
      assert.equal(await $('[data-event="3002"]').count(),1);
      await reload();
      console.log(channel,'PASS first-week locks, unlock at END, repeat x5, direct settlement and reload');
    }
    async function finishStory(joined) {
      if(joined) await join();
      await app(1);
      for(let i=1;i<=4;i++) {
        await action(3012);await confirm();await p.waitForFunction(n=>game.stats.精力===n,6-i);
      }
      await fill();await execute();
      const s=await read();
      assert.equal(s.week,3);
      assert.equal(s.weeks[1].results.length,5);
      assert.equal(s.weeks[1].results[4].after.精力,2);
      assert.equal(s.pending.some(e=>e.id===3020),joined);
      assert.match(await $('.receipts').innerText(),joined?/已加入 Bot/:/未加入 Bot/);
      await reload();
      console.log(channel,'PASS zero energy cost, joined =',joined);
    }
    async function special(week) {
      await fill();await click('[data-confirm-plan]');
      const text=await $('dialog p').innerText();
      assert.match(text,week===8?/期中前夕/:/期末前夕/);
      if (week===8) assert.match(text,/学期半日程系统提醒/);
      await click('dialog [value="back"]');
      await app(0);
      if(week===8) {await contact(2002);await waitEnd(3006);}
      await contact(2003);
      await action(week===8?4055:4058);await waitEnd(week===8?3030:3031);
      await click('[data-plan-open]');
      await execute();
    }
    async function termRoute() {
      for(let w=3;w<=15;w++) {
        const s=await read();
        assert.equal(s.week,w);
        assert.equal(s.report.repeat.length,w<=14?1:0);
        if(w===4 || w===7) {
          assert.deepEqual(s.report.repeat,[3039]);
          if(w===7) await fill();
          const original=(await read()).schedule;
          await app(0);await contact(2004);
          const choice=w===4?4018:4020;
          await show('[data-action="'+choice+'"]');
          await reload();await app(0);
          await action(choice);await waitEnd(3039);
          await p.waitForFunction(n=>game.completed.some(e=>e.week===n&&e.id===3039),w);
          const after=await read();
          assert.deepEqual(after.schedule,original);
          assert.equal(after.stats.心情-s.stats.心情,w===4?0:4);
          assert.equal(after.stats.精力,w===4?5:6);
          assert(!after.completed.some(e=>e.week===w&&e.id===3009));
          await click('[data-plan-open]');
          if(w===4) await fill();
          await execute();
          assert.equal(await $('[data-week="'+w+'"] [data-event="3039"]').count(),1);
          if(w===7) await snap('weekly-log');
        } else if(w===8||w===15) await special(w);
        else {await fill();await execute();}
      }
      assert.equal((await read()).weeks.length,15);
      await plan();
      for(let i=0;i<5;i++)await add(3999);
      await click('[data-confirm-plan]');await confirm();
      for(let i=0;i<5;i++)await click('[data-skip-show]:enabled');
      await click('[data-finish-week]:enabled');
      await show('.term-feed');
      assert.match(await $('.term-feed').innerText(),/QBot/);
      await click('[data-turn]');
      assert.match(await $('.term-bar').innerText(),/公开转发/);
      assert.equal(await $('.term-message').count(),3);
      await click('[data-turn]');
      assert.match(await $('.term-notification').innerText(),/王子豪/);
      await click('[data-turn]');
      const {exams,final}=await read();
      assert(exams.every(r=>r.revealed));
      assert.deepEqual(await $('.exam-marks strong').allTextContents(),exams.map(r=>r.grade));
      await click('[data-turn]');
      assert.deepEqual(await $('.term-stats strong').allTextContents(),
        ['学业','技术','亲密度'].map(k=>String(+final.stats[k].toFixed(2))));
      assert.equal((await read()).ending,undefined);
      await click('[data-turn]');
      await reload();
      assert.equal(await $('#chapter button').count(),1);
      assert.match(await $('[data-turn]').textContent(),/进入结局/);
      await click('[data-turn]');
      await reload();
      for(let i=0;i<6 && (await read()).story==='ending';i++){
        await click('[data-turn]');
        await show('#chapter [data-turn]:not(:disabled), #chapter [data-open-report]');
      }
      assert.equal((await read()).story,'thanks');
      await click('[data-open-report]');
      assert.equal((await read()).story,'report');
      const finalSave=await read();
      assert.equal(await $('.report-donut b').innerText(),'75 格');
      await click('[data-report-tab="1"]');
      await click('[data-metric="Token"]');
      await click('[data-report-tab="2"]');
      await $('[data-person]').first().click();
      await show('.relation-quote');
      await click('[data-report-tab="3"]');
      await click('#chapter [data-curve="5001"]');
      await click('#chapter [data-jump-week="1"]');
      await show('#chapter [data-week="1"] .xp-history[open]');
      await click('[data-report-tab="4"]');
      await click('[data-report-tab="5"]');
      assert.equal(await $('#chapter [data-week="16"] [data-slot]').count(),5);
      await click('[data-back-thanks]');
      await click('[data-open-report]');
      assert.deepEqual(await read(),finalSave);
      await reload();
      assert.equal((await read()).weeks.length,16);
      console.log('PASS 1–16, three exams and report');
    }
    const tab=name=>click('[data-tab="'+name+'"]');
    const jump=async n=>{await change('#jumpWeek',n);await click('#jump');};
    const force=async id=>{await change('#eventId',id);await click('#force');};
    const field=k=>'[data-key="'+k+'"] input';
    const search=q=>$('#filter').fill(q);
    async function debugIntro() {
      await click('#chapter [data-skip]');
      assert.equal((await read()).story,'install');
      await click('#chapter [data-turn]');
      await $('#chapter').waitFor({state:'detached'});
      assert(await $('.window').isHidden());
      assert((await read()).pending.some(m=>m.id===3001 && m.unread));
    }
    async function debugRoute() {
      const original=await ordinary();
      await p.goto(url+'?debug=1');
      await debugIntro();
      await tab('tune');await search('3012');
      await change(field('3012.cost.精力'),2);
      assert.match(await $('[data-bill="3012"]').innerText(),/精力 −2/);
      await $('#presetName').fill('学习2');await click('#savePreset');
      const dl=p.waitForEvent('download');await click('#export');
      const file=await (await dl).path();
      assert.deepEqual(JSON.parse(fs.readFileSync(file,'utf8')),{'3012.cost.精力':2});
      await click('#base');await click('#newGame');
      await debugIntro();
      await $('#file').setInputFiles(file);
      await p.waitForFunction(()=>config['3012.cost.精力']===2);
      await search('禁用 Qtalk 输入延迟');await $(field('instant')).check();
      await search('4024');await change(field('4024.cost.Token'),120);
      await tab('live');
      await plan();
      assert.equal(await $('.candidate').count(),0);
      await greeting(3002,4007);
      assert.equal(await $('[data-add]:enabled').count(),1);
      await greeting(3003,4009);await greeting(3004,4011);
      await fill([3010,3009,3009,3010,3008]);
      await snap('weekly-all');
      await dragSlot(1,'[data-drag="0"]');
      assert.equal((await read()).schedule.ids[0],3009);
      await dragSlot(0,'[data-drag="1"]');
      await dragSlot(4,'.choices');
      await add(3010);
      await execute();
      assert((await read()).stats.学业>20);
      await plan();assert.equal(await $('[data-add]:enabled').count(),3);
      await tab('tune');await search('3010');await change(field('3010.cost.精力'),1);await tab('live');
      await change('[data-stat="精力"]',4);
      await fill();await execute(true);
      await reload();await click('.advance');
      await change('[data-stat="精力"]',1);
      await click('[data-retry]');await click('[data-finish-week]:enabled');await show('.receipts');
      assert.equal((await read()).weeks[1].results[4].after.精力,0);
      await app(2);
      const usage=(await read()).tankUsage;
      assert(usage.every(n=>n>=2010000 && n<2100000));
      const total=n=>usage.slice(0,n).reduce((sum,x)=>sum+x,0).toLocaleString('zh-CN');
      assert.equal(await $('[data-usage="term"]').innerText(),total(3));
      for(const week of [3,3,4]) {
        if(week!==(await read()).week) await jump(week);
        await force(3040);await action(4024);
        await p.waitForFunction(()=>!game.pending.some(t=>t.id===3040));
      }
      await reload();await app(2);
      assert.equal(await $('[data-usage="term"]').innerText(),total(4));
      assert.equal(await $('[data-usage="week"]').innerText(),usage[3].toLocaleString('zh-CN'));
      await show('fish-tank svg');
      const scene=await $('fish-tank svg').elementHandle();
      assert(await $('.buffs').isHidden());
      const info=await $('.tank-info').boundingBox(),stats=await $('.stats').boundingBox();
      assert(info.y+info.height<=stats.y && Math.abs(info.x-stats.x)<1);
      assert(await scene.evaluate(svg=>{
        const box=svg.getBoundingClientRect(),matrix=svg.getScreenCTM();
        const view=svg.viewBox.baseVal;
        return Math.abs(view.height*matrix.d-box.height)<1 && view.width*matrix.a>box.width &&
          Math.abs(matrix.e+view.width*matrix.a/2-box.left-box.width/2)<1;
      }));
      await tankMotion();
      await click('fish-tank button');
      await show('.tank-line');
      await click('.close');
      assert(!await scene.evaluate(el=>el.isConnected));
      await show('.surface > .pet:enabled');
      assert(await $('.tank-info').isHidden());
      await app(2);
      assert(await scene.evaluate(el=>el.isConnected));
      await snap('weekly-usage');
      await click('[data-fish-chat]');
      await show('.thread');
      assert.equal((await read()).contact,2001);
      assert(await $('.tank-info').isHidden());
      await app(3);
      assert.equal(await $('[data-event="3040"]').count(),3);
      for (const [event,choice] of [[3038,4016],[3019,4035],[3029,4053]]) {
        await force(event);await action(choice);await waitEnd(event);
      }
      assert.equal((await read()).stats.精力,1);
      assert.equal((await read()).schedule.index,0);
      await tab('result');await show('#result .log');await tab('live');
      await click('#restore');assert.equal((await read()).schedule.ids.length,0);
      await click('#redraw');assert.equal((await read()).report.repeat.length,1);
      await jump(6);
      await force(3039);await action(4018);await waitEnd(3039);
      assert.equal((await read()).schedule.ids.length,0);
      await fill();
      const queued=(await read()).schedule;
      await force(3039);await action(4020);
      await p.waitForFunction(()=>!game.pending.some(p=>p.id===3039));
      assert.deepEqual((await read()).schedule,queued);
      await jump(8);await special(8);
      await jump(15);await special(15);
      assert.equal((await read()).week,16);
      await click('#collapse');
      assert.equal(await ordinary(),original);
      console.log('PASS debug costs, retry, Token usage, 3021, jump/restore and isolated saves');
    }
    try {
      await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
      await show('.surface > .pet:enabled');
      const canvas=await $('.pet canvas').elementHandle();
      if(await $('#chapter[open]').count()){
        await click('#chapter [data-turn]');
        await p.locator('#chapter').waitFor({state:'detached'});
        assert(await p.locator('.window').isHidden());
      }
      await click('.surface > .pet');
      await p.keyboard.press('a');
      assert.equal(await $('.surface > .pet').evaluate(el=>getComputedStyle(el).outlineStyle),'none');
      await p.keyboard.press('Tab');
      assert(await $('.apps button').first().evaluate(el=>el.matches(':focus-visible') && getComputedStyle(el).outlineStyle==='solid'));
      await app(2);
      await tankMotion();
      await click('.close');
      assert(await canvas.isVisible());
      await app(2);
      await tankMotion();
      console.log('PASS local file tank animation and reopen');
      await p.goto(url);
      await show('#chapter[data-page="trend"]');
      await show('#chapter[data-page="install"]');
      await p.reload();
      assert.equal((await read()).story,'install');
      const frame=await $('#chapter').boundingBox(),screen=await $('#desktop').boundingBox();
      for(const key of Object.keys(frame)) assert(Math.abs(frame[key]-screen[key])<1);
      await click('#chapter [data-turn]');
      await p.locator('#chapter').waitFor({state:'detached'});
      assert(await p.locator('.window').isHidden());
      await p.evaluate(keys=>keys.forEach(k=>localStorage.setItem(k,'legacy')),legacy);
      await p.reload();
      await desktop();
      if (!process.argv.includes('--debug-only')) {
        assert.equal(await $('#debug,.wallet').count(),0);
        assert.equal((await read()).week,1);
        await opening();await finishStory(channel==='chrome');
        if(channel==='msedge') await termRoute();
      }
      if(channel==='msedge') await debugRoute();
      assert(await p.evaluate(keys=>keys.every(k=>localStorage.getItem(k)==='legacy'),legacy));
      assert.deepEqual(errors,[]);
      console.log('PASS desktop, start menu, keyboard, legacy keys, no browser errors',channel,browser.version());
    } catch(err) {
      await snap('qtalk-failure-'+channel);
      console.error(p.url(),(await $('body').innerText()).slice(0,800));
      throw err;
    }
  } finally { await browser.close(); }
}
async function main(){
  await test('msedge');
  if(!process.argv.includes('--debug-only')) await test('chrome');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
