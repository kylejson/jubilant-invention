// Resizes the supplied originals in /images into WebP files in /public/assets.
// Run with `npm run images` after changing an original. The output is committed.
import { mkdir, rm, stat } from 'node:fs/promises'
import sharp from 'sharp'

const OUT = 'public/assets'

// output name: [original, widths, crop?]
const images = {
  hero: ['TBrand-VCA-Header-D.jpg', [1280, 1920, 2560]],
  // Phones only ever show this part of the hero. The offset keeps object-position: 72% true
  'hero-tall': [
    'TBrand-VCA-Header-D.jpg',
    [704, 1056, 1408],
    { left: 829, top: 0, width: 1408, height: 1440 },
  ],
  motif: ['TBrand-VCA-Motif.png', [160, 320, 480]],
  collection: ['TBrand-VCA-1-D.jpg', [1280, 1920, 2560]],
  'collection-tall': ['TBrand-VCA-1-M.jpg', [660, 990]],
  necklace: ['TBrand-VCA-2-D.jpg', [1440, 2160, 2880, 4320]],
  'necklace-tall': ['TBrand-VCA-2-M.jpg', [660, 990]],
  pendant: ['TBrand-VCA-3.jpg', [720, 1080, 1440]],
  ...Object.fromEntries(
    [1, 2, 3, 4, 5, 6].map((n) => [`timeline-${n}`, [`TBrand-VCA-Timeline-${n}.jpg`, [400, 750, 1125]]]),
  ),
}

await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })

for (const [name, [file, widths, crop]] of Object.entries(images)) {
  for (const width of widths) {
    let image = sharp(`images/${file}`)
    if (crop) image = image.extract(crop)
    const out = `${OUT}/${name}-${width}.webp`
    await image.resize({ width }).webp({ quality: 80, effort: 6 }).toFile(out)
    console.log(out, `${Math.round((await stat(out)).size / 1024)} KB`)
  }
}
