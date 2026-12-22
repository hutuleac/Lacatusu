import { $, fmt, layers, lesson, lay, gone, tx, pg, right } from './kit.js';
import { at } from './asem.js';
const quest = lesson('triunghiuri-asemenea');

/* ---------- Hero: k = 2, aria × 4 ---------- */
{
  const A = [180, 80], B = [60, 280], C = [350, 280], M = at(A, B, .5), N = at(A, C, .5), P = at(B, C, .5);
  const S = [[100, 130], [40, 230], [185, 230]]; // la jumătate
  layers('heroTA',
    gone(1, pg(S, '#5ad1ff', '#16203a') + tx(54, 178, '2', '#e8edf7', 17) + tx(160, 178, '2,2', '#e8edf7', 17) + tx(112, 254, '2,5', '#e8edf7', 17)) +
    lay(1, pg([A, B, C], '#ffd23f', '#16203a')) + lay(1, tx(98, 178, '4', '#e8edf7', 17) + tx(288, 178, '4,4', '#e8edf7', 17) + tx(205, 306, '5', '#e8edf7', 17), 2) +
    lay(2, [[A, M, N], [M, B, P], [N, P, C]].map(t => pg(t, '#5ad1ff', '#1b3a57', 2.5)).join('') + pg([M, N, P], '#5ad1ff', '#24507a', 2.5) + [[A, M, N], [M, B, P], [M, N, P], [N, P, C]].map((t, i) => tx((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3 + 6, i + 1, '#4ade9b', 20)).join('')),
    [['Un triunghi mic', '#5ad1ff'], ['Laturile × 2, aceleași unghiuri', '#ffd23f'], ['Aria × 4', '#4ade9b']],
    [['Originalul', 'Un triunghi cu laturile de aproximativ 2, 2,2 și 2,5 cm.'], ['Mărit', 'Fiecare latură se dublează. Unghiurile nu se schimbă, deci forma rămâne aceeași: k = 2.'],
      ['Aria', 'În triunghiul mare încap 4 copii ale celui mic. Aria crește de k² = 4 ori.']]);
}

/* ---------- Laborator: 3-4-5 mărit de k ori ---------- */
{
  const T = [3, 4, 5], u = 19, draw = () => {
    const k = +$('#taK').value, [a, b, c] = T.map(x => x * k); $('#taKv').textContent = fmt(k, 1);
    const tri = (x, h, w, col, fill) => { const V = [x, 262], P = [x, 262 - h * u], Q = [x + w * u, 262]; return pg([V, P, Q], col, fill) + right(V, P, Q, 10) + tx(x - 14, 262 - h * u / 2 + 5, fmt(h, 1), col, 15) + tx(x + w * u / 2, 284, fmt(w, 1), col, 15); };
    $('#taLab').innerHTML = tri(24, 3, 4, '#5ad1ff', '#16203a') + tri(126, a, b, '#ffd23f', '#16203a') + tx(62, 24, 'original', '#5ad1ff', 15) + tx(270, 24, `k = ${fmt(k, 1)}`, '#ffd23f', 15);
    $('#taOut').textContent = `Laturi: ${[a, b, c].map(v => fmt(v, 1)).join('; ')}`;
    $('#taWhy').textContent = `Perimetrul: 12 · ${fmt(k, 1)} = ${fmt(12 * k, 1)}. Aria: 6 · ${fmt(k, 1)}² = ${fmt(6 * k * k, 2)}, adică de ${fmt(k * k, 2)} ori cea inițială.`;
  };
  $('#taK').oninput = draw; draw();
}

quest();
