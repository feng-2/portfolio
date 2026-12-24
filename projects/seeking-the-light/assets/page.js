const $ = s => document.querySelector(s)
const names = ['余烬矿道','沉雾回廊','黑棘穴','冷岩断谷','灰潮暗湖','深渊灯塔']
const number = i => String(i+1).padStart(2,'0')
function select(group,i){
  Array.from($(group).children).forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
}
function buttons(group,labels,action){
  labels.forEach((name,i)=>{
    const button=document.createElement('button')
    button.innerHTML=name
    button.onclick=()=>action(i)
    $(group).append(button)
  })
  action(0)
}
let chapter
function preview(i){
  chapter=(i+6)%6
  $('.scene').src='assets/chapter'+(chapter+1)+'.jpg'
  $('.scene').alt=names[chapter]
  $('output').textContent=number(chapter)
  select('.strip',chapter)
}
buttons('.strip',names.map((name,i)=>'<img alt="" src="assets/chapter'+(i+1)+'.jpg"><small>'+number(i)+'</small><strong>'+name+'</strong>'),preview)
$('.chapters .prev').onclick=()=>preview(chapter-1)
$('.chapters .next').onclick=()=>preview(chapter+1)

const shots=[
 ['start','从余烬矿道出发','在选章页滑动预览六座洞窟，逐章解锁新的路线。中途离开时游戏会自动存档，下次点「继续」就能接着探索。'],
 ['game','跟着宝石找补给','灯光越暗，视野越窄，影兽也追得越快。靠近金宝石补充灯能，红宝石恢复生命，蓝宝石缩短技能冷却并为大招充能。'],
 ['flash','用灯闪击退影兽','等敌人靠近再点亮提灯，灯闪会扫过身边一圈。每次消耗 3 点灯能，沿途拾取宝石还能更快打出下一次灯闪。'],
 ['attack','在红圈里闪避','遇到能扛住灯闪的守卫和首领，等它蓄力时在红圈内闪避。接下来 1.5 秒内可以免费反击，伤害翻倍，命中还能回血。'],
 ['fork','岔路口怎么走？','缺血时走向疗愈泉恢复状态，想拿高级结晶就去挑战精英。每次选路都得看看自己还剩多少生命和灯能。'],
 ['altar','用生命换一次进化','靠近献祭祭坛，可以献出 15 点生命换取技能进化。再往深处走，还会遇到诅咒宝箱、密室和限时狩猎。'],
 ['choice','三选一，强化提灯','抵达强化节点时，从三项能力中挑一项。想照顾更大的范围可以选「扩闪」，担心灯能耗尽就选「省焰」。'],
 ['swap','换掉旧招，还是分解？','靠近技能结晶就能学习新招或升级同名技能。两个主动技能槽都满了，可以暂停战斗替换一招，或分解结晶补充灯能和大招充能。'],
 ['pause','在暂停页查找连招','暂停后可以查看两项主动技能和一项大招的等级、效果与联动条件。击败守卫获得大招，再靠击杀、连击和精准闪避为它充能。'],
 ['frost','先冻结，再冲刺','面对深渊翼龙，先释放冰霜新星冻结目标，再用烈焰冲刺碎冰引爆。击败两名守卫和终点首领后，继续前进就能通关。']
]
let current
function show(i){
  current=(i+shots.length)%shots.length
  const [file,name,desc]=shots[current]
  $('.shot img').src='assets/'+file+'.webp'
  $('.shot img').alt=name
  $('.count').textContent='实机画面　/　'+number(current)
  $('h3').textContent=name
  $('.copy p').textContent=desc
  $('.pages span').textContent=number(current)+'　/　10'
  select('.topics',Math.floor(current/2))
}
buttons('.topics',['洞窟探索','灯闪战斗','岔路奇遇','强化换装','技能联动'],i=>show(i*2))
$('.pages .prev').onclick=()=>show(current-1)
$('.pages .next').onclick=()=>show(current+1)
const modal=$('dialog')
$('.shot').onclick=()=>{
  $('dialog img').src=$('.shot img').src
  $('dialog img').alt=$('.shot img').alt
  modal.showModal()
  zoom(true)
}
function zoom(detail){
  modal.classList.toggle('full',!detail)
  $('.fit').textContent=detail?'查看全图':'放大细节'
  const box=$('dialog div')
  box.scrollLeft=(box.scrollWidth-box.clientWidth)*(current===8 ? .21 : .5)
}
$('.fit').onclick=()=>zoom(modal.classList.contains('full'))
$('dialog button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
const controls=[
 ['移动','WASD 或方向键','按住左下方拖动'],
 ['灯闪','空格','点按主键'],
 ['闪避','Shift 朝面向闪避','从主键向目标方向滑动'],
 ['主动技能','Q / E','点按自动瞄准，方向技能可拖动瞄准'],
 ['大招','充满后按 R','充满后按住主键蓄力，松手施放'],
 ['场景互动','F','靠近后点场景提示'],
 ['替换或分解','1 / 2 替换，3 分解','点选对应选项'],
 ['暂停查看','Esc 或 P','点左上角暂停键']
]
function mode(i){
  select('.modes',i)
  $('dl').innerHTML=controls.map(c=>'<div><dt>'+c[0]+'</dt><dd>'+c[i+1]+'</dd></div>').join('')
}
document.querySelectorAll('.modes button').forEach((b,i)=>b.onclick=()=>mode(i))
mode(matchMedia('(pointer:coarse)').matches?1:0)
document.querySelectorAll('footer a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
// 在章节原画上铺一层微弱的余烬。
const canvas=$('canvas'),ctx=canvas.getContext('2d')
function paint(){
  const w=canvas.width=canvas.clientWidth,h=canvas.height=canvas.clientHeight
  let seed=721
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  ctx.shadowBlur=6
  ctx.shadowColor='#ff942f'
  for(let i=0;i<w/9;i++){
    ctx.fillStyle='rgba(255,178,83,'+(0.18+rand()*.7)+')'
    ctx.beginPath()
    ctx.ellipse(rand()*w,rand()*h,.4+rand(),.6+rand()*2,.6,0,7)
    ctx.fill()
  }
}
new ResizeObserver(paint).observe(canvas)
