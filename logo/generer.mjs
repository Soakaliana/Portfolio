// Dessine les logos : lettres tracées sur une grille (hauteur 70, graisse 15), sans police externe.
import fs from 'fs'
const T = 15
const L = {
  K: [69, '<path d="M7.5 0V70M68 -10L10 44M24 26L66 82"/>'],
  E: [50, '<path d="M7.5 0V70M0 7.5H50M0 35H45M0 62.5H50"/>'],
  V: [62, '<path d="M4 -10L31 76L58 -10"/>'],
  I: [15, '<path d="M7.5 0V70"/>'],
  N: [60, '<path d="M7.5 0V70M52.5 0V70M5 -4L55 74"/>'],
  A: [64, '<path d="M3 82L32 -8L61 82M14 48H50"/>'],
  O: [64, '<rect x="7.5" y="7.5" width="49" height="55" rx="23"/>'],
  P: [56, '<path d="M7.5 0V70M0 7.5H32A16.5 16.5 0 0 1 32 40.5H0"/>'],
  R: [59, '<path d="M7.5 0V70M0 7.5H33A16 16 0 0 1 33 39.5H0M27 36L58 86"/>'],
  Y: [62, '<path d="M1 -10L31 38L61 -10M31 34V70"/>'],
  S: [56, '<path d="M49 20C46 11 39 7.5 28 7.5C15 7.5 8.5 12.5 8.5 20C8.5 29 16 31.5 28 34.5C41 37.5 48 41 48 49.5C48 58 40 62.5 28 62.5C16 62.5 8.5 58 6 48"/>'],
}
let uid = 0
const letter = (c, x, y, s, color) => {
  const [w, d] = L[c], id = `c${uid++}`
  return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s})"><clipPath id="${id}"><rect width="${w}" height="70"/></clipPath><g clip-path="url(#${id})" fill="none" stroke="${color}" stroke-width="${T}" stroke-miterlimit="10">${d}</g></g>`
}
/** Écrit un mot justifié sur une largeur donnée. */
const word = (t, x, y, width, s, color) => {
  const sum = [...t].reduce((a, c) => a + L[c][0] * s, 0), gap = (width - sum) / (t.length - 1)
  let out = ''
  for (const c of t) { out += letter(c, x, y, s, color); x += L[c][0] * s + gap }
  return out
}
const svg = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`
const NAVY = '#16324f', BLUE = '#1e88e5', DEEP = '#1565c0'

// 1. La pile : un conteneur par mot du nom
{
  const W = 330, H = 72, dx = 34, dy = 20, gap = 5
  const rows = [['KEVIN', NAVY, '#0e2338', '#2c4d70', 0], ['ANNOP', DEEP, '#0e4a92', '#3f86d6', 0], ['SORAYA', BLUE, '#1467b4', '#63b0f3', 0]]
  let b = ''
  for (let i = 2; i >= 0; i--) {
    const [t, front, side, top, off] = rows[i], x = off, y = dy + i * (H + gap)
    if (i === 0) b += `<path d="M${x} ${y}l${dx} ${-dy}h${W}l${-dx} ${dy}z" fill="${top}"/>`
    b += `<path d="M${x + W} ${y}l${dx} ${-dy}v${H}l${-dx} ${dy}z" fill="${side}"/><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${front}"/>`
    b += word(t, x + 24, y + 15, W - 48, 0.6, '#fff')
  }
  fs.writeFileSync('1-pile.svg', svg(W + dx, dy + 3 * H + 2 * gap, b, 'Kevin Annop Soraya'))
}
// 2. La touche : une touche de clavier marquée K, avec le nom complet
const key = `<rect x="0" y="6" width="150" height="144" rx="26" fill="${NAVY}"/><rect x="9" y="9" width="132" height="128" rx="21" fill="#c9d3de"/><rect x="19" y="9" width="112" height="106" rx="17" fill="#fff"/>` + letter('K', 42, 27, 1, BLUE)
{
  let b = key
  const names = [['KEVIN', 0.62, NAVY], ['ANNOP', 0.44, BLUE], ['SORAYA', 0.44, BLUE]]
  b += word('KEVIN', 178, 14, 262, 0.92, NAVY) + word('ANNOP', 178, 105, 112, 0.31, BLUE) + word('SORAYA', 307, 105, 133, 0.31, BLUE)
  fs.writeFileSync('2-touche.svg', svg(440, 150, b, 'Kevin Annop Soraya'))
  fs.writeFileSync('2-touche-icone.svg', svg(150, 150, key, 'K'))
}
// 3. Le monogramme KAS : les trois initiales soudées, le A plein comme un bloc
{
  const kas = (k, a, s) => letter('K', 0, 0, 2, k) + `<path d="M130 140L172 0H192L234 140Z" fill="${a}"/>` + letter('S', 236, 0, 2, s)
  fs.writeFileSync('3-kas.svg', svg(348, 140, kas(NAVY, BLUE, NAVY), 'KAS'))
  fs.writeFileSync('3-kas-clair.svg', svg(348, 140, kas('#fff', '#63b0f3', '#fff'), 'KAS'))
}

// ---- Série simple : une seule idée par logo, en version normale et claire (fond sombre)
const SKY = '#63b0f3'
for (const [suffix, ink, accent] of [['', NAVY, BLUE], ['-clair', '#fff', SKY]]) {
  const save = (name, w, h, body, title) => fs.writeFileSync(`${name}${suffix}.svg`, svg(w, h, body, title))
  // 4. K = une barre et un chevron de code
  const id = `k${uid++}`
  const code = `<rect width="29" height="140" fill="${ink}"/><clipPath id="${id}"><rect width="138" height="140"/></clipPath><path clip-path="url(#${id})" d="M132.6 -20L58 70L132.6 160" fill="none" stroke="${accent}" stroke-width="30" stroke-miterlimit="10"/>`
  save('4-code', 138, 140, code, 'K')
  save('4-code-nom', 560, 140, code + word('KEVIN', 178, 0, 382, 1.16, ink) + word('ANNOP', 178, 104, 170, 0.51, accent) + word('SORAYA', 366, 104, 194, 0.51, accent), 'Kevin Annop Soraya')
  // 5. KEVIN, le E en trois barres (une pile de serveurs)
  const bars = [0, 27.5, 55].map((y) => `<rect x="84" y="${y}" width="50" height="15" fill="${accent}"/>`).join('')
  save('5-kevin', 318, 70, letter('K', 0, 0, 1, ink) + bars + letter('V', 145, 0, 1, ink) + letter('I', 222, 0, 1, ink) + letter('N', 255, 0, 1, ink), 'Kevin')
  // 6. K et le curseur d'un terminal
  save('6-curseur', 128, 70, letter('K', 0, 0, 1, ink) + `<rect x="78" y="55" width="50" height="15" fill="${accent}"/>`, 'K')
  // 7. K découpé dans un carré plein
  save('7-carre', 140, 140, `<rect width="140" height="140" fill="${suffix ? '#fff' : BLUE}"/>` + letter('K', 38, 28, 1.2, suffix ? NAVY : '#fff'), 'K')
  // 8. KAS, le A sans barre
  const a = `<path d="M75 70L101 0H118L144 70H127L109.5 21L92 70Z" fill="${accent}"/>`
  save('8-kas', 212, 70, letter('K', 0, 0, 1, ink) + a + letter('S', 154, 0, 1, ink), 'KAS')
}

// ---- KAS affiné : hauteur 100, graisse 22 partout, 8 unités entre les lettres
const kasFin = (ink, accent) => {
  const id = `f${uid++}`
  return `<clipPath id="${id}"><rect width="97" height="100"/></clipPath>`
    + `<path d="M0 0H22V100H0Z" fill="${ink}"/><path clip-path="url(#${id})" d="M100.4 -20L36 50L100.4 120" fill="none" stroke="${ink}" stroke-width="22" stroke-miterlimit="10"/>`
    + `<path d="M105 100L143 0H167L205 100H181L155 31.6L129 100Z" fill="${accent}"/>`
    + `<path transform="translate(213 0)" d="M77 11H30.5A19.5 19.5 0 0 0 30.5 50H49.5A19.5 19.5 0 0 1 49.5 89H3" fill="none" stroke="${ink}" stroke-width="22"/>`
}
for (const [suffix, ink, accent] of [['', NAVY, BLUE], ['-clair', '#fff', SKY]]) {
  fs.writeFileSync(`kas-final${suffix}.svg`, svg(293, 100, kasFin(ink, accent), 'KAS'))
  fs.writeFileSync(`kas-final-nom${suffix}.svg`, svg(293, 132, kasFin(ink, accent)
    + word('KEVIN', 0, 117, 75, 0.2, ink) + word('ANNOP', 92, 117, 82, 0.2, ink) + word('SORAYA', 191, 117, 102, 0.2, ink), 'Kevin Annop Soraya'))
}
fs.writeFileSync('kas-final-icone.svg', svg(400, 400, `<rect width="400" height="400" fill="${NAVY}"/><g transform="translate(53.5 150)">${kasFin('#fff', SKY)}</g>`, 'KAS'))
