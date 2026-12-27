// Makes the small image copies that phones load. Runs before every build, so
// replacing a file in src/imports/ updates its phone copies automatically.
import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'src/imports'
const OUT = 'src/phone-images'
const SIZES = {
  thumb: { width: 480, height: 480, fit: 'outside', quality: 78 }, // circles, grids, stills
  large: { width: 1600, height: 2600, fit: 'inside', quality: 82 }, // pop-ups, comic pages
}

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f))
let made = 0
for (const [name, { quality, ...size }] of Object.entries(SIZES)) {
  await mkdir(path.join(OUT, name), { recursive: true })
  for (const file of files) {
    const from = path.join(SRC, file)
    const to = path.join(OUT, name, `${file}.webp`)
    const [a, b] = await Promise.all([stat(from), stat(to).catch(() => null)])
    if (b && b.mtimeMs >= a.mtimeMs) continue
    await sharp(from).rotate().resize({ ...size, withoutEnlargement: true }).webp({ quality }).toFile(to)
    made++
  }
}
console.log(`Phone images ready (${made} made, ${files.length} originals)`)
