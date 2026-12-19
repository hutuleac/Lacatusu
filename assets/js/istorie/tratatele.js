import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { mountSort } from '../sort.js';
import { mountHarta } from './harta.js';
const quest = lesson('tratatele');
const B = '#5ad1ff', Y = '#ffd23f', G = '#3ddc84', R = '#ff6b5e';

/* ---------- Antet ---------- */
{
  const doc = (x, t, c) => `<rect x="${x - 34}" y="120" width="68" height="88" rx="8" fill="${c}"/><path d="M${x - 20} 142h40M${x - 20} 156h40M${x - 20} 170h28" stroke="#0b1020" stroke-width="3"/><text x="${x}" y="232" text-anchor="middle" font-size="12" fill="#a9b4c9">${t}</text>`;
  const S = [
    ['t0', 'ianuarie 1919: conferința', B, `<circle cx="200" cy="164" r="46" fill="none" stroke="${B}" stroke-width="5"/>` + [0, 1, 2, 3].map(i => `<circle cx="${200 + 46 * Math.cos(i * Math.PI / 2)}" cy="${164 + 46 * Math.sin(i * Math.PI / 2)}" r="12" fill="${B}"/>`).join('')],
    ['t1', 'iunie 1919: Versailles', R, doc(80, 'Germania', R)],
    ['t2', '1919–1920: celelalte tratate', Y, doc(200, 'Austria, Bulgaria', Y) + doc(320, 'Ungaria, Turcia', Y)],
    ['t3', '1920: Liga Națiunilor', G, `<circle cx="200" cy="164" r="58" fill="none" stroke="${G}" stroke-width="6"/>`],
  ];
  $('#heroTr').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 60)).join('');
  mountSteps($('#heroTr').parentElement, {
    steps: [
      ['Conferința', 'Învingătorii se adună la Paris; marile decizii le iau patru lideri.'],
      ['Versailles', 'Germania semnează tratatul impus, în Sala Oglinzilor.'],
      ['Celelalte', 'Fiecare stat învins primește propriul tratat, semnat într-un palat de lângă Paris.'],
      ['Liga', 'Se înființează Liga Națiunilor, ca războiul să nu se mai repete.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.to('#t0', { opacity: 0, duration: .3 }, 's1');
      tl.to('#t1,#t2', { opacity: .35, duration: .3 }, 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#t1,#t2,#t3', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Noua hartă ---------- */
{
  const P = {
    noi: [[52.23, 21.01, 'Polonia', 'Renăscută în 1918, după peste o sută de ani în care fusese împărțită între Rusia, Prusia și Austria.', G],
      [50.08, 14.44, 'Cehoslovacia', 'Stat nou al cehilor și slovacilor, din fostele teritorii austro-ungare.', G],
      [44.79, 20.45, 'Regatul sârbilor, croaților și slovenilor', 'Format în decembrie 1918; din 1929, Iugoslavia.', G],
      [48.21, 16.37, 'Austria', 'Republică mică, ce rămăsese din vechiul imperiu.', G],
      [47.50, 19.04, 'Ungaria', 'Stat separat de Austria, cu granițe mult mai mici.', G],
      [60.17, 24.94, 'Finlanda', 'Independentă de Rusia din decembrie 1917.', G],
      [59.44, 24.75, 'Estonia', 'Independentă de Rusia în 1918.', G],
      [56.95, 24.11, 'Letonia', 'Independentă de Rusia în 1918.', G],
      [54.90, 23.89, 'Lituania', 'Independentă în 1918; capitala între războaie a fost Kaunas.', G],
      [44.43, 26.10, 'România Mare', 'Nu e stat nou: prin Marea Unire, teritoriul a crescut de la circa 138 000 la circa 295 000 km².', Y]],
    tratate: [[48.80, 2.12, 'Paris și împrejurimi', 'Tratatele s-au semnat în palate de lângă Paris, la câțiva kilometri unul de altul: Versailles (Germania), Saint-Germain (Austria), Neuilly (Bulgaria), Trianon (Ungaria), Sèvres (Imperiul Otoman).', R], [46.20, 6.15, 'Geneva', 'Sediul Ligii Națiunilor, din 1920.', B], [50.85, 4.35, 'Bruxelles', 'Belgia, invadată în 1914, primește de la Germania o mică regiune de graniță.', B]],
  };
  const noi = P.noi.filter(p => p[4] === G).length;
  const txt = $('#tTxt'), hint = () => txt.innerHTML = $('#tStrat [aria-pressed=true]').dataset.v === 'noi' ? `Pe hartă: <b>${noi}</b> state noi sau devenite independente. Atinge unul.` : 'Atinge un punct.';
  mountHarta($('#tMap'), { onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => {
    const draw = () => { h.show(P[$('#tStrat [aria-pressed=true]').dataset.v]); hint(); };
    seg('tStrat', draw); draw();
  });
}

mountSort($('#sortTr'), {
  bins: [['g', 'Germania'], ['a', 'Austria'], ['u', 'Ungaria'], ['b', 'Bulgaria']],
  items: [['Versailles', 'g', '28 iunie 1919.'], ['Saint-Germain', 'a', 'Recunoaște unirea Bucovinei.'], ['Trianon', 'u', 'Recunoaște unirea Transilvaniei.'], ['Neuilly', 'b', 'Bulgaria pierde ieșirea la Marea Egee.']],
});

quest();
