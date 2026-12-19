import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { components } from './mech.js';
const quest = lesson('descompunerea-vectorilor');

// sania, cu forța F (px) la unghiul a; px, py = cât din componente se arată (0…1)
function sled(F, a, { px = 1, py = 1, s = 1, ox = 70, oy = 200 } = {}) {
  const { x, y } = components(F * s, a), T = [ox + x, oy - y];
  return `<line x1="0" y1="${oy + 24}" x2="400" y2="${oy + 24}" stroke="#eef1f8" stroke-opacity=".5" stroke-width="2"/>
    <path d="M${ox - 70} ${oy + 18} h70 q10 0 12 -10" fill="none" stroke="#a9b4c9" stroke-width="4"/><rect x="${ox - 62}" y="${oy - 12}" width="58" height="22" rx="4" fill="#ff6b5e"/>
    ${arrow(ox, oy, ...T, '#ffd23f', 5)}
    <line x1="${T[0]}" y1="${T[1]}" x2="${T[0]}" y2="${oy}" stroke="#a9b4c9" stroke-dasharray="4 4" opacity="${Math.min(px, py)}"/>
    <g opacity="${px}">${arrow(ox, oy, ox + x * px, oy, '#4ade9b', 5)}</g><g opacity="${py}">${arrow(ox, oy, ox, oy - y * py, '#5ad1ff', 5)}</g>`;
}

/* ---------- Hero ---------- */
{
  const st = { px: 0, py: 0 };
  const draw = () => $('#dvScene').innerHTML = sled(200, 37, { px: st.px, py: st.py, ox: 120, oy: 230 });
  $('#heroDv').innerHTML = '<g id="dvScene"></g>' + cap('o0', 'tragi oblic, cu 200 N', '#ffd23f', 1) + cap('o1', 'înainte: Fx ≈ 160 N', '#4ade9b') +
    cap('o2', 'în sus: Fy ≈ 120 N', '#5ad1ff') + cap('o3', '√(160² + 120²) = 200 N', '#eef1f8');
  draw();
  mountSteps($('#heroDv').parentElement, {
    steps: [
      ['Forța', 'Sfoara trage sania cu 200 N, la circa 37° deasupra orizontalei.'],
      ['Orizontal', 'Cobori o perpendiculară din vârful forței pe sol. Segmentul de pe sol e componenta care trage înainte: ≈ 160 N.'],
      ['Vertical', 'Cealaltă componentă ridică sania: ≈ 120 N. Nu o mișcă înainte, dar o apasă mai puțin pe zăpadă.'],
      ['Verificare', 'Cele două refac forța: √(160² + 120²) = √40 000 = 200 N. Un triunghi 3-4-5, mărit de 40 de ori.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { px: 1, duration: 1, onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.4').to(st, { py: 1, duration: 1, onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.4'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { Object.assign(st, { px: 1, py: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  function draw() {
    const F = val('dvF'), a = val('dvA'), { x, y } = components(F, a), r = v => Math.abs(v) < 1e-9 ? 0 : v;
    $('#dvLab').innerHTML = sled(F, a, { s: .8, ox: 90, oy: 210 });
    $('#dvRead').textContent = `Fx = ${fmt(r(x), 1)} N · Fy = ${fmt(r(y), 1)} N`;
    $('#dvTxt').textContent = a === 0 ? 'Sfoara e orizontală: toată forța trage înainte.' : a === 90 ? 'Sfoara e verticală: ridici sania, dar n-o miști înainte.'
      : `${fmt(r(x) / F * 100, 0)}% din forță trage înainte. Cu cât sfoara e mai înclinată, cu atât mai puțin.`;
  }
  seg('dvF', draw); seg('dvA', draw); draw();
}

$('#trig').innerHTML = [0, 30, 45, 60, 90].map(a => { const { x, y } = components(1, a), r = v => Math.abs(v) < 1e-9 ? 0 : v;
  return `<tr><td>${a}°</td><td>${fmt(r(x), 2)}</td><td>${fmt(r(y), 2)}</td><td>F<sub>x</sub> = ${fmt(r(x) * 100, 1)} N, F<sub>y</sub> = ${fmt(r(y) * 100, 1)} N</td></tr>`; }).join('');
quest();
