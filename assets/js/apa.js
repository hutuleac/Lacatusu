import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
initPage();

/* ---------- Hero: picătura ---------- */
$('#heroDrop').innerHTML = `<style>.dr{animation:fall 2.4s cubic-bezier(.5,0,1,1) infinite}@keyframes fall{0%{transform:translateY(-120px);opacity:0}10%{opacity:1}55%{transform:translateY(0)}56%,100%{transform:translateY(0);opacity:0}}
  .rp{transform-box:fill-box;transform-origin:center;animation:rp 2.4s ease-out infinite}@keyframes rp{0%,55%{transform:scale(.1);opacity:0}60%{opacity:1}100%{transform:scale(1);opacity:0}}</style>
  <rect x="0" y="230" width="400" height="90" fill="#5ad1ff" opacity=".25"/>
  <path class="dr" d="M200 120 c18 28 26 44 26 58 a26 26 0 0 1 -52 0 c0 -14 8 -30 26 -58z" fill="#5ad1ff"/>
  ${[0, .2, .4].map(d => `<ellipse class="rp" style="animation-delay:${d}s" cx="200" cy="232" rx="150" ry="22" fill="none" stroke="#cfe8ff" stroke-width="3"/>`).join('')}
  <text x="200" y="300" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="20">H₂O</text>`;

/* ---------- Găleata ---------- */
const BK = [
  ['100 L', 'Toată apa de pe Pământ. Cam <b>97 L</b> ar fi apă sărată, din mări și oceane.', 100, '#3b82c4'],
  ['2,5 L', 'Apa dulce: doar <b>2,5 L</b> din 100. Și din ea, cam 1,7 L e gheață în ghețari și la poli, iar 0,75 L e în subteran.', 2.5, '#5ad1ff'],
  ['30 mL', 'Apa dulce de la suprafață (lacuri, râuri, mlaștini, apa din sol și din aer): cam <b>30 mL</b>, adică două linguri. Râurile singure ar fi doar câteva picături.', .03, '#c6ff3d'],
];
function bucket(k) {
  $$('#bkSeg button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k));
  const h = [220, 90, 14][k], top = 298 - h, xl = y => 60 + 24 * (y - 60) / 240;
  $('#bucket').innerHTML = `<path d="M60 60 h200 l-24 240 h-152z" fill="rgb(207 232 255 / .05)" stroke="#cfe8ff" stroke-width="4"/><path d="M60 60 q100 -60 200 0" fill="none" stroke="#a7b1c9" stroke-width="3"/>
    <path d="M${xl(top)} ${top} H${320 - xl(top)} L${320 - xl(298)} 298 H${xl(298)}z" fill="${BK[k][3]}" opacity=".7"/>
    <text x="160" y="40" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="24">${BK[k][0]}</text>`;
  $('#bkTxt').innerHTML = BK[k][1];
}
$$('#bkSeg button').forEach(b => b.onclick = () => bucket(+b.dataset.k)); bucket(0);

/* ---------- Circuitul apei ---------- */
const CW = [
  ['evaporare', 'Soarele încălzește apa din mări și lacuri; ea trece în vapori. Vaporizare lentă, la suprafață.', 'M150 240 C150 170 170 130 200 110'],
  ['condensare', 'Sus e frig: vaporii se fac picături mici, care formează norii.', 'M230 90 C280 60 330 60 370 80'],
  ['precipitații', 'Picăturile se unesc și cad: ploaie, ninsoare, grindină.', 'M400 120 C410 160 410 190 400 220'],
  ['scurgere', 'Apa curge în râuri sau se infiltrează în sol și ajunge înapoi în mare.', 'M380 260 C320 290 240 290 180 270'],
];
$('#cycleW').innerHTML = `<defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#ffd23f"/></marker></defs>
  <rect x="0" y="250" width="260" height="70" fill="#3b82c4" opacity=".6"/><path d="M260 320 L330 230 L420 160 L520 230 V320z" fill="#3b4f3a"/>
  <circle cx="60" cy="60" r="34" fill="#ffd23f"/><path d="M300 80 a26 26 0 0 1 50 -12 a22 22 0 0 1 40 10 a18 18 0 0 1 0 36 h-86 a18 18 0 0 1 -4 -34z" fill="#eef1f8" opacity=".9"/>
  ${[0, 1, 2, 3, 4].map(i => `<line x1="${330 + i * 12}" y1="125" x2="${324 + i * 12}" y2="145" stroke="#5ad1ff" stroke-width="3"/>`).join('')}
  ${CW.map(([n, , d], i) => `<g class="cw" data-i="${i}" tabindex="0" role="button" style="cursor:pointer"><path d="${d}" stroke="transparent" stroke-width="28" fill="none"/><path d="${d}" stroke="#ffd23f" stroke-width="4" fill="none" marker-end="url(#ah2)"/></g>`).join('')}
  <text x="120" y="170" fill="#ffd23f" font-weight="800">evaporare</text><text x="250" y="50" fill="#ffd23f" font-weight="800">condensare</text><text x="420" y="180" fill="#ffd23f" font-weight="800">precipitații</text><text x="240" y="310" fill="#ffd23f" font-weight="800">scurgere</text>`;
$$('#cycleW .cw').forEach(g => { const go = () => { const c = CW[+g.dataset.i]; $('#cwTxt').innerHTML = `<b>${c[0][0].toUpperCase() + c[0].slice(1)}.</b> ${c[1]}`; $$('#cycleW .cw').forEach(x => x.style.opacity = x === g ? 1 : .4); };
  g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter') go(); }; });

/* ---------- Testul picăturii ---------- */
const W = [
  ['distilată', 0, 'Nu rămâne nimic: apa distilată e o substanță pură.'],
  ['de la robinet', 6, 'Rămâne un inel subțire și alb: săruri minerale. Același depozit e și calcarul din fierbător.'],
  ['minerală', 14, 'Rămân mai multe săruri: apa minerală are mai multe substanțe dizolvate.'],
  ['de mare', 40, 'Rămâne o crustă albă de sare: apa de mare are cam 35 g de săruri la litru.'],
];
function drop(i) {
  $$('#wSeg button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  const n = W[i][1];
  $('#dropSvg').innerHTML = `<style>.ev{transform-box:fill-box;transform-origin:center;animation:ev 2.5s ease-in both}@keyframes ev{to{transform:scale(.2,.05);opacity:0}}.rs{animation:popin .6s 2.2s both}</style>
    <path d="M40 160 q120 60 240 0" fill="#1a2440" stroke="#cfe8ff" stroke-width="3"/>
    <ellipse class="ev" cx="160" cy="166" rx="60" ry="18" fill="#5ad1ff" opacity=".7"/>
    <g class="rs">${Array.from({ length: n }, (_, k) => { const a = k / n * 6.28 * 3, r = 20 + (k % 5) * 8; return `<rect x="${160 + Math.cos(a) * r * 1.6}" y="${168 + Math.sin(a) * r * .3}" width="4" height="4" fill="#eef1f8"/>`; }).join('')}</g>
    <text x="160" y="60" text-anchor="middle" fill="#eef1f8" font-weight="800">apă ${W[i][0]}</text>`;
  $('#wTxt').innerHTML = W[i][2];
}
W.forEach((w, i) => { const b = document.createElement('button'); b.textContent = w[0]; b.onclick = () => drop(i); $('#wSeg').append(b); }); drop(0);

/* ---------- Stația de tratare ---------- */
const PL = [
  ['Captare', 'Apa e luată dintr-un râu, un lac sau din subteran.'], ['Grătare și site', 'Opresc crengile, frunzele și gunoaiele mari. O filtrare grosieră.'],
  ['Decantare', 'În bazine mari, particulele se depun la fund. Se adaugă substanțe care le adună în flocoane mai grele.'], ['Filtrare', 'Apa trece prin straturi de nisip și pietriș care rețin particulele fine.'],
  ['Dezinfectare', 'Clorul sau ozonul omoară microbii. De aici vine mirosul slab de clor al apei de la robinet.'], ['Rezervor și rețea', 'Apa potabilă e păstrată în rezervoare și trimisă prin țevi spre case.'],
];
let pk = 0;
function plant() {
  $('#plant').innerHTML = PL.map(([n], i) => { const x = 20 + i * 104, on = i <= pk;
    return `<g data-tip="${PL[i][1]}"><rect x="${x}" y="40" width="88" height="90" rx="12" fill="${on ? '#163049' : '#121a2e'}" stroke="${i === pk ? '#ffd23f' : on ? '#5ad1ff' : '#2a3658'}" stroke-width="3" style="transition:all .4s"/>
      <rect x="${x + 10}" y="${130 - (on ? 40 : 0)}" width="68" height="${on ? 38 : 0}" rx="4" fill="#5ad1ff" opacity="${.25 + i * .12}" style="transition:all .6s"/>
      <text x="${x + 44}" y="160" text-anchor="middle" fill="${on ? '#eef1f8' : '#7d88a6'}" font-size="13" font-weight="700">${n}</text><text x="${x + 44}" y="30" text-anchor="middle" fill="#a7b1c9" font-size="14">${i + 1}</text></g>
      ${i < 5 ? `<path d="M${x + 90} 85 h12" stroke="${i < pk ? '#5ad1ff' : '#2a3658'}" stroke-width="4"/>` : ''}`; }).join('');
  $('#plTxt').innerHTML = `<b>${pk + 1}. ${PL[pk][0]}.</b> ${PL[pk][1]}`; $('#plNext').disabled = pk === PL.length - 1;
}
$('#plNext').onclick = () => { pk = Math.min(PL.length - 1, pk + 1); plant(); }; $('#plReset').onclick = () => { pk = 0; plant(); }; plant();

/* ---------- Corpul ---------- */
const AGE = [['nou-născut', 75], ['copil', 65], ['adult', 60], ['vârstnic', 52]];
function body(i) {
  $$('#ageSeg button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  const p = AGE[i][1], y = 310 - p * 2.9;
  $('#body').innerHTML = `<defs><clipPath id="bd"><circle cx="100" cy="40" r="26"/><path d="M60 74 h80 l14 110 h-18 l-8 -70 v196 h-24 v-110 h-8 v110 h-24 v-196 l-8 70 h-18z"/></clipPath></defs>
    <g clip-path="url(#bd)"><rect width="200" height="320" fill="#1a2440"/><rect x="0" y="${y}" width="200" height="${320 - y}" fill="#5ad1ff" style="transition:all .8s"/></g>
    <g fill="none" stroke="#cfe8ff" stroke-width="2"><circle cx="100" cy="40" r="26"/><path d="M60 74 h80 l14 110 h-18 l-8 -70 v196 h-24 v-110 h-8 v110 h-24 v-196 l-8 70 h-18z"/></g>`;
  $('#ageVal').textContent = `~${p}%`;
}
AGE.forEach(([n], i) => { const b = document.createElement('button'); b.textContent = n; b.onclick = () => body(i); $('#ageSeg').append(b); }); body(2);

mountQuest($('#quest'), 'apa', () => pickQuestions(BANK.apa, 7));
