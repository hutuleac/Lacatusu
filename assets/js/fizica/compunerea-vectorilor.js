import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { resultant } from './mech.js';
const quest = lesson('compunerea-vectorilor');
const rad = d => d * Math.PI / 180;
const tip = (x, y, F, a, s) => [x + F * s * Math.cos(rad(a)), y - F * s * Math.sin(rad(a))];

/* ---------- Hero: regula triunghiului ---------- */
{
  const O = [90, 250], s = 36, st = { mv: 0, r: 0 };
  const draw = () => {
    const A = tip(...O, 3, 0, s), B0 = tip(...O, 4, 90, s), base = [O[0] + (A[0] - O[0]) * st.mv, O[1]];
    const B = tip(...base, 4, 90, s);
    $('#cvScene').innerHTML = `${arrow(...O, ...A, '#ff6b5e', 5)}<text x="${(O[0] + A[0]) / 2}" y="${O[1] + 24}" text-anchor="middle" font-size="15" font-weight="800" fill="#ff6b5e">3 N</text>
      ${st.mv ? `<line x1="${O[0]}" y1="${O[1]}" x2="${B0[0]}" y2="${B0[1]}" stroke="#5ad1ff" stroke-opacity=".25" stroke-width="3" stroke-dasharray="5 5"/>` : ''}
      ${arrow(...base, ...B, '#5ad1ff', 5)}<text x="${base[0] + 14}" y="${(base[1] + B[1]) / 2}" font-size="15" font-weight="800" fill="#5ad1ff">4 N</text>
      <g opacity="${st.r}">${arrow(...O, ...tip(...O, 5, 53.13, s), '#ffd23f', 6)}<text x="${O[0] + 40}" y="${O[1] - 90}" font-size="17" font-weight="800" fill="#ffd23f">R = 5 N</text></g>`;
  };
  $('#heroCv').innerHTML = '<g id="cvScene"></g>' + cap('o0', 'două forțe perpendiculare', '#eef1f8', 1) + cap('o1', 'mut-o pe a doua cap la coadă', '#5ad1ff') +
    cap('o2', 'rezultanta: de la start la vârf', '#ffd23f') + cap('o3', '√(3² + 4²) = 5 N, nu 7 N', '#4ade9b');
  draw();
  mountSteps($('#heroCv').parentElement, {
    steps: [
      ['Două forțe', 'Pe același punct trag 3 N spre dreapta și 4 N în sus.'],
      ['Cap la coadă', 'Muți forța de 4 N, fără s-o rotești, cu originea în vârful celei de 3 N.'],
      ['Rezultanta', 'Rezultanta pleacă din originea primei și ajunge în vârful celei de-a doua.'],
      ['Pitagora', 'E ipotenuza unui triunghi dreptunghic: √(9 + 16) = √25 = 5 N.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { mv: 1, duration: 1.2, ease: 'power2.inOut', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.4').to(st, { r: 1, duration: .6, onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.6'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { Object.assign(st, { mv: 1, r: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  let F1 = 3, F2 = 4;
  const s = 17;
  function draw() {
    const a = val('cvA'), O = [a > 90 ? 150 : 24, 230], { R, x, y } = resultant([[F1, 0], [F2, a]]), A = tip(...O, F1, 0, s), B = tip(...O, F2, a, s);
    const D = [O[0] + x * s, O[1] - y * s];
    $('#cvLab').innerHTML = `<line x1="${A[0]}" y1="${A[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#a9b4c9" stroke-opacity=".45" stroke-dasharray="5 5" stroke-width="2"/>
      <line x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#a9b4c9" stroke-opacity=".45" stroke-dasharray="5 5" stroke-width="2"/>
      ${arrow(...O, ...A, '#ff6b5e', 4)}${arrow(...O, ...B, '#5ad1ff', 4)}${R ? arrow(...O, ...D, '#ffd23f', 5) : ''}
      <circle cx="${O[0]}" cy="${O[1]}" r="8" fill="none" stroke="#eef1f8" stroke-width="3"/>`;
    $('#f1').textContent = `${F1} N`; $('#f2').textContent = `${F2} N`;
    $('#cvRead').textContent = `R = ${fmt(R, 2)} N`;
    $('#cvTxt').textContent = a === 0 ? `Același sens: R = ${F1} + ${F2} = ${F1 + F2} N, maximul posibil.`
      : a === 180 ? (R ? `Sensuri opuse: R = ${Math.max(F1, F2)} − ${Math.min(F1, F2)} = ${Math.abs(F1 - F2)} N, minimul posibil.` : 'Forțe egale și opuse: se anulează. Inelul stă pe loc.')
      : a === 90 ? `Perpendiculare: R = √(${F1}² + ${F2}²) = ${fmt(R, 2)} N.`
      : `La ${a}°, rezultanta e între ${Math.abs(F1 - F2)} N și ${F1 + F2} N: ${fmt(R, 2)} N. Cu cât unghiul e mai mare, cu atât e mai mică.`;
  }
  const lim = v => Math.max(1, Math.min(8, v));
  $('#f1m').onclick = () => { F1 = lim(F1 - 1); draw(); }; $('#f1p').onclick = () => { F1 = lim(F1 + 1); draw(); };
  $('#f2m').onclick = () => { F2 = lim(F2 - 1); draw(); }; $('#f2p').onclick = () => { F2 = lim(F2 + 1); draw(); };
  seg('cvA', draw); draw();
}

$('#pR').textContent = `${fmt(resultant([[3, 0], [4, 90], [3, 180]]).R)} N`;
quest();
