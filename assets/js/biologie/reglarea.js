import { $, cap, swap, setAttrs, mountSteps, lesson, seg, arrow } from './kit.js';
const quest = lesson('reglarea');

/* ---------- Antet: setea ---------- */
{
  const S = [
    ['rSa', 'sângele are prea puțină apă', '#ff6b5e', '<rect x="40" y="200" width="100" height="40" rx="12" fill="#3a1a2a" stroke="#ff6b5e" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${56 + i * 14}" cy="220" r="4" fill="#ffd23f"/>`).join('')],
    ['rHt', 'hipotalamusul simte', '#5ad1ff', arrow(90, 196, 180, 110, '#a9b4c9', 3) + '<ellipse cx="210" cy="90" rx="40" ry="24" fill="#5ad1ff"/>'],
    ['rSe', 'setea: cale nervoasă', '#ffd23f', arrow(250, 80, 320, 50, '#ffd23f', 3) + '<rect x="320" y="30" width="30" height="44" rx="6" fill="#9fdcff"/>'],
    ['rVa', 'vasopresina: rinichii rețin apa', '#3ddc84', arrow(220, 116, 290, 196, '#3ddc84', 3, '6 5') + '<path d="M300 200 c-20 0 -24 40 0 44 c12 0 14 -12 8 -22 c6 -10 4 -22 -8 -22z" fill="#b68cff"/>'],
  ];
  $('#heroRe').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 280)).join('');
  mountSteps($('#heroRe').parentElement, {
    steps: [
      ['Abaterea', 'Ai transpirat mult: sângele e mai concentrat.'],
      ['Receptorul', 'Celule din hipotalamus simt concentrația crescută.'],
      ['Calea nervoasă', 'Apare senzația de sete: bei apă.'],
      ['Calea umorală', 'Hipofiza eliberează vasopresină; rinichii trimit apa înapoi în sânge.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: bilanțul apei ---------- */
{
  // [vasopresină 0..1, sete 0..1, culoarea urinei, cantitatea 0..1, text]
  const R = {
    bea: [.1, 0, '#f7f3c4', .9, '<b>Ai băut mult.</b> Sângele e mai diluat: hipotalamusul oprește setea și eliberarea de vasopresină. Rinichii elimină mai multă urină, deschisă la culoare.'],
    ok: [.45, .3, '#f2d64b', .5, '<b>O zi obișnuită.</b> Vasopresina e la un nivel mediu; urina e galben-pai.'],
    alerga: [.95, 1, '#d99a2b', .15, '<b>Ai pierdut multă apă prin transpirație.</b> Hipotalamusul pornește setea și multă vasopresină: rinichii rețin apa, urina e puțină și închisă la culoare. Bea apă!'],
  };
  const bar = (x, t, v, c) => `<rect x="${x}" y="40" width="50" height="150" rx="10" fill="#1b2747"/><rect x="${x}" y="${190 - 150 * v}" width="50" height="${150 * v}" rx="10" fill="${c}"/><text x="${x + 25}" y="214" text-anchor="middle" font-size="12" fill="#a9b4c9">${t}</text>`;
  const draw = () => {
    const [va, se, col, q, t] = R[$('#aMod [aria-pressed=true]').dataset.v];
    $('#aLab').innerHTML = bar(30, 'vasopresina', va, '#3ddc84') + bar(110, 'setea', se, '#ffd23f') +
      `<path d="M230 60 h120 l-12 130 h-96z" fill="#1b2747" stroke="#a9b4c9" stroke-width="2"/><rect x="246" y="${188 - 126 * q}" width="88" height="${126 * q}" fill="${col}"/><text x="290" y="214" text-anchor="middle" font-size="12" fill="#a9b4c9">urina</text>`;
    $('#aTxt').innerHTML = t;
  };
  seg('aMod', draw); draw();
}

quest();
