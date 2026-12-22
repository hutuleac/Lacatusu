import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
import { mountHarta } from './harta.js';
const quest = lesson('viata-cotidiana');

/* ---------- Antet: noutățile ---------- */
{
  const S = [
    ['v0', 'curentul electric', '#ffd23f', '<path d="M88 110 L70 160 h20 l-12 44 34 -58 h-20 l14 -36z" fill="#ffd23f"/>'],
    ['v1', 'radioul', '#5ad1ff', '<rect x="140" y="130" width="60" height="50" rx="10" fill="#5ad1ff"/><circle cx="160" cy="155" r="12" fill="#0b1020"/><path d="M180 145h12M180 155h12M180 165h12" stroke="#0b1020" stroke-width="3"/>'],
    ['v2', 'automobilul', '#ff6b5e', '<path d="M216 170 h80 v-14 l-14 -20 h-40 l-14 20 h-12z" fill="#ff6b5e"/><circle cx="236" cy="176" r="10" fill="#e8ecf6"/><circle cx="282" cy="176" r="10" fill="#e8ecf6"/>'],
    ['v3', 'filmul cu sunet', '#3ddc84', '<rect x="310" y="128" width="64" height="48" rx="6" fill="#3ddc84"/><circle cx="326" cy="118" r="12" fill="none" stroke="#3ddc84" stroke-width="4"/><circle cx="356" cy="118" r="12" fill="none" stroke="#3ddc84" stroke-width="4"/>'],
  ];
  $('#heroVc').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 70)).join('') +
    '<line x1="40" y1="236" x2="370" y2="236" stroke="#2a3557" stroke-width="4"/><text x="40" y="260" font-size="12" fill="#6f7a95">1919</text><text x="370" y="260" text-anchor="end" font-size="12" fill="#6f7a95">1939</text>';
  mountSteps($('#heroVc').parentElement, {
    steps: [
      ['Electricitatea', 'Orașele mari se electrifică: lumină, tramvaie, aparate în casă.'],
      ['Radioul', 'Știrile și muzica ajung instantaneu în casă; în România, din 1928.'],
      ['Automobilul', 'Banda rulantă face mașinile mai ieftine, mai ales în SUA.'],
      ['Filmul', 'Din 1927, filmele vorbesc; cinematograful devine distracția milioanelor.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Votul femeilor ---------- */
{
  const col = a => a < 1920 ? '#3ddc84' : a < 1940 ? '#ffd23f' : '#ff6b5e';
  // [lat, lng, țara, anul votului pentru toate femeile la alegerile naționale, nota]
  const V = [
    [60.17, 24.94, 'Finlanda', 1906, 'Primul stat european.'],
    [59.91, 10.75, 'Norvegia', 1913, ''],
    [52.52, 13.40, 'Germania', 1918, ''],
    [52.23, 21.01, 'Polonia', 1918, ''],
    [51.51, -0.13, 'Marea Britanie', 1928, 'Din 1918 votau femeile de peste 30 de ani; din 1928, toate, ca bărbații.'],
    [40.42, -3.70, 'Spania', 1931, ''],
    [48.86, 2.35, 'Franța', 1944, ''],
    [44.43, 26.10, 'România', 1946, 'Din 1929, unele femei votau la alegerile locale, iar în 1939 unele puteau vota și pentru parlament.'],
    [46.95, 7.45, 'Elveția', 1971, 'Printre ultimele din Europa.'],
  ];
  const txt = $('#vTxt');
  mountHarta($('#vMap'), { onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` })
    .then(h => { h.show(V.map(([la, lo, n, a, x]) => [la, lo, `${n} ${a}`, `Femeile votează la alegerile naționale din ${a}. ${x}`, col(a)])); txt.innerHTML = 'Atinge un punct de pe hartă.'; });
}

mountSort($('#sortVc'), {
  bins: [['o', 'La oraș'], ['s', 'La sat']],
  items: [['cinematograful', 'o', 'Sălile erau în orașe.'], ['tramvaiul', 'o', 'Transport în comun electric.'], ['becul electric', 'o', 'Satele s-au electrificat mult mai târziu.'],
    ['lampa cu gaz', 's', 'Fără curent electric.'], ['căruța', 's', 'Principalul mijloc de transport.'], ['plugul tras de boi', 's', 'Tractoarele erau foarte rare.']],
});

quest();
