const fruitTitles=['水果初体验','连击达人','炸弹来袭','水果盛宴','黄金水果','冰冻世界','极速挑战','精准切割','极限连击','水果大狂欢'];
const fruitRules='按住鼠标或用手指划过水果，一笔切开多个可获连击奖励。避开炸弹，漏掉三个目标扣一心（首关免扣）。切开小智问题的正确答案，倒计时结束且达到60分即可通关。';
function fruitHelp(){popup('水果切切乐规则','<p>'+fruitRules+'</p><p>黄金菠萝额外加50分，蓝色冰冻减速5秒，紫色双倍持续8秒。一次连续切2、3、4、5个以上水果分别额外加10、30、50、80分。</p>'+btn('继续挑战','dismiss()','primary'))}
let fruitLoading=null;
function fruitScript(src){return new Promise((ok,no)=>{let el=document.createElement('script');el.src=src;el.onload=ok;el.onerror=()=>{el.remove();no(Error(src))};document.head.append(el)})}
function loadFruit(r){
 shell(heading('AI水果切切乐',fruitTitles[r.l])+'<p>'+fruitRules+'</p><div class="chips"><button class="btn primary" id="launchFruit" disabled>正在准备餐厅…</button>'+btn('关卡地图','levels(2)')+'</div>');
 const button=$('#launchFruit');
 if(!fruitLoading)fruitLoading=(async()=>{if(typeof fruitQuestions==='undefined')await fruitScript('fruit/questions.js?v=9073d080687e');if(typeof FruitRound==='undefined')await fruitScript('fruit/game.js?v=3fc0731fe7f3');await FruitRound.preload()})().catch(e=>{fruitLoading=null;throw e});
 fruitLoading.then(()=>{if(run!==r)return;button.disabled=false;button.textContent='开始切水果';button.onclick=()=>{beep();r.tick=Date.now();r.time=0;r.fruit=new FruitRound(r);r.fruit.begin()}}).catch(()=>{if(run!==r)return;button.disabled=false;button.textContent='素材加载失败 · 重试';button.onclick=()=>start(2,r.l)});
}
function fruitSummary(s){if(!s)return '开始切水果后，小智会记录本局表现。';let k=s.knowledge;return '第'+s.level+'关切开 '+s.cut+' 个水果，漏掉 '+s.missed+' 个目标，最高连击 '+s.maxCombo+'，误切炸弹 '+s.bombs+' 次，剩余 '+s.lives+' 颗心。知识挑战'+(!k?'尚未开始':k.correct?'答对了「'+k.question+'」':k.done?'未答对，建议复习「'+k.question+'」':'正在作答')+'。'+(s.grade==null?'当前积分 '+s.points+'。':'最终成绩 '+s.grade+' 分。')+(s.bombs?'下一轮可以把长划线停在炸弹前。':s.missed>=3?'优先切即将掉落的目标。':'观察水果的最高点，再沿着相邻水果划过。')}
function optimizer(l=0,reset=false){if(!optimizerState||reset)optimizerState={l,original:BANK.prompts[l][1],text:'',breakdown:[]};let o=optimizerState;
 popup('帮我优化提示词','<label>任务主题 <select id="optTopic" onchange="optimizer(+this.value,true)">'+BANK.prompts.map((a,i)=>'<option '+(i===o.l?'selected':'')+' value="'+i+'">'+esc(a[0])+'</option>').join('')+'</select></label><p>'+esc(BANK.prompts[o.l].slice(3,7).join('。'))+'</p><label>原始提示词<textarea maxlength="3500" oninput="optimizerState.original=this.value;clearOpt()">'+esc(o.original)+'</textarea></label><label>修改后提示词<textarea id="revision" maxlength="3500" oninput="optimizerState.text=this.value;clearOpt()">'+esc(o.text)+'</textarea></label><div class="chips">'+btn('提交五维点评','scoreOpt()','primary')+btn('返回小智','chat()')+'</div><div id="optScores" aria-live="polite"></div>');if(o.breakdown.length)renderOpt()}
function clearOpt(){optimizerState.breakdown=[];$('#optScores').innerHTML=''}
function scoreOpt(){let o=optimizerState;if(!o.text.trim()||!o.original.trim()){$('#optScores').textContent='请填写原始和修改后的提示词。';return}o.breakdown=assess(o.l,o.text);renderOpt()}
function renderOpt(){let o=optimizerState,base=assess(o.l,o.original);$('#optScores').innerHTML='<p><b>原稿 → 修改稿</b></p>'+o.breakdown.map((d,i)=>'<p>'+esc(d[0])+'　'+base[i][1]+' → <b>'+d[1]+'/20</b>　'+esc(d[2])+'</p>').join('')+'<details><summary>参考优化结果</summary><p>'+esc(modules(o.l).slice(0,5).join('。'))+'。</p></details>'}
