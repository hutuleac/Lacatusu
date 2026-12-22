import { $, layers, lesson, plot, lay, gone, tx, dot, ln, poly } from './kit.js';
const quest = lesson('dependente');

/* ---------- Hero: 4 lei kilogramul ---------- */
{
  const k = 4, xs = [1, 2, 3, 4, 5], { X, Y, P, draw } = plot({ x0: 60, y0: 275, ux: 38, uy: 6.2, xs: [0, 1, 2, 3, 4, 5, 6, 7, 8], ys: [0, 8, 16, 24, 32], xl: 'kg', yl: 'lei' });
  const cell = (x, y, t, c) => `<rect x="${x}" y="${y}" width="52" height="44" fill="#16203a" stroke="#3a4870" stroke-width="2"/>${tx(x + 26, y + 29, t, c, 18)}`;
  layers('heroG',
    gone(1, ['kg', ...xs].map((v, i) => cell(44 + i * 52, 120, v, '#ffd23f')).join('') + ['lei', ...xs.map(v => k * v)].map((v, i) => cell(44 + i * 52, 164, v, '#5ad1ff')).join('')) +
    lay(1, draw + xs.map(v => dot(P(v, k * v))).join('')) + lay(2, ln(P(0, 0), P(8, 32), '#5ad1ff', 3)) +
    lay(3, ln(P(7, 0), P(7, 28), '#ffd23f', 3, 'stroke-dasharray="6 6"') + ln(P(7, 28), P(0, 28), '#4ade9b', 3, 'stroke-dasharray="6 6"') + dot(P(7, 28), '#4ade9b', 8) + tx(X(3), Y(28) - 10, '28 de lei', '#4ade9b', 17)),
    [['Tabelul: 4 lei kilogramul'], ['Fiecare coloană, un punct', '#5ad1ff'], ['Punctele sunt pe o dreaptă', '#5ad1ff'], ['7 kg costă 28 de lei', '#4ade9b']],
    [['Tabelul', 'Fiecărei cantități îi corespunde un singur preț.'], ['Punctele', 'Coloana 3 kg, 12 lei devine punctul (3, 12).'],
      ['Graficul', 'Prețul e direct proporțional cu masa: y = 4x, o dreaptă care pornește din origine.'], ['Citirea', 'Urci de la 7 kg până la dreaptă, apoi mergi la stânga: 28 de lei. Verificare: 4 · 7 = 28.']]);
}

/* ---------- Citirea graficului: temperatura ---------- */
{
  const t = [4, 3, 2, 6, 11, 15, 12, 8, 5], { X, Y, P, draw } = plot({ x0: 36, y0: 205, ux: 37, uy: 11, xs: [0, 1, 2, 3, 4, 5, 6, 7, 8], ys: [0, 5, 10, 15], fx: v => v * 3, xl: 'ora', yl: '°C' });
  const mx = Math.max(...t), mn = Math.min(...t);
  const show = () => { const i = +$('#grT').value, h = i * 3; $('#grTv').textContent = h;
    $('#grTemp').innerHTML = draw + poly(t.map((v, j) => P(j, v))) + ln(P(i, 0), P(i, t[i]), '#ffd23f', 2, 'stroke-dasharray="5 5"') + ln(P(0, t[i]), P(i, t[i]), '#ffd23f', 2, 'stroke-dasharray="5 5"') + dot(P(i, t[i]), '#ffd23f', 8);
    $('#grOut').textContent = `La ora ${h}: ${t[i]} °C`;
    $('#grWhy').textContent = t[i] === mx ? 'Punctul cel mai de sus: temperatura maximă a zilei.' : t[i] === mn ? 'Punctul cel mai de jos: temperatura minimă a zilei.' : i === 8 ? 'Ziua s-a încheiat: graficul a coborât de la ora 15.' : t[i + 1] > t[i] ? 'Graficul urcă: temperatura crește.' : 'Graficul coboară: temperatura scade.'; };
  $('#grT').oninput = show; show();
}

/* ---------- Laborator: taxiul ---------- */
{
  const { P, X, Y, draw } = plot({ x0: 40, y0: 235, ux: 29, uy: 3.3, xs: [0, 2, 4, 6, 8, 10], ys: [0, 10, 20, 30, 40, 50, 60], xl: 'km', yl: 'lei' });
  const show = () => { const b = +$('#txB').value, k = +$('#txK').value, x = +$('#txX').value, y = b + k * x; [['txB', b], ['txK', k], ['txX', x]].forEach(([i, v]) => $(`#${i}v`).textContent = v);
    $('#txLab').innerHTML = draw + ln(P(0, b), P(10, b + 10 * k), '#5ad1ff', 4) + ln(P(x, 0), P(x, y), '#ffd23f', 2, 'stroke-dasharray="5 5"') + ln(P(0, y), P(x, y), '#ffd23f', 2, 'stroke-dasharray="5 5"') + dot(P(0, b), '#ff6b5e', 6) + dot(P(x, y), '#ffd23f', 8);
    $('#txOut').textContent = `y = ${b ? b + ' + ' : ''}${k === 1 ? '' : k}x; pentru x = ${x}, y = ${y} lei`;
    $('#txWhy').textContent = b ? `Graficul pornește din (0, ${b}), punctul roșu: plătești și pentru 0 km. Costul nu e direct proporțional cu distanța.` : 'Fără preț de pornire, graficul trece prin origine: costul e direct proporțional cu distanța.'; };
  ['txB', 'txK', 'txX'].forEach(i => $('#' + i).oninput = show); show();
}

quest();
