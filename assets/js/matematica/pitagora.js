import { $, fmt, layers, lesson, lay, gone, tx, ln, pg, dot, right } from './kit.js';
import { sq, isRight } from './metric.js';
import { at } from './asem.js';
const quest = lesson('pitagora');

/* ---------- Hero: sfoara 3-4-5 ---------- */
{
  const u = 22, V = [150, 212], P = [150, 212 - 3 * u], Q = [150 + 4 * u, 212], knots = (A, B, n) => Array.from({ length: n }, (_, i) => dot(at(A, B, i / n), '#ffd23f', 5)).join('');
  const w = [3 * u, -4 * u], H = [P, Q, [Q[0] + w[0], Q[1] + w[1]], [P[0] + w[0], P[1] + w[1]]], U = [V, P, [V[0] - 3 * u, P[1]], [V[0] - 3 * u, V[1]]], O = [V, Q, [Q[0], V[1] + 4 * u], [V[0], V[1] + 4 * u]];
  const big = (() => { const s = 44, v = [112, 262], p = [112, 262 - 3 * s], q = [112 + 4 * s, 262]; return { v, p, q }; })();
  layers('heroPi',
    gone(1, ln([32, 170], [368, 170], '#e8edf7', 3) + knots([32, 170], [368, 170], 12) + dot([368, 170], '#ffd23f', 5) + tx(200, 215, '12 intervale egale', '#a9b4c9', 17)) +
    lay(1, pg([big.v, big.p, big.q], '#e8edf7') + knots(big.v, big.p, 3) + knots(big.p, big.q, 5) + knots(big.q, big.v, 4) + tx(big.v[0] - 22, 202, '3') + tx(200, 290, '4') + tx(216, 184, '5'), 3) + lay(2, right(big.v, big.p, big.q, 24, '#4ade9b'), 3) +
    lay(3, pg(U, '#ffd23f', '#4a4220') + pg(O, '#5ad1ff', '#1b3a57') + pg(H, '#4ade9b', '#1d4a3a') + pg([V, P, Q]) + right(V, P, Q, 11) + tx(V[0] - 33, 185, '9', '#ffd23f', 20) + tx(V[0] + 44, 262, '16', '#5ad1ff', 20) + tx(227, 142, '25', '#4ade9b', 20)),
    [['O sfoară cu noduri', '#ffd23f'], ['O întinzi: 3, 4 și 5'], ['Unghiul e drept', '#4ade9b'], ['9 + 16 = 25', '#4ade9b']],
    [['Sfoara', '12 intervale egale între noduri. Capetele se leagă între ele.'], ['Triunghiul', 'O întinzi în dreptul nodurilor, ca laturile să aibă 3, 4 și 5 intervale: 3 + 4 + 5 = 12.'],
      ['Unghiul', 'Unghiul dintre laturile de 3 și 4 iese drept, fără echer.'], ['Pătratele', '3² + 4² = 9 + 16 = 25 = 5². Reciproca teoremei lui Pitagora spune că triunghiul e dreptunghic.']]);
}

/* ---------- Laborator: ipotenuza ---------- */
{
  const show = () => { const a = +$('#piA').value, b = +$('#piB').value, n = a * a + b * b, t = sq(n), w = !t.includes('√'), u = 15.5, V = [60, 215], P = [60, 215 - a * u], Q = [60 + b * u, 215]; $('#piAv').textContent = a; $('#piBv').textContent = b;
    $('#piLab').innerHTML = pg([V, P, Q], '#e8edf7', '#16203a') + right(V, P, Q, 11) + ln(V, P, '#ffd23f', 5) + ln(V, Q, '#5ad1ff', 5) + ln(P, Q, '#4ade9b', 5) + tx(V[0] - 24, (V[1] + P[1]) / 2 + 6, a, '#ffd23f') + tx((V[0] + Q[0]) / 2, 239, b, '#5ad1ff') + tx((P[0] + Q[0]) / 2 + 28, (P[1] + Q[1]) / 2 - 8, t, '#4ade9b');
    $('#piOut').textContent = `BC = √(${a}² + ${b}²) = √${n}${t === '√' + n ? '' : ' = ' + t}${w ? '' : ` ≈ ${fmt(Math.sqrt(n), 2)}`}`;
    $('#piWhy').textContent = w ? `${Math.min(a, b)}, ${Math.max(a, b)}, ${t}: un triplet de numere pitagoreice.` : `${n} nu e pătrat perfect, deci ipotenuza e un număr irațional.`; };
  $('#piA').oninput = $('#piB').oninput = show; show();
}

/* ---------- Laborator: reciproca ---------- */
{
  const show = () => { const s = ['reA', 'reB', 'reC'].map(i => { const v = +$('#' + i).value; $(`#${i}v`).textContent = v; return v; }), [a, b, c] = [...s].sort((x, y) => x - y), S = a * a + b * b, C = c * c, ok = isRight(a, b, c), tri = a + b > c, k = 300 / Math.max(S, C);
    const bar = (y, w, col) => `<rect x="30" y="${y}" width="${w * k}" height="30" rx="4" fill="${col}"/>`;
    $('#reLab').innerHTML = tx(180, 26, `${a}² + ${b}² = ${S}`, '#5ad1ff', 17) + bar(36, a * a, '#ffd23f') + `<rect x="${30 + a * a * k}" y="36" width="${b * b * k}" height="30" rx="4" fill="#5ad1ff"/>` + bar(118, C, ok ? '#4ade9b' : '#ff6b5e') + tx(180, 108, `${c}² = ${C}`, ok ? '#4ade9b' : '#ff6b5e', 17);
    $('#reOut').textContent = !tri ? 'Nu există un astfel de triunghi' : ok ? 'Dreptunghic' : 'Nu e dreptunghic';
    $('#reWhy').textContent = !tri ? `${a} + ${b} nu depășește ${c}: laturile nu se închid.` : ok ? `Barele sunt egale: unghiul opus laturii de ${c} e drept.` : `Diferența e ${Math.abs(S - C)}. Barele trebuie să fie egale.`; };
  ['reA', 'reB', 'reC'].forEach(i => $('#' + i).oninput = show); show();
}

quest();
