// Unelte comune lecțiilor de matematică: numere ca în manual, butoane segmentate, misiunea.
import { initPage, mountQuest, pickQuestions, $, $$ } from '../common.js';
import { BANK } from '../../data/matematica/bank.js';
import { fmt as fmt0 } from '../fmt.js';
export { $, $$ };
import { ln, tx } from '../layers.js';
export { mountSteps } from '../steps.js';
export * from '../layers.js';
// 1 000, nu 1.000
export const fmt = (x, d) => fmt0(x, d).replace(/\./g, '\u202f');
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// butoane .seg: apăsarea marchează butonul și cheamă on(buton)
export const seg = (id, on) => $$(`#${id} button`).forEach(b => b.onclick = () => {
  $$(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', x === b)); on?.(b);
});
export const val = id => +$(`#${id} [aria-pressed=true]`).dataset.v;
// slugs: lecțiile din care vin întrebările (la recapitulare, toată unitatea)
export function lesson(slug, n = 7, slugs = [slug]) {
  initPage();
  return () => mountQuest($('#quest'), slug, () => pickQuestions(slugs.flatMap(s => BANK[s]), n));
}
export { board, tex } from './libs.js';
// coordonatele unui punct JSXGraph
export const xy = P => [P.X(), P.Y()];
// arc de unghi în SVG: vârful V, laturile spre P și Q, raza r (unghiul mai mic de 180°)
export function wedge(V, P, Q, r, fill, extra = '') {
  const a = Math.atan2(P[1] - V[1], P[0] - V[0]), b = Math.atan2(Q[1] - V[1], Q[0] - V[0]);
  let d = b - a; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
  const p = t => `${V[0] + r * Math.cos(t)},${V[1] + r * Math.sin(t)}`;
  return `<path d="M${V[0]},${V[1]} L${p(a)} A${r},${r} 0 0 ${d > 0 ? 1 : 0} ${p(a + d)}Z" fill="${fill}" ${extra}/>`;
}
// eticheta unui vârf, împinsă în afara figurii, departe de centrul c
export const vlabel = (V, c, t, col = '#e8edf7', k = 18) => {
  const dx = V[0] - c[0], dy = V[1] - c[1], n = Math.hypot(dx, dy) || 1;
  return `<text x="${V[0] + k * dx / n}" y="${V[1] + k * dy / n + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${col}">${t}</text>`;
};
// bucăți de desen SVG
export const pg = (pts, c = '#e8edf7', fill = 'none', w = 3, extra = '') => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
export const dot = (P, c = '#5ad1ff', r = 6) => `<circle cx="${P[0]}" cy="${P[1]}" r="${r}" fill="${c}"/>`;
// semnul de unghi drept în V, spre P și Q
export const right = (V, P, Q, s = 14, c = '#a9b4c9') => {
  const u = R => { const n = Math.hypot(R[0] - V[0], R[1] - V[1]); return [(R[0] - V[0]) / n * s, (R[1] - V[1]) / n * s]; }, p = u(P), q = u(Q);
  return `<path d="M${V[0] + p[0]},${V[1] + p[1]} l${q[0]},${q[1]} L${V[0] + q[0]},${V[1] + q[1]}" fill="none" stroke="${c}" stroke-width="2"/>`;
};
// sistem de axe în SVG: X, Y transformă valorile în pixeli; draw() dă rețeaua, axele și gradațiile
export function plot({ x0, y0, ux, uy, xs, ys, xl = '', yl = '', fx = v => v, fy = v => v }) {
  const X = v => x0 + v * ux, Y = v => y0 - v * uy, xm = xs.at(-1), ym = ys.at(-1), xa = Math.min(0, xs[0]), ya = Math.min(0, ys[0]), g = '#25304d', m = '#a9b4c9';
  const draw = xs.map(v => ln([X(v), Y(ya)], [X(v), Y(ym)], g, 1) + (v || !xa ? tx(X(v), Y(0) + 20, fx(v), m, 13) : '')).join('') +
    ys.map(v => ln([X(xa), Y(v)], [X(xm), Y(v)], g, 1) + (v ? `<text x="${X(0) - 8}" y="${Y(v) + 5}" text-anchor="end" font-size="13" font-weight="700" fill="${m}">${fy(v)}</text>` : '')).join('') +
    ln([X(xa), Y(0)], [X(xm) + 12, Y(0)], m, 2) + ln([X(0), Y(ya)], [X(0), Y(ym) - 12], m, 2) +
    (xl ? `<text x="${X(xm) + 12}" y="${Y(0) + 38}" text-anchor="end" font-size="14" font-weight="700" fill="${m}">${xl}</text>` : '') + (yl ? `<text x="${X(0) + 10}" y="${Y(ym) - 8}" font-size="14" font-weight="700" fill="${m}">${yl}</text>` : '');
  return { X, Y, P: (x, y) => [X(x), Y(y)], draw };
}
export const poly = (pts, c = '#5ad1ff', w = 3, extra = '') => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
// opțiuni pentru o tablă JSXGraph cu axe și rețea, de la −n la n
export const axes = (n = 6) => {
  const ax = { strokeColor: '#a9b4c9', highlight: false, ticks: { insertTicks: false, ticksDistance: 2, minorTicks: 1, majorHeight: -1, strokeColor: '#3a4870', strokeOpacity: .6, label: { fontSize: 12, strokeColor: '#a9b4c9', highlight: false } } };
  return { boundingbox: [-n - .7, n + .7, n + .7, -n - .7], axis: true, defaultAxes: { x: ax, y: ax } };
};
export const SNAP = { snapToGrid: true, snapSizeX: 1, snapSizeY: 1 };
