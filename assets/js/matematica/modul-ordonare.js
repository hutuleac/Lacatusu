import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
const quest = lesson('modul-ordonare');

/* ---------- Hero: 3√2 = √18 și 2√3 = √12, pe axă ---------- */
{
  const x0 = 30, u = 75, y = 220, X = v => x0 + v * u; // axa de la 0 la 4,6
  const tick = v => `<line x1="${X(v)}" y1="${y - 7}" x2="${X(v)}" y2="${y + 7}" stroke="#a9b4c9" stroke-width="2"/><text x="${X(v)}" y="${y + 30}" text-anchor="middle" font-size="15" fill="#a9b4c9">${v}</text>`;
  const pt = (v, c, t, cls, dy) => `<g class="${cls}" opacity="0"><circle cx="${X(v)}" cy="${y}" r="7" fill="${c}"/><text x="${X(v)}" y="${y + dy}" text-anchor="middle" font-size="18" font-weight="800" fill="${c}">${t}</text></g>`;
  const a = Math.sqrt(18), b = Math.sqrt(12);
  $('#heroM').innerHTML = `<line x1="15" y1="${y}" x2="390" y2="${y}" stroke="#a9b4c9" stroke-width="2"/>${[0, 1, 2, 3, 4].map(tick).join('')}
    <text x="110" y="110" text-anchor="middle" font-size="24" font-weight="800" fill="#ffd23f">3√2</text><text x="290" y="110" text-anchor="middle" font-size="24" font-weight="800" fill="#5ad1ff">2√3</text>
    <text class="m1" x="110" y="146" text-anchor="middle" font-size="20" font-weight="700" fill="#ffd23f" opacity="0">= √(9 · 2) = √18</text>
    <text class="m1" x="290" y="146" text-anchor="middle" font-size="20" font-weight="700" fill="#5ad1ff" opacity="0">= √(4 · 3) = √12</text>
    ${pt(a, '#ffd23f', '3√2', 'm2', -18)}${pt(b, '#5ad1ff', '2√3', 'm2', -18)}` +
    cap('g0', 'Doi radicali, aceleași cifre', '#e8edf7', 1, 200, 40) + cap('g1', 'Factorii intră sub radical, la pătrat', '#e8edf7', 0, 200, 40) +
    cap('g2', '18 > 12, deci 3√2 > 2√3', '#4ade9b', 0, 200, 40);
  mountSteps($('#heroM').parentElement, {
    steps: [
      ['Cei doi', 'Ambele numere sunt pozitive. Nu le poți compara după cifre.'],
      ['Sub radical', 'Introduci factorii: 3√2 = √18 și 2√3 = √12.'],
      ['Pe axă', '18 > 12, deci √18 > √12: 3√2 ≈ 4,24 stă la dreapta lui 2√3 ≈ 3,46.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1'); tl.to('.m1', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#g0', '#g1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('.m2', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#g1', '#g2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { setAttrs('.m1,.m2,#g2', { opacity: 1 }); setAttrs('#g0', { opacity: 0 }); },
  });
}

/* ---------- Laborator: două numere pe axă ---------- */
{
  const N = [['−2√3', -2 * Math.sqrt(3)], ['−√5', -Math.sqrt(5)], ['−1,5', -1.5], ['0', 0], ['√2', Math.SQRT2], ['1,5', 1.5], ['√10', Math.sqrt(10)], ['2√3', 2 * Math.sqrt(3)]];
  const btns = sel => N.map(([t], i) => `<button data-v="${i}"${i === sel ? ' aria-pressed="true"' : ''}>${t}</button>`).join('');
  $('#moA').innerHTML = btns(1); $('#moB').innerHTML = btns(4);
  const X = v => 180 + v * 42, y = 110;
  const draw = () => {
    const ia = +$('#moA [aria-pressed=true]').dataset.v, ib = +$('#moB [aria-pressed=true]').dataset.v;
    const [ta, a] = N[ia], [tb, b] = N[ib];
    let g = `<line x1="10" y1="${y}" x2="350" y2="${y}" stroke="#a9b4c9" stroke-width="2"/>`;
    for (let k = -4; k <= 4; k++) g += `<line x1="${X(k)}" y1="${y - 6}" x2="${X(k)}" y2="${y + 6}" stroke="#a9b4c9" stroke-width="2"/><text x="${X(k)}" y="${y + 26}" text-anchor="middle" font-size="13" fill="#a9b4c9">${k < 0 ? '−' + -k : k}</text>`;
    g += `<line x1="${X(a)}" y1="${y - 30}" x2="${X(b)}" y2="${y - 30}" stroke="#4ade9b" stroke-width="4"/>
      <circle cx="${X(a)}" cy="${y}" r="7" fill="#ffd23f"/><text x="${X(a)}" y="${y + 56}" text-anchor="middle" font-size="16" font-weight="800" fill="#ffd23f">a</text>
      <circle cx="${X(b)}" cy="${y}" r="7" fill="#5ad1ff"/><text x="${X(b)}" y="${ia === ib ? y + 76 : y + 56}" text-anchor="middle" font-size="16" font-weight="800" fill="#5ad1ff">b</text>`;
    $('#moLab').innerHTML = g;
    const rel = Math.abs(a - b) < 1e-12 ? '=' : a < b ? '<' : '>';
    $('#moOut').textContent = `${ta} ${rel} ${tb}`;
    $('#moWhy').textContent = `|a| ≈ ${fmt(Math.abs(a), 2)}, |b| ≈ ${fmt(Math.abs(b), 2)}, distanța |a − b| ≈ ${fmt(Math.abs(a - b), 2)} (linia verde).`;
  };
  seg('moA', draw); seg('moB', draw); draw();
}

quest();
