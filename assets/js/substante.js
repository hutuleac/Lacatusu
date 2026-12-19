import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { mountSort } from './sort.js';
import { fmt } from './fmt.js';
import { mountSteps } from './steps.js';
initPage();

/* ---------- Hero: trei corpuri, un singur fier ---------- */
const FE = '#a9b4c9';
/* ---------- Hero: aceeași substanță, în pași ---------- */
{
  const X = [90, 260, 430], hex = [[0, 0], [-22, 0], [22, 0], [-11, -19], [11, -19], [-11, 19], [11, 19]];
  const objs = [
    `<path d="M70 50 h40 v10 h-14 v70 l-6 14 l-6 -14 v-70 h-14z" fill="#a9b4c9"/>`, // cui
    `<path d="M220 60 q20 -20 40 0 t40 0 M220 90 q20 -20 40 0 t40 0 M220 120 q20 -20 40 0 t40 0" stroke="#a9b4c9" stroke-width="6" fill="none"/>`, // sârmă
    `<ellipse cx="430" cy="62" rx="18" ry="24" fill="#a9b4c9"/><rect x="426" y="84" width="8" height="58" rx="4" fill="#a9b4c9"/>`, // lingură
  ];
  const names = ['cui', 'sârmă', 'lingură'];
  const lens = x => `<g class="lens" opacity="0"><line x1="${x}" y1="150" x2="${x}" y2="170" stroke="#5ad1ff" stroke-dasharray="3 4"/><circle cx="${x}" cy="220" r="50" fill="#121a2e" stroke="#5ad1ff" stroke-width="3"/>` +
    hex.map(([dx, dy]) => `<circle class="fe" cx="${x + dx}" cy="${220 + dy}" r="10" fill="#d9823b" opacity="0"/>`).join('') + '</g>';
  $('#heroObj').innerHTML = objs.join('') + names.map((n, i) => `<text x="${X[i]}" y="${i === 1 ? 145 : 165}" text-anchor="middle" fill="#a7b1c9" font-size="15">${n}</text>`).join('') +
    X.map(lens).join('') + `<text id="feT" x="260" y="295" text-anchor="middle" fill="#4ade9b" font-size="18" font-weight="800" opacity="0">trei corpuri, o singură substanță: fierul (Fe)</text>`;
  $('#heroObj').setAttribute('aria-label', 'Un cui, o sârmă și o lingură, văzute de aproape: toate au aceiași atomi de fier');
  mountSteps($('#heroObj').parentElement, {
    steps: [
      ['Trei obiecte', 'Un cui, o sârmă și o lingură. Au forme și roluri diferite: sunt trei corpuri.'],
      ['Mai de aproape', 'Ne uităm cu o lupă imaginară, mult mai puternică decât orice microscop, până la atomi.'],
      ['Aceiași atomi', 'În toate trei găsim aceiași atomi: atomi de fier. Forma diferă, substanța e aceeași.'],
      ['Corp și substanță', 'Corpul e obiectul, cu forma lui. Substanța e materialul din care e făcut. Aici: fierul.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#heroObj .lens', { opacity: 1, stagger: .2, duration: .5 }, 's1')
        .addLabel('s2', '+=.4').to('#heroObj .fe', { opacity: 1, scale: 1, startAt: { scale: 0 }, transformOrigin: '50% 50%', stagger: .04, duration: .3 }, 's2')
        .addLabel('s3', '+=.4').to('#feT', { opacity: 1 }, 's3')
        .addLabel('s4', '+=.6');
    },
    final() { $$('#heroObj .lens, #heroObj .fe').forEach(e => e.setAttribute('opacity', 1)); $('#feT').setAttribute('opacity', 1); },
  });
}

mountSort($('#sortCorp'), {
  bins: [['corp', 'Corp'], ['sub', 'Substanță']],
  items: [['cuiul', 'corp', 'Are formă și mărime.'], ['fierul', 'sub', 'Din el se fac cuie, chei, sârme.'], ['inelul', 'corp', 'Un obiect cu formă.'], ['aurul', 'sub', 'Felul de materie din care se fac inele.'],
    ['cubul de gheață', 'corp', 'O bucată anume, cu formă.'], ['apa', 'sub', 'Gheața, ploaia și ceaiul conțin aceeași substanță.'], ['creta', 'corp', 'Bucata de cretă e un corp; substanța e carbonatul de calciu.'],
    ['oxigenul', 'sub', 'Gaz din aer; o substanță.'], ['picătura de ploaie', 'corp', 'O porțiune mică de apă, cu formă.'], ['zahărul', 'sub', 'Cubul de zahăr e corpul; zahărul e substanța.']],
});

/* ---------- Fișe ---------- */
const S = {
  apa: ['Apa', 'lichid', 'incoloră', 'fără miros', '1 g/cm³', '0 °C', '100 °C', 'foarte slab (pură)', '#5ad1ff'],
  fier: ['Fierul', 'solid', 'cenușiu-argintiu', 'fără miros', '7,87 g/cm³', '1538 °C', '2862 °C', 'da, bun conducător', '#a9b4c9'],
  cupru: ['Cuprul', 'solid', 'roșiatic', 'fără miros', '8,96 g/cm³', '1085 °C', '2562 °C', 'da, foarte bun (sârme)', '#e07a5f'],
  sare: ['Sarea (NaCl)', 'solid', 'albă', 'fără miros', '2,16 g/cm³', '801 °C', '1465 °C', 'doar topită sau dizolvată', '#eef1f8'],
  sulf: ['Sulful', 'solid', 'galben', 'fără miros (pur)', '2,07 g/cm³', '115 °C', '445 °C', 'nu', '#ffd23f'],
  oxigen: ['Oxigenul', 'gaz', 'incolor', 'fără miros', '1,43 g/L', '−218 °C', '−183 °C', 'nu', '#9b6bff'],
  alcool: ['Alcoolul etilic', 'lichid', 'incolor', 'miros caracteristic', '0,79 g/cm³', '−114 °C', '78 °C', 'nu', '#c6ff3d'],
};
const ROWS = ['Stare (la 20 °C)', 'Culoare', 'Miros', 'Densitate', 'Se topește la', 'Fierbe la', 'Conduce curentul'];
function pic(k) {
  const c = S[k][8], st = S[k][1];
  if (st === 'gaz') return Array.from({ length: 14 }, (_, i) => `<circle cx="${40 + (i * 53) % 220}" cy="${40 + (i * 37) % 140}" r="10" fill="${c}" opacity=".85"><animate attributeName="cy" values="${40 + (i * 37) % 140};${60 + (i * 51) % 130};${40 + (i * 37) % 140}" dur="${2 + i % 3}s" repeatCount="indefinite"/></circle>`).join('');
  if (st === 'lichid') return `<path d="M60 40 h180 l-12 160 h-156z" fill="rgb(90 209 255 / .06)" stroke="#cfe8ff" stroke-width="3"/><path d="M66 100 q42 -12 84 0 t84 0 l-10 96 h-150z" fill="${c}" opacity=".6"/>`;
  return `<rect x="70" y="60" width="160" height="110" rx="8" fill="${c}" opacity=".9"/><path d="M70 60 l30 -24 h160 l-30 24z" fill="${c}" opacity=".6"/><path d="M230 60 l30 -24 v110 l-30 24z" fill="${c}" opacity=".45"/>`;
}
Object.keys(S).forEach((k, i) => { const b = document.createElement('button'); b.textContent = S[k][0]; b.onclick = () => { $$('#subSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); show(k); }; $('#subSeg').append(b); if (!i) b.setAttribute('aria-pressed', true); });
function show(k) {
  $('#subPic').innerHTML = pic(k) + `<text x="150" y="214" text-anchor="middle" fill="#eef1f8" font-weight="800">${S[k][0]} · ${S[k][1]}</text>`;
  $('#subTbl').innerHTML = ROWS.map((r, i) => `<tr><th>${r}</th><td><b>${S[k][i + 1]}</b></td></tr>`).join('');
}
show('apa');

/* ---------- Plutește? ---------- */
const OBJ = [['lemn de brad', .5, '#d9a066'], ['gheață', .92, '#cfe8ff'], ['ulei (picătură)', .92, '#ffd23f'], ['plută', .24, '#c08b5c'], ['aluminiu', 2.7, '#c9d1df'], ['fier', 7.87, '#a9b4c9'], ['aur', 19.3, '#ffcf40'], ['plastic PET', 1.38, '#9be7ff']];
let drops = 0;
function tank(extra = '') {
  $('#tank').innerHTML = `<rect x="40" y="40" width="340" height="260" rx="10" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/>
    <rect x="43" y="110" width="334" height="187" rx="6" fill="#5ad1ff" opacity=".28"/><text x="370" y="104" text-anchor="end" fill="#a7b1c9" font-size="14">apă · 1 g/cm³</text>${extra}`;
}
tank();
OBJ.forEach(([n, d, c]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = n; b.onclick = () => {
  const x = 80 + (drops++ % 6) * 52, floats = d < 1;
  const top = floats ? 110 - 34 * (1 - d) : 262; // partea scufundată = densitatea (pentru apă = 1)
  const id = 'o' + drops;
  $('#tank').insertAdjacentHTML('beforeend', `<rect id="${id}" x="${x}" y="10" width="34" height="34" rx="6" fill="${c}" stroke="#0b1020" data-tip="${n}: ${fmt(d)} g/cm³"><animate attributeName="y" from="10" to="${top}" dur="1.1s" fill="freeze" calcMode="spline" keySplines=".3 0 .2 1"/></rect>`);
  if (drops % 6 === 0) setTimeout(() => tank(), 2600);
  $('#dropTxt').innerHTML = `<b>${n}</b>: ρ = ${fmt(d)} g/cm³ ${floats ? '&lt; 1, deci <b>plutește</b>.' : '&gt; 1, deci <b>se scufundă</b>.'}${n.startsWith('gheață') ? ' Gheața e mai puțin densă decât apa lichidă, de aceea lacurile îngheață de sus.' : ''}`;
}; $('#dropBtns').append(b); });

/* ---------- Organic / anorganic, fizic / chimic ---------- */
mountSort($('#sortOrg'), {
  bins: [['org', 'Organică'], ['anorg', 'Anorganică']],
  items: [['zahăr', 'org', 'Are carbon legat de hidrogen; vine din plante.'], ['amidon', 'org', 'Din cartofi și cereale; are carbon și hidrogen.'], ['alcool', 'org', 'C₂H₅OH: carbon legat de hidrogen.'],
    ['metan', 'org', 'CH₄, gazul natural.'], ['ulei', 'org', 'O grăsime: carbon și hidrogen.'], ['apă', 'anorg', 'H₂O nu are carbon.'], ['sare', 'anorg', 'NaCl nu are carbon.'],
    ['fier', 'anorg', 'Un metal.'], ['oxigen', 'anorg', 'Un gaz din aer, O₂.'], ['dioxid de carbon', 'anorg', 'Are carbon, dar nu legat de hidrogen: e anorganic.']],
});
mountSort($('#sortProp'), {
  bins: [['f', 'Proprietate fizică'], ['c', 'Proprietate chimică']],
  items: [['fierul e atras de magnet', 'f', 'Rămâne fier.'], ['fierul ruginește', 'c', 'Apare rugina, o substanță nouă.'], ['apa fierbe la 100 °C', 'f', 'Vaporii sunt tot apă.'],
    ['lemnul arde', 'c', 'Apar cenușă, CO₂ și apă.'], ['sulful e galben', 'f', 'Culoarea o vezi fără să schimbi sulful.'], ['cuprul conduce curentul', 'f', 'Cuprul rămâne cupru.'],
    ['zahărul se carbonizează la încălzire', 'c', 'Devine cărbune negru: altă substanță.'], ['alcoolul are miros', 'f', 'Îl simți fără să-l transformi.'], ['laptele se acrește', 'c', 'Apar substanțe noi, acide.']],
});

mountQuest($('#quest'), 'substante', () => pickQuestions(BANK.substante, 7));
