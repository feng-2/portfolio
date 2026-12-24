const groups=[
['探索与采集',[
['gather','第三人称','沿着目标箭头找树木、石块和野果。靠近时点「采集」，材料就会放进背包。'],
['first','第一人称','在同一棵树旁切换视角，贴近树干观察周围。穿过林地时，还能看见在远处活动的狐狸。'],
['inventory','背包','选中物品就能查看用途和数量。路上饿了可以直接吃野果，需要伐木时再换上石斧。']]],
['天气与生存',[
['rain','雨','雨水会打湿衣物，体温也会随之下降。找一处庇护所避雨，等身体干暖后再出发。'],
['clear','晴','晴天视野开阔，适合看清远处的树木和地势，提前选好下一处落脚点。'],
['overcast','阴','云层遮住阳光，远处的山坡逐渐变暗。趁还能看清方向，收集今晚需要的木材。'],
['fog','雾','浓雾会遮住远处的地标。跟随目标箭头，靠近后再确认资源的位置。'],
['snow','雪','雪天要留意体温。穿上保暖衣，或回到营火旁取暖，降低失温风险。'],
['thunderstorm','雷暴','雷暴让视野变暗，记得给营火搭好遮蔽。对闪光敏感时，可以在设置中关闭雷电闪光。'],
['survival','生存状态','点开状态栏，检查生命、体力、饱食、饮水、体温和湿身程度。按提示吃野果、喝净水，或寻找热源。']]],
['制作与科技',[
['crafting','制作配方','用两份木材和一份纤维做一支火把，照亮夜路。切换品质，可以查看更高品质装备的材料要求。'],
['technology','科技树','用采集到的材料研究基础工具和营地制作。沿着前置条件逐步解锁保暖、储水和金属工具。']]],
['营地与存档',[
['dusk','生火','在河边放下营火组件，添上木材，点亮天黑后的落脚点。靠近火堆就能取暖。'],
['fuel','营地管理','查看营火还可以燃烧多久，及时补充燃料。搭好庇护所后可以休息，再用储物箱存放多余的物资。'],
['settings','设置与存档','游戏会自动在本地保存进度。离开前也可以手动保存或导出备份，下次从上次的营地继续探索。']]]
]
const $=s=>document.querySelector(s)
const shots=groups.flatMap(([group,items])=>items.map(([key,label,text])=>({src:'assets/'+key+'.png',title:group+' · '+label,text})))
const dialog=$('dialog'),pan=$('.pan')
let current=0
function zoom(on){
 pan.classList.toggle('large',on)
 $('#zoom').textContent=on?'适应':'放大'
 pan.scrollTo(0,0)
}
function show(i){
 current=(i+shots.length)%shots.length
 const shot=shots[current]
 $('.toolbar strong').textContent=shot.title
 $('.controls span').textContent=String(current+1).padStart(2,'0')+' / '+shots.length
 $('.pan img').src=shot.src
 $('.pan img').alt=shot.text
 zoom(false)
 if(!dialog.open)dialog.showModal()
}
$('#gallery').onclick=()=>show(0)
$('#close').onclick=()=>dialog.close()
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
$('#zoom').onclick=$('.pan img').onclick=()=>zoom(!pan.classList.contains('large'))
dialog.onkeydown=e=>{
 if(e.key==='ArrowLeft')show(current-1)
 if(e.key==='ArrowRight')show(current+1)
}
let start=0
pan.ontouchstart=e=>start=e.touches[0].clientX
pan.ontouchend=e=>{
 const diff=e.changedTouches[0].clientX-start
 if(Math.abs(diff)>55&&!pan.classList.contains('large'))show(current-Math.sign(diff))
}
let offset=0
groups.forEach(([title,items],index)=>{
 const base=offset
 offset+=items.length
 const section=document.createElement('article')
 section.innerHTML='<div><small>0'+(index+1)+' / 04</small><h3>'+title+'</h3><div class="tabs"></div><p aria-live="polite"></p></div><button class="shot"><img><svg><use href="#expand"/></svg></button>'
 const tabs=section.querySelector('.tabs'),view=section.querySelector('.shot')
 items.forEach(([,label],j)=>{
  const b=document.createElement('button'),shot=shots[base+j]
  b.textContent=label
  b.onclick=()=>{
   for(const t of tabs.children)t.setAttribute('aria-pressed',t===b)
   section.querySelector('p').textContent=shot.text
   view.firstChild.src=shot.src
   view.firstChild.alt=shot.title+'实机截图'
   view.setAttribute('aria-label','放大查看'+shot.title)
   view.onclick=()=>show(base+j)
  }
  tabs.append(b)
 })
 tabs.firstChild.click()
 $('#chapters').append(section)
})
for(const btn of document.querySelectorAll('[data-sky]')){
 btn.onclick=()=>{
  for(const other of btn.parentNode.children)other.setAttribute('aria-pressed',btn===other)
  $('.land img').src='assets/sky'+btn.dataset.sky+'.webp'
 }
}
