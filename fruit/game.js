const fruitNames=['西瓜','橙子','草莓','青苹果','红苹果','菠萝','猕猴桃','柠檬','火龙果','桃子'];
const juiceColors=['#ff454f','#ff9c18','#f4374d','#e8efa6','#ffe9a8','#ffc52c','#94cb3c','#ffdf47','#f9a9d9','#ffad69'];
const fruitImages=[],between=(a,b)=>a+Math.random()*(b-a);
class FruitRound{
 static async preload(){
  const img=src=>new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src});
  if(!document.getElementById('fruit-style'))await new Promise((ok,no)=>{let el=document.createElement('link');el.id='fruit-style';el.rel='stylesheet';el.href='fruit/game.css';el.onload=ok;el.onerror=()=>{el.remove();no()};document.head.append(el)});
  let list=await Promise.all(Array.from({length:10},(_,i)=>Promise.all(['whole','half'].map(t=>img('fruit/'+String(i).padStart(2,'0')+'-'+t+'.webp')))));
  await img('fruit/kitchen.webp');fruitImages.splice(0,10,...list)
 }
 constructor(r){this.r=r;this.l=r.l;this.stats={level:r.l+1,cut:0,missed:0,maxCombo:0,bombs:0,lives:3,points:0,grade:null,knowledge:null,gold:0,ice:0,double:0};
  this.items=[];this.effects=[];this.trail=[];this.wave=0;this.next=.15;this.time=46;this.quizTime=0;this.flash=0;this.ice=0;this.double=0;this.target=[85,155,165,195,205,220,235,130,255,275][this.l];this.targetId=0;this.sequence=0;
 }
 begin(){app.innerHTML='<section class="fruit-stage" aria-label="AI水果切切乐"><canvas aria-label="水果切割区"></canvas><header class="fruit-hud"><div class="fruit-pill">第 '+(this.l+1)+' 关 <span class="fruit-hearts"></span></div><div class="fruit-timer"><i>⏰</i><strong></strong><span><em></em></span></div><div class="fruit-right"><div class="fruit-pill"><b>★</b><span id="fruitPoints">0</span></div><button class="fruit-pause" aria-label="暂停">Ⅱ</button></div></header><div class="fruit-question" aria-live="polite"></div><div class="fruit-guide"><img src="art/robot.webp" alt="小智"><strong></strong></div><div class="fruit-effect"></div></section>';
  this.canvas=$('.fruit-stage canvas');this.ctx=this.canvas.getContext('2d');if(!this.ctx){popup('此设备未能打开画布',btn('返回校园','home()'));return}
  this.hearts=$('.fruit-hearts');this.clock=$('.fruit-timer strong');this.bar=$('.fruit-timer em');this.points=$('#fruitPoints');this.question=$('.fruit-question');this.guide=$('.fruit-guide strong');this.status=$('.fruit-effect');
  this.guide.textContent=this.l===7?'只切小智指定的目标水果！':'划开水果，避开炸弹！';this.resize();this.bind();this.hud();this.last=performance.now();
  const frame=t=>{if(this.stopped)return;let dt=Math.min(.06,(t-this.last)/1000);this.last=t;if(!modal.open&&!document.hidden){this.tick(dt);if(!this.stopped)this.draw()}else this.endStroke();if(!this.stopped)this.frame=requestAnimationFrame(frame)};this.frame=requestAnimationFrame(frame);
 }
 resize(){const c=this.canvas,rc=c.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,window.innerWidth<600?1.5:1.8);let old=this.w;this.h=600;this.w=600*rc.width/Math.max(1,rc.height);c.width=Math.round(rc.width*ratio);c.height=Math.round(rc.height*ratio);this.ctx.setTransform(c.width/this.w,0,0,c.height/600,0,0);
  if(old){for(let o of [...this.items,...this.effects]){o.x*=this.w/old;o.vx*=this.w/old;if(o.baseX!=null)o.baseX*=this.w/old}this.trail=[];this.endStroke()}
 }
 bind(){this.events=[];const on=(el,name,fn,opts)=>{el.addEventListener(name,fn,opts);this.events.push(()=>el.removeEventListener(name,fn,opts))};let c=this.canvas;
  on(window,'resize',()=>this.resize());on(document,'visibilitychange',()=>{if(document.hidden&&!this.stopped&&!modal.open){this.endStroke();pauseGame()}});on(c,'contextmenu',e=>e.preventDefault());
  const point=e=>{let b=c.getBoundingClientRect();return{x:(e.clientX-b.left)*this.w/b.width,y:(e.clientY-b.top)*600/b.height}};
  const begin=(id,e)=>{if(this.stroke||modal.open)return;this.stroke={id,last:point(e),count:0,movedAt:performance.now()};this.trail=[]};
  const move=(id,e)=>{if(this.stroke?.id!==id||modal.open)return;let p=point(e),a=this.stroke.last;if(Math.hypot(p.x-a.x,p.y-a.y)<1.5)return;let now=performance.now();if(now-this.stroke.movedAt>400)this.stroke.count=0;this.stroke.movedAt=now;this.slice(a,p);if(!this.stroke)return;this.stroke.last=p;this.trail.push({...a,life:.23},{...p,life:.23});if(this.trail.length>64)this.trail.splice(0,2)};
  if(window.PointerEvent){on(c,'pointerdown',e=>{if(e.button!==0)return;e.preventDefault();begin(e.pointerId,e);try{c.setPointerCapture(e.pointerId)}catch{}});on(c,'pointermove',e=>{let ev=e.getCoalescedEvents?.();for(let p of ev?.length?ev:[e])move(e.pointerId,p)});on(c,'pointerup',e=>{move(e.pointerId,e);if(this.stroke?.id===e.pointerId)this.endStroke()});on(c,'pointercancel',()=>this.endStroke())}
  else{on(c,'touchstart',e=>{e.preventDefault();let t=e.changedTouches[0];begin(t.identifier,t)},{passive:false});on(c,'touchmove',e=>{e.preventDefault();for(let t of Array.from(e.changedTouches))move(t.identifier,t)},{passive:false});on(c,'touchend',()=>this.endStroke());on(c,'touchcancel',()=>this.endStroke())}
  const pauseButton=$('.fruit-pause');
  const pause=()=>{if(!this.stopped&&!modal.open){this.endStroke();pauseGame()}};
  if(window.PointerEvent)on(pauseButton,'pointerup',e=>{if(e.pointerType==='touch'){e.preventDefault();pause()}});
  else on(pauseButton,'touchend',e=>{e.preventDefault();pause()},{passive:false});
  on(pauseButton,'click',pause);
 }
 stop(){this.stopped=true;cancelAnimationFrame(this.frame);for(let off of this.events||[])off();this.stroke=null}
 endStroke(){this.stroke=null}
 spawn(){
  let l=this.l,w=this.w;this.wave++;let n=l===0?2:l===1?3:l===2?3:l===3?4:l>=8?4:3;
  let lanes=shuffled(Array.from({length:n},(_,i)=>i)),bomb=l>=2&&(this.wave%3===1||l>=8&&this.wave%3===0);
  let ids=shuffled(Array.from({length:10},(_,i)=>i));let shared=between(0,24);if(l===7){this.targetId=ids[0];this.guide.textContent='此组目标：'+fruitNames[this.targetId]}
  for(let i=0;i<n;i++){let kind='fruit',id=ids[i];
   if(i===n-1&&bomb)kind='bomb';
   else if(i===0&&l>=4&&this.wave%4===2){kind='gold';id=5}
   else if(i===1&&l>=5&&this.wave%4===3)kind='ice';
   else if(i===0&&l>=6&&this.wave%4===0)kind='double';
   let x=w*(.10+.80*(lanes[i]+.5)/n);let speed=l===0?.87:l===6?1.13:1;
   let o={x,y:650+between(0,10),vx:between(-.035,.035)*w*speed,vy:-(710+shared+between(-18,18))*speed,g:570*speed*speed,rot:between(-.35,.35),spin:between(-1.6,1.6),rad:Math.min(between(34,48),w*.34/n),id,kind,target:l!==7||id===this.targetId||kind!=='fruit',uid:++this.sequence};this.items.push(o)
  }
 }
 quiz(){let q=fruitQuestions[this.l][Math.floor(Math.random()*3)];let order=shuffled([0,1,2]);this.stats.knowledge={question:q[0],answers:q[2].map(i=>q[1][i]),chosen:[],correct:false,done:false,explanation:q[3]};this.quizTime=13;this.items=[];this.endStroke();this.next=.3;
  this.question.innerHTML=esc(q[0])+'<small>请划开 '+q[2].length+' 个正确答案</small>';
  this.items=order.map((index,i)=>({kind:'answer',id:[1,0,4][i],text:q[1][index],correct:q[2].includes(index),x:this.w*(i+.5)/3,baseX:this.w*(i+.5)/3,y:303,vy:0,vx:0,g:0,rot:0,spin:0,rad:Math.min(48,this.w*.116),phase:i*.8,uid:++this.sequence}))
 }
 answerDone(ok){let k=this.stats.knowledge;k.done=true;k.correct=ok;this.quizTime=3.8;this.items=[];this.question.innerHTML='正确答案：'+esc(k.answers.join('、'))+'<small>'+esc(k.explanation)+'</small>';if(!ok){this.r.wrong.push(k.question+'：'+k.answers.join('、'));this.r.misses.push(k.question)}this.r.tags.push(k.question)}
 tick(dt){if(this.stopped||dt<=0)return;this.time=Math.max(0,this.time-dt);this.ice=Math.max(0,this.ice-dt);this.double=Math.max(0,this.double-dt);this.flash=Math.max(0,this.flash-dt);let physics=dt*(this.ice>0?.54:1);
  if(!this.stats.knowledge&&this.time<=27)this.quiz();
  if(this.quizTime>0){this.quizTime-=dt;for(let o of this.items){o.y=300+13*Math.sin(this.time*.65+o.phase);o.rot=.07*Math.sin(this.time+o.phase)}
   if(this.quizTime<=0){if(!this.stats.knowledge.done)this.answerDone(false);else{this.quizTime=0;this.question.textContent='';this.items=[]}}
  }else{this.next-=physics;if(this.next<=0){this.spawn();this.next=this.l===0?3.1:this.l>=8?2.42:2.75}
   for(let o of this.items){o.vy+=o.g*physics;o.x+=o.vx*physics;o.y+=o.vy*physics;o.rot+=o.spin*physics;if(o.x<o.rad||o.x>this.w-o.rad)o.vx=Math.abs(o.vx)*(o.x<o.rad?1:-1);
    if(!o.dead&&o.y>674&&o.vy>0){o.dead=true;if(o.kind==='fruit'&&o.target){this.stats.missed++;if(this.l&&this.stats.missed%3===0)this.damage()}}}
   this.items=this.items.filter(o=>!o.dead)}
  for(let e of this.effects){e.life-=dt;e.x+=e.vx*physics;e.y+=e.vy*physics;e.vy+=e.g*physics;e.rot+=e.spin*physics}
  this.effects=this.effects.filter(e=>e.life>0&&e.y<760);this.trail.forEach(e=>e.life-=dt);this.trail=this.trail.filter(e=>e.life>0);this.hud();
  if(!this.stats.lives||!this.time)this.complete()
 }
 hud(){let s=this.stats;this.hearts.textContent='♥'.repeat(s.lives)+'♡'.repeat(3-s.lives);this.points.textContent=s.points;this.clock.textContent='00:'+String(Math.ceil(this.time)).padStart(2,'0');this.bar.style.width=this.time/46*100+'%';this.status.textContent=[this.ice>0?'慢动作 '+Math.ceil(this.ice)+'s':'',this.double>0?'双倍 '+Math.ceil(this.double)+'s':''].filter(Boolean).join(' · ')}
 damage(){this.stats.lives=Math.max(0,this.stats.lives-1);this.flash=.35;beep(false)}
 complete(){if(this.stopped)return;this.stop();let s=this.stats;let components=[Math.min(50,Math.round(50*s.points/this.target)),s.knowledge?.correct?25:0,s.lives*5,Math.min(10,s.maxCombo*3+(s.maxCombo>=3?1:0))];s.grade=Math.min(s.lives?100:59,components.reduce((a,b)=>a+b,0));s.completed=this.time<=0&&s.lives>0;s.target=this.target;this.r.score=s.grade;this.r.feedback='目标进度 '+components[0]+'/50 · 知识 '+components[1]+'/25 · 生命 '+components[2]+'/15 · 连击 '+components[3]+'/10'+(!s.lives?' · 生命耗尽，本局最高59分':'');this.r.fruitStats=s;finish()}
 slice(a,b){const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;if(!len)return;let hits=[];
  for(let o of this.items){if(o.dead)continue;let t=Math.max(0,Math.min(1,((o.x-a.x)*dx+(o.y-a.y)*dy)/len)),x=a.x+t*dx,y=a.y+t*dy;if(Math.hypot(o.x-x,o.y-y)<=o.rad*.94)hits.push({t,o,x,y})}
  for(let {o,x,y} of hits.sort((a,b)=>a.t-b.t)){if(this.stopped||!this.items.includes(o)||o.dead||!this.stats.lives)break;o.dead=true;this.hit(o,x,y,Math.atan2(dy,dx))}
  this.items=this.items.filter(o=>!o.dead);if(!this.stats.lives)this.complete()
 }
 hit(o,x,y,angle){let s=this.stats;
  if(o.kind==='bomb'){s.bombs++;this.damage();this.burst(x,y,'#ff953c',26);this.label(x,y,'−1 ♥','#ff6645');this.stroke.count=0;return}
  this.split(o,angle);this.burst(x,y,juiceColors[o.id],16);if(o.kind==='answer'){let k=s.knowledge;k.chosen.push(o.text);if(!o.correct||k.chosen.length===k.answers.length)this.answerDone(o.correct);beep(o.correct);return}
  if(!o.target){this.label(x,y,'请切指定水果','#fff3a3');return}
  s.cut++;let count=++this.stroke.count;s.maxCombo=Math.max(s.maxCombo,count);const bonus=n=>n>=5?80:n===4?50:n===3?30:n===2?10:0;
  let gain=(10+bonus(count)-bonus(count-1))*(this.double>0?2:1);let text='+'+gain;
  if(o.kind==='gold'){gain+=50;s.gold++;this.burst(x,y,'#ffd534',24);text='黄金 +50';setTimeout(()=>beep(),90)}
  if(o.kind==='ice'){this.ice=5;s.ice++;text='慢动作 5s'}
  if(o.kind==='double'){this.double=8;s.double++;text='双倍 8s'}
  s.points+=gain;beep();this.label(x,y,text,'#fff49a');if(count>=2){this.effects=this.effects.filter(e=>e.type!=='combo');this.label(this.w/2,224,'连击×'+count+'  +'+bonus(count),'#ffaf16','combo')}
 }
 split(o,angle){for(let side of [-1,1]){let ax=Math.cos(angle+Math.PI/2)*side,ay=Math.sin(angle+Math.PI/2)*side;
 this.effects.push({type:'half',id:o.id,x:o.x+ax*7,y:o.y+ay*7,vx:o.vx*.35+ax*between(70,135)+side*27,vy:o.vy*.22+ay*72-60,g:460,rot:o.rot+side*.25,spin:side*between(2,4),life:1.6,rad:o.rad*.83,side})}}
 burst(x,y,color,n){if(this.w<460||profile.reduce)n=Math.ceil(n*.56);for(let i=0;i<n;i++){let a=between(0,Math.PI*2),v=between(45,245);this.effects.push({type:'juice',color,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:380,spin:between(-4,4),rot:a,rad:between(1.8,5.8),life:between(.35,.75)})}}
 label(x,y,text,color,type='label'){this.effects.push({type,text,color,x,y,vx:0,vy:-45,g:0,rot:0,spin:0,life:type==='combo'?.8:.65})}

 sprite(o,half=false){let c=this.ctx,im=fruitImages[o.id][half?1:0],scale=2*o.rad/Math.max(im.width,im.height);c.save();c.translate(o.x,o.y);c.rotate(o.rot);if(half)c.scale(o.side*(.85+.14*Math.cos(o.rot)),1);c.shadowColor='rgba(53,41,29,.34)';c.shadowBlur=5;c.shadowOffsetY=4;
  if(['gold','ice','double'].includes(o.kind)){c.shadowBlur=22;c.shadowColor={gold:'#ffcf00',ice:'#36dfff',double:'#c375ff'}[o.kind];c.shadowOffsetY=0}c.drawImage(im,-im.width*scale/2,-im.height*scale/2,im.width*scale,im.height*scale);c.restore()}
 bomb(o){let c=this.ctx,r=o.rad;c.save();c.translate(o.x,o.y);c.rotate(o.rot*.3);let grad=c.createRadialGradient(-r*.38,-r*.43,r*.05,0,0,r);grad.addColorStop(0,'#a5e0ff');grad.addColorStop(.32,'#4c6996');grad.addColorStop(.7,'#203756');grad.addColorStop(1,'#091227');c.fillStyle=grad;c.shadowBlur=5;c.shadowColor='#263247';c.beginPath();c.arc(0,0,r*.9,0,Math.PI*2);c.fill();c.shadowBlur=0;c.lineWidth=r*.12;c.strokeStyle='#ad8766';c.beginPath();c.moveTo(0,-r*.85);c.quadraticCurveTo(0,-r*1.32,r*.34,-r*1.24);c.stroke();c.fillStyle='#ffca45';for(let i=0;i<7;i++){let a=i*.9+this.time*4;c.beginPath();c.arc(r*.34+Math.cos(a)*8,-r*1.24+Math.sin(a)*8,2.3,0,7);c.fill()}c.fillStyle='#ea4d40';c.strokeStyle='#ffd0a4';c.lineWidth=2;c.beginPath();c.moveTo(0,-r*.46);c.lineTo(r*.46,r*.35);c.lineTo(-r*.46,r*.35);c.closePath();c.fill();c.stroke();this.ink('!',0,r*.04,r*.55,'#fff4dc','#a82228',1);c.restore()}
 ink(text,x,y,size,fill='#fff',outline='#234050',width=3){let c=this.ctx;c.font='900 '+size+'px "Microsoft YaHei",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=width;c.strokeStyle=outline;c.strokeText(text,x,y);c.fillStyle=fill;c.fillText(text,x,y)}
 draw(){let c=this.ctx;c.clearRect(0,0,this.w,600);if(this.ice>0||this.flash>0){c.fillStyle=this.flash>0?'rgba(255,79,52,.20)':'rgba(81,208,255,.16)';c.fillRect(0,0,this.w,600)}
  for(let o of this.items){if(o.dead)continue;if(o.kind==='bomb'){this.bomb(o);continue}this.sprite(o);
   if(o.kind==='answer'){let font=Math.min(21,(this.w/3-8)/Math.max(3,o.text.length));this.ink(o.text,o.x,o.y+o.rad+13,font,'white','#254656',5)}
   else if(o.kind!=='fruit'){let tag={gold:'黄金 +50',ice:'冰冻',double:'双倍'}[o.kind];this.ink(tag,o.x,o.y-o.rad-9,Math.min(18,this.w*.046),'#ffffe6','#79511a',4)}
  }
  for(let e of this.effects){c.save();c.globalAlpha=Math.min(1,e.life*4);if(e.type==='half')this.sprite(e,true);else if(e.type==='juice'){c.translate(e.x,e.y);c.rotate(e.rot);c.fillStyle=e.color;c.beginPath();c.ellipse(0,0,e.rad*1.5,e.rad,0,0,7);c.fill();c.fillStyle='#fff9';c.fillRect(-e.rad*.35,-e.rad*.55,e.rad*.6,1.4)}else{let n=e.type==='combo'?Math.min(47,this.w*.088):Math.min(25,this.w*.054);c.shadowColor='#994712';c.shadowOffsetY=3;this.ink(e.text,e.x,e.y,n,e.color,'white',e.type==='combo'?6:3);c.shadowOffsetY=0;this.ink(e.text,e.x,e.y,n,e.color,'#c46816',1.4)}c.restore()}
  c.save();c.lineCap='round';c.lineJoin='round';for(let i=0;i+1<this.trail.length;i+=2){let a=this.trail[i],b=this.trail[i+1],power=a.life/.23;c.globalAlpha=Math.min(1,power);c.shadowColor='#35bcff';c.shadowBlur=12;c.strokeStyle='#4bcaff';c.lineWidth=2+7*power;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.shadowBlur=0;c.strokeStyle='white';c.lineWidth=1+3*power;c.stroke();if(i%6===0){c.fillStyle='#edffff';c.fillRect(b.x+3,b.y-4,2,2)}}c.restore()
 }
}