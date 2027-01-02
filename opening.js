const openingPages=['arrival','trend','install'];
function openingArt(){
  return `<svg class="opening-art" viewBox="0 0 1280 720" role="img" aria-label="开学日，从窗外的晴空到养鱼热搜，再到宿舍的电脑">
  <defs>
    <clipPath id="sky-cut"><path id="sky-frame" d="M0 0H633L563 313 0 349Z"/></clipPath>
    <clipPath id="news-cut"><path id="news-frame" d="M0 363L563 327 742 720H0Z"/></clipPath>
    <clipPath id="desk-cut"><path id="desk-frame" d="M648 0H1280V720H758L577 320Z"/></clipPath>
  </defs>
  <g clip-path="url(#sky-cut)" class="shot sky-shot">
    <image href="assets/opening/sky.webp" x="-6" y="-4" width="650" height="364" preserveAspectRatio="xMidYMid slice"/>
    <foreignObject x="132" y="33" width="302" height="84">
      ${thought('新学期又开始了')}
    </foreignObject>
    <use href="#sky-frame" class="panel-outline"/>
  </g>
  <g clip-path="url(#news-cut)" class="shot news-shot">
    <image href="assets/opening/news.webp" x="-25" y="308" width="775" height="423" preserveAspectRatio="xMidYMid slice"/>
    <foreignObject x="99" y="591" width="540" height="127">
      ${thought('最近网上开始流行“养鱼”<br>似乎是一种很有趣的 AI 智能体呢')}
    </foreignObject>
    <use href="#news-frame" class="panel-outline"/>
  </g>
  <g clip-path="url(#desk-cut)" class="shot desk-shot">
    <image href="assets/opening/desk.webp" x="568" y="0" width="722" height="722" preserveAspectRatio="xMidYMid slice"/>
    <foreignObject x="714" y="30" width="524" height="132">
      ${thought('我也学着安装一个吧，<br>不知道这学期未来会是怎么样呢？')}
    </foreignObject>
    <use href="#desk-frame" class="panel-outline"/>
  </g>
  </svg>`;
}

let openingTimer;
function showOpening(box,phase){
  const still=!config.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!box.open){
    box.dataset.page=phase;
    box.className='prologue';
    box.innerHTML=openingArt()+
      '<button data-skip>跳过动画 »</button><button data-turn>安装大肥鱼</button>';
    box.classList.toggle('still',still);
    box.showModal();
  }
  box.dataset.page=phase;
  if(phase==='install'){
    box.querySelector('[data-turn]').focus({preventScroll:true});
  }else{
    const stay=phase==='arrival'?1700:3500;
    openingTimer=setTimeout(()=>revealOpening(still?'install':openingPages[openingPages.indexOf(phase)+1]),still?0:stay);
  }
}
function revealOpening(page){
  clearTimeout(openingTimer);
  game.story=page;
  save();
  showStory();
}
async function installFish(box){
  box.querySelector('[data-turn]').disabled=true;
  if(!box.classList.contains('still')){
    // 先盖黑分镜，再从中线向上下露出原尺寸的桌面。
    const shutter=document.createElement('div');
    shutter.className='power-on';
    box.append(shutter);
    await shutter.animate([{opacity:0},{opacity:1}],{duration:550,easing:'ease-in'}).finished;
    box.classList.add('entering');
    await Promise.all(shutter.getAnimations({subtree:true}).map(a=>a.finished));
  }
  game.story=null;
  openApp(-1);
}
