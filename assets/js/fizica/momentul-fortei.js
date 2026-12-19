import { $, fmt, arrow, mountSteps, lesson, reduce } from './kit.js';
import { torque } from './mech.js';
const quest = lesson('momentul-fortei');
const rad = d => d * Math.PI / 180;

// cheia: O = centrul piuliței, d = distanța în m, th = unghiul forță–cheie în grade, F în N
function wrench(o, d, th, F, { s = 800, spin = 0, kF = 1.1 } = {}) {
  const [ox, oy] = o, P = [ox + d * s, oy], u = [Math.cos(rad(th)), Math.sin(rad(th))];
  const t = (ox - P[0]) * u[0] + (oy - P[1]) * u[1], foot = [P[0] + t * u[0], P[1] + t * u[1]];
  const b = d * Math.sin(rad(th)), M = torque(F, b);
  const tip = [P[0] + u[0] * F * kF, P[1] + u[1] * F * kF], len = .3 * s;
  return { b, M, svg: `<g style="transform:rotate(${spin}deg);transform-origin:${ox}px ${oy}px;transition:${reduce ? 'none' : 'transform .8s'}">
      <rect x="${ox}" y="${oy - 9}" width="${len}" height="18" rx="9" fill="#a9b4c9"/>
      <circle cx="${ox}" cy="${oy}" r="26" fill="#a9b4c9"/>
    <polygon points="${[0, 60, 120, 180, 240, 300].map(a => `${ox + 13 * Math.cos(rad(a))},${oy + 13 * Math.sin(rad(a))}`).join(' ')}" fill="#1a2238"/>
    <line x1="${P[0] - u[0] * 400}" y1="${P[1] - u[1] * 400}" x2="${P[0] + u[0] * 400}" y2="${P[1] + u[1] * 400}" stroke="#ff6b5e" stroke-opacity=".35" stroke-width="2" stroke-dasharray="5 6"/>
    ${b > 1e-6 ? `<line x1="${ox}" y1="${oy}" x2="${foot[0]}" y2="${foot[1]}" stroke="#4ade9b" stroke-width="4" stroke-linecap="round"/>` : ''}
    ${arrow(...P, ...tip, '#ff6b5e', 5)}<circle cx="${P[0]}" cy="${P[1]}" r="5" fill="#ff6b5e"/></g>` };
}

/* ---------- Hero: aceeași forță, alt braț ---------- */
{
  const F = 50, st = { d: .1, th: 90 }, O = [90, 140];
  const draw = () => { const w = wrench(O, st.d, st.th, F, { s: 860, kF: 1.3 });
    $('#heroMo').innerHTML = w.svg + `<text x="200" y="290" text-anchor="middle" font-size="22" font-weight="800" fill="#eef1f8">M = ${fmt(F)} N · ${fmt(w.b, 2)} m = <tspan fill="#ffd23f">${fmt(w.M, 1)} N · m</tspan></text>`; };
  const M = (d, th) => fmt(torque(F, d * Math.sin(rad(th))), 1);
  mountSteps($('#heroMo').parentElement, {
    steps: [
      ['Aproape', `Apeși cu ${F} N la 10 cm de piuliță, perpendicular. Brațul e 0,1 m: M = ${M(.1, 90)} N · m.`],
      ['La capăt', `Aceeași forță, la 30 cm. Brațul crește de trei ori, momentul la fel: M = ${M(.3, 90)} N · m.`],
      ['Oblic', `Împingi oblic, la 30° de cheie. Brațul (linia verde) se scurtează la 0,15 m: M = ${M(.3, 30)} N · m.`],
      ['De-a lungul', 'Tragi de-a lungul cheii. Dreapta forței trece prin piuliță: brațul e zero, momentul e zero. Cheia nu se rotește.'],
    ],
    build(tl) {
      draw();
      const go = (to, at) => tl.to(st, { ...to, duration: 1.2, ease: 'power2.inOut', onUpdate: draw }, at);
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); go({ d: .3 }, 's1');
      tl.addLabel('s2', '+=.4'); go({ th: 30 }, 's2');
      tl.addLabel('s3', '+=.4'); go({ th: 0 }, 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { st.d = .3; st.th = 0; draw(); },
  });
}

/* ---------- Exemplul cu forța oblică ---------- */
{ const b = 2 * Math.cos(rad(30)); $('#bObl').textContent = fmt(b, 2); $('#mObl').textContent = fmt(torque(100, b), 0); }

/* ---------- Laborator: desfă piulița ---------- */
{
  const NEED = 12; $('#wNeed').textContent = `${NEED} N · m`;
  function draw() {
    const F = +$('#wF').value, d = +$('#wD').value / 100, th = +$('#wA').value;
    const probe = wrench([60, 150], d, th, F).M, ok = probe >= NEED - 1e-9;
    const w = wrench([60, 150], d, th, F, { spin: ok ? 35 : 0 });
    $('#wr').innerHTML = w.svg;
    $('#wFv').textContent = `${F} N`; $('#wDv').textContent = `${fmt(d * 100)} cm`; $('#wAv').textContent = `${th}°`;
    $('#wRead').textContent = `M = ${F} · ${fmt(w.b, 3)} = ${fmt(w.M, 2)} N · m`;
    $('#wTxt').textContent = ok ? 'Piulița s-a desfăcut! Acum încearcă să reușești cu o forță cât mai mică.'
      : w.b < 1e-6 ? 'Brațul e zero: forța trece prin piuliță și nu o rotește deloc.'
      : `Încă nu: îți mai trebuie ${fmt(NEED - w.M, 2)} N · m. Mărește forța sau brațul.`;
  }
  ['wF', 'wD', 'wA'].forEach(id => $('#' + id).addEventListener('input', draw)); draw();
}

quest();
