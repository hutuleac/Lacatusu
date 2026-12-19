import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson("sunetul-recap", 8, ["sunetul-recap", "oscilatii", "undele", "sunetul", "caracteristicile-sunetului"]);

/* ---------- Hero: harta unității ---------- */
{
  const node = (id, x, y, t, c, w) => `<g id="${id}" opacity="0"><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" rx="12" fill="#1a2238" stroke="${c}" stroke-width="2.5"/>
    <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="800" fill="${c}">${t}</text></g>`;
  const edge = (cls, a, b) => `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a9b4c9" stroke-opacity=".35" stroke-width="2" opacity="0"/>`;
  const C = [200, 160], N = [[90, 80], [310, 80], [90, 240], [310, 240]], T = [["oscilația", "110", "oscilația: T și ν"], ["unda", "110", "unda: oscilația pornește la drum"], ["v = λν", "110", "viteza: λ într-o perioadă"], ["ecoul", "110", "sunetul: 340 m/s, ecou dus-întors"], ["Hz, dB", "110", "înălțime, tărie, timbru"]], K = ['#eef1f8', '#5ad1ff', '#ffd23f', '#4ade9b', '#ff6b5e'];
  $('#heroRec').innerHTML = N.map((n, i) => edge('e' + (i + 1), C, n)).join('') + node('n0', ...C, T[0][0], K[0], T[0][1]) +
    N.map((n, i) => node('n' + (i + 1), ...n, T[i + 1][0], K[i + 1], T[i + 1][1])).join('') + T.map((t, i) => cap('o' + i, t[2], K[i], i ? 0 : 1)).join('');
  mountSteps($('#heroRec').parentElement, {
    steps: [["Oscilația", "Un corp oscilează în jurul echilibrului, cu perioada T și frecvența ν = 1 / T."], ["Unda", "Oscilația se transmite din aproape în aproape: o undă care duce energie, nu materie."], ["Viteza", "Într-o perioadă unda înaintează cu λ: v = λ · ν."], ["Sunetul", "Sunetul e o undă longitudinală: ≈ 340 m/s în aer, deloc în vid. Ecoul: d = v · t / 2."], ["Caracteristici", "Frecvența dă înălțimea, amplitudinea dă tăria, armonicele dau timbrul."]],
    build(tl) {
      tl.addLabel('s0').to('#n0', { opacity: 1, duration: .5 }, 's0');
      N.forEach((_, j) => { const i = j + 1; tl.addLabel('s' + i, '+=.5').to([`.e${i}`, `#n${i}`], { opacity: 1, duration: .5, stagger: .1 }, 's' + i); swap(tl, `#o${i - 1}`, `#o${i}`, 's' + i); });
      tl.addLabel('s' + (N.length + 1), '+=.6');
    },
    final() { setAttrs('#heroRec g, #heroRec line', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o' + N.length, { opacity: 1 }); },
  });
}

mountSort($('#sortRec'), {"bins": [["o", "Oscilații"], ["u", "Unde"], ["s", "Sunet"]], "items": [["perioada T", "o", "Durata unei oscilații."], ["amplitudinea", "o", "Elongația maximă."], ["pendulul", "o", "Perioada depinde de lungime."], ["λ", "u", "Drumul undei într-o perioadă."], ["transversală", "u", "Oscilează perpendicular."], ["v = λ · ν", "u", "Viteza undei."], ["ecoul", "s", "Sunetul reflectat."], ["ultrasunete", "s", "Peste 20 000 Hz."], ["timbrul", "s", "Armonicele instrumentului."]]});
quest();
