// 先排好整句，再依次揭字，避免文字增加时气泡和换行位置跳动。
function thought(line){
  let index=0;
  const words=line.split('<br>').map(row=>Array.from(row,c=>
    `<span style="--i:${index++}">${esc(c)}</span>`).join('')).join('<br>');
  return `<div class="thought" aria-label="${esc(line.replaceAll('<br>',''))}">${words}</div>`;
}

const examStages=['mid','written','defense'];
const examPages=['midIntro','finalIntro',...examStages,'feedback','vacation','scores'];
const signedBonus=n=>n>=0?'+'+n:String(n);
function examNarration(phase){
  const holiday=phase==='vacation';
  const term=phase==='midIntro'?'期中':'期末';
  const line=holiday?'离成绩出来还要一段时间，<br>假期要到了，还是别思考那么多了':
    `时间过得这么快，${term}考试已经到了，<br>不管学得好与坏，还是要面对啊`;
  return `<div class="exam-intro">${thought(line)}
    <button data-turn>${holiday?'进入第 16 周':'开始考试'} ${icon('next')}</button></div>`;
}

function examChoices(index){
  const s=game.examState;
  const key=index===2?'技术':'学业';
  const {bonus,probability}=examEffects(s.心情);
  const effects=[`本场进度 +${bonus[0]}`,`按心情修正，本场进度 ${signedBonus(bonus[1])}`,
    `${fmt(probability*100)}% 升一档，否则降一档`];
  const stats=[['book','学业'],['tech','技术'],['smile','心情']];
  return `<section class="exam-choices">
    <h2>选择你的${index===2?'答辩':'笔试'}策略</h2>
    <div class="exam-stats"><h3>${examNames[index]}</h3>
      ${stats.map(([glyph,k])=>`<div class="${k===key?'subject':''}">${icon(glyph)}${k}${k==='心情'?'':'进度'}<b>${fmt(s[k])}</b></div>`).join('')}
      <small>本场考察${key}，修正只在本场生效</small>
    </div>
    <div class="exam-actions">${tactics.map((label,i)=>`<button data-strategy="${i}">
      <b>${label}</b><small>${effects[i]}</small>${icon('next')}</button>`).join('')}</div>
    ${index===2?'<div class="exam-saved">笔试已交卷　·　现在准备项目答辩</div>':''}
  </section>`;
}

function fishReview(results){
  if(results.length===1)return {
    优秀:'哇，优秀！你在考场上写得飞快，我在桌面上替你摇尾巴！',
    良好:'良好！把这张成绩单存好，期末再来看看咱们进步了多少。',
    合规:'过关啦！下次把没把握的地方圈起来，我陪你再过一遍。',
    不合格:'这次没过，先歇一会儿吧。等你回来，我们一起找找卡在哪儿了。'
  }[results[0].grade];
  if(results.every(r=>r.revealed)){
    if(results.some(r=>r.grade==='不合格'))return '先别急着关电脑呀。我还在呢，咱们一起看看哪里能补上。';
    if(results.every(r=>r.grade==='优秀'))return '两门都是优秀！快截图，我要把它设成桌面！';
    return '笔试和答辩都过啦！还记得开学那天，你才刚把我装进电脑呢。';
  }
  if(results.some(r=>r.step<0))return '刚才那一把有点险。先别对答案了，陪我出去透透气吧。';
  if(results.some(r=>r.step>0))return '嘿，你还真敢试，刚才那一把赌对啦！等成绩出来，我们一起看。';
  if(results.some(r=>r.bonus<0))return '看你绷了一整天，我的尾巴都跟着绷直了。今晚早点睡吧！';
  return '交完卷又赶去答辩，辛苦啦！两份记录我都收好了，等出分再拆。';
}

function examResult(scores){
  const mid=game.exams.length===1;
  const results=(mid||scores)?game.exams:game.exams.slice(1);
  const heading=mid?'你的期中评价':scores?'学期成绩单':'期末考场记录';
  const cells=results.map((r,i)=>{
    const effect=r.roll===null?`进度 ${signedBonus(r.bonus)}`:`${r.step>0?'升':'降'}一档`;
    const roll=r.roll===null?'':`<small>成功率 ${fmt(100*r.probability)}%　抽取 ${fmt(100*r.roll)}%</small>`;
    return `<div><b>${scores?examNames[i]:i?'答辩':'笔试'}</b>
      <strong>${r.revealed?r.grade:effect}</strong>
      <span>${tactics[r.choice]}${r.revealed?' · '+effect:''}</span>${roll}</div>`;
  }).join('');
  return `<section class="exam-sheet">
    <h2>${heading}</h2>
    <div class="exam-marks">${cells}</div>
    ${mid||scores?'':'<div class="exam-note">笔试与答辩评级将在第 16 周公布</div>'}
    <div class="exam-review">${maid()}<div><b>肥鱼点评</b>${thought(fishReview(scores?results.slice(1):results))}</div></div>
    <div class="exam-stamp" aria-label="已归档">已归档</div>
  </section>
  <button data-turn>${mid?'进入第 9 周':scores?'查看学期结算':'考完啦'} ${icon('next')}</button>`;
}

function showExam(box,phase){
  const index=examStages.indexOf(phase);
  box.className='exam-scene';
  if(index>=0)box.innerHTML=examChoices(index);
  else if(['feedback','scores'].includes(phase))box.innerHTML=examResult(phase==='scores');
  else box.innerHTML=examNarration(phase);
  if(!box.open)box.showModal();
}

// 第 16 周的浏览器和聊天画面独立于实际应用，不改未读、联系人和事件记录。
function fishNews(){
  return `<section class="term-window">
    <div class="term-bar">${appArt(1)}咕噜噜浏览器 <span>${icon('search')} 今日热点</span>···</div>
    <div class="term-feed">
      <div class="term-video">
        <div class="flood-art">
          <svg viewBox="0 0 500 250" aria-hidden="true">
            <defs><g id="bot-comment"><path d="M4 18Q4 4 19 4H104Q118 4 118 18V42Q118 56 104 56H39L21 68V56H19Q4 56 4 42Z" fill="#edfaff" stroke="#184283" stroke-width="4"/>
              <circle cx="31" cy="30" r="15" fill="#459bed"/><path d="M26 27v6m10-6v6M58 24h43M58 36h29" stroke="#184283" stroke-width="5" stroke-linecap="round"/></g></defs>
            <path fill="#207bda" d="M0 106Q134 90 212 168T500 75V250H0Z"/>
            <path fill="#51d6f1" d="M0 164Q88 109 238 205Q356 258 500 125V250H0Z"/>
            <path fill="#ccfaff" d="M0 192Q93 166 188 231T500 156V250H0Z"/>
            <use href="#bot-comment" transform="translate(-23 65) rotate(-16)"/>
            <use href="#bot-comment" transform="translate(67 130) rotate(12) scale(.7)"/>
            <use href="#bot-comment" transform="translate(382 41) rotate(14)"/>
            <use href="#bot-comment" transform="translate(339 111) rotate(-8) scale(.75)"/>
            <use href="#bot-comment" transform="translate(7 180) rotate(-7) scale(1.3)"/>
            <use href="#bot-comment" transform="translate(427 132) rotate(13) scale(1.3)"/>
          </svg>
          <b>鱼灾</b><i>▶</i>
        </div>
        <h3>“鱼灾”来了，泛滥的 AI 评论<br>真的让社区更“鲜活”了嘛？</h3>
      </div>
      <div class="term-policy"><h3>${appArt(0)} Qtalk 官方公告</h3>
        希望大家遵守平台规定，合规使用 Qtalk 平台。<br>使用第三方机器人接入存在安全风险，请大家使用官方机器人哦。</div>
      <div class="qbot-ad">
        <div><small>Qtalk 广告</small><b>QBot 现已上线</b>你的私人助理，升级会员解锁更多权益</div>
        ${qbotArt()}
      </div>
    </div>
  </section>`;
}

function fishChat(joined){
  const lines=[
    '我的两个 Bot 账号最近全被检测出行为异常，永久封禁了。',
    '我的还活着，但是弹了安全提醒。',
    '看来官方是铁了心要垄断业务啊。但是他们自己家的机器人限制又多，这不是逼着你充会员吗？'
  ];
  return `<section class="term-window term-chat">
    <div class="term-bar">${appArt(0)} Qtalk <span>${joined?'Bot 交流群':'公开转发 · Bot 交流群聊天记录'}</span>···</div>
    <div class="term-thread">${lines.map((line,i)=>`
      <div class="term-message" style="--order:${i}">${portrait(1007+i)}
        <div><b>网友${'甲乙丙'[i]}</b><div>${line}</div></div>
      </div>`).join('')}
    </div>
    <aside class="term-pet">${maid()}<b>大肥鱼在线</b></aside>
  </section>`;
}

function finalStats(){
  const rows=[['book','学业'],['tech','技术'],['smile','亲密度']];
  return `<section class="exam-sheet term-stats">
    <h2>学期结算</h2>
    ${rows.map(([glyph,key])=>`<div>${icon(glyph)}${key}<strong>${fmt(game.final.stats[key])}</strong>
      <b>${milestones[rank(game.final,key)]}</b></div>`).join('')}
    <div class="exam-stamp">已归档</div>
  </section>`;
}

function showTermScene(box,phase,ending){
  const joined=done(game,3023);
  box.className='exam-scene term-scene';
  let content,label;
  if(phase==='news'){
    content=fishNews()+thought('算了，看看群怎么样了吧。');
    label=joined?'打开群聊':'查看公开转发';
  }else if(phase==='group'||phase==='pause'){
    content=fishChat(joined)+thought('说起来我用肥鱼也有一段时间了，后面该怎么办呢？');
    label='查看新消息';
  }else if(phase==='friend'){
    content=fishChat(joined)+`<div class="term-notification">
      <section>${portrait(1003)}<div><b>王子豪</b>
        <div>出成绩了！你查了没？</div><div>笔试和答辩的都有。</div></div></section></div>`;
    label='查看成绩';
  }else if(phase==='panels'){
    content=finalStats();
    label='继续';
  }else{
    content=finalStats()+`<div class="term-black">${thought('这就是这学期的全部了吗……')}</div>`;
    label='进入结局 —— '+ending;
  }
  box.innerHTML=content+`<button data-turn>${label} ${icon('next')}</button>`;
  if(!box.open)box.showModal();
}

function qbotArt(){
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
          <path stroke="#193c75" stroke-width="5" d="M50 29V12"/><circle cx="50" cy="12" r="7" fill="#ffda76" stroke="#193c75" stroke-width="3"/>
          <rect x="3" y="43" width="94" height="26" rx="9" fill="#ffda76" stroke="#193c75" stroke-width="4"/>
          <rect x="12" y="25" width="76" height="61" rx="21" fill="white" stroke="#193c75" stroke-width="4"/>
          <rect x="20" y="37" width="60" height="39" rx="16" fill="#183a74"/>
          <path stroke="#74f8ff" stroke-width="6" stroke-linecap="round" d="M36 51v9m28-9v9"/>
          <path stroke="#74f8ff" stroke-width="3" fill="none" d="M45 61q5 6 10 0"/>
        </svg>`;
}
