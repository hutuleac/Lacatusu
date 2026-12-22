import { $, fmt, layers, lesson, tx, ln, dot, lay } from './kit.js';
import { linear } from './alg.js';
const quest = lesson('probleme-ecuatii');

/* ---------- Hero: vârstele, 40 + x = 3(10 + x) ---------- */
{
  const x = linear(2, -10).x, u = 7, x0 = 40; // 2x − 10 = 0
  const bar = (y, a, w, c, t) => `<rect x="${x0 + a * u}" y="${y}" width="${w * u}" height="34" fill="#16203a" stroke="${c}" stroke-width="3"/>${tx(x0 + (a + w / 2) * u, y + 24, t, c, 17)}`;
  layers('heroP',
    `<text x="${x0}" y="72" font-size="16" fill="#a9b4c9">tatăl</text><text x="${x0}" y="142" font-size="16" fill="#a9b4c9">fiul</text>` +
    bar(80, 0, 40, '#5ad1ff', '40') + bar(150, 0, 10, '#ffd23f', '10') +
    lay(1, bar(80, 40, x, '#4ade9b', 'x') + bar(150, 10, x, '#4ade9b', 'x')) +
    lay(2, [0, 1, 2].map(i => bar(200, i * (10 + x), 10 + x, '#ffd23f', '10 + x')).join('')) +
    lay(2, tx(200, 268, '40 + x = 3(10 + x)')) + lay(3, tx(200, 304, `x = ${x}`, '#4ade9b', 24)),
    [['Azi'], ['Peste x ani', '#4ade9b'], ['De trei ori vârsta fiului', '#ffd23f'], ['Peste 5 ani: 45 și 15', '#4ade9b']],
    [['Azi', 'Tatăl are 40 de ani, fiul are 10.'],
      ['+ x', 'Trec x ani pentru amândoi: 40 + x și 10 + x.'],
      ['Ecuația', 'Bara tatălui trebuie să fie cât trei bare ale fiului: 40 + x = 3(10 + x).'],
      ['Soluția', '40 + x = 30 + 3x, deci 2x = 10 și x = 5. Proba: 45 = 3 · 15.']]);
}

/* ---------- Laborator: doi bicicliști ---------- */
{
  const D = 60, X = km => 30 + km * 5, y = 100;
  const h = min => min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ''}`;
  const draw = () => {
    const a = +$('#peA').value, b = +$('#peB').value, t = +$('#peT').value / 60, T = D / (a + b), tt = Math.min(t, T);
    $('#peAv').textContent = a; $('#peBv').textContent = b; $('#peTv').textContent = h(+$('#peT').value);
    const A = X(a * tt), B = X(D - b * tt), met = t >= T;
    $('#peLab').innerHTML = ln([X(0), y], [X(D), y], '#a9b4c9', 3) + tx(X(0), y + 28, '0 km', '#a9b4c9', 14) + tx(X(D), y + 28, '60 km', '#a9b4c9', 14) +
      ln([X(0), y], [A, y], '#ffd23f', 6) + ln([X(D), y], [B, y], '#5ad1ff', 6) + dot([A, y], '#ffd23f', 9) + dot([B, y], '#5ad1ff', 9) +
      tx(Math.max(A, 45), y - 20, 'Ana', '#ffd23f', 16) + tx(Math.min(B, 305), y - (Math.min(B, 305) - Math.max(A, 45) < 70 ? 42 : 20), 'Bogdan', '#5ad1ff', 16) + (met ? tx(180, 160, `S-au întâlnit la ${fmt(a * T, 1)} km`, '#4ade9b', 16) : '');
    const ex = Number.isInteger(Math.round(T * 1e9) / 1e7);
    $('#peOut').textContent = `${a}t + ${b}t = 60`;
    $('#peWhy').textContent = `${a + b}t = 60, deci t ${ex ? '=' : '≈'} ${fmt(T, 2)} h. ` + (met ? 'Drumurile lor, adunate, fac 60 km.' : `Acum au parcurs împreună ${fmt((a + b) * t, 1)} km din 60.`);
  };
  ['peA', 'peB', 'peT'].forEach(i => $('#' + i).oninput = draw); draw();
}

quest();
