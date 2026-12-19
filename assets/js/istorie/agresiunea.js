import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
import { mountHarta } from './harta.js';
const quest = lesson('agresiunea');
const R = '#ff6b5e', Y = '#ffd23f', B = '#5ad1ff';

/* ---------- Antet: Germania crește ---------- */
{
  const X = [60, 153, 246, 340];
  const pt = (i, an, t, c) => `<circle cx="${X[i]}" cy="160" r="${20 + i * 4}" fill="${c}"/><text x="${X[i]}" y="166" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">${an}</text><text x="${X[i]}" y="${206 + i * 4}" text-anchor="middle" font-size="12" fill="#a9b4c9">${t}</text>`;
  const S = [
    ['g0', '1936: Renania', R, pt(0, '1936', 'Renania', R)],
    ['g1', 'martie 1938: Austria', R, pt(1, '1938', 'Austria', R)],
    ['g2', 'sept. 1938: München', Y, pt(2, '1938', 'sudeții', Y)],
    ['g3', '1939: Polonia, războiul', R, pt(3, '1939', 'Polonia', R)],
  ];
  $('#heroAg').innerHTML = '<line x1="40" y1="160" x2="370" y2="160" stroke="#2a3557" stroke-width="6"/>' + S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 70)).join('');
  mountSteps($('#heroAg').parentElement, {
    steps: [
      ['Renania', 'Germania trimite armata în Renania, interzisă de Tratatul de la Versailles. Nimeni nu reacționează.'],
      ['Austria', 'Austria e anexată (Anschluss). Franța și Marea Britanie doar protestează.'],
      ['München', 'Marile puteri îi dau lui Hitler regiunea sudeților, din Cehoslovacia.'],
      ['Polonia', 'Atacul asupra Poloniei, la 1 septembrie 1939, pornește al Doilea Război Mondial.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Pas cu pas ---------- */
{
  const P = {
    1936: [[50.94, 6.96, 'Renania', 'Martie 1936: armata germană intră în zona demilitarizată de la granița cu Franța.', R], [40.42, -3.70, 'Spania', 'Iulie 1936: începe războiul civil; Germania și Italia îl ajută pe Franco.', Y], [41.90, 12.50, 'Roma', 'Octombrie 1936: Axa Roma–Berlin.', R]],
    1938: [[48.21, 16.37, 'Viena', 'Martie 1938: Anschluss, anexarea Austriei.', R], [48.14, 11.58, 'München', 'Septembrie 1938: acordul care îi dă Germaniei regiunea sudeților.', Y], [50.77, 15.06, 'Sudeții', 'Octombrie 1938: armata germană ocupă regiunea.', R]],
    1939: [[50.08, 14.44, 'Praga', 'Martie 1939: Germania ocupă restul Cehiei.', R], [55.75, 37.62, 'Moscova', '23 august 1939: Pactul Ribbentrop-Molotov, cu protocolul secret.', Y], [52.23, 21.01, 'Varșovia', '1 septembrie 1939: Germania atacă Polonia. Pe 3 septembrie, Marea Britanie și Franța îi declară război.', B]],
  };
  const txt = $('#gTxt');
  mountHarta($('#gMap'), { onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => {
    const draw = () => { h.show(P[val('gAn')]); txt.innerHTML = 'Atinge un punct de pe hartă.'; };
    seg('gAn', draw); draw();
  });
}

quest();
