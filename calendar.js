const deltaText=r=>keys.filter(k=>r.before[k]!==r.after[k]).map(k=>{
  const d=r.after[k]-r.before[k];
  return k+' '+(d>0?'+':'')+d;
}).join(' · ') || '无数值变化';

function activityDelta(r) {
  return [deltaText(r),r.tokens?'Token 用量 '+r.tokens:''].filter(Boolean).join(' · ');
}
function slotReceipt(r) {
  const replies=r.options.map(id=>book.choices.find(o=>o.id===id).text);
  const detail=r.reason?'已跳过 · '+r.reason:replies.join(' / ');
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
    const bill=quoteAction(game,config,e.id,moodMultiplier(game,config));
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
    w.phase==='blocked'?`<p class="deficit">${esc(w.error)}</p><button data-retry>重试</button> <button data-skip>跳过此格</button>` :
      `<button class="primary" data-continue>回到第 ${w.index+1} 格 · ${slotChat(game)?.waiting?'待回复':'继续对话'}</button>`;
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
  const p=slotChat(game);
  if (p) game.contact=p.chat;
  openApp(p?0:planApp);
}
function calendarClick(d) {
  const w=game.schedule;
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
    return ask('执行这 5 项日程？',note+'\n确认后顺序锁定。第 5 格结束后自动进入下一周。','确认执行',()=>{
      if (confirmSchedule(game,config)) continuePlan();
    });
  } else if ('continue' in d) return continuePlan();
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
