// Turns the hotel's source photos into web-ready WebP files.
//   node scripts/optimize-images.mjs "../HANSA Content for Website"
// Each photo is written twice: <name>.webp (max 1800px) and <name>-sm.webp (max 760px).
// A manifest with the real dimensions goes to app/data/images.json so <Pic> can
// reserve space and avoid layout shift.
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const src = process.argv[2]
if (!src) {
  console.error('Usage: node scripts/optimize-images.mjs <content-folder>')
  process.exit(1)
}

const OUT = 'public/images'
const MANIFEST = 'app/data/images.json'
fs.mkdirSync(OUT, { recursive: true })

const s = (...p) => path.join(src, ...p)

const photos = {
  // exterior + rooftop
  'pool-day': s('Roof Top Swimming Pool.jpeg'),
  'pool-night': s('Copy of 602633540.jpg'),
  'pool-loungers': s('Copy of 201550336.jpg'),
  'pool-lap': s('Copy of 352640901.jpg'),
  'building': s('Hotel-Building.jpg.jpeg'),
  'building-sky': s('Copy of Building-view-3.jpg'),
  'security': s('18. Security.jpeg'),
  'award-sata': s('01.jpeg'),
  'offer-breakfast': s('02.jpg'),

  // dining + events
  'goldberg': s('16. Restaurant.JPG'),
  'h-cafe': s('The H Cafe.png'),
  'boardroom': s('PDR 02.png'),
  'banquet-gold': s('pdr 03.jpeg'),
  'banquet-white': s('pdr.png'),

  // wellness
  'spa-suite': s('14. Spa.jpg'),
  'gym-functional': s('GYM', '01 (2).png'),
  'gym-cardio': s('GYM', '01 (3).png'),
  'gym-floor': s('GYM', '01 (4).png'),
  'gym-treadmills': s('GYM', '01 (5).png'),
  'gym-dumbbells': s('GYM', '01 (6).png'),

  // rooms
  'room-studio-deluxe': s('Room Photos', 'Studio Deluxe Room (220 SQF).jpg'),
  'room-executive-deluxe': s('Room Photos', '3. Executive Deluxe Room (250 Square Feet).jpg'),
  'room-premium-deluxe': s('Room Photos', 'Premium Deluxe (280 Square Feet).jpg'),
  'room-premium-twin': s('Room Photos', '4. Premium Twin Room (300 Square Feet).jpg'),
  'room-business-class': s('Room Photos', '5. Business Class (300 Square feet).jpg'),
  'room-royal-suite': s('Room Photos', 'Royal Suite (600 Square Feet).jpg'),
  'room-royal-living': s('Room Photos', 'Royal Suite Living Room (Adjacent) - 300 SF.jpg'),
  'room-royal-kitchen': s('Room Photos', '7. Kitchen (Adjucent to only Royal Suite).jpg'),
  'room-desk': s('Room Photos', 'Executive Business Desk.jpeg'),
  'room-sofa': s('Room Photos', 'In Room Sofa.jpeg'),
  'room-minibar': s('Room Photos', 'Mini Bar .jpg'),
  'bath-vanity': s('Room Washrrom', '19. Washroom.jpg'),
  'bath-amenities': s('Room Washrrom', 'Wash Room Amenities.jpg'),
  'bath-toiletries': s('Room Washrrom', 'Wash Room Facilities.png'),
  'bath-shower': s('Room Washrrom', 'Wash Room.png'),

  // HANSA Bar
  'bar-lounge': s('Bar', '01 (1).png'),
  'bar-lounge-wide': s('Bar', '01 (31).png'),
  'bar-panorama': s('Bar', '01 (26).png'),
  'bar-cocktail-red': s('Bar', '01 (1).jpg'),
  'bar-espresso-martini': s('Bar', '01 (10).png'),
  'bar-whisky-sour': s('Bar', '01 (19).png'),
  'bar-bartender': s('Bar', '01 (15).png'),
  'bar-counter': s('Bar', '01 (30).png'),
  'bar-jars': s('Bar', '01 (29).png'),
  'bar-berry': s('Bar', '01 (5).png'),
  'bar-colada': s('Bar', '01 (28).png'),
  'bar-gin-tonic': s('Bar', '01 (47).png'),
  'bar-lineup': s('Bar', '01 (24).png'),
  'bar-negroni': s('Bar', '01 (37).png'),
}

// The panorama was exported with white bands above and below.
const trimmed = new Set(['bar-panorama'])

const manifest = {}
for (const [name, file] of Object.entries(photos)) {
  let base = sharp(file).rotate()
  if (trimmed.has(name)) base = sharp(await base.trim({ threshold: 20 }).toBuffer())
  const meta = await base.metadata()
  const big = await base.clone().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(path.join(OUT, `${name}.webp`))
  await base.clone().resize({ width: 760, withoutEnlargement: true }).webp({ quality: 74, effort: 5 }).toFile(path.join(OUT, `${name}-sm.webp`))
  manifest[name] = { w: big.width, h: big.height }
  console.log(name.padEnd(24), `${meta.width}x${meta.height} -> ${big.width}x${big.height}`)
}

// Logo mark: the hotel's own transparent PNG (Hansa/logo-hansa.png, next to the content folder).
const mark = path.resolve(src, '..', 'logo-hansa.png')
const png = (img) => img.png({ compressionLevel: 9, palette: false })
await png(sharp(mark).resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })).toFile(path.join(OUT, 'logo-mark.png'))
await png(sharp(mark).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })).toFile('public/favicon.png')
// iOS fills transparency with black, so the home-screen icon sits on ivory with some breathing room.
await png(sharp({ create: { width: 180, height: 180, channels: 4, background: '#f7f4ee' } })
  .composite([{ input: await sharp(mark).resize(140, 140, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(), gravity: 'center' }]))
  .toFile('public/apple-touch-icon.png')
console.log('logo-mark.png, favicon.png, apple-touch-icon.png')

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`\n${Object.keys(manifest).length} photos -> ${OUT}, manifest -> ${MANIFEST}`)
