const shown=n=>Math.ceil(+n.toFixed(9));
const signed=n=>(shown(n)>0?'+':'')+shown(n);
const deltaText=r=>keys.filter(k=>r.before[k]!==r.after[k]).map(k=>{
  const d=r.after[k]-r.before[k];
  return k+' '+(d>0?'+':'')+shown(d)+' 分'+(r.progressAfter && growKeys.includes(k)?'（进度 +'+shown(r.progressAfter[k]-r.progressBefore[k])+'）':'');
}).join(' · ') || '无数值变化';

function activityDelta(r) {
  return [deltaText(r),r.tokens?'Token 用量 '+r.tokens:''].filter(Boolean).join(' · ');
}
function maid(pose='idle') {
  return `<img class="maid" src="assets/maid-${pose}.png" alt="" draggable="false">`;
}
function maidBanner(title,line,pose='idle') {
  return `<div class="maid-banner">${maid(pose)}<div><b>${title}</b><small>${line}</small></div></div>`;
}
function slotReceipt(r) {
  const detail=r.id===3999?leisure[r.position-1]:r.reason?'已跳过 · '+r.reason:r.extra? r.ability.name+' Lv.'+r.ability.level:'未触发技能';
  return `<div class="receipt" data-slot="${r.position}"><b>${activityBadge(r.id)}${r.position}　${esc(eventById(game,r.id).name)}</b>
    <span>${esc(activityDelta(r))}</span>${detail?'<small>'+esc(detail)+'</small>':''}</div>`;
}
function eventReceipt(l) {
  const reply=book.choices.find(o=>o.id===l.option);
  return `<div class="receipt" data-event="${l.event}">
    <b>${l.source} · ${l.event==='talk'?'鱼缸谈心':esc(eventById(game,l.event).name)}</b><span>${esc(activityDelta(l))}</span>
    ${reply?'<small>我 · '+esc(reply.text)+'</small>':''}</div>`;
}
function contributionBars(rows) {
  const paid=rows.filter(r=>!r.reason);
  const bars=['学业','技术','智慧值','心情'].map(k=>{
    let base=0,plus=0,loss=0,best;
    for(const r of paid) {
      base+=Math.max(0,r.baseActual[k]);
      loss+=Math.min(0,r.baseActual[k]);
      plus+=r.help[k];
      if(r.help[k]>0 && (!best || r.help[k]>best.help[k])) best=r;
    }
    return {k,base,plus,loss,best};
  });
  const max=Math.max(1,...bars.slice(0,3).map(b=>b.base+b.plus));
  return `<div class="contributions"><h3>日程净变化</h3>${bars.map(({k,base,plus,loss,best})=>{
    const scale=100/(k==='心情'?Math.max(1,base+plus):max);
    return `<button data-locate="${best?.position??''}" ${best?'':'disabled'}><span>${k}${k==='心情'?'点':'进度'}</span>
      <i><em style="width:${base*scale}%"></em><em style="width:${plus*scale}%"></em></i>
      <span>${shown(plus)>0?'技能 +'+shown(plus)+'　':''}<b class="${base+plus+loss<0?'negative':''}">${signed(base+plus+loss)}</b></span></button>`;
  }).join('')}</div>`;
}
function skillHistory(week,results,entry,flows) {
  const end=game.weeks.find(w=>w.week===week)??game;
  const levels=end===game?skillLevels(game):end.levels;
  return `<details class="xp-history"><summary>技能经验与生效格</summary>${Object.keys(skillNames).map(id=>{
    const sources=flows.filter(f=>f.id===+id).map(f=>{
      const origin=book.choices.find(o=>o.id===f.source)?.text??book.events.find(e=>e.id===f.source)?.name??f.source;
      return esc(origin)+' '+(f.count>=0?'+':'')+f.count+' (Lv.'+f.before+' → '+f.after+')';
    });
    const used=results.filter(r=>r.extra?.id===+id);
    const positive=used.filter(r=>Object.values(r.help).some(v=>v>0)).length;
    return `<p><b>${skillNames[id]} · Lv.${levels[id]}</b>　${entry.xp[id]} → ${end.xp[id]} 经验 · 生效 ${used.length} 格（零贡献 ${used.length-positive} 格）<br>
      ${sources.join(' · ')||'无新增经验'}<br>${used.length?used.map(r=>'第 '+r.position+' 格 '+helpText(r)).join(' · '):'未触发'}</p>`;
  }).join('')}</details>`;
}
let focusSkill=5002;
function growthChart() {
  const rows=game.weeks.filter(w=>w.week<=15);
  if(!rows.length) return '';
  const lines=Object.keys(skillNames).map(id=>{
    let path='M0 100';
    for(const w of rows) path+=' H'+(w.week-1)*30+' V'+(100-w.levels[id]*20)+' h30';
    return `<path d="${path}" stroke="${+id===focusSkill?'#2876ee':'#a9c2e1'}" stroke-width="${+id===focusSkill?3:1.4}" fill="none"/>`;
  });
  lines.push(lines.splice(focusSkill-5001,1)[0]);
  return `<div class="growth-chart"><h3>技能成长 · 每周结算等级</h3>
    ${Object.entries(skillNames).map(([id,name])=>`<button data-curve="${id}" aria-pressed="${+id===focusSkill}">${name}</button>`).join('')}
    <div class="graph"><div>${[5,4,3,2,1,0].map(n=>`<span>${n}</span>`).join('')}</div>
    <svg viewBox="0 -3 450 106" preserveAspectRatio="none">${lines.join('')}</svg></div>
    <div class="tick-row">${Array.from({length:15},(_,i)=>`<button data-jump-week="${i+1}" ${!rows.some(w=>w.week===i+1)?'disabled':''}>${i+1}</button>`).join('')}</div></div>`;
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-locate],[data-curve],[data-jump-week]');
  if(!btn) return;
  if(btn.dataset.curve) {
    focusSkill=+btn.dataset.curve;
    btn.closest('.growth-chart').outerHTML=growthChart();
    return;
  }
  const target=btn.dataset.jumpWeek?btn.closest('.receipts').querySelector(`[data-week="${btn.dataset.jumpWeek}"]`):
    btn.closest('.week-report,[data-week]').querySelector(`[data-slot="${btn.dataset.locate}"]`);
  if(btn.dataset.jumpWeek) target.querySelector('.xp-history').open=true;
  target.scrollIntoView({block:'nearest'});
  target.animate([{backgroundColor:'#cceaff'},{backgroundColor:'transparent'}],{duration:1450});
});
function weekHistory() {
  const weeks=new Map(game.weeks.map(w=>[w.week,w.results]));
  if (game.schedule.results.length) weeks.set(game.week,game.schedule.results);
  const events=game.log.filter(l=>!l.position);
  const numbers=new Set([...weeks.keys(),...game.talks.map(t=>t.week),...game.flows.map(f=>f.week),...events.map(l=>l.week)]);
  return [...numbers].sort((a,b)=>b-a).map(week=>{
    const logs=events.filter(l=>l.week===week);
    const results=weeks.get(week) ?? [];
    const joined=logs.some(l=>l.event===3023);
    const group=week===2?(joined?' · 已加入 Bot 交流群':results.length===slotCount?' · 未加入 Bot 交流群':''):'';
    const flows=game.flows.filter(f=>f.week===week);
    const entry=game.weeks.find(w=>w.week===week)?.start??game.weekStart;
    return `<section data-week="${week}"><h3>第 ${week} 周${group}</h3>
      ${game.weeks.filter(w=>w.week===week).map(w=>`<p>心情 ${w.end.心情} → ${w.moodNext} · 周初 ${w.start.stats.精力} 精力</p>`).join('')}
      ${game.talks.filter(t=>t.week===week).map(t=>`<small>话题 ${t.id} · ${t.replay?'补播':t.stage?'阶段谈心':'日常谈心'}</small>`).join('')}
      <p>精力支出 ${logs.reduce((n,l)=>n+(l.cost.精力||0),0)} · Token ${tokenUsage(game,week)}</p>
      ${week<=15?skillHistory(week,results,entry,flows):''}
      ${week<=15 && results.length?contributionBars(results):''}
      ${results.map(slotReceipt).join('')}${logs.map(eventReceipt).join('')}</section>`;
  }).join('') || '<p>执行日程或处理消息后，可在这里按周查看选择和实际变化。</p>';
}
document.addEventListener('pointerdown',e=>{
  const card=e.target.closest('[data-drag]');
  if(e.target.closest('button,summary') || !card || !e.isPrimary || e.button!==0) return;
  const row=card.parentElement;
  const slots=Array.from(row.children);
  const from=Number(card.dataset.drag);
  const box=card.getBoundingClientRect();
  const scale=box.width/card.offsetWidth;
  const bounds=row.getBoundingClientRect();
  const centers=slots.map(slot=>slot.getBoundingClientRect().left+box.width/2);
  card.setPointerCapture(e.pointerId);
  let target=from, moving=false;
  card.onpointermove=ev=>{
    const dx=ev.clientX-e.clientX, dy=ev.clientY-e.clientY;
    if(!moving && Math.hypot(dx,dy)<5) return;
    moving=true;
    card.classList.add('dragging');
    card.style.transform=`translate(${dx/scale}px,${dy/scale}px)`;
    const outside=ev.clientY<bounds.top-24 || ev.clientY>bounds.bottom+24 ||
      ev.clientX<bounds.left-24 || ev.clientX>bounds.right+24;
    const nearest=centers.reduce((best,x,i)=>Math.abs(x-ev.clientX)<Math.abs(centers[best]-ev.clientX)?i:best,0);
    target=outside?-1:Math.min(nearest,game.schedule.ids.length-1);
    slots.forEach((slot,i)=>slot.classList.toggle('snap-target',i===target && i!==from));
    row.nextElementSibling.textContent=outside?'松开撤下日程':'松开吸附到第 '+(target+1)+' 格';
  };
  card.onlostpointercapture=()=>{
    card.onpointermove=card.onpointerup=card.onlostpointercapture=null;
    if(moving && row.isConnected) updateView();
  };
  card.onpointerup=()=>{
    if(!moving || !row.isConnected) return;
    if(target<0) editSchedule(game,from,null);
    else reorder(game,from,target);
  };
});

const activityIcons={3008:'tech',3009:'gamepad',3010:'book',3015:'tune',3016:'plugin'};
const statIcons={技术:'tech',学业:'book',智慧值:'bulb',亲密度:'mood',心情:'smile',精力:'bolt'};
function activityBadge(id) {
  return `<i class="activity-badge" data-kind="${id}">${icon(activityIcons[id]??'date')}</i>`;
}
function sceneThumb(id) {
  if(id===3999) return maid("rice");
  return `<img class="scene-thumb" draggable="false" alt="" src="assets/schedule-v2/${stageArt[id][0]}.webp">`;
}
function rewards(r) {
  if(r.error) return esc(r.error);
  return keys.filter(k=>r.changes[k] || r.gainTargets.includes(k)).map(k=>
    `<span class="gain" data-gain="${k}" title="${k}" aria-label="${k} ${shown(r.changes[k])}">${icon(statIcons[k])}<b>${r.changes[k]>=0?'+':''}${shown(r.changes[k])}</b></span>`).join('');
}
function slotInfo(r,i) {
  const a=r.ability??{name:'自由时光',level:0};
  return `<button class="remove-slot" data-remove="${i}" aria-label="删除第 ${i+1} 格">×</button>
    <small class="forecast-help">${a.name} ${a.level?'Lv.'+a.level:'未学会'}</small>
    <div class="slot-gain">${rewards(r)}</div>`;
}
function forecast(preview) {
  const after=preview.at(-1)?.after;
  if(!after) return '';
  return '<div class="plan-forecast">'+attributes.filter(k=>after[k]!==game.stats[k]).map(k=>{
    const delta=after[k]-game.stats[k];
    return `<span class="gain" data-gain="${k}" title="${k}预计变化">${icon(statIcons[k])}${shown(game.stats[k])} → <b>${shown(after[k])}</b>（${signed(delta)}）</span>`;
  }).join('')+'</div>';
}
function planner() {
  const w=game.schedule, editing=w.phase==='planning';
  const pool=available(game);
  const canStart=w.ids.length===slotCount && canPlan(game,w.ids);
  const preview=editing?previewPlan(game,config,w.ids):[];
  const cards=pool.map(e=>{
    const bill=previewPlan(game,config,[...w.ids,e.id]).at(-1);
    return `<button class="candidate" data-add="${e.id}" ${canPlan(game,[...w.ids,e.id])?'':'disabled'}>
      ${activityBadge(e.id)}<b>${esc(e.schedule.name)}</b><small>${rewards(bill)}</small><span>＋</span></button>`;
  }).join('');
  const slots=Array.from({length:slotCount},(_,i)=>{
    const id=w.ids[i], result=w.results[i], active=!editing && w.index===i;
    const name=id?esc(eventById(game,id).schedule.name):'待安排';
    const movable=editing && id;
    const learned=movable && preview[i].extra;
    return `<div class="week-slot ${learned?'learned':''} ${id?'':'empty-slot'} ${active?'now':result?'settled':''}" ${movable?'data-drag="'+i+'"':''}>
      <b>${i+1}</b>${movable ? `${sceneThumb(id)}<strong>${name}</strong>
      ${slotInfo(preview[i],i)}` :
      `<span>${name}</span><small>${active?(w.phase==='blocked'?'受阻':'进行中'):result?(result.reason?'已跳过':'已完成'):''}</small>`}</div>`;
  }).join('');
  const status=editing ? `<button class="primary" data-confirm-plan ${canStart?'':'disabled'}>${icon("next")}确认执行　${w.ids.length} / ${slotCount}</button>` :
    `<p class="deficit">${esc(w.error)}</p><button data-retry>重试</button> <button data-skip>跳过此格</button>`;
  return `<div class="week-grid">
    <section class="choices"><h2>${editing?'可选日程':'本周进度'}</h2>
      ${editing?`<p class="hint">通过进行其它事件以解锁更多日程。</p>${cards || `<div class="maid-empty">${maid()}<p class="no-plans">暂无日程</p><button data-app="0">去 Qtalk 打招呼 ${icon('next')}</button></div>`}`:
      w.results.map(slotReceipt).join('')||'<p>本周还没有完成的日程。</p>'}
    </section>
    <section class="execution"><h2>${icon("date")}第 ${game.week} 周</h2>
      <div class="plan-slots">${slots}</div>
      ${editing?'<p class="drag-tip">拖动换位 · 拖出撤下</p>':''}
      ${forecast(preview)}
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
    <section class="semester"><h2>${icon("date")}学期日历</h2><div class="calendar">${weeks}</div><button data-restart>重新开局</button>
      ${maidBanner('第 '+game.week+' 周',game.week<15?'养成还剩 '+(16-game.week)+' 周':term.labels[game.week]??'学期尾声','rice')}</section>
    <section class="history"><h2>${icon("book")}活动记录</h2><div class="receipts">${growthChart()}${weekHistory()}</div></section>
  </div>`;
}
function continuePlan() {
  openApp(planApp);
}
function calendarClick(d) {
  const w=game.schedule;
  if ('finishWeek' in d && w.phase==='complete') {
    if(game.conversation) return openApp(2);
    const settled=closeSchedule(game,config);
    if(game.conversation) return openApp(2);
    if(game.story) return updateView();
    opening=settled;
    openApp(3);
    notice('进入第 '+game.week+' 周 · 上周已结算');
    return;
  }
  if ('remove' in d) editSchedule(game,+d.remove,null);
  else if ('add' in d) editSchedule(game,w.ids.length,+d.add);
  else if ('confirmPlan' in d) {
    if(game.conversation) {notice('请先读完本次谈心');return openApp(2);}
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
  const parts=attributes.filter(k=>shown(r.help[k])>0).map(k=>k+(growKeys.includes(k)?'进度':'')+' '+signed(r.help[k]));
  return parts.length?'肥鱼帮助 '+parts.join('、'):'无额外增益';
}
const stageArt={
  3010:['study','整理课件，记下这次的重点。'],
  3008:['research','运行示例，逐行排查报错。'],
  3009:['game','打开游戏，放松一会儿。'],
  3015:['tuning','调整参数，看看回复有什么变化。'],
  3016:['plugin','测试新功能，打包插件。']
};
// 学习时随肥鱼的台词显示课件气泡。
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
  const assisted=w.results.filter(r=>r.extra).length;
  const order=w.ids.map((id,i)=>`<li class="${i<w.results.length?'finished':i===w.index?'current':''}">
    ${activityBadge(id)}<b>${i<w.results.length?'✓':i+1}</b>${esc(eventById(game,id).schedule.name)}</li>`).join('');
  return `<div class="performance ${w.phase}">
    <div class="run-order"><strong>第 ${game.week} 周　${Math.min(w.index+1,slotCount)} / ${slotCount}</strong><ol>${order}</ol></div>
    ${complete?`<section class="week-report">${maidBanner('本周日程明细',assisted?'这周帮上忙啦！技能生效 '+assisted+' 格':'这周辛苦啦，开饭吧！')}${game.week===16?'':contributionBars(w.results)}
      ${skillHistory(game.week,w.results,game.weekStart,game.flows.filter(f=>f.week===game.week))}
      ${w.results.map(slotReceipt).join('')}</section>`:slotScene(w.active)}
    <div class="run-actions">
      <button data-skip-show ${w.phase==='playing'?'':'disabled'}>跳过 ${icon('next')}</button>
      <button class="primary" data-finish-week ${complete?'':'disabled'}>完成本周结算</button>
    </div>
  </div>`;
}
function slotScene(r) {
  const [asset,caption]=r.id===3999?['game',leisure[r.position-1]]:stageArt[r.id];
  const name=esc(eventById(game,r.id).schedule.name);
  return `<section class="run-scene">
    <div class="illustration"><img src="assets/schedule-v2/${asset}.webp" alt="${name}"><h2>${name}</h2><div class="slot-timer"><i></i></div></div>
    <div class="run-story">
      <div class="maid-story">${maid(r.id===3009?'rice':r.extra?'coin':'idle')}</div>
      ${!r.repeatSkill && r.extra?.expression==='bubble_slide'?slideBubble:''}
      <div class="narration"><p>${r.repeatSkill?r.ability.name+' Lv.'+r.ability.level:esc(r.extra?.scene ?? caption)}</p>
      ${!r.repeatSkill && r.extra?.line?`<div class="fish-line"><b>肥鱼</b>${esc(r.extra.line)}</div>`:''}</div>
    </div>
  </section>`;
}
function playPerformance() {
  const w=game.schedule, r=w.active;
  if(w.phase==='receipt') {
    runSchedule(game,config,r);
    return updateView();
  }
  const duration=config.instant?90:1150;
  const flight=config.instant?0:rewardFlight;
  $('.performance').classList.add('speaking');
  $('.slot-timer i').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration,fill:'both'});
  playTimer=setTimeout(()=> {
    if(flight) launchSlotRewards(r,flight);
    playTimer=setTimeout(()=>finishPerformance(r,false),flight);
  },duration-flight);
}
function launchSlotRewards(r,flight) {
  const scene=$('.illustration');
  const changed=attributes.filter(k=>r.after[k]!==r.before[k]);
  scene.particles=flyRewards(scene.getBoundingClientRect(),changed,flight);
}
function finishPerformance(r,skipped) {
  if (game.schedule.phase!=='playing' || game.schedule.active!==r) return;
  clearTimeout(playTimer);
  finishSlot(game,config,r);
  save();
  $('[data-skip-show]').disabled=true;
  const changed=attributes.filter(k=>r.after[k]!==r.before[k]);
  const flight=skipped && !config.instant && changed.length?480:0;
  if(flight) {
    const particles=$('.illustration').particles;
    if(particles) particles.forEach(a=>a.playbackRate=rewardFlight/flight);
    else launchSlotRewards(r,flight);
  }
  playTimer=setTimeout(()=>{
    runSchedule(game,config,r);
    updateView();
    if(changed.length) rewardImpact(changed,r.before,r.after);
  },flight);
}
