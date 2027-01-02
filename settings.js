// 单一参数表。空格取试玩值，表格提供的 0 与调优方案里的 0 均有效。
const term = {weeks:16, labels:{8:'期中',15:'期末',16:'结算'}};
const resources = ['精力'];
const attributes = ['心情','学业','技术','亲密度','智慧值'];
const keys = [...resources,...attributes];
const unit = () => '点';
const initialValues = {精力:6,心情:60,学业:20,技术:20,亲密度:0,智慧值:25};
const trial = {
  3012:[1,{学业:5}], 3013:[1,{心情:5}], 3014:[1,{技术:5}],
  4013:[1,{技术:4,心情:1}], 4014:[2,{技术:9}],
  4016:[2,{心情:12}], 4018:[1,{学业:6}], 4019:[2,{学业:9}],
  4021:[2,{心情:10}], 4022:[1,{心情:4}],
  4024:[1,{智慧值:3}], 4025:[1,{亲密度:3}],
  4027:[2,{技术:4,智慧值:4}], 4028:[1,{技术:2,智慧值:2}],
  4030:[3,{技术:12}], 4031:[3,{技术:14,心情:-2}],
  4033:[2,{心情:6,学业:3}], 4035:[2,{心情:15}], 4036:[1,{心情:4}],
  4053:[1,{心情:8}]
};
const fields = {};
const launchGroup = '开局与每周恢复', planGroup = '日程与抽取', actionGroup = '事件与选项', displayGroup = '对话与表现';
function field(group,key,title,value,unit,when,options={}) {
  fields[key] = {group,key,title,value,unit,when,source:'试玩',min:0,...options};
}
for (const k of keys) {
  field(launchGroup,'init.'+k,'初始'+k,initialValues[k],unit(k),'下局');
  if (attributes.includes(k)) {
    field(launchGroup,'min.'+k,k+'下限',0,'点','下局',{min:-10000});
    field(launchGroup,'max.'+k,k+'上限',k==='心情'?100:1200,'点','下局');
  }
}
field(launchGroup,'cap','精力上限',initialValues.精力,'点','立即',{min:1,max:100});
field(launchGroup,'mode','恢复方式','回满','方式','跨周',{list:['回满','增加','设为']});
field(launchGroup,'recover','恢复数值',4,'点','跨周');
field(planGroup,'seed','随机种子',20261220,'整数','下局',{max:4294967295});
const weekRange = {min:1,max:term.weeks,source:'系统设计'};
field(planGroup,'first','随机起始周',2,'周','下局',weekRange);
field(planGroup,'last','随机结束周',14,'周','下局',weekRange);
field(planGroup,'count','可重复抽取数',1,'个/周','下局',{source:'系统设计'});
field(planGroup,'moodBase','日程标准心情',60,'点','下一格');
field(planGroup,'moodRate','心情每点影响学业、技术',0.65,'%','下一格',{step:'any'});
field(planGroup,'fishDivisor','帮助半效智慧值',50,'点','下一格',{min:1});
field(planGroup,'deepGain','S 深度学习',2,'进度','下一格');
for (let level=1;level<=5;level++) {
  field(planGroup,'skillScale.'+level,'技能 Lv.'+level+' 增益比例',level/5,'倍','下一格',{step:'any',min:0});
}
field(planGroup,'boostMax','SSS 额外增益',1.2,'倍','下一格',{step:'any'});
field(planGroup,'talkMood','谈心心情奖励',5,'点','读完时');
const milestones=['D','C','B','A','S','SS','SSS'];
for (let i=1;i<milestones.length;i++) {
  field(planGroup,'threshold.'+i,milestones[i]+' 段门槛',Math.ceil(1200*i*i/36),'点','下一格',{min:1});
}
for (const h of Object.values(book.helps)) {
  for (const [k,v] of Object.entries(h.rates)) {
    field(planGroup,h.id+'.rate.'+k,k+'帮助系数',v,'倍','下一格',
      {step:'any',item:h.id+' '+h.name,source:'帮助参数'});
  }
}
const eventTitle = e => e.id+' '+(e.schedule?.name ?? e.name);
for (const e of book.events) {
  const item = eventTitle(e);
  for (const [prop,label,unit,opts] of [
    ['lo','起始周','周',weekRange],['hi','结束周','周',weekRange],
    ['repeat','可重复','开关'],['trigger','触发方式','方式',{list:['固定','随机','主动']}],
    ['weight','权重','份',{step:'any'}],['pre','前置事件','ID'],['condition','前置条件','表达式']
  ]) field(planGroup,e.id+'.'+prop,label,e[prop] ?? 1,unit,'下局',{...opts,item,source:e[prop]==null?'试玩':prop==='pre' && e.schedule?e.schedule.loc:e.loc});
}
// 按跳转关系建立索引，允许用事件名查找多层回复。
const owner = new Map();
function indexNode(id,e) {
  if (!book.nodes[id] || owner.has(+id)) return;
  owner.set(+id,e);
  indexNode(book.nodes[id].at(-1).to,e);
  for (const o of book.choices) if (o.node===+id) indexNode(o.to,e);
}
for (const e of book.events) if (e.start) indexNode(e.start,e);
for (const a of [...book.events.filter(e=>!e.chat || e.schedule),...book.choices]) {
  const item = a.name ? eventTitle(a) : a.id+' '+a.text+' · '+(owner.has(a.node)?eventTitle(owner.get(a.node)):'节点 '+a.node);
  const baseAction=a.schedule ?? a;
  const [energy,gain] = trial[a.id] ?? [0,{}];
  function actionField(prop,label,base,v,unit,min=0) {
    field(actionGroup,a.id+'.'+prop,label,v ?? base,unit,'下次执行',{item,min,source:v==null?'试玩':baseAction.loc});
  }
  actionField('require',a.schedule?'日程基础条件':'选择条件','',a.name?null:a.condition,'表达式');
  if (book.rewards[a.id]?.id) actionField('xp','技能经验',1,book.rewards[a.id].count,'点',1);
  actionField('cost.精力','精力消耗',energy,baseAction.cost.精力,'点');
  actionField('cost.Token','Token 用量',0,baseAction.cost.Token,'个');
  for (const k of keys) actionField('gain.'+k,k+'变化',gain[k] ?? 0,baseAction.gain[k],unit(k),-1000000);
}
field(displayGroup,'speed','播放倍率',1,'倍','下一条',{step:'any',min:0.05});
field(displayGroup,'bgmVolume','背景音乐默认音量',10,'%','立即',{max:100});
field(displayGroup,'instant','禁用 Qtalk 输入延迟',false,'开关','立即');
field(displayGroup,'stay','提示气泡停留',3000,'毫秒','下次交互');
field(displayGroup,'motion','过渡时长',180,'毫秒','下次交互');
field(displayGroup,'tips','结算提示',true,'开关','下次交互');
for (const [id,messages] of Object.entries(book.nodes)) {
  for (const m of messages) field(displayGroup,'delay.'+id+'.'+m.seq,'第 '+m.seq+' 条 · '+m.text,m.delay ?? 600,'毫秒','下一条',
    {item:'节点 '+id,source:m.delay==null?'试玩':m.loc});
}
const defaults = Object.fromEntries(Object.values(fields).map(f=>[f.key,f.value]));
function rules(config) {
  return book.events.map(e=>{
    const copy = {...e};
    for (const prop of ['lo','hi','trigger','repeat','weight','pre','condition']) copy[prop] = config[e.id+'.'+prop];
    return copy;
  });
}
