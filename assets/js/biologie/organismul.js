import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('organismul', 10, ['corpul', 'celula', 'functiile']);

{
  const S = [
    ['rRe', 'relație', '#5ad1ff', '<circle cx="90" cy="160" r="50" fill="#5ad1ff" opacity=".85"/><text x="90" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">nervi, simțuri</text>'],
    ['rNu', 'nutriție', '#3ddc84', '<circle cx="200" cy="160" r="50" fill="#3ddc84" opacity=".85"/><text x="200" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">hrană, oxigen</text>'],
    ['rRp', 'reproducere', '#ff8f84', '<circle cx="310" cy="160" r="50" fill="#ff8f84" opacity=".85"/><text x="310" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">viață nouă</text>'],
    ['rTo', 'un singur organism', '#ffd23f', '<rect x="30" y="96" width="340" height="128" rx="28" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="8 6"/>'],
  ];
  $('#heroOr').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroOr').parentElement, {
    steps: [
      ['Relația', 'Sistemul nervos, simțurile, glandele endocrine și locomoția: legătura cu mediul.'],
      ['Nutriția', 'Digestia, respirația, circulația și excreția: hrană și oxigen pentru fiecare celulă.'],
      ['Reproducerea', 'Sistemul reproducător: continuarea speciei.'],
      ['Împreună', 'Funcțiile lucrează coordonat: organismul e un întreg.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortTe'), {
  bins: [['e', 'Epitelial'], ['c', 'Conjunctiv'], ['m', 'Muscular'], ['n', 'Nervos']],
  items: [['pielea (stratul de sus)', 'e', 'Acoperă corpul.'], ['căptușeala stomacului', 'e', 'Căptușește un organ.'], ['osul', 'c', 'Țesut conjunctiv dur.'], ['sângele', 'c', 'Conjunctiv, cu plasmă lichidă.'], ['cartilajul', 'c', 'Conjunctiv elastic.'],
    ['bicepsul', 'm', 'Striat scheletic.'], ['peretele inimii', 'm', 'Muscular cardiac.'], ['neuronii', 'n', 'Transmit impulsuri.']],
});

quest();
