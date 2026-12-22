import { $, fmt, layers, lesson, lay, tx, ln, pg, right } from './kit.js';
import { sq, fromProj } from './metric.js';
import { coord, draw } from './triunghi.js';
const quest = lesson('teorema-catetei');

/* ---------- Hero: pătratul de pe AB și dreptunghiul BD × BC ---------- */
{
  const m = 9, n = 16, u = 5.3, { bc, ab } = fromProj(m, n), B = [120, 168], C = [B[0] + bc * u, B[1]], D = [B[0] + m * u, B[1]], A = [D[0], B[1] - 12 * u];
  const v = [A[1] - B[1], B[0] - A[0]], S = [B, A, [A[0] + v[0], A[1] + v[1]], [B[0] + v[0], B[1] + v[1]]], R = [B, D, [D[0], B[1] + bc * u], [B[0], B[1] + bc * u]];
  const mid = P => [P.reduce((s, p) => s + p[0], 0) / 4, P.reduce((s, p) => s + p[1], 0) / 4], lb = (P, t, c) => tx(mid(P)[0], mid(P)[1] + 6, t, c, 18);
  layers('heroTC',
    pg([A, B, C], '#e8edf7', '#16203a') + right(A, B, C, 11) + tx(A[0] + 8, A[1] - 8, 'A', '#e8edf7', 16) + tx(B[0] - 14, B[1] + 14, 'B', '#e8edf7', 16) + tx(C[0] + 14, C[1] + 6, 'C', '#e8edf7', 16) +
    lay(1, ln(A, D, '#a9b4c9', 2, 'stroke-dasharray="5 4"') + right(D, A, C, 8) + ln(B, D, '#ffd23f', 6) + tx(D[0] + 14, D[1] + 18, 'D', '#e8edf7', 16) + tx(325, 205, 'BD = 9', '#ffd23f', 17) + tx(325, 230, 'BC = 25', '#e8edf7', 17)) +
    lay(2, pg(S, '#ffd23f', '#4a4220') + lb(S, ab, '#ffd23f')) + lay(3, pg(R, '#5ad1ff', '#1b3a57') + lb(R, ab, '#5ad1ff') + tx(325, 262, '9 · 25 = 225', '#5ad1ff', 17) + tx(325, 290, 'AB = 15', '#4ade9b', 19)),
    [['Triunghi dreptunghic'], ['Proiecția catetei AB', '#ffd23f'], ['Pătratul de pe AB', '#ffd23f'], ['Dreptunghi cu aceeași arie', '#5ad1ff']],
    [['Triunghiul', 'Unghiul drept e în A, BC e ipotenuza.'], ['Proiecția', 'AD ⊥ BC, deci BD e proiecția catetei AB. BD = 9, BC = 25.'],
      ['Pătratul', 'Pătratul construit pe AB are aria AB².'], ['Dreptunghiul', 'Dreptunghiul cu laturile BD și BC are aria 9 · 25 = 225. E aceeași arie: AB² = 225, AB = 15.']]);
}

/* ---------- Laborator ---------- */
{
  const f = n => { const t = sq(n); return t.includes('√') ? `${t} ≈ ${fmt(Math.sqrt(n), 2)}` : t; };
  const show = () => { const m = +$('#tcM').value, n = +$('#tcN').value, r = fromProj(m, n), T = coord(m, n, 32, 190, 296); $('#tcMv').textContent = m; $('#tcNv').textContent = n;
    $('#tcLab').innerHTML = draw(T);
    $('#tcOut').innerHTML = `AB = ${f(r.ab)}<br>AC = ${f(r.ac)}`;
    $('#tcWhy').textContent = `BC = ${m} + ${n} = ${r.bc}. AB² = ${m} · ${r.bc} = ${r.ab}. AC² = ${n} · ${r.bc} = ${r.ac}. AD² = ${m} · ${n} = ${r.ad}.`; };
  $('#tcM').oninput = $('#tcN').oninput = show; show();
}

quest();
