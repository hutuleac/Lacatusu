import { $, cap, swap, setAttrs, mountSteps, lesson, wedge, vlabel } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('cercul', 10, ['cercul', 'coarde-arce', 'unghi-inscris', 'tangente', 'poligoane-regulate', 'lungimea-aria']);

/* ---------- Hero: toată unitatea pe un singur cerc ---------- */
{
  const c = [200, 182], R = 100, pt = t => [c[0] + R * Math.cos(t * Math.PI / 180), c[1] - R * Math.sin(t * Math.PI / 180)];
  const A = pt(-140), B = pt(-40), P = pt(100), T = pt(20), hex = [90, 150, 210, 270, 330, 30].map(pt);
  const u = [T[0] - c[0], T[1] - c[1]].map(x => x / R), t1 = [T[0] - 90 * u[1], T[1] + 90 * u[0]], t2 = [T[0] + 90 * u[1], T[1] - 90 * u[0]];
  $('#heroU').innerHTML = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#5ad1ff" fill-opacity=".05" stroke="#e8edf7" stroke-width="3"/><circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#e8edf7"/>
    <g class="u0" opacity="0"><path d="M${A} A${R},${R} 0 0 0 ${B}" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#ffd23f" stroke-width="3"/>${vlabel(A, c, 'A')}${vlabel(B, c, 'B')}</g>
    <g class="u1" opacity="0">${wedge(P, A, B, 30, '#5ad1ff', 'opacity=".6"')}<polyline points="${A} ${P} ${B}" fill="none" stroke="#5ad1ff" stroke-width="3"/>${vlabel(P, c, 'P', '#5ad1ff')}</g>
    <g class="u2" opacity="0"><line x1="${t1[0]}" y1="${t1[1]}" x2="${t2[0]}" y2="${t2[1]}" stroke="#4ade9b" stroke-width="3"/><line x1="${c[0]}" y1="${c[1]}" x2="${T[0]}" y2="${T[1]}" stroke="#4ade9b" stroke-width="2" stroke-dasharray="5 4"/></g>
    <polygon class="u3" points="${hex.map(p => p.join(',')).join(' ')}" fill="none" stroke="#ff6b5e" stroke-width="2.5" stroke-linejoin="round" opacity="0"/>` +
    cap('r0', 'Arcul mic AB = 100°', '#ffd23f', 0, 200, 30) + cap('r1', '∢APB = 100° : 2 = 50°', '#5ad1ff', 0, 200, 30) +
    cap('r2', 'Tangenta ⊥ raza', '#4ade9b', 0, 200, 30) + cap('r3', 'Hexagonul: latura = R', '#ff6b5e', 0, 200, 30);
  mountSteps($('#heroU').parentElement, {
    steps: [
      ['Arcul', 'Coarda AB și arcul mic AB, de 100°, cât unghiul la centru.'],
      ['Înscris', 'Unghiul înscris APB cuprinde același arc și are jumătate: 50°.'],
      ['Tangenta', 'Tangenta atinge cercul într-un singur punct și e perpendiculară pe rază.'],
      ['Hexagonul', 'Hexagonul regulat înscris are latura egală cu raza, iar unghiul la centru de 60°.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('.u0,#r0', { opacity: 1, duration: .6 }, 's0').to({}, { duration: .5 });
      tl.addLabel('s1'); tl.to('.u1', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#r0', '#r1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('.u2', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#r1', '#r2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to('.u3', { opacity: 1, duration: .6 }, 's3').to('.u0,.u1,.u2', { opacity: .3, duration: .6 }, 's3'); swap(tl, '#r2', '#r3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { setAttrs('.u0,.u1,.u2', { opacity: .3 }); setAttrs('.u3,#r3', { opacity: 1 }); },
  });
}

mountSort($('#sortCerc'), {
  bins: [['c', 'Coarde și arce'], ['i', 'Unghiul înscris'], ['t', 'Tangente'], ['l', 'Lungime și arie']],
  items: [['arce egale au coarde egale', 'c', 'În același cerc, arcele congruente au coardele congruente.'],
    ['diametrul e cea mai lungă coardă', 'c', 'D = 2R, coarda care trece prin centru.'], ['diametrul ⊥ coarda o înjumătățește', 'c', 'Triunghiul AOB e isoscel: înălțimea e și mediană.'],
    ['măsoară jumătate din arc', 'i', 'Unghiul înscris = arcul cuprins : 2.'], ['în semicerc are 90°', 'i', 'Arcul cuprins e 180°.'],
    ['e perpendiculară pe rază', 't', 'Tangenta ⊥ raza din punctul de tangență.'], ['PA = PB din punct exterior', 't', 'Triunghiurile OAP și OBP sunt congruente.'], ['d = R', 't', 'Dreapta la distanța R de centru e tangentă.'],
    ['2πR', 'l', 'Lungimea cercului.'], ['πR²', 'l', 'Aria discului.']],
});

quest();
