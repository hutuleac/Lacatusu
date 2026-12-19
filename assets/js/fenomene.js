import { initPage, mountQuest, pickQuestions, $ } from './common.js';
import { BANK } from '../data/bank.js';
import { mountSort } from './sort.js';
import { mountSteps } from './steps.js';
initPage();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero: gheața se topește, hârtia arde ---------- */
/* ---------- Hero: fenomen fizic și fenomen chimic, în pași ---------- */
$('#heroPh').innerHTML = `<style>.fl{transform-box:fill-box;transform-origin:bottom;animation:flick .3s ease-in-out infinite alternate}@keyframes flick{to{transform:scale(1.1,.9)}}
  @media (prefers-reduced-motion:reduce){.fl{animation:none}}</style>
  <text id="fz" x="130" y="36" text-anchor="middle" fill="#5ad1ff" font-weight="800" font-size="20" opacity="0">fenomen fizic</text>
  <ellipse id="pud" cx="130" cy="228" rx="0" ry="0" fill="#5ad1ff" opacity=".5"/>
  <rect id="ice" x="85" y="110" width="90" height="110" rx="12" fill="#cfe8ff" opacity=".85" stroke="#fff"/>
  <text id="fzT" x="130" y="275" text-anchor="middle" fill="#eef1f8" opacity="0">gheață → apă: tot H₂O</text>
  <text id="ch" x="390" y="36" text-anchor="middle" fill="#ff3d9a" font-weight="800" font-size="20" opacity="0">fenomen chimic</text>
  <rect id="paper" x="345" y="90" width="90" height="130" fill="#f4f1e6"/>
  <g id="fire" opacity="0"><g class="fl"><path d="M390 130 c30 30 30 70 0 90 c-30 -20 -30 -60 0 -90z" fill="#ff9f43"/><path d="M390 165 c14 18 14 40 0 55 c-14 -15 -14 -37 0 -55z" fill="#ffd23f"/></g></g>
  <ellipse id="ash" cx="390" cy="228" rx="60" ry="8" fill="#3b4150" opacity="0"/>
  <text id="chT" x="390" y="275" text-anchor="middle" fill="#eef1f8" opacity="0">hârtie → cenușă, CO₂, apă</text>`;
mountSteps($('#heroPh').parentElement, {
  steps: [
    ['Două schimbări', 'În stânga, un cub de gheață. În dreapta, o foaie de hârtie. Le schimbăm pe amândouă cu căldură.'],
    ['Gheața se topește', 'Gheața se face apă lichidă. Arată altfel, dar particulele sunt aceleași: H₂O.'],
    ['Fenomen fizic', 'Substanța a rămas aceeași, doar starea s-a schimbat. Apa poate îngheța din nou: e un fenomen fizic.'],
    ['Hârtia arde', 'Hârtia ia foc. Flacăra o consumă și rămâne doar puțină cenușă.'],
    ['Fenomen chimic', 'Din hârtie au apărut substanțe noi: cenușă, dioxid de carbon și apă. Cenușa nu mai devine hârtie: e un fenomen chimic.'],
  ],
  build(tl) {
    tl.addLabel('s0').to({}, { duration: .8 })
      .addLabel('s1').to('#ice', { scaleX: .25, scaleY: .1, transformOrigin: '50% 100%', duration: 1.8, ease: 'power1.inOut' }, 's1')
      .to('#pud', { attr: { rx: 90, ry: 14 }, duration: 1.8, ease: 'power1.inOut' }, 's1')
      .addLabel('s2', '+=.3').to('#fz, #fzT', { opacity: 1, duration: .5 }, 's2')
      .addLabel('s3', '+=.6').to('#fire', { opacity: 1, duration: .3 }, 's3')
      .to('#paper', { scaleY: .08, transformOrigin: '50% 100%', attr: { fill: '#3b4150' }, duration: 2, ease: 'power1.in' }, 's3+=.2')
      .to('#ash', { opacity: 1, duration: .6 }, 's3+=1.4').to('#fire', { opacity: 0, duration: .4 }, 's3+=1.9')
      .addLabel('s4', '+=.3').to('#ch, #chT', { opacity: 1, duration: .5 }, 's4')
      .addLabel('s5', '+=.6');
  },
  final() {
    $('#ice').setAttribute('transform', 'matrix(.25 0 0 .1 97.5 198)'); // scalat față de mijlocul bazei (130, 220)
    $('#pud').setAttribute('rx', 90); $('#pud').setAttribute('ry', 14); $('#paper').setAttribute('transform', 'matrix(1 0 0 .08 0 202.4)'); $('#paper').setAttribute('fill', '#3b4150');
    ['fz', 'fzT', 'ash', 'ch', 'chT'].forEach(id => $('#' + id).setAttribute('opacity', 1));
  },
});

/* ---------- Simulator de particule ---------- */
const cv = $('#sim'), cx = cv.getContext('2d'), N = 64, P = [];
for (let i = 0; i < N; i++) { const gx = i % 8, gy = Math.floor(i / 8); P.push({ hx: 170 + gx * 30, hy: 150 + gy * 28, x: 170 + gx * 30, y: 150 + gy * 28, vx: 0, vy: 0 }); }
let T = 20;
function state(t) { return t < 0 ? 'solidă (gheață)' : t < 100 ? 'lichidă' : 'gazoasă (vapori)'; }
function desc(t) { return t < 0 ? 'particulele vibrează pe loc, în rânduri ordonate' : t < 100 ? 'particulele alunecă unele pe lângă altele, stau aproape' : 'particulele zboară libere și ocupă tot vasul'; }
function step() {
  const speed = .3 + Math.max(0, T + 30) / 160 * 3;
  P.forEach(p => {
    if (T < 0) { p.x += (p.hx - p.x) * .2 + (Math.random() - .5) * speed; p.y += (p.hy - p.y) * .2 + (Math.random() - .5) * speed; return; }
    p.vx += (Math.random() - .5) * speed * .6; p.vy += (Math.random() - .5) * speed * .6 + (T < 100 ? .35 : 0);
    const max = T < 100 ? 2.2 : 6; p.vx = Math.max(-max, Math.min(max, p.vx)); p.vy = Math.max(-max, Math.min(max, p.vy));
    p.x += p.vx; p.y += p.vy;
    const top = T < 100 ? 190 : 20;
    if (p.x < 20 || p.x > 540) { p.vx *= -1; p.x = Math.max(20, Math.min(540, p.x)); }
    if (p.y < top || p.y > 360) { p.vy *= -.6; p.y = Math.max(top, Math.min(360, p.y)); }
  });
  if (T < 100 && T >= 0) for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { // lichid: se împing ușor, ca să nu se suprapună
    const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    if (d < 22 && d > 0) { const f = (22 - d) / d * .5; a.x -= dx * f; a.y -= dy * f; b.x += dx * f; b.y += dy * f; }
  }
}
function draw() {
  cx.clearRect(0, 0, 560, 380);
  cx.strokeStyle = '#2a3658'; cx.lineWidth = 3; cx.strokeRect(10, 10, 540, 360);
  P.forEach(p => { cx.beginPath(); cx.arc(p.x, p.y, 10, 0, 7); cx.fillStyle = T < 0 ? '#cfe8ff' : T < 100 ? '#5ad1ff' : '#9be7ff'; cx.fill(); });
}
function loop() { step(); draw(); if (!reduce) requestAnimationFrame(loop); }
$('#temp').oninput = e => {
  T = +e.target.value; $('#tVal').textContent = `${T} °C`; $('#tState').textContent = 'starea: ' + state(T); $('#tDesc').textContent = desc(T);
  if (reduce) { for (let k = 0; k < 60; k++) step(); draw(); }
};
$('#temp').dispatchEvent(new Event('input')); loop();

/* ---------- Triunghiul transformărilor ---------- */
const NODES = { s: [220, 60, 'SOLID', '#cfe8ff'], l: [70, 320, 'LICHID', '#5ad1ff'], g: [370, 320, 'GAZ', '#9be7ff'] };
const ARR = [
  ['s', 'l', 'topire', 'Solid → lichid, prin încălzire. Gheața se topește la 0 °C.'], ['l', 's', 'solidificare', 'Lichid → solid, prin răcire. Apa îngheață în congelator.'],
  ['l', 'g', 'vaporizare', 'Lichid → gaz. Apa fierbe sau se evaporă de pe rufele întinse.'], ['g', 'l', 'condensare', 'Gaz → lichid. Aburul se face picături pe oglinda rece din baie.'],
  ['s', 'g', 'sublimare', 'Solid → direct gaz. Iodul și „gheața carbonică” (CO₂ solid) fac asta.'], ['g', 's', 'desublimare', 'Gaz → direct solid. Așa se formează bruma pe iarbă.'],
];
function arrow([a, b, name, txt], i) {
  const [x1, y1] = NODES[a], [x2, y2] = NODES[b], dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), nx = -dy / d * 16 * (i % 2 ? -1 : 1), ny = dx / d * 16 * (i % 2 ? -1 : 1);
  const sx = x1 + dx * .22 + nx, sy = y1 + dy * .22 + ny, ex = x1 + dx * .78 + nx, ey = y1 + dy * .78 + ny;
  const lx = (sx + ex) / 2 + nx * 2.2, ly = (sy + ey) / 2 + ny * 2.2;
  return `<g class="arr" tabindex="0" role="button" data-i="${i}" style="cursor:pointer"><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="transparent" stroke-width="26"/><line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="#ffd23f" stroke-width="3" marker-end="url(#ah)"/>
    <text x="${lx}" y="${ly + 5}" text-anchor="middle" fill="#ffd23f" font-weight="800" font-size="15">${name}</text></g>`;
}
$('#cycle').innerHTML = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#ffd23f"/></marker></defs>
  ${ARR.map(arrow).join('')}${Object.values(NODES).map(([x, y, n, c]) => `<circle cx="${x}" cy="${y}" r="44" fill="#121a2e" stroke="${c}" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" fill="${c}" font-weight="800">${n}</text>`).join('')}`;
document.querySelectorAll('#cycle .arr').forEach(g => { const go = () => { const a = ARR[+g.dataset.i]; $('#cycTxt').innerHTML = `<b>${a[2][0].toUpperCase() + a[2].slice(1)}</b>: ${a[3]} Fenomen fizic.`;
  document.querySelectorAll('#cycle .arr').forEach(x => x.style.opacity = x === g ? 1 : .45); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter') go(); }; });

/* ---------- Semnele reacției ---------- */
const SIGNS = [
  ['Se degajă un gaz', 'bule care nu vin din fierbere', '<circle cx="30" cy="60" r="5"/><circle cx="44" cy="44" r="7"/><circle cx="34" cy="24" r="4"/>', '#5ad1ff'],
  ['Apare o culoare nouă', 'cuiul ruginit devine roșcat', '<rect x="14" y="30" width="22" height="40" rx="4" fill="#a9b4c9"/><rect x="44" y="30" width="22" height="40" rx="4" fill="#c2652a"/>', '#ff9f43'],
  ['Se formează un precipitat', 'un solid tulbure apare în lichid', '<path d="M14 20 h52 l-4 56 h-44z" fill="none" stroke="#cfe8ff" stroke-width="3"/><path d="M19 60 h42 l-1 16 h-40z" fill="#eef1f8"/>', '#eef1f8'],
  ['Se degajă căldură sau lumină', 'arderea, artificiile', '<path d="M40 14 c18 20 16 44 0 58 c-16 -14 -18 -38 0 -58z" fill="#ff9f43"/><path d="M40 40 c8 10 8 22 0 32 c-8 -10 -8 -22 0 -32z" fill="#ffd23f"/>', '#ff9f43'],
  ['Apare un miros nou', 'oul stricat, pâinea coaptă', '<path d="M20 70 c0 -20 20 -20 20 -40 M40 70 c0 -20 20 -20 20 -40" fill="none" stroke="#c6ff3d" stroke-width="4" stroke-linecap="round"/>', '#c6ff3d'],
];
$('#signs').innerHTML = SIGNS.map(([t, e, svg, c]) => `<div class="case sign"><svg viewBox="0 0 80 84" width="64" fill="${c}" aria-hidden="true">${svg}</svg><b>${t}</b><span>${e}</span></div>`).join('');

/* ---------- Experimentul: balonul se umflă la fiecare pas ---------- */
function exp(k) {
  const r = [16, 16, 52, 52][k] ?? 16, foam = k >= 2;
  $('#exp').innerHTML = `<path d="M120 300 h80 v-150 l-20 -30 v-30 h-40 v30 l-20 30z" fill="rgb(90 209 255 / .06)" stroke="#cfe8ff" stroke-width="3"/>
    <path d="M123 297 h74 v-${foam ? 140 : 70} h-74z" fill="${foam ? '#f4f1e6' : '#ffd23f'}" opacity="${foam ? .8 : .35}"/>
    <ellipse cx="160" cy="${86 - r}" rx="${r * .9}" ry="${r}" fill="#ff3d9a" opacity=".9" style="transition:all .8s"/>
    ${k >= 1 ? '<circle cx="160" cy="120" r="5" fill="#eef1f8"/><circle cx="150" cy="140" r="4" fill="#eef1f8"/>' : ''}
    <text x="160" y="316" text-anchor="middle" fill="#a7b1c9" font-size="14">${foam ? 'CO₂ umflă balonul' : 'oțet'}</text>`;
}
exp(0);
const expBtn = $('#expSteps button'); let ek = 0; expBtn.addEventListener('click', () => exp(++ek));

mountSort($('#sortPh'), {
  bins: [['f', 'Fenomen fizic'], ['c', 'Fenomen chimic']],
  items: [['topirea ciocolatei', 'f', 'Ciocolata topită e tot ciocolată.'], ['arderea lumânării', 'c', 'Apar CO₂ și vapori de apă.'], ['ruginirea cuiului', 'c', 'Rugina e o substanță nouă.'],
    ['fierberea apei', 'f', 'Vaporii sunt tot apă.'], ['coacerea pâinii', 'c', 'Aluatul se transformă în alte substanțe.'], ['spargerea unui pahar', 'f', 'Cioburile sunt tot sticlă.'],
    ['putrezirea unui măr', 'c', 'Microorganismele produc substanțe noi.'], ['dizolvarea zahărului', 'f', 'Prin evaporare îl recuperezi.'], ['formarea brumei', 'f', 'Vaporii de apă devin gheață.'],
    ['acrirea laptelui', 'c', 'Apare acid lactic.'], ['tăierea lemnului', 'f', 'Așchiile sunt tot lemn.'], ['digestia', 'c', 'Hrana e descompusă în alte substanțe.']],
});

mountQuest($('#quest'), 'fenomene', () => pickQuestions(BANK.fenomene, 7));
