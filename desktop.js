const $ = selector => document.querySelector(selector);
const apps = ['Qtalk', '咕噜噜浏览器', '鱼缸', '日历','音乐播放器'];
const planApp = apps.length;
const skills = [['tech','技术'],['book','学业'],['mood','亲密度','肥鱼亲密度'],['bulb','智慧值','肥鱼智慧值'],['smile','心情']];
const menu = $('#launchers');
const panel = $('.window');
const tank = document.createElement('fish-tank');
const tankInfo = $('.tank-info');
const dialog = $('dialog');
const next = $('.advance');
const startButton = $('.start-button');
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
function showMenu(open) {
  menu.hidden = !open;
  startButton.setAttribute('aria-expanded',open);
}
const shortcuts = apps.map((label,n) =>
  `<button class="shortcut" data-app="${n}"><span class="art">${appArt(n)}</span><span>${label}</span></button>`).join('');
$('.apps').innerHTML = shortcuts;
menu.innerHTML = shortcuts;
startButton.onclick = () => showMenu(menu.hidden);
document.addEventListener('click', e => {
  if (!startButton.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || dialog.open || e.target.closest('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (menu.hidden) openApp(-1);
  else showMenu(false);
});

let activeApp=-1, playTimer, noticeTimer;
const debugMode = new URLSearchParams(location.search).get('debug')==='1';
const slot = 'qtalk.v7.'+(debugMode?'test':'normal');
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let overrides = debugMode ? JSON.parse(localStorage.getItem('qtalk.v7.config') ?? '{}') : {};
let config = {...defaults,...overrides};
const music=createMusic(config.bgmVolume);
let saved = JSON.parse(localStorage.getItem(slot));
let game,opening;
// 鱼缸模拟用量。DeepSeek Flash 高峰价每百万 Token 未缓存输入 2 元、输出 8 元，各占一半。
// https://api-docs.deepseek.com/zh-cn/quick_start/pricing/
function weeklyTankUsage() {
  const base=Math.floor(10*1_000_000/((2+8)/2));
  return Array.from({length:term.weeks},()=>base+10_000+Math.floor(Math.random()*90_000));
}
function startGame() {
  $('.notice').hidden=true;
  game=fresh(config);
  game.tankUsage=weeklyTankUsage();
  opening=structuredClone(game);
  game.story='arrival';
  startWeek(game);
}
if (saved) {
  ({game,opening}=saved);
  game.tankUsage??=weeklyTankUsage();
  opening.tankUsage=game.tankUsage;
  // 旧版单独展示笔试反馈，新版交卷后直接选答辩策略。
  if(game.story==='feedback' && game.exams.length===2)game.story='defense';
}
else startGame();
saved=null;
function changeWeek(week) {
  clearTimeout(playTimer);
  $('.notice').hidden=true;
  opening=advance(game,config,week);
  openApp(-1);
}
function restart() {
  startGame();
  openApp(-1);
}
function save() {
  localStorage.setItem(slot,JSON.stringify({version:7,game,opening}));
}
function meterScale(k,value) {
  if(k==='心情') return {full:game.bounds[k][1]};
  const threshold=i=>k==='亲密度'?200*i:config['threshold.'+i];
  const max=milestones.length-1;
  let level=0;
  while(level<max && value>=threshold(level+1)) level++;
  return {level,full:threshold(Math.min(level+1,max))};
}
function meterWidth(k,value) {
  const low=game.bounds[k][0], {full}=meterScale(k,value);
  return Math.min(100,Math.max(0,(value-low)*100/(full-low||1)))+'%';
}
function meterContent(k,value) {
  const {level,full}=meterScale(k,value);
  const grade=milestones[level], next=milestones[level+1];
  const tip=grade?`当前 ${grade} · ${next?next+' 级需要 '+full:'已满级'}`:'心情上限 '+full;
  return `<div class="meter-value"><b>${shown(value)}</b><small> / ${full}</small></div>
    <div class="meter-line" title="${tip}">
      <div class="track"><i style="width:${meterWidth(k,value)}"></i></div>
      ${grade?`<em class="meter-grade" data-level="${level}">${grade}</em>`:''}
    </div>`;
}
function refresh() {
  const v=game.stats;
  document.documentElement.style.setProperty('--motion',config.motion+'ms');
  $('#week').textContent=game.week;
  $('.energy b').textContent=v.精力+'/'+config.cap;
  $('.energy').title='下周恢复至 '+recovery(game,config)+' / '+config.cap;
  $('.cells').innerHTML=Array.from({length:config.cap},(_,i)=>'<i class="'+(i<v.精力?'on':'')+'"></i>').join('');
  $('.stats').hidden=activeApp===3;
  const buffs=$('.buffs');
  buffs.hidden=activeApp===2;
  buffs.innerHTML=`<h3 tabindex="0" aria-describedby="skill-intro"><span class="maid-bow"></span>肥鱼技能${maid()}</h3>
    <div class="skill-tip" role="tooltip" id="skill-intro"><strong>肥鱼技能</strong>肥鱼的技能，可以增加对应日程的属性值获取。</div>`+Object.values(book.helps).map(h=>{
    const a=skill(game,h.id);
    const source=eventById(game,({5001:3014,5002:3012,5003:3013,5004:3061,5005:3062})[h.id]);
    const rates=Object.keys(h.rates).filter(k=>k!=='A技术' && (h.rates[k] || (h.id===5004 && k==='技术' && rank(game)>=3)));
    const r=quoteSchedule(game,config,h.target);
    const tip=(a.next?'还需 '+a.remaining+' 经验 · ':'已满级 · ')+(source?.name??'网页')+' · '+eventById(game,h.target).name+' · '+rates.map(k=>k+' +'+fmt((r.growth[k]-1)*100)+'%').join('、');
    return `<div class="buff ${a.level?'owned':''}" tabindex="0" aria-describedby="skill-${h.id}">
      <div class="skill-tip" role="tooltip" id="skill-${h.id}"><strong>${a.name} · Lv.${a.level}</strong>肥鱼的技能，可以增加对应日程的属性值获取。<small>${esc(tip)}</small></div>
      ${activityBadge(h.target)}<span>${a.name}</span><b>Lv.${a.level}</b><small>${a.next?a.xp+'/'+a.next:'已满级'}</small>
      <div class="skill-meter">${Array.from({length:5},(_,i)=>`<i class="${i<a.level?'lit':''}"></i>`).join('')}</div></div>`;
  }).join('');
  tankInfo.hidden=activeApp!==2;
  if (!tankInfo.hidden) {
    $('.companion h2').textContent=book.people[1001].name;
    $('.companion p').textContent='已陪伴你走过 '+(game.week-1)*7+' 天';
    const usage=game.tankUsage.slice(0,game.week);
    $('[data-usage="week"]').textContent=usage.at(-1).toLocaleString('zh-CN');
    $('[data-usage="term"]').textContent=usage.reduce((sum,n)=>sum+n,0).toLocaleString('zh-CN');
  }
  $('.stats').innerHTML=skills.map(([glyph,k,label=k])=>
    `<div class="stat" data-meter="${k}">${icon(glyph)}<span>${label}</span>${meterContent(k,v[k])}</div>`).join('');
  document.querySelectorAll('.shortcut .art').forEach(el=>{
    const chat=el.parentNode.dataset.app==='0';
    el.dataset.badge=chat ? game.pending.filter(p=>p.unread).length || '' : '';
  });
  const action=game.story==='report'?'学期报告':game.schedule.phase==='complete'?'完成本周结算':game.week<=16?(game.schedule.phase==='planning'?'安排本周日程':'继续本周日程'):(game.week===term.weeks?'重新开局':'结束本周日程');
  next.innerHTML=panel.hidden ? action+icon('next') : icon('back')+'返回桌面';
  save();
  showStory();
  if (debugMode) window.refreshDebug?.();
}
function notice(text) {
  if (!config.tips || !text) return;
  clearTimeout(noticeTimer);
  $('.notice').textContent=text;
  $('.notice').hidden=false;
  noticeTimer=setTimeout(()=>$('.notice').hidden=true,config.stay);
}
function ask(title,note,action,callback) {
  $('#prompt').textContent=title;
  $('dialog p').textContent=note;
  $('dialog .primary').textContent=action;
  dialog.returnValue='';
  dialog.onclose=()=>{ if (dialog.returnValue==='ok') callback(); };
  dialog.showModal();
}
function askRestart() {
  ask('重新开始学期？','本局聊天记录与进度将被新局替换。','从第 1 周开始',restart);
}
next.onclick=()=>{
  if (!panel.hidden) return openApp(-1);
  if(game.conversation) { notice('请先读完本次谈心');return openApp(2); }
  if(game.story) return showStory();
  if (game.week<=16) return continuePlan();

  const left=game.pending.filter(p=>!game.completed.some(r=>r.id===p.id && r.week===game.week));
  const names=left.map(p=>eventById(game,p.id).name);
  const reminder='本周选项将关闭。';
  const info=names.length?'还有 '+names.length+' 项未处理，'+reminder+'\n'+names.join('、'):'本周事件已处理。';
  ask('结束第 '+game.week+' 周？',info+'\n精力 '+game.stats.精力+' → '+recovery(game,config)+' / '+config.cap+'，聊天记录保留。','进入下一周',()=>changeWeek(game.week+1));
};
function actionButton(a,art='') {
  if(a.id===4069 && rank(game)<1) return '';
  const bill=quoteAction(game,config,a.id);
  return `<button class="activity" data-action="${a.id}" ${bill.error?'disabled':''}>
    ${art}${a.id===3062?`<i class="maid-plugin">${maid('coin')}</i>`:''}<strong>${esc(a.text ?? a.name)}</strong>
    ${bill.summary?`<small>${bill.summary.split(' · ').map(part=>{
      const key=Object.keys(statIcons).find(k=>part.startsWith(k));
      return `<span title="${esc(part)}" aria-label="${esc(part)}">${key?icon(statIcons[key])+esc(part.slice(key.length).replace('进度','')):esc(part)}</span>`;
    }).join('')}</small>`:''}
    ${bill.error?'<small class="deficit">'+esc(bill.error)+'</small>':''}</button>`;
}
function contacts() {
  return [...new Set([...game.pending.filter(p=>p.chat).map(p=>p.chat),...Object.keys(game.history).map(Number)])];
}
function deliverMessage(p) {
  playOne(game,p);
  sound(book.people[game.history[p.chat].at(-1).sender].role==='Player'?'send':'receive');
  if (greetingIds.includes(p.id) && done(game,p.id)) {
    const unlocked=available(game).find(e=>pieces(e.pre).includes(String(p.id)));
    if (unlocked) notice('已解锁「'+unlocked.name+'」，现在可以返回日程。');
  }
}
const portraits={
  1000:'1000-player.png',
  1003:'1003-wang-zihao.png',
  1004:'1004-chaoren-qiang.png',
  1005:'1005-afei.png',
  1006:'1006-leonardo.png',
  1007:'1007-netizen-1.png',
  1008:'1008-netizen-2.png',
  1009:'1009-netizen-3.png',
  1010:'1010-netizen-4.png',
  1011:'1011-captain.png',
};
function portrait(id) {
  if(+id===1001) return `<span class="maid-face">${maid()}</span>`;
  return portraits[id]?`<img class="portrait" src="assets/qtalk/${portraits[id]}" alt="">`:icon(id==1002?'date':'mood');
}
function renderChat() {
  const list=contacts();
  if (game.contact===2001 && !list.includes(2001)) list.unshift(2001);
  if (!list.includes(game.contact)) game.contact=list[0] ?? null;
  const chat=game.contact;
  const missed=isTraining(game)?greetingIds.filter(id=>!done(game,id) && !game.pending.some(t=>t.id===id)):[];
  const reminders=missed.map(id=>`<button data-greet="${id}">和${esc(book.chats[eventById(game,id).chat].name)}打招呼</button>`).join('');
  if (!chat) return `<div class="chat"><nav>${reminders}</nav><div class="empty">本周暂无消息</div></div>`;
  let p=current(game,chat);
  while (config.instant && p && !p.manual && !p.waiting) {
    deliverMessage(p);
    p=current(game,chat);
  }
  if (p) p.unread=false;
  const nav=list.map(id=>{
    const entries=game.pending.filter(t=>t.chat===id);
    const count=entries.filter(t=>t.unread).length;
    const item=book.chats[id];
    const person=Object.keys(book.people).find(key=>book.people[key].name===item.name);
    const label=entries.length?eventById(game,entries[0].id).name:game.history[id]?.at(-1)?.text;
    return `<button data-contact="${id}" class="${chat===id?'selected':''}">
      <i>${portrait(person)}</i><span>${esc(item.name)}
      <small>${esc(label ?? '')}</small></span>${count?'<b>'+count+'</b>':entries[0]?.waiting?'<em>待回</em>':''}</button>`;
  }).join('');
  let lastWeek;
  const lines=(game.history[chat]??[]).map(m=>{
    const stamp=lastWeek!==m.week?'<div class="stamp">第 '+m.week+' 周</div>':'';
    lastWeek=m.week;
    const who=book.people[m.sender];
    return stamp+`<div class="line ${who.role==='Player'?'mine':''}"><i>${portrait(m.sender)}</i><small>${esc(who.name)}</small><p>${esc(m.text)}</p></div>`;
  }).join('');
  let replies='';
  if (p?.manual) replies='<button class="primary" data-begin>开始对话</button>';
  else if (p?.waiting) {
    replies=choicesFor(p).map(o=>actionButton(o)).join('');
  }
  else if (p) {
    const m=book.nodes[p.node][p.pos];
    playTimer=setTimeout(()=>{
      deliverMessage(p);
      updateView();
    },config['delay.'+p.node+'.'+m.seq]/config.speed);
  }
  const item=book.chats[chat];
  const back=game.week<=16?'<button data-plan-open>'+(p?.position?'日程 '+p.position+'/5':'返回日程')+' ›</button> ':'';
  return `<div class="chat"><nav>${nav}${reminders}</nav><article>
    <div class="thread-title">${back}${esc(item.name)} <small>${item.kind} · ${p?esc(eventById(game,p.id).name):'暂无新消息'}</small></div>
    <div class="thread">${lines}${p&&!p.manual&&!p.waiting?'<small class="typing">正在输入…</small>':''}</div>
    ${replies?'<div class="replies">'+replies+'</div>':''}</article></div>`;
}
function browserPage() {
  const cards=game.pending.filter(p=>!p.chat).map(p=>{
    const e=eventById(game,p.id);
    const aid=book.rewards[e.id]?.id;
    const art=aid?sceneThumb(book.helps[aid].target):`<div class="community">${portrait(1001)}${portrait(1006)}${portrait(1011)}</div>`;
    return `<article><small>${e.id===3023?'社区邀请 · 本周限定':e.trigger+' · 第 '+e.lo+'–'+e.hi+' 周'}</small>${actionButton(e,art)}</article>`;
  });
  if (done(game,3023) && game.week===2) cards.push('<article><strong>已加入 Bot 交流群</strong><small>下周留意 Qtalk 群消息</small></article>');
  return `<label class="search">${icon('search')}<input placeholder="搜索校园资讯和课程" type="search"></label>
    <div class="stories">${cards.join('')}</div><p ${cards.length?'hidden':''}>${cards.length?'没有找到相关内容':'本周暂无活动，去 Qtalk 看看吧。'}</p>`;
}
function renderApp() {
  const content=$('.content');
  if (activeApp===0) {
    const y=$('.chat nav')?.scrollTop ?? 0;
    content.innerHTML=renderChat();
    if ($('.thread')) {
      $('.thread').scrollTop=$('.thread').scrollHeight;
      $('.chat nav').scrollTop=y;
    }
  }
  if (activeApp===1) {
    const search=$('.search input')?.value ?? '';
    content.innerHTML=browserPage();
    const input=$('.search input');
    input.value=search;
    input.oninput=()=>{
      const items=[...document.querySelectorAll('.stories article')];
      const query=input.value.trim().toLowerCase();
      for(const item of items) {
        const labels=Array.from(item.querySelectorAll('[title]'),el=>el.title);
        item.hidden=![item.textContent,...labels].join(' ').toLowerCase().includes(query);
      }
      $('.content p').hidden=items.some(item=>!item.hidden);
    };
    input.oninput();
  }
  if (activeApp===2) {
    if(!tank.isConnected) content.replaceChildren(tank);
    renderTalk();
  }
  if (activeApp===3) content.innerHTML=calendarPage();
  if (activeApp===4) music.mount(content);
  if (activeApp===planApp) content.innerHTML=showingSlot() || game.schedule.phase==='complete' ? performancePage() : planner();
}
function updateView() {
  clearTimeout(playTimer);
  if (game.schedule.phase==='next') {
    runSchedule(game,config);
    return continuePlan();
  }
  if (!panel.hidden) renderApp();
  refresh();
  if (!game.story && activeApp===planApp && showingSlot()) playPerformance();
}
function openApp(index) {
  if (game.schedule.phase==='playing' && (index===0 || index===1)) {
    notice('请先完成当前日程，再处理其他事件。');
    return;
  }
  if(game.conversation?.replay) index=2;
  if (index!==activeApp) $('.content').replaceChildren();
  activeApp=index;
  panel.hidden=index<0;
  if (index>=0) $('h1').innerHTML=icon(['mood','search','smile','date','music','date'][index])+(index===planApp?'周日程':apps[index]);
  updateView();
}
$('#desktop').addEventListener('click',e=>{
  const button=e.target.closest('button');
  if (!button) return;
  const data=button.dataset;
  if ('talk' in data) {
    if(game.conversation) return renderTalk();
    beginTalk(game);
    return openApp(2);
  } else if ('nextLine' in data) {
    const source=tank.getBoundingClientRect();
    const end=nextLine(game,config);
    if(end?.replay) {closeSchedule(game,config);return updateView();}
    updateView();
    if(end) eventRewards(source,end.before);
    return;
  } else if ('app' in data) {
    openApp(+data.app);
  } else if ('planOpen' in data) {
    openApp(planApp);
  } else if ('greet' in data) {
    resumeGreeting(game,+data.greet);
    openApp(0);
  } else if ('contact' in data || 'fishChat' in data) {
    game.contact='fishChat' in data ? 2001 : +data.contact;
    openApp(0);
  } else if ('restart' in data) askRestart();
  else if ('begin' in data) {
    current(game,game.contact).manual=false;
    updateView();
  } else if ('action' in data) {
    const id=+data.action;
    const opt=book.choices.find(o=>o.id===id);
    const p=opt?current(game,game.contact):game.pending.find(t=>!t.chat && t.id===id);
    const source=button.getBoundingClientRect();
    function settle() {
      const before={...game.stats};
      const bill=act(game,config,p,opt);
      if (!bill) return;
      if(opt) sound("send");
      updateView();
      eventRewards(source,before);
      notice(bill.summary || (id===3023?'已加入 Bot 交流群':''));
    }
    if (opt) settle();
    else ask(eventById(game,id).name,quoteAction(game,config,id).summary || '无需消耗资源。',id===3023?'加入群聊':'确认参加',settle);
  } else calendarClick(data);
});
$('.close').onclick = () => openApp(-1);
function updateClock() {
  const now = new Date();
  $('.clock').innerHTML = now.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false})+
    '<br>'+now.toLocaleDateString('zh-CN');
}
updateClock();
setInterval(updateClock,15000);
function renderTalk() {
  const c=game.conversation;
  const blocked=talkBlock(game);
  const button=$('[data-talk]');
  button.disabled=!!blocked && !c;
  button.textContent=c?'继续谈心':blocked || '与肥鱼谈心 · 2 精力';
  tank.inert=!!c;
  $('[data-fish-chat]').disabled=!!c?.replay;
  $('.talk-lines')?.remove();
  if(!c) return;
  if(tank.line) tank.line.textContent="";
  const topic=book.topics.find(t=>t.id===c.id);
  const [speaker,line]=topic.lines[c.index];
  tank.insertAdjacentHTML('afterend',`<button class="talk-lines" data-next-line>
    <small>${c.replay?'学期补播':topic.stage?'阶段谈心':'日常谈心'}　${c.index+1} / ${topic.lines.length}</small>
    <b>${esc(speaker)}</b>${esc(line)}<span>${c.index+1===topic.lines.length?'读完':'继续'} ›</span></button>`);
}
const nextChapter={
  midIntro:'mid',finalIntro:'written',
  news:'group',group:'friend',pause:'friend',friend:'scores',
  scores:'panels',panels:'decision',decision:'ending'
};
const tactics=['稳扎稳打','调整状态','放手一搏'];
function showStory(){
  clearTimeout(openingTimer);
  let box=document.querySelector('#chapter');
  if(!box){
    box=document.createElement('dialog');
    box.id='chapter';
    document.body.append(box);
    box.oncancel=e=>{if(game.story!=='report')e.preventDefault();};
    box.onclick=storyClick;
  }
  const phase=game.story;
  if(!phase){box.close();box.remove();return;}
  if(openingPages.includes(phase))return showOpening(box,phase);
  const ending=endings[game.ending-3051];
  box.dataset.page=phase;
  if(examPages.includes(phase))return showExam(box,phase);
  if(phase in nextChapter)return showTermScene(box,phase,ending);
  if(phase==='ending')return showEnding(box,ending);
  if(phase==='thanks')return showThanks(box);
  if(phase==='report')return showReport(box,ending);
}
async function storyClick(e){
  const bubble=e.target.closest('.thought');
  if(bubble){bubble.classList.add('complete');return;}
  const button=e.target.closest('button');
  if(!button)return;
  const d=button.dataset,phase=game.story;

  if('skip' in d)return revealOpening('install');
  if(phase==='install')return installFish(button.closest('dialog'));
  if('storyClose' in d){
    openApp(-1);
    return $('#chapter').close();
  }
  if('newTerm' in d){
    $('#chapter').close();
    askRestart();
    dialog.addEventListener('close',()=>{if(dialog.returnValue!=='ok')showStory();},{once:true});
    return;
  }
  if('openReport' in d||'backThanks' in d){
    game.story='openReport' in d?'report':'thanks';
    save();
    return showStory();
  }
  if(phase==='report'){
    if('jumpWeek' in d)e.stopPropagation();
    return reportClick(button);
  }
  if(phase==='ending' && 'turn' in d && ('finishEnding' in d || button.closest('[data-scene="messages"]'))){
    await holdBeforeBlack(button);
    if(!button.isConnected)return;
  }
  if(phase==='ending' && 'turn' in d && !('finishEnding' in d)){
    game.endingStep=(game.endingStep??0)+1;
    save();
    return showStory();
  }
  if('strategy' in d){
    const index=examStages.indexOf(phase);
    game.exams??=[];
    game.exams[index]=assess(index,game.examState,+d.strategy);
    game.story=phase==='written'?'defense':'feedback';
  }else if('turn' in d){
    if(phase==='feedback') game.story=game.exams.length===1?null:'vacation';
    else if(phase==='ending'||phase==='vacation')game.story=null;
    else game.story=nextChapter[phase];
    if(game.story==='scores') game.exams.forEach(r=>r.revealed=true);
    if(game.story==='decision')game.ending=endingFor(game.final.ss);
    if(!game.story){
      game.storyDone??={};
      game.storyDone[game.week]=true;
      opening=closeSchedule(game,config)??opening;
      game.examState=null;
      return openApp(3);
    }
  }else return;
  updateView();
}

if(game.story) openApp(openingPages.includes(game.story)?-1:3);
else if (game.conversation) openApp(2);
else if (showingSlot() || game.schedule.phase==='complete') continuePlan();
else updateView();

if(!saved && localStorage.getItem(slot.replace('v7','v6')) && !localStorage.getItem(slot+'.intro')){
  notice('技能等级从新局开始，旧版存档已保留。');
  localStorage.setItem(slot+'.intro','1');
}