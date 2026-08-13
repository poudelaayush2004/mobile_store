import productImage from './productImage'

// ── Deterministic hash (no Math.random / Date.now) ──────────────────────────
function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0
  return h >>> 0
}
function pick(arr, salt) {
  return arr[hash(String(salt)) % arr.length]
}

// ── Description templates (per category, pick 2-3 paragraphs) ───────────────
const DESC = {
  smartphones: [
    (n, b) => `The ${n} from ${b} is built for users who demand the best in mobile performance. With its premium materials and precision engineering, this flagship smartphone delivers a seamless experience from the moment you pick it up.`,
    () => `Its edge-to-edge display brings content to life with vibrant colors and deep blacks, while the powerful processor under the hood handles everything from multitasking to mobile gaming with ease. The camera system captures stunning photos in any lighting condition, from golden-hour portraits to low-light cityscapes.`,
    (n, b) => `Running the latest operating system, the ${n} integrates effortlessly into the ${b} ecosystem, offering features like fast wireless charging, extended battery life through the entire day, and intelligent software that adapts to the way you use your phone.`,
  ],
  earphones: [
    (n, b) => `The ${n} by ${b} delivers premium wireless audio in a compact, pocket-friendly design. Engineered with custom drivers and tuned by audio specialists, these earphones produce rich bass, clear mids, and detailed highs that elevate every track in your library.`,
    () => `Active noise cancellation blocks out the world so you can focus on what matters — your music, your podcast, or a moment of calm. When transparency mode is on, ambient sounds blend naturally so you never miss an important announcement or conversation.`,
    (n) => `With an ergonomic design and a selection of ear tip sizes, the ${n} stays comfortable through long listening sessions. The included charging case provides multiple full charges, giving you up to 30 hours of total listening time before you need to find an outlet.`,
  ],
  airpods: [
    (n, b) => `The ${n} from ${b} redefines the wireless audio experience with a design that feels like it was made specifically for your ears. Seamless pairing, crystal-clear call quality, and immersive sound make these an essential everyday companion.`,
    () => `With spatial audio support and personalized listening profiles, every track sounds the way the artist intended. The compact charging case slips effortlessly into a pocket, and quick access controls let you skip tracks, adjust volume, and answer calls without reaching for your phone.`,
    (n) => `Whether you're commuting, working out, or simply enjoying a quiet moment, the ${n} adapts to your world — keeping you connected without compromise.`,
  ],
  tablets: [
    (n, b) => `The ${n} from ${b} is a versatile tablet that bridges the gap between portability and power. Its stunning display transforms everyday tasks — from sketching and note-taking to streaming and browsing — into experiences that feel effortless.`,
    (n) => `Under the surface, a capable processor handles demanding apps and multitasking with room to spare. Hours of battery life mean you can leave the charger at home, while thoughtful accessories expand what the ${n} can do when you need more than a touchscreen.`,
    (n) => `Whether you're a student organizing class notes, a creative sketching your next idea, or someone who simply wants a beautiful screen for winding down at night, the ${n} rises to the occasion every time.`,
  ],
  headphones: [
    (n, b) => `The ${n} by ${b} delivers immersive, studio-quality sound in a comfortable over-ear design that you can wear for hours without fatigue. Tuned drivers and advanced audio processing reproduce every detail the way the artist intended.`,
    () => `Industry-leading active noise cancellation creates a personal sound bubble wherever you are — on a noisy commute, in an open-plan office, or anywhere in between. When you need to stay aware, transparency mode lets ambient sound in naturally.`,
    (n) => `Premium materials — from plush ear cushions to a lightweight yet sturdy headband — ensure the ${n} feels as good as it sounds. With up to 30 hours of wireless playback on a single charge, your music, podcasts, and calls go the distance.`,
  ],
  chargers: [
    (n, b) => `The ${n} from ${b} delivers fast, reliable power to all your devices in a design that's built to last. Intelligent charging technology detects what's plugged in and delivers the optimal wattage for safe, efficient power delivery.`,
    () => `Whether you're charging a smartphone, tablet, laptop, or multiple devices at once, this charger keeps things simple — no adapters, no guessing, just consistent power when you need it. Compact and travel-ready, it fits into a bag or carry-on without adding bulk.`,
    (n) => `Built with multiple layers of safety protection and certified to the highest standards, the ${n} gives you the confidence to plug in and power up every day without a second thought.`,
  ],
}

const SPEC_POOL = {
  smartphones: [
    { label: 'Display', values: ['6.9″ Super Retina XDR Pro OLED, 144Hz ProMotion', '6.9″ Dynamic AMOLED 3X, 144Hz', '6.8″ LTPO AMOLED, 144Hz', '6.82″ Fluid AMOLED, 144Hz'] },
    { label: 'Processor', values: ['A19 Pro Bionic', 'Snapdragon 8 Gen 5 for Galaxy', 'Google Tensor G5', 'Snapdragon 8 Gen 5'] },
    { label: 'Camera', values: ['50MP Main + 48MP Ultra Wide + 12MP Periscope Telephoto (5x)', '200MP Main + 12MP Ultra Wide + 50MP Periscope Telephoto (10x)', '50MP Main + 48MP Ultra Wide + 48MP Telephoto (5x)', '50MP Main + 48MP Ultra Wide + 64MP Periscope Telephoto (10x)'] },
    { label: 'Battery', values: ['4850 mAh, 50W wired, 25W MagSafe wireless', '5500 mAh, 65W wired, 50W wireless', '5200 mAh, 45W wired, 30W wireless', '5800 mAh, 120W SUPERVOOC, 50W wireless'] },
    { label: 'OS', values: ['iOS 19', 'Android 16 / One UI 7.1', 'Android 16', 'Android 16 / OxygenOS 16'] },
    { label: 'RAM', values: ['12 GB', '16 GB', '16 GB', '24 GB'] },
    { label: 'Weight', values: ['219 g', '229 g', '211 g', '218 g'] },
  ],
  earphones: [
    { label: 'Driver Size', values: ['11 mm custom driver', '10.5 mm dynamic driver', '8.4 mm dynamic driver', '6 mm balanced armature'] },
    { label: 'Active Noise Cancellation', values: ['Adaptive ANC', 'Intelligent ANC', 'Multi-point ANC', 'Hybrid ANC'] },
    { label: 'Battery Life', values: ['6h (30h with case)', '8h (32h with case)', '6h (24h with case)', '7h (28h with case)'] },
    { label: 'Bluetooth', values: ['5.3', '5.3 with LE Audio', '5.3', '5.2'] },
    { label: 'Weight', values: ['5.3 g per earbud', '5.5 g per earbud', '4.8 g per earbud', '6.0 g per earbud'] },
    { label: 'Water Resistance', values: ['IPX4', 'IP54', 'IPX4', 'IP55'] },
  ],
  airpods: [
    { label: 'Driver Size', values: ['Custom high-excursion driver', '11 mm dynamic driver', '10 mm dynamic driver'] },
    { label: 'Spatial Audio', values: ['Personalized Spatial Audio', 'Dynamic head tracking', 'Personalized Spatial Audio'] },
    { label: 'Battery Life', values: ['6h listening (30h total)', '5h listening (24h total)', '6h listening (30h total)'] },
    { label: 'Bluetooth', values: ['5.3', '5.3 with LE Audio', '5.0'] },
    { label: 'Weight', values: ['4.3 g per bud', '3.8 g per bud', '3.8 g per bud'] },
    { label: 'Water Resistance', values: ['IP54', 'IP54', 'None'] },
  ],
  tablets: [
    { label: 'Display', values: ['11″ Liquid Retina XDR, 120Hz', '12.4″ Dynamic AMOLED 2X, 120Hz', '10.9″ Liquid Retina, 60Hz', '10.95″ IPS LCD, 90Hz'] },
    { label: 'Processor', values: ['Apple M4', 'Snapdragon 8 Gen 2 for Galaxy', 'Apple M2', 'Google Tensor G2'] },
    { label: 'Camera', values: ['12MP Wide + 10MP Ultra Wide', '13MP Main + 8MP Ultra Wide', '12MP Wide + Landscape 12MP Ultra Wide', '8MP Main'] },
    { label: 'Battery', values: ['Up to 10 hours', 'Up to 14 hours', 'Up to 10 hours', 'Up to 12 hours'] },
    { label: 'OS', values: ['iPadOS 17', 'Android 14 / One UI 6', 'iPadOS 17', 'Android 14'] },
    { label: 'Weight', values: ['444 g', '732 g', '462 g', '493 g'] },
  ],
  headphones: [
    { label: 'Driver Size', values: ['30 mm dynamic driver', '40 mm dynamic driver', '42 mm dynamic driver', '38 mm dynamic driver'] },
    { label: 'Active Noise Cancellation', values: ['Industry-leading ANC', 'Adjustable ANC', 'Adaptive ANC', 'Hybrid ANC'] },
    { label: 'Battery Life', values: ['30 hours (ANC on)', '24 hours (ANC on)', '20 hours (ANC on)', '35 hours (ANC on)'] },
    { label: 'Bluetooth', values: ['5.2 with LDAC', '5.1 with aptX Adaptive', '5.3', '5.0'] },
    { label: 'Weight', values: ['250 g', '296 g', '385 g', '260 g'] },
    { label: 'Frequency Response', values: ['4 Hz – 40 kHz', '20 Hz – 20 kHz', '4 Hz – 40 kHz', '10 Hz – 38 kHz'] },
  ],
  chargers: [
    { label: 'Max Output', values: ['15W MagSafe', '65W USB-C PD', '65W GaN USB-C', '3-in-1, 15W per pad'] },
    { label: 'Ports', values: ['1x Lightning', '2x USB-C + 1x USB-A', '2x USB-C', '1x USB-C (input)'] },
    { label: 'Cable Included', values: ['USB-C to Lightning (1 m)', 'USB-C to USB-C (1.5 m)', 'USB-C to USB-C (1.2 m)', 'None (Qi pad)'] },
    { label: 'Compatibility', values: ['iPhone, AirPods, Apple Watch', 'All USB-C devices, MacBook, iPad', 'USB-C PD devices, MacBook Air', 'All Qi / MagSafe devices'] },
    { label: 'Dimensions', values: ['Ø 68 mm x 5 mm', '51 × 51 × 29 mm', '48 × 48 × 30 mm', '170 × 90 × 15 mm'] },
    { label: 'Safety', values: ['Qi Certified', 'MFi Certified, Overcurrent Protection', 'UL Listed, GaN Safe', 'Qi EPP Certified'] },
  ],
}

const COLOR_POOL = {
  smartphones: [
    { name: 'Deep Blue Titanium', hex: '#2a4a7c' },
    { name: 'Desert Titanium', hex: '#c9b896' },
    { name: 'White Titanium', hex: '#f0eee9' },
    { name: 'Black Titanium', hex: '#1c1c1e' },
    { name: 'Titanium Gray', hex: '#8e8e93' },
    { name: 'Galaxy AI Blue', hex: '#3b82f6' },
  ],
  earphones: [
    { name: 'White', hex: '#f5f5f7' },
    { name: 'Black', hex: '#1a1a2e' },
    { name: 'Lilac Purple', hex: '#8b5cf6' },
    { name: 'Midnight', hex: '#2c3e50' },
  ],
  airpods: [
    { name: 'White', hex: '#f5f5f7' },
    { name: 'Midnight', hex: '#2c3e50' },
    { name: 'Sky Blue', hex: '#7ec8e3' },
  ],
  tablets: [
    { name: 'Space Gray', hex: '#5f6368' },
    { name: 'Silver', hex: '#c0c0c0' },
    { name: 'Starlight', hex: '#faf0e6' },
    { name: 'Space Black', hex: '#1a1a2e' },
  ],
  headphones: [
    { name: 'Black', hex: '#1a1a2e' },
    { name: 'Silver', hex: '#c0c0c0' },
    { name: 'Midnight Blue', hex: '#1e2952' },
    { name: 'Platinum Silver', hex: '#e0e0e0' },
  ],
  chargers: [
    { name: 'White', hex: '#f5f5f7' },
    { name: 'Black', hex: '#1a1a2e' },
    { name: 'Silver', hex: '#c0c0c0' },
    { name: 'Navy', hex: '#2f4a78' },
  ],
}

const STORAGE_OPTIONS = {
  smartphones: ['128 GB', '256 GB', '512 GB', '1 TB'],
  tablets:     ['64 GB', '128 GB', '256 GB', '512 GB'],
}

const REVIEW_AUTHORS = [
  'Aarav K.', 'Sushma K.', 'Prakash T.', 'Pratiksha R.', 'Kiran W.', 'Manisha L.', 'Tenzin B.',
  'Sanjay D.', 'Kavita H.', 'Rojina P.', 'Suman F.', 'Nisha N.', 'Deepak J.', 'Sabina G.',
  'Nabin C.', 'Isha V.', 'Ramesh S.', 'Asha A.', 'Laxman H.', 'Anu Z.',
]

const REVIEW_TITLES = {
  5: ['Excellent product!', 'Best purchase this year', 'Absolutely love it', 'Exceeded every expectation', 'A masterpiece of design', 'Sound quality is superb'],
  4: ['Very happy overall', 'Great value for the money', 'Solid and reliable', 'Recommended by me', 'Does exactly what it promises', 'Really enjoying this'],
  3: ['Decent but room for improvement', 'Does the job', 'Average experience', 'Good not great', 'Meets basic expectations', 'Fair for the price'],
  2: ['Below expectations', 'Has some notable issues', 'Not quite there yet', 'Could be much better'],
  1: ['Very disappointed', 'Not as described', 'Would not recommend', 'Save your money'],
}

const REVIEW_BODIES = {
  5: [
    'After using this daily for several weeks, I can confidently say this is one of the best purchases I\'ve made. The build quality is outstanding, performance is flawless, and the design is absolutely premium.',
    'This product exceeded every expectation I had. Setup was a breeze, it looks and feels incredible, and everything just works seamlessly. Couldn\'t ask for more at this price point.',
    'From the moment I opened the box, I knew this was something special. The attention to detail is remarkable, and after weeks of use, I\'m even more impressed. Highly recommend to anyone on the fence.',
    'Truly exceptional. I\'ve owned many similar products over the years, and this is hands-down the best. The performance, design, and overall experience are in a league of their own.',
  ],
  4: [
    'Really solid product that delivers on its promises. I\'ve been using it for about a month now and the experience has been consistently positive. Minor quirks but nothing that takes away from the overall quality.',
    'Great value for the price. It does almost everything well, and the areas where it falls slightly short are easy to overlook when you consider what you\'re getting. Would recommend.',
    'Impressed with the quality and performance. It fits perfectly into my daily routine and has become something I rely on. The minor downsides don\'t take away from an otherwise excellent product.',
    'I\'m very satisfied with this purchase. It performs at a level that\'s hard to find in this price range. A few minor things could be improved, but overall it\'s a great buy.',
  ],
  3: [
    'It does what it\'s supposed to do, but nothing about it really stands out. The build quality is acceptable, performance is adequate, and there\'s nothing particularly wrong — but nothing that excites me either.',
    'A middling experience. Some aspects are quite good while others feel like afterthoughts. For the price, I expected a bit more polish in a few areas, but it\'s not a bad product by any means.',
    'Not bad, not great — it sits squarely in the middle. It handles basic tasks well, but don\'t expect to be blown away. Fair for what you pay, though.',
  ],
  2: [
    'I had higher expectations based on the description. While it works, there are some noticeable quality issues that take away from the experience. I\'ve seen better at this price.',
    'Below my expectations. The core functionality works, but the overall experience feels unpolished. Build quality could be better and I\'ve run into a few frustrating issues along the way.',
  ],
  1: [
    'Unfortunately this was a letdown. It didn\'t perform as advertised, and after a short time I noticed several issues that made it hard to recommend. I expected much more.',
    'Very disappointed with this purchase. The quality doesn\'t match the price, and I ran into problems early on. Not what I was hoping for.',
  ],
}

// ── Generate reviews deterministically ────────────────────────────────────────
function generateReviews(product) {
  const reviewCount = 6 + (hash(product.id + 'reviewCount') % 3) // 6-8 reviews
  const reviews = []
  for (let i = 0; i < reviewCount; i++) {
    const h = hash(product.id + 'rev' + i)
    // Weight rating distribution toward product's actual rating
    const base = product.rating
    const offset = (h % 3) - 1 // -1, 0, or 1
    const clampedOffset = base >= 4.7 ? Math.min(offset, 0) : base <= 4.2 ? Math.max(offset, 0) : offset
    const rating = Math.max(1, Math.min(5, Math.round(base + clampedOffset)))
    const tier = rating >= 5 ? 5 : rating >= 4 ? 4 : rating >= 3 ? 3 : rating >= 2 ? 2 : 1
    const dayOffset = h % 180
    const date = new Date()
    date.setDate(date.getDate() - dayOffset)
    reviews.push({
      id: i + 1,
      author: REVIEW_AUTHORS[h % REVIEW_AUTHORS.length],
      rating,
      date: date.toISOString().slice(0, 10),
      title: pick(REVIEW_TITLES[tier], product.id + 'title' + i),
      body: pick(REVIEW_BODIES[tier], product.id + 'body' + i),
      verified: h % 10 < 7,
    })
  }
  return reviews
}

// ── Public API ───────────────────────────────────────────────────────────────
export default function enrichProduct(product) {
  const cat = product.category
  const desc = DESC[cat] || DESC.smartphones
  const description = desc.map((fn) => fn(product.name, product.brand))

  // Specs — pick one value per row deterministically
  const specRows = (SPEC_POOL[cat] || SPEC_POOL.smartphones).map((row) => ({
    label: row.label,
    value: row.values[hash(product.id + row.label) % row.values.length],
  }))

  // Colors — pick 2-3 from the pool
  const colorPool = COLOR_POOL[cat] || COLOR_POOL.smartphones
  const colorCount = 2 + (hash(product.id + 'colorCount') % 2) // 2 or 3
  const usedIndices = new Set()
  const colors = []
  for (let i = 0; i < Math.min(colorCount, colorPool.length); i++) {
    let idx = (hash(product.id + 'color' + i) + i) % colorPool.length
    while (usedIndices.has(idx)) idx = (idx + 1) % colorPool.length
    usedIndices.add(idx)
    colors.push(colorPool[idx])
  }

  // Storage — phones/tablets get a subset; others null
  const storagePool = STORAGE_OPTIONS[cat]
  let storage = null
  if (storagePool) {
    const count = 2 + (hash(product.id + 'storageCount') % 2)
    storage = storagePool.slice(0, Math.min(count, storagePool.length))
  }

  // Gallery images
  const galleryImages = [0, 1, 2, 3].map((v) => productImage(product, v))

  return { ...product, description, specs: specRows, colors, storage, galleryImages, reviews: generateReviews(product) }
}
