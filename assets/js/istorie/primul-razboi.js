import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val, arrow } from './kit.js';
import { mountSort } from '../sort.js';
import { mountHarta } from './harta.js';
import { zile } from './timp.js';
const quest = lesson('primul-razboi');
const R = '#ff6b5e', B = '#5ad1ff';

$('#durata').textContent = `${zile('1914-07-28', '1918-11-11')} de zile`;

/* ---------- Antet: vara lui 1914 ---------- */
{
  const box = (x, y, t, c) => `<rect x="${x - 58}" y="${y - 17}" width="116" height="34" rx="12" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">${t}</text>`;
  const S = [
    ['d0', '28 iunie: Sarajevo', '#ffd23f', box(200, 80, 'atentatul', '#ffd23f')],
    ['d1', '28 iulie: A-U → Serbia', R, arrow(200, 98, 110, 140, '#a9b4c9', 3) + box(80, 160, 'Austro-Ungaria', R) + arrow(140, 160, 260, 160, R, 4) + box(320, 160, 'Serbia', B)],
    ['d2', '1–3 august: Germania', R, box(80, 230, 'Germania', R) + arrow(140, 222, 262, 222, R, 4) + box(320, 230, 'Rusia, Franța', B)],
    ['d3', '4 august: Marea Britanie', B, box(320, 280, 'Marea Britanie', B) + arrow(262, 276, 140, 238, B, 4)],
  ];
  $('#heroPr').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 34)).join('');
  mountSteps($('#heroPr').parentElement, {
    steps: [
      ['Atentatul', 'Franz Ferdinand e ucis la Sarajevo de Gavrilo Princip.'],
      ['Ultimatumul', 'Austro-Ungaria, sigură pe sprijinul Germaniei, declară război Serbiei.'],
      ['Germania', 'Rusia mobilizează pentru Serbia; Germania declară război Rusiei și Franței.'],
      ['Belgia', 'Germania invadează Belgia neutră; Marea Britanie îi declară război.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Bătăliile ---------- */
{
  const P = {
    1914: [[43.86, 18.41, 'Sarajevo', 'Iunie: atentatul asupra lui Franz Ferdinand.', '#ffd23f'], [48.96, 2.88, 'Marna', 'Septembrie: francezii și britanicii opresc înaintarea germană spre Paris. Planul unui război scurt eșuează.', B], [53.48, 20.10, 'Tannenberg', 'August: germanii înving o armată rusă, pe frontul de est.', R]],
    1915: [[50.85, 2.89, 'Ypres', 'Aprilie: germanii folosesc pentru prima dată pe scară mare gaze toxice (clor).', R], [40.23, 26.28, 'Gallipoli', 'Debarcarea Antantei în Imperiul Otoman eșuează, după luni de lupte.', R]],
    1916: [[49.16, 5.38, 'Verdun', 'Februarie–decembrie: cea mai lungă bătălie a războiului; francezii rezistă.', B], [49.97, 2.75, 'Somme', 'Iulie–noiembrie: ofensiva anglo-franceză; în septembrie apar primele tancuri, britanice.', B], [44.43, 26.10, 'București', 'August: România intră în război; în decembrie, Bucureștiul e ocupat.', B]],
    1917: [[45.88, 27.23, 'Mărășești', 'August: armata română, cu sprijin rus, oprește ofensiva germană în Moldova.', B], [46.25, 13.58, 'Caporetto', 'Octombrie–noiembrie: italienii sunt înfrânți de austro-ungari și germani.', R], [59.94, 30.31, 'Petrograd', 'Revoluțiile din 1917: Rusia ajunge să iasă din război.', '#ffd23f']],
    1918: [[52.10, 23.70, 'Brest-Litovsk', 'Martie: Rusia semnează pacea cu Puterile Centrale.', R], [49.43, 2.91, 'Compiègne', '11 noiembrie: Germania semnează armistițiul.', B, 'bottom']],
  };
  const txt = $('#pTxt');
  mountHarta($('#pMap'), { onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => {
    const draw = () => { h.show(P[val('pAn')]); txt.innerHTML = 'Atinge un punct de pe hartă.'; };
    seg('pAn', draw); draw();
  });
}

mountSort($('#sortPr'), {
  bins: [['u', 'Pe uscat'], ['m', 'Pe mare'], ['a', 'În aer']],
  items: [['tancul', 'u', 'Britanic, din 1916.'], ['gazele toxice', 'u', 'Din 1915; de aici, masca de gaze.'], ['mitraliera', 'u', 'A făcut atacurile frontale foarte costisitoare.'],
    ['submarinul', 'm', 'Germanii au scufundat cu el nave comerciale.'], ['avionul de luptă', 'a', 'Mai întâi pentru recunoaștere, apoi pentru lupte.'], ['zepelinul', 'a', 'Dirijabil german, a bombardat orașe.']],
});

quest();
