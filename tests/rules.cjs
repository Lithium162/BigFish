const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const files=['data.js','settings.js','engine.js'];
vm.runInNewContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n('+checks.toString()+')()', {assert,console,structuredClone,simulate:process.argv.includes('--simulate')});

function checks() {
  for(const [i,limits] of [[0,[300,450,650]],[1,[600,850,1150]],[2,[600,850,1150]]]){
    for(const [n,threshold] of limits.entries()){
      for(const diff of [-.01,0]){
        const p=threshold-30+diff;
        assert.equal(assess(i,{学业:p,技术:p,心情:60},0).grade,grades[n+Number(diff===0)]);
      }
    }
    for(const [mood,bonus] of [[19,-20],[20,10],[39,10],[40,30],[59,30],[60,50],[79,50],[80,80]]){
      assert.equal(assess(i,{学业:0,技术:0,心情:mood},1).bonus,bonus);
    }
    for(const mood of [0,60,100]){
      const snapshot={学业:0,技术:0,心情:mood};
      const p=.15+.004*mood;
      assert.equal(assess(i,snapshot,2,()=>p-.001).grade,grades[1]);
      assert.equal(assess(i,snapshot,2,()=>p).grade,grades[0]);
    }
  }
  for(const [bits,id] of [3051,3053,3052,3054,3051,3053,3052,3055].entries()){
    const state={progress:{学业:bits&4?1000:999.99,技术:bits&2?1000:999.99},stats:{亲密度:bits&1?1000:999}};
    assert.equal(endingFor(qualify(state)),id);
  }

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
    const cfg=defaults;
    const init=()=>{const s=fresh(cfg);startWeek(s);return s;};
    const s=init();
    assert.equal(s.stats.精力,6);
    assert.equal(rank(s),0);
    assert.equal(panelScore(215,cfg),41.5);
    for(const p of [0,190,199.99,200,400,600,800,999.9,1000,1200]) {
      s.progress.学业=p;
      assert.equal(qualify(s).学业,p>=1000);
      assert.equal(rank(s,'学业'),Math.floor(p/200));
    }
    for(const n of [20,60,100]) {
      const g=init();g.stats.心情=n;advance(g,cfg);
      assert.equal(g.stats.心情,({20:30,60:60,100:90})[n]);
      assert.equal(g.stats.精力,6);
    }
    const g=init();
    g.completed=[3002,3003,3004,3040,3041].map(id=>({id,week:1}));
    advance(g,cfg);
    const full=structuredClone(g);
    give(full,5002,3,3012);
    assert.equal(skill(full,5002).level,2);
    give(full,5002,11,3012);
    const finalOffer=quoteAction(full,cfg,4019);
    assert.equal(finalOffer.reward.earned,1);
    charge(full,cfg,{id:3039},4019,finalOffer);
    assert.equal(full.xp[5002],15);
    assert.equal(full.stats.精力,4);
    assert.equal(fmt(full.progress.学业-g.progress.学业),"20");
    const maxed=quoteAction(full,cfg,3012);
    assert.equal(maxed.reward.earned,0);
    assert(maxed.summary.includes('已满级'));
    const prior=full.flows.length;
    assert(act(full,cfg,full.pending.find(p=>p.id===3012)));
    assert.equal(full.flows.length,prior);
    assert.equal(full.stats.精力,3);
    assert.equal(fmt(full.progress.学业-g.progress.学业),"25");
    setPanel(full,cfg,'智慧值',134);
    give(full,5002,1,3012);
    give(full,5001,1,3014);
    assert.equal(full.xp[5001],1);
    for(const id of Object.keys(full.xp)) give(full,+id,15,'调试',true);
    setPanel(full,cfg,'智慧值',834);
    const frozen=full.flows.length;
    advance(full,cfg);
    assert.equal(full.flows.length,frozen);
    assert(!full.firstGift);
    for (const n of [16]){
      advance(full,cfg,n);
      assert.equal(full.flows.length,frozen);
    }
    const allWeek=structuredClone(g);
    give(allWeek,5002,1,3012);
    const sourceXp=allWeek.xp[5002];
    previewPlan(allWeek,cfg,[3010,3010,3010,3010,3010]);
    assert.equal(allWeek.xp[5002],sourceXp);
    const late=structuredClone(g);
    advance(late,cfg,14);
    give(late,5002,15,3012);
    const lateStart=late.progress.学业;
    for(let j=0;j<2;j++) assert(act(late,cfg,late.pending.find(p=>p.id===3012)));
    assert.equal(late.xp[5002],15);
    assert.equal(late.flows.length,1);
    assert.equal(late.stats.精力,4);
    assert(Math.abs(late.progress.学业-lateStart-10)<1e-7);
    const fullChoice=quoteAction(late,cfg,4019);
    assert.equal(fullChoice.reward.earned,0);
    const preChoice=late.progress.学业;
    charge(late,cfg,{id:3039},4019,fullChoice);
    assert.equal(late.stats.精力,2);
    assert.equal(fmt(late.progress.学业-preChoice),'20');
    assert.equal(late.flows.length,1);
    const lateBonus=structuredClone(g);
    give(lateBonus,5005,2,3062);
    assert.equal(skill(lateBonus,5005).level,2);
    assert.equal(lateBonus.flows[0].before,0);
    assert.equal(lateBonus.flows[0].after,2);
    const crossing=structuredClone(g);
    crossing.xp[5002]=1;
    crossing.xp[5004]=3;
    setPanel(crossing,cfg,'智慧值',532);
    const orderTest=[3015,3010,3009,3010,3010];
    const adjusted=previewPlan(crossing,cfg,orderTest);
    assert.equal(adjusted[1].changes.智慧值,2);
    assert.notEqual(adjusted[1].changes.学业,adjusted[3].changes.学业);
    crossing.schedule.ids=orderTest;
    assert(confirmSchedule(crossing,cfg));
    for(const expected of adjusted) {
      const played=finishSlot(crossing,cfg);
      assert.deepEqual(played.changes,expected.changes);
      runSchedule(crossing,cfg);
    }
    const bonusFull=structuredClone(g);
    bonusFull.xp[5002]=15;
    setPanel(bonusFull,cfg,'智慧值',134);
    give(bonusFull,5002,1,3012);
    assert(bonusFull.firstGift);
    assert.equal(bonusFull.flows.length,0);
    give(bonusFull,5001,1,3014);
    assert.equal(bonusFull.xp[5001],1);
    const repeated=structuredClone(g);
    setPanel(repeated,cfg,'智慧值',50);
    const startState=structuredClone(repeated);
    for(const [xp,level] of [0,1,3,6,10,15].entries()){
      repeated.xp[5002]=level;
      const r=quoteSchedule(repeated,cfg,3010);
      assert.equal(r.ability.level,xp);
      assert(Math.abs(r.help.学业-r.baseActual.学业*xp/10)<1e-7);
    }
    repeated.progress.学业=1199;
    assert.equal(quoteSchedule(repeated,cfg,3010).help.学业,0);
    startState.xp[5002]=3;
    startState.schedule.ids=Array(5).fill(3010);
    assert(confirmSchedule(startState,cfg));
    for(let i=0;i<5;i++) {
      assert.equal(startState.schedule.active.repeatSkill,i>0);
      finishSlot(startState,cfg);runSchedule(startState,cfg);
    }
    assert(closeSchedule(startState,cfg));
    assert.equal(quoteSchedule(startState,cfg,3010).ability.level,2);
    const course=()=>g.pending.find(x=>x.id===3012);
    const start=g.progress.学业;
    assert(quoteAction(g,cfg,3012).summary.includes('5002')||quoteAction(g,cfg,3012).summary.includes(skillNames[5002]));
    assert.equal(g.xp[5002],0);
    assert(act(g,cfg,course()));assert(act(g,cfg,course()));
    assert.equal(g.stats.精力,4);assert.equal(g.progress.学业-start,10);
    const order=[3008,3010,3010,3010,3009];
    const snap=JSON.stringify(g);
    const preview=previewPlan(g,cfg,order);
    assert.equal(preview.map(r=>r.extra?.id).join(),',5002,5002,5002,');
    assert.equal(JSON.stringify(g),snap);
    g.schedule.ids=order;
    assert(confirmSchedule(g,cfg));
    while (g.schedule.phase==='playing') {
      const r=g.schedule.active;
      assert.equal(r.summary,preview[g.schedule.index].summary);
      assert(finishSlot(g,cfg,r));assert(!finishSlot(g,cfg,r));
      runSchedule(g,cfg,r);
    }
    assert.equal(g.xp[5002],2);
    assert.equal(g.stats.亲密度,0);
    assert(closeSchedule(g,cfg));assert(!closeSchedule(g,cfg));
    const t=init();
    setPanel(t,cfg,'智慧值',50);t.xp[5005]=7;
    const plugin=quoteSchedule(t,cfg,3016);
    assert.equal(fmt(plugin.changes.技术),"22.5");
    assert.equal(fmt(plugin.changes.智慧值),"56.25");
    assert.equal(plugin.changes.心情,-5);
    t.stats.心情=90;t.xp[5003]=15;
    const play=quoteSchedule(t,cfg,3009);
    assert.equal(play.changes.心情,10);assert.equal(play.help.心情,0);
    setPanel(t,cfg,'智慧值',134);give(t,5002,2,4019);give(t,5001,1,3014);
    assert.equal(t.xp[5002],3);assert.equal(t.xp[5001],1);
    advance(t,cfg);assert(!t.firstGift);assert.equal(t.xp[5002],3);
    setPanel(t,cfg,'智慧值',300);t.xp[5004]=1;
    assert(quoteSchedule(t,cfg,3015).help.技术>0);
    setPanel(t,cfg,'智慧值',534);
    assert.equal(fmt(quoteSchedule(t,cfg,3010).changes.智慧值),"2");
    t.completed.push({id:3002,week:1});setPanel(t,cfg,'智慧值',834);advance(t,cfg);
    assert.equal(t.flows.filter(f=>f.source==='周初').length,1);
    setPanel(t,cfg,'智慧值',1200);t.xp[5002]=15;
    assert(quoteSchedule(t,cfg,3010).fish>2);
    const fish=init();
    for(let i=1;i<=13;i++){
      beginTalk(fish);
      assert.equal(fish.stats.精力,4);
      nextLine(fish,cfg);
      const copy=JSON.parse(JSON.stringify(fish));
      assert.equal(copy.conversation.index,1);
      while(fish.conversation) nextLine(fish,cfg);
      assert.equal(fish.talks.at(-1).stage,i>1&&i%2?100*(i-1):0);
      assert.equal(qualify(fish).亲密度,i>=10);
      beginTalk(fish);assert(!fish.conversation);
      advance(fish,cfg);
    }
    assert.equal(fish.seen.length,6);
    const last=init();advance(last,cfg,15);last.stats.亲密度=1200;
    last.schedule.phase='complete';assert(!closeSchedule(last,cfg));assert(last.conversation.replay);
    while(last.conversation) nextLine(last,cfg);
    last.storyDone={15:true};assert(closeSchedule(last,cfg));assert.equal(last.week,16);assert.equal(last.seen.join(),'1200');
    assert.equal(last.stats.心情,60);assert.equal(semester(last).谈心次数,0);
    for(const joined of [true,false]) for(const known of [true,false]) {
      const q=init();
      if(joined) q.completed.push({id:3023});
      if(known) q.completed.push({id:3020});
      q.count=0;advance(q,cfg,14);
      assert.equal(q.offered.includes(3021),joined&&known);
      assert(!done(q,3021));
    }
    const normalTopics=book.topics;
    book.topics=normalTopics.filter(t=>!t.stage).slice(0,1);
    const repeatTalk=init();
    for(let week=1;week<=2;week++){
      beginTalk(repeatTalk);
      while(repeatTalk.conversation) nextLine(repeatTalk,cfg);
      advance(repeatTalk,cfg);
    }
    assert.equal(repeatTalk.talks[0].id,repeatTalk.talks[1].id);
    book.topics=normalTopics;
    for(const prior of [true,false]){
      const q=init();
      q.completed.push({id:3023},{id:3020});
      if(prior) q.consultWeek=10;
      q.count=prior?0:100;
      advance(q,cfg,14);
      assert.equal(q.offered.filter(id=>id===3021).length,prior?0:1);
      assert(!q.guaranteed);
      assert(!done(q,3021));
    }
    console.log('PASS progress, 5 helps, invitation bonus, talks, final replay, consultation');
  }
  for(let bits=0;bits<8;bits++){
    const s=fresh(defaults);
    s.completed=[3002,3003,3004].map(id=>({week:1,id}));
    startWeek(s);
    for(let week=1;week<=15;week++){
      if(bits&1 && week>=2 && week<=11){
        beginTalk(s);
        while(s.conversation) nextLine(s,defaults);
      }
      if(week>=2 && week<=14){
        for(const id of [3012,3014,3013]) assert(act(s,defaults,s.pending.find(p=>p.id===id)));
      }
      const major=bits&4?3010:3008;
      const alt=bits&6;
      s.schedule.ids=alt===6?[3009,3010,3008,3010,3008]:
        alt?[major,major,3009,major,major]:Array(5).fill(3009);
      assert(confirmSchedule(s,defaults));
      for(let j=0;j<5;j++){finishSlot(s,defaults);runSchedule(s,defaults);}
      s.storyDone={8:true,15:true};
      closeSchedule(s,defaults);
    }
    const mask=Object.values(s.final.ss).map(Number).join('');
    console.log('路线',bits,mask,endingFor(s.final.ss));
    assert.equal(mask,bits.toString(2).padStart(3,'0'));
  }
  function simulateTerm() {
    const routes={
      学业:[[3010,3010,3009,3010,3010],[3015,3010,3010,3009,3010]],
      技术:[[3008,3008,3009,3008,3008],[3015,3008,3008,3009,3008]],
      多线:[[3010,3010,3009,3008,3010],[3015,3010,3015,3008,3015],[3010,3016,3008,3016,3015],[3010,3016,3010,3009,3016]]
    };
    const balanced=[[3009,3010,3008,3010,3008],[3009,3008,3010,3008,3010],[3015,3010,3008,3010,3008]];
    for(const name of ['学业','技术','达标','三满','开发','不谈','逆序','接受','婉拒']) {
      const s=fresh(defaults);
      s.completed=[3002,3003,3004].map(id=>({week:1,id}));
      startWeek(s);
      const main=name==='学业'||name==='技术';
      const checkpoints=[];
      const milestones={};

      for(let n=1;n<=15;n++){
        for(const ev of [3040,3041]){
          const p=s.pending.find(p=>p.id===ev);
          if(!p) continue;
          while(s.pending.includes(p)){
            if(!p.waiting)playOne(s,p);
            else assert(act(s,defaults,p,book.choices.find(o=>o.node===p.node && o.id===(ev===3040?4024:4027))));
          }
        }
        if(!main && name!=='不谈' && n>=2 && n<=(name==='达标'?11:13)){
          beginTalk(s);
          while(s.conversation) nextLine(s,defaults);
        }
        if(n===4 && ['接受','婉拒'].includes(name)){
          const p=s.pending.find(p=>p.id===3039);
          assert(p);
          while(s.pending.includes(p)) {
            if(!p.waiting)playOne(s,p);
            else assert(act(s,defaults,p,book.choices.find(o=>o.id===(name==='接受'?4018:4020))));
          }
        }
        if(!main && n>=2 && n<=14) {
          const web=[3012,3014];
          if(name!=='达标') web.push(3013);
          if(name==='开发') web.push(n<=8?3061:3062);
          for(const id of web) assert(act(s,defaults,s.pending.find(e=>e.id===id)),name+n+' '+id);
        }
        const ids=main?routes[name][(n-1)%2]:name==='开发'?(n===1?balanced[0]:n<=8?[3015,3010,3008,3010,3008]:[3009,3010,3016,3008,3010]):balanced[(n-1)%3];
        s.schedule.ids=name==='逆序'?ids.slice().reverse():ids.slice();
        assert(confirmSchedule(s,defaults));
        for(let i=0;i<5;i++){finishSlot(s,defaults);runSchedule(s,defaults);}
        for(const [id,xp] of Object.entries(s.xp)) {
          const a=skill(s,id);
          assert(xp>=0 && xp<=a.max);
          for(let level=1;level<=a.level;level++) milestones[id+' Lv.'+level]??=n;
        }
        for(const key of ['学业','技术','智慧值','亲密度']){
          for(let i=1;i<=6;i++){
            if((s.progress[key]??s.stats[key])>=200*i) milestones[key+i]??=n;
          }
        }
        for(const r of s.schedule.results){
          for(const k of keys) assert(Math.abs(r.baseActual[k]+r.help[k]-r.changes[k])<1e-7);
        }
        if([2,8,12,15].includes(n))checkpoints.push([n,...['学业','技术','亲密度','智慧值'].map(k=>fmt(s.stats[k])),Object.values(s.xp).join(',')].join('/'));
        s.storyDone={8:true,15:true};
        if(!closeSchedule(s,defaults)) {assert(s.conversation.replay);while(s.conversation) nextLine(s,defaults);assert(closeSchedule(s,defaults));}
        assert.equal(s.stats.精力,6);
        for (const item of Object.values(book.helps)){
          const w=s.weeks.at(-1);
          assert.equal(w.start.xp[item.id]+w.flows.filter(f=>f.id===item.id).reduce((n,f)=>n+f.count,0),w.xp[item.id]);
        }
      }
      assert.equal(s.weeks.length,15);
      assert.equal(s.schedule.phase,'planning');
      assert.equal(s.log.filter(l=>l.position).length,75);
      if(main) assert.equal(s.weeks[11].end[name],1200);
      if(name==='达标') assert(Object.values(s.final.ss).every(Boolean));
      if(name==='三满') assert(['学业','技术','亲密度'].every(k=>s.final.stats[k]===1200));
      if(name==='开发') assert.equal(milestones['智慧值4'],15);
      console.log(name,checkpoints.join(' '),s.weeks.map(w=>6-w.energy).join(''),s.weeks.reduce((n,w)=>n+w.energy,0));
      if(simulate)console.log('首次跨段',JSON.stringify(milestones));
      const totals={};
      for(const row of s.weeks.flatMap(w=>w.results)){
        if(!row.extra) continue;
        for(const [key,value] of Object.entries(row.help)){
          if(!value) continue;
          const label=row.extra.id+key;
          totals[label]=(totals[label]||0)+value;
        }
      }
      if(name==='开发') console.log('帮助贡献',totals);
      advance(s,defaults);
      assert.equal(s.schedule.phase,'off');
    }
  }
  const g=fresh(defaults);
  startWeek(g);
  assert.equal(g.offered.join(),'3001,3002,3003,3004,3005');
  for (let week=1;week<=16;week++) {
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
          const o=book.choices.filter(t=>t.node===p.node && t.id!==4069 && !quoteAction(g,defaults,t.id).error).at(-1);
          const bill=act(g,defaults,p,o);
          assert(bill);
          assert(!act(g,defaults,p,o));
        }
      }
    }
    assert.equal(g.rng,rng);
  }
  assert(!done(g,3007));
  function checkWeek() {
    const cfg=defaults;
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
    assert.equal(fmt(study.stats.学业),fmt(panelScore(200*20/34+25*(5-80*.0065),cfg)));
    assert.equal(study.stats.精力,6);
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
    assert.equal(a.schedule.results.map(r=>+r.multiplier.toFixed(5)).join(),'1,0.948,0.896,1.0585,1.0065');
    assert(a.stats.学业>20 && a.stats.技术>20 && a.stats.精力===6 && a.stats.心情===53);
    fill(b,[3010,3009,3009,3010,3010]);
    const c=structuredClone(b);
    reorder(c,0,2);
    assert(editSchedule(c,4,null));assert(editSchedule(c,4,3010));
    confirmSchedule(b,cfg);confirmSchedule(c,cfg);settle(b);settle(c);
    assert(c.stats.学业>b.stats.学业);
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
    settle(retry,expensive);assert.equal(retry.stats.学业,study.stats.学业);
    skipBlocked(limited,cfg);
    assert(limited.stats.学业<retry.stats.学业);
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
      assert.equal(s.stats.精力,id===4018?5:6);assert.equal(s.xp[5002],id===4018?1:0);assert.equal(s.stats.心情,id===4018?60:64);
    }
    const waiting=structuredClone(blank);
    waiting.stats.精力=4;fill(waiting);confirmSchedule(waiting,expensive);settle(waiting,expensive);
    reply(waiting,3039,4020);
    assert.equal(waiting.schedule.index,4);
    assert.equal(waiting.schedule.phase,'blocked');
    assert.equal(waiting.stats.学业,limited.stats.学业);
    assert.equal(waiting.stats.心情,32);
    for(const [ev,id,cost,mood] of [[3037,4015,0,0],[3038,4017,0,0],[3038,4016,2,12],[3019,4035,2,15],[3029,4053,1,8]]) {
      const s=fresh(cfg);
      advance(s,cfg,2);
      offer(s,eventById(s,ev),true);
      reply(s,ev,id);
      assert.equal(s.stats.精力,6-cost);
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
    assert.equal(test.stats.精力,6);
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
