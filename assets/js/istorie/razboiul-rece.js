import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
import { mountSort } from '../sort.js';
import { mountHarta } from './harta.js';
const quest = lesson('razboiul-rece');
const B = '#5ad1ff', R = '#ff6b5e', G = '#3ddc84';

/* ---------- Antet: Europa împărțită ---------- */
{
  const S = [
    ['c0', 'Vestul: SUA și NATO', B, '<rect x="30" y="90" width="150" height="150" rx="16" fill="#5ad1ff" opacity=".85"/><text x="105" y="170" text-anchor="middle" font-size="16" font-weight="800" fill="#0b1020">Vest</text>'],
    ['c1', 'Estul: URSS și aliații', R, '<rect x="220" y="90" width="150" height="150" rx="16" fill="#ff6b5e" opacity=".85"/><text x="295" y="170" text-anchor="middle" font-size="16" font-weight="800" fill="#0b1020">Est</text>'],
    ['c2', 'cortina de fier', '#a9b4c9', '<line x1="200" y1="80" x2="200" y2="250" stroke="#e8ecf6" stroke-width="6" stroke-dasharray="10 6"/>'],
    ['c3', '1989: cortina cade', G, '<rect x="190" y="80" width="20" height="170" fill="#121a2e"/><rect x="30" y="90" width="340" height="150" rx="16" fill="none" stroke="#3ddc84" stroke-width="5"/>'],
  ];
  $('#heroRr').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroRr').parentElement, {
    steps: [
      ['Vestul', 'Democrațiile din Europa de Vest, aliate cu SUA.'],
      ['Estul', 'Statele în care comuniștii au preluat puterea cu sprijinul URSS.'],
      ['Cortina', 'Granița păzită, cu sârmă ghimpată și ziduri, de la Marea Baltică la Marea Adriatică.'],
      ['1989', 'Regimurile comuniste cad, iar Europa nu mai e despărțită.'],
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
  const P = [
    [[51.51, -0.13, 'Londra', 'Marea Britanie, membru fondator NATO (4 aprilie 1949).', B], [48.86, 2.35, 'Paris', 'Franța, membru fondator NATO.', B], [41.90, 12.50, 'Roma', 'Italia, membru fondator NATO.', B], [59.91, 10.75, 'Oslo', 'Norvegia, membru fondator NATO, la granița cu URSS.', B], [50.85, 4.35, 'Bruxelles', 'Belgia, membru fondator NATO; azi, sediul alianței.', B], [52.52, 13.40, 'Berlin', '1948–1949: blocada Berlinului de Vest, aprovizionat cu avioane.', '#ffd23f']],
    [[52.23, 21.01, 'Varșovia', 'Mai 1955: aici se semnează Pactul de la Varșovia.', R], [55.75, 37.62, 'Moscova', 'URSS conduce Pactul de la Varșovia.', R], [44.43, 26.10, 'București', 'România, membru al Pactului de la Varșovia.', R], [47.50, 19.04, 'Budapesta', '1956: revoluția maghiară e zdrobită de tancurile sovietice.', R], [50.08, 14.44, 'Praga', '1968: „Primăvara de la Praga” e oprită de armatele Pactului (fără România).', R]],
    [[52.52, 13.40, 'Berlin', '9 noiembrie 1989: cade Zidul Berlinului.', G], [45.75, 21.23, 'Timișoara', '16 decembrie 1989: începe Revoluția română.', G], [44.43, 26.10, 'București', '22 decembrie 1989: cade regimul Ceaușescu.', G], [52.23, 21.01, 'Varșovia', 'Iunie 1989: în Polonia, primele alegeri parțial libere din blocul comunist.', G], [55.75, 37.62, 'Moscova', '26 decembrie 1991: URSS se destramă.', G]],
  ];
  const txt = $('#cTxt');
  mountHarta($('#cMap'), { onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => {
    const draw = () => { h.show(P[val('cAn')]); txt.innerHTML = 'Atinge un punct de pe hartă.'; };
    seg('cAn', draw); draw();
  });
}

mountSort($('#sortRr'), {
  bins: [['v', 'Vestul'], ['e', 'Estul']],
  items: [['NATO', 'v', 'Alianța din 1949.'], ['Planul Marshall', 'v', 'Ajutorul american.'], ['RFG', 'v', 'Germania de Vest.'],
    ['Pactul de la Varșovia', 'e', 'Alianța din 1955.'], ['Securitatea', 'e', 'Poliția politică din România.'], ['RDG', 'e', 'Germania de Est.']],
});

quest();
