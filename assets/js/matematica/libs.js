// JSXGraph (figuri pe care le tragi) și KaTeX (formule), încărcate doar la nevoie, cu stare de rezervă.
const css = href => { if (!document.querySelector(`link[href="${href}"]`)) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href })); };
let jxg;
export function loadJXG() {
  return jxg ??= import('jsxgraph').then(m => {
    css('https://cdn.jsdelivr.net/npm/jsxgraph@1.14.4/distrib/jsxgraph.css');
    const J = m.default; const O = J.Options;
    // temă închisă: accent pentru puncte, linii deschise
    O.point = { ...O.point, fillColor: '#5ad1ff', strokeColor: '#5ad1ff', size: 7, label: { ...O.point.label, strokeColor: '#e8edf7', fontSize: 16 } };
    O.text = { ...O.text, strokeColor: '#e8edf7', fontSize: 15 };
    O.line.strokeColor = '#a9b4c9';
    O.polygon = { ...O.polygon, fillColor: '#5ad1ff', fillOpacity: 0.12, borders: { ...O.polygon.borders, strokeColor: '#e8edf7', strokeWidth: 2.5 } };
    O.precision = { ...O.precision, touch: 30, hasPoint: 6 }; // zona de atingere mare pe telefon
    return J;
  }).catch(() => null);
}
// tablă: întoarce null dacă JSXGraph nu s-a încărcat; atunci se afișează rezerva din el.dataset.fallback
export async function board(el, opts = {}) {
  const J = await loadJXG();
  if (!J) { el.classList.add('nojxg'); el.innerHTML = `<p class="mute">${el.dataset.fallback || 'Figura interactivă nu s-a putut încărca. Restul lecției merge.'}</p>`; return null; }
  if (!el.id) el.id = 'jxg' + Math.random().toString(36).slice(2);
  return J.JSXGraph.initBoard(el.id, { boundingbox: [-1, 7, 9, -1], keepAspectRatio: true, axis: false, showCopyright: false,
    showNavigation: false, pan: { enabled: false }, zoom: { enabled: false }, ...opts });
}
let kx;
export async function tex(el, src) {
  kx ??= import('katex').then(m => { css('https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.css'); return m.default; }).catch(() => null);
  const K = await kx;
  if (K) K.render(src, el, { throwOnError: false }); else el.textContent = src;
}
