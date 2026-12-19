import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
import { om } from './om.js';
const quest = lesson('glandele', 10, ['hipofiza', 'tiroida', 'suprarenalele', 'pancreasul']);

/* ---------- Antet: harta glandelor ---------- */
{
  // omul de 2,6 m pe scara din om.js: capul sus, picioarele la y = 280
  const G = [
    ['gHf', 'hipofiza', '#ff6b5e', 200, 50, 6],
    ['gTi', 'tiroida', '#5ad1ff', 200, 66, 8],
    ['gSr', 'suprarenalele', '#ffd23f', 200, 140, 6],
    ['gPa', 'pancreasul', '#3ddc84', 212, 150, 7],
  ];
  const dot = ([id, , c, x, y, r]) => id === 'gSr'
    ? `<g id="${id}" opacity="0"><circle cx="${x - 12}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x + 12}" cy="${y}" r="${r}" fill="${c}"/></g>`
    : id === 'gPa' ? `<g id="${id}" opacity="0"><ellipse cx="${x}" cy="${y + 4}" rx="18" ry="${r * .7}" fill="${c}"/></g>` : `<g id="${id}" opacity="0"><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/></g>`;
  $('#heroGl').innerHTML = `<g opacity=".5">${om(200, 2.5, '#2a3557')}</g>` + G.map(dot).join('') + G.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 320, 40)).join('');
  mountSteps($('#heroGl').parentElement, {
    steps: G.map(([, t]) => [t[0].toUpperCase() + t.slice(1), {
      hipofiza: 'La baza creierului. Hormonul de creștere și comenzi pentru alte glande.',
      tiroida: 'În fața traheii. Hormoni cu iod pentru metabolism.',
      suprarenalele: 'Deasupra rinichilor. Cortizol și adrenalină.',
      pancreasul: 'În spatele stomacului. Insulină și glucagon pentru glicemie.',
    }[t]]),
    build(tl) {
      G.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(G.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortGlR'), {
  bins: [['h', 'Hipofiza'], ['t', 'Tiroida'], ['s', 'Suprarenalele'], ['p', 'Pancreasul']],
  items: [['gigantism', 'h', 'Prea mult hormon de creștere la copil.'], ['acromegalie', 'h', 'Prea mult hormon de creștere la adult.'], ['vasopresina', 'h', 'Păstrată și eliberată de hipofiză.'],
    ['cretinism', 't', 'Prea puțini hormoni tiroidieni la copil.'], ['mixedem', 't', 'Prea puțini hormoni tiroidieni la adult.'], ['boala Basedow-Graves', 't', 'Prea mulți hormoni tiroidieni.'],
    ['adrenalina', 's', 'Din medulara suprarenalei.'], ['boala Addison', 's', 'Prea puțin cortizol.'],
    ['insulina', 'p', 'Scade glicemia.'], ['diabet zaharat', 'p', 'Prea puțină insulină.'], ['glucagonul', 'p', 'Crește glicemia.']],
});

quest();
