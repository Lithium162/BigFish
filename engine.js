// 排期与抽取共用可保存的随机状态。预览只消费副本。
function random(s) {
  s.rng = (Math.imul(s.rng,1664525)+1013904223) >>> 0;
  return s.rng / 4294967296;
}
function plan(s,first,last) {
  const T = s.events.filter(e=>!e.schedule && e.trigger==='随机' && !e.repeat && e.lo<=last && e.hi>=first).length;
  const W = last-first+1, N1 = Math.floor(T/W), N2 = Math.ceil(T/W);
  const weeks = Array.from({length:W},(_,i)=>first+i);
  const slots = Object.fromEntries(weeks.map(n=>[n,N1]));
  for (let i=0;i<T%W;i++) slots[weeks.splice(Math.floor(random(s)*weeks.length),1)[0]]++;
  return {T,W,N1,N2,rest:T%W,slots};
}
function fresh(cfg) {
  const s = {
    week:1,seed:cfg.seed,rng:cfg.seed,fishRng:cfg.fishSeed,events:rules(cfg),count:cfg.count,carry:0,
    weeks:[],stats:{},bounds:{},drawn:[],completed:[],log:[],history:{},contact:null
  };
  s.plan = plan(s,cfg.first,cfg.last);
  for (const k of attributes) s.bounds[k] = [cfg['min.'+k],cfg['max.'+k]];
  for (const k of keys) s.stats[k] = limit(s,cfg,k,cfg['init.'+k]);
  return s;
}
function limit(s,cfg,k,v) {
  const [low,high] = s.bounds[k] ?? [0,k==='精力'?cfg.cap:Infinity];
  return Math.max(low,Math.min(high,v));
}
function recovery(s,cfg) {
  return Math.min(cfg.cap, cfg.mode==='回满'?cfg.cap:cfg.recover+(cfg.mode==='增加'?s.stats.精力:0));
}
const pieces = str => str ? str.split(/[,，和&、]+/).map(x=>x.trim()) : [];
const done = (s,id) => s.completed.some(r=>r.id===id);
function clause(text) {
  return /^(.+?)\s*(>=|<=|==|=|>|<)\s*(-?\d+)$/.exec(text);
}
function unmet(s,str) {
  return pieces(str).filter(part=>{
    const [,k,op,num] = clause(part), n=+num;
    if (k==='选项') return !s.log.some(r=>r.option===n);
    if (k==='事件') return !done(s,n);
    const v = k==='周数'?s.week:s.stats[k];
    return !({'>':v>n,'<':v<n,'>=':v>=n,'<=':v<=n,'=':v===n,'==':v===n})[op];
  }).join('、');
}
function excluded(s,e) {
  if (s.week<e.lo) return '第 '+e.lo+' 周开放';
  if (s.week>e.hi) return '已过期';
  if (!e.repeat && done(s,e.id)) return '已完成';
  if (e.subtype==='随机附加事件') return '仅在执行时触发';
  if (!e.schedule && e.trigger==='随机') {
    if (!(s.week in s.plan.slots)) return '非抽取周';
    if (!e.repeat && s.drawn.some(d=>d.id===e.id)) return '已抽中';
    if (!e.weight) return '权重为零';
  }
  const missing = pieces(e.pre).filter(x=>!done(s,+x));
  if (missing.length) return '未完成 '+missing.join('、');
  return unmet(s,e.condition);
}
function offer(s,e,force=false) {
  if (e.schedule) return;
  s.pending.push({id:e.id,chat:e.chat,node:e.start,pos:0,waiting:false,
    unread:!!e.chat,manual:e.trigger==='主动' && !!e.chat && !force});
  s.offered.push(e.id);
}
function unlock(s) {
  for (const e of s.events) {
    if (!e.schedule && e.trigger!=='随机' && !s.offered.includes(e.id) && !excluded(s,e)) offer(s,e);
  }
}
function draw(s,pool,count) {
  const picked = [];
  while (pool.length && picked.length<count) {
    let roll = random(s)*pool.reduce((sum,e)=>sum+e.weight,0);
    const [e] = pool.splice(pool.findIndex(e=>(roll-=e.weight)<0),1);
    offer(s,e);
    s.drawn.push({week:s.week,id:e.id});
    picked.push(e.id);
  }
  return picked;
}
function startWeek(s) {
  // 漏掉的返校问候只在玩家选择补聊时恢复原节点。
  s.greetings ??= {};
  for (const p of s.pending ?? []) if (greetingIds.includes(p.id)) s.greetings[p.id]=p;
  s.pending = [];
  s.schedule = {phase:isTraining(s)?'planning':'off',ids:[],index:0,results:[]};
  s.offered = [];
  s.contact = null;
  const pool = s.events.filter(e=>!e.schedule && e.trigger==='随机');
  const reasons = Object.fromEntries(s.events.map(e=>[e.id,excluded(s,e)]));
  const eligible = pool.filter(e=>!reasons[e.id]);
  unlock(s);
  const {slots,N2} = s.plan;
  const open = s.week in slots;
  const quota = open ? Math.min(N2,slots[s.week]+s.carry) : 0;
  const repeat = draw(s,eligible.filter(e=>e.repeat),open?s.count:0);
  const once = draw(s,eligible.filter(e=>!e.repeat),quota);
  s.report = {reasons,quota,repeat,once,carry:s.carry,remaining:quota-once.length};
  s.carry = s.week+1 in slots ? s.carry+(slots[s.week]??0)-once.length : 0;
}
function advance(s,cfg,week=s.week+1) {
  s.stats.精力 = recovery(s,cfg);
  if (week!==s.week+1) s.carry=0;
  s.week=week;
  const opening=structuredClone(s);
  startWeek(s);
  return opening;
}
const current = (s,chat) => s.pending.find(p=>p.chat===chat);
const eventById = (s,id) => s.events.find(e=>e.id===id);
// 用量随实际结算写入行动日志，读档和周初恢复无需另存计数器。
function tokenUsage(s,week) {
  return s.log.reduce((total,l)=>total+(week===undefined || l.week===week ? l.tokens : 0),0);
}
function record(s,p,option,cost,before,tokens=0) {
  s.log.push({week:s.week,event:p.id,position:p.position,source:p.position?(option?'日程选项':'日程基础'):p.chat?'Qtalk':'浏览器',
    option,cost,tokens,before,after:{...s.stats}});
}
function finish(s,p) {
  s.pending.splice(s.pending.indexOf(p),1);
  completeEvent(s,p);
}
function completeEvent(s,p) {
  s.completed.push({week:s.week,id:p.id,position:p.position});
  const e = eventById(s,p.id);
  if (p.chat && !s.log.some(l=>l.week===s.week && l.event===p.id)) record(s,p,null,{},{...s.stats});
  if (!p.chat && e.trigger==='主动' && e.repeat) offer(s,e);
  unlock(s);
}
function move(s,p,to) {
  if (to==='END') return finish(s,p);
  if (to==='CHOICE') p.waiting=true;
  else Object.assign(p,{node:+to,pos:0,waiting:false});
}
function appendMessage(s,p,sender,text) {
  (s.history[p.chat] ??= []).push({week:s.week,event:p.id,position:p.position,sender,text});
}
function playOne(s,p) {
  if (current(s,p.chat)!==p || p.waiting) return;
  const msgs = book.nodes[p.node];
  const m = msgs[p.pos++];
  appendMessage(s,p,m.sender,m.text);
  if (p.pos===msgs.length) move(s,p,m.to);
}
function quoteAction(s,cfg,id,multiplier=1) {
  const cost={},gain={},summary=[],errors=[];
  const missing = unmet(s,cfg[id+'.require']);
  if (missing) errors.push('需要 '+missing);
  for (const k of resources) {
    const n = cfg[id+'.cost.'+k];
    if (!n) continue;
    cost[k]=n;
    summary.push(k+' −'+n);
    if (s.stats[k]<n) errors.push(k+'还差 '+(n-s.stats[k])+unit(k));
  }
  for (const k of keys) {
    let n=cfg[id+'.gain.'+k];
    if (n>0 && (k==='技术'||k==='学业')) n=Math.round(n*multiplier);
    if (!n) continue;
    if (resources.includes(k) && s.stats[k]-(cost[k]??0)+n<0) {
      errors.push(k+'还差 '+((cost[k]??0)-n-s.stats[k])+unit(k));
    }
    gain[k]=n;
    summary.push(k+(n>0?' +':' ')+n);
  }
  const tokens=cfg[id+'.cost.Token'] ?? 0;
  if (tokens) summary.push('Token 用量 '+tokens);
  return {cost,gain,tokens,summary:summary.join(' · '),error:errors.join('，')};
}
function charge(s,cfg,p,option,bill) {
  const before={...s.stats};
  for (const k of keys) s.stats[k]=limit(s,cfg,k,before[k]-(bill.cost[k]??0)+(bill.gain[k]??0));
  record(s,p,option,bill.cost,before,bill.tokens);
}
function act(s,cfg,p,option=null) {
  if (s.schedule.phase==='playing' || !s.pending.includes(p)) return;
  if (p.chat && (!p.waiting || current(s,p.chat)!==p || option?.node!==p.node)) return;
  const bill=quoteAction(s,cfg,option?.id ?? p.id);
  if (bill.error) return;
  charge(s,cfg,p,option?.id ?? null,bill);
  if (option) {
    appendMessage(s,p,1000,option.text);
    move(s,p,option.to);
    unlock(s);
  } else finish(s,p);
  return bill;
}

const slotCount=5;
const greetingIds=[3002,3003,3004];
const isTraining=s=>s.week>=1 && s.week<=15;
const activities=s=>s.events.filter(e=>e.schedule && e.subtype!=='随机附加事件');
const available=s=>activities(s).filter(e=>!excluded(s,e));
const choicesFor=p=>book.choices.filter(o=>o.node===p.node);

function resumeGreeting(s,id) {
  if (!greetingIds.includes(id) || done(s,id)) return;
  const e=eventById(s,id);
  if (!s.pending.some(p=>p.id===id)) {
    if (s.greetings[id]) s.pending.unshift(s.greetings[id]);
    else offer(s,e,true);
  }
  s.contact=e.chat;
}
function canPlan(s,ids) {
  const pool=available(s);
  return ids.length<=slotCount && ids.every((id,i)=>{
    const e=pool.find(t=>t.id===id);
    return e && (e.repeat || ids.indexOf(id)===i);
  });
}
function editSchedule(s,index,id) {
  const week=s.schedule;
  if (week.phase!=='planning' || index<0 || index>week.ids.length) return false;
  const ids=week.ids.slice();
  if (id===null) ids.splice(index,1);
  else {
    ids[index]=id;
    if (!canPlan(s,ids)) return false;
  }
  week.ids=ids;
  return true;
}
function reorder(s,i,j) {
  const {ids,phase}=s.schedule;
  if (phase!=='planning'||!ids[i]||!ids[j]) return;
  [ids[i],ids[j]]=[ids[j],ids[i]];
}
function confirmSchedule(s,cfg) {
  const w=s.schedule;
  if (w.phase!=='planning' || w.ids.length!==slotCount || !canPlan(s,w.ids)) return false;
  w.phase='next';
  runSchedule(s,cfg);
  return true;
}
function moodMultiplier(s,cfg) {
  return Math.max(0,100+(s.stats.心情-cfg.moodBase)*cfg.moodRate)/100;
}
function growthRate(value,cfg) {
  let low=0;
  for (let i=1;i<milestones.length;i++) {
    const high=cfg['threshold.'+i];
    if (value<high) return (high-low)/(cfg.referenceGain*cfg.referenceCount);
    low=high;
  }
  return 0;
}
function fishProbability(affinity,cfg) {
  return Math.min(1,(cfg.fishBase+cfg.fishRate*Math.sqrt(Math.max(0,affinity)))/100);
}
function fishMultiplier(wisdom,cfg) {
  return 1+Math.sqrt(Math.max(0,wisdom))/cfg.fishDivisor;
}
// 比较有、无帮助时的实际变化。两条路径各自只取整一次，再应用属性边界。
function quoteSchedule(s,cfg,id,extra=null) {
  const bill=quoteAction(s,cfg,id);
  const mood=moodMultiplier(s,cfg);
  const fish=extra?fishMultiplier(s.stats.智慧值,cfg):1;
  const before={...s.stats},after={},changes={},help={},growth={};
  const summary=[];
  for (const k of keys) {
    const base=bill.gain[k] ?? 0;
    const cost=bill.cost[k] ?? 0;
    const study=k==='学业'||k==='技术';
    const grows=study || k==='智慧值';
    const start=before[k];
    growth[k]=grows?growthRate(start,cfg):1;
    const value=base>0 ? base*growth[k]*(study?mood:1) : base;
    const bonus=extra && k==='亲密度'?cfg[extra.id+'.affinity']:0;
    const boosted=base>0 && (grows || k==='心情');
    const normal=limit(s,cfg,k,start-cost+Math.round(value));
    after[k]=limit(s,cfg,k,start-cost+Math.round(boosted?value*fish:value)+bonus);
    changes[k]=after[k]-start;
    help[k]=boosted?after[k]-normal:0;
    if (changes[k] || base || cost) summary.push(k+(changes[k]>=0?' +':' ')+changes[k]);
  }
  const gainTargets=attributes.filter(k=>k!=='亲密度' && bill.gain[k]>0);
  return {id,before,after,extra,mood,multiplier:mood,fish,growth,changes,help,gainTargets,
    cost:bill.cost,tokens:bill.tokens,error:bill.error,summary:summary.join(' · ')};
}
function runSchedule(s,cfg,expected=s.schedule.active) {
  const w=s.schedule;
  if (w.active!==expected) return;
  if (w.phase==='receipt') {
    w.active=null;
    w.index++;
    if (w.index===slotCount) {
      w.phase='complete';
      return;
    }
    w.phase='next';
  }
  if (w.phase!=='next' && w.phase!=='blocked') return;
  const id=w.ids[w.index];
  const base=quoteSchedule(s,cfg,id);
  w.error=excluded(s,eventById(s,id))||base.error;
  if (w.error) {
    w.phase='blocked';
    return;
  }
  const lines=book.extras[id] ?? [];
  const probability=fishProbability(s.stats.亲密度,cfg);
  // 每格消耗一次单独的随机序列。用条件分布中的相对位置选择同类台词。
  const stream={rng:s.fishRng};
  const roll=random(stream);
  s.fishRng=stream.rng;
  const odds=cfg.fishMode==='必触发'?1:cfg.fishMode==='必不触发'?0:probability;
  const extra=roll<odds ? lines[Math.floor(roll/odds*lines.length)] : null;
  const bill=extra?quoteSchedule(s,cfg,id,extra):base;
  w.active={...bill,week:s.week,position:w.index+1,roll,probability,options:[],reason:''};
  w.phase='playing';
}
function finishSlot(s,cfg,expected=s.schedule.active) {
  const w=s.schedule;
  if (w.phase!=='playing' || w.active!==expected) return;
  const r=w.active;
  s.stats={...r.after};
  record(s,r,null,r.cost,r.before,r.tokens);
  s.completed.push({week:s.week,id:r.id,position:r.position});
  w.results.push(r);
  w.phase='receipt';
  unlock(s);
  return r;
}
function skipBlocked(s,cfg) {
  const w=s.schedule;
  if (w.phase!=='blocked') return;
  w.active={week:s.week,position:w.index+1,id:w.ids[w.index],before:{...s.stats},after:{...s.stats},
    options:[],cost:{},tokens:0,reason:w.error,extra:null,changes:{},help:{}};
  w.results.push(w.active);
  w.phase='receipt';
  w.error='';
  runSchedule(s,cfg);
}
function closeSchedule(s,cfg) {
  if (s.schedule.phase!=='complete') return;
  s.weeks.push({week:s.week,results:s.schedule.results});
  return advance(s,cfg);
}
