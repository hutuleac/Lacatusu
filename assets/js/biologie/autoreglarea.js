import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('autoreglarea', 10, ['homeostazia', 'termoreglarea', 'reglarea']);

{
  const loop = (x, c, t) => `<circle cx="${x}" cy="150" r="46" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="230 60"/><polygon points="${x + 44},${130} ${x + 54},${150} ${x + 34},${150}" fill="${c}"/><text x="${x}" y="156" text-anchor="middle" font-size="14" font-weight="800" fill="${c}">${t}</text>`;
  const S = [
    ['aTe', 'temperatura', '#ff6b5e', loop(80, '#ff6b5e', '37 °C')],
    ['aAp', 'apa', '#5ad1ff', loop(200, '#5ad1ff', 'apă')],
    ['aGl', 'glicemia', '#3ddc84', loop(320, '#3ddc84', 'glucoză')],
    ['aFb', 'același principiu: feedback negativ', '#ffd23f', '<rect x="20" y="210" width="360" height="40" rx="12" fill="#ffd23f"/><text x="200" y="236" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">abatere → receptor → centru → efector</text>'],
  ];
  $('#heroAu').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroAu').parentElement, {
    steps: [
      ['Temperatura', 'Hipotalamusul: transpirație sau frisoane.'],
      ['Apa', 'Hipotalamusul și vasopresina: sete și rinichi.'],
      ['Glicemia', 'Pancreasul: insulină sau glucagon.'],
      ['Principiul', 'Toate sunt bucle de feedback negativ.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortAu'), {
  bins: [['c', 'La cald'], ['f', 'La frig']],
  items: [['transpirație', 'c', 'Evaporarea răcește.'], ['vasodilatație în piele', 'c', 'Sângele cedează căldură.'], ['te înroșești', 'c', 'Vase lărgite.'],
    ['frisoane', 'f', 'Mușchii produc căldură.'], ['vasoconstricție în piele', 'f', 'Căldura rămâne în interior.'], ['piele de găină', 'f', 'Firele de păr se ridică.'], ['degete albe', 'f', 'Vase strâmtate.']],
});

quest();
