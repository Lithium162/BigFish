if (debugMode) {
  const side=document.createElement('aside');
  side.id='debug';
  document.body.append(side);
  side.innerHTML=`<div class="debug-head"><strong>调试台 <small>独立测试局</small></strong><button id="collapse">收起 ›</button></div>
    <div id="tabs"><button data-tab="live">改本局</button><button data-tab="tune">调参数</button><button data-tab="result">看结果</button></div>
    <div id="feedback" role="status"></div>
    <div id="live">
      <h3>主角与肥鱼 · 第 <span id="liveWeek"></span> 周</h3>
      <p>即时生效，当前局数值不会随方案导出。</p>
      <div id="statsInputs"></div>
      <h3>肥鱼技能经验</h3>
      <div class="fish-tune"><select id="xpId">${Object.values(book.helps).map(h=>`<option value="${h.id}">${h.id} ${skillNames[h.id]}</option>`).join('')}</select>
      <button id="xpAdd">经验 +1</button><button id="xpClear">清空</button></div><p id="fishState"></p>
      <h3>测试操作</h3>
      <div class="bar"><input type="number" id="jumpWeek" aria-label="目标周" min="1" max="${term.weeks}" value="2"><button id="jump">跳周</button>
      <button id="restore">恢复到周初</button><button id="redraw">周初重抽</button></div>
      <div class="bar"><input id="eventId" type="number" aria-label="事件 ID" value="3020"><button id="preview">预览事件</button><button id="force">强制触发</button></div>
      <div class="bar"><button id="simulate">标记该 ID 已完成</button><button id="simulatePre">模拟完成其前置</button></div>
      <div id="eventPreview"></div>
      <div class="bar"><button id="clearGame">清空测试局并重开</button></div>
    </div>
    <div id="tune" hidden>
      <details open><summary>调优方案</summary>
        <div class="bar"><input id="presetName" placeholder="方案名称"><button id="savePreset">保存方案</button></div>
        <div class="bar"><select id="presets" aria-label="已保存方案"></select><button id="loadPreset">应用</button>
        <button id="export">导出 JSON</button><button id="import">导入</button><input type="file" id="file" accept=".json" hidden></div>
        <div class="bar"><button id="base">恢复全部默认</button><button id="newGame">用当前参数重开</button></div>
      </details>
      <details open><summary>下局排期预览</summary><div id="forecast"></div></details>
      <input type="search" id="filter" placeholder="搜索参数、事件名称、节点或 ID">
      <p>前置事件用“和”连接。条件示例为 学业&gt;=20，选项=4018。多个条件用逗号分隔。</p>
      <div id="groups"></div>
      <p>养成效率、考试判定、结局和报告参数随对应系统开放。</p>
    </div>
    <div id="result" hidden></div>`;
  const feedback = message => $('#feedback').textContent=message;
  function tab(name) {
    if (name==='tune') renderFields();
    for (const b of side.querySelectorAll('[data-tab]')) {
      const active=b.dataset.tab===name;
      b.classList.toggle('active',active);
      $('#'+b.dataset.tab).hidden=!active;
    }
    feedback('');
    side.scrollTop=0;
    refreshDebug();
  }
  $('#tabs').onclick=e=>{if (e.target.dataset.tab) tab(e.target.dataset.tab);};
  $('#collapse').onclick=()=>{
    const closed=document.documentElement.classList.toggle('fold');
    $('#collapse').textContent=closed?'‹ 调试':'收起 ›';
    panel.style.translate='';
  };
  function prettyPlan(p) {
    return `<p>T ${p.T}　W ${p.W}　N1 ${p.N1}　N2 ${p.N2}　余 ${p.rest}</p>
      <div class="slots">${Object.entries(p.slots).map(([w,n])=>`<span title="第 ${w} 周"><small>${w}</small><b>${n}</b></span>`).join('')}</div>`;
  }
  function slotAudit(r) {
    if (r.reason) return esc(r.reason);
    const rates=['学业','技术','智慧值'].map(k=>k+' ×'+r.growth[k].toFixed(2)).join(' · ');
    return `${esc(deltaText(r))}<br>${r.extra?esc(r.extra.id+' '+r.ability.name+' Lv.'+r.ability.level+' · '+helpText(r)):'未触发'}
      <br>帮助 ID ${r.extra?.id??"—"} · 肥鱼 ×${r.fish.toFixed(2)} · 心情 ×${r.mood.toFixed(2)}
      <br>${rates}`;
  }
  function showResults() {
    const {report:r,plan:p}=game;
    const last=game.log.at(-1);
    const line=l=>`<div class="log">第 ${l.week} 周 · ${l.position?'第 '+l.position+' 格 · ':''}${l.source} · ${l.event} / ${l.option ?? '无选项'} · ${l.event==='talk'?'鱼缸谈心':esc(eventById(game,l.event).name)}
      <p>消耗 ${Object.entries(l.cost).map(([k,v])=>k+v).join('、')||'无'}${l.tokens?' · Token 用量 '+l.tokens:''}</p>
      ${keys.filter(k=>l.before[k]!==l.after[k] || l===last).map(k=>k+' '+l.before[k]+' → '+l.after[k]).join(' · ')}</div>`;
    $('#result').innerHTML=`<details><summary>学期养成与剧情</summary><pre>${esc(JSON.stringify(semester(game),null,2))}</pre></details><h3>第 ${game.week} 周 · 种子 ${game.seed}</h3>${prettyPlan(p)}
      <p>可重复抽中 ${r.repeat.join('、')||'无'}，剩余 ${game.week in p.slots?game.count-r.repeat.length:0} 个名额</p>
      <p>非重复抽中 ${r.once.join('、')||'无'}，本周 ${r.quota} 个名额，剩余 ${r.remaining}，顺延至下周 ${game.carry}</p>
      <h3>周日程 · ${game.schedule.phase==='off'?'特殊周':game.schedule.phase==='planning'?'规划中':'执行中'}</h3>
      ${game.schedule.phase==='off'?'':Array.from({length:slotCount},(_,i)=>{
        const w=game.schedule,r=w.results[i];
        return `<p>${i+1}　${w.ids[i]??'待安排'} ${r?slotAudit(r):i===w.index&&w.phase!=='planning'?'← 当前格 '+esc(w.error):''}</p>`;
      }).join('')}
      ${activities(game).map(e=>`<p>${esc(e.pre)} → ${esc(eventTitle(e))} · ${esc(excluded(game,e)||'已解锁')}</p>`).join('')}
      ${game.weeks.length?`<details><summary>上周五格结算</summary>${game.weeks.at(-1).results.map(r=>`<p>${r.position}　${r.id}　${slotAudit(r)}</p>`).join('')}</details>`:''}
      <h3>当前节点与队列</h3>${game.pending.map(t=>`<div>${t.id} · ${t.chat?book.chats[t.chat].name+' / '+t.node+' · '+(t.waiting?'待选':t.pos+' 条已发'):'浏览器'}</div>`).join('') || '已处理完毕'}
      <h3>Token 用量</h3><p>本周 ${tokenUsage(game,game.week)} · 学期累计 ${tokenUsage(game)}</p><h3>最近结算</h3>${last?line(last):'暂无行动'}
      <details open><summary>周初候选和排除原因</summary>${game.events.map(e=>`<p>${esc(eventTitle(e))} · ${e.trigger}${e.trigger==='随机'?' / '+(e.repeat?'可重复':'非重复')+' / 权重 '+e.weight:''}<br>${esc(r.reasons[e.id] || (e.trigger==='随机'?'候选':'开放'))}${r.reasons[e.id]&&game.offered.includes(e.id)?' → 本周已投放':''}</p>`).join('')}</details>
      <details><summary>行动日志（${game.log.length}）</summary>${[...game.log].reverse().map(line).join('')}</details>
      <details><summary>完成记录</summary>${game.completed.map(c=>'第 '+c.week+' 周 · '+c.id+(c.mock?' 模拟':'')).join('<br>')}</details>`;
  }
  const presets=new Map(JSON.parse(localStorage.getItem('qtalk.v7.presets') ?? '[]'));
  function presetList() {
    $('#presets').replaceChildren(...Array.from(presets.keys(),n=>new Option(n,n)));
  }
  presetList();
  function valid(values) {
    for (const [key,v] of Object.entries(values)) {
      const f=fields[key];
      if (!Object.hasOwn(fields,key) || typeof v!==typeof f.value || (f.list && !f.list.includes(v))) return '无效参数 '+key;
      if (typeof v==='number' && (!Number.isFinite(v) || v<f.min || v>(f.max??Number.MAX_SAFE_INTEGER) || (f.step!=='any'&&!Number.isInteger(v)))) return f.title+' 超出范围';
      if (key.endsWith('.pre') && pieces(v).some(id=>!book.events.some(e=>e.id===+id))) return '请填写有效前置事件 ID';
      if (key.endsWith('.condition') || key.endsWith('.require')) {
        for (const part of pieces(v)) {
          const m=clause(part);
          if (!m || ![...keys,'周数','事件','选项'].includes(m[1]) || (['事件','选项'].includes(m[1])&&!['=','=='].includes(m[2]))) return '条件无效 '+part;
        }
      }
    }
    const cfg={...defaults,...values};
    for (let i=2;i<milestones.length;i++) {
      if (cfg['threshold.'+i]<=cfg['threshold.'+(i-1)]) return '段位门槛必须逐级升高';
    }
    if(cfg['threshold.6']!==1200) return 'SSS 门槛应为 1200';
    if (cfg.first>cfg.last || rules(cfg).some(e=>e.lo>e.hi)) return '起始周不能晚于结束周';
    if (attributes.some(k=>cfg['min.'+k]>cfg['max.'+k])) return '属性下限超过上限';
  }
  function apply(values) {
    const err=valid(values);
    if (err) {feedback(err); renderFields(); return;}
    overrides=values;
    const previousVolume=config.bgmVolume;
    config={...defaults,...values};
    if(config.bgmVolume!==previousVolume) music.volume=config.bgmVolume/100;
    localStorage.setItem('qtalk.v7.config',JSON.stringify(values));
    game.stats.精力=Math.min(game.stats.精力,config.cap);
    feedback('参数已保存，按各项标注时间生效。');
    renderFields();
    updateView();
  }
  $('#savePreset').onclick=()=>{
    const n=$('#presetName').value.trim();
    if (!n) return feedback('请填写方案名称');
    presets.set(n,overrides);
    localStorage.setItem('qtalk.v7.presets',JSON.stringify([...presets]));
    presetList();
    $('#presets').value=n;
    feedback('已保存 '+n);
  };
  $('#loadPreset').onclick=()=>{if ($('#presets').value) apply(presets.get($('#presets').value));};
  $('#export').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(overrides,null,2)],{type:'application/json'}));
    a.download=($('#presetName').value.trim()||'大肥鱼调优')+'.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
  $('#import').onclick=()=>$('#file').click();
  $('#file').onchange=async e=>{
    const file=e.target.files[0];
    if (!file) return;
    e.target.value='';
    try {
      const values=JSON.parse(await file.text());
      if (!values || typeof values!=='object' || Array.isArray(values)) throw Error();
      apply(values);
    } catch {feedback('无法读取方案，请选择参数 JSON 文件。');}
  };
  $('#base').onclick=()=>apply({});
  $('#newGame').onclick=$('#clearGame').onclick=()=>{restart(); feedback('已按当前参数重开测试局');};
  function control(f) {
    const v=config[f.key];
    const input=f.list ? `<select>${f.list.map(o=>`<option ${v===o?'selected':''}>${o}</option>`).join('')}</select>` :
      typeof v==='boolean'?`<input type="checkbox" ${v?'checked':''}>` :
      typeof v==='number'?`<input type="number" min="${f.min}" max="${f.max??Number.MAX_SAFE_INTEGER}" step="${f.step??1}" value="${v}">` :
      `<input type="text" value="${esc(v)}" placeholder="无">`;
    return `<div class="field" data-key="${f.key}"><label>${esc(f.title)}（${f.unit}）${input}</label>
      <small>默认 ${esc(typeof f.value==='boolean'?(f.value?'开':'关'):f.value===''?'无':f.value)} · ${Object.hasOwn(overrides,f.key)?'方案覆盖 / ':''}${f.source} · ${f.when}</small>
      <button title="单项复原" data-reset="${f.key}">↺</button></div>`;
  }
  const groups=[...new Set(Object.values(fields).map(f=>f.group))];
  // 搜索匹配整项活动。展开时才创建数值控件。
  const buckets=new Map();
  for (const f of Object.values(fields)) {
    const id=f.group+' / '+(f.item ?? '');
    if (!buckets.has(id)) buckets.set(id,[]);
    buckets.get(id).push(f);
  }
  function previewBill(id) {
    return eventById(game,id)?.schedule ? quoteSchedule(game,config,id) : quoteAction(game,config,id);
  }
  function renderFields() {
    const q=$('#filter').value.trim().toLowerCase();
    const open=new Set([...side.querySelectorAll('#groups details[open]')].map(el=>el.dataset.id));
    const match=text=>text.toLowerCase().includes(q);
    const groupsEl=$('#groups');
    groupsEl.replaceChildren();
    for (const group of groups) {
      const section=document.createElement('details');
      section.dataset.id=group;
      section.innerHTML=`<summary>${group}</summary><button data-group="${group}">整组复原</button>`;
      for (const all of buckets.values()) {
        const id=all[0].item ?? group;
        if (all[0].group!==group) continue;
        const fs=all.filter(f=>match(group)||match(id)||match(f.title)||match(f.key));
        if (!fs.length) continue;
        if (!all[0].item) {
          section.insertAdjacentHTML('beforeend',fs.map(control).join(''));
          continue;
        }
        const item=document.createElement('details');
        item.dataset.id=group+' / '+id;
        item.innerHTML='<summary>'+esc(id)+'</summary>';
        const fill=()=>{
          if (!item.open || item.childElementCount>1) return;
          const action=group===actionGroup?previewBill(parseInt(id)) : null;
          const summary=action?'<p data-bill="'+parseInt(id)+'">预览 · '+esc(action.summary||'免费')+' '+esc(action.error)+'</p>':'';
          item.insertAdjacentHTML('beforeend',summary+fs.map(control).join(''));
        };
        item.ontoggle=fill;
        item.open=open.has(item.dataset.id) || !!q && (id.split(' ')[0]===q || id==='节点 '+q);
        fill();
        section.append(item);
      }
      if (section.childElementCount>2) {
        section.open=!!q || open.has(group);
        groupsEl.append(section);
      }
    }
    if (!groupsEl.childElementCount) groupsEl.textContent='没有匹配的参数';
    $('#forecast').innerHTML=prettyPlan(plan({events:rules(config),rng:config.seed},config.first,config.last));
  }
  $('#filter').oninput=renderFields;
  $('#groups').onchange=e=>{
    const el=e.target,key=el.closest('.field').dataset.key;
    const value=el.type==='checkbox'?el.checked:el.type==='number'?el.valueAsNumber:el.value.trim();
    apply({...overrides,[key]:value});
  };
  $('#groups').onclick=e=>{
    const {reset,group}=e.target.dataset;
    if (reset||group) apply(Object.fromEntries(Object.entries(overrides).filter(([k])=>k!==reset && fields[k].group!==group)));
  };
  $('#statsInputs').innerHTML=keys.map(k=>`<label>${k} · ${unit(k)}<input type="number" data-stat="${k}"><small></small></label>`).join('');
  $('#statsInputs').onchange=e=>{
    const el=e.target,k=el.dataset.stat;
    setPanel(game,config,k,Number(el.value));
    el.value=fmt(game.stats[k]);
    unlock(game);
    updateView();
  };
  function tuneXp(clear) {
    const id=+$('#xpId').value;
    if(clear) {
      game.flows.push({week:game.week,id,source:'调试重置',count:-game.xp[id],before:skill(game,id).level,after:0});
      game.xp[id]=0;
    } else give(game,id,1,'调试',true);
    updateView();
  }
  $('#xpAdd').onclick=()=>tuneXp(false);
  $('#xpClear').onclick=()=>tuneXp(true);
  $('#jump').onclick=()=>{
    if (!$('#jumpWeek').reportValidity() || !$('#jumpWeek').value) return;
    changeWeek(+$('#jumpWeek').value);
    feedback('已跳周，之前的剧情未补完。');
  };
  function rewind(redraw) {
    const rng=game.rng;
    game=structuredClone(opening);
    game.stats.精力=Math.min(game.stats.精力,config.cap);
    if (redraw) {
      game.rng=rng;
      opening.rng=rng;
    }
    startWeek(game);
    openApp(-1);
    feedback(redraw?'已回到周初并重抽':'已恢复本周初始进度');
  }
  $('#restore').onclick=()=>rewind(false);
  $('#redraw').onclick=()=>rewind(true);
  function onEvent(fn) {
    return ()=>{
      const e=eventById(game,+$('#eventId').value);
      if (!e) return feedback('找不到该事件 ID');
      feedback('');
      fn(e);
    };
  }
  $('#preview').onclick=onEvent(e=>{
    const seen=new Set();
    function walk(node) {
      if (seen.has(node) || node==='END') return '';
      seen.add(node);
      const lines=book.nodes[node];
      const to=lines.at(-1).to;
      const replies=book.choices.filter(o=>o.node===+node);
      return '<h4>节点 '+node+'</h4>'+lines.map(m=>'<p>'+esc(book.people[m.sender].name+' · '+m.text)+'</p>').join('')+
        (to==='CHOICE'?replies.map(o=>'<b>'+esc(o.id+' '+o.text+' '+quoteAction(game,config,o.id).summary)+'</b>'+walk(o.to)).join(''):walk(to));
    }
    const chain=game.events.filter(t=>pieces(t.pre).includes(String(e.id))).map(t=>t.id);
    $('#eventPreview').innerHTML='<strong>'+esc(eventTitle(e))+'</strong><p>'+esc(excluded(game,e)||'满足开放条件')+'</p>'+
      '<p>前置 '+esc(e.pre||'无')+' → '+e.id+' → 后续 '+(chain.join('、')||'无')+'</p>'+
      (e.schedule?'<p>日程预计 · '+esc(quoteSchedule(game,config,e.id).summary||'无')+'</p>':'')+
      (e.schedule?'':e.chat?walk(e.start):esc(quoteAction(game,config,e.id).summary || '免费'));
  });
  $('#force').onclick=onEvent(e=>{
    if (e.schedule) return feedback('请从桌面底栏安排日程。可先模拟完成其前置。');
    const exists=game.pending.find(p=>p.id===e.id);
    if (!exists) offer(game,e,true);
    if (e.chat) {
      const i=game.pending.findIndex(p=>p.id===e.id);
      const [p]=game.pending.splice(i,1);
      p.manual=false;
      game.pending.unshift(p);
      game.contact=e.chat;
    }
    openApp(e.chat?0:1);
  });
  function simulate(ids) {
    for (const id of ids) {
      if (!done(game,id)) game.completed.push({id,week:game.week,mock:true});
      game.pending=game.pending.filter(p=>p.id!==id);
    }
    unlock(game);
    updateView();
    feedback(ids.length?'已模拟完成 '+ids.join('、'):'该事件没有前置事件');
  }
  $('#simulate').onclick=onEvent(e=>simulate([e.id]));
  $('#simulatePre').onclick=onEvent(e=>simulate(pieces(e.pre).map(Number)));
  window.refreshDebug=()=>{
    $('#liveWeek').textContent=game.week;
    $('#fishState').textContent=Object.entries(game.xp).map(([id,n])=>skillNames[id]+' Lv.'+skill(game,id).level+' · '+n+'经验').join(' · ')+
      '　智慧 '+milestones[rank(game)]+' · '+(game.firstGift?'本周已加赠':'本周未加赠');
    const locked=game.schedule.phase==='playing' || !!game.conversation;
    for (const el of side.querySelectorAll('#force,#simulate,#simulatePre,#xpAdd,#xpClear,[data-stat]')) el.disabled=locked;
    for (const el of side.querySelectorAll('[data-stat]')) {
      const k=el.dataset.stat;
      if (el!==document.activeElement) el.value=fmt(game.stats[k]);
      el.nextElementSibling.textContent=growKeys.includes(k)?milestones[rank(game,k)]+' · '+fmt(game.progress[k])+' 进度':'周初 '+fmt(opening.stats[k]);
      el.title='周初 '+opening.stats[k]+' · 来自测试存档 · 立即生效';
    }
    if (!$('#result').hidden) showResults();
    if (!$('#tune').hidden) for (const el of side.querySelectorAll('[data-bill]')) {
      const bill=previewBill(+el.dataset.bill);
      el.textContent='预览 · '+(bill.summary||'免费')+' '+bill.error;
    }
  };
  tab('live');
}
