import { readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import sharp from 'sharp';

const { values: { write } } = parseArgs({ options: { write: { type: 'boolean' } } })
const root = fileURLToPath(new URL('../projects/', import.meta.url))
const mib = bytes => (bytes / 1024 ** 2).toFixed(2) + ' MiB'
let total = 0
let saved = 0
let count = 0

console.log(write ? '正在压缩并写回图片' : '预览压缩效果，不修改文件')
for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(png|jpe?g|webp)$/i.test(entry.name)) continue
  const path = join(entry.parentPath, entry.name)
  const name = relative(root, path)
  try {
    const input = readFileSync(path)
    total += input.length
    const image = sharp(input)
    const { format, pages, depth } = await image.metadata()
    if (pages > 1 || depth !== 'uchar' || (format === 'png' && input.includes('acTL'))) continue

    image.autoOrient().keepIccProfile()
    if (format === 'png') image.png({ palette: true, quality: 80, compressionLevel: 9 })
    else if (format === 'jpeg') image.jpeg({ quality: 80, mozjpeg: true })
    else if (format === 'webp') image.webp({ quality: 80 })
    else continue

    const output = await image.toBuffer()
    // 收益较小时保留原图，减少重复有损编码。
    const delta = input.length - output.length
    if (delta < input.length * 0.2) continue
    if (write) {
      const temp = path + '.' + process.pid + '.tmp'
      writeFileSync(temp, output, { flag: 'wx' })
      renameSync(temp, path)
    }
    count++
    saved += delta
    console.log(name, '-' + Math.round(delta / input.length * 100) + '%')
  } catch (error) {
    console.error(name, error.message)
    process.exitCode = 1
  }
}

console.log(`${count} 张可压缩，${mib(total)} → ${mib(total - saved)}，节省 ${mib(saved)}`)
if (!write) console.log('确认后运行 npm run compress:images -- --write 覆盖原图')
