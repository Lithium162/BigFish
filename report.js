// 报告只读本局记录。第 16 周休闲格仅在周记中展示。
const reportTabs=['学期总览','每周成长','人际关系','肥鱼技能','考试与结局','逐周记录'];
const reportColors=['#286de3','#00a18c','#f39a35','#9b73d3','#dd6279','#5784a5','#c68756'];
const reportSum=(rows,value)=>rows.reduce((sum,row)=>sum+value(row),0);

function reportOverview(weeks,slots){
  const groups=Object.entries(Object.groupBy(slots,r=>r.id)).sort((a,b)=>b[1].length-a[1].length);
  let offset=0;
  const arcs=groups.map(([,list],i)=>{
    const share=list.length*100/slots.length;
    const arc=`<circle cx="60" cy="60" r="48" pathLength="100" stroke="${reportColors[i%reportColors.length]}" stroke-dasharray="${share} ${100-share}" stroke-dashoffset="${-offset}"/>`;
    offset+=share;
    return arc;
  });
  const metrics=[['排入日程',slots.length+' 格'],['精力支出',reportSum(weeks,w=>w.energy)],['鱼缸谈心',game.talks.filter(t=>!t.replay).length+' 次'],['Token 用量',tokenUsage(game)]];
  return `<div class="report-metrics">${metrics.map(([label,value])=>`<div>${label}<b>${value}</b></div>`).join('')}</div>
    <div class="report-pair">
      <section><h3>前 15 周 · 日程分配</h3><div class="report-allocation">
        <div class="report-donut"><svg viewBox="0 0 120 120" fill="none" stroke-width="17">${arcs.join('')}</svg><b>${slots.length} 格</b></div>
        <div>${groups.map(([id,list],i)=>`<div><i style="background:${reportColors[i%reportColors.length]}"></i>${esc(eventById(game,+id).name)} <b>${list.length}</b></div>`).join('')}</div>
      </div><small>跳过 ${slots.filter(r=>r.reason).length} 格　·　第 16 周休闲另计</small></section>
      <section><h3>学期末 · 最终属性</h3>${['学业','技术','亲密度','智慧值'].map((k,i)=>{
        const value=game.final.progress[k]??game.final.stats[k];
        return `<div class="report-meter">${k}　${milestones[rank(game.final,k)]}<b>${fmt(game.final.stats[k])} 分</b><div><i style="width:${value/12}%;background:${reportColors[i]}"></i></div></div>`;
      }).join('')}<small>进度条按段位进度绘制，满格为 1200。</small></section>
    </div>`;
}

function weeklyGraph(weeks,key){
  const values=weeks.map(w=>key==='精力'?w.energy:key==='Token'?tokenUsage(game,w.week):key==='谈心'?w.talks.filter(t=>!t.replay).length:(w.progress[key]??w.end[key]));
  const top=growKeys.includes(key)||key==='亲密度'?1200:key==='心情'?100:Math.max(1,...values);
  const points=values.map((v,i)=>[32+i*910/Math.max(1,values.length-1),226-v*190/top]);
  return `<section><h3>第 1 至 15 周 · ${key}${growKeys.includes(key)?'进度':key==='精力'?'支出':key==='Token'?' 用量':key==='谈心'?'次数':'点数'}</h3>
    <div class="metric-picks">${['学业','技术','亲密度','智慧值','心情','精力','谈心','Token'].map(k=>`<button data-metric="${k}" aria-pressed="${key===k}">${k}</button>`).join('')}</div>
    <svg class="report-graph" viewBox="0 0 980 268">
      ${[36,83.5,131,178.5,226].map(y=>`<path d="M15 ${y}h950" stroke="#dae5f0"/>`).join('')}
      <polyline fill="none" stroke="#246fe5" stroke-width="4" pathLength="1" points="${points.join(' ')}"/>
      ${points.map(([x,y],i)=>`<g><circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#246fe5" stroke-width="4"/>
        <text x="${x}" y="${y-14}">${fmt(values[i])}</text><text x="${x}" y="254">${weeks[i].week} 周</text></g>`).join('')}
    </svg><small>成长与心情取每周结束时的值，谈心次数不含补播。点下方周次查看详细记录。</small>
    ${weekButtons(weeks)}</section>`;
}

function socialGraph(selected){
  const messages=Object.values(game.history).flat().sort((a,b)=>a.week-b.week);
  const incoming=messages.filter(m=>![1000,1002].includes(m.sender));
  const people=Object.entries(Object.groupBy(incoming,m=>m.sender)).sort((a,b)=>b[1].length-a[1].length);
  if(!people.length)return '<section><h3>人际关系</h3>本局没有收到其他人的 Qtalk 消息。</section>';
  const id=selected??people[0][0];
  const list=people.find(([n])=>n===id)[1];
  const recent=list.at(-1);
  const nodes=people.map(([n,items],i)=>{
    const a=i*2*Math.PI/people.length-Math.PI/2;
    return {n,x:50+37*Math.cos(a),y:50+36*Math.sin(a),count:items.length};
  });
  return `<div class="report-pair"><section class="relation-map">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">${nodes.map(p=>`<line x1="50" y1="50" x2="${p.x}" y2="${p.y}" stroke="${id===p.n?'#2672e7':'#a8c4e9'}" stroke-width="${.35+1.4*p.count/nodes[0].count}"/>`).join('')}</svg>
    <div class="relation-me">${portrait(1000)}我</div>
    ${nodes.map(p=>`<button data-person="${p.n}" style="left:${p.x}%;top:${p.y}%" aria-pressed="${id===p.n}">${portrait(p.n)}${esc(book.people[p.n].name)}</button>`).join('')}
    </section><section class="relation-list"><h3>Qtalk · ${people.length} 位联系人</h3>
      <small>连线粗细表示收到的消息条数，含群聊，不含系统提醒。点击头像查看。</small>
      <h4>${esc(book.people[id].name)}　·　${list.length} 条</h4>
      <div class="relation-quote"><small>第 ${recent.week} 周 · 消息摘录</small>${esc(recent.text)}</div>
      ${Object.entries(Object.groupBy(list,m=>m.week)).map(([week,items])=>`<button data-record="${week}">第 ${week} 周<span>${items.length} 条 ›</span></button>`).join('')}
    </section></div>`;
}

function skillReport(slots){
  const paid=slots.filter(r=>!r.reason);
  return `<section class="skill-report">${growthChart()}
    <h3>实际贡献 · 前 15 周</h3><div class="report-metrics">${['学业','技术','智慧值','心情'].map(k=>
      `<div>${k}${k==='心情'?'点数':'进度'}<b>${fmt(reportSum(paid,r=>r.help[k]))}</b>基础净变化 ${fmt(reportSum(paid,r=>r.baseActual[k]))}</div>`).join('')}</div>
    <small>上方大字为肥鱼额外贡献，已扣除溢出。点击曲线下方周次查看技能经验和每格贡献。</small></section>`;
}

function examReport(){
  const ss=game.final.ss;
  const reason=ss.亲密度?(ss.技术?(ss.学业?'三项均达到 SS，你开始探索独立的数字生命。':'亲密度和技术达到 SS，学业未达 SS，你加入了社区维护。'):'亲密度达到 SS，技术未达 SS，你选择保留她的记忆。'):
    (ss.技术?'亲密度未达 SS，技术达到 SS，你换用了官方助手。':'亲密度与技术都未达 SS，你回到了自己的日常。');
  return `<section class="exam-recap"><h3>三场考核</h3><table><thead><tr><th>科目</th><th>考前准备</th><th>策略</th><th>临场发挥</th><th>评级</th></tr></thead>
    <tbody>${game.exams.map((r,i)=>{
      const prep=game.log.find(l=>l.event===(i?3031:3030)&&l.option);
      const reply=book.choices.find(o=>o.id===prep?.option);
      return `<tr><th>${examNames[i]}</th><td>${esc(reply?.text??'未回复')}</td><td>${tactics[r.choice]}</td><td>${r.step?(r.step>0?'升一档':'降一档')+' · 成功率 '+fmt(r.probability*100)+'%':'进度 '+signedBonus(r.bonus)}</td><td>${r.grade}</td></tr>`;
    }).join('')}</tbody></table>
    <h3>结局 · ${endings[game.ending-3051]}</h3>
    <div>${reason}</div><p>学业进度 ${fmt(game.final.progress.学业)}　·　技术进度 ${fmt(game.final.progress.技术)}　·　亲密度 ${fmt(game.final.stats.亲密度)} 点</p>
    <small>三项分别在 1000 时达到 SS。结局按第 15 周结束时的状态判定，考试评级独立计算。</small></section>`;
}

function weekButtons(weeks){
  return `<div class="week-picks">${weeks.map(w=>`<button data-record="${w.week}">${w.week===16?'16 · 休闲':w.week}</button>`).join('')}</div>`;
}
function showReport(box,title){
  box.className='semester-report';
  box.innerHTML=`<div class="report-bar"><b>本局数据报告</b><span>${title}</span>
    <button data-back-thanks>返回致谢</button><button data-story-close>返回桌面</button></div>
    <nav>${reportTabs.map((name,i)=>`<button data-report-tab="${i}">${name}</button>`).join('')}</nav>
    <div class="report-body"></div>`;
  reportPage(0);
  if(!box.open)box.showModal();
}
function reportPage(index,detail){
  const weeks=game.weeks.filter(w=>w.week<=15);
  const slots=weeks.flatMap(w=>w.results);
  const views=[()=>reportOverview(weeks,slots),()=>weeklyGraph(weeks,detail??'学业'),()=>socialGraph(detail),
    ()=>skillReport(slots),examReport,()=>weekButtons(game.weeks)+'<div class="receipts">'+weekHistory()+'</div>'];
  document.querySelectorAll('[data-report-tab]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.reportTab===index));
  const body=$('.report-body');
  body.innerHTML=views[index]();
  body.scrollTop=0;
  if(index===5){
    const week=detail??game.weeks.at(-1).week;
    body.querySelectorAll('[data-week]').forEach(el=>el.hidden=+el.dataset.week!==+week);
    body.querySelector(`[data-record="${week}"]`).setAttribute('aria-pressed','true');
  }
}
function reportClick(button){
  const d=button.dataset;
  if(d.reportTab)reportPage(+d.reportTab);
  if(d.metric)reportPage(1,d.metric);
  if(d.person)reportPage(2,d.person);
  if(d.record||d.jumpWeek){
    reportPage(5,d.record||d.jumpWeek);
    if(d.jumpWeek){$('.report-body [data-week]:not([hidden]) .xp-history').open=true;}
  }
}
