import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson("interactiuni", 8, ["interactiuni", "interactiunea", "greutatea", "forta-elastica", "frecarea"]);

/* ---------- Hero: harta unității ---------- */
{
  const node = (id, x, y, t, c, w) => `<g id="${id}" opacity="0"><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" rx="12" fill="#1a2238" stroke="${c}" stroke-width="2.5"/>
    <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="800" fill="${c}">${t}</text></g>`;
  const edge = (cls, a, b) => `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a9b4c9" stroke-opacity=".35" stroke-width="2" opacity="0"/>`;
  const C = [200, 160], N = [[90, 80], [310, 80], [90, 240], [310, 240]], T = [["forța", "100", "forța: măsura interacțiunii"], ["G = mg", "100", "greutatea: planeta trage"], ["F = kΔl", "100", "elastică: resortul trage înapoi"], ["F = μN", "100", "frecarea: se opune alunecării"], ["perechi", "100", "acțiune și reacțiune"]], K = ['#eef1f8', '#5ad1ff', '#ffd23f', '#4ade9b', '#ff6b5e'];
  $('#heroRec').innerHTML = N.map((n, i) => edge('e' + (i + 1), C, n)).join('') + node('n0', ...C, T[0][0], K[0], T[0][1]) +
    N.map((n, i) => node('n' + (i + 1), ...n, T[i + 1][0], K[i + 1], T[i + 1][1])).join('') + T.map((t, i) => cap('o' + i, t[2], K[i], i ? 0 : 1)).join('');
  mountSteps($('#heroRec').parentElement, {
    steps: [["Forța", "Două corpuri interacționează. Forța măsoară cât de tare, în newtoni."], ["Greutatea", "Pământul atrage orice corp: G = m · g, spre centrul Pământului."], ["Elastică", "Un corp deformat elastic trage înapoi: F = k · Δl."], ["Frecarea", "Suprafețele în contact se opun alunecării: F = μ · N."], ["Perechi", "Orice forță are o pereche egală și opusă, pe celălalt corp."]],
    build(tl) {
      tl.addLabel('s0').to('#n0', { opacity: 1, duration: .5 }, 's0');
      N.forEach((_, j) => { const i = j + 1; tl.addLabel('s' + i, '+=.5').to([`.e${i}`, `#n${i}`], { opacity: 1, duration: .5, stagger: .1 }, 's' + i); swap(tl, `#o${i - 1}`, `#o${i}`, 's' + i); });
      tl.addLabel('s' + (N.length + 1), '+=.6');
    },
    final() { setAttrs('#heroRec g, #heroRec line', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o' + N.length, { opacity: 1 }); },
  });
}

mountSort($('#sortRec'), {"bins": [["g", "Greutatea"], ["e", "Elastică"], ["f", "Frecarea"]], "items": [["G = m · g", "g", "Formula greutății."], ["firul cu plumb", "g", "Arată direcția greutății."], ["N/kg", "g", "Unitatea lui g."], ["F = k · Δl", "e", "Legea lui Hooke."], ["dinamometrul", "e", "Un resort cu scală."], ["N/m", "e", "Unitatea lui k."], ["F = μ · N", "f", "Frecarea la alunecare."], ["rulmenții", "f", "O micșorează."], ["crampoanele", "f", "O măresc."]]});
quest();
