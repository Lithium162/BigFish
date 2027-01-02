const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try {
  const p=await b.newPage({viewport:{width:1440,height:900}});
  p.setDefaultTimeout(6000);
  p.on('pageerror',console.error);
  const click=s=>p.locator(s).click();
  await p.goto(require('node:url').pathToFileURL(require('node:path').resolve('index.html')).href+'?debug=1');
  await click('#chapter [data-skip]');
  await click('#chapter [data-turn]');
  await p.waitForFunction(()=>music.currentTime>0);
  assert.equal(await p.evaluate(()=>music.volume),0.1);
  assert(await p.evaluate(()=>document.querySelector('.apps').getBoundingClientRect().bottom<document.querySelector('footer').getBoundingClientRect().top));
  await click('.apps [data-app="4"]');
  await click('.radio .repeat');
  assert(await p.evaluate(()=>music.loop));
  await click('.radio .skip');
  await p.waitForFunction(()=>music.currentTime>0 && music.src.includes('Nor'));
  await p.locator('.radio input').fill('12');
  await click('.advance');
  assert(await p.evaluate(()=>music.volume===0.12 && !music.paused));
  await click('.apps [data-app="4"]');
  await click('.toggle');
  assert(await p.evaluate(()=>music.paused));
  await click('.toggle');
  await p.evaluate(()=>music.currentTime=music.duration-0.3);
  await p.waitForFunction(()=>music.currentTime<1 && !music.paused && music.src.includes('Nor'));
  await click('.repeat');
  for(const i of [2,3,0]){
    await p.evaluate(()=>music.currentTime=music.duration-0.25);
    await p.waitForFunction(i=>music.src.endsWith(encodeURIComponent(bgmFiles[i])) && music.currentTime>0,i);
  }
  await click('[data-tab="tune"]');
  await p.fill('#filter','背景音乐默认音量');
  await p.fill('[data-key="bgmVolume"] input','17');
  await p.keyboard.press('Tab');
  await p.waitForFunction(()=>music.volume===0.17);
  await p.reload();
  assert.equal(await p.evaluate(()=>music.volume),0.17);
  console.log('PASS playlist, controls and background playback');
 } finally {await b.close()}
})();
