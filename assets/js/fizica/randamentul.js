import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { incline, G } from './mech.js';
const quest = lesson('randamentul');

// rampa: baza la (x0, y0), înălțimea h și lungimea l (m), s px/m; sacul la fracțiunea k din rampă
function ramp(x0, y0, h, l, s, k, F, fs = .5) {
  const b = Math.sqrt(l * l - h * h) * s, H = h * s, ang = Math.atan2(H, b), cx = x0 + k * b, cy = y0 - k * H;
  const ux = Math.cos(ang), uy = -Math.sin(ang), nx = -uy, ny = -ux;
  const bx = cx + nx * 14, by = cy + ny * 14;
  return `<path d="M${x0} ${y0} L${x0 + b} ${y0} L${x0 + b} ${y0 - H}z" fill="#a9b4c9" opacity=".25" stroke="#a9b4c9" stroke-width="2"/>
    <text x="${x0 + b + 6}" y="${y0 - H / 2}" font-size="12" fill="#a9b4c9">${fmt(h)} m</text>
    <g transform="rotate(${-ang * 180 / Math.PI} ${bx} ${by})"><rect x="${bx - 16}" y="${by - 12}" width="32" height="24" rx="8" fill="#ffd23f"/></g>
    ${F ? arrow(bx + ux * 16, by + uy * 16, bx + ux * (16 + F * fs), by + uy * (16 + F * fs), '#5ad1ff', 4) : ''}`;
}

/* ---------- Hero ---------- */
{
  const st = { k: 0, up: 0, eta: 0 };
  const draw = () => $('#raScene').innerHTML = ramp(30, 250, 1, 5, 60, st.k, 100, .5) +
    `<line x1="370" y1="250" x2="370" y2="190" stroke="#a9b4c9" stroke-dasharray="4 4"/><rect x="356" y="${226 - st.up * 60}" width="28" height="24" rx="8" fill="#ff6b5e"/>
    ${arrow(370, 224 - st.up * 60, 370, 150 - st.up * 60, '#ff6b5e', 4)}<text x="362" y="${140 - st.up * 60}" text-anchor="end" font-size="13" font-weight="800" fill="#ff6b5e">500 N</text>
    <text x="150" y="190" text-anchor="middle" font-size="13" font-weight="800" fill="#5ad1ff">100 N</text>
    <text x="200" y="295" text-anchor="middle" font-size="15" font-weight="800" fill="#ffd23f" opacity="${st.eta}">cu frecare: 125 N · 5 m = 625 J, η = 80%</text>`;
  $('#heroRa').innerHTML = '<g id="raScene"></g>' + cap('o0', 'direct: tragi 500 N pe 1 m', '#ff6b5e', 1) + cap('o1', 'pe rampă: 100 N pe 5 m', '#5ad1ff') +
    cap('o2', 'același lucru: 500 J', '#eef1f8') + cap('o3', 'frecarea mai cere ceva', '#ffd23f');
  draw();
  mountSteps($('#heroRa').parentElement, {
    steps: [
      ['Direct', 'Un sac de 500 N trebuie urcat la 1 m. Ridicat direct: tragi cu 500 N pe 1 m, adică 500 J.'],
      ['Pe rampă', 'Pe o rampă de 5 m, fără frecare, tragi doar cu 500 · 1 / 5 = 100 N.'],
      ['Același lucru', 'Dar pe un drum de 5 ori mai lung: 100 N · 5 m = 500 J. Câștigi la forță, pierzi la drum.'],
      ['Frecarea', 'Cu frecare, să zicem că tragi cu 125 N: consumi 625 J ca să obții 500 J utili. Randamentul: 500 / 625 = 80%.'],
    ],
    build(tl) {
      tl.addLabel('s0').to(st, { up: 1, duration: 1.2, onUpdate: draw }, 's0');
      tl.addLabel('s1', '+=.3').to(st, { k: 1, duration: 2, ease: 'none', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.3'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.6').to(st, { eta: 1, duration: .6, onUpdate: draw }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.4');
    },
    final() { Object.assign(st, { k: 1, up: 1, eta: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  function draw() {
    const l = val('raL'), mu = val('raU'), m = 50, { F, eta } = incline(m, 1, l, mu), Lu = m * G, Lc = F * l;
    $('#raLab').innerHTML = ramp(20, 200, 1, l, 300 / Math.max(l, 1.6), .45, F, .25);
    $('#raRead').textContent = `F = ${fmt(F, 0)} N · η = ${fmt(eta * 100, 0)}%`;
    $('#raTxt').textContent = `Lu = 500 · 1 = 500 J; Lc = ${fmt(F, 0)} · ${fmt(l)} = ${fmt(Lc, 0)} J. ` +
      (!mu ? `Fără frecare, toată munca e utilă. Tragi de ${fmt(500 / F, 1)} ori mai puțin decât greutatea.` : `Frecarea „mănâncă” ${fmt(Lc - Lu, 0)} J. Cu cât rampa e mai lungă, cu atât pierzi mai mult pe frecare.`);
  }
  seg('raL', draw); seg('raU', draw); draw();
}
quest();
