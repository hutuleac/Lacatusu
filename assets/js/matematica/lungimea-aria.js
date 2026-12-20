import { $, fmt, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
const quest = lesson('lungimea-aria');

/* ---------- Hero: roata se desfășoară pe drum ---------- */
{
  const r = 38, y = 236, x0 = 40, L = 2 * Math.PI * r, st = { t: 0, d: 0 };
  const draw = () => {
    const cx = x0 + r * st.t, cy = y - r, a = Math.PI / 2 + st.t; // punctul roșu pleacă de jos și rămâne lipit de drum
    const P = [cx + r * Math.cos(a), cy + r * Math.sin(a)], Q = [cx - r * Math.cos(a), cy - r * Math.sin(a)];
    $('#hpF').innerHTML = `<line x1="${x0}" y1="${y}" x2="${cx}" y2="${y}" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#5ad1ff" fill-opacity=".1" stroke="#e8edf7" stroke-width="3"/>
      <line x1="${P[0]}" y1="${P[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="#5ad1ff" stroke-width="2.5"/><circle cx="${P[0]}" cy="${P[1]}" r="6" fill="#ff6b5e"/>
      <g opacity="${st.d}">${[0, 1, 2].map(k => `<rect x="${x0 + 2 * r * k + 1}" y="${y + 18}" width="${2 * r - 2}" height="14" rx="4" fill="#5ad1ff"/><text x="${x0 + 2 * r * k + r}" y="${y + 52}" text-anchor="middle" font-size="15" font-weight="800" fill="#5ad1ff">d</text>`).join('')}
      <rect x="${x0 + 6 * r + 1}" y="${y + 18}" width="${L - 6 * r - 1}" height="14" rx="3" fill="#ffd23f"/></g>`;
    $('#hpR').textContent = st.t > 0 ? `drum = ${fmt(st.t / (2 * Math.PI) * Math.PI, 2)} · d` : 'd = diametrul roții';
  };
  $('#heroP').innerHTML = `<line x1="20" y1="${y}" x2="380" y2="${y}" stroke="#2a3658" stroke-width="3"/><g id="hpF"></g>
    <text id="hpR" x="200" y="110" text-anchor="middle" font-size="17" font-weight="800" fill="#e8edf7"></text>` +
    cap('w0', 'O roată cu diametrul d', '#5ad1ff', 1, 200, 40) + cap('w1', 'O tură completă', '#ffd23f', 0, 200, 40) + cap('w2', 'L = π · d ≈ 3,14 · d', '#4ade9b', 0, 200, 40);
  draw();
  mountSteps($('#heroP').parentElement, {
    steps: [
      ['Roata', 'O roată cu diametrul d. Punctul roșu atinge drumul.'],
      ['O tură', 'Roata se rostogolește până când punctul roșu atinge din nou drumul. Drumul galben e lungimea cercului.'],
      ['π', 'Drumul are trei diametre și încă puțin: de π ≈ 3,14 ori diametrul. Pentru orice roată.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to(st, { t: 2 * Math.PI, duration: 2.4, ease: 'power1.inOut', onUpdate: draw }, 's1'); swap(tl, '#w0', '#w1', 's1');
      tl.addLabel('s2', '+=.4'); tl.to(st, { d: 1, duration: .8, onUpdate: draw }, 's2'); swap(tl, '#w1', '#w2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { st.t = 2 * Math.PI; st.d = 1; draw(); setAttrs('#w0', { opacity: 0 }); setAttrs('#w2', { opacity: 1 }); },
  });
}

/* ---------- Laborator: raza și unghiul ---------- */
{
  const c = [160, 160], S = 14; // 14 px pe centimetru
  // num · π / den, simplificat: 24π, 3π/2
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const k = (num, den, u) => { const g = gcd(num, den), a = num / g, b = den / g;
    return `${a === 1 ? '' : a}π${b === 1 ? '' : '/' + b} ${u} ≈ ${fmt(num / den * Math.PI, 2)} ${u}`; };
  const draw = () => {
    const R = +$('#laR').value, n = +$('#laN').value, rp = R * S, e = n * Math.PI / 180;
    const P = [c[0] + rp, c[1]], Q = [c[0] + rp * Math.cos(e), c[1] - rp * Math.sin(e)];
    const sector = n >= 360 ? `<circle cx="${c[0]}" cy="${c[1]}" r="${rp}" fill="#ffd23f" fill-opacity=".45"/>`
      : `<path d="M${c} L${P} A${rp},${rp} 0 ${n > 180 ? 1 : 0} 0 ${Q}Z" fill="#ffd23f" fill-opacity=".45" stroke="#ffd23f" stroke-width="2"/>`;
    $('#laLab').innerHTML = `<circle cx="${c[0]}" cy="${c[1]}" r="${rp}" fill="#5ad1ff" fill-opacity=".08" stroke="#e8edf7" stroke-width="3"/>${sector}<circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#e8edf7"/>`;
    $('#laRv').textContent = R; $('#laNv').textContent = n;
    $('#laL').textContent = `L = 2π · ${R} = ${k(2 * R, 1, 'cm')}`;
    $('#laA').textContent = `A = π · ${R}² = ${k(R * R, 1, 'cm²')}`;
    $('#laS').textContent = `arcul de ${n}°: ${k(R * n, 180, 'cm')} · sectorul: ${k(R * R * n, 360, 'cm²')}`;
  };
  $('#laR').oninput = draw; $('#laN').oninput = draw; draw();
}

quest();
