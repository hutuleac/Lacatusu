import { $, fmt, seg, val, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { springStretch } from './mech.js';
const quest = lesson('forta-elastica');

// resort de la (x, top), lungime L0 + d (px), n greutăți
function spring(x, top, L0, d, n, c = '#a9b4c9') {
  const L = L0 + d, coils = 10;
  const pts = Array.from({ length: coils + 1 }, (_, i) => `${x + (i === 0 || i === coils ? 0 : i % 2 ? 12 : -12)},${top + 10 + (L - 20) * i / coils}`).join(' ');
  return `<line x1="${x - 30}" y1="${top}" x2="${x + 30}" y2="${top}" stroke="#eef1f8" stroke-width="4"/><polyline points="${x},${top} ${pts} ${x},${top + L}" fill="none" stroke="${c}" stroke-width="3"/>` +
    Array.from({ length: n }, (_, i) => `<rect x="${x - 15}" y="${top + L + i * 16}" width="30" height="14" rx="3" fill="#ffd23f"/>`).join('');
}

/* ---------- Hero ---------- */
{
  const st = { n: 0 }, step = 30;
  const draw = () => {
    const n = Math.round(st.n), d = st.n * step;
    $('#feScene').innerHTML = `<line x1="140" y1="90" x2="300" y2="90" stroke="#a9b4c9" stroke-dasharray="4 4" stroke-opacity=".5"/>` + spring(200, 40, 50, d, n) +
      Array.from({ length: n }, (_, i) => `<line x1="240" y1="${90 + i * step}" x2="240" y2="${90 + (i + 1) * step}" stroke="#ff6b5e" stroke-width="4"/><text x="250" y="${96 + i * step + step / 2}" font-size="13" font-weight="800" fill="#ff6b5e">+2 cm</text>`).join('');
  };
  $('#heroFe').innerHTML = '<g id="feScene"></g>' + cap('o0', 'resortul liber', '#eef1f8', 1, 200, 24) + cap('o1', '1 N → 2 cm', '#ffd23f', 0, 200, 24) +
    cap('o2', '2 N → 4 cm', '#ffd23f', 0, 200, 24) + cap('o3', '3 N → 6 cm: F = k · Δl', '#4ade9b', 0, 200, 24);
  draw();
  mountSteps($('#heroFe').parentElement, {
    steps: [
      ['Liber', 'Resortul atârnă liber. Linia punctată arată unde se termină.'],
      ['1 greutate', 'Agăți o greutate de 1 N: resortul se lungește cu 2 cm.'],
      ['2 greutăți', 'Încă una: încă 2 cm. Alungirea s-a dublat odată cu forța.'],
      ['3 greutăți', 'A treia: 6 cm în total. Forța și alungirea sunt proporționale: k = 3 N / 0,06 m = 50 N/m.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      [1, 2, 3].forEach(i => { tl.addLabel('s' + i, '+=.4').to(st, { n: i, duration: .8, ease: 'elastic.out(1,.4)', onUpdate: draw }, 's' + i); swap(tl, `#o${i - 1}`, `#o${i}`, 's' + i); });
      tl.addLabel('s4', '+=.6');
    },
    final() { st.n = 3; draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  let n = 0;
  const pts = {}, GX = 150, GY = 250, W = 175, H = 200; // graficul: Δl până la 25 cm pe x, F până la 5 N pe y
  function draw() {
    const k = val('feK'), dl = springStretch(n * 0.1, k), px = dl * 100 * 6;
    (pts[k] ||= new Set()).add(n);
    const axes = `<line x1="${GX}" y1="${GY}" x2="${GX + W}" y2="${GY}" stroke="#a9b4c9"/><line x1="${GX}" y1="${GY}" x2="${GX}" y2="${GY - H}" stroke="#a9b4c9"/>
      <text x="${GX + W}" y="${GY - 6}" text-anchor="end" font-size="11" fill="#a9b4c9">Δl (cm)</text><text x="${GX + 4}" y="${GY - H + 4}" font-size="11" fill="#a9b4c9">F (N)</text>` +
      [5, 10, 15, 20, 25].map(c => `<text x="${GX + c * 7}" y="${GY + 14}" text-anchor="middle" font-size="10" fill="#a9b4c9">${c}</text>`).join('') +
      [1, 2, 3, 4, 5].map(f => `<text x="${GX - 6}" y="${GY - f * 40 + 4}" text-anchor="end" font-size="10" fill="#a9b4c9">${f}</text>`).join('');
    const C = { 20: '#ff6b5e', 50: '#ffd23f', 100: '#4ade9b' };
    const dots = Object.entries(pts).map(([kk, s]) => [...s].map(m => { const x = springStretch(m * .1, +kk) * 100 * 7; return x <= W ? `<circle cx="${GX + x}" cy="${GY - m * 40}" r="5" fill="${C[kk]}"/>` : ''; }).join('') +
      `<line x1="${GX}" y1="${GY}" x2="${GX + Math.min(W, 5 / +kk * 700)}" y2="${GY - Math.min(W, 5 / +kk * 700) / 7 * +kk / 100 * 40}" stroke="${C[kk]}" stroke-opacity=".35"/>`).join('');
    $('#feLab').innerHTML = spring(60, 20, 40, Math.min(px, 130), n, C[k]) + axes + dots;
    $('#feRead').textContent = `F = ${n} N · Δl = ${fmt(dl * 100, 1)} cm`;
    $('#feTxt').textContent = !n ? 'Resortul e liber. Agață o greutate.'
      : `k = F / Δl = ${n} / ${fmt(dl, 3)} = ${k} N/m. ` + (k === 20 ? 'Resortul moale are dreapta cea mai culcată.' : k === 100 ? 'Resortul tare are dreapta cea mai abruptă.' : 'Punctele stau pe o dreaptă care trece prin origine.');
  }
  $('#feP').onclick = () => { if (n < 5) n++; draw(); };
  $('#feM').onclick = () => { if (n > 0) n--; draw(); };
  seg('feK', draw); draw();
}
quest();
