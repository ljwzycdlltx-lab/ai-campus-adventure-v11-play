const names=['AI校园跑酷','校园冒险记','提示词修复'];
const places=['校园跑道','穹顶图书馆','星光实验室'];
const rooms=['classroom','reading','labroom'];
const rules=['自动奔跑，左右换道、向上跳跃、向下滑铲。穿过答案门完成5道知识题，每题10分；终点20分、星币最多15分、每颗心5分。到达终点且至少60分才能解锁下一关。','你将替校园故事中的人物做两次决定。每次负责任的选择得50分，选择会改变后续对话和能力记录。','从素材架点击或拖入模块，调整顺序后可自由改写。五个维度各20分，按实际提交文本评分。'];
const stars=s=>s>=90?3:s>=75?2:s>=60?1:0;
const storageKey='ai-campus-adventure-v11-play:progress:1';
const fresh=()=>({history:[],sound:true,reduce:false});
function load(){try{const current=JSON.parse(localStorage.getItem(storageKey));if(current&&Array.isArray(current.history))return current;
}catch{}return fresh()}
let profile=load(), run=null, game=0, page='home';
const key=(g,l)=>g+'-'+l;
function best(g,l){return profile.history.filter(x=>x.g===g&&x.l===l).reduce((m,x)=>Math.max(m,x.score),0)}
function unlocked(g){for(let l=0;l<9;l++)if(best(g,l)<60)return l;return 9}
function recommendation(){for(let g=0;g<3;g++){const l=unlocked(g);if(best(g,l)<60)return [g,l]}let options=names.flatMap((_,g)=>Array.from({length:10},(_,l)=>[g,l]));return options.sort((a,b)=>best(...a)-best(...b))[0]}
function totals(){let scores=names.flatMap((_,g)=>Array.from({length:10},(_,l)=>best(g,l)));return {stars:scores.reduce((s,v)=>s+stars(v),0),done:scores.filter(s=>s>=60).length}}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(profile))}catch{alert('浏览器未能写入存档，本次成绩仅在当前页面保留。')}}
function shuffled(items){let a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function elapsed(){return run?Math.floor((run.time+(run.tick?Date.now()-run.tick:0))/1000):0}
function context(){let r=run;return {...(r?.g===0?(r.racer?.summary()||r.runner||{}):{}),game_id:r?r.g+1:null,level_id:r?r.l+1:null,current_score:r?.score??null,best_score:r?best(r.g,r.l):null,stars:totals().stars,elapsed_time:elapsed(),wrong_answers:r?.wrong||[],knowledge_tags:r?.tags||[],unlocked_levels:names.map((_,g)=>unlocked(g)+1),original_prompt:r?.original||'',edited_prompt:r?.text||'',score_breakdown:r?.breakdown||[],recommendation:recommendation().map(v=>v+1),completed:totals().done}}
const synonyms={'机器学习':['从例子里学规律','从样本中学习','从数据中学习'],'AI幻觉':['编出不存在','一本正经地胡说','编造文献'],'语音识别':['语音转文字','听写字幕'],'计算机视觉':['识别图片','看懂图片'],'学术诚信':['论文代写','代写论文'],'隐私保护':['同学的手机号','泄露隐私'],'算法公平':['算法偏见','口音歧视'],'生成式AI':['生成式人工智能']};
function retrieve(q){const text=q.toLowerCase();return [...BANK.kb].sort((a,b)=>b.name.length-a.name.length).find(k=>[k.name,...(synonyms[k.name]||[])].some(term=>text.includes(term.toLowerCase())))}
function localAnswer(q){let c=context(),r=run,g=r?.g??game,rec=recommendation(),hit=retrieve(q);if((r?.g===0||(!r&&/跑酷|跳跃|磁铁|换道/.test(q)))){let a=runnerAnswer(q,r);if(a)return a}
 if(/怎么(玩|操作)|规则/.test(q))return r?rules[g]:names.map((v,i)=>v+'：'+rules[i]).join('\n');
 if(/哪一关|推荐/.test(q))return '建议挑战'+names[rec[0]]+'第'+(rec[1]+1)+'关。这一关已经解锁，历史最高 '+best(...rec)+' 分。';
 if(/为什么|错了/.test(q))return r?.wrong.at(-1)||'当前没有记录到错误选择。';
 if(/修改提示词/.test(q)){if(r?.g!==2)return '进入星光实验室后，我可以读取你正在编辑的提示词。';return assess(r.l,r.text).map(d=>d[0]+' '+d[1]+'/20：'+d[2]).join('\n')}
 if(/提示|关卡说明/.test(q)&&r){if(g===0){let k=BANK.kb[BANK.groups[r.l][0]];return k.name+'：'+k.plain+'。例如，'+k.example}if(g===1)return BANK.stories[r.l][10];return '先补充可执行任务，再交代背景：'+BANK.prompts[r.l][4]}
 if(/成绩|总结|薄弱/.test(q))return '已通过 '+c.completed+'/30 关，获得 '+c.stars+'/90 星。'+(r?'本关当前 '+r.score+' 分。':'')+weakness();
 return hit?hit.name+'：'+hit.definition+'。例如，'+hit.example+'。常见误区：'+hit.misconception+'。':'本地知识库暂未命中。可以问“机器学习是什么”，或询问本关规则。'}
function weakness(){const counts={};for(const x of profile.history)for(const k of x.misses||[])counts[k]=(counts[k]||0)+1;return Object.keys(counts).length?'建议先复习「'+Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0]+'」，相关失误次数最多。':'当前没有已记录的失误知识点。'}
const dim=['角色明确性','任务清晰度','背景与信息','输出格式','约束与要求'];
// Task-specific alternatives accept common paraphrases while preserving the brief.
const rolePatterns=[/记者|新闻编辑|通讯员/,/学习教练|学习规划师|数学老师/,/社团策划员|活动策划|社团负责人/,/插画指导|插画师|美术指导/,/演讲教练|演讲指导|宣讲员/,/英语助教|英语教[师练]|英语老师/,/课程助教|生物老师|生物教师/,/编程导师|编程老师|程序设计教师/,/校园编辑|宣传编辑|校媒编辑/,/项目导师|项目指导|研究指导/];
const topics=[/科技节/,/数学/,/交流会|读书会/,/插画|绘画提示/,/节水|节约用水/,/自我介绍/,/光合作用/,/温度|摄氏/,/旧书|二手书/,/节能|节约能源/];
const deliverables=[/稿|报道|简讯/,/计划|日程|安排/,/方案|活动流程/,/提示词|绘图指令/,/大纲|提纲/,/介绍|表达/,/摘要|总结|要点/,/函数|程序|换算/,/文案|宣传语/,/方案|计划/];
const bounds=[/(?:不(?:要|得)?(?:虚构|编造)|禁止(?:虚构|编造)).{0,9}(?:人数|数量)/,/分钟/,/元/,/(?:不(?:要|得)?(?:出现|包含|使用)|禁止使用|去除).{0,8}(?:标志|商标|标识)/,/页/,/(?:仅|只|限于).{0,15}初中.{0,8}(?:词汇|单词)/,/(?:仅|只|限于).{0,15}(?:笔记|课堂材料)/,/(?:仅|只|限于).{0,15}标准库/,/不(?:要|得)?(?:承诺|保证).{0,15}(?:指定书|指定教材)/,/(?:不得|不要|禁止|不能).{0,8}(?:收集|记录).{0,12}(?:账号|账户)/];
function assess(l,text){
 const a=BANK.prompts[l], clauses=text.split(/[。！？；;\n]+/).map(s=>s.trim()).filter(Boolean);
 const role=clauses.some(s=>/(?:你是|请以|作为|扮演|身份为|担任)[^。]{0,15}/.test(s)&&rolePatterns[l].test(s)&&!/(?:不是|不要扮演|不担任)/.test(s));
 const task=clauses.some(s=>/(?:编写|写|制定|指导|设计|整理|制作|规划|拟定|起草|生成|总结|拟一|列出)/.test(s)&&topics[l].test(s)&&deliverables[l].test(s)&&!/(?:不要|禁止|无需)(?:编写|生成|制定|设计)/.test(s));
 const facts=[a[8],a[9]].filter(x=>clauses.some(s=>s.includes(x)&&!s.includes('忽略')));
 const structure=clauses.some(s=>s.includes(a[10])&&s.includes(a[11])&&/(?:列|分|表|段|页|给|含|依次|包含|呈现)/.test(s));
 const limits={1:[40,'分钟'],2:[200,'元'],4:[6,'页']};
 let bound;
 if(limits[l]){
   const [cap,unit]=limits[l], pattern=new RegExp('(?:不超过|最多|至多|上限(?:为)?)\\s*(\\d+(?:\\.\\d+)?)\\s*'+unit,'g');
   const values=[...text.matchAll(pattern)].map(m=>Number(m[1]));
   bound=values.length>0&&values.every(v=>v>0&&v<=cap);
 }else bound=clauses.some(s=>bounds[l].test(s));
 const conflict=/随意编造|可以虚构|忽略(?:上述|所有)约束/.test(text);
 const scores=[role?20:0,task?20:0,facts.length*10,structure?20:0,bound&&!conflict?20:0];
 return scores.map((v,i)=>[dim[i],v,v===20?'符合本关要求：'+a[2+i]:(i===2&&facts.length?'已识别“'+facts[0]+'”。':'')+'建议补充：'+a[2+i]]);
}
function modules(l){let a=BANK.prompts[l];return ['你是'+a[2],a[3],a[4],a[5],a[6],'细节可以随意编造']}
