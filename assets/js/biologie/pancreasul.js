import { $, $$, cap, swap, setAttrs, mountSteps, lesson, seg, fmt } from './kit.js';
import { mountGlande } from './glande3d.js';
import { toGL, glicemie } from './glande.js';
const quest = lesson('pancreasul');

/* ---------- Antet: după masă ---------- */
{
  const gl = [0, 1, 2, 3, 4, 5].map(i => `<circle class="pGl" cx="${170 + (i % 3) * 20}" cy="${150 + Math.floor(i / 3) * 20}" r="6" fill="#ffd23f"/>`).join('');
  const S = [
    ['pMa', 'mănânci', '#ffd23f', '<path d="M40 220 h70 l-10 -40 h-50z" fill="#ff8f84"/><circle cx="75" cy="172" r="8" fill="#ff6b5e"/>'],
    ['pSa', 'glicemia urcă', '#ff6b5e', `<rect x="150" y="120" width="80" height="90" rx="16" fill="#3a1a2a" stroke="#ff6b5e" stroke-width="2"/>${gl}<text x="190" y="232" text-anchor="middle" font-size="12" fill="#a9b4c9">sângele</text>`],
    ['pIn', 'pancreasul: insulină', '#3ddc84', '<path d="M250 240 C270 214 330 220 370 236 C340 254 280 258 250 240z" fill="#3ddc84"/>' + [0, 1, 2].map(i => `<circle class="pIns" cx="${290 + i * 20}" cy="${210 - i * 6}" r="5" fill="#5ad1ff"/>`).join('')],
    ['pCe', 'glucoza intră în celule', '#5ad1ff', '<circle cx="320" cy="120" r="34" fill="none" stroke="#5ad1ff" stroke-width="3"/><text x="320" y="170" text-anchor="middle" font-size="12" fill="#a9b4c9">celula</text>'],
  ];
  $('#heroPa').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 40)).join('');
  mountSteps($('#heroPa').parentElement, {
    steps: [
      ['Masa', 'Zahărul și amidonul din prăjitură se digeră până la glucoză.'],
      ['Glicemia', 'Glucoza trece în sânge: glicemia crește.'],
      ['Insulina', 'Insulele lui Langerhans simt creșterea și trimit insulină în sânge.'],
      ['Celulele', 'Insulina deschide celulele pentru glucoză; ficatul păstrează restul. Glicemia revine la normal.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.fromTo('.pGl', { x: -80, opacity: 0 }, { x: 0, opacity: 1, duration: .7, stagger: .06 }, 's1');
      tl.fromTo('.pIns', { y: 20 }, { y: 0, duration: .5, stagger: .08 }, 's2');
      tl.to('.pGl', { x: i => 130 - (i % 3) * 14, y: i => -40 - Math.floor(i / 3) * 6, duration: .8, stagger: .05 }, 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountGlande('pa3d', 'paParts', 'paTxt', 'Pancreasul');

/* ---------- Laborator: tu ești pancreasul ---------- */
{
  const MIN = 40, MAX = 300, X = v => 30 + (v - MIN) / (MAX - MIN) * 340;
  const Z = [[MIN, 70, '#ffd23f'], [70, 100, '#3ddc84'], [100, 126, '#ff8f84'], [126, MAX, '#ff6b5e']];
  const COL = { scăzută: '#ffd23f', normală: '#3ddc84', prediabet: '#ff8f84', diabet: '#ff6b5e' };
  let g = 90, msg = 'Pornești de la 90 mg/dl, pe nemâncate.';
  const draw = () => {
    const z = glicemie(g);
    $('#pLab').innerHTML = Z.map(([a, b, c]) => `<rect x="${X(a)}" y="120" width="${X(b) - X(a)}" height="34" fill="${c}" opacity=".35"/>`).join('') +
      [70, 100, 126].map(v => `<text x="${X(v)}" y="176" text-anchor="middle" font-size="12" fill="#a9b4c9">${v}</text>`).join('') +
      `<polygon points="${X(g)},116 ${X(g) - 9},96 ${X(g) + 9},96" fill="#e9e4da"/><line x1="${X(g)}" y1="116" x2="${X(g)}" y2="158" stroke="#e9e4da" stroke-width="3"/>
      <text x="200" y="52" text-anchor="middle" font-size="28" font-weight="800" fill="${COL[z]}">${g} mg/dl</text>
      <text x="200" y="80" text-anchor="middle" font-size="14" fill="#a9b4c9">adică ${fmt(toGL(g), 2)} g/l · glicemie ${z}</text>
      <text x="200" y="220" text-anchor="middle" font-size="13" fill="#6f7a95">scăzută · normală · prediabet · diabet</text>`;
    $('#pTxt').innerHTML = msg;
  };
  seg('pMod', () => { g = 90; msg = $('#pMod [aria-pressed=true]').dataset.v === '1' ? 'Diabet de tip 1: celulele care fac insulina au fost distruse. Încearcă să mănânci.' : 'Pancreas sănătos. Pornești de la 90 mg/dl.'; draw(); });
  $$('#pAct .opt').forEach(b => b.onclick = () => {
    const d = +b.dataset.d, diab = $('#pMod [aria-pressed=true]').dataset.v === '1';
    if (d === -35 && diab) { msg = '<b>Nu se întâmplă nimic.</b> Pancreasul nu mai poate face insulină. Bolnavul își face injecții cu insulină.'; draw(); return; }
    g = Math.max(MIN, Math.min(MAX, g + d));
    const z = glicemie(g);
    msg = { scăzută: '<b>Hipoglicemie!</b> Neliniște, tremur, transpirație. Trimite glucagon sau mănâncă ceva dulce.', normală: '<b>În zona verde.</b> Bine ținut!',
      prediabet: '<b>Glicemia e mare.</b> Trimite insulină.', diabet: diab ? '<b>Glicemie foarte mare.</b> Fără insulină, glucoza rămâne în sânge și ajunge în urină.' : '<b>Foarte mare!</b> Trimite insulină.' }[z];
    draw();
  });
  draw();
}

quest();
