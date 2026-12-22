import { $, layers, lesson, ln, tx, lay, gone } from './kit.js';
import { linear, nr } from './alg.js';
const quest = lesson('ecuatii');

/* ---------- Hero: balanța 3x + 5 = 20 ---------- */
{
  const box = (x, t, c, w = 40) => `<rect x="${x}" y="190" width="${w}" height="40" rx="6" fill="#16203a" stroke="${c}" stroke-width="3"/>${tx(x + w / 2, 217, t, c, 20)}`;
  layers('heroE',
    ln([200, 90], [200, 290], '#a9b4c9', 5) + ln([150, 290], [250, 290], '#a9b4c9', 5) + ln([100, 90], [300, 90], '#a9b4c9', 5) +
    [100, 300].map(x => ln([x, 90], [x - 70, 232], '#a9b4c9', 1.5) + ln([x, 90], [x + 70, 232], '#a9b4c9', 1.5) + ln([x - 84, 234], [x + 84, 234], '#a9b4c9', 5)).join('') +
    box(20, 'x', '#ffd23f') + gone(2, box(62, 'x', '#ffd23f') + box(104, 'x', '#ffd23f')) + gone(1, box(148, '5', '#ff6b5e', 34)) +
    gone(1, box(260, '20', '#5ad1ff', 80)) + lay(1, box(270, '15', '#5ad1ff', 60), 2) + lay(2, box(280, '5', '#5ad1ff')) +
    gone(1, tx(200, 315, '3x + 5 = 20')) + lay(1, tx(200, 315, '3x = 15'), 2) + lay(2, tx(200, 315, 'x = 5', '#4ade9b')),
    [['În echilibru'], ['Scazi 5 de pe ambele talere', '#ff6b5e'], ['Împarți ambele talere la 3', '#4ade9b']],
    [['Balanța', 'Trei cutii x și încă 5 cântăresc cât 20.'],
      ['Scazi 5', 'Iei 5 de pe fiecare taler. Balanța rămâne în echilibru: 3x = 15.'],
      ['Împarți la 3', 'Păstrezi o treime din fiecare taler: x = 5. Proba: 3 · 5 + 5 = 20.']]);
}

/* ---------- Laborator: ax + b = 0 ---------- */
{
  const draw = () => {
    const a = +$('#ecA').value, b = +$('#ecB').value, s = linear(a, b), bt = b < 0 ? `− ${-b}` : `+ ${b}`;
    $('#ecAv').textContent = nr(a); $('#ecBv').textContent = nr(b);
    const rows = [[`${nr(a)} · x ${bt} = 0`, '#e8edf7'], [`${nr(a)} · x = ${nr(-b || 0)}`, '#ffd23f']];
    if (s.kind === 'una') rows.push([`x = ${nr(-b || 0)} : ${a < 0 ? `(${nr(a)})` : a}`, '#ffd23f'], [`x = ${s.text}`, '#4ade9b']);
    else rows.push([s.kind === 'niciuna' ? `0 = ${nr(-b)}, fals` : '0 = 0, adevărat', s.kind === 'niciuna' ? '#ff6b5e' : '#4ade9b']);
    $('#ecLab').innerHTML = rows.map(([t, c], i) => tx(180, 42 + i * 42, t, c, 22)).join('');
    $('#ecOut').textContent = 'S = ' + (s.kind === 'una' ? `{${s.text}}` : s.kind === 'niciuna' ? '∅' : 'ℝ');
    $('#ecWhy').textContent = s.kind === 'una' ? 'a ≠ 0: o singură soluție.' : s.kind === 'niciuna' ? 'a = 0 și b ≠ 0: niciun x nu face 0 · x egal cu un număr nenul.' : 'a = 0 și b = 0: orice număr real e soluție.';
  };
  $('#ecA').oninput = $('#ecB').oninput = draw; draw();
}

quest();
