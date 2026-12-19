import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val, arrow, fmt } from './kit.js';
import { scadere } from './timp.js';
const quest = lesson('marea-criza');

$('#pierdere').textContent = `${fmt(scadere(381.17, 41.22), 1)}%`;

/* ---------- Antet: spirala crizei ---------- */
{
  const P = [[200, 90], [300, 160], [200, 230], [100, 160]];
  const box = ([x, y], t, c) => `<rect x="${x - 56}" y="${y - 18}" width="112" height="36" rx="12" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">${t}</text>`;
  const S = [
    ['m0', 'bursa se prăbușește', '#ff6b5e', box(P[0], 'bursa', '#ff6b5e')],
    ['m1', 'băncile dau faliment', '#ffd23f', arrow(250, 104, 290, 136, '#a9b4c9', 3) + box(P[1], 'băncile', '#ffd23f')],
    ['m2', 'fabricile închid', '#5ad1ff', arrow(290, 184, 250, 214, '#a9b4c9', 3) + box(P[2], 'fabricile', '#5ad1ff')],
    ['m3', 'șomaj: și mai puțini bani', '#a9b4c9', arrow(150, 214, 110, 184, '#a9b4c9', 3) + box(P[3], 'șomerii', '#a9b4c9') + arrow(110, 136, 150, 104, '#ff6b5e', 3)],
  ];
  $('#heroMc').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 36)).join('');
  mountSteps($('#heroMc').parentElement, {
    steps: [
      ['Bursa', 'Octombrie 1929: toată lumea vrea să vândă; prețurile acțiunilor se prăbușesc.'],
      ['Băncile', 'Împrumuturile nu mai sunt plătite; băncile se închid, economiile se pierd.'],
      ['Fabricile', 'Oamenii cumpără mai puțin; fabricile reduc producția sau închid.'],
      ['Șomajul', 'Șomerii au și mai puțini bani: spirala se întoarce de la capăt.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Șomajul ---------- */
{
  // rata șomajului în SUA, % (Lebergott)
  const D = [[1929, 3.2], [1930, 8.7], [1931, 15.9], [1932, 23.6], [1933, 24.9], [1934, 21.7]];
  const T = ['Înainte de prăbușire: aproape toată lumea are de lucru.', 'Primul an al crizei: șomajul aproape se triplează.', 'Băncile cad pe rând.', 'Roosevelt e ales președinte.', 'Punctul cel mai rău: aproape un sfert dintre oameni fără lucru.', 'New Deal începe să ajute, dar încet.'];
  const H = 150, Y = p => 190 - p / 25 * H;
  const draw = () => {
    const k = val('sAn'), [an, p] = D[k];
    $('#sLab').innerHTML = `<line x1="40" y1="190" x2="380" y2="190" stroke="#2a3557" stroke-width="2"/>` +
      [0, 10, 20].map(v => `<text x="34" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="#6f7a95">${v}%</text><line x1="40" y1="${Y(v)}" x2="380" y2="${Y(v)}" stroke="#1a2440"/>`).join('') +
      D.map(([a, v], i) => `<rect x="${50 + i * 54}" y="${Y(v)}" width="40" height="${190 - Y(v)}" rx="6" fill="${i === k ? '#ff6b5e' : '#2a3658'}"/><text x="${70 + i * 54}" y="210" text-anchor="middle" font-size="12" fill="#a9b4c9">${a}</text>`).join('') +
      `<text x="${70 + k * 54}" y="${Y(p) - 8}" text-anchor="middle" font-size="14" font-weight="800" fill="#ff6b5e">${fmt(p, 1)}%</text>`;
    $('#sTxt').innerHTML = `<b>${an}: ${fmt(p, 1)}%</b>, adică cam ${Math.max(1, Math.round(p / 5))} din 20 de oameni care voiau să lucreze nu găseau de lucru. ${T[k]}`;
  };
  seg('sAn', draw); draw();
}

quest();
