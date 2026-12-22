import { $, fmt, layers, lesson, lay, tx, ln, pg, right, wedge } from './kit.js';
import { TRIG } from './metric.js';
const quest = lesson('trigonometrie');

/* ---------- Hero: panta de 10%, la scară ---------- */
{
  const s = 3.1, A = [38, 210], B = [38 + 100 * s, 210], C = [B[0], 210 - 10 * s], u = Math.atan(.1) * 180 / Math.PI;
  layers('heroTr',
    pg([A, B, C], '#e8edf7', '#16203a') + `<g transform="translate(200 98)"><polygon points="0,-34 38,30 -38,30" fill="#e8edf7" stroke="#ff6b5e" stroke-width="6" stroke-linejoin="round"/>${tx(0, 20, '10%', '#0b1020', 17)}</g>` +
    lay(1, right(B, A, C, 9) + ln(A, B, '#5ad1ff', 5) + ln(B, C, '#ffd23f', 5) + tx(200, 238, '100 m', '#5ad1ff', 17) + tx(B[0] + 4, C[1] - 12, '10 m', '#ffd23f', 17)) +
    lay(2, tx(200, 274, 'tg u = 10/100 = 0,1', '#e8edf7', 19)) + lay(3, wedge(A, B, C, 90, '#4ade9b', 'opacity=".6"') + tx(200, 306, `u ≈ ${fmt(u, 1)}°`, '#4ade9b', 20)),
    [['Indicatorul: pantă de 10%'], ['La 100 m, urci 10 m'], ['Tangenta unghiului'], ['Doar vreo 6 grade', '#4ade9b']],
    [['Drumul', 'Desenul e la scară. O pantă de 10% pare mică, dar un camion o simte din plin.'], ['Raportul', '100 m pe orizontală, 10 m pe verticală.'],
      ['Tangenta', 'tg u = cateta opusă / cateta alăturată = 10/100 = 0,1.'], ['Unghiul', 'Unghiul cu tangenta 0,1 are aproximativ 5,7°. 10% nu înseamnă 10°.']]);
}

$('#trTab').innerHTML = Object.entries(TRIG).map(([u, v]) => `<tr><td>${u}°</td>${v.map(x => `<td>${x}</td>`).join('')}</tr>`).join('');

/* ---------- Laborator: ipotenuza de 10 cm ---------- */
{
  const show = () => { const u = +$('#trU').value, r = u * Math.PI / 180, L = 215, V = [40, 222], Q = [40 + L * Math.cos(r), 222], P = [Q[0], 222 - L * Math.sin(r)], e = TRIG[u], d = [Math.sin(r), Math.cos(r), Math.tan(r), 1 / Math.tan(r)]; $('#trUv').textContent = u;
    $('#trLab').innerHTML = pg([V, Q, P], '#e8edf7', '#16203a') + wedge(V, Q, P, 34, '#4ade9b', 'opacity=".7"') + right(Q, V, P, 10) + ln(V, Q, '#5ad1ff', 5) + ln(Q, P, '#ffd23f', 5) + tx(V[0] - 14, 228, 'u', '#4ade9b') + tx(Q[0] + 52, (222 + P[1]) / 2 + 6, `${u === 30 ? '' : '≈ '}${fmt(10 * d[0], 1)}`, '#ffd23f', 17) + tx((V[0] + Q[0]) / 2, 246, `${u === 60 ? '' : '≈ '}${fmt(10 * d[1], 1)}`, '#5ad1ff', 16) + tx((V[0] + P[0]) / 2 - 20, (222 + P[1]) / 2 - 12, '10', '#e8edf7', 17);
    $('#trOut').innerHTML = ['sin', 'cos', 'tg', 'ctg'].map((n, i) => `${n} ${u}° ${e ? '= ' + e[i] : '≈ ' + fmt(d[i], 3)}`).join('<br>');
    $('#trWhy').textContent = u === 45 ? 'La 45° catetele sunt egale.' : u > 45 ? 'Peste 45°, cateta opusă e mai lungă decât cea alăturată: tangenta e mai mare decât 1.' : 'Sub 45°, cateta opusă e mai scurtă decât cea alăturată: tangenta e mai mică decât 1.'; };
  $('#trU').oninput = show; show();
}

quest();
