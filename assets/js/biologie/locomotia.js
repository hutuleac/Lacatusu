import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('locomotia', 10, ['oasele', 'muschii', 'articulatiile', 'igiena-locomotor', 'locomotia-vertebrate', 'integrarea']);

/* ---------- Antet: cei patru actori ---------- */
{
  const A = [
    ['aOs', 'osul: pârghia', '#e9e4da', '<line x1="120" y1="80" x2="120" y2="180" stroke="#e9e4da" stroke-width="14" stroke-linecap="round"/><line x1="120" y1="180" x2="250" y2="120" stroke="#e9e4da" stroke-width="12" stroke-linecap="round"/>'],
    ['aAr', 'articulația: balamaua', '#ffd23f', '<circle cx="120" cy="180" r="12" fill="#ffd23f"/>'],
    ['aMu', 'mușchiul: motorul', '#ff6b5e', '<path d="M128 86 Q170 130 146 168" stroke="#ff6b5e" stroke-width="18" fill="none" stroke-linecap="round"/>'],
    ['aNe', 'nervul: comanda', '#5ad1ff', '<path d="M40 40 C80 60 130 80 150 120" stroke="#5ad1ff" stroke-width="4" fill="none"/><circle cx="40" cy="40" r="8" fill="#5ad1ff"/>'],
  ];
  $('#heroLo').innerHTML = A.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + A.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 270)).join('');
  mountSteps($('#heroLo').parentElement, {
    steps: [
      ['Osul', 'Humerusul și oasele antebrațului: pârghiile, partea pasivă.'],
      ['Articulația', 'Cotul, articulație de tip balama: aici se îndoaie brațul.'],
      ['Mușchiul', 'Bicepsul se contractă și trage antebrațul în sus: partea activă.'],
      ['Nervul', 'Comanda vine pe un nerv motor, de la sistemul nervos.'],
    ],
    build(tl) {
      A.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(A.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortLo'), {
  bins: [['o', 'Os'], ['m', 'Mușchi'], ['a', 'Articulație']],
  items: [['femurul', 'o', 'Cel mai lung os.'], ['omoplatul', 'o', 'Os lat, în centura scapulară.'], ['vertebra', 'o', 'Os scurt.'],
    ['bicepsul', 'm', 'Îndoaie cotul.'], ['diafragma', 'm', 'Mușchiul respirației.'], ['deltoidul', 'm', 'Ridică brațul.'],
    ['genunchiul', 'a', 'Articulație mobilă, tip balama.'], ['umărul', 'a', 'Articulație sferică.'], ['suturile craniului', 'a', 'Articulații fixe.']],
});

quest();
