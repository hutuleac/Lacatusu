import { $, fmt, layers, lesson, lay, tx, dot, ln } from './kit.js';
import { split, at } from './asem.js';
import { frac } from './alg.js';
const quest = lesson('segmente-proportionale');

/* ---------- Hero: AB în 7 părți egale ---------- */
{
  const n = 7, A = [40, 262], B = [360, 262], E = [312, 82], k = Array.from({ length: n }, (_, i) => (i + 1) / n), dash = 'stroke-dasharray="6 5"';
  const tick = (P, c) => ln([P[0], P[1] - 8], [P[0], P[1] + 8], c, 3);
  layers('heroSP',
    ln(A, B, '#e8edf7', 5) + dot(A, '#e8edf7') + dot(B, '#e8edf7') + tx(A[0] - 14, A[1] + 28, 'A') + tx(B[0] + 12, B[1] + 28, 'B') +
    lay(1, ln(A, at(A, E, 1.06), '#ffd23f', 3) + k.map(t => dot(at(A, E, t), '#ffd23f', 5)).join('')) +
    lay(2, ln(E, B, '#5ad1ff', 3)) + lay(3, k.slice(0, -1).map(t => ln(at(A, E, t), at(A, B, t), '#5ad1ff', 2, dash) + tick(at(A, B, t), '#4ade9b')).join('')),
    [['Segmentul AB, de lungime necunoscută'], ['7 segmente egale, cu compasul', '#ffd23f'], ['Unești ultimul punct cu B', '#5ad1ff'], ['7 părți egale pe AB', '#4ade9b']],
    [['Scândura', 'AB e scândura. Nu știm cât măsoară.'], ['Semidreapta', 'Din A duci o semidreaptă oarecare și pui pe ea, cu compasul, 7 segmente egale.'],
      ['Ultimul punct', 'Unești al șaptelea punct cu B.'], ['Paralelele', 'Prin celelalte puncte duci paralele la acest segment. Ele taie AB în 7 părți egale.']]);
}

/* ---------- Laborator: raportul p : q ---------- */
{
  const draw = () => {
    const L = +$('#spL').value, p = +$('#spP').value, q = +$('#spQ').value, n = p + q; [['spL', L], ['spP', p], ['spQ', q]].forEach(([i, v]) => $(`#${i}v`).textContent = v);
    const w = 90 + L * 7, A = [30, 200], B = [30 + w, 200], E = [30 + w * .8, 50], M = at(A, B, p / n), F = at(A, E, p / n), [x, y] = split(L, [p, q]), show = v => `${Number.isInteger(v * 100) ? '' : '≈ '}${fmt(v, 2)}`;
    $('#spLab').innerHTML = ln(A, E, '#a9b4c9', 2) + Array.from({ length: n }, (_, i) => dot(at(A, E, (i + 1) / n), i < p ? '#ffd23f' : '#5ad1ff', 5)).join('') + ln(E, B, '#a9b4c9', 2) + ln(F, M, '#4ade9b', 3, 'stroke-dasharray="6 5"') +
      ln(A, M, '#ffd23f', 6) + ln(M, B, '#5ad1ff', 6) + dot(M, '#4ade9b', 7) + tx(A[0], 228, 'A') + tx(M[0], 228, 'M', '#4ade9b') + tx(B[0], 228, 'B');
    $('#spOut').textContent = `AM/MB = ${frac(p, q)}`;
    $('#spWhy').textContent = `AB are ${n} părți egale de câte ${L} : ${n} cm. AM = ${L} · ${p}/${n} ${show(x)[0] === '≈' ? '' : '= '}${show(x)} cm, MB ${show(y)[0] === '≈' ? '' : '= '}${show(y)} cm.`;
  };
  ['spL', 'spP', 'spQ'].forEach(i => $('#' + i).oninput = draw); draw();
}

quest();
