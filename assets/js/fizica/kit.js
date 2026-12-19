// Unelte comune lecțiilor de fizică: numere ca în manual, săgeți SVG, butoane segmentate, misiunea.
import { initPage, mountQuest, pickQuestions, $, $$ } from '../common.js';
import { BANK } from '../../data/fizica/bank.js';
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
// săgeată de la (x1, y1) la (x2, y2), cu vârf plin
export function arrow(x1, y1, x2, y2, c, w = 5, dash = '') {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 7 + w;
  if (Math.hypot(x2 - x1, y2 - y1) < 2) return '';
  const p = t => `${x2 - h * Math.cos(a + t)},${y2 - h * Math.sin(a + t)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2 - h * .6 * Math.cos(a)}" y2="${y2 - h * .6 * Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/><polygon points="${x2},${y2} ${p(.45)} ${p(-.45)}" fill="${c}"/>`;
}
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
