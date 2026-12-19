import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
import { mountHarta } from './harta.js';
const quest = lesson('romania-al-doilea');
const R = '#ff6b5e', B = '#5ad1ff', Y = '#ffd23f', G = '#3ddc84';

/* ---------- Antet ---------- */
{
  const X = [60, 153, 246, 340];
  const pt = (i, an, t, c) => `<circle cx="${X[i]}" cy="160" r="26" fill="${c}"/><text x="${X[i]}" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">${an}</text><text x="${X[i]}" y="212" text-anchor="middle" font-size="12" fill="#a9b4c9">${t}</text>`;
  const S = [
    ['q0', '1940: pierderile', R, pt(0, '1940', 'pierderi', R)],
    ['q1', '1941: războiul din est', Y, pt(1, '1941', 'Prutul', Y)],
    ['q2', '23 august 1944', B, pt(2, '1944', 'Aliații', B)],
    ['q3', '1947: pacea de la Paris', G, pt(3, '1947', 'Paris', G)],
  ];
  $('#heroR2').innerHTML = '<line x1="40" y1="160" x2="370" y2="160" stroke="#2a3557" stroke-width="6"/>' + S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 70)).join('');
  mountSteps($('#heroR2').parentElement, {
    steps: [
      ['1940', 'Basarabia, nordul Bucovinei, nordul Transilvaniei și Cadrilaterul sunt pierdute.'],
      ['1941', 'România intră în război alături de Germania, împotriva URSS.'],
      ['1944', 'Regele Mihai îl arestează pe Antonescu; România trece de partea Aliaților.'],
      ['1947', 'Tratatul de pace: nordul Transilvaniei revine României.'],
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
    [[47.01, 28.86, 'Chișinău', 'Iunie 1940: Basarabia e ocupată de URSS, după ultimatumul din 26 iunie.', R], [48.29, 25.94, 'Cernăuți', 'Iunie 1940: nordul Bucovinei e ocupat de URSS.', R], [46.77, 23.59, 'Cluj', '30 august 1940: prin Dictatul de la Viena, nordul Transilvaniei e dat Ungariei.', R], [43.41, 28.16, 'Balcic', '7 septembrie 1940: Cadrilaterul revine Bulgariei.', R]],
    [[47.21, 27.80, 'Râul Prut', '22 iunie 1941: armata română trece Prutul alături de cea germană.', Y], [46.48, 30.73, 'Odesa', 'Octombrie 1941: orașul e cucerit după un asediu de două luni, cu pierderi foarte mari.', Y], [48.71, 44.51, 'Stalingrad', 'Noiembrie 1942: armatele 3 și 4 române sunt prinse în ofensiva sovietică.', R], [44.94, 26.02, 'Ploiești', '1 august 1943: aviația americană bombardează rafinăriile.', R]],
    [[44.43, 26.10, 'București', '23 august 1944: regele Mihai îl arestează pe Antonescu.', B], [47.69, 22.47, 'Carei', '25 octombrie 1944: ultimul oraș din nordul Transilvaniei eliberat; azi, Ziua Armatei.', B], [47.50, 19.04, 'Budapesta', 'Iarna 1944–1945: armata română luptă în Ungaria.', B], [49.20, 20.10, 'Munții Tatra', '1945: armata română ajunge în Cehoslovacia; războiul se încheie în mai.', B]],
  ];
  const txt = $('#r2Txt');
  mountHarta($('#r2Map'), { center: [46, 26], zoom: 5, onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => {
    const draw = () => { h.show(P[val('r2An')]); txt.innerHTML = 'Atinge un punct de pe hartă.'; };
    seg('r2An', draw); draw();
  });
}

quest();
