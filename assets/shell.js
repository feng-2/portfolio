const backHome = document.querySelector('.home')
const number = value => String(value).padStart(2, '0')

const home = document.querySelector('#home')
const viewer = document.querySelector('#viewer')
const gallery = document.querySelector('#gallery')
const homeTitle = document.title
const search = home.querySelector('input')
const filters = home.querySelector('.filters')
const empty = home.querySelector('.empty')
let selected = ''
document.querySelector('#back-top').onclick = () => {
  window.scrollTo(0, 0)
  home.querySelector('h1').focus({preventScroll: true})
}

const defaultReturnStyles = ['pixel', 'race', 'blush', 'keyframe']
function getReturnStyle(key, style) {
  if (style === 'trail' || style === 'lantern' || defaultReturnStyles.includes(style)) return style
  let seed = 0
  for (const char of key) seed = (seed * 31 + char.codePointAt(0)) >>> 0
  return defaultReturnStyles[seed % defaultReturnStyles.length]
}

// 直接将同步生成的首页链接增强为项目卡片。
const links = [...gallery.querySelectorAll('a')]
const projects = links.map((card, index) => {
  const title = card.textContent
  const id = card.hash.slice(1)
  const key = decodeURIComponent(id)
  const info = Object.hasOwn(catalog, key) ? catalog[key] : {}
  const category = info.category || '其他'
  card.innerHTML = `<span class="art"></span>
    <span class="copy"><small></small><strong></strong><span></span></span>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>`
  const art = card.querySelector('.art')
  const fallback = () => {
    art.className = 'art fallback'
    art.textContent = number(index + 1)
  }
  if (info.cover) {
    art.classList.add(info.background || 'violet')
    const img = new Image()
    img.alt = ''
    img.loading = 'lazy'
    img.onerror = fallback
    img.src = 'projects/' + id + '/' + info.cover
    img.style.width = info.width || '60%'
    if (info.screenshot) img.className = 'screenshot'
    art.append(img)
  } else fallback()
  card.querySelector('small').textContent = category
  card.querySelector('strong').textContent = info.name || title
  card.querySelector('.copy span').textContent = info.description || ''
  return {card, title, category, returnStyle: getReturnStyle(key, info.returnStyle), separateHeader: info.separateHeader, keywords: [key, title, card.textContent].join(' ').toLowerCase()}
})

function filterProjects() {
  const query = search.value.trim().toLowerCase()
  let count = 0
  for (const project of projects) {
    project.card.hidden = (selected && selected !== project.category) || !project.keywords.includes(query)
    if (!project.card.hidden) count++
  }
  empty.hidden = count > 0
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button.value === selected)
  }
}

for (const category of new Set(['', ...projects.map(project => project.category)])) {
  const button = document.createElement('button')
  button.value = category
  button.textContent = category || '全部'
  if (!category) {
    const total = document.createElement('span')
    total.textContent = projects.length
    button.append(total)
  }
  button.onclick = () => {
    selected = category
    filterProjects()
  }
  filters.append(button)
}
search.oninput = filterProjects
empty.querySelector('button').onclick = () => {
  search.value = ''
  filters.firstChild.click()
}
document.addEventListener('keydown', event => {
  if (home.hidden || event.key !== '/' || event.target === search || event.metaKey || event.ctrlKey || event.altKey) return
  event.preventDefault()
  search.focus()
})
filterProjects()

const views = [...document.querySelectorAll('.views button')]
views.forEach((button, index) => {
  button.onclick = () => {
    gallery.classList.toggle('list', index === 1)
    views.forEach(view => view.setAttribute('aria-pressed', view === button))
  }
})

let homeScroll = 0
function showProject() {
  const current = projects.find(({card}) => card.hash === location.hash)
  const returning = home.hidden
  if (!returning && current) homeScroll = window.scrollY
  home.hidden = !!current
  backHome.hidden = !current
  document.body.classList.toggle('separate', !!current?.separateHeader)
  if (!current) {
    viewer.replaceChildren()
    document.title = homeTitle
    if (returning) window.scrollTo(0, homeScroll)
    return
  }

  backHome.dataset.style = current.returnStyle
  document.title = current.title
  const frame = document.createElement('iframe')
  frame.title = current.title
  frame.src = 'projects/' + current.card.hash.slice(1) + '/index.html'
  viewer.replaceChildren(frame)
}
window.addEventListener('hashchange', showProject)
showProject()
