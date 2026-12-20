import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, wedge, vlabel } from './kit.js';
import { angleAt } from './geom.js';
import { arcDeg } from './cerc.js';
const quest = lesson('unghi-inscris');

/* ---------- Hero: vârful se plimbă pe arc, unghiul rămâne jumătate din arc ---------- */
{
  const c = [200, 172], R = 110, pt = t => [c[0] + R * Math.cos(t * Math.PI / 180), c[1] - R * Math.sin(t * Math.PI / 180)];
  const st = { a: -130, b: -50, p: 100, ins: 0 };
  const draw = () => {
    const A = pt(st.a), B = pt(st.b), P = pt(st.p), arc = arcDeg(c, A, B, P);
    $('#hiF').innerHTML = `<path d="M${A} A${R},${R} 0 ${arc > 180 ? 1 : 0} 0 ${B}" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/>
      <g opacity="${1 - st.ins * .7}">${wedge(c, A, B, 30, '#ffd23f', 'opacity=".45"')}<line x1="${c[0]}" y1="${c[1]}" x2="${A[0]}" y2="${A[1]}" stroke="#ffd23f" stroke-width="2" stroke-dasharray="5 4"/><line x1="${c[0]}" y1="${c[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#ffd23f" stroke-width="2" stroke-dasharray="5 4"/></g>
      <g opacity="${st.ins}">${wedge(P, A, B, 34, '#5ad1ff', 'opacity=".6"')}<polyline points="${A} ${P} ${B}" fill="none" stroke="#5ad1ff" stroke-width="3" stroke-linejoin="round"/>${vlabel(P, c, 'P', '#5ad1ff')}</g>
      <circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#e8edf7"/>${vlabel(A, c, 'A')}${vlabel(B, c, 'B')}`;
    $('#hiR').textContent = `arc AB = ${Math.round(arc)}°` + (st.ins > .5 ? ` · ∢APB = ${fmt(Math.round(angleAt(A, P, B)), 0)}°` : ` · ∢AOB = ${Math.round(arc)}°`);
  };
  $('#heroI').innerHTML = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#5ad1ff" fill-opacity=".05" stroke="#e8edf7" stroke-width="3"/><g id="hiF"></g>
    <text id="hiR" x="200" y="310" text-anchor="middle" font-size="15" font-weight="800" fill="#e8edf7"></text>` +
    cap('i0', 'Unghiul la centru: 80°', '#ffd23f', 1, 200, 28) + cap('i1', 'Unghiul înscris: 40°', '#5ad1ff', 0, 200, 28) +
    cap('i2', 'Mutăm P: tot 40°', '#5ad1ff', 0, 200, 28) + cap('i3', 'Semicerc: 90°', '#4ade9b', 0, 200, 28);
  draw();
  mountSteps($('#heroI').parentElement, {
    steps: [
      ['La centru', 'Arcul AB de jos are 80°, cât unghiul la centru AOB.'],
      ['Înscris', 'Din punctul P de pe cerc, AB se vede sub un unghi de 40°: jumătate din arc.'],
      ['Plimbare', 'Mutăm P pe arcul de sus. Unghiul APB rămâne 40°.'],
      ['Semicerc', 'Depărtăm A și B până devin capetele unui diametru. Arcul are 180°, unghiul înscris 90°.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to(st, { ins: 1, duration: .8, onUpdate: draw }, 's1'); swap(tl, '#i0', '#i1', 's1');
      tl.addLabel('s2', '+=.4'); tl.to(st, { p: 160, duration: 1, ease: 'power1.inOut', onUpdate: draw }, 's2').to(st, { p: 30, duration: 1.6, ease: 'power1.inOut', onUpdate: draw }); swap(tl, '#i1', '#i2', 's2');
      tl.addLabel('s3', '+=.4'); tl.to(st, { a: -180, b: 0, p: 70, duration: 1.4, ease: 'power2.inOut', onUpdate: draw }, 's3'); swap(tl, '#i2', '#i3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { Object.assign(st, { a: -180, b: 0, p: 70, ins: 1 }); draw(); setAttrs('#i0', { opacity: 0 }); setAttrs('#i3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: plimbă vârful ---------- */
(async () => {
  const R = 4, b = await board($('#uiLab'), { boundingbox: [-5.2, 5.2, 5.2, -5.2] });
  if (!b) return;
  const O = b.create('point', [0, 0], { name: 'O', fixed: true, fillColor: '#e8edf7', strokeColor: '#e8edf7' });
  const k = b.create('circle', [O, R], { strokeColor: '#e8edf7', fixed: true, highlight: false });
  const at = (t, n, col) => b.create('glider', [R * Math.cos(t), R * Math.sin(t), k], { name: n, fillColor: col, strokeColor: col });
  const A = at(-2.4, 'A', '#ffd23f'), B = at(-0.6, 'B', '#ffd23f'), P = at(1.8, 'P', '#5ad1ff');
  b.create('segment', [P, A], { strokeColor: '#5ad1ff', strokeWidth: 3 }); b.create('segment', [P, B], { strokeColor: '#5ad1ff', strokeWidth: 3 });
  b.create('segment', [A, B], { strokeColor: '#ffd23f', dash: 2 });
  const update = () => {
    const d = Math.round(arcDeg([0, 0], xy(A), xy(B), xy(P)));
    $('#uiArc').textContent = `arcul AB din care lipsește P = ${d}°`;
    $('#uiAng').textContent = `∢APB = ${d} : 2 = ${fmt(d / 2, 1)}°`;
    $('#uiTxt').textContent = d === 180 ? 'AB e diametru: unghiul înscris în semicerc e drept.'
      : d === 0 || d === 360 ? 'P e prea aproape de A sau de B: depărtează-l.'
      : d < 180 ? 'P e pe arcul mare: unghiul e ascuțit, oriunde l-ai muta pe acest arc.'
      : 'P e pe arcul mic: cuprinde arcul mare, deci unghiul e obtuz.';
  };
  b.on('update', update); update();
})();

quest();
