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
    week:1,seed:cfg.seed,rng:cfg.seed,fishRng:cfg.seed,events:rules(cfg),count:cfg.count,carry:0,
    weeks:[],progress:{},xp:Object.fromEntries(Object.keys(book.helps).map(id=>[id,0])),flows:[],talks:[],seen:[],conversation:null,stats:{},bounds:{},drawn:[],completed:[],log:[],history:{},contact:null
  };
  s.plan = plan(s,cfg.first,cfg.last);
  for (const k of attributes) s.bounds[k] = [cfg['min.'+k],cfg['max.'+k]];
  for (const k of keys) s.stats[k] = limit(s,cfg,k,cfg['init.'+k]);
  for(const k of growKeys) setPanel(s,cfg,k,s.stats[k]);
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
  if(e.id===3007 || e.id===3022 || (s.week===16 && ![3999,3036,3028].includes(e.id))) return '学期尾声';
  if(e.id===3999) return '';
  if (e.id===3021 && (!done(s,3023)||!done(s,3020))) return '需入群并认识莱昂纳多';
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
  if(e.id===3021) s.consultWeek ??=s.week;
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
  s.firstGift=false;
  if(s.week===16 && !eventById(s,3999)) s.events.push({id:3999,name:'做做自己想做的事情',schedule:{name:'自由时光'},repeat:true,lo:16,hi:16,pre:'',trigger:'主动'});
  // 漏掉的返校问候只在玩家选择补聊时恢复原节点。
  s.weekStart={stats:{...s.stats},progress:{...s.progress},xp:{...s.xp},levels:skillLevels(s)};
  s.greetings ??= {};
  for (const p of s.pending ?? []) if (greetingIds.includes(p.id)) s.greetings[p.id]=p;
  s.pending = [];
  s.schedule = {phase:s.week<=16?'planning':'off',ids:[],index:0,results:[]};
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
  if(s.week===14 && !s.consultWeek && reasons[3021]==='') {
    offer(s,eventById(s,3021));
    s.guaranteed=true;
  }
  if(isTraining(s) && rank(s)>=5) {
    const pool=activities(s).filter(e=>!excluded(s,e)).map(e=>book.extras[e.id][0].id);
    if(pool.length) give(s,pool[Math.floor(fishRandom(s)*pool.length)],1,'周初',true);
  }
  if(s.week===16) s.pending=s.pending.filter(p=>[3036,3028].includes(p.id));
  s.report = {reasons,quota,repeat,once,carry:s.carry,remaining:quota-once.length};
  s.carry = s.week+1 in slots ? s.carry+(slots[s.week]??0)-once.length : 0;
}
function advance(s,cfg,week=s.week+1) {
  const mood=s.stats.心情,endStats={...s.stats};
  if(week!==16) s.stats.精力 = recovery(s,cfg);
  if(week!==16) s.stats.心情=Math.round(60+(mood-60)*.75);
  if(s.week>=16 && week===s.week+1) {
    s.weeks.push({week:s.week,start:s.weekStart,end:endStats,results:[],xp:{...s.xp},levels:skillLevels(s),progress:{...s.progress},
      moodNext:s.stats.心情,flows:[],actions:s.log.filter(l=>l.week===s.week),talks:[],energy:0});
  }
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
  s.log.push({week:s.week,event:p.id,position:p.position,source:p.id==='talk'?'鱼缸':p.position?(option?'日程选项':'日程基础'):p.chat?'Qtalk':'浏览器',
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
    if(book.rewards[id]?.id && n>0) {
      const start=s.progress[k]??s.stats[k];
      const cap=growKeys.includes(k)?1200:s.bounds?.[k]?.[1]??cfg.cap;
      n=+fmt(Math.max(0,Math.min(n,cap-start)));
    }
    summary.push(k+(growKeys.includes(k)?'进度':'')+(n>0?' +':' ')+n);
  }
  const tokens=cfg[id+'.cost.Token'] ?? 0;
  if (tokens) summary.push('Token 用量 '+tokens);
  const reward=book.rewards[id] && {...book.rewards[id],count:cfg[id+".xp"]??0};
  if(reward?.id) {
    const a=skill(s,reward.id);
    const bonus=reward.count>0 && giftEligible(s,reward.id);
    const earned=Math.min(a.max-a.xp,reward.count+Number(bonus));
    reward.earned=earned;
    const full=a.xp+earned===a.max;
    const level=book.helps[a.id].thresholds.filter(n=>a.xp+earned>=n).length;
    summary.push(a.name+(earned?' 经验 +'+earned+' · Lv.'+level:'')+(full?' 已满级':'')+
      (bonus && earned>reward.count?'（含高效检索 +1）':''));
  }
  return {cost,gain,reward,tokens,summary:summary.join(' · '),error:errors.join('，')};
}
function charge(s,cfg,p,option,bill) {
  const before={...s.stats};
  const progress={...s.progress},source=option ?? p.id;
  for(const k of keys) addValue(s,cfg,k,(bill.gain[k]??0)-(bill.cost[k]??0));
  if(bill.reward?.id) give(s,bill.reward.id,bill.reward.count,source);
  record(s,p,option,bill.cost,before,bill.tokens);
  Object.assign(s.log.at(-1),{progressBefore:progress,progressAfter:{...s.progress},reward:bill.reward});
}
function act(s,cfg,p,option=null) {
  if (option?.id===4069 && rank(s)<1) return;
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
const activities=s=>s.week===16?[eventById(s,3999)]:s.events.filter(e=>e.schedule && e.subtype!=='随机附加事件');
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
  const pool=activities(s).filter(e=>!excluded(s,e));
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
  if (s.conversation || w.phase!=='planning' || w.ids.length!==slotCount || !canPlan(s,w.ids)) return false;
  w.phase='next';
  runSchedule(s,cfg);
  return true;
}
function moodMultiplier(s,cfg) {
  return Math.max(0,100+(s.stats.心情-cfg.moodBase)*cfg.moodRate)/100;
}
const growKeys=['学业','技术','智慧值'];
const rank=(s,k='智慧值')=>Math.min(6,Math.floor((s.progress[k]??s.stats[k])/200));
function panelScore(p,cfg) {
  if(p>=1200) return 1200;
  const i=Math.floor(p/200), low=cfg['threshold.'+i]??0;
  return low+(cfg['threshold.'+(i+1)]-low)*(p-i*200)/200;
}
function setPanel(s,cfg,k,value) {
  const n=limit(s,cfg,k,value);
  s.stats[k]=n;
  if(!growKeys.includes(k)) return;
  let i=0;
  while(i<6 && n>=cfg['threshold.'+(i+1)]) i++;
  const low=cfg['threshold.'+i]??0;
  s.progress[k]=i===6?1200:200*i+200*(n-low)/(cfg['threshold.'+(i+1)]-low);
}
function addValue(s,cfg,k,n) {
  if(!growKeys.includes(k)) {s.stats[k]=limit(s,cfg,k,s.stats[k]+n);return;}
  s.progress[k]=Math.max(0,Math.min(1200,s.progress[k]+n));
  s.stats[k]=limit(s,cfg,k,panelScore(s.progress[k],cfg));
}
function fishRandom(s) {
  const stream={rng:s.fishRng},v=random(stream);
  s.fishRng=stream.rng;
  return v;
}
const skillNames={5001:'代码检索',5002:'知识归纳',5003:'娱乐陪伴',5004:'参数优化',5005:'编程辅助'};
function skill(s,id,cfg=defaults) {
  const xp=s.xp[id], thresholds=book.helps[id].thresholds;
  const level=thresholds.filter(n=>xp>=n).length;
  return {id:+id,name:skillNames[id],xp,level,next:thresholds[level],remaining:(thresholds[level]??xp)-xp,max:thresholds.at(-1),factor:level?cfg['skillScale.'+level]:0};
}
const skillLevels=s=>Object.fromEntries(Object.keys(s.xp).map(id=>[id,skill(s,id).level]));
const giftEligible=(s,id)=>rank(s)>=2 && !s.firstGift && [5001,5002].includes(id);
function give(s,id,count,source,weekly=false) {
  const gift=!weekly && giftEligible(s,id);
  function credit(amount,origin) {
    const before=skill(s,id);
    const earned=Math.min(amount,before.max-before.xp);
    if(earned<=0) return;
    s.xp[id]+=earned;
    s.flows.push({week:s.week,id,source:origin,count:earned,before:before.level,after:skill(s,id).level,bonus:weekly||origin==='高效检索'});
  }
  credit(count,source);
  if(gift && count>0) {
    s.firstGift=true;
    credit(1,'高效检索');
  }
}
const leisure=[
  '没定闹钟。一觉醒来，已经快中午了。',
  '随手刷了几个视频，再抬头，午饭都凉了。',
  '打开那款收藏了半学期的游戏，终于过了新手教程。',
  '收拾了一下桌面。六份「最终版」，一份都没舍得删。',
  '窗外暗了下来。今天过得真快。'
];
function quoteSchedule(s,cfg,id) {
  if(id===3999) return {id,before:{...s.stats},after:{...s.stats},progressBefore:{...s.progress},progressAfter:{...s.progress},
    changes:{},help:{},baseActual:{},gainTargets:[],cost:{},tokens:0,extra:null,summary:'自由时光'};
  const bill=quoteAction(s,cfg,id);
  const mood=moodMultiplier(s,cfg),tier=rank(s);
  const item=book.helps[book.extras[id][0].id], ability=skill(s,item.id,cfg), extra=ability.level?item:null;
  const wisdom=s.stats.智慧值;
  const ratio=extra?ability.factor*wisdom/(wisdom+cfg.fishDivisor)*(tier===6?cfg.boostMax:1):0;
  const before={...s.stats},progressBefore={...s.progress};
  const preview={...s,stats:{...before},progress:{...s.progress}};
  const rawGain={...bill.gain},changes={},help={},growth={},baseActual={},gainTargets=[],summary=[];
  for(const k of keys) {
    const raw=bill.gain[k]??0;
    const factor=raw>0 && ['技术','学业'].includes(k)?mood:1;
    const base=raw*factor-(bill.cost[k]??0);
    const rate=extra?.id===5004 && k==='技术' && tier>=3 ? cfg['5004.rate.A技术'] : extra?cfg[extra.id+'.rate.'+k]??0:0;
    const deep=tier>=4 && [5001,5002].includes(extra?.id) && k==='智慧值'?cfg.deepGain:0;
    let boosted=base+Math.max(0,raw)*factor*ratio*rate+deep;
    if(k==="心情") boosted=Math.round(boosted);
    const start=progressBefore[k]??before[k], cap=growKeys.includes(k)?1200:s.bounds?.[k]?.[1]??cfg.cap;
    const normal=Math.min(cap,Math.max(0,start+(k==="心情"?Math.round(base):base)))-start;
    addValue(preview,cfg,k,boosted);
    changes[k]=(preview.progress[k]??preview.stats[k])-start;
    baseActual[k]=normal;
    growth[k]=1+ratio*rate;
    help[k]=changes[k]-normal;
    if(raw>0 || deep) gainTargets.push(k);
    if(raw || changes[k]) summary.push(changeLabel(k,changes[k]));
  }
  return {id,before,after:preview.stats,progressBefore,progressAfter:preview.progress,ability,extra,mood,multiplier:mood,fish:1+ratio,
    rawGain,growth,changes,help,baseActual,gainTargets,cost:bill.cost,tokens:bill.tokens,error:bill.error,summary:summary.join(' · ')};
}
const fmt=n=>String(+n.toFixed(2));
const changeLabel=(k,n)=>k+(growKeys.includes(k)?'进度':'')+(n>=0?' +':' ')+fmt(n);
function applySlot(s,r) {
  s.stats={...r.after};
  s.progress={...r.progressAfter};
}
function previewPlan(s,cfg,ids) {
  const copy={...s};
  return ids.map(id=>{
    const r=quoteSchedule(copy,cfg,id);
    if(!r.error) applySlot(copy,r);
    return r;
  });
}
function runSchedule(s,cfg,expected=s.schedule.active) {
  const w=s.schedule;
  if (w.active!==expected) return;
  if (w.phase==='receipt') {
    w.active=null;
    w.index++;
    if (w.index===slotCount) {
      if([8,15].includes(s.week)) s.examState=examSnapshot(s);
      if(s.week===15) s.final={stats:{...s.stats},progress:{...s.progress},ss:qualify(s)};
      w.phase='complete';
      return;
    }
    w.phase='next';
  }
  if (w.phase!=='next' && w.phase!=='blocked') return;
  const id=w.ids[w.index];
  const base=quoteSchedule(s,cfg,id);
  w.error=id===3999?null:excluded(s,eventById(s,id))||base.error;
  if (w.error) {
    w.phase='blocked';
    return;
  }
  const bill=base;
  bill.repeatSkill=!!bill.extra && w.results.some(r=>r.extra?.id===bill.extra.id);
  w.active={...bill,week:s.week,position:w.index+1,options:[],reason:''};
  w.phase='playing';
}
function finishSlot(s,cfg,expected=s.schedule.active) {
  const w=s.schedule;
  if (w.phase!=='playing' || w.active!==expected) return;
  const r=w.active;
  applySlot(s,r);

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
  if(s.conversation) return;
  if(s.week===15 && !s.replayChecked) {
    s.replayChecked=true;
    s.final??={stats:{...s.stats},progress:{...s.progress},ss:qualify(s)};
    if(s.stats.亲密度>=1200 && !s.seen.includes(1200)) {
      beginTalk(s,true);
      return;
    }
  }
  if([8,15,16].includes(s.week) && !s.storyDone?.[s.week]){
    s.examState??=examSnapshot(s);
    s.story=s.week===8?'midIntro':s.week===15?'finalIntro':'news';
    return;
  }
  const end={...s.stats};
  s.weeks.push({week:s.week,results:s.schedule.results,start:s.weekStart,end,progress:{...s.progress},xp:{...s.xp},levels:skillLevels(s),
    energy:s.log.filter(l=>l.week===s.week).reduce((a,l)=>a+(l.cost.精力||0),0),
    moodNext:Math.round(60+(end.心情-60)*.75),flows:s.flows.filter(f=>f.week===s.week),
    actions:s.log.filter(l=>l.week===s.week),talks:s.talks.filter(t=>t.week===s.week)});
  if(s.week===16) {s.schedule.phase='off';s.story='thanks';return;}
  return advance(s,cfg);
}

function qualify(s) {
  return {学业:s.progress.学业>=1000,技术:s.progress.技术>=1000,亲密度:s.stats.亲密度>=1000};
}
function talkBlock(s) {
  if(!isTraining(s)) return '养成结束';
  if(s.talkWeek===s.week) return '本周已谈';
  if(s.stats.精力<2) return '精力不足';
  if(s.schedule.phase!=='planning') return '本周排班已锁定';
  return '';
}
function beginTalk(s,replay=false) {
  if(s.conversation || !replay && talkBlock(s)) return;
  const topics=book.topics;
  const special=topics.find(t=>t.stage && t.stage<=s.stats.亲密度 && !s.seen.includes(t.stage) && (!replay || t.stage===1200));
  const pool=topics.filter(t=>!t.stage);
  const topic=special ?? pool[Math.floor(fishRandom(s)*pool.length)];
  s.conversation={week:s.week,id:topic.id,index:0,replay,before:{...s.stats}};
  if(!replay) {
    s.stats.精力-=2;
    s.talkWeek=s.week;
  }
}
function nextLine(s,cfg) {
  const c=s.conversation;
  if(!c) return;
  const t=book.topics.find(x=>x.id===c.id);
  if(++c.index<t.lines.length) return;
  if(t.stage) s.seen.push(t.stage);
  if(!c.replay) {
    addValue(s,cfg,'亲密度',100);
    addValue(s,cfg,'心情',cfg.talkMood);
    record(s,{id:'talk'},null,{精力:2},c.before);
  }
  s.talks.push({...c,stage:t.stage,after:{...s.stats}});
  s.conversation=null;
  return c;
}
function semester(s) {
  return {养成:s.final??{ss:qualify(s)},咨询机会:s.consultWeek??null,保底:!!s.guaranteed,谈心次数:s.talks.filter(t=>!t.replay).length,
    已看:s.seen,补播:s.talks.some(t=>t.replay),剧情:Object.fromEntries([3023,3020,3021,3036,3022].map(id=>[id,done(s,id)])),
    选择:s.log.filter(r=>r.option).map(r=>r.option),Token:tokenUsage(s)};
}

const examNames=['期中笔试','期末笔试','项目答辩'];
const grades=['不合格','合规','良好','优秀'];
function examSnapshot(s){
  return {学业:s.progress.学业,技术:s.progress.技术,心情:s.stats.心情};
}
function examEffects(mood){
  return {bonus:[30,[-20,10,30,50,80][Math.min(4,Math.floor(mood/20))],0],probability:.15+.004*mood};
}
function assess(index,state,choice,random=Math.random){
  const progress=state[index===2?'技术':'学业'], mood=state.心情;
  const cutoffs=index?[600,850,1150]:[300,450,650];
  const {bonus:bonuses,probability}=examEffects(mood);
  const roll=choice===2?random():null;
  const bonus=bonuses[choice];
  const step=choice===2?(roll<probability?1:-1):0;
  const grade=grades[Math.max(0,Math.min(3,cutoffs.filter(t=>progress+bonus>=t).length+step))];
  return {progress,mood,choice,bonus,roll,probability,step,grade,revealed:index===0};
}
function endingFor(ss){
  if(!ss.亲密度) return ss.技术?3052:3051;
  return ss.技术?(ss.学业?3055:3054):3053;
}
