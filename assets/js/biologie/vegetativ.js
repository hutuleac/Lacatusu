import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
const quest = lesson('vegetativ');

/* ---------- Antet: balanța ---------- */
{
  const S = [
    ['vBa', 'două ramuri, o balanță', '#a9b4c9', '<path d="M200 230 L180 270 H220z" fill="#a9b4c9"/>'],
    ['vSi', 'simpaticul: acțiune', '#ff6b5e', '<circle cx="110" cy="180" r="34" fill="#ff6b5e"/><text x="110" y="186" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">luptă</text>'],
    ['vPa', 'parasimpaticul: odihnă', '#3ddc84', '<circle cx="290" cy="180" r="34" fill="#3ddc84"/><text x="290" y="186" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">odihnă</text>'],
    ['vEc', 'echilibru după nevoie', '#ffd23f', ''],
  ];
  $('#heroVe').innerHTML = `<g id="vBeam"><line x1="100" y1="220" x2="300" y2="220" stroke="#a9b4c9" stroke-width="6"/></g>` + S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroVe').parentElement, {
    steps: [
      ['Balanța', 'Sistemul vegetativ are două ramuri, cu efecte opuse asupra acelorași organe.'],
      ['Simpaticul', 'La efort sau frică: inimă rapidă, pupile mari, digestie oprită.'],
      ['Parasimpaticul', 'În repaus: inimă lentă, salivă și digestie pornite.'],
      ['Echilibrul', 'Corpul trece de la una la alta după nevoie, fără să te întrebe.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.to('#vBeam,#vSi', { y: 18, duration: .5 }, 's1').to('#vBeam', { rotation: -6, svgOrigin: '200 220', duration: .5 }, 's1');
      tl.to('#vBeam', { rotation: 6, svgOrigin: '200 220', duration: .5 }, 's2').to('#vSi', { y: -18, duration: .5 }, 's2').to('#vPa', { y: 18, duration: .5 }, 's2');
      tl.to('#vBeam', { rotation: 0, duration: .5 }, 's3').to('#vSi,#vPa,#vBeam', { y: 0, duration: .5 }, 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  // organ, simpatic, parasimpatic
  const O = [['pupila', 'dilatată', 'micșorată'], ['inima', 'bate repede', 'bate rar'], ['bronhiile', 'dilatate', 'strâmtate'], ['saliva', 'puțină', 'multă'], ['stomacul', 'digestie oprită', 'digestie pornită']];
  const draw = () => {
    const s = $('#vMod [aria-pressed=true]').dataset.v === 's', c = s ? '#ff6b5e' : '#3ddc84';
    const icon = [
      `<circle cx="40" cy="0" r="18" fill="#5ad1ff"/><circle cx="40" cy="0" r="${s ? 13 : 5}" fill="#0b1020"/>`,
      `<path d="M40 ${-8} c-14 -16 -34 2 0 24 c34 -22 14 -40 0 -24z" fill="#ff6b5e"/>`,
      `<path d="M40 -18 V0 M40 0 L${s ? 22 : 30} 18 M40 0 L${s ? 58 : 50} 18" stroke="#9fdcff" stroke-width="${s ? 8 : 4}" stroke-linecap="round"/>`,
      Array.from({ length: s ? 1 : 5 }, (_, i) => `<circle cx="${28 + i * 6}" cy="${(i % 2) * 6}" r="3" fill="#9fdcff"/>`).join(''),
      `<ellipse cx="40" cy="0" rx="22" ry="14" fill="#ff8f84" opacity="${s ? .4 : 1}"/>`,
    ];
    $('#vLab').innerHTML = O.map(([n, a, b], i) => `<g transform="translate(20 ${30 + i * 48})">${icon[i]}<text x="80" y="5" font-size="15" fill="#a9b4c9">${n}:</text><text x="170" y="5" font-size="15" font-weight="700" fill="${c}">${s ? a : b}</text></g>`).join('');
    $('#vTxt').innerHTML = s ? '<b>Simpaticul</b> e la comandă: corpul trimite oxigen și glucoză spre mușchi, iar digestia poate aștepta.' : '<b>Parasimpaticul</b> e la comandă: corpul digeră, refăcându-și rezervele.';
  };
  seg('vMod', draw); draw();
}

quest();
