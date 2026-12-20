import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy } from './kit.js';
import { angleAt } from './geom.js';
import { tangents, linePos } from './cerc.js';
const quest = lesson('tangente');

/* ---------- Hero: dreapta se apropie de cerc ---------- */
{
  const c = [200, 196], R = 92, st = { d: 140, mark: 0 };
  const draw = () => {
    const y = c[1] - st.d, pos = linePos(st.d, R, .5), h = Math.sqrt(Math.max(0, R * R - st.d * st.d));
    const dots = pos === 'exterioară' ? '' : (h < 1 ? [0] : [-h, h]).map(x => `<circle cx="${c[0] + x}" cy="${y}" r="6" fill="#ffd23f"/>`).join('');
    $('#htF').innerHTML = `<line x1="20" y1="${y}" x2="380" y2="${y}" stroke="#5ad1ff" stroke-width="3"/>
      <line x1="${c[0]}" y1="${c[1]}" x2="${c[0]}" y2="${y}" stroke="#ff6b5e" stroke-width="2.5" stroke-dasharray="6 5"/>
      <path d="M${c[0]},${y + 13} h13 v-13" fill="none" stroke="#4ade9b" stroke-width="2.5" opacity="${st.mark}"/>${dots}
      <text x="${c[0] - 10}" y="${(c[1] + y) / 2 + 6}" text-anchor="end" font-size="17" font-weight="800" fill="#ff6b5e">d</text>`;
    $('#htR').textContent = `d ${st.d > R + .5 ? '>' : st.d < R - .5 ? '<' : '='} R · dreapta ${pos}`;
  };
  $('#heroT').innerHTML = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#5ad1ff" fill-opacity=".06" stroke="#e8edf7" stroke-width="3"/>
    <circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#e8edf7"/><text x="${c[0] + 9}" y="${c[1] + 20}" font-size="17" font-weight="800" fill="#e8edf7">O</text><g id="htF"></g>
    <text id="htR" x="200" y="314" text-anchor="middle" font-size="15" font-weight="800" fill="#e8edf7"></text>` +
    cap('t0', 'Exterioară: niciun punct', '#e8edf7', 1, 200, 26) + cap('t1', 'Secantă: două puncte', '#ffd23f', 0, 200, 26) + cap('t2', 'Tangentă: un punct, ⊥ pe rază', '#4ade9b', 0, 200, 26);
  draw();
  mountSteps($('#heroT').parentElement, {
    steps: [
      ['Exterioară', 'Distanța d de la centru la dreaptă e mai mare decât raza: dreapta trece pe lângă cerc.'],
      ['Secantă', 'Coborâm dreapta. Când d < R, ea taie cercul în două puncte.'],
      ['Tangentă', 'Când d = R, cele două puncte se unesc într-unul singur. Raza din acel punct e perpendiculară pe tangentă.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to(st, { d: 45, duration: 1.6, ease: 'power2.inOut', onUpdate: draw }, 's1'); swap(tl, '#t0', '#t1', 's1');
      tl.addLabel('s2', '+=.4'); tl.to(st, { d: R, duration: 1.2, ease: 'power2.inOut', onUpdate: draw }, 's2').to(st, { mark: 1, duration: .4, onUpdate: draw }); swap(tl, '#t1', '#t2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { st.d = R; st.mark = 1; draw(); setAttrs('#t0', { opacity: 0 }); setAttrs('#t2', { opacity: 1 }); },
  });
}

/* ---------- Laborator: tangentele din P ---------- */
(async () => {
  const r = 2, b = await board($('#tgLab'), { boundingbox: [-3, 4, 6, -4] });
  if (!b) return;
  const O = b.create('point', [0, 0], { name: 'O', fixed: true, fillColor: '#e8edf7', strokeColor: '#e8edf7' });
  b.create('circle', [O, r], { strokeColor: '#e8edf7', fixed: true, highlight: false });
  const P = b.create('point', [4.5, 1.2], { name: 'P', fillColor: '#ffd23f', strokeColor: '#ffd23f' });
  P.on('drag', () => { const x = Math.min(5.6, Math.max(-2.6, P.X())), y = Math.min(3.6, Math.max(-3.6, P.Y())); if (x !== P.X() || y !== P.Y()) P.moveTo([x, y]); });
  const T = i => () => { const t = tangents([0, 0], r, xy(P)); return t ? t.pts[i] : xy(P); };
  const A = b.create('point', [() => T(0)()[0], () => T(0)()[1]], { name: 'A', fixed: true, fillColor: '#5ad1ff', strokeColor: '#5ad1ff' });
  const B = b.create('point', [() => T(1)()[0], () => T(1)()[1]], { name: 'B', fixed: true, fillColor: '#5ad1ff', strokeColor: '#5ad1ff' });
  b.create('segment', [P, A], { strokeColor: '#5ad1ff', strokeWidth: 3 }); b.create('segment', [P, B], { strokeColor: '#5ad1ff', strokeWidth: 3 });
  b.create('segment', [O, A], { strokeColor: '#ff6b5e', dash: 2 }); b.create('segment', [O, B], { strokeColor: '#ff6b5e', dash: 2 });
  b.create('segment', [O, P], { strokeColor: '#a9b4c9', dash: 1 });
  const update = () => {
    const d = Math.round(Math.hypot(P.X(), P.Y()) * 10) / 10, t = tangents([0, 0], r, xy(P));
    $('#tgD').textContent = `OP = ${fmt(d, 1)} cm · R = 2 cm`;
    if (!t || d <= r) {
      $('#tgL').textContent = 'Nicio tangentă';
      $('#tgTxt').textContent = d === r ? 'P e pe cerc: prin el trece o singură tangentă, perpendiculară pe OP.' : 'P e în interiorul cercului: orice dreaptă prin P taie cercul în două puncte.';
      return;
    }
    $('#tgL').textContent = `PA = PB = ${fmt(Math.sqrt(d * d - r * r), 1)} cm`;
    $('#tgTxt').textContent = `∢OAP = ∢OBP = ${Math.round(angleAt([0, 0], t.pts[0], xy(P)))}°. Cu cât P e mai departe, cu atât tangentele sunt mai lungi.`;
  };
  b.on('update', update); update();
})();

quest();
