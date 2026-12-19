import { $, cap, swap, setAttrs, mountSteps, lesson, seg, arrow } from './kit.js';
const quest = lesson('pubertatea');

/* ---------- Antet: lanțul hormonilor ---------- */
{
  const box = (x, y, t, c) => `<rect x="${x - 60}" y="${y - 20}" width="120" height="40" rx="14" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">${t}</text>`;
  const S = [
    ['hHt', 'semnalul', '#5ad1ff', box(200, 70, 'hipotalamus', '#5ad1ff')],
    ['hHf', 'hipofiza pornește', '#ff6b5e', arrow(200, 92, 200, 118, '#a9b4c9', 3) + box(200, 140, 'hipofiza', '#ff6b5e')],
    ['hGo', 'gonadele lucrează', '#ffd23f', arrow(200, 162, 200, 188, '#a9b4c9', 3) + box(200, 210, 'gonade', '#ffd23f')],
    ['hCo', 'corpul se schimbă', '#3ddc84', arrow(262, 210, 300, 210, '#a9b4c9', 3) + '<g fill="#3ddc84"><rect x="310" y="200" width="16" height="30" rx="4"/><rect x="332" y="186" width="16" height="44" rx="4"/><rect x="354" y="166" width="16" height="64" rx="4"/></g>'],
  ];
  $('#heroPu').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 280)).join('');
  mountSteps($('#heroPu').parentElement, {
    steps: [
      ['Hipotalamusul', 'Când corpul e pregătit, hipotalamusul începe să trimită semnale către hipofiză.'],
      ['Hipofiza', 'Hipofiza eliberează hormoni care ajung prin sânge la gonade.'],
      ['Gonadele', 'Testiculele fac testosteron, ovarele estrogeni.'],
      ['Schimbările', 'Apar caracterele sexuale secundare și puseul de creștere.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Schimbările ---------- */
{
  const R = {
    f: [[8, 13], '#ff8f84', '<b>La fete:</b> se dezvoltă sânii, se lărgesc șoldurile, apare părul la subraț și în zona intimă, apoi prima menstruație. Puseul de creștere vine de obicei mai devreme decât la băieți.'],
    b: [[9, 14], '#5ad1ff', '<b>La băieți:</b> cresc testiculele, se lățesc umerii, crește masa musculară, vocea se îngroașă (laringele crește, apare „mărul lui Adam”), apare părul pe față, la subraț și în zona intimă.'],
    a: [[8, 14], '#3ddc84', '<b>La amândoi:</b> puseul de creștere, transpirație mai puternică, piele mai grasă și uneori acnee, schimbări de dispoziție, nevoie de mai mult somn.'],
  };
  const X = a => 30 + (a - 6) / 12 * 340;
  const draw = () => {
    const [[a, b], c, t] = R[$('#pCine [aria-pressed=true]').dataset.v];
    $('#pLab').innerHTML = `<line x1="30" y1="70" x2="370" y2="70" stroke="#2a3557" stroke-width="6" stroke-linecap="round"/>
      <rect x="${X(a)}" y="58" width="${X(b) - X(a)}" height="24" rx="12" fill="${c}"/>` +
      [6, 8, 10, 12, 14, 16, 18].map(v => `<text x="${X(v)}" y="108" text-anchor="middle" font-size="12" fill="#6f7a95">${v} ani</text>`).join('') +
      `<text x="${(X(a) + X(b)) / 2}" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">începe de obicei între ${a} și ${b} ani</text>`;
    $('#pTxt').innerHTML = t;
  };
  seg('pCine', draw); draw();
}

quest();
