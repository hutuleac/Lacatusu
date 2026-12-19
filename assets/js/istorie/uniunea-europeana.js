import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountHarta } from './harta.js';
import { ADERARI, membri } from './ue.js';
const quest = lesson('uniunea-europeana');

/* ---------- Antet: cercul de stele crește ---------- */
{
  const ring = (n, c) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI - Math.PI / 2; return `<circle cx="${200 + 80 * Math.cos(a)}" cy="${170 + 80 * Math.sin(a)}" r="9" fill="${c}"/>`; }).join('');
  const S = [
    ['u0', '1951: șase state', '#5ad1ff', ring(membri(1957).length, '#5ad1ff')],
    ['u1', '1995: cincisprezece', '#5ad1ff', ring(membri(1995).length, '#5ad1ff')],
    ['u2', '2007: cu România, 27', '#ffd23f', ring(membri(2007).length, '#ffd23f')],
    ['u3', `azi: ${membri(2026).length} de state`, '#ffd23f', ring(membri(2026).length, '#ffd23f')],
  ];
  $('#heroUe').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroUe').parentElement, {
    steps: [
      ['1951', 'Șase state pun în comun cărbunele și oțelul.'],
      ['1995', 'Cu Austria, Finlanda și Suedia, Uniunea ajunge la 15 state.'],
      ['2007', 'Bulgaria și România intră în Uniune.'],
      ['Azi', 'După Croația (2013) și ieșirea Marii Britanii (2020): 27 de state.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) { swap(tl, '#o' + (i - 1), '#o' + i, s); tl.to('#u' + (i - 1), { opacity: 0, duration: .3 }, s); } });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#u0,#u1,#u2', { opacity: 0 }); setAttrs('#u3', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Extinderile ---------- */
{
  const POS = {
    'Belgia': [50.85, 4.35], 'Franța': [48.86, 2.35], 'Germania (de Vest)': [50.73, 7.10], 'Italia': [41.90, 12.50], 'Luxemburg': [49.61, 6.13], 'Țările de Jos': [52.37, 4.90],
    'Danemarca': [55.68, 12.57], 'Irlanda': [53.35, -6.26], 'Marea Britanie': [51.51, -0.13], 'Grecia': [37.98, 23.73], 'Portugalia': [38.72, -9.14], 'Spania': [40.42, -3.70],
    'Austria': [48.21, 16.37], 'Finlanda': [60.17, 24.94], 'Suedia': [59.33, 18.07], 'Cipru': [35.17, 33.36], 'Cehia': [50.08, 14.44], 'Estonia': [59.44, 24.75],
    'Ungaria': [47.50, 19.04], 'Letonia': [56.95, 24.11], 'Lituania': [54.69, 25.28], 'Malta': [35.90, 14.51], 'Polonia': [52.23, 21.01], 'Slovacia': [48.15, 17.11],
    'Slovenia': [46.06, 14.51], 'Bulgaria': [42.70, 23.32], 'România': [44.43, 26.10], 'Croația': [45.81, 15.98],
  };
  const an = s => +Object.entries(ADERARI).find(([, l]) => l.includes(s))[0];
  const txt = $('#uTxt'), r = $('#uAn');
  mountHarta($('#uMap'), { center: [50, 12], zoom: 3, onPick: (n, t) => { txt.innerHTML = `<b>${n}.</b> ${t}`; } }).then(h => {
    const draw = () => {
      const a = +r.value, m = membri(a), noi = (ADERARI[a] || []);
      h.show(m.map(s => [...POS[s], s.replace(' (de Vest)', ''), `Membru din ${an(s)}.`, noi.includes(s) ? '#ffd23f' : '#5ad1ff']), false);
      txt.innerHTML = `<b>${a}: ${m.length} ${m.length === 1 ? 'stat' : m.length < 20 ? 'state' : 'de state'}.</b> ${noi.length ? `Intră acum: ${noi.join(', ')}.` : a >= 2020 ? 'Marea Britanie a ieșit în 2020.' : ''}`;
    };
    r.oninput = draw; draw();
  });
}

quest();
