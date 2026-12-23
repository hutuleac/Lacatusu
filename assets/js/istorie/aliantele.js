import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
import { mountSort } from '../sort.js';
import { mountHarta } from './harta.js';
const quest = lesson('aliantele');
const R = '#ff6b5e', B = '#5ad1ff', Y = '#ffd23f';

/* ---------- Antet: blocurile se formează ---------- */
{
  const st = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="26" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">${n}</text>`;
  const ln = (a, b, c) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
  const G = [90, 110], A = [70, 200], I = [140, 240], F = [260, 120], Ru = [330, 200], M = [290, 230];
  const S = [
    ['h0', '1882: Tripla Alianță', R, ln(G, A, R) + ln(G, I, R) + ln(A, I, R) + st(...G, 'GER', R) + st(...A, 'A-U', R) + st(...I, 'ITA', R)],
    ['h1', '1894: Franța și Rusia', B, ln(F, Ru, B) + st(...F, 'FRA', B) + st(...Ru, 'RUS', B)],
    ['h2', '1904: Antanta Cordială', B, ln(F, M, B) + st(...M, 'M.B.', B)],
    ['h3', '1907: Tripla Înțelegere', B, ln(M, Ru, B) + st(...F, 'FRA', B) + st(...Ru, 'RUS', B) + st(...M, 'M.B.', B)],
  ];
  $('#heroAl').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 40)).join('');
  mountSteps($('#heroAl').parentElement, {
    steps: [
      ['1882', 'Germania, Austro-Ungaria și Italia semnează Tripla Alianță.'],
      ['1894', 'Franța, izolată, se aliază cu Rusia.'],
      ['1904', 'Franța și Marea Britanie își rezolvă disputele coloniale: Antanta Cordială.'],
      ['1907', 'Acordul dintre Marea Britanie și Rusia închide cercul: Tripla Înțelegere.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Harta ---------- */
{
  // [lat, lng, nume, text, culoare, din pasul]
  const P = [
    [52.52, 13.40, 'Berlin', 'Imperiul German: cea mai mare armată de uscat și o industrie în plină creștere.', R, 0],
    [48.21, 16.37, 'Viena', 'Austro-Ungaria: imperiu cu peste zece popoare, între care și românii din Transilvania și Bucovina.', R, 0],
    [41.90, 12.50, 'Roma', 'Italia: membră a Triplei Alianțe, dar în conflict cu Austro-Ungaria pentru teritorii locuite de italieni.', R, 0],
    [48.86, 2.35, 'Paris', 'Franța: voia să recupereze Alsacia și Lorena, pierdute în 1871.', B, 1],
    [59.94, 30.31, 'Sankt Petersburg', 'Imperiul Rus, capitala de atunci: cea mai mare populație, protector al slavilor din Balcani.', B, 1],
    [51.51, -0.13, 'Londra', 'Marea Britanie: cel mai mare imperiu colonial și cea mai mare flotă.', B, 2],
    [44.79, 20.45, 'Belgrad', 'Serbia: sprijinită de Rusia, rivală a Austro-Ungariei.', B, 3],
    [44.43, 26.10, 'București', 'România: aliată în secret cu Austro-Ungaria și Germania din 1883, dar în 1914 hotărăște neutralitatea.', Y, 3],
    [41.01, 28.98, 'Constantinopol', 'Imperiul Otoman: în noiembrie 1914 intră în război alături de Germania.', Y, 3],
  ];
  const txt = $('#aTxt');
  mountHarta($('#aMap'), { onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => {
    const draw = () => { const k = val('aAn'); h.show(P.filter(p => p[5] <= k)); txt.innerHTML = 'Atinge un punct de pe hartă.'; };
    seg('aAn', draw); draw();
  });
}

mountSort($('#sortAl'), {
  bins: [['c', 'Germania și aliații ei'], ['a', 'Antanta']],
  items: [['Germania', 'c', 'Liderul Puterilor Centrale.'], ['Austro-Ungaria', 'c', 'A declarat prima război.'], ['Imperiul Otoman', 'c', 'Din noiembrie 1914.'],
    ['Franța', 'a', 'Aliată cu Rusia din 1894.'], ['Rusia', 'a', 'Protectoarea Serbiei.'], ['Marea Britanie', 'a', 'A intrat după invadarea Belgiei.'], ['Serbia', 'a', 'Atacată prima.']],
});

quest();
