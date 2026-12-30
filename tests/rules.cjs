const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const files=['data.js','settings.js','engine.js'];
vm.runInNewContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n('+checks.toString()+')()', {assert,console,structuredClone,simulate:process.argv.includes('--simulate')});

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
  checkSlots();
  simulateTerm();
  function checkSlots() {
    const forced={...defaults,fishMode:'必触发'};
    const quiet={...defaults,fishMode:'必不触发'};
    assert.equal(fishProbability(0,defaults),0.1);
    assert.equal(fishProbability(100,defaults),0.3);
    assert.equal(fishProbability(1200,defaults).toFixed(4),'0.7928');
    assert.equal(fishProbability(9000,defaults),1);
    assert.equal(fishMultiplier(25,defaults),1+5/30);
    assert.equal(fishMultiplier(225,defaults),1.5);
    assert.equal(fishMultiplier(900,defaults),2);
    for(const [i,x] of [34,134,300,534,834,1200].entries()) {
      const prev=[0,34,134,300,534,834][i];
      assert.equal(growthRate(x-1,defaults),(x-prev)/200);
      assert.equal(growthRate(x,defaults),([134,300,534,834,1200,1200][i]-x)/200);
    }
    const base=fresh(defaults);
    base.completed=[3002,3003,3004,3040,3041].map(id=>({week:1,id}));
    advance(base,defaults,9);
    Object.assign(base.stats,{学业:350,心情:72,智慧值:900,亲密度:100,精力:0});
    const activities=[3008,3010,3009,3015,3016];
    for(const [index,id] of activities.entries()) {
      assert.equal(book.extras[id].length,1);
      assert.equal(book.extras[id][0].id,5001+index);
    }
    assert(!Object.values(book.extras).flat().some(x=>x.id===5006));
    const help=quoteSchedule(base,forced,3010,book.extras[3010][0]);
    assert.equal(help.help.学业,33);
    assert.equal(help.changes.学业,66);
    assert.equal(help.changes.心情,-8);
    assert.equal(help.changes.亲密度,10);
    const cap=structuredClone(base);
    Object.assign(cap.stats,{学业:1199,心情:94,亲密度:1197,智慧值:1200});
    const capped=quoteSchedule(cap,forced,3010,book.extras[3010][0]);
    assert.equal(capped.changes.学业,1);
    assert.equal(capped.help.学业,0);
    assert.equal(capped.changes.亲密度,3);
    assert.equal(capped.changes.心情,-8);
    assert.equal(capped.changes.技术,0);
    assert.equal(quoteSchedule(cap,forced,3015,book.extras[3015][0]).changes.智慧值,0);
    assert.equal(quoteSchedule(cap,forced,3009,book.extras[3009][0]).changes.心情,6);
    const game=structuredClone(base);
    game.stats.心情=60;
    const happy=quoteSchedule(game,forced,3009,book.extras[3009][0]);
    assert.equal(happy.changes.心情,40);
    assert.equal(happy.help.心情,15);
    const tracks=[base,game];
    tracks[1].stats.亲密度=0;
    for (const t of tracks) {
      [3010,3015,3016,3008,3009].forEach((id,i)=>assert(editSchedule(t,i,id)));
      assert(confirmSchedule(t,t===base?forced:quiet));
      assert.equal(t.schedule.active.fish,t===base?2:1);
    }
    assert.notEqual(base.schedule.active.probability,game.schedule.active.probability);
    const original=fresh(defaults);
    original.completed=structuredClone(base.completed);
    advance(original,defaults,9);
    for(let i=0;i<5;i++) editSchedule(original,i,3010);
    assert(confirmSchedule(original,defaults));
    const normal=structuredClone(original), reload=s=>JSON.parse(JSON.stringify(s));
    function play(s,restore,cfg) {
      const start=s.rng;
      for(let i=0;i<5;i++) {
        if (restore) s=reload(s);
        const r=s.schedule.active;
        assert.equal(s.schedule.phase,'playing');
        assert.equal(s.log.length,i);
        runSchedule(s,cfg,r);
        assert(finishSlot(s,cfg,r));
        assert(!finishSlot(s,cfg,r));
        assert.equal(s.log.length,i+1);
        if (restore) s=reload(s);
        assert(!finishSlot(s,cfg));
        runSchedule(s,cfg);
        runSchedule(s,cfg,r);
      }
      assert.equal(start,s.rng);
      assert.equal(s.schedule.phase,'complete');
      assert(closeSchedule(s,cfg));
      assert(!closeSchedule(s,cfg));
      assert.equal(s.week,10);
      return s;
    }
    const result=play(normal,false,defaults);
    assert.deepEqual(reload(result),reload(play(structuredClone(original),true,defaults)));
    assert.equal(new Set(result.weeks[0].results.map(r=>r.roll)).size,5);
    const forcedRun=play(base,true,forced);
    assert.equal(forcedRun.weeks[0].results.map(r=>r.extra.id).join(),'5002,5004,5005,5001,5003');
    const [r1,r2,r3]=forcedRun.weeks[0].results;
    assert.equal(r1.changes.学业,66);
    assert.equal(r2.fish,2);
    assert.equal(r3.fish,1+Math.sqrt(r2.after.智慧值)/30);
    assert.equal(r3.changes.心情,-5);
    assert.equal(r3.before.智慧值,r2.after.智慧值);
    assert.equal(forcedRun.stats.精力,8);
    const quietRun=play(game,false,quiet);
    assert.deepEqual(reload(quietRun.drawn),reload(forcedRun.drawn));
    assert.equal(quietRun.rng,forcedRun.rng);
    assert.equal(quietRun.fishRng,forcedRun.fishRng);
    assert(quietRun.weeks[0].results.every(r=>!r.extra && r.fish===1));
    console.log('PASS probability, bonuses, thresholds, caps, independent draws, playback, skip and reload');
  }
  function simulateTerm() {
    const routes={
      学业:[[3010,3010,3009,3010,3010],[3015,3010,3010,3009,3010]],
      技术:[[3008,3008,3009,3008,3008],[3015,3008,3008,3009,3008]],
      多线:[[3010,3010,3009,3008,3010],[3015,3010,3015,3008,3015],[3010,3016,3008,3016,3015],[3010,3016,3010,3009,3016]]
    };
    if (simulate) {
      const template=fresh(defaults);
      template.completed=[3002,3003,3004,3040,3041].map(id=>({id,week:1}));
      const runs=[];
      let full=0;
      for (let seed=1;seed<=10000;seed++) {
        const s={...template,stats:{...template.stats},fishRng:seed,completed:template.completed.slice(),log:[],weeks:[],pending:[],drawn:[],offered:[]};
        for (let week=1;week<=15;week++) {
          s.week=week;
          const ids=routes.多线[(week>8?2:0)+(week-1)%2];
          s.schedule={phase:'planning',ids:ids.slice(),index:0,results:[]};
          assert(confirmSchedule(s,defaults));
          for(let i=0;i<5;i++) {
            finishSlot(s,defaults);
            runSchedule(s,defaults);
          }
          assert.equal(s.schedule.phase,'complete');
        }
        const row=[s.stats.学业,s.stats.技术,s.stats.智慧值,s.stats.亲密度];
        if(row.slice(0,3).every(v=>v===1200)) full++;
        runs.push(row);
      }
      console.log('15 weeks × 10000 seeds, full',full,'medians',runs[0].map((_,i)=>{
        const values=runs.map(r=>r[i]).sort((a,b)=>a-b);
        return (values[4999]+values[5000])/2;
      }));
    }
    for(const [name,route] of Object.entries(routes)) {
      const cfg={...defaults,fishMode:'必不触发'};
      const s=fresh(cfg);
      startWeek(s);
      const results=[];
      for(let week=1;week<=15;week++) {
        for(const e of activities(s)) if(week===eventById(s,e.schedule.unlock).lo) {
          s.completed.push({week,id:e.schedule.unlock});
        }
        const order=route[(week>8&&name==='多线'?2:0)+(week-1)%2];
        order.forEach((id,i)=>assert(editSchedule(s,i,id)));
        assert(confirmSchedule(s,cfg));
        for(let i=0;i<5;i++) {
          finishSlot(s,cfg);
          runSchedule(s,cfg);
        }
        results.push([s.stats.学业,s.stats.技术,s.stats.智慧值,s.stats.心情]);
        assert(closeSchedule(s,cfg));
      }
      assert.equal(s.schedule.phase,'off');
      assert.equal(s.weeks.length,15);
      assert.equal(s.log.length,75);
      if (name!=='多线') assert.equal(results[11][name==='学业'?0:1],1200);
      advance(s,cfg);
      assert.equal(s.schedule.phase,'off');
      console.log('PASS',name,JSON.stringify(results));
    }
  }
  const g=fresh(defaults);
  startWeek(g);
  assert.equal(g.offered.join(),'3001,3002,3003,3004,3005');
  for (let week=1;week<=17;week++) {
    if (week>1) advance(g,defaults);
    if (week===3) assert(g.offered.includes(3020));
    if (week>=2 && week<=14) {
      assert([3008,3009,3010].every(id=>!g.offered.includes(id)));
      assert.equal(available(g).length,week>=10?5:week>=3?4:3);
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
    const cfg={...defaults,fishMode:'必不触发'};
    function settle(s,c=cfg) {
      while (s.schedule.phase==='playing') {
        const r=s.schedule.active;
        finishSlot(s,c,r);
        runSchedule(s,c,r);
      }
    }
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
    assert.equal(activities(first).length,5);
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
    assert.equal(study.schedule.phase,'playing');
    assert.equal(study.stats.学业,20);
    assert(!act(study,cfg,study.pending[0]));
    settle(study);
    assert.equal(study.schedule.phase,'complete');
    assert.equal(study.stats.学业,44);
    assert.equal(study.stats.精力,8);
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
    confirmSchedule(a,cfg);settle(a);
    assert.equal(eligibility(a),reasons);
    assert.equal(a.schedule.results.map(r=>r.multiplier).join(),'1,0.92,0.84,1.09,1.01');
    assert.equal([a.stats.学业,a.stats.技术,a.stats.心情,a.stats.精力].join(),'28,29,53,8');
    fill(b,[3010,3009,3009,3010,3010]);
    const c=structuredClone(b);
    reorder(c,0,2);
    assert(editSchedule(c,4,null));assert(editSchedule(c,4,3010));
    confirmSchedule(b,cfg);confirmSchedule(c,cfg);settle(b);settle(c);
    assert.equal(c.stats.学业,b.stats.学业+1);
    console.log('PASS first week, greetings, five direct slots, mood and order');

    const limited=structuredClone(first);
    const expensive={...cfg,'3010.cost.精力':1};
    limited.stats.精力=4;
    fill(limited);
    confirmSchedule(limited,expensive);settle(limited,expensive);
    assert.equal(limited.schedule.index,4);
    assert.match(limited.schedule.error,/精力还差 1/);
    const retry=JSON.parse(JSON.stringify(limited));
    runSchedule(retry,expensive);
    assert.equal(retry.schedule.results.length,4);
    retry.stats.精力=1;
    runSchedule(retry,expensive);
    settle(retry,expensive);assert.equal(retry.stats.学业,44);
    skipBlocked(limited,cfg);
    assert.equal(limited.stats.学业,35);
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
    waiting.stats.精力=4;fill(waiting);confirmSchedule(waiting,expensive);settle(waiting,expensive);
    reply(waiting,3039,4020);
    assert.equal(waiting.schedule.index,4);
    assert.equal(waiting.schedule.phase,'blocked');
    assert.equal(waiting.stats.学业,35);
    assert.equal(waiting.stats.心情,32);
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
      if(!fish.pending.some(t=>t.id===3040)) offer(fish,eventById(fish,3040),true);
      reply(fish,3040,4024,measured);
    }
    assert.equal(tokenUsage(fish,2),240);
    advance(fish,measured,3);
    assert.equal(tokenUsage(fish,3),0);
    offer(fish,eventById(fish,3040),true);
    reply(fish,3040,4024,measured);
    assert.equal(tokenUsage(fish,2)+tokenUsage(fish,3),360);
    assert.equal(tokenUsage(JSON.parse(JSON.stringify(fish))),360);
    assert(!('Token' in fish.stats));
    assert.equal(fish.log.filter(l=>l.event===3040 && l.tokens===120 && l.source==='Qtalk').length,3);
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
