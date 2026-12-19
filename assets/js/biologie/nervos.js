import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('nervos', 10, ['neuronul', 'maduva', 'encefalul', 'vegetativ', 'igiena-nervos']);

/* ---------- Antet: central și periferic ---------- */
{
  const nerves = [[-1, 120], [1, 120], [-1, 170], [1, 170], [-1, 220], [1, 220]].map(([s, y]) => `<path d="M200 ${y} q${s * 60} 10 ${s * 120} ${40}" stroke="#ffd23f" stroke-width="3" fill="none"/>`).join('');
  const S = [
    ['nEn', 'encefalul', '#ff8f84', '<ellipse cx="200" cy="70" rx="56" ry="40" fill="#ff8f84"/>'],
    ['nMd', 'măduva spinării', '#e9e4da', '<rect x="194" y="104" width="12" height="150" rx="6" fill="#e9e4da"/>'],
    ['nNe', 'nervii', '#ffd23f', nerves],
    ['nAl', 'central + periferic', '#5ad1ff', '<rect x="136" y="24" width="128" height="236" rx="20" fill="none" stroke="#5ad1ff" stroke-width="2" stroke-dasharray="6 6"/>'],
  ];
  $('#heroNv').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 288)).join('');
  mountSteps($('#heroNv').parentElement, {
    steps: [
      ['Encefalul', 'În cutia craniană: trunchi cerebral, cerebel, diencefal, emisfere.'],
      ['Măduva', 'În canalul vertebral: reflexe și drumul spre și dinspre creier.'],
      ['Nervii', 'Nervii cranieni și spinali leagă centrul de tot corpul.'],
      ['Împreună', 'Encefalul și măduva formează sistemul nervos central; nervii și ganglionii, pe cel periferic.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortNv'), {
  bins: [['m', 'Măduva'], ['t', 'Trunchiul cerebral'], ['c', 'Cerebelul'], ['e', 'Emisferele']],
  items: [['reflexul rotulian', 'm', 'Centrul lui e în măduva lombară.'], ['rădăcina posterioară', 'm', 'Calea senzitivă a nervului spinal.'],
    ['centrul respirației', 't', 'În bulb.'], ['strănutul', 't', 'Reflex cu centrul în bulb.'],
    ['echilibrul pe bicicletă', 'c', 'Cerebelul coordonează mișcarea.'], ['tonusul muscular', 'c', 'Reglat de cerebel.'],
    ['văzul', 'e', 'Lobul occipital.'], ['decizia de a răspunde', 'e', 'Lobul frontal.'], ['memoria', 'e', 'Scoarța cerebrală.']],
});

quest();
