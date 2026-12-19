import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { om } from './om.js';
const quest = lesson('tiroida');

// tiroida ca fluture, în fața traheii (centrul x, y; s = mărimea)
const fluture = (x, y, s = 1, c = '#ff6b5e') => `<g fill="${c}"><ellipse cx="${x - 16 * s}" cy="${y}" rx="${14 * s}" ry="${22 * s}"/><ellipse cx="${x + 16 * s}" cy="${y}" rx="${14 * s}" ry="${22 * s}"/><rect x="${x - 8 * s}" y="${y + 4 * s}" width="${16 * s}" height="${9 * s}"/></g>`;

/* ---------- Antet: iod -> tiroidă -> hormoni -> celule ---------- */
{
  const iod = [0, 1, 2, 3].map(i => `<circle class="tIod" cx="${70 + i * 9}" cy="${120 + (i % 2) * 8}" r="4" fill="#ffd23f"/>`).join('');
  const S = [
    ['tSa', 'iod din sare', '#ffd23f', `<rect x="50" y="140" width="44" height="70" rx="10" fill="#a9b4c9"/><rect x="56" y="128" width="32" height="14" rx="4" fill="#6f7a95"/><text x="72" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="#0b1020">sare</text>${iod}`],
    ['tTi', 'tiroida, pe trahee', '#ff6b5e', `<rect x="186" y="90" width="28" height="140" rx="10" fill="#2a3557"/>${fluture(200, 160)}`],
    ['tHo', 'hormoni cu iod', '#5ad1ff', [0, 1, 2].map(i => `<circle class="tHor" cx="${240 + i * 22}" cy="${160 + (i - 1) * 14}" r="6" fill="#5ad1ff"/>`).join('')],
    ['tCe', 'celulele ard hrana', '#3ddc84', [0, 1, 2].map(i => `<circle cx="${330}" cy="${110 + i * 50}" r="18" fill="none" stroke="#3ddc84" stroke-width="3"/><path class="tFl" d="M${330} ${120 + i * 50} q-8 -10 0 -20 q8 10 0 20z" fill="#ffd23f"/>`).join('')],
  ];
  $('#heroTi').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 40)).join('');
  mountSteps($('#heroTi').parentElement, {
    steps: [
      ['Iodul', 'Iodul vine din hrană și din sarea iodată.'],
      ['Tiroida', 'Tiroida, ca un fluture în fața traheii, prinde iodul din sânge.'],
      ['Hormonii', 'Face din el hormonii tiroidieni și îi trimite în sânge.'],
      ['Metabolismul', 'Celulele ard hrana mai repede: corpul are energie și căldură, iar la copil creierul se dezvoltă.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.to('.tIod', { x: 120, y: 30, duration: .8, stagger: .08 }, 's1');
      tl.fromTo('.tHor', { x: -30 }, { x: 0, duration: .6, stagger: .08 }, 's2');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: cuptorul ---------- */
{
  // [flacăra 0..1, inima, gușă, omul, ce se întâmplă]
  const R = {
    copil: {
      putin: [.25, 'lentă', 1.4, [1.15, { legs: .7, head: 1.3 }], '<b>Nanism tiroidian cu cretinism.</b> Copilul rămâne mic și disproporționat, cu picioare scurte, are gușă și întârziere mintală. De aceea nou-născuții sunt testați pentru lipsa hormonilor tiroidieni.'],
      normal: [.6, 'normală', 1, [1.45, {}], '<b>Creștere și dezvoltare normale</b>, inclusiv a creierului.'],
      mult: [1, 'rapidă', 1.4, [1.45, {}], '<b>Prea mult hormon.</b> Ca la adult: slăbire, inimă rapidă, transpirație, agitație.'],
    },
    adult: {
      putin: [.25, 'lentă', 1.4, [1.72, {}], '<b>Mixedem.</b> Țesuturile se umflă, omul se îngrașă, îi e mereu frig, inima bate rar, îi cade părul, e obosit.'],
      normal: [.6, 'normală', 1, [1.72, {}], '<b>Metabolism normal.</b>'],
      mult: [1, 'rapidă', 1.4, [1.72, {}], '<b>Boala Basedow-Graves</b> (gușa exoftalmică): gușă, ochi ieșiți în afară (exoftalmie), slăbire, inimă rapidă, transpirație, nervozitate.'],
    },
  };
  const draw = () => {
    const v = $('#tVar [aria-pressed=true]').dataset.v, c = $('#tCant [aria-pressed=true]').dataset.v, [f, inima, g, [H, o], t] = R[v][c];
    const fh = 30 + f * 90;
    $('#tLab').innerHTML = `<rect x="30" y="150" width="140" height="120" rx="14" fill="#1b2747" stroke="#a9b4c9" stroke-width="2"/>
      <path d="M100 ${260 - fh} C${70 - f * 20} ${250 - fh * .4} 70 260 100 262 C130 260 ${130 + f * 20} ${250 - fh * .4} 100 ${260 - fh}z" fill="#ffd23f"/>
      <text x="100" y="140" text-anchor="middle" font-size="14" fill="#a9b4c9">metabolismul</text>
      <text x="100" y="292" text-anchor="middle" font-size="14" fill="#a9b4c9">inima: <tspan font-weight="700" fill="#ff6b5e">${inima}</tspan></text>` +
      om(290, H, '#a9b4c9', o) + fluture(290, 280 - H * 100 * .845, .3 * g);
    $('#tTxt').innerHTML = t;
  };
  seg('tVar', draw); seg('tCant', draw); draw();
}

quest();
