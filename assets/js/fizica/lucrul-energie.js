import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson("lucrul-energie", 8, ["lucrul-energie", "lucrul-mecanic", "puterea", "randamentul", "energia-mecanica"]);

/* ---------- Hero: harta unității ---------- */
{
  const node = (id, x, y, t, c, w) => `<g id="${id}" opacity="0"><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" rx="12" fill="#1a2238" stroke="${c}" stroke-width="2.5"/>
    <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="800" fill="${c}">${t}</text></g>`;
  const edge = (cls, a, b) => `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a9b4c9" stroke-opacity=".35" stroke-width="2" opacity="0"/>`;
  const C = [200, 160], N = [[90, 80], [310, 80], [90, 240], [310, 240]], T = [["L = F · d", "110", "lucrul mecanic: forța deplasează"], ["P = L / t", "110", "puterea: cât de repede"], ["η = Lu / Lc", "110", "randamentul: cât e util"], ["Ec + Ep", "110", "energia: se transformă"], ["J și W", "110", "joule și watt"]], K = ['#eef1f8', '#5ad1ff', '#ffd23f', '#4ade9b', '#ff6b5e'];
  $('#heroRec').innerHTML = N.map((n, i) => edge('e' + (i + 1), C, n)).join('') + node('n0', ...C, T[0][0], K[0], T[0][1]) +
    N.map((n, i) => node('n' + (i + 1), ...n, T[i + 1][0], K[i + 1], T[i + 1][1])).join('') + T.map((t, i) => cap('o' + i, t[2], K[i], i ? 0 : 1)).join('');
  mountSteps($('#heroRec').parentElement, {
    steps: [["Lucrul mecanic", "O forță care deplasează un corp efectuează lucru mecanic: L = F · d, în jouli."], ["Puterea", "Puterea spune cât de repede: P = L / t, în wați."], ["Randamentul", "Mașinile reale pierd prin frecare: η = Lu / Lc, sub 100%."], ["Energia", "Energia cinetică și cea potențială se transformă una în alta; fără frecări, suma e constantă."], ["Unități", "Lucrul și energia în J, puterea în W = J/s."]],
    build(tl) {
      tl.addLabel('s0').to('#n0', { opacity: 1, duration: .5 }, 's0');
      N.forEach((_, j) => { const i = j + 1; tl.addLabel('s' + i, '+=.5').to([`.e${i}`, `#n${i}`], { opacity: 1, duration: .5, stagger: .1 }, 's' + i); swap(tl, `#o${i - 1}`, `#o${i}`, 's' + i); });
      tl.addLabel('s' + (N.length + 1), '+=.6');
    },
    final() { setAttrs('#heroRec g, #heroRec line', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o' + N.length, { opacity: 1 }); },
  });
}

mountSort($('#sortRec'), {"bins": [["l", "Lucru / energie (J)"], ["p", "Putere (W)"], ["r", "Randament"]], "items": [["F · d", "l", "Lucrul mecanic."], ["m g h", "l", "Energia potențială."], ["m v² / 2", "l", "Energia cinetică."], ["kWh", "l", "Unitate de energie, de pe factură."], ["L / t", "p", "Puterea."], ["F · v", "p", "Puterea la viteză constantă."], ["cal-putere", "p", "≈ 735,5 W."], ["Lu / Lc", "r", "Definiția randamentului."], ["sub 100%", "r", "Orice mașină reală."]]});
quest();
