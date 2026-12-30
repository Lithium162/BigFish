const deltaText=r=>keys.filter(k=>r.before[k]!==r.after[k]).map(k=>{
  const d=r.after[k]-r.before[k];
  return k+' '+(d>0?'+':'')+d;
}).join(' · ') || '无数值变化';

function activityDelta(r) {
  return [deltaText(r),r.tokens?'Token 用量 '+r.tokens:''].filter(Boolean).join(' · ');
}
function slotReceipt(r) {
  const detail=r.reason?'已跳过 · '+r.reason:r.extra? r.extra.name+' · '+helpText(r):'';
  return `<div class="receipt" data-slot="${r.position}"><b>${r.position}　${esc(eventById(game,r.id).name)}</b>
    <span>${esc(activityDelta(r))}</span>${detail?'<small>'+esc(detail)+'</small>':''}</div>`;
}
function eventReceipt(l) {
  const reply=book.choices.find(o=>o.id===l.option);
  return `<div class="receipt" data-event="${l.event}">
    <b>${l.source} · ${esc(eventById(game,l.event).name)}</b><span>${esc(activityDelta(l))}</span>
    ${reply?'<small>我 · '+esc(reply.text)+'</small>':''}</div>`;
}
function weekHistory() {
  const weeks=new Map(game.weeks.map(w=>[w.week,w.results]));
  if (game.schedule.results.length) weeks.set(game.week,game.schedule.results);
  const events=game.log.filter(l=>!l.position);
  const numbers=new Set([...weeks.keys(),...events.map(l=>l.week)]);
  return [...numbers].sort((a,b)=>b-a).map(week=>{
    const logs=events.filter(l=>l.week===week);
    const results=weeks.get(week) ?? [];
    const joined=logs.some(l=>l.event===3023);
    const group=week===2?(joined?' · 已加入 Bot 交流群':results.length===slotCount?' · 未加入 Bot 交流群':''):'';
    return `<section data-week="${week}"><h3>第 ${week} 周${group}</h3>
      ${results.map(slotReceipt).join('')}${logs.map(eventReceipt).join('')}</section>`;
  }).join('') || '<p>执行日程或处理消息后，可在这里按周查看选择和实际变化。</p>';
}
function planner() {
  const w=game.schedule, editing=w.phase==='planning';
  const pool=available(game);
  const canStart=w.ids.length===slotCount && canPlan(game,w.ids);
  const cards=pool.map(e=>{
    const bill=quoteSchedule(game,config,e.id);
    return `<button class="candidate" data-add="${e.id}" ${canPlan(game,[...w.ids,e.id])?'':'disabled'}>
      <b>${esc(e.schedule.name)}</b><small>${esc(bill.summary || '无数值变化')}</small><span>＋</span></button>`;
  }).join('');
  const slots=Array.from({length:slotCount},(_,i)=>{
    const id=w.ids[i], result=w.results[i], active=!editing && w.index===i;
    const name=id?esc(eventById(game,id).schedule.name):'待安排';
    const options=pool.map(e=>`<option value="${e.id}" ${e.id===id?'selected':''} ${!e.repeat&&e.id!==id&&w.ids.includes(e.id)?'disabled':''}>${esc(e.schedule.name)}</option>`).join('');
    return `<div class="week-slot ${active?'now':result?'settled':''}">
      <b>${i+1}</b>${editing && id ? `<select data-replace="${i}" aria-label="替换第 ${i+1} 格">${!pool.some(e=>e.id===id)?'<option disabled selected>已不可用</option>':''}${options}</select>
      <div class="slot-tools"><button data-up="${i}" title="提前" ${!i?'disabled':''}>←</button>
      <button data-down="${i}" title="延后" ${i===w.ids.length-1?'disabled':''}>→</button>
      <button data-remove="${i}" title="移除">×</button></div>` :
      `<span>${name}</span><small>${active?(w.phase==='blocked'?'受阻':'进行中'):result?(result.reason?'已跳过':'已完成'):''}</small>`}</div>`;
  }).join('');
  const status=editing ? `<button class="primary" data-confirm-plan ${canStart?'':'disabled'}>确认执行　${w.ids.length} / ${slotCount}</button>` :
    `<p class="deficit">${esc(w.error)}</p><button data-retry>重试</button> <button data-skip>跳过此格</button>`;
  return `<div class="week-grid">
    <section class="choices"><h2>${editing?'可选日程':'本周进度'}</h2>
      ${editing?`<p class="hint">通过进行其它事件以解锁更多日程。</p>${cards || '<p class="no-plans">暂无日程</p>'}`:
      w.results.map(slotReceipt).join('')||'<p>本周还没有完成的日程。</p>'}
    </section>
    <section class="execution"><h2>当前第 ${game.week} 周</h2>
      <div class="plan-slots">${slots}</div>
      <p class="hint">心情 ${game.stats.心情} · 当前学业、技术收益 ${Math.round(moodMultiplier(game,config)*100)}%</p>
      <div class="plan-action">${status}</div>
    </section>
  </div>`;
}
function calendarPage() {
  const weeks=Array.from({length:term.weeks},(_,i)=>{
    const n=i+1, label=term.labels[n];
    return `<div class="${n===game.week?'today':n<game.week?'past':''}" ${n===game.week?'aria-current="date"':''}>
      <b>第 ${n} 周</b>${label?`<small>${label}</small>`:''}</div>`;
  }).join('');
  return `<div class="diary">
    <section class="semester"><h2>学期日历</h2><div class="calendar">${weeks}</div><button data-restart>重新开局</button></section>
    <section class="history"><h2>活动记录</h2><div class="receipts">${weekHistory()}</div></section>
  </div>`;
}
function continuePlan() {
  openApp(planApp);
}
function calendarClick(d) {
  const w=game.schedule;
  if ('finishWeek' in d && w.phase==='complete') {
    opening=closeSchedule(game,config);
    openApp(3);
    notice('进入第 '+game.week+' 周 · 上周已结算');
    return;
  }
  if ('add' in d) editSchedule(game,w.ids.length,+d.add);
  else if ('remove' in d) editSchedule(game,+d.remove,null);
  else if ('up' in d) reorder(game,+d.up,+d.up-1);
  else if ('down' in d) reorder(game,+d.down,+d.down+1);
  else if ('confirmPlan' in d) {
    const left=game.pending.filter(p=>!doneThisWeek(p.id));
    const plot=left.filter(p=>[3006,3030,3031].includes(p.id));
    const messages=left.filter(p=>!plot.includes(p)&&p.chat);
    const pages=left.filter(p=>!p.chat);
    const names=items=>items.map(p=>eventById(game,p.id).name).join('、');
    const note=[
      plot.length?'本周考核剧情待处理：'+names(plot)+'。跨周后将错过，可取消并返回 Qtalk。':'',
      messages.length?'待处理消息：'+names(messages)+'。':'',
      pages.length?'浏览器：'+names(pages)+'。':''
    ].filter(Boolean).join('\n') || '本周其他活动已处理。';
    return ask('执行这 5 项日程？',note+'\n确认后顺序锁定。第 5 格结束后，点击「完成本周结算」进入下一周。','确认执行',()=>{
      if (confirmSchedule(game,config)) continuePlan();
    });
  } else if ('skipShow' in d) return finishPerformance(w.active,true);
  else if ('skip' in d) skipBlocked(game,config);
  else if ('retry' in d) {
    runSchedule(game,config);
    return continuePlan();
  } else return;
  updateView();
}
function doneThisWeek(id) {
  return game.completed.some(r=>r.week===game.week && r.id===id);
}

function showingSlot() {
  return ['playing','receipt'].includes(game.schedule.phase);
}
function helpText(r) {
  const parts=attributes.filter(k=>r.help[k]>0).map(k=>k+' +'+r.help[k]);
  return '肥鱼帮助 '+(parts.join('、') || '+0');
}
const stageArt={
  3010:['study','整理课件，记下这次的重点。'],
  3008:['research','运行示例，逐行排查报错。'],
  3009:['game','打开游戏，放松一会儿。'],
  3015:['tuning','调整参数，看看回复有什么变化。'],
  3016:['plugin','测试新功能，打包插件。']
};
// 学习时用课件插画替代模型内置的照片气泡。
const slideBubble=`<svg class="slide-bubble" viewBox="0 0 160 115" aria-hidden="true">
  <path d="M30 5H126Q151 5 151 30V67Q151 92 126 92H119L128 109Q107 106 92 92H30Q5 92 5 67V30Q5 5 30 5Z" fill="white" stroke="#80b1ff" stroke-width="3"/>
  <g stroke-linejoin="round" stroke-linecap="round">
    <rect x="38" y="19" width="80" height="53" rx="6" fill="#ecf6ff" stroke="#2e71ce" stroke-width="4"/>
    <path d="M40 32H116" stroke="#2e71ce" stroke-width="4"/>
    <path d="M50 61V52M60 61V46M70 61V40" stroke="#29bca2" stroke-width="6"/>
    <path d="M84 44H106M84 53H100M84 62H94M78 73V81M65 81H91" stroke="#2e71ce" stroke-width="4"/>
    <path d="M123 29l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#ffca47"/>
  </g></svg>`;
function performancePage() {
  const w=game.schedule, complete=w.phase==='complete';
  const order=w.ids.map((id,i)=>`<li class="${i<w.results.length?'finished':i===w.index?'current':''}">
    <b>${i<w.results.length?'✓':i+1}</b>${esc(eventById(game,id).schedule.name)}</li>`).join('');
  return `<div class="performance ${w.phase}">
    <div class="run-order"><strong>第 ${game.week} 周　${Math.min(w.index+1,slotCount)} / ${slotCount}</strong><ol>${order}</ol></div>
    ${complete?`<section class="week-report"><h2>本周日程明细</h2>${w.results.map(slotReceipt).join('')}</section>`:slotScene(w.active,w.phase==='receipt')}
    <div class="run-actions">
      <button data-skip-show ${w.phase==='playing'?'':'disabled'}>跳过 ${icon('next')}</button>
      <button class="primary" data-finish-week ${complete?'':'disabled'}>完成本周结算</button>
    </div>
  </div>`;
}
function slotScene(r,paid) {
  const [asset,caption]=stageArt[r.id];
  const name=esc(eventById(game,r.id).schedule.name);
  const changes=keys.filter(k=>r.changes[k] || r.gainTargets.includes(k) || r.extra && k==='亲密度').map(k=>{
    const n=r.after[k]-r.before[k];
    return `<span class="${n<0?'spent':'earned'}">${k} <b>${n>=0?'+':''}${n}</b>${r.extra && r.gainTargets.includes(k)?`<small>其中肥鱼帮助 +${r.help[k]}</small>`:''}</span>`;
  }).join('');
  return `<section class="run-scene ${paid?'paid':''}">
    <div class="illustration"><img src="assets/${asset}.gif" alt="${name}"><h2>${name}</h2></div>
    <div class="run-story">
      <div class="show-pet" inert>${!paid && r.extra?.expression==='bubble_slide'?slideBubble:''}</div>
      <div class="narration"><p>${esc(r.extra?.scene ?? caption)}</p>
      ${r.extra?`<div class="fish-line"><b>肥鱼</b>${esc(r.extra.line)}</div>`:''}</div>
    </div>
    <div class="payout" aria-live="polite"><strong>${paid?'本格收益':'进行中'}</strong>
      <div>${paid?changes || '无数值变化':'<div class="run-meter"></div>'}</div>
    </div>
  </section>`;
}
function playPerformance(skipped=false) {
  const w=game.schedule, r=w.active;
  if (w.phase==='receipt') {
    $('.performance').classList.add('speaking');
    playTimer=setTimeout(()=>{
      runSchedule(game,config,r);
      updateView();
    },config.instant?40:skipped?850:1850);
    return;
  }
  const intro=config.instant?0:900;
  const duration=config.instant?50:r.extra?Math.max(2800,r.extra.line.length*160):1400;
  $('.performance').style.setProperty('--run-time',(intro+duration)+'ms');
  playTimer=setTimeout(()=>{
    $('.performance').classList.add('speaking');
    if (r.extra && r.extra.expression!=='bubble_slide') window.setPetExpression?.(r.extra.expression);
    playTimer=setTimeout(()=>finishPerformance(r,false),duration);
  },intro);
}
function finishPerformance(r,skipped) {
  if (game.schedule.phase!=='playing' || game.schedule.active!==r) return;
  clearTimeout(playTimer);
  finishSlot(game,config,r);
  updateView(skipped);
}
