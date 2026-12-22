import { $, layers, lesson, seg, val, tx, ln, lay, gone } from './kit.js';
import { system, combine, lhs, nr } from './alg.js';
const quest = lesson('sisteme');

/* ---------- Hero: 10 capete, 28 de picioare ---------- */
{
  const [h, r] = system(1, 1, 10, 2, 4, 28); // h găini, r iepuri
  const X = i => 38 + i * 36, legs = (x, k, c) => Array.from({ length: k }, (_, j) => ln([x + (j - (k - 1) / 2) * 7, 88], [x + (j - (k - 1) / 2) * 7, 108], c, 3)).join('');
  const head = (i, c) => `<circle cx="${X(i)}" cy="74" r="13" fill="${c}"/>`;
  const all = Array.from({ length: h + r }, (_, i) => i);
  layers('heroS',
    gone(1, all.map(i => head(i, '#a9b4c9')).join('')) +
    lay(1, all.map(i => head(i, '#ffd23f') + legs(X(i), 2, '#ffd23f')).join(''), 3) +
    lay(3, all.map(i => i < h ? head(i, '#ffd23f') + legs(X(i), 2, '#ffd23f') : head(i, '#5ad1ff') + legs(X(i), 4, '#5ad1ff')).join('')) +
    tx(200, 160, 'g + i = 10') + tx(200, 192, '2g + 4i = 28') +
    lay(1, tx(200, 224, '2g + 2i = 20', '#ffd23f')) + lay(2, ln([110, 236], [290, 236], '#a9b4c9', 2) + tx(200, 264, '2i = 8', '#5ad1ff')) +
    lay(3, tx(200, 300, `i = ${r}, g = ${h}`, '#4ade9b', 22)),
    [['10 capete, 28 de picioare'], ['Prima ecuație × 2', '#ffd23f'], ['Scazi ecuațiile', '#5ad1ff'], ['4 iepuri și 6 găini', '#4ade9b']],
    [['Sistemul', 'g = numărul găinilor (2 picioare), i = numărul iepurilor (4 picioare).'],
      ['× 2', 'Dacă toate ar avea câte 2 picioare: 2g + 2i = 20 de picioare.'],
      ['Reduci g', 'Scazi din 2g + 4i = 28: rămân 2i = 8. Cele 8 picioare în plus vin de la iepuri, câte 2 de la fiecare.'],
      ['Soluția', 'i = 4, apoi g = 10 − 4 = 6. Proba: 6 · 2 + 4 · 4 = 28.']]);
}

/* ---------- Joc: perechea (x, y) ---------- */
{
  const SYS = [[1, 1, 7, 1, -1, 3], [2, 1, 8, 1, 2, 10], [3, -1, 5, 1, 2, 11]];
  const p = v => v < 0 ? `(${nr(v)})` : v;
  const draw = () => {
    const [a, b, c, d, e, f] = SYS[val('siS')], x = +$('#siX').value, y = +$('#siY').value;
    $('#siXv').textContent = x; $('#siYv').textContent = y;
    const v1 = a * x + b * y, v2 = d * x + e * y, row = (l, v, t, yy) => tx(180, yy, `${l} = ${t}`, '#e8edf7', 22) + tx(180, yy + 30, `la tine: ${nr(v)} ${v === t ? '✓' : '✗'}`, v === t ? '#4ade9b' : '#ff6b5e', 18);
    $('#siLab').innerHTML = row(lhs(a, b), v1, c, 44) + row(lhs(d, e), v2, f, 126);
    const n = (v1 === c) + (v2 === f);
    $('#siOut').textContent = n === 2 ? `Soluția: (${x}, ${y})` : n ? 'O ecuație din două. Mai caută.' : 'Nicio ecuație încă.';
  };
  seg('siS', draw); $('#siX').oninput = $('#siY').oninput = draw; draw();
}

/* ---------- Laborator: reducerea ---------- */
{
  const P = [2, 3, 12], Q = [3, -2, 5], sol = system(...P, ...Q), eq = ([a, b, c]) => `${lhs(a, b)} = ${nr(c)}`;
  const draw = () => {
    const k = +$('#reK').value, m = +$('#reM').value, z = [0, 0, 0], s = combine(P, Q, k, m).map(v => v || 0);
    $('#reKv').textContent = nr(k); $('#reMv').textContent = nr(m);
    const k1 = combine(P, z, k, 0).map(v => v || 0), k2 = combine(Q, z, m, 0).map(v => v || 0), done = k && m && (!s[0] !== !s[1]);
    $('#reLab').innerHTML = tx(180, 40, `${eq(P)}   | · ${k < 0 ? `(${nr(k)})` : k}`, '#a9b4c9', 18) + tx(180, 68, `${eq(Q)}   | · ${m < 0 ? `(${nr(m)})` : m}`, '#a9b4c9', 18) +
      tx(180, 108, eq(k1), '#ffd23f', 20) + tx(180, 138, eq(k2), '#5ad1ff', 20) + ln([70, 152], [290, 152], '#a9b4c9', 2) + tx(180, 184, eq(s), done ? '#4ade9b' : '#e8edf7', 22);
    $('#reOut').textContent = !k || !m ? 'Înmulțitorul nu poate fi 0' : done ? (s[1] ? `y = ${sol[1]}` : `x = ${sol[0]}`) : 'Încă sunt două necunoscute';
    $('#reWhy').textContent = !k || !m ? 'Cu 0 pierzi ecuația.' : done ? `A dispărut ${s[1] ? 'x' : 'y'}. Din ${eq(s)} afli ${s[1] ? 'y' : 'x'}, apoi înlocuiești. Soluția: (${sol.join(', ')}).` : 'Caută înmulțitori pentru care coeficienții lui x sau ai lui y sunt opuși.';
  };
  $('#reK').oninput = $('#reM').oninput = draw; draw();
}

quest();
