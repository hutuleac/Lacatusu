import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson("concepte-fizica", 8, ["concepte-fizica", "marimi-vectoriale", "compunerea-vectorilor", "descompunerea-vectorilor"]);

/* ---------- Hero: harta unității ---------- */
{
  const node = (id, x, y, t, c, w) => `<g id="${id}" opacity="0"><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" rx="12" fill="#1a2238" stroke="${c}" stroke-width="2.5"/>
    <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="800" fill="${c}">${t}</text></g>`;
  const edge = (cls, a, b) => `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a9b4c9" stroke-opacity=".35" stroke-width="2" opacity="0"/>`;
  const C = [200, 160], N = [[90, 80], [310, 80], [90, 240], [310, 240]], T = [["vectorul", "110", "punct, direcție, sens, modul"], ["adunare", "110", "compunere: paralelogram, triunghi"], ["Pitagora", "110", "perpendiculare: √(F₁² + F₂²)"], ["poligon", "110", "mai multe forțe: cap la coadă"], ["Fx, Fy", "110", "descompunere: cos și sin"]], K = ['#eef1f8', '#5ad1ff', '#ffd23f', '#4ade9b', '#ff6b5e'];
  $('#heroRec').innerHTML = N.map((n, i) => edge('e' + (i + 1), C, n)).join('') + node('n0', ...C, T[0][0], K[0], T[0][1]) +
    N.map((n, i) => node('n' + (i + 1), ...n, T[i + 1][0], K[i + 1], T[i + 1][1])).join('') + T.map((t, i) => cap('o' + i, t[2], K[i], i ? 0 : 1)).join('');
  mountSteps($('#heroRec').parentElement, {
    steps: [["Vectorul", "Un vector are punct de aplicație, direcție, sens și modul. Forța, viteza și deplasarea sunt vectori."], ["Compunere", "Doi vectori cu aceeași origine: rezultanta e diagonala paralelogramului."], ["Pitagora", "Dacă sunt perpendiculari, rezultanta e ipotenuza: √(F₁² + F₂²)."], ["Poligon", "Mai mulți vectori: îi pui cap la coadă. Dacă poligonul se închide, rezultanta e zero."], ["Descompunere", "Invers: o forță se desface în Fx = F cos α și Fy = F sin α."]],
    build(tl) {
      tl.addLabel('s0').to('#n0', { opacity: 1, duration: .5 }, 's0');
      N.forEach((_, j) => { const i = j + 1; tl.addLabel('s' + i, '+=.5').to([`.e${i}`, `#n${i}`], { opacity: 1, duration: .5, stagger: .1 }, 's' + i); swap(tl, `#o${i - 1}`, `#o${i}`, 's' + i); });
      tl.addLabel('s' + (N.length + 1), '+=.6');
    },
    final() { setAttrs('#heroRec g, #heroRec line', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o' + N.length, { opacity: 1 }); },
  });
}

mountSort($('#sortRec'), {"bins": [["s", "Scalar"], ["v", "Vector"], ["r", "Regulă"]], "items": [["masa", "s", "Doar un număr și unitatea."], ["distanța", "s", "Drumul parcurs, fără direcție."], ["timpul", "s", "Fără direcție."], ["forța", "v", "Contează încotro."], ["deplasarea", "v", "Săgeata de la start la final."], ["greutatea", "v", "Verticală, în jos."], ["paralelogramul", "r", "Diagonala din origine."], ["poligonul", "r", "Vectorii cap la coadă."], ["F · cos α", "r", "Componenta orizontală."]]});
quest();
