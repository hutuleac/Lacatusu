import { $, layers, lesson, plot, lay, gone, tx, dot, ln, board, axes, SNAP } from './kit.js';
import { product, quadrant } from './date.js';
import { nr } from './alg.js';
const quest = lesson('produs-cartezian');

/* ---------- Hero: {1, 2, 3} × {1, 2} devine puncte ---------- */
{
  const A = [1, 2, 3], B = [1, 2], prs = product(A, B), { P, draw } = plot({ x0: 90, y0: 280, ux: 70, uy: 65, xs: [0, 1, 2, 3], ys: [0, 1, 2], xl: 'x', yl: 'y' });
  layers('heroC',
    gone(2, tx(200, 90, 'A = {1, 2, 3}', '#ffd23f', 20) + tx(200, 124, 'B = {1, 2}', '#5ad1ff', 20)) +
    lay(1, prs.map(([a, b], i) => tx(100 + (a - 1) * 100, 185 + (b - 1) * 46, `(<tspan fill="#ffd23f">${a}</tspan>, <tspan fill="#5ad1ff">${b}</tspan>)`, '#e8edf7', 22)).join(''), 2) +
    lay(2, draw + prs.map(p => dot(P(...p))).join('')) +
    lay(3, ln(P(3, 0), P(3, 2), '#5ad1ff', 4) + ln(P(0, 0), P(3, 0), '#ffd23f', 4) + dot(P(3, 2), '#4ade9b', 9) + tx(P(3, 2)[0] + 34, P(3, 2)[1] - 12, '(3, 2)', '#4ade9b', 18)),
    [['Două mulțimi'], ['A × B: 3 · 2 = 6 perechi'], ['Fiecare pereche, un punct', '#5ad1ff'], ['3 la dreapta, 2 în sus', '#4ade9b']],
    [['Mulțimile', 'Din A alegi primul număr al perechii, din B pe al doilea.'],
      ['Perechile', 'Toate perechile (a, b) formează produsul cartezian A × B. Sunt 3 · 2 = 6.'],
      ['Punctele', 'Primul număr e pe orizontală, al doilea pe verticală. Șase perechi, șase puncte.'],
      ['(3, 2)', 'Punctul (3, 2): abscisa 3, ordonata 2. Perechea (2, 3) ar fi alt punct.']]);
}

/* ---------- Laborator: punctul M ---------- */
(async () => {
  const b = await board($('#pcLab'), axes(6)); if (!b) return;
  const M = b.create('point', [3, 2], { name: 'M', ...SNAP });
  for (const f of [() => [M.X(), 0], () => [0, M.Y()]]) b.create('segment', [M, f], { strokeColor: '#ffd23f', strokeWidth: 2, dash: 2, highlight: false, fixed: true });
  const at = () => [Math.round(M.X()) || 0, Math.round(M.Y()) || 0], show = ([x, y]) => `(${nr(x)}, ${nr(y)})`;
  let T;
  const update = () => { const [x, y] = at(); $('#pcOut').textContent = `M${show([x, y])}: ${quadrant(x, y)}`; $('#pcWhy').textContent = `Simetricul față de Ox: ${show([x, -y || 0])}. Față de Oy: ${show([-x || 0, y])}.`; $('#pcFb').textContent = ''; };
  const next = () => { const old = T, r = () => Math.floor(Math.random() * 11) - 5; do T = [r(), r()]; while (String(T) === String(at()) || String(T) === String(old)); $('#pcTask').innerHTML = `Ținta: du punctul M în <b>${show(T)}</b>.`; $('#pcFb').textContent = ''; };
  $('#pcCheck').onclick = () => { const [x, y] = at(), ok = x === T[0] && y === T[1], fb = $('#pcFb'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
    fb.textContent = ok ? 'Lovit! Încearcă altă țintă.' : x === T[1] && y === T[0] ? 'Ai inversat coordonatele: întâi pe orizontală, apoi pe verticală.' : `Ești în ${show([x, y])}. Ținta are abscisa ${nr(T[0])} și ordonata ${nr(T[1])}.`; };
  $('#pcNew').onclick = next; b.on('update', update); update(); next();
})();

quest();
