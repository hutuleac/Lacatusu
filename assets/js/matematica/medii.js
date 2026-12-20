import { $, fmt, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { simplify, rad, weighted, geo } from './reale.js';
const quest = lesson('medii');

/* ---------- Hero: dreptunghiul 2 × 8 devine pătratul 4 × 4 ---------- */
{
  const u = 30, x0 = 80, y0 = 270, st = { t: 0 };
  const draw = () => { // laturile trec de la 8 × 2 la 4 × 4, aria rămâne 16
    const w = 8 * (1 - st.t) + 4 * st.t, h = 16 / w;
    const r = $('#hgR'); r.setAttribute('width', w * u); r.setAttribute('height', h * u); r.setAttribute('y', y0 - h * u);
    $('#hgT').textContent = `${fmt(w, 1)} × ${fmt(h, 1)} = 16`;
    $('#hgT').setAttribute('x', x0 + w * u / 2); $('#hgT').setAttribute('y', y0 - h * u - 12);
  };
  $('#heroG').innerHTML = `<line x1="40" y1="${y0}" x2="370" y2="${y0}" stroke="#2a3658" stroke-width="2"/>
    <rect id="hgR" x="${x0}" fill="#5ad1ff" fill-opacity=".2" stroke="#5ad1ff" stroke-width="3"/>
    <text id="hgT" text-anchor="middle" font-size="17" font-weight="800" fill="#5ad1ff"></text>
    <g class="g2" opacity="0"><text x="290" y="200" text-anchor="middle" font-size="18" font-weight="800" fill="#ffd23f">m<tspan font-size="13" dy="4">g</tspan><tspan dy="-4"> = √(2 · 8) = 4</tspan></text>
    <text x="290" y="232" text-anchor="middle" font-size="16" fill="#a9b4c9">m<tspan font-size="12" dy="4">a</tspan><tspan dy="-4"> = (2 + 8) : 2 = 5</tspan></text></g>` +
    cap('e0', 'Dreptunghi 8 × 2, aria 16', '#5ad1ff', 1, 200, 40) + cap('e1', 'Aceeași arie, altă formă', '#5ad1ff', 0, 200, 40) +
    cap('e2', 'Pătrat 4 × 4: 4 = √(2 · 8)', '#ffd23f', 0, 200, 40);
  draw();
  mountSteps($('#heroG').parentElement, {
    steps: [
      ['Dreptunghiul', 'Un dreptunghi cu laturile 8 și 2 are aria 16.'],
      ['Se strânge', 'Îl lungim pe o latură și îl scurtăm pe cealaltă, fără să schimbăm aria.'],
      ['Pătratul', 'Pătratul cu aria 16 are latura √16 = 4 = √(2 · 8): media geometrică. Media aritmetică, 5, e mai mare.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1'); tl.to(st, { t: 1, duration: 2, ease: 'power1.inOut', onUpdate: draw }, 's1'); swap(tl, '#e0', '#e1', 's1');
      tl.addLabel('s2', '+=.3'); tl.to('.g2', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#e1', '#e2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { st.t = 1; draw(); setAttrs('.g2,#e2', { opacity: 1 }); setAttrs('#e0', { opacity: 0 }); },
  });
}

/* ---------- Laborator 1: dreptunghiul și pătratul cu aceeași arie ---------- */
{
  const draw = () => {
    const a = +$('#mgA').value, b = +$('#mgB').value, g = geo(a, b), k = 280 / 16, o = 20;
    $('#mgLab').innerHTML = `<rect x="${o}" y="${o + 280 - b * k}" width="${a * k}" height="${b * k}" fill="#5ad1ff" fill-opacity=".18" stroke="#5ad1ff" stroke-width="2.5"/>
      <rect x="${o}" y="${o + 280 - g * k}" width="${g * k}" height="${g * k}" fill="#ffd23f" fill-opacity=".25" stroke="#ffd23f" stroke-width="3"/>`;
    $('#mgAv').textContent = a; $('#mgBv').textContent = b;
    const [s, r] = simplify(a * b);
    $('#mgG').textContent = `mg = √(${a} · ${b}) = √${a * b}${r === 1 || s > 1 ? ' = ' + rad(s, r) : ''}${r === 1 ? '' : ' ≈ ' + fmt(g, 2)}`;
    $('#mgM').textContent = `ma = (${a} + ${b}) : 2 = ${fmt((a + b) / 2, 1)}  ${a === b ? '= mg' : '> mg'}`;
  };
  $('#mgA').oninput = draw; $('#mgB').oninput = draw; draw();
}

/* ---------- Laborator 2: prețul mediu, o medie ponderată ---------- */
{
  const draw = () => {
    const m = +$('#mpM').value, p = +$('#mpP').value, X = v => 30 + (v - 4) * 260 / 6, y = 80;
    $('#mpMv').textContent = m; $('#mpPv').textContent = p;
    let g = `<line x1="30" y1="${y}" x2="290" y2="${y}" stroke="#a9b4c9" stroke-width="2"/>`;
    for (let v = 4; v <= 10; v++) g += `<line x1="${X(v)}" y1="${y - 6}" x2="${X(v)}" y2="${y + 6}" stroke="#a9b4c9" stroke-width="2"/><text x="${X(v)}" y="${y + 26}" text-anchor="middle" font-size="13" fill="#a9b4c9">${v}</text>`;
    g += `<circle cx="${X(4)}" cy="${y}" r="${5 + m * 1.6}" fill="#ff6b5e" fill-opacity=".5"/><circle cx="${X(10)}" cy="${y}" r="${5 + p * 1.6}" fill="#4ade9b" fill-opacity=".5"/>`;
    if (m + p === 0) { $('#mpLab').innerHTML = g; $('#mpOut').textContent = 'Coșul e gol: nu ai ce media.'; return; }
    const w = weighted([4, 10], [m, p]);
    $('#mpLab').innerHTML = g + `<path d="M${X(w)},${y - 14} l-8,-14 h16z" fill="#ffd23f"/><text x="${X(w)}" y="${y - 36}" text-anchor="middle" font-size="15" font-weight="800" fill="#ffd23f">${fmt(w, 2)} lei</text>`;
    $('#mpOut').textContent = `(4 · ${m} + 10 · ${p}) : (${m} + ${p}) = ${4 * m + 10 * p} : ${m + p} ${Number.isInteger(w) ? '=' : '≈'} ${fmt(w, 2)} lei/kg`;
  };
  $('#mpM').oninput = draw; $('#mpP').oninput = draw; draw();
}

quest();
