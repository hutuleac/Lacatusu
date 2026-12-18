// Desene SVG refolosite: nucleu, atom cu straturi, puncte de valență.
import { shells } from './elements.js';
export const COL = { p: '#ff6b5e', n: '#a9b4c9', e: '#ffd23f', acc: '#5ad1ff' };

// Protoni și neutroni amestecați uniform, pe o spirală (centrul în 0,0).
export function nucleus(p, n, r = 9) {
  const out = [];
  for (let i = 0, pu = 0, nu = 0; i < p + n; i++) {
    const isP = nu >= n || (pu < p && pu / p <= nu / Math.max(n, 1));
    isP ? pu++ : nu++;
    const d = r * Math.sqrt(i), a = i * 2.39996;
    out.push(`<circle cx="${(d * Math.cos(a)).toFixed(1)}" cy="${(d * Math.sin(a)).toFixed(1)}" r="${r}" fill="${isP ? COL.p : COL.n}" stroke="#0b1020" stroke-width="1.5"/>`);
  }
  return `<g>${out.reverse().join('')}</g>`;
}

// Electronii pe straturi K, L, M, N. `counts` = [2, 8, 1] sau numărul total de electroni.
export function shellsSVG(counts, { R = [62, 104, 146, 184], spin = true, hl = -1, ghost = [] } = {}) {
  const c = Array.isArray(counts) ? counts : shells(counts);
  return c.map((k, s) => `<circle r="${R[s]}" fill="none" stroke="${s === hl ? COL.e : COL.acc}" stroke-opacity="${s === hl ? .8 : .3}" stroke-width="${s === hl ? 2 : 1}" stroke-dasharray="4 6"/>` +
    `<g class="${spin ? 'spin' : ''}" style="animation-duration:${12 + s * 6}s">` +
    Array.from({ length: k }, (_, i) => { const a = (i / Math.max(k, 1)) * Math.PI * 2 - Math.PI / 2; return `<circle cx="${(R[s] * Math.cos(a)).toFixed(1)}" cy="${(R[s] * Math.sin(a)).toFixed(1)}" r="7" fill="${ghost.includes(s + ':' + i) ? 'none' : COL.e}" ${ghost.includes(s + ':' + i) ? `stroke="${COL.e}" stroke-dasharray="2 3"` : ''}/>`; }).join('') +
    '</g>').join('');
}

export const SPIN_CSS = '<style>.spin{animation:spin linear infinite;transform-origin:0 0}@keyframes spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.spin{animation:none}}</style>';

// Simbol cu electronii de valență ca puncte (notația Lewis), centrul în 0,0.
export function lewis(sym, dots, { size = 46, color = '#eef1f8', extra = 0 } = {}) {
  const pos = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const order = [0, 1, 2, 3, 0, 1, 2, 3]; const per = [0, 0, 0, 0];
  for (let i = 0; i < dots + extra; i++) per[order[i]]++;
  let k = 0, out = '';
  per.forEach((cnt, side) => {
    for (let j = 0; j < cnt; j++) {
      const [x, y] = pos[side], off = cnt === 2 ? (j ? 7 : -7) : 0, d = size * .78;
      const isExtra = k++ >= dots;
      out += `<circle cx="${x * d + (y ? off : 0)}" cy="${y * d + (x ? off : 0)}" r="5" fill="${isExtra ? COL.acc : COL.e}"/>`;
    }
  });
  return `<text x="0" y="${size * .35}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${color}" font-family="Bricolage, sans-serif">${sym}</text>${out}`;
}
