import { $, $$, fmt, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { torque, leverForce, G } from './mech.js';
import { mountSort } from '../sort.js';
const quest = lesson('parghia');

// balansoar: copii [{m, x, c, n, o}], x în m (stânga negativ); întoarce SVG-ul și momentele
function seesaw({ P, s, kids, maxTilt = 12 }) {
  const ML = kids.filter(k => k.x < 0).reduce((a, k) => a + torque(k.m * G * (k.o ?? 1), -k.x), 0);
  const MR = kids.filter(k => k.x > 0).reduce((a, k) => a + torque(k.m * G * (k.o ?? 1), k.x), 0);
  const tilt = Math.max(-maxTilt, Math.min(maxTilt, (MR - ML) / 25));
  const beam = `<g transform="rotate(${tilt} ${P[0]} ${P[1]})">
    <rect x="${P[0] - 2.1 * s}" y="${P[1] - 8}" width="${4.2 * s}" height="10" rx="5" fill="#c08a52"/>
    ${[-2, -1, 0, 1, 2].map(m => `<line x1="${P[0] + m * s}" y1="${P[1] - 2}" x2="${P[0] + m * s}" y2="${P[1] + 2}" stroke="#0b1020" stroke-width="2"/>`).join('')}
    ${kids.map(k => { const r = 10 + Math.sqrt(k.m) * 2.2, cx = P[0] + k.x * s, cy = P[1] - 8 - r;
      return `<g opacity="${k.o ?? 1}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${k.c}"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">${k.m}</text>
        <text x="${cx}" y="${cy - r - 6}" text-anchor="middle" font-size="14" font-weight="800" fill="${k.c}">${k.n}</text></g>`; }).join('')}
  </g>`;
  return { ML, MR, svg: `${beam}<polygon points="${P[0]},${P[1] + 2} ${P[0] - 18},${P[1] + 34} ${P[0] + 18},${P[1] + 34}" fill="#a9b4c9"/><text x="${P[0]}" y="${P[1] + 52}" text-anchor="middle" font-size="14" font-weight="800" fill="#a9b4c9">O</text>` };
}

/* ---------- Hero: Vlad caută locul de echilibru ---------- */
{
  const A = 25, V = 40, xA = 2, st = { o: 0, x: 2 };
  const x = A * xA / V; // momente egale: A · g · xA = V · g · x
  const draw = () => {
    const r = seesaw({ P: [200, 220], s: 80, kids: [{ m: A, x: -xA, c: '#ff9f43', n: 'Ana' }, { m: V, x: st.x, c: '#5ad1ff', n: 'Vlad', o: st.o }] });
    $('#hpBeam').innerHTML = r.svg;
  };
  $('#heroPa').innerHTML = `<g id="hpBeam"></g>` + cap('o0', 'Ana singură: se înclină spre ea', '#ff9f43', 1) + cap('o1', 'Vlad la capăt: e prea greu', '#5ad1ff') +
    cap('o2', `Vlad la ${fmt(x)} m: echilibru`, '#4ade9b') +
    `<text id="o3" x="200" y="34" text-anchor="middle" font-size="18" font-weight="800" fill="#ffd23f" opacity="0">${A * G} N · ${fmt(xA)} m = ${V * G} N · ${fmt(x)} m</text>`;
  draw();
  mountSteps($('#heroPa').parentElement, {
    steps: [
      ['Ana', `Ana (${A} kg) stă la ${fmt(xA)} m de mijloc. Singură, înclină balansoarul spre ea.`],
      ['Vlad la capăt', `Vlad (${V} kg) se așază tot la ${fmt(xA)} m. Momentul lui e mai mare: ${V * G} · ${fmt(xA)} = ${fmt(V * G * xA)} N · m, față de ${fmt(A * G * xA)} N · m.`],
      ['Mai aproape', `Vlad se apropie de mijloc până la ${fmt(x)} m. Acum momentele sunt egale și balansoarul e orizontal.`],
      ['Legea', `${A * G} · ${fmt(xA)} = ${V * G} · ${fmt(x)} = ${fmt(A * G * xA)} N · m. Cel mai greu are brațul mai scurt.`],
    ],
    build(tl) {
      const go = (to, at, d = 1.2) => tl.to(st, { ...to, duration: d, ease: 'power2.inOut', onUpdate: draw }, at);
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); go({ o: 1 }, 's1', .8); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.5'); go({ x }, 's2', 1.6); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.5'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { st.o = 1; st.x = x; draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Genurile: schițe ---------- */
{
  const fulc = x => `<polygon points="${x},44 ${x - 10},64 ${x + 10},64" fill="#a9b4c9"/>`;
  const bar = '<rect x="14" y="36" width="172" height="8" rx="4" fill="#c08a52"/>';
  const R = x => arrow(x, 18, x, 34, '#a9b4c9', 4) + `<text x="${x}" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="#a9b4c9">R</text>`;
  const Fd = x => arrow(x, 18, x, 34, '#ff6b5e', 4) + `<text x="${x}" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="#ff6b5e">Fa</text>`;
  const Fu = x => arrow(x, 72, x, 48, '#ff6b5e', 4) + `<text x="${x + 16}" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#ff6b5e">Fa</text>`;
  $('#g1').innerHTML = bar + fulc(100) + R(26) + Fd(174);
  $('#g2').innerHTML = bar + fulc(22) + R(100) + Fu(174);
  $('#g3').innerHTML = bar + fulc(22) + Fu(100) + R(174);
}
mountSort($('#sortGen'), {
  bins: [['1', 'Genul I'], ['2', 'Genul II'], ['3', 'Genul III']],
  items: [['foarfecă', '1', 'Articulația e între mâini și hârtie.'], ['balansoar', '1', 'Sprijinul e la mijloc.'], ['cumpăna fântânii', '1', 'Prăjina se sprijină pe stâlp, între găleată și piatră.'],
    ['roabă', '2', 'Roata e sprijinul, încărcătura e la mijloc, mâinile la capăt.'], ['spărgător de nuci', '2', 'Nuca e între articulație și mână.'], ['desfăcător de capace', '2', 'Capacul e între sprijin și mână.'],
    ['pensetă', '3', 'Degetele apasă la mijloc, între articulație și vârf.'], ['undiță', '3', 'Mâna de sus e la mijloc; peștele trage de vârf.'], ['antebraț cu biceps', '3', 'Bicepsul trage între cot și palmă.']],
});

/* ---------- Ranga ---------- */
$('#rangaF').textContent = `${fmt(leverForce(2400, 0.6, 2.2), 0)} N`;

/* ---------- Laborator: balansoarul ---------- */
{
  const S = { L: { m: 25, x: 2 }, R: { m: 40, x: 2 } };
  function draw() {
    const r = seesaw({ P: [170, 150], s: 68, kids: [{ m: S.L.m, x: -S.L.x, c: '#ff9f43', n: 'stânga' }, { m: S.R.m, x: S.R.x, c: '#5ad1ff', n: 'dreapta' }] });
    $('#saw').innerHTML = r.svg;
    const eq = Math.abs(r.ML - r.MR) < 1e-9;
    $('#swRead').textContent = `${fmt(S.L.m * G)} · ${fmt(S.L.x)} = ${fmt(r.ML)}  ${eq ? '=' : r.ML > r.MR ? '>' : '<'}  ${fmt(r.MR)} = ${fmt(S.R.m * G)} · ${fmt(S.R.x)}`;
    $('#swTxt').textContent = eq ? 'Echilibru! Momentele sunt egale (în N · m).'
      : `Se înclină spre ${r.ML > r.MR ? 'stânga' : 'dreapta'}: acolo momentul e mai mare. Mută un copil sau schimbă o masă.`;
  }
  $$('[data-sw]').forEach(b => b.onclick = () => {
    const [side, k, d] = b.dataset.sw.split(','), o = S[side];
    o[k] = k === 'm' ? Math.max(5, Math.min(80, o[k] + +d)) : Math.max(0.25, Math.min(2, o[k] + +d));
    draw();
  });
  draw();
}

quest();
