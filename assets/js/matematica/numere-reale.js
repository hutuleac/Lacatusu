import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('numere-reale');

/* ---------- Hero: diagonala pătratului rotită pe axă ---------- */
{
  const u = 100, x0 = 70, y = 230, d = u * Math.SQRT2, st = { a: -45 };
  const draw = () => {
    const t = st.a * Math.PI / 180, P = [x0 + d * Math.cos(t), y + d * Math.sin(t)];
    $('#hnArc').setAttribute('d', `M${x0 + d * Math.cos(-Math.PI / 4)},${y + d * Math.sin(-Math.PI / 4)} A${d},${d} 0 0 1 ${P}`);
    $('#hnD').setAttribute('x2', P[0]); $('#hnD').setAttribute('y2', P[1]);
  };
  const tick = (v, t) => `<line x1="${x0 + v * u}" y1="${y - 7}" x2="${x0 + v * u}" y2="${y + 7}" stroke="#a9b4c9" stroke-width="2"/><text x="${x0 + v * u}" y="${y + 30}" text-anchor="middle" font-size="16" fill="#a9b4c9">${t}</text>`;
  $('#heroN').innerHTML = `<line x1="30" y1="${y}" x2="385" y2="${y}" stroke="#a9b4c9" stroke-width="2"/>${tick(0, 0)}${tick(1, 1)}${tick(2, 2)}${tick(3, 3)}
    <rect x="${x0}" y="${y - u}" width="${u}" height="${u}" fill="#5ad1ff" fill-opacity=".12" stroke="#5ad1ff" stroke-width="2.5"/>
    <text x="${x0 + u / 2}" y="${y - u - 10}" text-anchor="middle" font-size="15" fill="#5ad1ff">1</text>
    <path id="hnArc" class="n1" fill="none" stroke="#ffd23f" stroke-width="2" stroke-dasharray="5 5" opacity="0"/>
    <line id="hnD" x1="${x0}" y1="${y}" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>
    <g class="n2" opacity="0"><circle cx="${x0 + d}" cy="${y}" r="7" fill="#ff6b5e"/><text x="${x0 + d}" y="${y + 56}" text-anchor="middle" font-size="20" font-weight="800" fill="#ff6b5e">√2</text></g>` +
    cap('h0', 'Diagonala: d² = 1² + 1² = 2', '#ffd23f', 1, 200, 40) + cap('h1', 'Compasul o duce pe axă', '#ffd23f', 0, 200, 40) +
    cap('h2', 'Punctul √2 ≈ 1,41421…', '#ff6b5e', 0, 200, 40);
  draw();
  mountSteps($('#heroN').parentElement, {
    steps: [
      ['Diagonala', 'Pătratul cu latura 1 are aria 1. Pătratul construit pe diagonală are aria dublă, 2, deci diagonala are lungimea √2.'],
      ['Compasul', 'Cu vârful compasului în 0, rotim diagonala până pe axă.'],
      ['√2', 'Diagonala ajunge exact în punctul √2. Lungimea există, chiar dacă zecimalele ei nu se termină și nu se repetă.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1'); tl.set('.n1', { opacity: 1 }, 's1').to(st, { a: 0, duration: 1.6, ease: 'power1.inOut', onUpdate: draw }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.3'); tl.to('.n2', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { st.a = 0; draw(); setAttrs('.n1,.n2,#h2', { opacity: 1 }); setAttrs('#h0', { opacity: 0 }); },
  });
}

mountSort($('#sortR'), {
  bins: [['n', 'ℕ'], ['z', 'ℤ, dar nu ℕ'], ['q', 'ℚ, dar nu ℤ'], ['i', 'iraționale']],
  items: [['√16', 'n', '√16 = 4.'], ['0', 'n', '0 e număr natural.'], ['−√9', 'z', '−√9 = −3.'], ['−12', 'z', 'Întreg negativ.'],
    ['0,(6)', 'q', '0,(6) = 2/3: periodic, deci rațional.'], ['−3/4', 'q', 'Fracție care nu se simplifică la un întreg.'], ['√0,25', 'q', '√0,25 = 0,5 = 1/2.'],
    ['√5', 'i', '5 nu e pătrat perfect.'], ['π', 'i', 'π are zecimale infinite, neperiodice.'], ['2√3', 'i', '2√3 = √12, iar 12 nu e pătrat perfect.']],
});

quest();
