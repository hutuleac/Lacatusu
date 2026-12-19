import { $, fmt, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { pressure, hydro, buoyancy } from './fluids.js';
import { mountSort } from '../sort.js';
const quest = lesson('statica-fluidelor', 8, ['statica-fluidelor', 'presiunea', 'presiunea-atmosferica', 'legea-pascal', 'legea-arhimede']);

/* ---------- Hero: harta unității ---------- */
{
  const node = (id, x, y, t, c, w = 120) => `<g id="${id}" opacity="0"><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" rx="12" fill="#1a2238" stroke="${c}" stroke-width="2.5"/>
    <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="15" font-weight="800" fill="${c}">${t}</text></g>`;
  const edge = (cls, a, b) => `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a9b4c9" stroke-opacity=".35" stroke-width="2" opacity="0"/>`;
  const C = [200, 150], N = [[90, 80], [310, 80], [90, 240], [310, 240]];
  $('#heroRec').innerHTML = N.map((n, i) => edge('e' + (i + 1), C, n)).join('') +
    node('n0', ...C, 'p = F / S', '#eef1f8') + node('n1', ...N[0], 'p = ρgh', '#5ad1ff') + node('n2', ...N[1], 'p₀ = 760 mmHg', '#a9b4c9', 140) +
    node('n3', ...N[2], 'F₁/S₁ = F₂/S₂', '#ffd23f', 130) + node('n4', ...N[3], 'FA = ρ V g', '#4ade9b') +
    cap('o0', 'totul pornește de aici', '#eef1f8', 1) + cap('o1', 'în lichide: greutatea coloanei', '#5ad1ff') + cap('o2', 'aerul: măsurat cu mercur', '#a9b4c9') +
    cap('o3', 'Pascal: presiunea se transmite', '#ffd23f') + cap('o4', 'Arhimede: diferența de presiune', '#4ade9b');
  mountSteps($('#heroRec').parentElement, {
    steps: [
      ['Presiunea', 'Presiunea e forța normală împărțită la arie: p = F / S, în pascali.'],
      ['Hidrostatică', 'În lichide, presiunea vine din greutatea coloanei de deasupra: p = ρ · g · h. Nu contează forma vasului.'],
      ['Atmosferică', 'Aerul apasă și el. Torricelli l-a echilibrat cu o coloană de 760 mm de mercur: ≈ 101 325 Pa.'],
      ['Pascal', 'Presiunea pusă la suprafață se transmite la fel peste tot. Presa hidraulică: F₁ / S₁ = F₂ / S₂.'],
      ['Arhimede', 'Jos presiunea e mai mare decât sus, deci fluidul împinge corpul în sus: F_A = ρ_f · V_f · g.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('#n0', { opacity: 1, duration: .5 }, 's0');
      [1, 2, 3, 4].forEach(i => { tl.addLabel('s' + i, '+=.5').to([`.e${i}`, `#n${i}`], { opacity: 1, duration: .5, stagger: .1 }, 's' + i); swap(tl, `#o${i - 1}`, `#o${i}`, 's' + i); });
      tl.addLabel('s5', '+=.6');
    },
    final() { setAttrs('#heroRec g, #heroRec line', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o4', { opacity: 1 }); },
  });
}

mountSort($('#sortRec'), {
  bins: [['p', 'Presiunea'], ['l', 'Pascal'], ['a', 'Arhimede']],
  items: [['p = F / S', 'p', 'Definiția presiunii.'], ['p = ρ · g · h', 'p', 'Presiunea hidrostatică.'], ['760 mmHg', 'p', 'Presiunea atmosferică normală.'],
    ['F₁ / S₁ = F₂ / S₂', 'l', 'Presa hidraulică.'], ['frâna hidraulică', 'l', 'Presiunea pedalei ajunge la toate roțile.'], ['p = p₀ + ρgh', 'l', 'Presiunea de la suprafață se adaugă peste tot.'],
    ['Ga = G − FA', 'a', 'Greutatea aparentă.'], ['f = ρc / ρf', 'a', 'Partea scufundată a corpului care plutește.'], ['submarinul', 'a', 'Își schimbă greutatea cu apă în rezervoare.']],
});

$('#t2').textContent = `${fmt(pressure(20, 1e-4))} Pa = 200 kPa`;
$('#t4').textContent = fmt((100000 + hydro(1000, .4)) / hydro(1000, .4));
{
  const V = .002, G = 250 * V * 10, FA = buoyancy(1000, V), FAa = buoyancy(790, V);
  $('#c1').textContent = `${fmt(G)} N`; $('#c2').textContent = `${fmt(FA)} N`; $('#c3').textContent = `${fmt(FA - G)} N`;
  $('#c4').textContent = `${fmt(FAa, 1)} N`; $('#c5').textContent = `${fmt(FAa - G, 1)} N`; $('#c6').textContent = `${fmt((FA - G) / (FAa - G), 2)}`;
}
quest();
