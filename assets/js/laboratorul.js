import { initPage, mountQuest, pickQuestions, $, $$, shuffle, parseNum, dropUnit, NOT_NUM } from './common.js';
import { BANK } from '../data/bank.js';
import { mountSort } from './sort.js';
import { mountSteps } from './steps.js';

/* ---------- Ustensile: desen + rol ---------- */
const G = '#cfe8ff', L = '#5ad1ff';
const glass = d => `<path d="${d}" fill="rgb(90 209 255 / .08)" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>`;
const TOOLS = {
  eprubeta: ['Eprubeta', 'Tub mic de sticlă pentru reacții cu cantități mici. Se poate încălzi.', 'La încălzire o ții cu clește, înclinată, cu gura spre perete.',
    `${glass('M30 8 h20 v70 a10 10 0 0 1 -20 0 z')}<path d="M31 52 h18 v26 a9 9 0 0 1 -18 0z" fill="${L}" opacity=".7"/>`],
  berzelius: ['Paharul Berzelius', 'Pahar de sticlă pentru dizolvări, încălziri și amestecuri. Are gradații aproximative.', 'Gradațiile lui nu sunt exacte; pentru volume precise folosești cilindrul.',
    `${glass('M14 20 h52 l-4 72 h-44 z')}<path d="M17 56 h46 l-2 36 h-42z" fill="${L}" opacity=".7"/><path d="M20 40h8M20 56h8M20 72h8" stroke="${G}" stroke-width="2"/>`],
  erlenmeyer: ['Vasul Erlenmeyer', 'Vas conic: lichidul nu sare afară când agiți. Bun pentru încălzire și titrări.', 'Gâtul îngust reduce stropirea.',
    `${glass('M32 8 h16 v30 l24 52 h-64 l24 -52 z')}<path d="M18 70 h44 l10 20 h-64z" fill="${L}" opacity=".7"/>`],
  cilindru: ['Cilindrul gradat', 'Măsoară volume de lichid destul de exact.', 'Citești la baza meniscului, cu ochii la același nivel.',
    `${glass('M28 6 h24 v86 h-24 z')}<path d="M18 92 h44" stroke="${G}" stroke-width="4"/><path d="M29 40 h22 v52 h-22z" fill="${L}" opacity=".7"/><path d="M30 20h8M30 32h5M30 44h8M30 56h5M30 68h8M30 80h5" stroke="${G}" stroke-width="2"/>`],
  palnie: ['Pâlnia', 'Ajută la turnarea lichidelor și, cu hârtie de filtru, la filtrare.', 'Vârful pâlniei se sprijină de peretele paharului.',
    `${glass('M8 14 h64 l-26 34 v40 h-12 v-40 z')}<path d="M16 22 h48 l-20 24 h-8z" fill="#f4f1e6" opacity=".9"/>`],
  mojar: ['Mojarul cu pistil', 'Mărunțește substanțele solide. Particulele mici se dizolvă mai repede.', 'Freci, nu lovești.',
    `<path d="M10 52 h60 a30 30 0 0 1 -60 0z" fill="#e7e2d6" stroke="#a7b1c9" stroke-width="3"/><rect x="44" y="8" width="10" height="56" rx="5" transform="rotate(25 49 36)" fill="#e7e2d6" stroke="#a7b1c9" stroke-width="3"/>`],
  bec: ['Becul de gaz', 'Încălzește. Flacăra albastră e cea mai fierbinte.', 'Îl aprinde profesorul; nu lași nimic inflamabil lângă el.',
    `<rect x="32" y="40" width="16" height="44" rx="3" fill="#7d88a6"/><rect x="18" y="84" width="44" height="10" rx="4" fill="#7d88a6"/><path d="M40 6 c12 14 10 26 0 32 c-10 -6 -12 -18 0 -32z" fill="#5ad1ff"/><path d="M40 18 c6 8 5 14 0 18 c-5 -4 -6 -10 0 -18z" fill="#c6ff3d"/>`],
  spirtiera: ['Spirtiera', 'Lampă cu alcool, pentru încălziri ușoare.', 'O stingi cu căpăcelul, nu suflând.',
    `${glass('M14 56 a26 26 0 0 0 52 0 l-8 -16 h-36 z')}<path d="M18 62 a22 22 0 0 0 44 0z" fill="${L}" opacity=".5"/><rect x="36" y="28" width="8" height="12" fill="#e7e2d6"/><path d="M40 4 c9 10 8 18 0 24 c-8 -6 -9 -14 0 -24z" fill="#ffd23f"/>`],
  stativ: ['Stativul cu clemă', 'Ține fix vasele și aparatele, ca să ai mâinile libere.', 'Strângi clema ușor: sticla se poate crăpa.',
    `<rect x="12" y="88" width="56" height="8" rx="2" fill="#7d88a6"/><rect x="20" y="6" width="6" height="84" fill="#a7b1c9"/><path d="M26 30 h26" stroke="#a7b1c9" stroke-width="5"/><path d="M50 22 v16 M58 22 v16" stroke="#ffd23f" stroke-width="4"/>`],
  sticla: ['Sticla de ceas', 'Disc ușor curbat: cântărești pe ea solide sau acoperi un pahar.', 'E subțire: n-o încălzi direct.',
    `<path d="M6 54 q34 24 68 0" fill="rgb(90 209 255 / .08)" stroke="${G}" stroke-width="3"/><circle cx="34" cy="58" r="3" fill="#f4f1e6"/><circle cx="42" cy="60" r="3" fill="#f4f1e6"/><circle cx="38" cy="56" r="3" fill="#f4f1e6"/>`],
  clesti: ['Cleștele de eprubetă', 'Prinde eprubeta când o încălzești.', 'Îl prinzi aproape de gura eprubetei.',
    `<path d="M10 80 L58 20" stroke="#d9a066" stroke-width="10" stroke-linecap="round"/><path d="M58 20 l12 -10 M58 20 l14 -2" stroke="#a7b1c9" stroke-width="4"/>`],
  pipeta: ['Pipeta', 'Ia și picură volume mici de lichid.', 'Nu aspiri cu gura; folosești para de cauciuc.',
    `<path d="M38 4 h8 v70 l-4 18 l-4 -18 z" fill="rgb(90 209 255 / .08)" stroke="${G}" stroke-width="3"/><ellipse cx="42" cy="12" rx="10" ry="10" fill="#ff6b5e"/><path d="M39 50 h6 v24 l-3 12 l-3 -12z" fill="${L}" opacity=".7"/>`],
};
const icon = (k, w = 80) => `<svg viewBox="0 0 80 100" width="${w}" aria-hidden="true">${TOOLS[k][3]}</svg>`;

// Hero: becul încălzește paharul, bulele urcă
/* ---------- Hero: încălzirea în siguranță, în pași ---------- */
{
  const T = (id, x, y, t, fill, size = 16, anchor = 'middle') => `<text id="${id}" x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="800" fill="${fill}" opacity="0">${t}</text>`;
  $('#heroLab').innerHTML = `<style>.fl2{transform-box:fill-box;transform-origin:bottom;animation:fl2 .3s ease-in-out infinite alternate}@keyframes fl2{to{transform:scale(1.1,.9)}}@media (prefers-reduced-motion:reduce){.fl2{animation:none}}</style>
    <rect x="232" y="290" width="56" height="34" rx="6" fill="#2a3658"/><rect x="252" y="250" width="16" height="42" fill="#7d88a6"/>
    <g id="flame" opacity="0"><g class="fl2"><path d="M260 200 c22 22 22 46 0 50 c-22 -4 -22 -28 0 -50z" fill="#5ad1ff"/><path d="M260 222 c10 10 10 24 0 28 c-10 -4 -10 -18 0 -28z" fill="#c6ff3d"/></g></g>
    <g id="tube" opacity="0"><g id="tubeR"><rect x="250" y="90" width="20" height="110" rx="10" fill="rgb(207 232 255 / .1)" stroke="#cfe8ff" stroke-width="3"/>
      <rect x="252" y="160" width="16" height="36" rx="8" fill="#ff6b5e" opacity=".7"/><rect x="244" y="104" width="32" height="10" rx="3" fill="#c9a27a"/><rect x="274" y="106" width="70" height="6" rx="3" fill="#c9a27a"/></g></g>
    <g id="gog" opacity="0" stroke="#5ad1ff" stroke-width="4" fill="none"><circle cx="70" cy="60" r="18"/><circle cx="116" cy="60" r="18"/><path d="M88 60 h10 M52 60 l-12 -6 M134 60 l12 -6"/></g>` +
    T('g1', 93, 106, 'halat, ochelari, păr strâns', '#5ad1ff', 14) +
    T('pp', 470, 60, 'perete →', '#a7b1c9', 16) + T('cc', 50, 200, '← colegi', '#a7b1c9', 16, 'start') +
    T('g2', 260, 30, 'gura eprubetei spre perete', '#ffd23f', 18) + T('g3', 260, 30, 'nu miroși direct: aduci mirosul cu mâna', '#4ade9b', 16);
  $('#heroLab').setAttribute('aria-label', 'Eprubeta se încălzește cu gura îndreptată spre perete, departe de colegi, cu halat și ochelari');
  mountSteps($('#heroLab').parentElement, {
    steps: [
      ['Echipamentul', 'Înainte de orice: halat, ochelari de protecție și părul strâns.'],
      ['Eprubeta', 'Ții eprubeta cu un clește, nu cu mâna: sticla se încinge.'],
      ['Înclinată', 'O înclini, cu gura spre perete, departe de oameni. Dacă lichidul sare, nu lovește pe nimeni.'],
      ['Încălzește', 'Aprinzi becul de gaz și ții eprubeta în flacără, tot înclinată.'],
      ['Mirosul', 'Nu duci eprubeta la nas. Aduci mirosul spre tine cu mâna, de la distanță.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('#gog, #g1', { opacity: 1, duration: .5 }, 's0')
        .addLabel('s1', '+=.4').to('#tube', { opacity: 1, duration: .5 }, 's1')
        .addLabel('s2', '+=.4').to('#pp, #cc', { opacity: 1, duration: .4 }, 's2')
        .to('#tubeR', { rotation: 40, svgOrigin: '260 195', duration: 1.2, ease: 'power2.inOut' }, 's2+=.2').to('#g2', { opacity: 1 }, 's2+=.6')
        .addLabel('s3', '+=.4').to('#flame', { opacity: 1, duration: .4 }, 's3')
        .addLabel('s4', '+=.8').to('#g2', { opacity: 0, duration: .3 }, 's4').to('#g3', { opacity: 1, duration: .3 }, 's4+=.2')
        .addLabel('s5', '+=.6');
    },
    final() { ['gog', 'g1', 'tube', 'pp', 'cc', 'flame', 'g3'].forEach(id => $('#' + id).setAttribute('opacity', 1)); $('#tubeR').setAttribute('transform', 'rotate(40 260 195)'); },
  });
}

function toolGrid(host, onPick) {
  host.innerHTML = Object.keys(TOOLS).map(k => `<button class="tool" data-k="${k}">${icon(k, 56)}<span>${TOOLS[k][0]}</span></button>`).join('');
  $$('.tool', host).forEach(b => b.onclick = () => onPick(b.dataset.k, b));
}
toolGrid($('#tools'), (k, b) => {
  $$('#tools .tool').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('#toolPic').innerHTML = icon(k, 84); $('#toolName').textContent = TOOLS[k][0]; $('#toolUse').textContent = TOOLS[k][1]; $('#toolTip').innerHTML = `<b>Atenție:</b> ${TOOLS[k][2]}`;
});

/* ---------- Joc: ce îți trebuie ---------- */
const TASKS = [
  ['Vrei să măsori exact 25 mL de apă.', 'cilindru'], ['Vrei să mărunțești niște cristale de sare.', 'mojar'], ['Trebuie să încălzești puțin lichid și să vezi ce se întâmplă.', 'eprubeta'],
  ['Separi nisipul de apă prin filtrare.', 'palnie'], ['Ții eprubeta fierbinte în mână fără să te arzi.', 'clesti'], ['Picuri câteva picături de indicator.', 'pipeta'],
  ['Dizolvi o lingură de zahăr în 100 mL de apă.', 'berzelius'], ['Agiți un lichid fără să sară afară.', 'erlenmeyer'], ['Ții o pâlnie fixă deasupra unui pahar.', 'stativ'],
  ['Cântărești o cantitate mică de pulbere.', 'sticla'], ['Ai nevoie de o flacără foarte fierbinte.', 'bec'],
];
let tasks, ti, score;
function newRound() { tasks = shuffle(TASKS).slice(0, 8); ti = 0; score = 0; showTask(); }
function showTask() {
  const fb = $('#taskFb'); fb.textContent = ''; fb.className = 'fb'; $('#taskNext').hidden = true;
  if (ti === tasks.length) { $('#taskQ').textContent = `Gata! ${score} din ${tasks.length} din prima încercare.`; $('#taskTools').innerHTML = ''; $('#taskNext').hidden = false; $('#taskNext').textContent = 'Încă o rundă'; $('#taskNext').onclick = newRound; return; }
  $('#taskQ').textContent = `${ti + 1}/${tasks.length}. ${tasks[ti][0]}`; $('#taskScore').textContent = '';
  let first = true;
  toolGrid($('#taskTools'), (k, b) => {
    const ok = k === tasks[ti][1];
    if (ok) { if (first) score++; b.classList.add('good'); fb.className = 'fb ok'; fb.textContent = `Da: ${TOOLS[k][0]}. ${TOOLS[k][1]}`; $$('#taskTools .tool').forEach(x => x.disabled = true); $('#taskNext').hidden = false; $('#taskNext').textContent = 'Următoarea →'; $('#taskNext').onclick = () => { ti++; showTask(); }; }
    else { first = false; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); fb.className = 'fb no'; fb.textContent = `${TOOLS[k][0]}: ${TOOLS[k][1]} Încearcă alta.`; }
  });
}
newRound();

/* ---------- Cilindrul gradat ---------- */
let vol;
function drawCyl() {
  vol = 2 * (8 + Math.floor(Math.random() * 37)); // 16..88 mL
  const y = v => 330 - v * 3.1, top = y(vol);
  let marks = '';
  for (let v = 0; v <= 100; v += 2) marks += `<line x1="${v % 10 ? 86 : 80}" x2="104" y1="${y(v)}" y2="${y(v)}" stroke="#cfe8ff" stroke-width="${v % 10 ? 1 : 2}"/>${v % 10 ? '' : `<text x="74" y="${y(v) + 5}" text-anchor="end" fill="#a7b1c9" font-size="14">${v}</text>`}`;
  $('#cyl').innerHTML = `<path d="M80 ${top - 5} q30 10 60 0 V330 H80z" fill="#5ad1ff" opacity=".55"/>
    <rect x="80" y="${y(100) - 14}" width="60" height="${330 - y(100) + 14}" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3" rx="4"/>
    <path d="M60 345 h100" stroke="#cfe8ff" stroke-width="5"/>${marks}
    <line x1="150" x2="230" y1="${top}" y2="${top}" stroke="#ffd23f" stroke-dasharray="4 4"/><text x="232" y="${top - 5}" text-anchor="end" fill="#ffd23f" font-size="13">ochiul aici</text>`;
  $('#cylIn').value = ''; $('#cylFb').textContent = '';
}
const cylCheck = () => {
  const s = $('#cylIn').value, v = parseNum(dropUnit(s, 'mL')), fb = $('#cylFb');
  if (isNaN(v)) { fb.className = 'fb'; fb.textContent = NOT_NUM(s); return; }
  fb.className = 'fb ' + (v === vol ? 'ok' : 'no');
  fb.textContent = v === vol ? `Corect: ${vol} mL, citit la baza meniscului.` : `Nu chiar. Numără gradațiile mici (2 mL fiecare) de la ultimul număr mare până la baza curbei.`;
};
$('#cylGo').onclick = cylCheck; $('#cylIn').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); cylCheck(); } };
$('#cylNew').onclick = drawCyl; drawCyl();

/* ---------- Pictograme ---------- */
const GHS = [
  ['🔥', 'Inflamabil', 'Ia foc ușor. Ex.: alcoolul, benzina, acetona.'],
  ['☠', 'Toxic', 'Poate otrăvi chiar în cantitate mică. Nu se atinge, nu se inspiră.'],
  ['🧪', 'Coroziv', 'Arde pielea și roade metalele. Ex.: soda caustică pentru desfundat țevi.'],
  ['❗', 'Iritant, nociv', 'Irită pielea, ochii sau căile respiratorii.'],
  ['⭕', 'Oxidant', 'Întreține și întețește arderea altor substanțe.'],
  ['🐟', 'Periculos pentru mediu', 'Otrăvește apa și viețuitoarele. Nu se aruncă la chiuvetă.'],
  ['💥', 'Exploziv', 'Poate exploda la încălzire, lovire sau frecare.'],
  ['🫁', 'Pericol grav pentru sănătate', 'Poate afecta plămânii sau alte organe în timp.'],
];
$('#ghs').innerHTML = GHS.map(([g, n, t]) => `<button class="flip"><div class="in"><div class="f" style="background:var(--s1);border-color:var(--line);align-items:center;text-align:center"><span class="ghs"><i>${g}</i></span><b style="margin-top:12px">${n}</b></div>
  <div class="b" style="background:var(--s2);border-color:var(--p)"><b>${n}</b><span style="font-size:15px;margin-top:6px">${t}</span></div></div></button>`).join('');

/* ---------- Reguli ---------- */
mountSort($('#rules'), {
  bins: [['ok', 'Sigur'], ['no', 'Periculos']],
  items: [
    ['Port ochelari de protecție', 'ok', 'Ochii sunt cel mai ușor de rănit de stropi.'], ['Îmi strâng părul lung', 'ok', 'Părul liber poate lua foc de la flacără.'],
    ['Halat de laborator încheiat', 'ok', 'Halatul îți apără hainele și pielea.'], ['Citesc eticheta înainte', 'ok', 'Eticheta spune ce e substanța și ce pericole are.'],
    ['Torn acidul peste apă, încet', 'ok', 'Așa se diluează acizii: acidul în apă, niciodată invers.'], ['Spăl mâinile la final', 'ok', 'Urmele de substanțe nu ajung în gură sau la ochi.'],
    ['Mănânc un sandviș la masă', 'no', 'Mâncarea se poate contamina cu substanțe.'], ['Gust o substanță', 'no', 'Multe substanțe de laborator sunt toxice.'],
    ['Torn resturile la chiuvetă', 'no', 'Unele substanțe poluează apa; profesorul spune unde se aruncă.'], ['Miros direct din eprubetă', 'no', 'Vaporii pot irita sau otrăvi; aduci mirosul cu mâna.'],
    ['Alerg prin laborator', 'no', 'Poți răsturna vase sau lovi un coleg care încălzește ceva.'], ['Ascund un pahar spart', 'no', 'Cioburile rănesc pe altcineva; anunți profesorul.'],
  ],
  done: 'Gata! Știi regulile laboratorului.',
});

initPage();
mountQuest($('#quest'), 'laboratorul', () => pickQuestions(BANK.laboratorul, 7));
