// Downloads the main partner logos from unchainedsummit.com into public/brand,
// resizes them, and writes public/brand/manifest.json. The site picks them up automatically.
//   npm run assets && npm run build
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { PARTNERS } from '../src/content.js'

const out = new URL('../public/brand/', import.meta.url)
await mkdir(out, { recursive: true })
const manifest = {}
const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`HTTP ${r.status}`); return Buffer.from(await r.arrayBuffer()) }

/** Transparent logos become solid white so the wall reads as one set. Logos on a solid box are skipped (the name stays as text). */
export async function whiteLogo(buf) {
  const { data, info } = await sharp(buf).ensureAlpha().trim().resize({ height: 160, withoutEnlargement: true }).raw().toBuffer({ resolveWithObject: true })
  let clear = 0
  for (let i = 0; i < data.length; i += 4) { if (data[i + 3] < 20) clear++; data[i] = data[i + 1] = data[i + 2] = 255 }
  if (clear / (data.length / 4) < 0.15) return null
  return sharp(data, { raw: info }).webp({ quality: 90 }).toBuffer()
}

const jobs = [
  ...PARTNERS.headline.map((p) => [p.logo, `logo-${p.name.toLowerCase().replace(/\W+/g, '-')}.webp`, whiteLogo]),
]
for (const [url, file, work] of jobs) {
  try {
    const b = await work(await get(url))
    if (!b) { console.log('text kept ', file, '(logo has a solid background)'); continue }
    await writeFile(new URL(file, out), b); manifest[url] = `brand/${file}`; console.log('saved     ', file)
  } catch (e) { console.log('not found ', file, e.message) }
}
await writeFile(new URL('manifest.json', out), JSON.stringify(manifest, null, 2))
console.log(`${Object.keys(manifest).length} of ${jobs.length} files ready`)
