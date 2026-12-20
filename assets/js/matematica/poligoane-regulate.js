import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, seg, val, wedge } from './kit.js';
import { regular } from './cerc.js';
const quest = lesson('poligoane-regulate');
// vârfurile poligonului regulat cu n laturi, înscris în cercul (c, R), primul sus
const verts = (c, R, n) => Array.from({ length: n }, (_, k) => { const t = -Math.PI / 2 + 2 * Math.PI * k / n; return [c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)]; });
const pts = P => P.map(p => p.join(',')).join(' ');

/* ---------- Hero: hexagonul cu compasul ---------- */
{
  const c = [200, 178], R = 104, V = verts(c, R, 6);
  const mark = (P, Q) => { const f = Math.atan2(Q[1] - P[1], Q[0] - P[0]), e = t => `${P[0] + R * Math.cos(t)},${P[1] + R * Math.sin(t)}`;
    return `<path d="M${e(f - .22)} A${R},${R} 0 0 1 ${e(f + .22)}" fill="none" stroke="#ffd23f" stroke-width="2.5"/>`; };
  $('#heroH').innerHTML = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#e8edf7" stroke-width="2.5"/><circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#e8edf7"/>
    ${V.map((P, k) => `<g class="hm" opacity="0">${mark(P, V[(k + 1) % 6])}<circle cx="${V[(k + 1) % 6][0]}" cy="${V[(k + 1) % 6][1]}" r="5" fill="#ffd23f"/></g>`).join('')}
    <polygon class="hx" points="${pts(V)}" fill="#5ad1ff" fill-opacity=".12" stroke="#5ad1ff" stroke-width="3" stroke-linejoin="round" opacity="0"/>
    <polygon class="ht" points="${pts([V[0], V[2], V[4]])}" fill="#ff6b5e" fill-opacity=".12" stroke="#ff6b5e" stroke-width="3" stroke-linejoin="round" opacity="0"/>` +
    cap('p0', 'Compasul deschis cât raza', '#ffd23f', 1, 200, 30) + cap('p1', 'Hexagonul regulat', '#5ad1ff', 0, 200, 30) + cap('p2', 'Din 2 în 2: triunghi echilateral', '#ff6b5e', 0, 200, 30);
  mountSteps($('#heroH').parentElement, {
    steps: [
      ['Compasul', 'Cu deschiderea egală cu raza, pornești de sus și marchezi pe cerc punct după punct. După 6 pași te întorci la start.'],
      ['Hexagonul', 'Unești punctele vecine: fiecare latură e egală cu raza, deci ai un hexagon regulat.'],
      ['Triunghiul', 'Unești vârfurile din două în două: obții un triunghi echilateral înscris.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('.hm', { opacity: 1, duration: .3, stagger: .35 }, 's0');
      tl.addLabel('s1', '+=.4'); tl.to('.hx', { opacity: 1, duration: .7 }, 's1'); swap(tl, '#p0', '#p1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('.ht', { opacity: 1, duration: .7 }, 's2').to('.hx', { opacity: .35, duration: .7 }, 's2'); swap(tl, '#p1', '#p2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { setAttrs('.hm,.ht', { opacity: 1 }); setAttrs('.hx', { opacity: .35 }); setAttrs('#p0', { opacity: 0 }); setAttrs('#p2', { opacity: 1 }); },
  });
}

/* ---------- Laborator: n laturi ---------- */
{
  const c = [160, 160], R = 130;
  const LAT = { 3: 'latura = R√3, apotema = R : 2', 4: 'latura = R√2, apotema = R√2 : 2', 6: 'latura = R, apotema = R√3 : 2' };
  const draw = () => {
    const n = val('prN'), V = verts(c, R, n), u = regular(n);
    $('#prLab').innerHTML = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#2a3658" stroke-width="2"/>
      ${wedge(c, V[0], V[1], 36, '#ffd23f', 'opacity=".6"')}${wedge(V[1], V[2], V[0], 26, '#5ad1ff', 'opacity=".6"')}
      <polygon points="${pts(V)}" fill="#5ad1ff" fill-opacity=".1" stroke="#e8edf7" stroke-width="3" stroke-linejoin="round"/>
      <polyline points="${pts([V[0], c, V[1]])}" fill="none" stroke="#ffd23f" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#e8edf7"/>`;
    $('#prC').textContent = `unghiul la centru = 360° : ${n} = ${fmt(u.central, 0)}°`;
    $('#prI').textContent = `unghiul poligonului = ${n - 2} · 180° : ${n} = ${fmt(u.interior, 0)}°`;
    $('#prTxt').textContent = LAT[n] ? `Pentru n = ${n}: ${LAT[n]}.` : `Unghiul exterior: 180° − ${fmt(u.interior, 0)}° = ${fmt(u.exterior, 0)}°, cât unghiul la centru.`;
  };
  seg('prN', draw); draw();
}

quest();
