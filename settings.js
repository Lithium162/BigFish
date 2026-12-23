// 单一参数表。空格取试玩值，表格提供的 0 与调优方案里的 0 均有效。
const term = {weeks:17, labels:{1:'返校',8:'期中检测',15:'期末答辩',16:'变故',17:'学期结算'}};
const resources = ['精力','资金','Token'];
const attributes = ['心情','学业','技术','亲密度','策略值','自主性'];
const keys = [...resources,...attributes];
const unit = k => ({资金:'元',Token:'枚'}[k] ?? '点');
const initialValues = {精力:8,资金:1280,Token:92,心情:60,学业:20,技术:20,亲密度:0,策略值:25,自主性:12};
const trial = {
  3012:[1,0,{学业:5}], 3013:[1,0,{心情:5}], 3014:[1,0,{技术:5}],
  4013:[1,0,{技术:4,心情:1}], 4014:[2,0,{技术:9}],
  4016:[2,30,{心情:12}], 4018:[1,0,{学业:6}], 4019:[2,0,{学业:9}],
  4021:[2,0,{心情:10}], 4022:[1,0,{心情:4}],
  4024:[1,0,{策略值:3}], 4025:[1,0,{亲密度:3}],
  4027:[2,0,{技术:4,自主性:4}], 4028:[1,0,{技术:2,策略值:2}],
  4030:[3,0,{技术:12}], 4031:[3,0,{技术:14,心情:-2}],
  4033:[2,0,{心情:6,学业:3}], 4035:[2,60,{心情:15}], 4036:[1,0,{心情:4}],
  4053:[1,35,{心情:8}]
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
    field(launchGroup,'max.'+k,k+'上限',100,'点','下局');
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
const eventTitle = e => e.id+' '+e.name;
for (const e of book.events) {
  const item = eventTitle(e);
  for (const [prop,label,unit,opts] of [
    ['lo','起始周','周',weekRange],['hi','结束周','周',weekRange],
    ['repeat','可重复','开关'],['trigger','触发方式','方式',{list:['固定','随机','主动']}],
    ['weight','权重','份',{step:'any'}],['pre','前置事件','ID'],['condition','前置条件','表达式']
  ]) field(planGroup,e.id+'.'+prop,label,e[prop] ?? 1,unit,'下局',{...opts,item,source:e[prop]==null?'试玩':e.loc});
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
for (const a of [...book.events.filter(e=>!e.chat),...book.choices]) {
  const item = a.name ? eventTitle(a) : a.id+' '+a.text+' · '+(owner.has(a.node)?eventTitle(owner.get(a.node)):'节点 '+a.node);
  const [energy,money,gain] = trial[a.id] ?? [0,0,{}];
  function actionField(prop,label,base,v,unit,min=0) {
    field(actionGroup,a.id+'.'+prop,label,v ?? base,unit,'下次执行',{item,min,source:v==null?'试玩':a.loc});
  }
  actionField('require','选择条件','',a.chat===null?null:a.condition,'表达式');
  for (const k of resources) actionField('cost.'+k,k+'消耗',({精力:energy,资金:money})[k] ?? 0,a.cost[k],unit(k));
  for (const k of keys) actionField('gain.'+k,k+'变化',gain[k] ?? 0,a.gain[k],unit(k),-1000000);
}
field(displayGroup,'speed','播放倍率',1,'倍','下一条',{step:'any',min:0.05});
field(displayGroup,'instant','即时显示',false,'开关','下一条');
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
