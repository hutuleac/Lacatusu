import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
import { bounds } from './reale.js';
const quest = lesson('radacina-patrata');

/* ---------- Hero: pătratul de arie 2, între cel de arie 1 și cel de arie 4 ---------- */
{
  const u = 70, x0 = 70, y0 = 250, s2 = u * Math.SQRT2;
  const sq = (s, c, cls, o, fill = 'none') => `<rect class="${cls}" x="${x0}" y="${y0 - s}" width="${s}" height="${s}" fill="${fill}" fill-opacity=".25" stroke="${c}" stroke-width="3" opacity="${o}"/>`;
  const tick = (v, t) => `<line x1="${x0 + v * u}" y1="${y0 + 8}" x2="${x0 + v * u}" y2="${y0 + 18}" stroke="#a9b4c9" stroke-width="2"/><text x="${x0 + v * u}" y="${y0 + 38}" text-anchor="middle" font-size="15" fill="#a9b4c9">${t}</text>`;
  $('#heroR').innerHTML = `<line x1="${x0}" y1="${y0 + 13}" x2="${x0 + 2.3 * u}" y2="${y0 + 13}" stroke="#2a3658" stroke-width="2"/>${tick(0, 0)}${tick(1, 1)}${tick(2, 2)}
    ${sq(2 * u, '#a9b4c9', 'r4', 1)}${sq(u, '#5ad1ff', 'r1', 1, '#5ad1ff')}${sq(s2, '#ffd23f', 'r2', 0, '#ffd23f')}
    <text x="${x0 + u / 2}" y="${y0 - u / 2 + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#5ad1ff">1</text>
    <text x="${x0 + 1.75 * u}" y="${y0 - 1.75 * u + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#a9b4c9">4</text>
    <g class="rz" opacity="0"><rect x="${x0 + 1.4 * u}" y="${y0 + 6}" width="${0.1 * u}" height="14" fill="#ffd23f"/></g>
    <g class="rm" opacity="0"><circle cx="${x0 + s2}" cy="${y0 + 13}" r="6" fill="#ff6b5e"/></g>
    <text x="300" y="150" text-anchor="middle" font-size="22" font-weight="800" fill="#ffd23f" class="r2" opacity="0">aria 2</text>` +
    cap('q0', 'Aria 1: latura 1. Aria 4: latura 2', '#e8edf7', 1, 200, 34) + cap('q1', 'Aria 2: latura între 1 și 2', '#ffd23f', 0, 200, 34) +
    cap('q2', '1,4² = 1,96 < 2 < 2,25 = 1,5²', '#ffd23f', 0, 200, 34) + cap('q3', '√2 ≈ 1,41', '#ff6b5e', 0, 200, 34);
  mountSteps($('#heroR').parentElement, {
    steps: [
      ['Vecinii', 'Pătratul albastru are aria 1 și latura 1. Cel gri are aria 4 și latura 2.'],
      ['Între', 'Pătratul galben are aria 2. E mai mare decât cel albastru și mai mic decât cel gri, deci latura lui e între 1 și 2.'],
      ['Zecimi', '1,4² = 1,96 e puțin sub 2, iar 1,5² = 2,25 e peste. Latura e între 1,4 și 1,5 (banda galbenă).'],
      ['√2', 'Latura se notează √2 și are zecimale fără sfârșit: 1,41421…'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1'); tl.to('.r2', { opacity: 1, duration: .7 }, 's1'); swap(tl, '#q0', '#q1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('.rz', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#q1', '#q2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to('.rm', { opacity: 1, duration: .6 }, 's3'); swap(tl, '#q2', '#q3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { setAttrs('.r2,.rz,.rm,#q3', { opacity: 1 }); setAttrs('#q0', { opacity: 0 }); },
  });
}

/* ---------- Tabelul pătratelor perfecte ---------- */
{
  const n = Array.from({ length: 10 }, (_, i) => i + 11);
  const row = (a, f) => a.map(f).join('');
  const one = Array.from({ length: 10 }, (_, i) => i + 1);
  $('#tabPP').innerHTML = `<tbody><tr><th>n</th>${row(one, x => `<td>${x}</td>`)}</tr><tr><th>n²</th>${row(one, x => `<td><b>${fmt(x * x)}</b></td>`)}</tr>
    <tr><th>n</th>${row(n, x => `<td>${x}</td>`)}</tr><tr><th>n²</th>${row(n, x => `<td><b>${fmt(x * x)}</b></td>`)}</tr></tbody>`;
}

/* ---------- Laborator: pătratul de arie dată ---------- */
{
  const draw = () => {
    const A = +$('#rpA').value, d = val('rpD'), r = Math.sqrt(A), k = 28; // 28 px pe cm, rețeaua are 10 × 10
    const s = r * k, o = 20;
    let grid = '';
    for (let i = 0; i <= 10; i++) grid += `<line x1="${o + i * k}" y1="${o}" x2="${o + i * k}" y2="${o + 10 * k}" stroke="#2a3658"/><line x1="${o}" y1="${o + i * k}" x2="${o + 10 * k}" y2="${o + i * k}" stroke="#2a3658"/>`;
    $('#rpLab').innerHTML = grid + `<rect x="${o}" y="${o + 10 * k - s}" width="${s}" height="${s}" fill="#ffd23f" fill-opacity=".3" stroke="#ffd23f" stroke-width="3"/>`;
    $('#rpAv').textContent = A;
    const exact = Number.isInteger(r);
    if (exact) {
      $('#rpOut').textContent = `latura = √${A} = ${r} cm`;
      $('#rpWhy').textContent = `${A} este pătrat perfect: ${r}² = ${A}.`;
    } else {
      const [lo, hi] = bounds(A, d);
      $('#rpOut').textContent = `${fmt(lo, d)} < √${A} < ${fmt(hi, d)}`;
      $('#rpWhy').textContent = `${fmt(lo, d)}² = ${fmt(lo * lo, 2 * d)} < ${A} < ${fmt(hi * hi, 2 * d)} = ${fmt(hi, d)}².`;
    }
  };
  $('#rpA').oninput = draw; seg('rpD', draw); draw();
}

quest();
