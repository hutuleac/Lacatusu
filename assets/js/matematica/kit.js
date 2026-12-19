// Unelte comune lecțiilor de matematică: numere ca în manual, butoane segmentate, misiunea.
import { initPage, mountQuest, pickQuestions, $, $$ } from '../common.js';
import { BANK } from '../../data/matematica/bank.js';
import { fmt as fmt0 } from '../fmt.js';
export { $, $$ };
export { mountSteps } from '../steps.js';
// 1 000, nu 1.000
export const fmt = (x, d) => fmt0(x, d).replace(/\./g, '\u202f');
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// butoane .seg: apăsarea marchează butonul și cheamă on(buton)
export const seg = (id, on) => $$(`#${id} button`).forEach(b => b.onclick = () => {
  $$(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', x === b)); on?.(b);
});
export const val = id => +$(`#${id} [aria-pressed=true]`).dataset.v;
// titlul de sus al unui pas din animație
export const cap = (id, t, c, o = 0, x = 200, y = 34) => `<text id="${id}" x="${x}" y="${y}" text-anchor="middle" font-size="19" font-weight="800" fill="${c}" opacity="${o}">${t}</text>`;
// trecere între două titluri, în cronologia GSAP
export const swap = (tl, out, inn, at) => tl.to(out, { opacity: 0, duration: .3 }, at).to(inn, { opacity: 1, duration: .3 }, at + '+=.2');
export const setAttrs = (sel, attrs) => $$(sel).forEach(el => Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)));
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
