import { $, fmt, layers, lesson, lay, gone, tx, ln, dot, right } from './kit.js';
import { sq, fromProj } from './metric.js';
import { coord, draw } from './triunghi.js';
const quest = lesson('proiectii');

/* ---------- Hero: bățul și umbra, apoi AD² = BD · DC ---------- */
{
  const A = [120, 190], B = [280, 100], y = 260, m = 4, n = 9, T = coord(m, n, 60, 240, 280);
  layers('heroPr',
    gone(2, ln([30, y], [370, y], '#a9b4c9', 3) + tx(360, y + 24, 'd', '#a9b4c9', 17) + ln(A, B, '#ffd23f', 6) + tx(A[0] - 14, A[1] - 4, 'A', '#ffd23f') + tx(B[0] + 14, B[1] - 4, 'B', '#ffd23f')) +
    lay(1, [A, B].map(P => ln(P, [P[0], y], '#5ad1ff', 2, 'stroke-dasharray="6 5"') + right([P[0], y], P, [370, y], 11)).join('') + ln([A[0], y], [B[0], y], '#5ad1ff', 7) + tx(A[0], y + 26, 'A′', '#5ad1ff') + tx(B[0], y + 26, 'B′', '#5ad1ff'), 2) +
    lay(2, draw(T) + tx((T.B[0] + T.D[0]) / 2, 262, m, '#ffd23f', 17) + tx((T.D[0] + T.C[0]) / 2, 262, n, '#5ad1ff', 17)) +
    lay(3, tx(T.D[0] + 18, 190, sq(fromProj(m, n).ad), '#4ade9b', 18) + tx(200, 300, 'AD² = 4 · 9 = 36, AD = 6', '#4ade9b', 18)),
    [['Un băț deasupra unei drepte', '#ffd23f'], ['Umbra A′B′: proiecția', '#5ad1ff'], ['Proiecțiile catetelor: BD și DC'], ['AD² = BD · DC', '#4ade9b']],
    [['Bățul', 'Segmentul AB stă înclinat deasupra dreptei d. Lumina cade perpendicular pe d.'], ['Proiecția', 'Din A și din B duci perpendiculare pe d. A′B′ e proiecția lui AB, mai scurtă decât el.'],
      ['În triunghi', 'Într-un triunghi dreptunghic, AD ⊥ BC. BD e proiecția lui AB, iar DC e proiecția lui AC.'], ['Înălțimea', 'Pătratul înălțimii e produsul proiecțiilor: 4 · 9 = 36, deci AD = 6.']]);
}

/* ---------- Laborator: bățul de 10 cm ---------- */
{
  const show = () => { const u = +$('#prU').value, r = u * Math.PI / 180, y = 195, L = 160, x = 70, B = [x + L * Math.cos(r), y - 15 - L * Math.sin(r)], A = [x, y - 15], p = 10 * Math.cos(r); $('#prUv').textContent = u;
    $('#prLab').innerHTML = ln([20, y], [340, y], '#a9b4c9', 2) + (u < 90 ? ln([A[0], y], [B[0], y], '#5ad1ff', 7) : dot([A[0], y], '#5ad1ff', 6)) + [A, B].map(P => ln(P, [P[0], y], '#5ad1ff', 1.5, 'stroke-dasharray="5 5"')).join('') + ln(A, B, '#ffd23f', 6) + tx(290, 60, '10 cm', '#ffd23f', 17);
    $('#prOut').textContent = `Proiecția ${[0, 60, 90].includes(u) ? '=' : '≈'} ${fmt(p, 1)} cm`; $('#prWhy').textContent = u === 0 ? 'Paralel cu masa: proiecția are toată lungimea bățului.' : u === 90 ? 'Perpendicular pe masă: proiecția e un punct.' : 'Cu cât unghiul e mai mare, cu atât proiecția e mai scurtă.'; };
  $('#prU').oninput = show; show();
}

/* ---------- Laborator: BD și DC ---------- */
{
  const show = () => { const m = +$('#inM').value, n = +$('#inN').value, { ad } = fromProj(m, n), t = sq(ad), T = coord(m, n, 32, 190, 296), w = !t.includes('√'); $('#inMv').textContent = m; $('#inNv').textContent = n;
    $('#inLab').innerHTML = `<path d="M${T.B[0]},190 A148,148 0 0 1 ${T.C[0]},190" fill="none" stroke="#3a4870" stroke-width="2" stroke-dasharray="4 5"/>` + draw(T);
    $('#inOut').textContent = `AD = √(${m} · ${n}) = ${w || t !== '√' + ad ? `√${ad} = ${t}` : t}${w ? '' : ` ≈ ${fmt(Math.sqrt(ad), 2)}`}`;
    $('#inWhy').textContent = m === n ? 'Proiecții egale: triunghiul e isoscel, iar AD e jumătate din ipotenuză.' : `Ipotenuza BC = ${m + n}. Vârful A stă mereu pe semicercul cu diametrul BC.`; };
  $('#inM').oninput = $('#inN').oninput = show; show();
}

quest();
