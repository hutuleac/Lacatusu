import { $, cap, swap, setAttrs, mountSteps, lesson, seg, fmt } from './kit.js';
import { marire, aparent } from './micro.js';
const quest = lesson('celula');

/* ---------- Antet: celula ---------- */
{
  const mito = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="18" ry="8" fill="#ff8f84"/><path d="M${x - 12} ${y} q4 -5 8 0 q4 5 8 0 q4 -5 8 0" stroke="#0b1020" stroke-width="2" fill="none"/></g>`;
  const S = [
    ['cMe', 'membrana', '#5ad1ff', '<path d="M200 50 C300 50 350 110 340 170 C330 240 260 270 190 262 C110 254 60 210 62 150 C64 90 110 50 200 50z" fill="none" stroke="#5ad1ff" stroke-width="5"/>'],
    ['cCi', 'citoplasma', '#9fdcff', '<path d="M200 54 C296 54 345 112 336 170 C326 236 258 266 190 258 C112 250 66 208 66 150 C68 92 112 54 200 54z" fill="#9fdcff" opacity=".18"/>'],
    ['cNu', 'nucleul', '#b68cff', '<circle cx="200" cy="160" r="40" fill="#b68cff"/><circle cx="210" cy="150" r="10" fill="#0b1020" opacity=".5"/>'],
    ['cMi', 'mitocondriile', '#ff8f84', mito(110, 120, 20) + mito(280, 200, -30) + mito(130, 210, 60) + mito(290, 110, 10)],
  ];
  $('#heroCe').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 30)).join('');
  mountSteps($('#heroCe').parentElement, {
    steps: [
      ['Membrana', 'Învelișul subțire care lasă să treacă doar anumite substanțe.'],
      ['Citoplasma', 'Interiorul celulei, un gel în care au loc cele mai multe reacții.'],
      ['Nucleul', 'Păstrează ADN-ul și conduce activitatea celulei.'],
      ['Mitocondriile', 'Produc energie, folosind hrana și oxigenul.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- La microscop ---------- */
{
  // [nume, mărimea reală a unei celule în µm, ce vezi, desenul unei celule la scara s (px pe µm)]
  const P = {
    ep: ['celulă epitelială din obraz', 60, 'Celule turtite, ca niște plăci, cu nucleul mic la mijloc. Țesut epitelial.',
      (x, y, s) => `<path d="M${x - 30 * s} ${y - 20 * s} L${x + 26 * s} ${y - 28 * s} L${x + 32 * s} ${y + 18 * s} L${x - 22 * s} ${y + 28 * s}z" fill="#ffb3c7" opacity=".7" stroke="#ff8fab"/><circle cx="${x}" cy="${y}" r="${5 * s}" fill="#7b3fbf"/>`],
    sg: ['globul roșu', 8, 'Mulți globuli roșii, rotunzi, fără nucleu, și din când în când un globul alb mai mare, cu nucleu. Sângele e țesut conjunctiv.',
      (x, y, s) => `<circle cx="${x}" cy="${y}" r="${4 * s}" fill="#ff6b5e"/><circle cx="${x}" cy="${y}" r="${1.8 * s}" fill="#ff8f84"/>`],
    mu: ['fibră musculară striată (grosime)', 50, 'Fibre lungi, cu dungi transversale și mai mulți nuclei. Țesut muscular striat.',
      (x, y, s) => `<rect x="${x - 120 * s}" y="${y - 25 * s}" width="${240 * s}" height="${50 * s}" fill="#ff8f84" opacity=".8"/>` + Array.from({ length: 24 }, (_, i) => `<line x1="${x - 120 * s + i * 10 * s}" y1="${y - 25 * s}" x2="${x - 120 * s + i * 10 * s}" y2="${y + 25 * s}" stroke="#b33" stroke-width="${Math.max(.6, s * 1.5)}"/>`).join('') + `<ellipse cx="${x - 40 * s}" cy="${y - 14 * s}" rx="${7 * s}" ry="${3 * s}" fill="#7b3fbf"/><ellipse cx="${x + 50 * s}" cy="${y + 12 * s}" rx="${7 * s}" ry="${3 * s}" fill="#7b3fbf"/>`],
    ne: ['corp de neuron', 30, 'Corpuri celulare cu prelungiri: dendrite și un axon. Țesut nervos.',
      (x, y, s) => `<g stroke="#b68cff" stroke-width="${Math.max(1, 3 * s)}" fill="none"><path d="M${x} ${y} l${-40 * s} ${-30 * s} M${x} ${y} l${45 * s} ${-25 * s} M${x} ${y} l${-35 * s} ${35 * s} M${x} ${y} l${110 * s} ${50 * s}"/></g><circle cx="${x}" cy="${y}" r="${15 * s}" fill="#b68cff"/><circle cx="${x}" cy="${y}" r="${5 * s}" fill="#5a2d8f"/>`],
  };
  const draw = () => {
    const p = $('#mPrep [aria-pressed=true]').dataset.v, ob = +$('#mOb [aria-pressed=true]').dataset.v, M = marire(10, ob), [n, um, txt, f] = P[p];
    // pe ecran: 1 µm la mărirea 400 ≈ 1,2 px
    const s = M * .003, pts = p === 'sg' ? [[100, 100], [160, 90], [220, 110], [280, 100], [120, 160], [190, 170], [260, 160], [150, 220], [230, 220], [300, 200], [90, 210]] : p === 'mu' ? [[200, 120], [200, 190]] : [[150, 120], [260, 190], [120, 210]];
    const all = pts.map(([x, y]) => f(x, y, s)).join('') + (p === 'sg' ? `<circle cx="300" cy="140" r="${6 * s}" fill="#e9e4da"/><circle cx="300" cy="140" r="${3.5 * s}" fill="#7b3fbf"/>` : '');
    $('#mLab').innerHTML = `<defs><clipPath id="mClip"><circle cx="200" cy="150" r="140"/></clipPath></defs><circle cx="200" cy="150" r="140" fill="#f4efe3"/><g clip-path="url(#mClip)">${all}</g><circle cx="200" cy="150" r="140" fill="none" stroke="#2a3557" stroke-width="8"/>
      <text x="390" y="290" text-anchor="end" font-size="16" font-weight="800" fill="#ffd23f">${M}×</text>`;
    $('#mTxt').innerHTML = `Mărirea: 10 × ${ob} = <b>${M}×</b>. Un ${n} de circa ${um} µm pare de <b>${fmt(aparent(um, M), 1)} mm</b>. ${txt}`;
  };
  seg('mPrep', draw); seg('mOb', draw); draw();
}

quest();
