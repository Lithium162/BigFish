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
    week:1,seed:cfg.seed,rng:cfg.seed,events:rules(cfg),count:cfg.count,carry:0,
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
  if (p.position) {
    endSlot(s);
    unlock(s);
    return;
  }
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
  if (!s.pending.includes(p)) return;
  if (p.chat && (!p.waiting || current(s,p.chat)!==p || option?.node!==p.node)) return;
  const bill=quoteAction(s,cfg,option?.id ?? p.id,p.position?s.schedule.active.multiplier:1);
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
const slotChat=s=>s.pending.find(p=>p.position);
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
// 每个位置只在进入 next 时扣一次基础费用。对话退出后才会开启下一格。
function runSchedule(s,cfg) {
  const w=s.schedule;
  while (w.phase==='next' || w.phase==='blocked') {
    const e=eventById(s,w.ids[w.index]);
    const position=w.index+1;
    const multiplier=moodMultiplier(s,cfg);
    const bill=quoteAction(s,cfg,e.id,multiplier);
    w.error=excluded(s,e)||bill.error;
    if (w.error) {
      w.phase='blocked';
      return;
    }
    w.active={week:s.week,position,id:e.id,multiplier,before:{...s.stats},logStart:s.log.length};
    const p={position,id:e.id,chat:e.chat,node:e.start,pos:0,waiting:false,unread:false};
    charge(s,cfg,p,null,bill);
    if (p.chat) {
      w.phase='dialogue';
      s.pending.unshift(p);
      s.contact=p.chat;
      return;
    }
    // 独立活动直接完成，不经过 Qtalk 队列。
    completeEvent(s,p);
  }
}
function blockedChoices(s,cfg) {
  const p=slotChat(s);
  return p?.waiting && choicesFor(p).every(o=>quoteAction(s,cfg,o.id,s.schedule.active.multiplier).error);
}
function skipBlocked(s,cfg) {
  const w=s.schedule;
  if (w.phase==='blocked') {
    w.active={week:s.week,position:w.index+1,id:w.ids[w.index],before:{...s.stats},logStart:s.log.length};
  } else if (blockedChoices(s,cfg)) {
    s.pending.splice(s.pending.indexOf(slotChat(s)),1);
  } else return;
  endSlot(s,w.error||'全部回复不可选');
}
function endSlot(s,reason='') {
  const w=s.schedule;
  const {logStart,...result}=w.active;
  const entries=s.log.slice(logStart).filter(l=>l.position===result.position);
  const cost={};
  const after={...result.before};
  for (const l of entries) {
    for (const [k,v] of Object.entries(l.cost)) cost[k]=(cost[k]??0)+v;
    // 执行中可切到别的应用，独立行动不计入日程收益。
    for (const k of keys) after[k]+=l.after[k]-l.before[k];
  }
  const tokens=entries.reduce((total,l)=>total+l.tokens,0);
  w.results.push({...result,cost,tokens,after,options:entries.map(l=>l.option).filter(Boolean),reason});
  w.active=null;
  w.error='';
  w.index++;
  w.phase=w.index===slotCount?'complete':'next';
}
function closeSchedule(s,cfg) {
  if (s.schedule.phase!=='complete') return;
  s.weeks.push({week:s.week,results:s.schedule.results});
  return advance(s,cfg);
}
