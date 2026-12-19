import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { mountSort } from './sort.js';
import { fmt } from './fmt.js';
import { mountSteps } from './steps.js';
initPage();

const GAS = [
  ['N₂', 'azot', 78.08, '#5ad1ff', 'Azotul nu întreține arderea și nu îl folosește corpul nostru la respirație. Plantele îl iau din sol, după ce bacteriile îl transformă.'],
  ['O₂', 'oxigen', 20.95, '#ff3d9a', 'Oxigenul întreține arderea și respirația. Îl produc plantele, prin fotosinteză.'],
  ['Ar', 'argon', .93, '#c6ff3d', 'Argonul e un gaz nobil: aproape nu reacționează. Se folosește în becurile cu filament.'],
  ['CO₂', 'dioxid de carbon', .04, '#ffd23f', 'Dioxidul de carbon e puțin, dar important: plantele îl folosesc, iar în exces încălzește planeta. Era cam 0,028% înainte de 1800; azi e peste 0,04%.'],
];

/* ---------- 100 de particule, sortate în pași ---------- */
{
  const counts = [78, 21, 1], slot = k => [30 + (k % 10) * 38, 30 + Math.floor(k / 10) * 38];
  const gas = counts.flatMap((n, g) => Array(n).fill(g)); // particula k e din gazul gas[k]; locul ei final e k
  // la început, amestecate: particula k stă pe locul (k · 37) mod 100 (37 și 100 sunt prime între ele)
  const mixed = k => slot(k * 37 % 100);
  // după pasul 1: N₂ la locul lui, restul (întâi argonul) în coadă, în altă ordine
  const rest = [...gas.keys()].filter(k => gas[k] > 0).sort((x, y) => gas[y] - gas[x]), tail = k => gas[k] === 0 ? slot(k) : slot(78 + rest.indexOf(k));
  $('#air100').innerHTML = gas.map((g, k) => { const [x, y] = mixed(k);
    return `<g data-tip="${GAS[g][1][0].toUpperCase() + GAS[g][1].slice(1)} (${GAS[g][0]}): ${counts[g]} din 100"><circle class="a${g}" cx="${x}" cy="${y}" r="14" fill="${GAS[g][3]}"/></g>`; }).join('');
  const cs = $$('#air100 circle'), to = f => ({ cx: i => f(i)[0], cy: i => f(i)[1] });
  mountSteps($('#air100').parentElement, {
    steps: [
      ['Amestecate', 'Așa sunt gazele în aer: amestecate peste tot la fel. Aerul e un amestec omogen. Iată 100 de particule.'],
      ['Azotul', `Le sortăm. Azotul (albastru): ${counts[0]} din 100. Aproape patru cincimi din aer.`],
      ['Oxigenul', `Oxigenul (roz): ${counts[1]} din 100. El întreține arderea și respirația.`],
      ['Restul', `A mai rămas ${counts[2]}: argonul (${fmt(GAS[2][2])}%). Dioxidul de carbon e doar ${fmt(GAS[3][2])}%, prea puțin ca să primească o particulă întreagă din 100.`],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 })
        .addLabel('s1').to(cs, { attr: to(k => tail(k)), duration: 1.4, stagger: .006, ease: 'power2.inOut' }, 's1')
        .addLabel('s2', '+=.4').to(cs, { attr: to(slot), duration: 1, ease: 'power2.inOut' }, 's2')
        .addLabel('s3', '+=.4').to('#air100 .a2', { attr: { r: 18 }, yoyo: true, repeat: 3, duration: .3 }, 's3')
        .addLabel('s4', '+=.4');
    },
    final() { cs.forEach((c, k) => { const [x, y] = slot(k); c.setAttribute('cx', x); c.setAttribute('cy', y); }); },
  });
}

/* ---------- Grafic circular ---------- */
function arc(a0, a1, r1, r2) {
  const p = (a, r) => [160 + r * Math.cos(a), 160 + r * Math.sin(a)], big = a1 - a0 > Math.PI ? 1 : 0;
  const [x1, y1] = p(a0, r2), [x2, y2] = p(a1, r2), [x3, y3] = p(a1, r1), [x4, y4] = p(a0, r1);
  return `M${x1} ${y1} A${r2} ${r2} 0 ${big} 1 ${x2} ${y2} L${x3} ${y3} A${r1} ${r1} 0 ${big} 0 ${x4} ${y4}z`;
}
let a = -Math.PI / 2;
$('#donut').innerHTML = GAS.map((g, i) => { const da = Math.max(g[2], .9) / 100.9 * Math.PI * 2, d = arc(a, a + da - .01, 80, 140); a += da;
  return `<path class="seg-g" data-i="${i}" d="${d}" fill="${g[3]}" data-tip="${g[1]}: ${fmt(g[2], 2)}%" style="cursor:pointer;transition:transform .3s;transform-origin:160px 160px"/>`; }).join('') +
  '<text x="160" y="154" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="22" id="dLab">aer</text><text x="160" y="180" text-anchor="middle" fill="#a7b1c9" font-size="14" id="dSub">uscat</text>';
function showGas(i) {
  const g = GAS[i]; $('#gasTxt').innerHTML = `<b>${g[1][0].toUpperCase() + g[1].slice(1)} (${g[0]}), ${fmt(g[2], 2)}%.</b> ${g[4]}`;
  $('#dLab').textContent = fmt(g[2], 2) + '%'; $('#dSub').textContent = g[1];
  $$('.seg-g').forEach(p => p.style.transform = +p.dataset.i === i ? 'scale(1.06)' : '');
  $$('#gasBtns .chip').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
}
GAS.forEach((g, i) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = g[0]; b.onclick = () => showGas(i); $('#gasBtns').append(b); });
$$('.seg-g').forEach(p => p.addEventListener('click', () => showGas(+p.dataset.i)));
showGas(0);

/* ---------- Lumânarea ---------- */
function candle(s) {
  const water = s >= 3 ? 212 : 260, flame = s === 0 ? 1 : s === 1 ? .9 : s === 2 ? .35 : 0;
  $('#candle').innerHTML = `<rect x="30" y="250" width="260" height="50" rx="6" fill="#5ad1ff" opacity=".35"/>
    ${s >= 1 ? `<path d="M100 60 h120 v240 h-120z" fill="rgb(207 232 255 / .06)" stroke="#cfe8ff" stroke-width="3"/><rect x="102" y="${water}" width="116" height="${300 - water}" fill="#5ad1ff" opacity=".45" style="transition:all 1.5s"/>` : ''}
    <rect x="148" y="170" width="24" height="110" rx="3" fill="#f4f1e6"/><line x1="160" y1="170" x2="160" y2="160" stroke="#3b4150" stroke-width="3"/>
    <g style="transform:scale(${flame});transform-origin:160px 160px;transition:transform 1s"><path d="M160 112 c14 18 12 36 0 48 c-12 -12 -14 -30 0 -48z" fill="#ff9f43"/><path d="M160 132 c6 8 6 18 0 26 c-6 -8 -6 -18 0 -26z" fill="#ffd23f"/></g>
    ${s >= 3 ? '<path d="M226 212 h14 M226 260 h14 M233 212 v48" stroke="#ffd23f" stroke-width="2"/><text x="246" y="242" fill="#ffd23f" font-weight="800">≈ 1/5</text>' : ''}`;
}
candle(0); let cs = 0; $('#candleSteps button').addEventListener('click', () => candle(++cs));

/* ---------- Triunghiul focului ---------- */
const SIDES = [['combustibil', 'Fără combustibil, nu are ce arde. Așa se fac culoare fără copaci, ca focul din pădure să nu treacă mai departe.'],
  ['oxigen', 'Fără oxigen, flacăra se stinge. Așa funcționează pătura antifoc, capacul pe tigaie sau nisipul.'],
  ['temperatură', 'Apa răcește materialul sub temperatura de aprindere. Așa sting pompierii lemnul aprins.']];
let out = null;
function tri() {
  const S = [[60, 280, 300, 280], [300, 280, 180, 70], [180, 70, 60, 280]], L = [[180, 312], [270, 165], [90, 165]];
  $('#tri').innerHTML = S.map(([x1, y1, x2, y2], i) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${['#d9a066', '#ff3d9a', '#ffd23f'][i]}" stroke-width="14" stroke-linecap="round" opacity="${out === i ? .12 : 1}" style="transition:opacity .5s"/>
    <text x="${L[i][0]}" y="${L[i][1]}" text-anchor="middle" fill="#eef1f8" font-weight="800" ${i === 1 ? 'transform="rotate(60 270 165)"' : i === 2 ? 'transform="rotate(-60 90 165)"' : ''}>${SIDES[i][0]}</text>`).join('') +
    `<g style="transform:scale(${out === null ? 1 : 0});transform-origin:180px 230px;transition:transform .8s"><path d="M180 140 c40 44 34 90 0 110 c-34 -20 -40 -66 0 -110z" fill="#ff9f43"/><path d="M180 186 c18 22 16 44 0 62 c-16 -18 -18 -40 0 -62z" fill="#ffd23f"/></g>
    ${out !== null ? '<text x="180" y="230" text-anchor="middle" fill="#a7b1c9" font-weight="700">stins</text>' : ''}`;
}
$$('[data-side]').forEach(b => b.onclick = () => { out = +b.dataset.side; tri(); $('#triTxt').innerHTML = `<b>Focul s-a stins.</b> ${SIDES[out][1]}`; $$('[data-side]').forEach(x => x.disabled = true); $('#triReset').hidden = false; });
$('#triReset').onclick = () => { out = null; tri(); $('#triTxt').textContent = 'Focul arde din nou. Încearcă altă metodă.'; $$('[data-side]').forEach(x => x.disabled = false); $('#triReset').hidden = true; };
tri();

/* ---------- Poluanți ---------- */
const POL = [
  ['PM', 'Particule în suspensie', 'Fum de la sobe și trafic, praf de pe șantiere. Intră adânc în plămâni.'],
  ['SO₂', 'Dioxid de sulf', 'Din arderea cărbunelui. Cu apa din aer formează ploile acide.'],
  ['NOₓ', 'Oxizi de azot', 'Din motoarele mașinilor. Formează smogul și ploi acide.'],
  ['CO', 'Monoxid de carbon', 'Din arderi incomplete, de exemplu o sobă care trage prost. E toxic, fără culoare și fără miros.'],
  ['CO₂', 'Dioxid de carbon', 'Din arderea combustibililor. Nu e toxic în aerul obișnuit, dar în exces încălzește clima.'],
  ['O₃', 'Ozon la sol', 'Se formează vara din gazele de eșapament, la soare. Sus, în stratosferă, ozonul ne apără de razele UV.'],
  ['CH₄', 'Metan', 'Din gropi de gunoi, orezării și creșterea vitelor. Încălzește clima mai puternic decât CO₂.'],
  ['CFC', 'Freoni', 'Din spray-uri și frigidere vechi. Au subțiat stratul de ozon; azi sunt interziși.'],
];
$('#pol').innerHTML = POL.map(([f, n, t]) => `<button class="flip"><div class="in"><div class="f" style="background:var(--s1);border-color:var(--line);align-items:center;text-align:center"><b style="font:800 2rem var(--disp);color:var(--e)">${f}</b><span>${n}</span></div>
  <div class="b" style="background:var(--s2);border-color:var(--pink)"><b>${n}</b><span style="font-size:15px;margin-top:6px">${t}</span></div></div></button>`).join('');
$$('#pol .flip').forEach(f => f.onclick = () => f.classList.toggle('on'));

mountSort($('#sortPol'), {
  bins: [['up', 'Crește poluarea'], ['down', 'Scade poluarea']],
  items: [['mers cu bicicleta', 'down', 'Fără gaze de eșapament.'], ['ars frunze în curte', 'up', 'Fum plin de particule.'], ['copaci plantați', 'down', 'Rețin praf și folosesc CO₂.'],
    ['motor lăsat pornit în parcare', 'up', 'Gaze de eșapament degeaba.'], ['transport în comun', 'down', 'Mai puține mașini pe stradă.'], ['ars plastic', 'up', 'Gaze foarte toxice.'],
    ['panouri solare', 'down', 'Curent fără ardere.'], ['sobă cu cărbune', 'up', 'SO₂ și particule.']],
});

mountQuest($('#quest'), 'aerul', () => pickQuestions(BANK.aerul, 7));
