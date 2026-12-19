import { $, cap, swap, setAttrs, mountSteps, lesson, arrow } from './kit.js';
import { mountSort } from '../sort.js';
import { mountHarta } from './harta.js';
const quest = lesson('democratie-totalitarism');
const G = '#3ddc84', Y = '#ffd23f', R = '#ff6b5e';

/* ---------- Antet ---------- */
{
  const box = (x, y, t, c, w = 104) => `<rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="12" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="#0b1020">${t}</text>`;
  const S = [
    ['p0', 'cetățenii aleg', G, box(200, 250, 'cetățenii', G, 120)],
    ['p1', 'trei puteri separate', '#5ad1ff', box(70, 150, 'parlamentul', '#5ad1ff') + box(200, 150, 'guvernul', '#5ad1ff') + box(330, 150, 'instanțele', '#5ad1ff') + arrow(170, 232, 90, 170, '#a9b4c9', 3) + arrow(200, 232, 200, 170, '#a9b4c9', 3)],
    ['p2', 'în totalitarism: totul la unul', R, `<rect x="10" y="126" width="380" height="48" rx="16" fill="#121a2e"/>` + box(200, 150, 'partidul și liderul', R, 180)],
    ['p3', 'cetățenii nu mai aleg', R, `<line x1="140" y1="210" x2="260" y2="290" stroke="${R}" stroke-width="6"/><line x1="260" y1="210" x2="140" y2="290" stroke="${R}" stroke-width="6"/>`],
  ];
  $('#heroDt').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroDt').parentElement, {
    steps: [
      ['Cetățenii', 'Într-o democrație, puterea vine de la cetățeni, prin vot.'],
      ['Separația', 'Puterea e împărțită în trei, care se controlează reciproc.'],
      ['Totalitarism', 'Partidul unic și liderul iau toate cele trei puteri.'],
      ['Fără alegeri', 'Alegerile devin o formalitate, cu un singur candidat.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Europa în 1938 ---------- */
{
  const P = [
    [51.51, -0.13, 'Marea Britanie', 'Democrație parlamentară, monarhie constituțională.', G],
    [48.86, 2.35, 'Franța', 'Democrație: a Treia Republică.', G],
    [50.08, 14.44, 'Cehoslovacia', 'Democrație, până la ocuparea germană din 1938–1939.', G],
    [59.33, 18.07, 'Suedia', 'Democrație.', G],
    [46.95, 7.45, 'Elveția', 'Democrație.', G],
    [55.75, 37.62, 'URSS', 'Totalitarism comunist: Stalin, Marea Teroare din 1937–1938.', R],
    [52.52, 13.40, 'Germania', 'Totalitarism nazist: Hitler, din 1933.', R],
    [41.90, 12.50, 'Italia', 'Totalitarism fascist: Mussolini, din 1922.', R],
    [38.72, -9.14, 'Portugalia', 'Regim autoritar: Salazar.', Y],
    [52.23, 21.01, 'Polonia', 'Regim autoritar, după 1926.', Y],
    [47.50, 19.04, 'Ungaria', 'Regim autoritar: Horthy.', Y],
    [44.43, 26.10, 'România', 'Dictatura regală a lui Carol al II-lea, din februarie 1938.', Y],
    [37.98, 23.73, 'Grecia', 'Regim autoritar: Metaxas, din 1936.', Y],
  ];
  const txt = $('#dTxt');
  mountHarta($('#dMap'), { onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => { h.show(P); txt.innerHTML = 'Atinge un punct de pe hartă.'; });
}

mountSort($('#sortDt'), {
  bins: [['d', 'Democrație'], ['t', 'Totalitarism']],
  items: [['mai multe partide', 'd', 'Cetățenii pot alege.'], ['presă liberă', 'd', 'Poate critica guvernul.'], ['instanțe independente', 'd', 'Judecă și conducătorii.'],
    ['partid unic', 't', 'Celelalte sunt interzise.'], ['poliție politică', 't', 'Urmărește și arestează opozanții.'], ['cultul conducătorului', 't', 'Portrete peste tot, laude obligatorii.']],
});

quest();
