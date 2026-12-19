import { $, fmt, seg, val, arrow, mountSteps, lesson, reduce } from './kit.js';
import { pulleyForce, G } from './mech.js';
const quest = lesson('scripetele');
const NAMES = ['scripete fix', 'scripete mobil', 'fix + mobil'];

// mode 0 = fix, 1 = mobil, 2 = fix + mobil; p = metri de fir trași (0…1); m = masa în kg
function scene(mode, p, m) {
  const R = m * G, F = pulleyForce(R, mode ? 1 : 0), rise = mode ? p / 2 : p, k = 60 / R, PX = 80;
  const box = (x, y) => `<rect x="${x - 28}" y="${y}" width="56" height="44" rx="6" fill="#a9b4c9"/><text x="${x}" y="${y + 28}" text-anchor="middle" font-size="15" font-weight="800" fill="#0b1020">${m} kg</text>`
    + arrow(x - 40, y + 22, x - 40, y + 22 + R * k, '#a9b4c9', 4) + `<text x="${x - 48}" y="${y + 30 + R * k}" text-anchor="end" font-size="14" font-weight="800" fill="#a9b4c9">R = ${fmt(R)} N</text>`;
  const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#eef1f8" stroke-width="4"/><circle cx="${x}" cy="${y}" r="4" fill="#eef1f8"/>`;
  const hand = (x, y, up) => `<circle cx="${x}" cy="${y}" r="9" fill="#ff9f43"/>` + arrow(x + 18, y, x + 18, y + (up ? -1 : 1) * F * k, '#ff6b5e', 5)
    + `<text x="${x + 30}" y="${y + (up ? -1 : 1) * F * k / 2 + 5}" font-size="15" font-weight="800" fill="#ff6b5e">F = ${fmt(F)} N</text>`;
  let s = '<line x1="60" y1="16" x2="340" y2="16" stroke="#a9b4c9" stroke-width="4"/>';
  if (mode === 0) {
    const yL = 210 - rise * PX, yH = 160 + p * PX;
    s += `<line x1="200" y1="16" x2="200" y2="70" stroke="#a9b4c9" stroke-width="3"/>
      <path d="M172 ${yL} L172 70 A28 28 0 0 1 228 70 L228 ${yH}" fill="none" stroke="#ffd23f" stroke-width="3"/>` + wheel(200, 70, 28) + box(172, yL) + hand(228, yH, false);
  } else {
    const wy = 180 - rise * PX, right = mode === 1
      ? `L228 ${110 - p * PX}` : `L228 60 A24 24 0 0 1 276 60 L276 ${150 + p * PX}`;
    s += `<path d="M172 16 L172 ${wy} A28 28 0 0 0 228 ${wy} ${right}" fill="none" stroke="#ffd23f" stroke-width="3"/>` + wheel(200, wy, 28)
      + `<line x1="200" y1="${wy}" x2="200" y2="${wy + 40}" stroke="#a9b4c9" stroke-width="3"/>` + box(200, wy + 40);
    if (mode === 2) s += `<line x1="252" y1="16" x2="252" y2="60" stroke="#a9b4c9" stroke-width="3"/>` + wheel(252, 60, 24) + hand(276, 150 + p * PX, false);
    else s += hand(228, 110 - p * PX, true);
  }
  return { svg: s, F, R, rise };
}

/* ---------- Hero: fix, mobil, compus ---------- */
{
  const M = 100, st = { t: 0 };
  const draw = () => { const mode = Math.min(2, Math.floor(st.t)), p = st.t - mode;
    $('#hsScene').innerHTML = scene(mode, p, M).svg; };
  $('#heroSc').innerHTML = '<g id="hsScene"></g>';
  const R = M * G;
  mountSteps($('#heroSc').parentElement, {
    steps: [
      ['Fix', `Scripete fix: tragi 1 m de fir în jos, corpul urcă 1 m. Forța e cât greutatea: ${fmt(pulleyForce(R))} N.`],
      ['Mobil', `Scripete mobil: corpul e ținut de două fire. Tragi cu ${fmt(pulleyForce(R, 1))} N, dar pentru 1 m de fir corpul urcă doar 0,5 m.`],
      ['Fix + mobil', `Adaugi un scripete fix: tot ${fmt(pulleyForce(R, 1))} N, dar acum tragi în jos, mult mai comod.`],
    ],
    build(tl) {
      draw();
      // t: 0…1 fix, 1…2 mobil, 2…3 compus; partea zecimală = cât fir ai tras
      tl.addLabel('s0').to(st, { t: .999, duration: 2, ease: 'power1.inOut', onUpdate: draw })
        .addLabel('s1', '+=.4').set(st, { t: 1, onUpdate: draw }, 's1').to(st, { t: 1.999, duration: 2, ease: 'power1.inOut', onUpdate: draw }, 's1+=.3')
        .addLabel('s2', '+=.4').set(st, { t: 2, onUpdate: draw }, 's2').to(st, { t: 2.999, duration: 2, ease: 'power1.inOut', onUpdate: draw }, 's2+=.3')
        .addLabel('s3', '+=.4');
    },
    final() { st.t = 2.999; draw(); },
  });
}

/* ---------- Laborator ---------- */
{
  let m = 50, p = 0, raf = 0;
  function draw() {
    const mode = val('pMode'), r = scene(mode, p, m);
    $('#pul').innerHTML = r.svg; $('#pM').textContent = `${m} kg`;
    $('#pRead').textContent = `F = ${fmt(r.F)} N  ·  fir: ${fmt(p, 2)} m  ·  corpul: ${fmt(r.rise, 2)} m`;
    $('#pTxt').textContent = p < 1 ? `${NAMES[mode]}: greutatea e ${fmt(r.R)} N, tragi cu ${fmt(r.F)} N.`
      : mode === 0 ? `Ai tras 1 m de fir, corpul a urcat 1 m. Lucrul mecanic: ${fmt(r.F)} · 1 = ${fmt(r.R)} · 1 = ${fmt(r.R)} J.`
      : `Ai tras 1 m de fir, corpul a urcat doar 0,5 m. Lucrul mecanic e același: ${fmt(r.F)} · 1 = ${fmt(r.R)} · 0,5 = ${fmt(r.F)} J.`;
  }
  const animate = to => {
    cancelAnimationFrame(raf);
    if (reduce) { p = to; draw(); return; }
    const from = p, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1200); p = from + (to - from) * (1 - (1 - k) ** 2); draw(); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  seg('pMode', () => { cancelAnimationFrame(raf); p = 0; draw(); });
  $('#pMinus').onclick = () => { m = Math.max(10, m - 10); draw(); };
  $('#pPlus').onclick = () => { m = Math.min(200, m + 10); draw(); };
  $('#pPull').onclick = () => animate(1);
  $('#pDown').onclick = () => animate(0);
  draw();
}

$('#crane').textContent = `${fmt(5 * 736 * 60 / (G * 30))} kg`;
quest();
