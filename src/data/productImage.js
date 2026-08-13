import { Smartphone, Headphones, Tablet, Zap } from 'lucide-react'

const categoryMeta = {
  smartphones: { Icon: Smartphone, bg: '#dbe4f0', fg: '#0e1730' },
  earphones:   { Icon: Headphones, bg: '#ede9fe', fg: '#7c3aed' },
  airpods:     { Icon: Headphones, bg: '#e0f2fe', fg: '#0369a1' },
  tablets:     { Icon: Tablet,     bg: '#dbe4f0', fg: '#0e1730' },
  headphones:  { Icon: Headphones, bg: '#ede9fe', fg: '#7c3aed' },
  chargers:    { Icon: Zap,        bg: '#fef3c7', fg: '#d97706' },
}

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// Four gallery compositions: main, angled, close-up detail, lifestyle.
function compositions(bg, fg, brand) {
  return [
    // 0 — main (front view)
    `<rect width='400' height='400' fill='${bg}'/><rect x='140' y='100' width='120' height='200' rx='16' fill='${fg}' opacity='0.08'/><rect x='165' y='125' width='70' height='140' rx='8' fill='${fg}' opacity='0.15'/><circle cx='200' cy='290' r='6' fill='${fg}' opacity='0.15'/><rect x='185' y='105' width='30' height='4' rx='2' fill='${fg}' opacity='0.12'/><text x='200' y='355' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='600' fill='${fg}' opacity='0.55'>${brand}</text>`,
    // 1 — angled, with glare and a silhouette behind
    `<rect width='400' height='400' fill='${bg}'/><rect x='172' y='96' width='120' height='200' rx='16' fill='${fg}' opacity='0.05'/><g transform='rotate(-8 200 200)'><rect x='140' y='100' width='120' height='200' rx='16' fill='${fg}' opacity='0.10'/><rect x='165' y='125' width='70' height='140' rx='8' fill='${fg}' opacity='0.18'/><rect x='150' y='128' width='100' height='16' rx='8' fill='white' opacity='0.32'/><circle cx='200' cy='290' r='6' fill='${fg}' opacity='0.18'/><rect x='185' y='105' width='30' height='4' rx='2' fill='${fg}' opacity='0.15'/></g><text x='200' y='355' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='600' fill='${fg}' opacity='0.55'>${brand}</text>`,
    // 2 — zoomed detail: sensor/camera module
    `<rect width='400' height='400' fill='${bg}'/><rect x='74' y='74' width='252' height='252' rx='32' fill='white' opacity='0.4'/><rect x='100' y='100' width='200' height='200' rx='24' fill='${fg}' opacity='0.10'/><circle cx='160' cy='160' r='32' fill='${fg}' opacity='0.30'/><circle cx='160' cy='160' r='12' fill='${bg}'/><circle cx='242' cy='160' r='22' fill='${fg}' opacity='0.24'/><circle cx='242' cy='160' r='8' fill='${bg}'/><rect x='140' y='228' width='120' height='10' rx='5' fill='${fg}' opacity='0.14'/><text x='200' y='372' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='600' fill='${fg}' opacity='0.55'>${brand}</text>`,
    // 3 — lifestyle: floating with grounding shadow
    `<rect width='400' height='400' fill='${bg}'/><circle cx='96' cy='118' r='18' fill='${fg}' opacity='0.07'/><circle cx='308' cy='152' r='12' fill='${fg}' opacity='0.07'/><circle cx='90' cy='258' r='10' fill='${fg}' opacity='0.07'/><rect x='140' y='100' width='120' height='200' rx='16' fill='${fg}' opacity='0.10'/><rect x='165' y='125' width='70' height='140' rx='8' fill='${fg}' opacity='0.18'/><circle cx='200' cy='290' r='6' fill='${fg}' opacity='0.18'/><rect x='185' y='105' width='30' height='4' rx='2' fill='${fg}' opacity='0.15'/><ellipse cx='200' cy='326' rx='72' ry='10' fill='${fg}' opacity='0.12'/><ellipse cx='200' cy='328' rx='46' ry='6' fill='${fg}' opacity='0.16'/><text x='200' y='368' text-anchor='middle' font-family='system-ui,sans-serif' font-size='13' font-weight='600' fill='${fg}' opacity='0.55'>${brand}</text>`,
  ]
}

export default function productImage(product, variant = 0) {
  if (product.image) return product.image
  const { bg, fg } = categoryMeta[product.category] || { bg: '#f1f5f9', fg: '#0e1730' }
  const frames = compositions(escapeXml(bg), escapeXml(fg), escapeXml(product.brand))
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'>${frames[variant % frames.length]}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}