import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
const quest = lesson('holocaustul');

/* ---------- Antet: treptele persecuției, fără imagini de violență ---------- */
{
  const step = (i, t) => `<rect x="${40 + i * 84}" y="${210 - i * 36}" width="80" height="${40 + i * 36}" rx="8" fill="#2a3658"/><text x="${80 + i * 84}" y="${234 - i * 36}" text-anchor="middle" font-size="12" font-weight="800" fill="#e8ecf6">${t}</text>`;
  const S = [
    ['h0', '1933: discriminare', '#a9b4c9', step(0, 'legi')],
    ['h1', '1939: ghetouri', '#a9b4c9', step(1, 'ghetouri')],
    ['h2', '1941: deportări', '#a9b4c9', step(2, 'deportări')],
    ['h3', '1942: exterminare', '#ff6b5e', step(3, 'lagăre')],
  ];
  $('#heroHo').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroHo').parentElement, {
    steps: [
      ['Legile', 'Evreii din Germania pierd slujbe, școli și cetățenie.'],
      ['Ghetourile', 'În Polonia ocupată, evreii sunt închiși în cartiere izolate.'],
      ['Deportările', 'Familii întregi sunt duse cu trenuri de marfă spre est.'],
      ['Lagărele', 'În lagărele de exterminare, milioane de oameni sunt uciși.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .6 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

quest();
