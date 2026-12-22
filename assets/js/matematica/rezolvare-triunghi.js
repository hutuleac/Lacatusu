import { $, fmt, layers, lesson, lay, tx, ln, pg, right, dot, seg, val, wedge } from './kit.js';
import { sq, regulat } from './metric.js';
const quest = lesson('rezolvare-triunghi');

/* ---------- Hero: scara pompierilor ---------- */
{
  const s = 17, W = [240, 284], P = [240, 284 - 12 * s], Q = [240 - 5 * s, 284], u = Math.atan(12 / 5) * 180 / Math.PI;
  const win = (x, y) => `<rect x="${x}" y="${y}" width="26" height="30" rx="3" fill="#ffd23f" opacity=".55"/>`;
  layers('heroRz',
    `<rect x="240" y="60" width="120" height="224" fill="#16203a" stroke="#3a4870" stroke-width="2"/>` + [80, 140, 200].map(y => win(262, y) + win(312, y)).join('') + ln([20, 284], [380, 284], '#a9b4c9', 3) + ln(Q, P, '#ff6b5e', 7) +
    lay(1, ln(Q, W, '#5ad1ff', 5) + ln(W, P, '#ffd23f', 5) + right(W, Q, P, 12) + tx((Q[0] + W[0]) / 2, 308, '5 m', '#5ad1ff', 17) + `<text x="214" y="236" text-anchor="middle" font-size="17" font-weight="800" fill="#ffd23f">12 m</text>`) +
    lay(2, tx(88, 130, '√(5² + 12²)', '#e8edf7', 18) + tx(88, 160, `= ${sq(169)} m`, '#4ade9b', 21)) + lay(3, wedge(Q, W, P, 30, '#4ade9b', 'opacity=".7"') + tx(80, 232, 'tg u = 12/5', '#e8edf7', 17) + tx(80, 260, `u ≈ ${fmt(u, 0)}°`, '#4ade9b', 19)),
    [['Scara și blocul', '#ff6b5e'], ['Două catete cunoscute'], ['Scara: 13 m', '#4ade9b'], ['Unghiul scării: circa 67°', '#4ade9b']],
    [['Situația', 'Scara ajunge la o fereastră. Blocul e vertical, deci unghiul de jos e drept.'], ['Datele', 'Baza scării e la 5 m de bloc, iar fereastra la 12 m înălțime.'],
      ['Lungimea', 'Teorema lui Pitagora: √(25 + 144) = √169 = 13 m.'], ['Unghiul', 'tg u = 12/5 = 2,4, deci u ≈ 67°. Celălalt unghi e de circa 23°.']]);
}

/* ---------- Laborator: poligoane regulate ---------- */
{
  const show = () => { const n = val('rzN'), l = +$('#rzL').value, g = regulat(n, l), R = 118, O = [180, 150], off = Math.PI / 2 + Math.PI / n; $('#rzLv').textContent = l;
    const V = Array.from({ length: n }, (_, i) => [O[0] + R * Math.cos(off - i * 2 * Math.PI / n), O[1] + R * Math.sin(off - i * 2 * Math.PI / n)]), M = [(V[0][0] + V[1][0]) / 2, (V[0][1] + V[1][1]) / 2]; // latura de jos: V0V1
    $('#rzLab').innerHTML = `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="#3a4870" stroke-width="2" stroke-dasharray="5 5"/>` + pg(V, '#e8edf7', '#16203a') + pg([O, M, V[1]], '#5ad1ff', '#1b3a57', 2) + ln(O, M, '#4ade9b', 5) + ln(O, V[1], '#ffd23f', 3) + right(M, O, V[1], 10) + dot(O, '#e8edf7', 5) + tx(O[0] - 16, O[1] - 8, 'O', '#e8edf7', 16) + tx(M[0], M[1] + 24, `l = ${l}`, '#e8edf7', 16);
    const ap = t => t.includes('√') || t.includes('/'); $('#rzOut').innerHTML = `Apotema: ${g.ap} cm${g.ap.includes('√') ? ` ≈ ${fmt(g.apV, 2)}` : ''}<br>Aria: ${g.arie} cm²${ap(g.arie) ? ` ≈ ${fmt(g.arieV, 2)}` : ''}`;
    $('#rzWhy').textContent = `Perimetrul: ${g.per} cm. ${g.extra[0]}: ${g.extra[1]} cm. Raza cercului (galben): ${g.R} cm.`; };
  seg('rzN', show); $('#rzL').oninput = show; show();
}

quest();
