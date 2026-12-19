import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { fmt } from './fmt.js';
import { mountSteps } from './steps.js';
initPage();

/* ---------- Hero: picătura ---------- */
/* ---------- Hero: câtă apă poți bea, în pași ---------- */
{
  const fresh = 2.5, ice = 69, under = 30, surf = 100 - ice - under, usable = fresh * surf / 100; // procente, ca în secțiunea Găleata
  const X = 20, W = 360, wf = W * fresh / 100, xi = X + W * ice / 100, xu = xi + W * under / 100;
  const T = (id, y, t, fill, size = 16, o = 0) => `<text id="${id}" x="200" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill}" opacity="${o}">${t}</text>`;
  $('#heroDrop').innerHTML = `<rect x="${X}" y="40" width="${W}" height="50" rx="8" fill="#1d4f7a"/>
    <rect id="wf" x="${X + W - wf}" y="40" width="${wf}" height="50" fill="#5ad1ff" opacity="0"/>
    <path id="wz" d="M${X + W - wf} 90 L${X} 150 M${X + W} 90 L${X + W} 150" stroke="#5ad1ff" stroke-dasharray="4 5" opacity="0"/>
    <g id="w2" opacity="0"><rect x="${X}" y="150" width="${xi - X}" height="50" fill="#cfe8ff"/><rect x="${xi}" y="150" width="${xu - xi}" height="50" fill="#8a5a3b"/>
      <rect id="wsf" x="${xu}" y="150" width="${Math.max(X + W - xu, 6)}" height="50" fill="#5ad1ff"/></g>` +
    T('a0', 72, 'toată apa Pământului', '#eef1f8', 18, 1) + T('a1', 72, `${fmt(100 - fresh)}% sărată`, '#eef1f8', 18) + T('a1b', 30, `${fmt(fresh)}% dulce →`, '#5ad1ff', 15) +
    T('a2', 232, `gheață ${ice}% · subteran ${under}% · râuri, lacuri, aer ${surf}%`, '#eef1f8', 15) +
    T('a3', 280, `la îndemână: ${surf}% din ${fmt(fresh)}% = ${fmt(usable, 3)}% din toată apa`, '#4ade9b', 16);
  $('#heroDrop').setAttribute('aria-label', `${fmt(100 - fresh)}% din apă e sărată. Din apa dulce, ${ice}% e gheață și ${under}% e în subteran: la îndemână e doar ${fmt(usable, 3)}% din toată apa`);
  mountSteps($('#heroDrop').parentElement, {
    steps: [
      ['Toată apa', 'Bara e toată apa de pe Pământ: oceane, gheață, râuri, apă din subteran și din aer.'],
      ['Sărată', `${fmt(100 - fresh)}% e apă sărată, în mări și oceane. Doar ${fmt(fresh)}% e apă dulce: fâșia din dreapta.`],
      ['Dulce', `Mărim fâșia de apă dulce. Cam ${ice}% din ea e gheață, la poli și în ghețari, iar ${under}% e în subteran.`],
      ['La îndemână', `Râurile, lacurile și aerul au doar cam ${surf}% din apa dulce. Adică ${fmt(usable, 3)}% din toată apa Pământului, cam 2–3 pahare din 10 000.`],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#wf, #a1b', { opacity: 1, duration: .5 }, 's1').to('#a0', { opacity: 0, duration: .3 }, 's1').to('#a1', { opacity: 1, duration: .3 }, 's1+=.2')
        .addLabel('s2', '+=.5').to('#wz', { opacity: 1, duration: .4 }, 's2').to('#w2', { opacity: 1, duration: .6 }, 's2+=.3').to('#a2', { opacity: 1 }, 's2+=.6')
        .addLabel('s3', '+=.5').to('#wsf', { attr: { y: 144, height: 62 }, yoyo: true, repeat: 3, duration: .3 }, 's3').to('#a3', { opacity: 1 }, 's3')
        .addLabel('s4', '+=.6');
    },
    final() { ['wf', 'a1b', 'a1', 'wz', 'w2', 'a2', 'a3'].forEach(id => $('#' + id).setAttribute('opacity', 1)); $('#a0').setAttribute('opacity', 0); },
  });
}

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
