import { $, fmt, seg, val, cap, swap, setAttrs, mountSteps, lesson, reduce } from './kit.js';
import { kinetic, potential } from './mech.js';
const quest = lesson('energia-mecanica');

// bila la înălțimea y (din H), cu barele Ep și Ec; top/bot = coordonatele turnului; E = energia totală
function scene(m, H, y, { x = 70, top = 50, bot = 250, bx = 180, bw = 34, maxE }) {
  const py = bot - (bot - top) * y / H, Ep = potential(m, y), Ec = potential(m, H) - Ep, sc = (bot - top) / maxE;
  const bar = (bxx, e, c, l) => `<rect x="${bxx}" y="${bot - e * sc}" width="${bw}" height="${e * sc}" fill="${c}"/><text x="${bxx + bw / 2}" y="${bot + 16}" text-anchor="middle" font-size="12" font-weight="800" fill="${c}">${l}</text><text x="${bxx + bw / 2}" y="${bot - e * sc - 6}" text-anchor="middle" font-size="12" fill="${c}">${fmt(e, 0)} J</text>`;
  return `<line x1="${x - 30}" y1="${bot}" x2="${x + 30}" y2="${bot}" stroke="#eef1f8" stroke-width="3"/><line x1="${x - 24}" y1="${top}" x2="${x - 24}" y2="${bot}" stroke="#a9b4c9" stroke-dasharray="4 4"/>
    <text x="${x - 28}" y="${top + 4}" text-anchor="end" font-size="12" fill="#a9b4c9">${H} m</text><circle cx="${x}" cy="${py - 10}" r="10" fill="#ffd23f"/>` +
    bar(bx, Ep, '#5ad1ff', 'Ep') + bar(bx + bw + 12, Ec, '#ff6b5e', 'Ec') + bar(bx + 2 * (bw + 12), Ep + Ec, '#4ade9b', 'E');
}

/* ---------- Hero ---------- */
{
  const st = { y: 5 };
  const draw = () => $('#emScene').innerHTML = scene(2, 5, st.y, { x: 90, top: 70, bot: 270, bx: 190, bw: 44, maxE: 100 });
  $('#heroEm').innerHTML = '<g id="emScene"></g>' + cap('o0', 'sus: toată energia e potențială', '#5ad1ff', 1) + cap('o1', 'la jumătate: jumătate-jumătate', '#eef1f8') +
    cap('o2', 'jos: toată e cinetică', '#ff6b5e') + cap('o3', 'suma rămâne 100 J', '#4ade9b');
  draw();
  mountSteps($('#heroEm').parentElement, {
    steps: [
      ['Sus', 'O bilă de 2 kg, la 5 m: Ep = 2 · 10 · 5 = 100 J. Stă pe loc, deci Ec = 0.'],
      ['La jumătate', 'La 2,5 m, Ep a scăzut la 50 J. Cei 50 J lipsă au devenit energie cinetică.'],
      ['Jos', 'Chiar înainte de sol, Ep = 0 și Ec = 100 J: bila are viteza √(2 · 10 · 5) = 10 m/s.'],
      ['Conservarea', 'Bara verde, suma, n-a crescut și n-a scăzut. Energia doar și-a schimbat forma.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { y: 2.5, duration: 1, ease: 'power2.in', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.4').to(st, { y: 0, duration: .5, ease: 'power1.in', onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.4'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { st.y = 0; draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  let y = null, raf = 0;
  function draw() {
    const m = val('emM'), H = val('emH'), h = y ?? H, Ec = potential(m, H) - potential(m, h), v = Math.sqrt(2 * Ec / m);
    $('#emLab').innerHTML = scene(m, H, h, { x: 60, top: 30, bot: 250, bx: 140, bw: 44, maxE: 400 });
    $('#emRead').textContent = `h = ${fmt(h, 1)} m · v = ${fmt(v, 1)} m/s`;
    $('#emTxt').textContent = h === H ? `Bila stă la ${H} m: Ep = ${m === .5 ? '0,5' : m} · 10 · ${H} = ${fmt(potential(m, H))} J.`
      : h > 0 ? 'Ep scade, Ec crește, E rămâne aceeași.'
      : `Jos: Ec = ${fmt(kinetic(m, v), 0)} J și v = √(2 · 10 · ${H}) ≈ ${fmt(v, 1)} m/s. Viteza nu depinde de masă; energia, da.`;
  }
  $('#emGo').onclick = () => {
    cancelAnimationFrame(raf);
    const H = val('emH');
    if (reduce) { y = 0; draw(); return; }
    const t0 = performance.now(), T = Math.sqrt(2 * H / 10);
    const step = t => { const s = Math.min(T, (t - t0) / 1000); y = Math.max(0, H - 5 * s * s); draw(); if (y > 0) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  const reset = () => { cancelAnimationFrame(raf); y = null; draw(); };
  seg('emM', reset); seg('emH', reset); draw();
}

$('#vJos').textContent = `${fmt(Math.sqrt(2 * 100 / .5))} m/s`;
quest();
