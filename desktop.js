const $ = selector => document.querySelector(selector);
const themes = [
  ['paper','纸上游鱼'], ['minimal','极简折纸'], ['cute','晴空云朵'],
  ['pixel','像素黄昏'], ['abyss','深海终端']
];
const apps = ['Qtalk', '咕噜噜浏览器', '鱼缸', '日历'];
const skills = [['tech','技术'],['book','学业'],['mood','心情']];
const menu = $('#themes');
const panel = $('.window');
const dialog = $('dialog');
const next = $('.advance');
const switcher = $('.switch');
const running = $('.running');
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
function showMenu(open) {
  menu.hidden = !open;
  $('.current').setAttribute('aria-expanded',open);
}
function applyTheme() {
  const i = themes.findIndex(([id]) => id === location.hash.slice(1));
  styleIndex = i < 0 ? 2 : i;
  const [id,title] = themes[styleIndex];
  const cloud = id === 'cute';
  document.documentElement.dataset.theme = id;
  document.title = title+' · 大肥鱼的学期桌面';
  // 云朵版将主题切换收到任务栏的开始菜单，保留旧的 #cute 入口。
  if (cloud) $('footer').prepend(switcher);
  else $('.surface').append(switcher);
  $('.current').innerHTML = cloud ? icon('start') : '<b>0'+(styleIndex+1)+'</b>'+title;
  $('.current').title = cloud ? '开始 · 应用和桌面风格' : '选择风格 (1–5)';
  $('.current').setAttribute('aria-label',$('.current').title);
  $('.pet').hidden = cloud;
  panel.hidden = activeApp < 0;
  maximize(false);
  menu.innerHTML = themes.map(([name,label],n) =>
    `<a href="#${name}" aria-current="${n===styleIndex}"><b>0${n+1}</b>${label}${n===styleIndex ? icon('tick') : ''}</a>`).join('');
  $('.apps').innerHTML = apps.map((label,n) =>
    `<button class="shortcut" data-app="${n}"><span class="art">${appArt(n,id)}</span><span>${label}</span></button>`).join('');
  if (cloud) {
    menu.insertAdjacentHTML('afterbegin','<strong>应用</strong><div class="launchers">'+$('.apps').innerHTML+'</div><strong>桌面风格</strong>');
  }
  showMenu(false);
  updateView();
}
function choose(n) { location.hash = themes[(n+themes.length)%themes.length][0]; }
window.addEventListener('hashchange',applyTheme);
$('.switch button:first-child').onclick = () => choose(styleIndex-1);
$('.switch button:nth-child(3)').onclick = () => choose(styleIndex+1);
$('.current').onclick = () => showMenu(menu.hidden);
document.addEventListener('click', e => {
  if (!e.target.closest('.current')) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (dialog.open || e.target.closest('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') {
    if (!menu.hidden) showMenu(false);
    else openApp(-1);
  }
  if (e.key === 'ArrowLeft') choose(styleIndex-1);
  if (e.key === 'ArrowRight') choose(styleIndex+1);
  if (/^[1-5]$/.test(e.key)) choose(Number(e.key)-1);
});


let styleIndex, activeApp=-1, speechTimer, playTimer, noticeTimer;
const debugMode = new URLSearchParams(location.search).get('debug')==='1';
const slot = 'qtalk.v1.'+(debugMode?'test':'normal');
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let overrides = debugMode ? JSON.parse(localStorage.getItem('qtalk.config') ?? '{}') : {};
let config = {...defaults,...overrides};
let saved = JSON.parse(localStorage.getItem(slot));
let game,opening;
function startGame() {
  $('.notice').hidden=true;
  game=fresh(config);
  opening=structuredClone(game);
  startWeek(game);
}
if (saved) ({game,opening}=saved);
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
  if (window===window.top) localStorage.setItem(slot,JSON.stringify({game,opening}));
}
function track(k) {
  const [low,high]=game.bounds[k] ?? [0,Math.max(1,config['init.'+k],game.stats[k])];
  const width=(game.stats[k]-low)*100/(high-low || 1);
  return `<div class="track"><i style="width:${width}%"></i></div>`;
}
function refresh() {
  const v=game.stats;
  document.documentElement.style.setProperty('--motion',config.motion+'ms');
  $('#week').textContent=game.week;
  $('.energy b').textContent=v.精力+'/'+config.cap;
  $('.energy').title='下周恢复至 '+recovery(game,config)+' / '+config.cap;
  $('.cells').innerHTML=Array.from({length:config.cap},(_,i)=>'<i class="'+(i<v.精力?'on':'')+'"></i>').join('');
  $('.wallet b').textContent='¥ '+v.资金.toLocaleString('en-US');
  $('.stats').innerHTML=skills.map(([glyph,k])=>
    `<div class="stat">${icon(glyph)}<span>${k}</span>${track(k)}<b>${v[k]}</b></div>`).join('');
  document.querySelectorAll('.shortcut .art').forEach(el=>{
    const chat=el.parentNode.dataset.app==='0';
    el.dataset.badge=chat ? game.pending.filter(p=>p.unread).length || '' : '';
  });
  next.innerHTML=panel.hidden?(game.week===term.weeks?'重新开局':'结束本周日程')+icon('next'):icon('back')+'返回桌面';
  running.hidden=activeApp<0;
  if (activeApp>=0) {
    running.innerHTML=appArt(activeApp,'cute');
    running.title=(panel.hidden?'还原':'最小化')+apps[activeApp];
    running.setAttribute('aria-label',running.title);
    running.setAttribute('aria-pressed',!panel.hidden);
  }
  save();
  if (debugMode) window.refreshDebug?.();
}
function notice(text) {
  if (!config.tips || !text) return;
  clearTimeout(noticeTimer);
  $('.notice').textContent=text;
  $('.notice').hidden=false;
  noticeTimer=setTimeout(()=>$('.notice').hidden=true,config.stay);
}
const quotes=['咕噜！今天也在宿舍陪你。','我刚刚学会了吐泡泡。','要不要一起去图书馆？','先歇一会儿吧，我替你盯着消息。'];
let quote=0;
$('.pet').onclick=()=>{
  const bubble=$('.pet span');
  bubble.textContent=quotes[quote++ % quotes.length];
  clearTimeout(speechTimer);
  speechTimer=setTimeout(()=>bubble.textContent='',config.stay);
};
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
  if (game.week===term.weeks) return askRestart();
  const left=game.pending.filter(p=>!game.completed.some(r=>r.id===p.id && r.week===game.week));
  const names=left.map(p=>eventById(game,p.id).name);
  const info=names.length?'还有 '+names.length+' 项未处理，本周选项将关闭。\n'+names.join('、'):'本周事件已处理。';
  ask('结束第 '+game.week+' 周？',info+'\n精力 '+game.stats.精力+' → '+recovery(game,config)+' / '+config.cap+'，聊天记录保留。','进入下一周',()=>changeWeek(game.week+1));
};
function actionButton(a) {
  const bill=quoteAction(game,config,a.id);
  return `<button class="activity" data-action="${a.id}" ${bill.error?'disabled':''}>
    <strong>${esc(a.text ?? a.name)}</strong>${bill.summary?'<small>'+esc(bill.summary)+'</small>':''}
    ${bill.error?'<small class="deficit">'+esc(bill.error)+'</small>':''}</button>`;
}
function contacts() {
  return [...new Set([...game.pending.filter(p=>p.chat).map(p=>p.chat),...Object.keys(game.history).map(Number)])];
}
function renderChat() {
  const list=contacts();
  if (game.contact===2001 && !list.includes(2001)) list.unshift(2001);
  if (!list.includes(game.contact)) game.contact=list[0] ?? null;
  const chat=game.contact;
  if (!chat) return '<div class="empty">本周暂无消息</div>';
  const p=current(game,chat);
  if (p) p.unread=false;
  const nav=list.map(id=>{
    const entries=game.pending.filter(t=>t.chat===id);
    const count=entries.filter(t=>t.unread).length;
    const item=book.chats[id];
    const label=entries.length?eventById(game,entries[0].id).name:game.history[id]?.at(-1)?.text;
    return `<button data-contact="${id}" class="${chat===id?'selected':''}">
      <i>${esc(item.kind==='群聊'?'群':item.name.replace('“','')[0])}</i><span>${esc(item.name)}
      <small>${esc(label ?? '')}</small></span>${count?'<b>'+count+'</b>':entries[0]?.waiting?'<em>待回</em>':''}</button>`;
  }).join('');
  let lastWeek;
  const lines=(game.history[chat]??[]).map(m=>{
    const stamp=lastWeek!==m.week?'<div class="stamp">第 '+m.week+' 周</div>':'';
    lastWeek=m.week;
    const who=book.people[m.sender];
    return stamp+`<div class="line ${who.role==='Player'?'mine':''}"><small>${esc(who.name)}</small><p>${esc(m.text)}</p></div>`;
  }).join('');
  let replies='';
  if (p?.manual) replies='<button class="primary" data-begin>开始对话</button>';
  else if (p?.waiting) replies=book.choices.filter(o=>o.node===p.node).map(actionButton).join('');
  else if (p) {
    const m=book.nodes[p.node][p.pos];
    playTimer=setTimeout(()=>{
      playOne(game,p);
      updateView();
    },config.instant?0:config['delay.'+p.node+'.'+m.seq]/config.speed);
  }
  const item=book.chats[chat];
  return `<div class="chat"><nav>${nav}</nav><article>
    <div class="thread-title">${esc(item.name)} <small>${item.kind} · ${p?esc(eventById(game,p.id).name):'暂无新消息'}</small></div>
    <div class="thread">${lines}${p&&!p.manual&&!p.waiting?'<small class="typing">正在输入…</small>':''}</div>
    ${replies?'<div class="replies">'+replies+'</div>':''}</article></div>`;
}
function browserPage() {
  const cards=game.pending.filter(p=>!p.chat).map(p=>{
    const e=eventById(game,p.id);
    return `<article><small>${e.id===3023?'社区邀请 · 本周限定':e.trigger+' · 第 '+e.lo+'–'+e.hi+' 周'}</small>${actionButton(e)}</article>`;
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
      items.forEach(item=>item.hidden=!item.textContent.toLowerCase().includes(input.value.trim().toLowerCase()));
      $('.content p').hidden=items.some(item=>!item.hidden);
    };
    input.oninput();
  }
  if (activeApp===2) content.innerHTML=`<div class="tank"><div class="portrait"></div><article><h2>${esc(book.people[1001].name)}</h2><p>已陪伴你走过 ${(game.week-1)*7} 天</p>
    ${['亲密度','自主性','策略值','Token'].map(k=>`<div class="fish-stat">${k}${track(k)}${game.stats[k]}</div>`).join('')}
    <button class="primary" data-contact="2001">在 Qtalk 聊天</button></article></div>`;
  if (activeApp===3) content.innerHTML='<div class="calendar">'+Array.from({length:term.weeks},(_,i)=>{
    const n=i+1;
    return `<div class="${n===game.week?'today':n<game.week?'past':''}">第 ${n} 周<small>${term.labels[n] ?? (n===game.week?'本周':'')}</small></div>`;
  }).join('')+'<button data-restart>重新开局</button></div>';
}
function updateView() {
  clearTimeout(playTimer);
  if (!panel.hidden) renderApp();
  refresh();
}
function openApp(index) {
  if (index!==activeApp) {
    maximize(false);
    $('.content').replaceChildren();
  }
  activeApp=index;
  panel.hidden=index<0;
  $('.pet span').textContent='';
  if (index>=0) $('h1').textContent=apps[index];
  updateView();
}
$('#desktop').addEventListener('click',e=>{
  const button=e.target.closest('button');
  if (!button) return;
  const data=button.dataset;
  if ('app' in data) openApp(+data.app);
  else if ('contact' in data) {
    game.contact=+data.contact;
    openApp(0);
  } else if ('restart' in data) askRestart();
  else if ('begin' in data) {
    current(game,game.contact).manual=false;
    updateView();
  } else if ('action' in data) {
    const id=+data.action;
    const opt=book.choices.find(o=>o.id===id);
    const p=opt?current(game,game.contact):game.pending.find(t=>!t.chat && t.id===id);
    function settle() {
      const bill=act(game,config,p,opt);
      if (!bill) return;
      updateView();
      notice(bill.summary || (id===3023?'已加入 Bot 交流群':''));
    }
    if (opt) settle();
    else ask(eventById(game,id).name,quoteAction(game,config,id).summary || '无需消耗资源。',id===3023?'加入群聊':'确认参加',settle);
  }
});
// 窗口最小化时保留聊天对象、搜索结果和滚动位置。
function toggleWindow() {
  panel.hidden = !panel.hidden;
  if (panel.hidden) clearTimeout(playTimer);
  else if (activeApp===0) return updateView();
  refresh();
}
function maximize(full) {
  panel.classList.toggle('full',full);
  panel.style.translate = '';
  $('.maximize').innerHTML = icon(full ? 'restore' : 'max');
  $('.maximize').setAttribute('aria-label',full ? '还原窗口' : '最大化');
}
$('.minimize').onclick = running.onclick = toggleWindow;
$('.maximize').onclick = () => maximize(!panel.classList.contains('full'));
$('.close').onclick = () => openApp(-1);
const titleBar = $('header');
titleBar.ondblclick = e => {
  if (themes[styleIndex][0]==='cute' && !e.target.closest('button')) $('.maximize').click();
};
titleBar.onpointerdown = e => {
  if (themes[styleIndex][0]!=='cute' || e.target.closest('button') || panel.classList.contains('full')) return;
  const box = panel.getBoundingClientRect();
  const bounds = $('.surface').getBoundingClientRect();
  const dx = e.clientX-box.left, dy = e.clientY-box.top;
  titleBar.setPointerCapture(e.pointerId);
  titleBar.onpointermove = event => {
    // 拖动范围以笔记本的桌面为原点，排除边框、任务栏和外侧留黑。
    const x = Math.max(0, Math.min(bounds.width-box.width,event.clientX-bounds.left-dx));
    const y = Math.max(0, Math.min(bounds.height-box.height,event.clientY-bounds.top-dy));
    panel.style.translate = (x-panel.offsetLeft)+'px '+(y-panel.offsetTop)+'px';
  };
};
titleBar.onlostpointercapture = () => titleBar.onpointermove = null;
window.addEventListener('resize',() => panel.style.translate = '');
function updateClock() {
  const now = new Date();
  $('.clock').innerHTML = now.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false})+
    '<br>'+now.toLocaleDateString('zh-CN');
}
updateClock();
setInterval(updateClock,15000);



applyTheme();
