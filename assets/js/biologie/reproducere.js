import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('reproducere', 10, ['reproducerea', 'pubertatea', 'dezvoltarea', 'igiena-reproducerii']);

{
  const P = [[200, 70], [320, 150], [200, 230], [80, 150]];
  const S = [
    ['cGa', 'gameții', '#5ad1ff', `<circle cx="${P[0][0] - 14}" cy="${P[0][1]}" r="14" fill="#ff8f84"/><circle cx="${P[0][0] + 16}" cy="${P[0][1]}" r="6" fill="#5ad1ff"/>`],
    ['cZi', 'celula-ou', '#3ddc84', `<circle cx="${P[1][0]}" cy="${P[1][1]}" r="16" fill="#3ddc84"/>`],
    ['cFa', 'fătul crește', '#ff8f84', `<circle cx="${P[2][0]}" cy="${P[2][1]}" r="30" fill="#f4b6a0"/><circle cx="${P[2][0]}" cy="${P[2][1]}" r="12" fill="#ff8f84"/>`],
    ['cPu', 'pubertatea', '#ffd23f', `<rect x="${P[3][0] - 8}" y="${P[3][1] - 10}" width="16" height="30" rx="4" fill="#ffd23f"/><rect x="${P[3][0] + 12}" y="${P[3][1] - 30}" width="16" height="50" rx="4" fill="#ffd23f"/>`],
  ];
  $('#heroRc').innerHTML = '<circle cx="200" cy="150" r="80" fill="none" stroke="#2a3557" stroke-width="4" stroke-dasharray="10 8"/>' + S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 290)).join('');
  mountSteps($('#heroRc').parentElement, {
    steps: [
      ['Gameții', 'Ovulul și spermatozoidul, cu câte 23 de cromozomi.'],
      ['Celula-ou', 'Fecundația, în trompa uterină: 46 de cromozomi.'],
      ['Dezvoltarea', 'Embrion, apoi făt, hrănit prin placentă; nașterea la circa 38 de săptămâni.'],
      ['Pubertatea', 'Hipofiza pornește gonadele: ciclul poate începe din nou.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortRc'), {
  bins: [['g', 'Face gameți și hormoni'], ['d', 'Ajută dezvoltarea copilului']],
  items: [['testiculele', 'g', 'Spermatozoizi și testosteron.'], ['ovarele', 'g', 'Ovule, estrogeni și progesteron.'],
    ['placenta', 'd', 'Oxigen și hrană de la mamă.'], ['cordonul ombilical', 'd', 'Leagă fătul de placentă.'], ['lichidul amniotic', 'd', 'Apără fătul de lovituri.'], ['uterul', 'd', 'Aici crește copilul.']],
});

quest();
