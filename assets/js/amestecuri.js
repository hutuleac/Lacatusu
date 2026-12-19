import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { mountSort } from './sort.js';
import { mountSteps } from './steps.js';
initPage();

const glassPath = (x, y, w, h) => `<path d="M${x} ${y} h${w} l-${w * .06} ${h} h-${w * .88} z" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/>`;
const rnd = (s => () => (s = (s * 9301 + 49297) % 233280) / 233280)(7);

/* ---------- Hero: trei pahare ---------- */
function dots(x0, y0, w, h, n, col, r = 5) { return Array.from({ length: n }, () => `<circle cx="${(x0 + rnd() * w).toFixed(1)}" cy="${(y0 + rnd() * h).toFixed(1)}" r="${r}" fill="${col}"/>`).join(''); }
{
  // nisipul pornește împrăștiat în apă și cade la fund (pozițiile țintă sunt fixe)
  const sand = Array.from({ length: 14 }, (_, i) => [372 + (i * 37) % 120, 132 + (i * 23) % 80]);
  $('#heroMix').innerHTML = [
    ['substanță pură', '#5ad1ff', g => dots(g + 16, 130, 118, 120, 34, '#5ad1ff')],
    ['amestec omogen', '#ffd23f', g => dots(g + 16, 130, 118, 120, 26, '#5ad1ff') + dots(g + 16, 130, 118, 120, 12, '#ffe08a', 4)],
    ['amestec eterogen', '#ff3d9a', g => dots(g + 16, 130, 118, 70, 26, '#5ad1ff') + `<path id="sandL" d="M${g + 12} 214 h126 l-3 40 h-120z" fill="#d9a066" opacity="0"/>` +
      sand.map(([x, y]) => `<circle class="sd" cx="${x}" cy="${y}" r="5" fill="#d9a066"/>`).join('')],
  ].map(([n, c, f], i) => { const g = 20 + i * 175; return `<g id="mx${i}" opacity="${i ? 0 : 1}" data-tip="${n}">${glassPath(g, 90, 150, 170)}${f(g)}<text x="${g + 75}" y="278" text-anchor="middle" fill="${c}" font-weight="800">${n.split(' ').map((w, j) => `<tspan x="${g + 75}" dy="${j ? 18 : 0}">${w}</tspan>`).join('')}</text></g>`; }).join('');
  mountSteps($('#heroMix').parentElement, {
    steps: [
      ['Pură', 'Apa distilată e o substanță pură: are un singur fel de particule.'],
      ['Omogen', 'Apa cu sare e un amestec omogen: particulele de sare (galbene) sunt peste tot la fel. Nu le vezi, nici cu lupa.'],
      ['Eterogen', 'Apa cu nisip e un amestec eterogen: granulele de nisip se văd cu ochiul liber.'],
      ['Se depune', 'Lași paharul în pace și nisipul cade la fund. Vezi clar două părți diferite.'],
      ['La robinet', 'Apa de la robinet seamănă cu paharul din mijloc: are săruri minerale dizolvate. E un amestec omogen, nu o substanță pură.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#mx1', { opacity: 1, duration: .6 }, 's1')
        .addLabel('s2', '+=.4').to('#mx2', { opacity: 1, duration: .6 }, 's2')
        .addLabel('s3', '+=.4').to('#heroMix .sd', { attr: { cy: i => 222 + (i * 7) % 26 }, duration: 1.4, stagger: .05, ease: 'power2.in' }, 's3')
        .to('#sandL', { opacity: 1, duration: .5 }, '>-.3').to('#heroMix .sd', { opacity: 0, duration: .4 }, '<')
        .addLabel('s4', '+=.3').to('#mx1', { scale: 1.06, transformOrigin: '50% 100%', yoyo: true, repeat: 1, duration: .4 }, 's4')
        .addLabel('s5', '+=.6');
    },
    final() { ['mx1', 'mx2', 'sandL'].forEach(id => $('#' + id).setAttribute('opacity', 1)); $$('#heroMix .sd').forEach(c => c.setAttribute('opacity', 0)); },
  });
}

/* ---------- Zoom pe particule ---------- */
const Z = {
  'apă distilată': ['pure', 'Un singur fel de particule: molecule de apă. <b>Substanță pură.</b>'],
  'apă cu sare': ['hom', 'Particulele de sare se împrăștie uniform printre cele de apă. <b>Amestec omogen.</b>'],
  'apă cu nisip': ['het', 'Grăunțele de nisip sunt mari și se lasă la fund. Le vezi. <b>Amestec eterogen.</b>'],
  'apă cu ulei': ['oil', 'Uleiul nu se amestecă cu apa și plutește deasupra. <b>Amestec eterogen.</b>'],
};
function zoom(k) {
  const t = Z[k][0]; let s = '<circle cx="160" cy="160" r="150" fill="#0b1020" stroke="#ffd23f" stroke-width="4"/>';
  const grid = (f) => { let o = ''; for (let i = 0; i < 90; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 135, x = 160 + Math.cos(a) * r, y = 160 + Math.sin(a) * r; o += f(x, y, i); } return o; };
  if (t === 'pure') s += grid((x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#5ad1ff"/>`);
  if (t === 'hom') s += grid((x, y, i) => `<circle cx="${x}" cy="${y}" r="${i % 4 ? 7 : 5}" fill="${i % 4 ? '#5ad1ff' : '#ffe08a'}"/>`);
  if (t === 'het') s += grid((x, y) => y < 200 ? `<circle cx="${x}" cy="${y}" r="7" fill="#5ad1ff"/>` : '') + `<path d="M40 230 Q160 200 280 230 L250 290 Q160 320 70 290z" fill="#d9a066"/>`;
  if (t === 'oil') s += grid((x, y) => y > 130 ? `<circle cx="${x}" cy="${y}" r="7" fill="#5ad1ff"/>` : `<circle cx="${x}" cy="${y}" r="8" fill="#ffcf40" opacity=".9"/>`) + '<line x1="20" y1="124" x2="300" y2="124" stroke="#eef1f8" stroke-dasharray="6 6"/>';
  $('#zoomSvg').innerHTML = s; $('#zoomTxt').innerHTML = Z[k][1];
}
Object.keys(Z).forEach((k, i) => { const b = document.createElement('button'); b.textContent = k; b.onclick = () => { $$('#zoomSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); zoom(k); }; $('#zoomSeg').append(b); if (!i) b.setAttribute('aria-pressed', true); });
zoom('apă distilată');

/* ---------- Constructorul de amestecuri ---------- */
const C = { apă: '#5ad1ff', sare: '#eef1f8', zahăr: '#fff4d6', nisip: '#d9a066', ulei: '#ffcf40', alcool: '#c6ff3d', 'pilitură de fier': '#7d88a6', făină: '#f4f1e6' };
const SOL = ['sare', 'zahăr', 'alcool'];
function verdict(a, b) {
  if (a === b) return ['pure', `Ai pus tot ${a}: o singură substanță, deci nu e amestec.`];
  const w = a === 'apă' ? b : b === 'apă' ? a : null;
  if (w && SOL.includes(w)) return ['hom', `${w[0].toUpperCase() + w.slice(1)} se dizolvă în apă: <b>amestec omogen</b> (o soluție). Nu mai vezi componentele.`];
  if (w === 'ulei') return ['oil', 'Uleiul nu se dizolvă în apă și se ridică deasupra: <b>amestec eterogen</b>.'];
  if (w) return ['het', `${w[0].toUpperCase() + w.slice(1)} nu se dizolvă în apă: vezi particulele. <b>Amestec eterogen.</b>`];
  if ([a, b].every(x => x === 'ulei' || x === 'alcool')) return ['het', 'Uleiul și alcoolul nu se amestecă bine: se separă în straturi. <b>Amestec eterogen.</b>'];
  return ['het', `Două solide amestecate: cu lupa le vezi grăunțele separat. <b>Amestec eterogen.</b>`];
}
let A = 'apă', B = 'sare';
function chips(host, get, set) {
  host.innerHTML = Object.keys(C).map(k => `<button class="chip" aria-pressed="${k === get()}">${k}</button>`).join('');
  $$('.chip', host).forEach(b => b.onclick = () => { set(b.textContent); $$('.chip', host).forEach(x => x.setAttribute('aria-pressed', x === b)); mix(); });
}
function mix() {
  const [t, txt] = verdict(A, B), base = A === 'apă' || B === 'apă' ? 'apă' : A, other = base === A ? B : A;
  let inside = '';
  if (t === 'pure') inside = dots(66, 110, 186, 150, 50, C[A]);
  else if (t === 'hom') inside = `<path d="M62 120 h196 l-9 150 h-178z" fill="${C[base]}" opacity=".35"/>` + dots(70, 130, 180, 130, 40, C[other], 3);
  else if (t === 'oil') inside = `<path d="M60 150 h200 l-8 120 h-184z" fill="#5ad1ff" opacity=".4"/><path d="M58 110 h204 l-2 40 h-200z" fill="#ffcf40" opacity=".7"/>`;
  else inside = `<path d="M62 150 h196 l-7 120 h-182z" fill="${C[base]}" opacity=".35"/>` + dots(80, 225, 160, 38, 30, C[other], 7);
  $('#mixSvg').innerHTML = glassPath(50, 90, 220, 190) + inside + `<text x="160" y="40" text-anchor="middle" fill="#eef1f8" font-weight="800">${A} + ${B}</text>`;
  $('#mixTxt').innerHTML = txt;
}
chips($('#mixA'), () => A, v => A = v); chips($('#mixB'), () => B, v => B = v); mix();

/* ---------- Curba de topire ---------- */
const X = t => 60 + t * 5.4, Y = T => 260 - (T + 20) * 4.4;
const pure = [[0, -20], [15, 0], [55, 0], [100, 30]], salty = [[0, -20], [10, -8], [40, -3], [60, 0], [100, 28]];
const line = pts => pts.map(([t, T], i) => `${i ? 'L' : 'M'}${X(t)} ${Y(T)}`).join(' ');
$('#curve').innerHTML = `<line x1="60" y1="${Y(0)}" x2="600" y2="${Y(0)}" stroke="#2a3658" stroke-dasharray="4 6"/><text x="52" y="${Y(0) + 5}" text-anchor="end" fill="#a7b1c9" font-size="14">0 °C</text>
  <text x="52" y="${Y(-20) + 5}" text-anchor="end" fill="#a7b1c9" font-size="14">−20</text><text x="52" y="${Y(30) + 5}" text-anchor="end" fill="#a7b1c9" font-size="14">30</text>
  <line x1="60" y1="${Y(-20)}" x2="600" y2="${Y(-20)}" stroke="#2a3658"/><text x="600" y="${Y(-20) + 30}" text-anchor="end" fill="#a7b1c9" font-size="14">timp de încălzire →</text>
  <path d="${line(pure)}" fill="none" stroke="#5ad1ff" stroke-width="5" data-tip="Apă pură: temperatura stă fix la 0 °C cât timp se topește gheața. Semn de substanță pură."/>
  <path d="${line(salty)}" fill="none" stroke="#ff3d9a" stroke-width="5" stroke-dasharray="10 6" data-tip="Apă sărată (amestec): se topește sub 0 °C și temperatura crește încet, fără palier."/>
  <rect x="${X(15)}" y="${Y(0) - 14}" width="${X(55) - X(15)}" height="28" fill="rgb(255 210 63 / .12)" data-tip="Palierul: gheața se topește, iar temperatura nu crește până nu se topește toată."/>
  <text x="${X(35)}" y="${Y(0) - 22}" text-anchor="middle" fill="#ffd23f" font-weight="800" font-size="15">palier de topire</text>
  <text x="${X(100) - 4}" y="${Y(30) - 10}" text-anchor="end" fill="#5ad1ff" font-weight="800">apă pură</text><text x="${X(60)}" y="${Y(-3) + 30}" fill="#ff3d9a" font-weight="800">apă sărată</text>`;

mountSort($('#sortMix'), {
  bins: [['p', 'Substanță pură'], ['o', 'Amestec omogen'], ['e', 'Amestec eterogen']],
  items: [['apă distilată', 'p', 'Doar molecule de apă.'], ['oxigen', 'p', 'Un singur fel de particule.'], ['aur de 24 de carate', 'p', 'Aur practic pur.'],
    ['aer', 'o', 'Gaze amestecate perfect.'], ['oțet', 'o', 'Acid acetic dizolvat în apă.'], ['apă de mare', 'o', 'Săruri dizolvate; nu le vezi.'], ['bronz', 'o', 'Aliaj de cupru și staniu, uniform.'],
    ['apă cu nisip', 'e', 'Nisipul se vede și se lasă la fund.'], ['granit', 'e', 'Vezi cristale de culori diferite.'], ['apă cu ulei', 'e', 'Două straturi.'], ['salată', 'e', 'Ingredientele se văd separat.']],
});

mountQuest($('#quest'), 'amestecuri', () => pickQuestions(BANK.amestecuri, 7));
