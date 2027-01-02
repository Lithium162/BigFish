// 只合成短促的交互提示，和背景音乐分开控制。
const sound=(()=>{
  const cues={
    button:[740,360,.054,.045],
    receive:[1140,840,.17,.066]
  };
  let ctx;
  const last={};
  function unlock(){
    ctx??=new AudioContext();
    if(ctx.state==='suspended') ctx.resume();
  }
  document.addEventListener('keydown',unlock,true);
  document.addEventListener('click',e=>{
    unlock();
    if(e.target.closest('button:enabled')) play('button');
  },true);
  function bubbles(t){
    const count=4+Math.floor(Math.random()*5);
    for(let i=0;i<count;i++){
      if(i) t+=.024+Math.random()*.064;
      const pitch=340+Math.random()*360;
      tone(t,pitch,pitch*2.25,.105+Math.random()*.055,.09+Math.random()*.035,'sine',.31);
    }
  }
  function play(key){
    if(!ctx) return;
    const t=ctx.currentTime;
    if(t-last[key]<.07) return; // 调试快进时合并同一批消息
    last[key]=t;
    if(key==='reward') return bubbles(t);
    if(key==='send'){
      tone(t,470,890,.085,.075,'sine',.45);
      tone(t+.058,790,1490,.13,.064,'sine',.35);
      return;
    }
    tone(t,...cues[key],key==='button'?'triangle':'sine',.72);
  }
  function tone(t,from,to,length,volume,type,sweep){
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=type;
    osc.frequency.setValueAtTime(from,t);
    osc.frequency.exponentialRampToValueAtTime(to,t+length*sweep);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(volume,t+.007);
    gain.gain.exponentialRampToValueAtTime(.0001,t+length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t+length);
  }
  return play;
})();

function updateMeter(row,k,value) {
  row.querySelector('.meter-value').remove();
  row.querySelector('.meter-line').remove();
  row.insertAdjacentHTML('beforeend',meterContent(k,value));
}
const rewardFlight=800;
function eventRewards(source,before) {
  const after={...game.stats};
  const changed=attributes.filter(k=>before[k]!==after[k]);
  if(!changed.length) return;
  for(const k of changed){
    const row=$(`[data-meter="${k}"]`);
    updateMeter(row,k,before[k]);
  }
  flyRewards(source,changed,rewardFlight);
  setTimeout(()=>rewardImpact(changed,before,after),rewardFlight);
}
function rewardImpact(changed,before,after) {
  sound('reward');
  for(const k of changed) {
    if(game.stats[k]!==after[k] || $('.stats').hidden) continue;
    const row=$(`[data-meter="${k}"]`);
    updateMeter(row,k,after[k]);
    const fill=row.querySelector('.track i');
    const frames=[{width:meterWidth(k,before[k])}];
    if(meterScale(k,after[k]).level>meterScale(k,before[k]).level){
      frames.push({width:'100%',offset:.46});
      row.querySelector('.meter-grade').animate([{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:420});
    }
    frames.push({width:fill.style.width});
    fill.animate(frames,{duration:360,easing:'ease-out'});
    row.classList.add('stat-hit');
    const pop=document.createElement('strong');
    pop.className='stat-pop';
    pop.textContent=signed(after[k]-before[k]);
    row.append(pop);
    pop.onanimationend=()=>{pop.remove();row.classList.remove('stat-hit');};
  }
}
function flyRewards(source,changed,duration) {
  const particles=[];
  const x=source.left+source.width*.55,y=source.top+source.height*.55;
  for(const k of changed){
    const row=$(`[data-meter="${k}"]`);
    const dest=row.querySelector('.track i').getBoundingClientRect();
    const tone=getComputedStyle(row).getPropertyValue('--tone');
    for(let i=0;i<8;i++){
      const p=document.createElement('i');
      p.className='stat-particle';
      p.innerHTML=icon(statIcons[k]);
      p.style.color=tone;
      document.body.append(p);
      const a=i*Math.PI/4, radius=Math.max(135,Math.min(300,source.height))*(.18+Math.random()*.24);
      const at=(dx,dy,size)=>`translate(${dx}px,${dy}px) translate(-50%,-50%) scale(${size})`;
      const animation=p.animate([
        {transform:at(x,y,.25),opacity:0},
        {transform:at(x+radius*Math.cos(a),y+radius*Math.sin(a),1.15),opacity:1,offset:.21},
        {transform:at((x+dest.right)/2+radius*Math.cos(a)*.6,(y+dest.top)/2-radius,.95),opacity:1,offset:.66},
        {transform:at(dest.right,dest.top,.45),opacity:.7}
      ],{delay:i*duration*.024,duration:duration*.83,easing:'cubic-bezier(.52,.08,.84,.34)',fill:'backwards'});
      animation.onfinish=()=>p.remove();
      particles.push(animation);
    }
  }
  return particles;
}
