const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const files=['data.js','settings.js','engine.js'];
vm.runInNewContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n('+checks.toString()+')()', {assert,console,structuredClone});

function checks() {
  for (const n of [8,13,20]) {
    const s=fresh(defaults);
    s.events=Array.from({length:n},(_,i)=>({...eventById(s,3032),id:i}));
    s.plan=plan(s,2,14);
    const slots=Object.values(s.plan.slots);
    assert.equal(slots.filter(x=>x===1).length,({8:8,13:13,20:6})[n]);
    assert.equal(slots.filter(x=>x===2).length,n===20?7:0);
    for (let w=2;w<=14;w++) {
      advance(s,defaults);
      assert.equal(s.report.once.length,slots[w-2]);
    }
    assert.equal(new Set(s.drawn.map(e=>e.id)).size,n);
    assert.equal(s.completed.length,0);
    console.log('PASS T='+n,slots.join(' '));
  }
  const s=fresh(defaults);
  const base=eventById(s,3032);
  s.events=[{...base,id:1,lo:2,hi:2,pre:'999'},{...base,id:2,lo:3},{...base,id:3,lo:4}];
  s.plan={N2:1,slots:{2:1,3:0,4:1,5:1}};
  advance(s,defaults);
  assert.equal(s.carry,1);
  s.completed.push({id:999});
  advance(s,defaults);
  assert.equal(s.report.once.join(), '2');
  assert.equal(s.report.reasons[1],'已过期');
  advance(s,defaults);
  assert.equal(s.report.reasons[2],'已抽中');
  assert.equal(s.report.once.join(),'3');
  advance(s,defaults);
  assert.equal(s.carry,0);
  assert.equal(s.report.remaining,1);
  console.log('PASS shortage, expiration and no repeat without participation');
  checkWeek();
  const g=fresh(defaults);
  startWeek(g);
  assert.equal(g.offered.join(),'3001,3002,3003,3004,3005');
  for (let week=1;week<=17;week++) {
    if (week>1) advance(g,defaults);
    if (week===3) assert(g.offered.includes(3020));
    if (week>=2 && week<=14) {
      assert([3008,3009,3010].every(id=>!g.offered.includes(id)));
      assert.equal(available(g).length,3);
      assert.equal(g.report.repeat.length,1);
    }
    const rng=g.rng;
    for (const p of [...g.pending]) {
      if (!p.chat) act(g,defaults,p);
      else while (g.pending.includes(p)) {
        if (!p.waiting) playOne(g,p);
        else {
          const o=book.choices.filter(t=>t.node===p.node).at(-1);
          const bill=act(g,defaults,p,o);
          assert(bill);
          assert(!act(g,defaults,p,o));
        }
      }
    }
    assert.equal(g.rng,rng);
  }
  assert(done(g,3007));
  function checkWeek() {
    const cfg=defaults;
    function reply(s,event,id,c=cfg) {
      const p=s.pending.find(t=>t.id===event);
      assert(p,'missing event '+event);
      while (!p.waiting) playOne(s,p);
      const o=book.choices.find(t=>t.id===id);
      assert(act(s,c,p,o));
      assert(!act(s,c,p,o));
      while(s.pending.includes(p)) playOne(s,p);
    }
    const fill=(s,ids=Array(5).fill(3010))=>ids.forEach((id,i)=>assert(editSchedule(s,i,id)));
    const first=fresh(cfg);
    startWeek(first);
    assert.equal(first.schedule.phase,'planning');
    assert.equal(activities(first).length,3);
    assert.equal(available(first).length,0);
    assert(!editSchedule(first,0,3010));
    resumeGreeting(first,3002);
    const p=current(first,2004);
    while(!p.waiting) playOne(first,p);
    assert.equal(available(first).length,0);
    const choice=book.choices.find(o=>o.id===4007);
    act(first,cfg,p,choice);
    assert.equal(available(first).length,0);
    while(first.pending.includes(p)) playOne(first,p);
    assert.equal(available(first).map(e=>e.id).join(),'3010');
    assert(!confirmSchedule(first,cfg));
    const study=structuredClone(first);
    fill(study);
    assert(!editSchedule(study,5,3010));
    const before=JSON.stringify([study.pending,study.history,study.drawn]);
    assert(confirmSchedule(study,cfg));
    assert(!confirmSchedule(study,cfg));
    assert.equal(study.schedule.phase,'complete');
    assert.equal(study.stats.学业,45);
    assert.equal(study.stats.精力,3);
    assert.equal(study.schedule.results.map(r=>r.position).join(),'1,2,3,4,5');
    assert.equal(JSON.stringify([study.pending,study.history,study.drawn]),before);
    assert(closeSchedule(study,cfg));
    assert(!closeSchedule(study,cfg));
    assert.equal(study.week,2);
    assert.equal(available(study).map(e=>e.id).join(),'3010');
    assert.equal(study.report.reasons[3039],'');
    assert.equal(study.report.reasons[3018],'');
    assert.match(study.report.reasons[3037],/3003/);
    assert.match(study.report.reasons[3019],/3004/);

    const a=structuredClone(first);
    reply(a,3003,4009);reply(a,3004,4011);
    assert.equal(available(a).length,3);
    const b=structuredClone(a);
    fill(a,[3010,3008,3009,3008,3010]);
    const eligibility=s=>[3017,3018,3019,3037,3038,3039].map(id=>excluded(s,eventById(s,id))).join();
    const reasons=eligibility(a);
    confirmSchedule(a,cfg);
    assert.equal(eligibility(a),reasons);
    assert.equal(a.schedule.results.map(r=>r.multiplier).join(),'1,1,1,1.05,1.05');
    assert.equal([a.stats.学业,a.stats.技术,a.stats.心情,a.stats.精力].join(),'30,30,65,3');
    fill(b,[3010,3009,3009,3010,3010]);
    const c=structuredClone(b);
    reorder(c,0,2);
    assert(editSchedule(c,4,null));assert(editSchedule(c,4,3010));
    confirmSchedule(b,cfg);confirmSchedule(c,cfg);
    assert.equal(c.stats.学业,b.stats.学业+1);
    console.log('PASS first week, greetings, five direct slots, mood and order');

    const limited=structuredClone(first);
    limited.stats.精力=4;
    fill(limited);
    confirmSchedule(limited,cfg);
    assert.equal(limited.schedule.index,4);
    assert.match(limited.schedule.error,/精力还差 1/);
    const retry=JSON.parse(JSON.stringify(limited));
    runSchedule(retry,cfg);
    assert.equal(retry.schedule.results.length,4);
    retry.stats.精力=1;
    runSchedule(retry,cfg);
    assert.equal(retry.stats.学业,45);
    skipBlocked(limited,cfg);
    assert.equal(limited.stats.学业,40);
    assert.equal(limited.completed.filter(r=>r.id===3010).length,4);
    assert(limited.schedule.results[4].reason);
    assert(closeSchedule(limited,cfg));

    // 同一种子、同一问候，前一周即使未排学习，仍然可以抽到 3039。
    const blank=structuredClone(first);
    for(let week=2;week<=4;week++) {
      advance(blank,cfg);
      if (week>2) advance(study,cfg);
      assert.equal(study.report.repeat.join(),blank.report.repeat.join());
    }
    assert.equal(blank.report.repeat.join(),'3039');
    for(const id of [4018,4020]) {
      const s=structuredClone(blank);
      if (id===4020) fill(s);
      const planBefore=JSON.stringify(s.schedule);
      reply(s,3039,id);
      assert.equal(JSON.stringify(s.schedule),planBefore);
      assert(!done(s,3009)&&!done(s,3010));
      assert.equal(s.log.at(-1).option,id);
      assert.equal([s.stats.精力,s.stats.心情,s.stats.学业].join(),id===4018?'7,60,26':'8,64,20');
    }
    const waiting=structuredClone(blank);
    waiting.stats.精力=4;fill(waiting);confirmSchedule(waiting,cfg);
    reply(waiting,3039,4020);
    assert.equal(waiting.schedule.index,4);
    assert.equal(waiting.schedule.phase,'blocked');
    assert.equal(waiting.stats.学业,40);
    assert.equal(waiting.stats.心情,64);
    for(const [ev,id,cost,mood] of [[3037,4015,0,0],[3038,4017,0,0],[3038,4016,2,12],[3019,4035,2,15],[3029,4053,1,8]]) {
      const s=fresh(cfg);
      advance(s,cfg,2);
      offer(s,eventById(s,ev),true);
      reply(s,ev,id);
      assert.equal(s.stats.精力,8-cost);
      assert.equal(s.stats.心情,60+mood);
      assert.equal(s.schedule.index,0);
      assert(!('资金' in s.stats));
    }
    console.log('PASS insufficient energy, retry, skip, independent invitation branches and costs');

    const fish=fresh(cfg);
    const measured={...cfg,'4024.cost.Token':120};
    advance(fish,measured,2);
    for(let i=0;i<2;i++) {
      if(!fish.pending.some(t=>t.id===3015)) offer(fish,eventById(fish,3015),true);
      reply(fish,3015,4024,measured);
    }
    assert.equal(tokenUsage(fish,2),240);
    advance(fish,measured,3);
    assert.equal(tokenUsage(fish,3),0);
    offer(fish,eventById(fish,3015),true);
    reply(fish,3015,4024,measured);
    assert.equal(tokenUsage(fish,2)+tokenUsage(fish,3),360);
    assert.equal(tokenUsage(JSON.parse(JSON.stringify(fish))),360);
    assert(!('Token' in fish.stats));
    assert.equal(fish.log.filter(l=>l.event===3015 && l.tokens===120 && l.source==='Qtalk').length,3);
    assert.equal(tokenUsage(study),0);
    const test=fresh(cfg);
    advance(test,cfg,2);
    const course=test.pending.find(t=>t.id===3012);
    assert(!act(test,{...cfg,'3012.require':'选项=4018'},course));
    assert(act(test,{...cfg,'3012.cost.精力':0,'3012.require':'技术>=20'},course));
    assert(!act(test,cfg,course));
    assert.equal(test.stats.精力,8);
    const extra=eventById(test,3008);
    extra.subtype='随机日程';extra.trigger='随机';extra.repeat=false;extra.pre='3023';
    assert(!available(test).includes(extra));
    act(test,cfg,test.pending.find(p=>p.id===3023));
    assert(available(test).includes(extra));
    assert(!test.offered.includes(extra.id));
    extra.subtype='随机附加事件';
    assert(!available(test).includes(extra));
    console.log('PASS no Token balance, usage by source and week, conditions, single settlement');
  }
}
