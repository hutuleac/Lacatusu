import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson, reduce } from './kit.js';
import { press, hydro, pressure, G } from './fluids.js';
const quest = lesson('legea-pascal');

// presa: w1, w2 = lățimile pistoanelor (px), d1 = cât a coborât pistonul mic (px), d2 = cât a urcat cel mare (px)
function scene({ w1 = 26, w2 = 150, d1 = 0, d2 = 0, F1, F2, car = true, p = null, spread = 0 }) {
  const x1 = 60, x2 = 230, y1 = 110 + d1, y2 = 150 - d2, oil = '#ffd23f';
  return `<path d="M${x1 - w1 / 2} 70 V236 H${x2 + w2 / 2} V90 M${x2 - w2 / 2} 90 V214 H${x1 + w1 / 2} V70" fill="none" stroke="#cfe8ff" stroke-width="3"/>
    <path d="M${x1 - w1 / 2 + 2} ${y1} V234 H${x2 + w2 / 2 - 2} V${y2} H${x2 - w2 / 2 + 2} V216 H${x1 + w1 / 2 - 2} V${y1}z" fill="${oil}" opacity=".3"/>
    <rect x="${x1 - w1 / 2 + 2}" y="${y1 - 8}" width="${w1 - 4}" height="8" fill="#a9b4c9"/><rect x="${x2 - w2 / 2 + 2}" y="${y2 - 10}" width="${w2 - 4}" height="10" fill="#a9b4c9"/>
    ${F1 ? arrow(x1, y1 - 60, x1, y1 - 10, '#ff6b5e', 5) + `<text x="${x1}" y="${y1 - 66}" text-anchor="middle" font-size="14" font-weight="800" fill="#ff6b5e">F₁ = ${fmt(F1)} N</text>` : ''}
    ${car ? `<g transform="translate(${x2 - 50} ${y2 - 44})"><rect x="0" y="10" width="100" height="22" rx="8" fill="#5ad1ff"/><path d="M18 10 L30 -6 H68 L82 10z" fill="#5ad1ff"/><circle cx="24" cy="34" r="9" fill="#1a2238" stroke="#a9b4c9" stroke-width="3"/><circle cx="76" cy="34" r="9" fill="#1a2238" stroke="#a9b4c9" stroke-width="3"/></g>` : ''}
    ${F2 ? arrow(x2 + w2 / 2 + 14, y2 + 50, x2 + w2 / 2 + 14, y2 + 4, '#4ade9b', 5) + `<text x="${x2 + w2 / 2 + 8}" y="${y2 + 70}" text-anchor="end" font-size="14" font-weight="800" fill="#4ade9b">F₂ = ${fmt(F2)} N</text>` : ''}
    ${p !== null ? `<g opacity="${spread}">${[[110, 225, 0, 1], [150, 225, 0, -1], [230, 190, 1, 0], [230, 190, -1, 0], [230, 190, 0, -1], [x1, 180, 1, 0], [x1, 180, -1, 0]].map(([x, y, dx, dy]) => arrow(x, y, x + dx * 22, y + dy * 22, '#ff9f43', 3)).join('')}
      <text x="140" y="256" text-anchor="middle" font-size="14" font-weight="800" fill="#ff9f43">p = ${fmt(p)} Pa peste tot</text></g>` : ''}`;
}

/* ---------- Hero: presa, în pași ---------- */
{
  const S1 = 20e-4, S2 = 200e-4, F1 = 100, F2 = press(F1, S1, S2), p = pressure(F1, S1), st = { d1: 0, spread: 0, f2: 0 };
  const draw = () => $('#hpScene').innerHTML = scene({ d1: st.d1, d2: st.d1 * S1 / S2, F1, F2: st.f2 ? F2 : 0, p, spread: st.spread });
  $('#heroPa').innerHTML = '<g id="hpScene"></g>' + cap('o0', 'presă hidraulică cu ulei', '#eef1f8', 1, 200, 26) + cap('o1', `p = F₁ / S₁ = ${fmt(p)} Pa`, '#ff9f43', 0, 200, 26) +
    cap('o2', `pe S₂ de 10 ori mai mare: ${fmt(F2)} N`, '#4ade9b', 0, 200, 26) + cap('o3', 'mic coboară mult, mare urcă puțin', '#ffd23f', 0, 200, 26);
  draw();
  mountSteps($('#heroPa').parentElement, {
    steps: [
      ['Presa', `Pistonul mic are ${fmt(S1 * 1e4)} cm², cel mare ${fmt(S2 * 1e4)} cm². Între ele e ulei, care nu se comprimă.`],
      ['Presiunea', `Apeși pistonul mic cu ${fmt(F1)} N. În ulei apare p = ${fmt(F1)} / 0,002 = ${fmt(p)} Pa, la fel în toate punctele și direcțiile.`],
      ['Forța mare', `Pe pistonul mare, aceeași presiune apasă o arie de 10 ori mai mare: F₂ = ${fmt(p)} · 0,02 = ${fmt(F2)} N. Ridică mașina!`],
      ['Prețul', 'Uleiul care pleacă din cilindrul mic ajunge în cel mare: pistonul mic coboară de 10 ori mai mult decât urcă cel mare.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1').to(st, { spread: 1, duration: .8, onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.5').to(st, { f2: 1, duration: .1, onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.6').to(st, { spread: 0, duration: .3, onUpdate: draw }, 's3').to(st, { d1: 80, duration: 2, ease: 'power1.inOut', onUpdate: draw }, 's3+=.2'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { Object.assign(st, { d1: 80, spread: 0, f2: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  const CAR = 1000 * G;
  let F1 = 50, d = 0, raf = 0;
  function draw() {
    const S1 = val('pS1'), S2 = val('pS2'), F2 = press(F1, S1, S2), lifts = F2 >= CAR, l2 = d * S1 / S2;
    const w2 = 150, w1 = Math.max(14, w2 * Math.sqrt(S1 / S2) * 1.6);
    $('#press').innerHTML = scene({ w1, w2, d1: lifts ? d * 6 : 0, d2: lifts ? l2 * 6 : 0, F1, F2 });
    $('#pF').textContent = `${F1} N`;
    $('#pRead').textContent = `F₂ = ${fmt(F1)} · ${fmt(S2)} / ${fmt(S1)} = ${fmt(F2)} N`;
    $('#pTxt').textContent = !lifts ? `Mașina cântărește ${fmt(CAR)} N. Îți mai trebuie ${fmt(CAR - F2)} N pe pistonul mare: mărește F₁ sau raportul ariilor.`
      : d ? `Pistonul mic a coborât ${fmt(d)} cm, mașina a urcat ${fmt(l2, 2)} cm (de ${fmt(S2 / S1)} ori mai puțin).`
      : `F₂ = ${fmt(F2)} N ≥ ${fmt(CAR)} N: ajunge ca să ridici mașina. Apasă pistonul.`;
  }
  const animate = to => {
    cancelAnimationFrame(raf);
    if (reduce) { d = to; draw(); return; }
    const from = d, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 900); d = from + (to - from) * k; draw(); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  seg('pS1', () => { d = 0; draw(); }); seg('pS2', () => { d = 0; draw(); });
  $('#pFm').onclick = () => { F1 = Math.max(10, F1 - 10); d = 0; draw(); };
  $('#pFp').onclick = () => { F1 = Math.min(300, F1 + 10); d = 0; draw(); };
  $('#pPush').onclick = () => animate(d >= 10 ? 0 : 10);
  draw();
}

$('#ptot').textContent = `${fmt(100000 + hydro(1000, .1))} Pa`;
$('#barP').textContent = `${fmt(hydro(1000, 10))} Pa`;
$('#barF').textContent = `${fmt(hydro(1000, 10) * .25)} N`;
quest();
