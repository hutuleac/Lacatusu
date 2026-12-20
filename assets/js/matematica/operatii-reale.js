import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { rationalize, rad } from './reale.js';
const quest = lesson('operatii-reale');

// fracție scrisă în SVG: numărător, linie, numitor, centrată în x
const frac = (x, y, top, bot, c = '#e8edf7', cls = '', o = 1) => `<g class="${cls}" opacity="${o}"><text x="${x}" y="${y - 12}" text-anchor="middle" font-size="30" font-weight="800" fill="${c}">${top}</text>
  <line x1="${x - 46}" y1="${y}" x2="${x + 46}" y2="${y}" stroke="${c}" stroke-width="3"/><text x="${x}" y="${y + 36}" text-anchor="middle" font-size="30" font-weight="800" fill="${c}">${bot}</text></g>`;

/* ---------- Hero: 6/√3 = 6√3/3 = 2√3 ---------- */
{
  const y = 170;
  $('#heroO').innerHTML = frac(80, y, '6', '√3') +
    `<g class="o1" opacity="0"><text x="140" y="${y + 10}" text-anchor="middle" font-size="26" fill="#a9b4c9">=</text></g>` +
    frac(210, y, '6 · <tspan fill="#ffd23f">√3</tspan>', '√3 · <tspan fill="#ffd23f">√3</tspan>', '#e8edf7', 'o1', 0) +
    `<g class="o2" opacity="0"><text x="280" y="${y + 10}" text-anchor="middle" font-size="26" fill="#a9b4c9">=</text></g>` +
    frac(335, y, '6√3', '3', '#5ad1ff', 'o2', 0) +
    `<text class="o3" x="200" y="285" text-anchor="middle" font-size="30" font-weight="800" fill="#4ade9b" opacity="0">= 2√3</text>` +
    cap('p0', 'Radical la numitor', '#e8edf7', 1, 200, 50) + cap('p1', 'Amplifici cu √3', '#ffd23f', 0, 200, 50) +
    cap('p2', '√3 · √3 = 3, un număr întreg', '#5ad1ff', 0, 200, 50) + cap('p3', 'Simplifici cu 3', '#4ade9b', 0, 200, 50);
  mountSteps($('#heroO').parentElement, {
    steps: [
      ['Fracția', 'La numitor e √3, un număr irațional.'],
      ['Amplifici', 'Înmulțești și sus, și jos cu √3. Valoarea fracției nu se schimbă.'],
      ['Numitorul', 'Jos, √3 · √3 = (√3)² = 3. Radicalul s-a mutat la numărător.'],
      ['Simplifici', '6√3 : 3 = 2√3. Gata: 6/√3 = 2√3.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1'); tl.to('.o1', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#p0', '#p1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('.o2', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#p1', '#p2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to('.o3', { opacity: 1, duration: .6 }, 's3'); swap(tl, '#p2', '#p3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { setAttrs('.o1,.o2,.o3,#p3', { opacity: 1 }); setAttrs('#p0', { opacity: 0 }); },
  });
}

/* ---------- Laborator: x / (a√b) ---------- */
{
  const draw = () => {
    const x = +$('#raX').value, a = +$('#raA').value, b = +$('#raB').value;
    const { num, rad: r, den } = rationalize(x, a, b), A = a === 1 ? '' : a;
    const res = r === 1 ? `${num}${den > 1 ? '/' + den : ''}` : null;
    $('#raLab').innerHTML = frac(60, 100, x, `${A}√${b}`) + `<text x="122" y="110" text-anchor="middle" font-size="24" fill="#a9b4c9">=</text>` +
      frac(185, 100, `${x}√${b}`, a * b, '#ffd23f') + `<text x="250" y="110" text-anchor="middle" font-size="24" fill="#a9b4c9">=</text>` +
      (res ? `<text x="290" y="112" text-anchor="middle" font-size="30" font-weight="800" fill="#4ade9b">${res}</text>`
        : den === 1 ? `<text x="290" y="112" text-anchor="middle" font-size="30" font-weight="800" fill="#4ade9b">${rad(num, r)}</text>` : frac(290, 100, rad(num, r), den, '#4ade9b'));
    $('#raXv').textContent = x; $('#raAv').textContent = a; $('#raBv').textContent = b;
    const sq = Math.sqrt(b);
    $('#raWhy').textContent = Number.isInteger(sq) ? `${b} e pătrat perfect: √${b} = ${sq}, deci de fapt nu era radical la numitor.`
      : `Amplifici cu √${b}: jos, ${A}√${b} · √${b} = ${A}${A ? ' · ' : ''}${b} = ${a * b}. Apoi scoți factorii și simplifici.`;
  };
  ['#raX', '#raA', '#raB'].forEach(s => $(s).oninput = draw); draw();
}

quest();
