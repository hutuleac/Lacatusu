import { $, fmt, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { leverForce } from './mech.js';
import { mountSort } from '../sort.js';
const quest = lesson('echilibrul-corpurilor', 8, ['echilibrul-corpurilor', 'translatie', 'momentul-fortei', 'parghia', 'scripetele', 'centrul-greutate', 'echilibru-energie']);

/* ---------- Hero: harta unității ---------- */
{
  const node = (id, x, y, t, c, w = 110) => `<g id="${id}" opacity="0"><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" rx="12" fill="#1a2238" stroke="${c}" stroke-width="2.5"/>
    <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="800" fill="${c}">${t}</text></g>`;
  const edge = (id, a, b) => `<line class="${id}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a9b4c9" stroke-opacity=".35" stroke-width="2" opacity="0"/>`;
  const C = [200, 160], T = [90, 90], Ro = [310, 90], L = [[70, 230], [180, 270], [290, 250], [330, 170]];
  $('#heroRec').innerHTML = edge('e1', C, T) + edge('e2', C, Ro) + edge('e3', Ro, L[0]) + edge('e3', Ro, L[1]) + edge('e4', C, L[2]) + edge('e4', C, L[3]) +
    node('nC', ...C, 'echilibru', '#eef1f8') + node('nT', ...T, 'R = 0', '#ff6b5e') + node('nR', ...Ro, 'M = F · b', '#ffd23f', 120) +
    node('nP', ...L[0], 'pârghia', '#ff9f43') + node('nS', ...L[1], 'scripetele', '#5ad1ff') + node('nG', ...L[2], 'centrul C', '#4ade9b') + node('nE', ...L[3], 'Ep minimă', '#c9b6ff') +
    cap('o0', 'o singură idee mare', '#eef1f8', 1) + cap('o1', 'nu pornește: R = 0', '#ff6b5e') + cap('o2', 'nu se rotește: M = 0', '#ffd23f') +
    cap('o3', 'mecanisme: momente egale', '#ff9f43') + cap('o4', 'stabilitate: C și energia', '#4ade9b');
  mountSteps($('#heroRec').parentElement, {
    steps: [
      ['Echilibrul', 'Un corp e în echilibru când își păstrează starea: nu pornește și nu începe să se rotească.'],
      ['Translație', 'Nu pornește într-o direcție dacă rezultanta forțelor e zero: R = 0.'],
      ['Rotație', 'Nu începe să se rotească dacă momentele se anulează: M = 0, cu M = F · b.'],
      ['Mecanisme', 'Pârghia și scripetele sunt echilibru de rotație aplicat: F_a · b_F = R · b_R. Ce câștigi la forță pierzi la distanță.'],
      ['Stabilitate', 'Corpul stă dacă verticala prin C cade în baza de sprijin. Stabil e acolo unde energia potențială e minimă.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('#nC', { opacity: 1, duration: .5 }, 's0');
      tl.addLabel('s1', '+=.4').to(['.e1', '#nT'], { opacity: 1, duration: .5, stagger: .1 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.5').to(['.e2', '#nR'], { opacity: 1, duration: .5, stagger: .1 }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.5').to(['.e3', '#nP', '#nS'], { opacity: 1, duration: .5, stagger: .1 }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.5').to(['.e4', '#nG', '#nE'], { opacity: 1, duration: .5, stagger: .1 }, 's4'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() { setAttrs('#heroRec g, #heroRec line', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o4', { opacity: 1 }); },
  });
}

mountSort($('#sortRec'), {
  bins: [['e', 'Echilibrul (R, M)'], ['m', 'Mecanisme simple'], ['s', 'Stabilitate']],
  items: [['R = 0', 'e', 'Echilibrul de translație.'], ['M = F · b', 'e', 'Momentul forței, în N · m.'], ['F₃ = −F₁₂', 'e', 'Trei forțe în echilibru.'],
    ['Fa · bF = R · bR', 'm', 'Legea pârghiilor.'], ['Fa = R / 2', 'm', 'Scripetele mobil ideal.'], ['η = Lu / Lc', 'm', 'Randamentul unui mecanism.'],
    ['verticala prin C în baza de sprijin', 's', 'Corpul sprijinit nu se răstoarnă.'], ['Ep minimă', 's', 'Echilibrul stabil.'], ['C sub punctul de suspensie', 's', 'Corpul suspendat e stabil.']],
});

$('#recF').textContent = `${fmt(600 / (2 * .75))} N`;
$('#recL').textContent = `${fmt(leverForce(600, .5, 1.5))} N`;
quest();
