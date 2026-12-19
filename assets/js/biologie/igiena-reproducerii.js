import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('igiena-reproducerii');

/* ---------- Antet: vaccinul ---------- */
{
  const virus = (x, y, c, o = 1) => `<g opacity="${o}"><circle cx="${x}" cy="${y}" r="20" fill="${c}"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<circle cx="${x + 26 * Math.cos(a)}" cy="${y + 26 * Math.sin(a)}" r="5" fill="${c}"/>`; }).join('')}</g>`;
  const Y = (x, y) => `<path d="M${x} ${y + 16} V${y} l-9 -10 M${x} ${y} l9 -10" stroke="#3ddc84" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const S = [
    ['vVa', 'vaccinul: doar învelișul', '#a9b4c9', virus(80, 150, '#a9b4c9', .7)],
    ['vAn', 'corpul face anticorpi', '#3ddc84', [0, 1, 2, 3].map(i => Y(160 + i * 26, 150 + (i % 2) * 14)).join('')],
    ['vVi', 'apare virusul adevărat', '#ff6b5e', virus(320, 150, '#ff6b5e')],
    ['vOk', 'anticorpii îl opresc', '#3ddc84', Y(290, 120) + Y(350, 120) + Y(290, 190) + Y(350, 190)],
  ];
  $('#heroIr').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroIr').parentElement, {
    steps: [
      ['Vaccinul', 'Conține doar bucăți din învelișul virusului: nu te poate îmbolnăvi.'],
      ['Anticorpii', 'Sistemul imunitar învață forma și face anticorpi și celule cu memorie.'],
      ['Virusul', 'Ani mai târziu, virusul adevărat pătrunde în corp.'],
      ['Protecția', 'Anticorpii îl recunosc imediat și îl opresc înainte să facă rău.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortIr'), {
  bins: [['a', 'Adevărat'], ['m', 'Mit']],
  items: [['Vaccinul HPV e mai eficient înainte de orice contact cu virusul.', 'a', 'De aceea se face de la 9 ani.'],
    ['Unele infecții nu dau niciun semn ani de zile.', 'a', 'Se află doar prin analize.'],
    ['Poți spune „nu” chiar și unei persoane cunoscute.', 'a', 'Corpul tău, regulile tale.'],
    ['Se vede după cum arată cineva dacă are o infecție.', 'm', 'Multe nu dau semne.'],
    ['Vaccinul te îmbolnăvește de boala respectivă.', 'm', 'Conține doar bucăți inofensive ale microbului.'],
    ['Igiena zilnică nu mai contează la pubertate.', 'm', 'Contează mai mult: transpirația e mai puternică.']],
});

quest();
