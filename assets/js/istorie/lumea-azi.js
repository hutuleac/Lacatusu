import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
const quest = lesson('lumea-azi');

/* ---------- Antet: de la doi poli la o rețea ---------- */
{
  const P = [[90, 120], [310, 120], [200, 230], [110, 230], [290, 230], [200, 110]];
  const dot = ([x, y], c, r = 18) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const S = [
    ['l0', 'Războiul Rece: doi poli', '#5ad1ff', dot(P[0], '#5ad1ff', 28) + dot(P[1], '#ff6b5e', 28)],
    ['l1', 'după 1991: mai mulți poli', '#ffd23f', dot(P[2], '#ffd23f') + dot(P[3], '#3ddc84') + dot(P[4], '#a9b4c9') + dot(P[5], '#ffd23f')],
    ['l2', 'globalizarea: totul legat', '#3ddc84', P.flatMap((a, i) => P.slice(i + 1).map(b => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#3ddc84" stroke-width="2" opacity=".6"/>`)).join('')],
    ['l3', 'internetul în buzunar', '#e8ecf6', '<rect x="180" y="140" width="40" height="70" rx="8" fill="#e8ecf6"/><rect x="186" y="148" width="28" height="50" rx="3" fill="#121a2e"/>'],
  ];
  $('#heroLa').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroLa').parentElement, {
    steps: [
      ['Bipolar', 'SUA și URSS: două superputeri, două tabere.'],
      ['Multipolar', 'China, UE, India, Rusia și alții devin centre de putere.'],
      ['Globalizarea', 'Comerțul, oamenii și ideile leagă toate țările.'],
      ['Internetul', 'Informația circulă instantaneu, prin telefoanele din buzunar.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Lumea în 100 de oameni ---------- */
{
  // procentul celor care folosesc internetul, 2023 (ITU)
  const G = [[67, 'În toată lumea'], [93, 'În țările cu venituri mari'], [27, 'În țările cu venituri mici']];
  const draw = () => {
    const [p, t] = G[val('iGrup')];
    $('#iLab').innerHTML = Array.from({ length: 100 }, (_, i) => `<circle cx="${30 + (i % 20) * 18}" cy="${20 + Math.floor(i / 20) * 34}" r="7" fill="${i < p ? '#5ad1ff' : '#2a3658'}"/>`).join('') +
      `<text x="200" y="196" text-anchor="middle" font-size="13" fill="#a9b4c9">albastru: folosește internetul</text>`;
    $('#iTxt').innerHTML = `<b>${t}: ${p} din 100</b> de oameni folosesc internetul; ${100 - p} nu.`;
  };
  seg('iGrup', draw); draw();
}

quest();
