function createMusic(volume) {
  const audio=new Audio();
  const page=document.createElement('section');
  page.className='radio';
  audio.mount=content=>{
    if(!page.isConnected) content.replaceChildren(page);
  };
  if(!bgmFiles.length) {
    page.textContent='媒体文件夹暂无音乐';
    return audio;
  }
  const tracks=bgmFiles.map(file=>{
    const parts=file.replace(/\.[^.]+$/,'').split(' - ');
    const artist=parts.length>1?parts.shift():'';
    return {artist,title:parts.join(' - ').replace(/\s*\(Instrumental.*\)$/i,'')};
  });
  page.innerHTML=`<div class="radio-deck">
    <div class="record"><img src="assets/maid-coin.png" alt=""></div>
    <strong></strong><small></small>
    <div class="radio-time"><span></span><progress max="1"></progress><span></span></div>
    <div class="radio-buttons">
      <button class="repeat"></button>
      <button class="toggle"></button>
      <button class="skip" aria-label="下一首">${icon('nextSong')}</button>
    </div>
    <label>${icon('volume')}<input type="range" aria-label="音乐音量" min="0" max="100"><output></output></label>
  </div><div class="radio-list"><h2>${icon('music')} 肥鱼歌单 <small>${tracks.length} 首</small></h2>
    ${tracks.map(({title,artist},i)=>`<button data-track="${i}"><b>${String(i+1).padStart(2,'0')}</b>
      <span>${esc(title)}<small>${esc(artist)}</small></span>${icon('music')}</button>`).join('')}
  </div>`;
  const find=s=>page.querySelector(s);
  let index=0;
  audio.volume=volume/100;
  audio.src='媒体/'+encodeURIComponent(bgmFiles[0]);
  function sync(){
    const {artist,title}=tracks[index];
    find('strong').textContent=title;
    find('small').textContent=audio.error?'无法播放，请切换歌曲':artist;
    page.classList.toggle('playing',!audio.paused);
    find('.toggle').innerHTML=icon(audio.paused?'startMusic':'pause');
    find('.toggle').setAttribute('aria-label',audio.paused?'播放':'暂停');
    find('.repeat').innerHTML=icon('repeat')+(audio.loop?'单曲循环':'列表循环');
    find('input').value=Math.round(audio.volume*100);
    find('output').value=find('input').value+'%';
    page.querySelectorAll('[data-track]').forEach((row,i)=>row.setAttribute('aria-current',i===index));
  }
  function play(){
    audio.play().catch(sync);
  }
  function select(i){
    index=i;
    audio.src='媒体/'+encodeURIComponent(bgmFiles[i]);
    sync();
    play();
  }
  const nextTrack=()=>select((index+1)%tracks.length);
  const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
  function tick(){
    const length=audio.duration||0;
    find('progress').value=length?audio.currentTime/length:0;
    find('.radio-time span').textContent=clock(audio.currentTime);
    find('.radio-time span:last-child').textContent=clock(length);
  }
  find('.toggle').onclick=()=>audio.paused?play():audio.pause();
  find('.skip').onclick=nextTrack;
  find('.repeat').onclick=()=>{audio.loop=!audio.loop;sync();};
  find('input').oninput=e=>audio.volume=e.target.value/100;
  page.querySelectorAll('[data-track]').forEach((row,i)=>row.onclick=()=>select(i));
  audio.onended=nextTrack;
  audio.ontimeupdate=audio.ondurationchange=tick;
  audio.onplay=audio.onpause=audio.onvolumechange=audio.onerror=sync;
  sync();
  tick();
  // 首次用户操作后启动，后续切换窗口不干预播放或暂停。
  function start(){
    document.removeEventListener('click',start,true);
    document.removeEventListener('keydown',start,true);
    play();
  }
  document.addEventListener('click',start,true);
  document.addEventListener('keydown',start,true);
  return audio;
}
