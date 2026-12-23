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
  const g=fresh(defaults);
  startWeek(g);
  assert.equal(g.offered.join(),'3001,3002,3003,3004,3005');
  for (let week=1;week<=17;week++) {
    if (week>1) advance(g,defaults);
    if (week===3) assert(g.offered.includes(3020));
    if (week>=2 && week<=14) {
      assert([3008,3009,3010].every(id=>g.offered.includes(id)));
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
  const test=fresh(defaults);
  advance(test,defaults,2);
  const study=test.pending.find(p=>p.id===3012);
  const cfg={...defaults,'3012.cost.精力':0,'3012.cost.资金':1281,'3012.require':'心情>=60，技术>19'};
  assert(!act(test,cfg,study));
  cfg['3012.cost.资金']=0;
  cfg['3012.require']='选项=4018';
  assert(!act(test,cfg,study));
  cfg['3012.require']='技术>=20';
  assert(act(test,cfg,study));
  assert.equal(test.stats.精力,8);
  assert(!act(test,cfg,study));
  assert.equal(test.stats.学业,25);
  console.log('PASS weeks 1-17, fixed events, no extra random rolls, conditions, zero and double settlement');
}
