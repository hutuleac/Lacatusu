import { $, $$, fmt, layers, lesson, plot, lay, gone, tx, dot, poly } from './kit.js';
import { freq, mean, modes } from './date.js';
const quest = lesson('statistica');
const frame = (x0, y0, ux, uy, ym) => plot({ x0, y0, ux, uy, xs: [0, 1, 2, 3, 4, 5, 6, 7], ys: Array.from({ length: ym / (ym > 7 ? 2 : 1) + 1 }, (_, i) => i * (ym > 7 ? 2 : 1)), fx: v => v ? v + 3 : '', xl: 'nota', yl: 'elevi' }); // axa începe la nota 4

/* ---------- Hero: 20 de note ---------- */
{
  const N = [8, 7, 6, 8, 9, 5, 7, 8, 10, 7, 6, 8, 7, 9, 8, 5, 6, 7, 9, 8], F = freq(N), { P, draw } = frame(56, 275, 42, 32, 6);
  const m = modes(N)[0], pt = ([v, f]) => P(v - 3, f);
  layers('heroF',
    gone(1, N.map((v, i) => tx(74 + (i % 7) * 42, 110 + Math.floor(i / 7) * 52, v, v === m ? '#ffd23f' : '#e8edf7', 24)).join('')) +
    lay(1, F.map(([v, f], i) => tx(120, 88 + i * 36, `nota ${v}`, v === m ? '#ffd23f' : '#e8edf7', 18) + `<rect x="180" y="${73 + i * 36}" width="${f * 22}" height="20" rx="4" fill="${v === m ? '#ffd23f' : '#5ad1ff'}"/>` + tx(196 + f * 22, 89 + i * 36, f, '#a9b4c9', 17)).join(''), 2) +
    lay(2, draw + F.map(p => dot(pt(p))).join('')) + lay(3, poly(F.map(pt)) + dot(pt([m, F.find(p => p[0] === m)[1]]), '#ffd23f', 9)),
    [['20 de note, amestecate'], ['Le numeri: frecvențele'], ['Punctele (notă, frecvență)', '#5ad1ff'], ['Poligonul frecvențelor', '#ffd23f']],
    [['Datele', 'Notele a 20 de elevi, în ordinea din catalog.'], ['Frecvențele', 'Numeri de câte ori apare fiecare notă. Nota 8 apare de 6 ori.'],
      ['Punctele', 'Nota pe orizontală, frecvența pe verticală: nota 8 cu frecvența 6 dă punctul (8, 6).'], ['Poligonul', `Unești punctele. Vârful arată cea mai frecventă notă: ${m}. Media e ${fmt(mean(N), 2)}.`]]);
}

/* ---------- Laborator: catalogul ---------- */
{
  const START = [7, 8, 8, 9, 10], MAX = 30; let N = [...START];
  $('#stAdd').innerHTML = [4, 5, 6, 7, 8, 9, 10].map(v => `<button class="chip" data-n="${v}" aria-label="Adaugă nota ${v}">${v}</button>`).join('');
  const draw = () => {
    const all = [4, 5, 6, 7, 8, 9, 10].map(v => [v, N.filter(x => x === v).length]), top = Math.max(6, ...all.map(p => p[1])), ym = top > 7 ? top + top % 2 : top, f = frame(36, 205, 42, 165 / ym, ym), md = N.length ? modes(N) : [];
    $('#stLab').innerHTML = f.draw + (N.length ? poly(all.map(([v, n]) => f.P(v - 3, n))) : '') + all.filter(p => p[1]).map(([v, n]) => dot(f.P(v - 3, n), md.includes(v) ? '#ffd23f' : '#5ad1ff', 7)).join('');
    $('#stOut').textContent = N.length ? `${N.length === 1 ? 'O notă' : N.length + (N.length > 19 ? ' de note' : ' note')}, media ${Number.isInteger(Math.round(mean(N) * 1e8) / 1e6) ? '' : '≈ '}${fmt(mean(N), 2)}` : 'Nicio notă încă';
    $('#stWhy').textContent = N.length ? `${md.length === 1 ? 'Cea mai frecventă notă' : 'Cele mai frecvente note'}: ${md.join(', ')} (de ${all.find(p => p[0] === md[0])[1]} ori). Ultimele note: ${N.slice(-8).join(', ')}.` + (N.length === MAX ? ' Catalogul e plin.' : '') : 'Apasă pe o notă de mai sus.';
  };
  $$('#stAdd button').forEach(b => b.onclick = () => { if (N.length < MAX) N.push(+b.dataset.n); draw(); });
  $('#stUndo').onclick = () => { N.pop(); draw(); }; $('#stReset').onclick = () => { N = [...START]; draw(); }; draw();
}

quest();
