import { $, $$, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { simplify, rad } from './reale.js';
const quest = lesson('radicali');

/* ---------- Hero: pătratul de arie 12 tăiat în 4 plăci de arie 3 ---------- */
{
  const S = 180, x0 = 110, y0 = 70, h = S / 2;
  const tiles = [0, 1].flatMap(i => [0, 1].map(j => `<rect class="xt" x="${x0 + j * h}" y="${y0 + i * h}" width="${h}" height="${h}" fill="#5ad1ff" fill-opacity=".18" stroke="#5ad1ff" stroke-width="2.5" opacity="0"/>
    <text class="xt" x="${x0 + j * h + h / 2}" y="${y0 + i * h + h / 2 + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#5ad1ff" opacity="0">3</text>`)).join('');
  $('#heroX').innerHTML = `<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="#ffd23f" fill-opacity=".12" stroke="#ffd23f" stroke-width="3"/>
    <text class="x0" x="${x0 + S / 2}" y="${y0 + S / 2 + 8}" text-anchor="middle" font-size="26" font-weight="800" fill="#ffd23f">12</text>${tiles}
    <g class="xs" opacity="0"><line x1="${x0}" y1="${y0 + S + 16}" x2="${x0 + h - 3}" y2="${y0 + S + 16}" stroke="#ff6b5e" stroke-width="4"/><line x1="${x0 + h + 3}" y1="${y0 + S + 16}" x2="${x0 + S}" y2="${y0 + S + 16}" stroke="#ff6b5e" stroke-width="4"/>
    <text x="${x0 + h / 2}" y="${y0 + S + 40}" text-anchor="middle" font-size="17" font-weight="800" fill="#ff6b5e">√3</text><text x="${x0 + 1.5 * h}" y="${y0 + S + 40}" text-anchor="middle" font-size="17" font-weight="800" fill="#ff6b5e">√3</text></g>` +
    cap('k0', 'Aria 12, latura √12', '#ffd23f', 1, 200, 40) + cap('k1', '12 = 4 · 3: patru plăci de arie 3', '#5ad1ff', 0, 200, 40) +
    cap('k2', 'Latura = √3 + √3', '#ff6b5e', 0, 200, 40) + cap('k3', '√12 = √(4 · 3) = 2√3', '#4ade9b', 0, 200, 40);
  mountSteps($('#heroX').parentElement, {
    steps: [
      ['Pătratul', 'Un pătrat de arie 12. Latura lui este √12.'],
      ['Plăcile', '12 = 4 · 3, iar 4 e pătrat perfect. Tăiem pătratul în 2 × 2 plăci, fiecare de arie 3.'],
      ['Latura', 'Fiecare placă are latura √3. Pe latura mare stau două: √3 + √3.'],
      ['Regula', 'Deci √12 = 2√3. Pătratul perfect 4 a ieșit de sub radical ca 2.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1'); tl.to('.xt', { opacity: 1, duration: .7 }, 's1').to('.x0', { opacity: 0, duration: .4 }, 's1'); swap(tl, '#k0', '#k1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('.xs', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#k1', '#k2', 's2');
      tl.addLabel('s3', '+=.5'); swap(tl, '#k2', '#k3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { setAttrs('.xt,.xs,#k3', { opacity: 1 }); setAttrs('.x0,#k0', { opacity: 0 }); },
  });
}

/* ---------- Laborator: pătratul tăiat în s × s plăci ---------- */
{
  const draw = () => {
    const n = +$('#rxN').value, [s, r] = simplify(n), W = 280, o = 20, t = W / s;
    let g = '';
    for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) g += `<rect x="${o + j * t}" y="${o + i * t}" width="${t}" height="${t}" fill="#5ad1ff" fill-opacity="${(i + j) % 2 ? .12 : .24}" stroke="#5ad1ff" stroke-width="${s > 8 ? 1 : 2}"/>`;
    if (s <= 6) for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) g += `<text x="${o + j * t + t / 2}" y="${o + i * t + t / 2 + 6}" text-anchor="middle" font-size="${s > 4 ? 13 : 17}" font-weight="700" fill="#e8edf7">${r}</text>`;
    $('#rxLab').innerHTML = g + `<rect x="${o}" y="${o}" width="${W}" height="${W}" fill="none" stroke="#ffd23f" stroke-width="3"/>`;
    $('#rxNv').textContent = n;
    if (s === 1) {
      $('#rxOut').textContent = r === 1 ? '√1 = 1' : `√${n} nu se mai simplifică`;
      $('#rxWhy').textContent = r === 1 ? '1 e pătrat perfect.' : `${n} nu se divide cu niciun pătrat perfect mai mare ca 1. O singură placă.`;
    } else if (r === 1) {
      $('#rxOut').textContent = `√${n} = ${s}`;
      $('#rxWhy').textContent = `${n} e pătrat perfect: ${s}² = ${n}. Plăcile au aria 1.`;
    } else {
      $('#rxOut').textContent = `√${n} = √(${s * s} · ${r}) = ${rad(s, r)}`;
      $('#rxWhy').textContent = `${s} × ${s} = ${s * s} plăci, fiecare de arie ${r} și latură √${r}.`;
    }
  };
  $('#rxN').oninput = draw;
  $$('[data-n]').forEach(b => b.onclick = () => { $('#rxN').value = b.dataset.n; draw(); });
  draw();
}

quest();
