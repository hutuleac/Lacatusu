import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, wedge, vlabel } from './kit.js';
import { angleAt } from './geom.js';
import { chordLen, chordDist } from './cerc.js';
const quest = lesson('coarde-arce');

/* ---------- Hero: elementele cercului, apoi pizza în 8 felii ---------- */
{
  const c = [200, 178], R = 112, pt = t => [c[0] + R * Math.cos(t * Math.PI / 180), c[1] - R * Math.sin(t * Math.PI / 180)];
  const A = pt(150), B = pt(40), E = pt(-90), F = pt(90), line = (P, Q, col, cls, w = 3) =>
    `<line class="${cls}" x1="${P[0]}" y1="${P[1]}" x2="${Q[0]}" y2="${Q[1]}" stroke="${col}" stroke-width="${w}" opacity="0"/>`;
  const slices = [0, 45, 90, 135].map(t => line(pt(t), pt(t + 180), '#5ad1ff', 'hp', 2.5)).join('');
  $('#heroC').innerHTML = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#5ad1ff" fill-opacity=".06" stroke="#e8edf7" stroke-width="3"/>
    <g class="ha" opacity="0">${wedge(c, A, B, 40, '#ffd23f', 'opacity=".55"')}<path d="M${A} A${R},${R} 0 0 1 ${B}" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/></g>
    ${line(c, pt(-30), '#ff6b5e', 'hr')}${line(A, B, '#4ade9b', 'hc')}${line(E, F, '#a9b4c9', 'hd')}${slices}
    <circle cx="${c[0]}" cy="${c[1]}" r="5" fill="#e8edf7"/><text x="${c[0] + 10}" y="${c[1] + 22}" font-size="17" font-weight="800" fill="#e8edf7">O</text>
    <g class="hc" opacity="0">${vlabel(A, c, 'A')}${vlabel(B, c, 'B')}</g>` +
    cap('c0', 'Centrul O și raza R', '#ff6b5e', 1) + cap('c1', 'Coarda AB, diametrul', '#4ade9b') + cap('c2', 'Arcul AB = ∢AOB', '#ffd23f') + cap('c3', '8 unghiuri de 45°', '#5ad1ff');
  const sh = s => s.split(' ').map(x => '.' + x).join(',');
  mountSteps($('#heroC').parentElement, {
    steps: [
      ['Raza', 'Toate punctele cercului sunt la aceeași distanță de centrul O: raza R.'],
      ['Coarda', 'Coarda AB unește două puncte ale cercului. Diametrul e coarda care trece prin O și are 2R.'],
      ['Arcul', 'Arcul mic AB are atâtea grade cât unghiul la centru AOB, adică 110°.'],
      ['Pizza', 'Patru diametre la câte 45° fac 8 felii cu unghiuri la centru egale, deci arce și coarde egale.'],
    ],
    build(tl) {
      tl.addLabel('s0').to(sh('hr'), { opacity: 1, duration: .5 }, 's0').to({}, { duration: .6 });
      tl.addLabel('s1'); tl.to(sh('hc hd'), { opacity: 1, duration: .6, stagger: .3 }, 's1'); swap(tl, '#c0', '#c1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to(sh('ha'), { opacity: 1, duration: .6 }, 's2'); swap(tl, '#c1', '#c2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to(sh('hr hc hd ha'), { opacity: 0, duration: .4 }, 's3').to(sh('hp'), { opacity: 1, duration: .4, stagger: .2 }, 's3+=.3'); swap(tl, '#c2', '#c3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { setAttrs(sh('hr hc hd ha'), { opacity: 0 }); setAttrs(sh('hp'), { opacity: 1 }); setAttrs('#c0', { opacity: 0 }); setAttrs('#c3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: două coarde ---------- */
(async () => {
  const R = 4, b = await board($('#caLab'), { boundingbox: [-5.2, 5.2, 5.2, -5.2] });
  if (!b) return;
  const O = b.create('point', [0, 0], { name: 'O', fixed: true, fillColor: '#e8edf7', strokeColor: '#e8edf7' });
  const k = b.create('circle', [O, R], { strokeColor: '#e8edf7', fixed: true, highlight: false });
  const at = (t, n, col) => b.create('glider', [R * Math.cos(t), R * Math.sin(t), k], { name: n, fillColor: col, strokeColor: col });
  const A = at(2.4, 'A', '#ffd23f'), B = at(1, 'B', '#ffd23f'), C = at(-0.3, 'C', '#5ad1ff'), D = at(-1.9, 'D', '#5ad1ff');
  const foot = (P, Q) => b.create('point', [() => (P.X() + Q.X()) / 2, () => (P.Y() + Q.Y()) / 2], { name: '', size: 2, fixed: true, fillColor: '#a9b4c9', strokeColor: '#a9b4c9' });
  for (const [P, Q, col] of [[A, B, '#ffd23f'], [C, D, '#5ad1ff']]) {
    b.create('segment', [P, Q], { strokeColor: col, strokeWidth: 3 });
    b.create('segment', [O, foot(P, Q)], { strokeColor: '#a9b4c9', dash: 2 });
  }
  const read = (P, Q, n) => { const d = Math.round(angleAt(xy(P), [0, 0], xy(Q)));
    return [d, `arc ${n} = ${d}° · ${n} = ${fmt(chordLen(R, d), 1)} cm · distanța la O = ${fmt(chordDist(R, d), 1)} cm`]; };
  const update = () => {
    const [d1, t1] = read(A, B, 'AB'), [d2, t2] = read(C, D, 'CD');
    $('#caAB').textContent = t1; $('#caCD').textContent = t2;
    $('#caTxt').textContent = d1 === d2 ? 'Arce egale: coardele sunt egale și la aceeași distanță de centru.'
      : d1 === 180 || d2 === 180 ? 'O coardă trece prin centru: e diametru, 8 cm, cea mai lungă posibilă.'
      : `Coarda ${d1 > d2 ? 'AB' : 'CD'} are arcul mai mare, deci e mai lungă și mai aproape de centru.`;
  };
  b.on('update', update); update();
})();

quest();
