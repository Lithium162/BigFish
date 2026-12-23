// 排期与抽取共用可保存的随机状态。预览只消费副本。
function random(s) {
  s.rng = (Math.imul(s.rng,1664525)+1013904223) >>> 0;
  return s.rng / 4294967296;
}
function plan(s,first,last) {
  const T = s.events.filter(e=>e.trigger==='随机' && !e.repeat && e.lo<=last && e.hi>=first).length;
  const W = last-first+1, N1 = Math.floor(T/W), N2 = Math.ceil(T/W);
  const weeks = Array.from({length:W},(_,i)=>first+i);
  const slots = Object.fromEntries(weeks.map(n=>[n,N1]));
  for (let i=0;i<T%W;i++) slots[weeks.splice(Math.floor(random(s)*weeks.length),1)[0]]++;
  return {T,W,N1,N2,rest:T%W,slots};
}
function fresh(cfg) {
  const s = {
    week:1,seed:cfg.seed,rng:cfg.seed,events:rules(cfg),count:cfg.count,carry:0,
    stats:{},bounds:{},drawn:[],completed:[],log:[],history:{},contact:null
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
  if (e.trigger==='随机') {
    if (!(s.week in s.plan.slots)) return '非抽取周';
    if (!e.repeat && s.drawn.some(d=>d.id===e.id)) return '已抽中';
    if (!e.weight) return '权重为零';
  }
  const missing = pieces(e.pre).filter(x=>!done(s,+x));
  if (missing.length) return '未完成 '+missing.join('、');
  return unmet(s,e.condition);
}
function offer(s,e,force=false) {
  s.pending.push({id:e.id,chat:e.chat,node:e.start,pos:0,waiting:false,
    unread:!!e.chat,manual:e.trigger==='主动' && !!e.chat && !force});
  s.offered.push(e.id);
}
function unlock(s) {
  for (const e of s.events) {
    if (e.trigger!=='随机' && !s.offered.includes(e.id) && !excluded(s,e)) offer(s,e);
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
  s.pending = [];
  s.offered = [];
  s.contact = null;
  const pool = s.events.filter(e=>e.trigger==='随机');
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
function record(s,p,option,cost,before) {
  s.log.push({week:s.week,event:p.id,option,cost,before,after:{...s.stats}});
}
function finish(s,p) {
  s.pending.splice(s.pending.indexOf(p),1);
  s.completed.push({week:s.week,id:p.id});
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
  (s.history[p.chat] ??= []).push({week:s.week,event:p.id,sender,text});
}
function playOne(s,p) {
  const msgs = book.nodes[p.node];
  const m = msgs[p.pos++];
  appendMessage(s,p,m.sender,m.text);
  if (p.pos===msgs.length) move(s,p,m.to);
}
function quoteAction(s,cfg,id) {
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
    const n=cfg[id+'.gain.'+k];
    if (!n) continue;
    gain[k]=n;
    summary.push(k+(n>0?' +':' ')+n);
  }
  return {cost,gain,summary:summary.join(' · '),error:errors.join('，')};
}
function act(s,cfg,p,option=null) {
  if (!s.pending.includes(p)) return;
  if (p.chat && (!p.waiting || current(s,p.chat)!==p || option?.node!==p.node)) return;
  const bill=quoteAction(s,cfg,option?.id ?? p.id);
  if (bill.error) return;
  const before={...s.stats};
  for (const k of keys) s.stats[k]=limit(s,cfg,k,before[k]-(bill.cost[k]??0)+(bill.gain[k]??0));
  record(s,p,option?.id ?? null,bill.cost,before);
  if (option) {
    appendMessage(s,p,1000,option.text);
    move(s,p,option.to);
    unlock(s);
  } else finish(s,p);
  return bill;
}
