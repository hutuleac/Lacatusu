import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
import { mountHarta } from './harta.js';
import { stilNou, scrie } from './timp.js';
const quest = lesson('romania-razboi');
const B = '#5ad1ff', R = '#ff6b5e', Y = '#ffd23f', G = '#3ddc84';

/* ---------- Antet ---------- */
{
  const X = [70, 160, 250, 340];
  const blk = (i, an, t, c) => `<circle cx="${X[i]}" cy="170" r="30" fill="${c}"/><text x="${X[i]}" y="176" text-anchor="middle" font-size="16" font-weight="800" fill="#0b1020">${an}</text><text x="${X[i]}" y="226" text-anchor="middle" font-size="13" fill="#a9b4c9">${t}</text>`;
  const S = [
    ['r0', 'Neutralitatea', '#a9b4c9', blk(0, '1914', 'așteptare', '#a9b4c9')],
    ['r1', 'Intrarea în război', B, blk(1, '1916', 'cu Antanta', B)],
    ['r2', 'Rezistența în Moldova', R, blk(2, '1917', 'Mărășești', R)],
    ['r3', 'Marea Unire', Y, blk(3, '1918', 'Alba Iulia', Y)],
  ];
  $('#heroRo').innerHTML = '<line x1="40" y1="170" x2="370" y2="170" stroke="#2a3557" stroke-width="6"/>' + S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 70)).join('');
  mountSteps($('#heroRo').parentElement, {
    steps: [
      ['1914', 'Consiliul de Coroană hotărăște neutralitatea.'],
      ['1916', 'România intră în război alături de Antanta, pentru unirea cu românii din Austro-Ungaria.'],
      ['1917', 'Armata refăcută în Moldova oprește ofensiva germană la Mărășești.'],
      ['1918', 'Basarabia, Bucovina și Transilvania se unesc cu România.'],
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
  const P = {
    1916: [[44.43, 26.10, 'București', 'Ocupat de Puterile Centrale în decembrie 1916.', R], [47.16, 27.59, 'Iași', 'Capitala de refugiu: aici se mută regele, guvernul și parlamentul.', B], [44.05, 26.62, 'Turtucaia', 'Septembrie 1916: înfrângere grea în fața armatelor germană și bulgară.', R, 'bottom'], [45.80, 24.15, 'Sibiu', 'Armata română intră în Transilvania, dar e respinsă în toamnă.', R]],
    1917: [[45.88, 27.23, 'Mărășești', 'August: cea mai mare bătălie a românilor din acest război. „Pe aici nu se trece.”', B], [45.95, 26.95, 'Mărăști', 'Iulie: ofensivă românească victorioasă.', B], [46.20, 26.60, 'Oituz', 'August: atacul austro-german e oprit.', B]],
    1918: [[47.01, 28.86, 'Chișinău', '27 martie / 9 aprilie: Sfatul Țării votează unirea Basarabiei.', Y], [48.29, 25.94, 'Cernăuți', '15 / 28 noiembrie: Congresul General al Bucovinei hotărăște unirea.', Y], [46.07, 23.58, 'Alba Iulia', '18 noiembrie / 1 decembrie: Marea Adunare Națională hotărăște unirea Transilvaniei, Banatului, Crișanei și Maramureșului.', Y]],
  };
  const txt = $('#rTxt');
  mountHarta($('#rMap'), { center: [46, 25], zoom: 6, onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => {
    const draw = () => { h.show(P[val('rAn')]); txt.innerHTML = 'Atinge un punct de pe hartă.'; };
    seg('rAn', draw); draw();
  });
}

/* ---------- Stil vechi, stil nou ---------- */
{
  const draw = () => {
    const v = $('#rEv [aria-pressed=true]').dataset.v;
    $('#rData').innerHTML = `Stil vechi: <b>${scrie(v)}</b> &nbsp;+13 zile&nbsp; → &nbsp;stil nou: <b style="color:${G}">${scrie(stilNou(v))}</b>`;
  };
  seg('rEv', draw); draw();
}

quest();
