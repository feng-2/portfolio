const stages = [
  ['挑选车库','home','从第一扇门出发','左右滑动，看看 20 间车库里都住着谁。先打开小汽车车库，完成组装和试车，就能去隔壁装消防车。','M3 21V8l9-5 9 5v13H3M7 21V11h10v10M7 15h10'],
  ['动手组装','parts','把九个零件装上车','听听中文提示，把车轮、发动机等零件拖到亮起的位置。靠近了就会自动吸附，放错了也能再试一次。','M4 5h5a3 3 0 1 1 6 0h5v6a3 3 0 1 0 0 6v4H4v-5a3 3 0 1 0 0-6Z'],
  ['自由探索','explore','给小车换件新衣','拖动整车转一圈，放大看看轮毂和车灯。点选下面的颜色，看看同一辆小车换上不同车漆的样子。','M12 3a9 9 0 1 0 0 18c5 0-1-6 5-6 6 0 5-12-5-12M7 12h.1M10 8h.1M15 8h.1'],
  ['拆装检修','inspect','少一个轮子会怎样？','点一下车轮，听听它有什么用。拆下它再启动，小车会提示还缺哪个零件，装回去就能继续试车。','M13 10a6 6 0 0 1 7-7l-4 4 2 2 4-4a6 6 0 0 1-7 7L6 21a2.2 2.2 0 0 1-3-3Z'],
  ['公园试车','drive','出发，绕公园跑一圈','按下启动，小车就会沿着公园跑道自动行驶。四个档位可以切换，想看清零件时，随时暂停，点一点车身。','M5 22V3m0 1c6-5 8 4 16 0v10c-8 4-10-5-16 0'],
  ['贴纸奖励','reward','带一张贴纸回家','第一次完成试车，就能拿到这辆车的贴纸，下一间车库也会解锁。组装进度会保存在当前浏览器里，下次回来接着玩。','M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z']
]
const $ = selector => document.querySelector(selector)
const steps = $('#steps'), screen = $('#screen'), actions = $('#actions')
function showImage(name, alt) {
  screen.src = 'assets/' + name + '.webp'
  screen.alt = alt
}
function select(current) {
  const [label, file, title, description] = stages[current]
  Array.from(steps.children).forEach((button,i) => button.setAttribute('aria-pressed', i === current))
  showImage(file, label + '游戏界面')
  $('#counter').textContent = '0' + (current + 1) + ' / 06'
  $('h3').textContent = title
  $('#description').textContent = description
  actions.replaceChildren()
  if (file === 'explore') {
    for (const [image,name,color] of [['explore','蓝色','#3674f5'],['peach','蜜桃色','#edab94'],['gold','金色','#f2bc69']]) {
      const button = document.createElement('button')
      button.className = 'color'
      button.style.setProperty('--paint',color)
      button.setAttribute('aria-label',name+'车漆')
      button.setAttribute('aria-pressed',image===file)
      button.onclick = () => {
        showImage(image,name+'车漆效果')
        for (const item of actions.children) item.setAttribute('aria-pressed', item===button)
      }
      actions.append(button)
    }
  }
  if (file === 'inspect') {
    const button = document.createElement('button')
    button.textContent = '拆下车轮并试车'
    button.onclick = () => {
      const missing = screen.src.endsWith('inspect.webp')
      showImage(missing?'repair':'inspect',missing?'试车前提示缺少车轮':'查看车轮作用')
      button.textContent = missing?'查看拆卸前':'拆下车轮并试车'
    }
    actions.append(button)
  }
}
stages.forEach(([label,,,,path], i) => {
  const button = document.createElement('button')
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>'+label
  button.onclick = () => select(i)
  steps.append(button)
})
select(0)
