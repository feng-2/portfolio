import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const shell = join(root, 'index.html')
const html = readFileSync(shell, 'utf8')
const menu = /(<nav id="gallery" aria-label="项目入口">)[\s\S]*?(<\/nav>)/
const previous = html.match(menu)?.[0]
if (!previous) throw Error('找不到项目菜单')

// 沿用原有展示顺序，新目录按名称追加。
const order = new Map([...previous.matchAll(/href="#([^"]+)"/g)].map(([_, id], i) => [id, i]))
const base = join(root, 'projects')
const projects = []
for (const entry of readdirSync(base, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith('.')) continue
  const file = join(base, entry.name, 'index.html')
  if (!existsSync(file)) throw Error('缺少项目入口 ' + file)
  const page = readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '')
  const title = page.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i)?.[1].trim().replace(/\s+/g, ' ')
  const label = title || entry.name.replaceAll('&', '&amp;')
  const id = encodeURIComponent(entry.name)
  const mode = page.match(/<meta\s+name=["']theme["']\s+content=["'](light|switchable)["']\s*\/?\s*>/i)?.[1]
  const theme = mode ? ' data-theme="' + mode.toLowerCase() + '"' : ''
  const text = label.replaceAll('<','&lt;').replaceAll('>','&gt;')
  projects.push({ id, link: '      <a href="#' + id + '"' + theme + '>' + text + '</a>' })
}
projects.sort((a,b) => (order.get(a.id) ?? Infinity) - (order.get(b.id) ?? Infinity))
const updated = html.replace(menu, (_, start, end) =>
  [start, ...projects.map(p => p.link), '    ' + end].join('\n'))
if (updated !== html) writeFileSync(shell, updated)
console.log('项目数量', projects.length, updated === html ? '菜单无变化' : '已更新菜单')
