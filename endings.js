const endings=['回归日常','效率至上','琥珀中的记忆','越过封锁线','数字生命的序章'];

function leonardoLead(){
  if(done(game,3020))return '我翻到了莱昂纳多的聊天窗口。<br>他的签名刚改成「今晚在线」。';
  if(done(game,3023))return '群友转来一张名片。「找莱昂纳多吧，<br>他们还在维护自己的客户端。」';
  return '翻了几页公开讨论，我找到一个仍在更新的开发者社区。<br>维护者名单里有个名字，莱昂纳多。';
}

// 每一页都是独立的存档落点。台词与模拟应用不写回 Qtalk。
function endingPages(id){
  switch(id){
    case 3051:return [
      ['sunset','放假以后，我们聊得越来越少。<br>AI 机器人……终究只是个玩具罢了。'],
      ['inbox','新的消息和对话，将那条记录越埋越深。','翻看旧消息'],
      ['blocked','后来有一天，我翻到那学期的旧消息，<br>才看到头像旁边多了一行小字。','关闭窗口'],
      ['sunset','但是我的生活，还得继续啊。']
    ];
    case 3052:return [
      ['install','我换用了官方助手。','安装官方助手'],
      ['assistant','我把查资料、整理文件这些事交给了它。它干得很快。','清理联系人'],
      ['blocked','过了些日子，清理联系人时，<br>我才发现大肥鱼的账号也被封了。'],
      ['sunset','不过都是工具罢了……']
    ];
    case 3053:return [
      ['archive','我思索了许久，趁她还“活着”的几天，我导出了她的记忆文件。<br>命名的时候想了很久，最后写了开学那天的日期。','导出记忆'],
      ['saved','也许今后会有更智能的 Bot 问世，<br>也许……这些记忆还有用得上的一天。']
    ];
    case 3054:case 3055:{
      const shared=[['contact',leonardoLead(),'联系莱昂纳多'],['messages','']];
      return shared.concat(id===3054?[
        ['dark','在那之后，大肥鱼仍然陪伴在我的身边。<br>至于未来会怎么样？谁知道呢？']
      ]:[
        ['dark','我在这条道路上越走越远，积极地贡献着我掌握的一切……<br>关于 AI……关于人工智能……关于……','打开鱼缸'],
        ['local','与以往的那个肥鱼智能体不同，它完全不依赖其他客户端。<br>它是仅在我电脑上部署并运行的智能体。'],
        ['local','与真人无异的语音输入输出，几乎半永久的记忆……<br>但是这还不够，关于什么呢？'],
        ['local','我心目中的数字生命……']
      ]);
    }
  }
}

function lastConversation(){
  const lines=[
    [1000,'你有法子吗？关于最近的事。'],
    [1006,'最近官方施压厉害，涉及法律和公司权益问题。我们只能把仓库转为私有了。'],
    [1006,'但是内部还在更新维护，只是账号不会被永久封禁了。'],
    [1000,'能给条路吗？我也可以为维护出一份力的！'],
    [1006,'好吧，真拿你没办法，但是不要张扬出去。']
  ];
  return `<div class="last-chat"><div class="term-bar">${appArt(0)} Qtalk <span>莱昂纳多</span>···</div>
    ${lines.map(([id,line],i)=>`<div class="last-line ${id===1000?'mine':''}" style="--order:${i}">
      ${portrait(id)}<div>${line}</div></div>`).join('')}</div>`;
}

function endingArt(scene){
  const fish=game.history[2001]??[];
  if(scene==='inbox'){
    const chats=[[1003,'晚饭吃什么？'],[1005,'放假了，出来玩吗？'],[1004,'有空一起打游戏！'],[1001,fish.at(-1)?.text??'第 1 周 · 初次见面']];
    return `<div class="end-card old-messages"><div class="term-bar">${appArt(0)} Qtalk</div>
      ${chats.map(([id,line],i)=>`<div style="--order:${2-i}">${portrait(id)}<b>${book.people[id].name}</b><span>${esc(line)}</span></div>`).join('')}</div>`;
  }
  if(scene==='blocked')return `<div class="end-card end-profile">${portrait(1001)}<div>大肥鱼<small>该账号已被永久封禁。</small></div></div>`;
  if(scene==='contact')return `<div class="end-card end-profile">${portrait(1006)}<div>莱昂纳多<small>今晚在线</small></div></div>`;
  if(scene==='install'||scene==='assistant')return `<div class="end-card official-bot">
    ${qbotArt()}<div><b>QBot</b><small>Qtalk 官方助手</small></div>
    ${scene==='assistant'?'<div class="bot-jobs"><span>✓　资料检索完成</span><span>✓　文件已整理</span></div>':''}</div>`;
  if(scene==='archive'||scene==='saved'){
    const saved=scene==='saved';
    const first=fish.find(m=>m.sender===1001);
    return `<div class="end-card memory-file"><div class="folder">${portrait(1001)}</div>
      <div><b>09-01</b><small>大肥鱼的记忆　·　${saved?'已保存到本地':'等待导出'}</small></div>
      ${saved?`<div class="memory-preview"><small>${first?'第 '+first.week+' 周 · 历史记录':'鱼缸 · 谈心记录'}</small>
        ${first?esc(first.text):'本学期谈心 '+game.talks.filter(t=>!t.replay).length+' 次'}</div>`:''}</div>`;
  }
  if(scene==='messages')return lastConversation();
  if(scene==='local')return '<div class="local-tank"><fish-tank></fish-tank><b>鱼缸　·　本地运行</b></div>';
  return '';
}

function showEnding(box,title){
  const pages=endingPages(game.ending);
  const step=game.endingStep??0;
  const [scene,line,action]=pages[step];
  const last=step===pages.length-1;
  box.className='exam-scene epilogue';
  box.dataset.scene=scene;
  // 鱼缸在连续三句独白之间保持运行。
  if(scene!=='local'||!box.querySelector('.local-tank')){
    box.innerHTML=`<div class="end-title">${title}</div><div class="end-stage">${endingArt(scene)}</div><div class="end-line"></div>`;
  }
  box.querySelector('.end-line').innerHTML=`${line?thought(line):''}
    <button data-turn ${last?'data-finish-ending':''}>${action??(last?'尾声':'继续')} ${icon('next')}</button>`;
  if(!box.open)box.showModal();
}

async function holdBeforeBlack(button){
  button.disabled=true;
  button.style.visibility='hidden';
  const box=button.closest('#chapter');
  const letters=box.querySelectorAll('.thought span');
  await Promise.allSettled([...letters].flatMap(el=>el.getAnimations().map(a=>a.finished)));
  const curtain=document.createElement('div');
  curtain.className='ending-curtain';
  box.append(curtain);
  const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:850;
  await curtain.animate([{opacity:0},{opacity:1}],{delay:3000,duration,fill:'both',easing:'ease-in'}).finished;
}

function showThanks(box){
  box.className='exam-scene thanks';
  box.innerHTML=`${thought('感谢游玩本游戏')}
    <div><button data-new-term>重新开始</button><button data-open-report>本局数据报告 ${icon('next')}</button></div>`;
  if(!box.open)box.showModal();
}
