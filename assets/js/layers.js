// Animații pe straturi în SVG, cu GSAP prin mountSteps. Folosite la matematică și la limbi străine.
import { $, $$ } from './common.js';
import { mountSteps } from './steps.js';
// titlul de sus al unui pas din animație
export const cap = (id, t, c, o = 0, x = 200, y = 34) => `<text id="${id}" x="${x}" y="${y}" text-anchor="middle" font-size="19" font-weight="800" fill="${c}" opacity="${o}">${t}</text>`;
// trecere între două titluri, în cronologia GSAP
export const swap = (tl, out, inn, at) => tl.to(out, { opacity: 0, duration: .3 }, at).to(inn, { opacity: 1, duration: .3 }, at + '+=.2');
export const setAttrs = (sel, attrs) => $$(sel).forEach(el => Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)));
export const ln = (P, Q, c = '#e8edf7', w = 3, extra = '') => `<line x1="${P[0]}" y1="${P[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
export const tx = (x, y, t, c = '#e8edf7', s = 18, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${c}" ${extra}>${t}</text>`;
// strat care apare la pasul i și, dacă dai out, dispare la pasul out
export const lay = (i, inner, out) => `<g class="k${i}${out ? ' o' + out : ''}" opacity="0">${inner}</g>`;
export const gone = (i, inner) => `<g class="o${i}">${inner}</g>`; // vizibil de la început, dispare la pasul i
// animație pe straturi: la pasul i apar .k{i}, dispar .o{i} și se schimbă titlul; move[i](tl, etichetă) adaugă mișcare
export function layers(id, svg, caps, steps, { move = {}, x = 200, y = 34 } = {}) {
  const root = $('#' + id), all = s => $$(s, root), N = steps.length;
  root.innerHTML = svg + caps.map(([t, c], i) => cap(`${id}c${i}`, t, c || '#e8edf7', i ? 0 : 1, x, y)).join('');
  return mountSteps(root.parentElement, {
    steps,
    build(tl) {
      for (let i = 0; i < N; i++) {
        const at = 's' + i, k = all('.k' + i), o = all('.o' + i);
        tl.addLabel(at, i ? '+=.5' : 0).to({}, { duration: .8 }, at);
        if (k.length) tl.to(k, { opacity: 1, duration: .6 }, at);
        if (o.length) tl.to(o, { opacity: 0, duration: .4 }, at);
        if (i) swap(tl, `#${id}c${i - 1}`, `#${id}c${i}`, at);
        move[i]?.(tl, at);
      }
      tl.addLabel('s' + N, '+=.6');
    },
    final() {
      all('[class]').forEach(g => { if (/\bo\d/.test(g.getAttribute('class'))) g.setAttribute('opacity', 0); else if (/\bk\d/.test(g.getAttribute('class'))) g.setAttribute('opacity', 1); });
      caps.forEach((_, i) => $(`#${id}c${i}`).setAttribute('opacity', i === N - 1 ? 1 : 0));
    },
  });
}
