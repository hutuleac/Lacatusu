import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { shellsSVG, COL } from './draw.js';
import { gcd, sub } from './elements.js';
initPage();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero: transferul electronului (pilot GSAP) ---------- */
// Cronologie în 5 pași cu nume; copilul o poate rula, opri la un pas sau derula cu glisorul.
const tr = $('#xfer'), cap = $('#xCap'), scrub = $('#xScrub'), stepsEl = $('#xSteps');
const R = [30, 52, 74];
const ring = (r, cls = '') => `<circle class="${cls}" r="${r}" fill="none" stroke="${COL.acc}" stroke-opacity=".3" stroke-dasharray="4 6"/>`;
const dots = (r, n, slots = n, skip = -1) => Array.from({ length: slots }, (_, i) => i === skip ? '' : (a => `<circle cx="${(r * Math.cos(a)).toFixed(1)}" cy="${(r * Math.sin(a)).toFixed(1)}" r="7" fill="${COL.e}"/>`)(i / slots * Math.PI * 2 - Math.PI / 2)).join('');
const label = (id, txt, plain) => `<text id="${id}" y="118" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="22"${plain ? '' : ' opacity="0"'}>${txt}</text>`;
tr.innerHTML = `
  <g id="na" transform="translate(150,170)"><circle r="16" fill="${COL.p}"/>${ring(R[0])}${dots(R[0], 2)}${ring(R[1])}${dots(R[1], 8)}
    <g id="naOut">${ring(R[2], 'orb')}</g>${label('naT', 'Na', 1)}${label('naI', 'Na⁺')}
    <text id="naQ" x="34" y="-34" text-anchor="middle" fill="${COL.p}" font-weight="800" font-size="30" opacity="0">+</text></g>
  <g id="cl" transform="translate(440,170)"><circle r="18" fill="${COL.p}"/>${ring(R[0])}${dots(R[0], 2)}${ring(R[1])}${dots(R[1], 8)}
    ${ring(R[2], 'orb')}${dots(R[2], 7, 8, 6)}<circle id="hole" cx="-74" cy="0" r="9" fill="none" stroke="${COL.e}" stroke-width="2" stroke-dasharray="3 3" opacity="0"/>
    ${label('clT', 'Cl', 1)}${label('clI', 'Cl⁻')}
    <text id="clQ" x="34" y="-34" text-anchor="middle" fill="${COL.acc}" font-weight="800" font-size="34" opacity="0">−</text></g>
  <g id="pull" opacity="0" stroke="#eef1f8" stroke-width="2"><path d="M256 170h22M298 170h22"/><path d="M272 164l6 6-6 6M304 164l-6 6 6 6" fill="none"/>
    <text x="300" y="318" text-anchor="middle" fill="#eef1f8" stroke="none" font-weight="800" font-size="26">NaCl</text></g>
  <circle id="ex" cx="150" cy="96" r="8" fill="${COL.e}"/>`;

const STEPS = [
  ['Sodiul', 'Sodiul are un singur electron pe ultimul strat. Îl dă ușor.'],
  ['Clorul', 'Clorul are 7 electroni pe ultimul strat. Îi lipsește unul ca să ajungă la 8.'],
  ['Transferul', 'Electronul sare de la sodiu la clor.'],
  ['Ionii', 'Sodiul rămâne cu un proton în plus: Na⁺. Clorul are un electron în plus: Cl⁻.'],
  ['Atracția', 'Sarcinile opuse se atrag. Așa se formează clorura de sodiu, NaCl.'],
];
stepsEl.innerHTML = STEPS.map(([t], i) => `<button data-s="${i}">${i + 1}. ${t}</button>`).join('');
const stepBtns = $$('button', stepsEl);
function showStep(i) {
  if (cap.dataset.s === String(i)) return;
  cap.dataset.s = i; cap.textContent = STEPS[i][1];
  stepBtns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
}
showStep(0);

import('gsap').then(({ gsap }) => {
  const q = s => tr.querySelector(s), orbNa = q('#naOut .orb'), orbCl = q('#cl .orb');
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out', duration: .6 },
    onUpdate() { scrub.value = Math.round(tl.progress() * 1000); let i = STEPS.length - 1; while (i > 0 && tl.time() < tl.labels['s' + i]) i--; showStep(i); } });
  tl.addLabel('s0')
    .to(orbNa, { attr: { stroke: COL.e, 'stroke-opacity': .9 } })
    .to('#ex', { scale: 1.5, transformOrigin: '50% 50%', yoyo: true, repeat: 3, duration: .3 }, '<')
    .addLabel('s1', '+=.4')
    .to(orbCl, { attr: { stroke: COL.e, 'stroke-opacity': .9 } }, 's1')
    .to('#hole', { opacity: 1, scale: 1.3, transformOrigin: '50% 50%', yoyo: true, repeat: 3, duration: .3 }, '<')
    .addLabel('s2', '+=.4')
    .to('#ex', { keyframes: [{ x: 108, y: -40 }, { x: 216, y: 74 }], duration: 1.6, ease: 'power1.inOut' }, 's2')
    .to('#hole', { opacity: 0, duration: .2 })
    .addLabel('s3', '+=.3')
    .to('#naOut', { opacity: 0, scale: .6, transformOrigin: '50% 50%' }, 's3')
    .to(['#naT', '#clT'], { opacity: 0, duration: .3 }, 's3')
    .to(['#naI', '#clI'], { opacity: 1, duration: .3 }, '<.2')
    .to(['#naQ', '#clQ'], { opacity: 1, scale: 1, startAt: { scale: 0 }, transformOrigin: '50% 50%', ease: 'back.out(3)' }, '<')
    .to([orbCl], { attr: { stroke: COL.acc, 'stroke-opacity': .3 } }, '<')
    .addLabel('s4', '+=.4')
    .to('#na', { x: 200, duration: 1, ease: 'expo.out' }, 's4')
    .to('#cl', { x: 400, duration: 1, ease: 'expo.out' }, 's4')
    .to('#ex', { x: 176, duration: 1, ease: 'expo.out' }, 's4')
    .to('#pull', { opacity: 1 }, '<.4')
    .addLabel('s5');
  gsap.set('#na', { x: 150, y: 170 }); gsap.set('#cl', { x: 440, y: 170 });
  // fără mișcare: fiecare pas sare direct la starea lui finală
  const go = i => reduce ? tl.seek(tl.labels['s' + (i + 1)] - .001, false) : tl.tweenFromTo(tl.labels['s' + i], tl.labels['s' + (i + 1)] - .001);
  stepBtns.forEach((b, i) => b.onclick = () => go(i));
  scrub.oninput = () => { tl.pause(); tl.progress(scrub.value / 1000); };
  $('#replay').onclick = () => reduce ? tl.seek(tl.duration(), false) : tl.restart();
  if (reduce) tl.progress(1); else tl.play();
}).catch(() => {
  // GSAP nu s-a încărcat: arăt starea finală, fără controale
  ['#naOut', '#naT', '#clT', '#hole'].forEach(s => tr.querySelector(s).style.display = 'none');
  ['#naI', '#clI', '#naQ', '#clQ', '#pull'].forEach(s => tr.querySelector(s).setAttribute('opacity', 1));
  tr.querySelector('#na').setAttribute('transform', 'translate(200,170)'); tr.querySelector('#cl').setAttribute('transform', 'translate(400,170)');
  tr.querySelector('#ex').setAttribute('cx', 326); tr.querySelector('#ex').setAttribute('cy', 170);
  stepsEl.hidden = scrub.hidden = true; $('#replay').hidden = true; showStep(4);
});

/* ---------- Circuitul cu bec ---------- */
const MED = {
  solid: ['sare solidă', false, false, 'Ionii există, dar stau pe loc în cristal. <b>Becul nu se aprinde.</b>'],
  melt: ['sare topită', true, true, 'Încălzită până se topește (801 °C), sarea are ionii liberi. <b>Becul se aprinde.</b>'],
  brine: ['saramură', true, true, 'Ionii se desprind din cristal și plutesc în apă. Na⁺ merge la catod, Cl⁻ la anod. <b>Becul se aprinde.</b>'],
  water: ['apă distilată', false, false, 'Aproape nu are ioni. <b>Becul nu se aprinde.</b>'],
};
let med = 'brine'; const cell = $('#cell');
for (const k in MED) { const b = document.createElement('button'); b.textContent = MED[k][0]; b.onclick = () => { med = k; drawCell(); }; b.dataset.k = k; $('#medium').append(b); }
function drawCell() {
  const [, ions, lit, txt] = MED[med];
  $$('#medium button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === med));
  const liquid = med === 'solid' ? '' : `<rect x="72" y="200" width="296" height="146" rx="8" fill="${med === 'melt' ? '#5a2a1e' : '#1d3b5c'}" opacity=".8"/>`;
  const crystal = med === 'solid' ? Array.from({ length: 20 }, (_, i) => `<rect x="${150 + (i % 5) * 28}" y="${276 + Math.floor(i / 5) * 18}" width="16" height="16" rx="3" fill="${(i + Math.floor(i / 5)) % 2 ? '#b48cff' : '#4ade9b'}"/>`).join('') : '';
  let ionsSvg = '';
  if (ions) for (let i = 0; i < 12; i++) {
    const pos = i % 2 === 0, x = 110 + (i * 53) % 220, y = 228 + (i * 37) % 100;
    ionsSvg += `<g class="ion" style="--dx:${Math.round(((pos ? 128 : 312) - x) * .85)}px;animation-delay:${-i * .4}s"><circle cx="${x}" cy="${y}" r="10" fill="${pos ? '#b48cff' : '#4ade9b'}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">${pos ? '+' : '−'}</text></g>`;
  }
  cell.innerHTML = `<style>.ion{animation:drift 2.4s ease-in-out infinite alternate}@keyframes drift{to{transform:translateX(var(--dx))}}@media (prefers-reduced-motion:reduce){.ion{animation:none}}</style>
    <path d="M70 150 V350 a8 8 0 0 0 8 8 H362 a8 8 0 0 0 8 -8 V150" fill="none" stroke="#a7b1c9" stroke-width="3"/>${liquid}${crystal}${ionsSvg}
    <rect x="96" y="120" width="14" height="200" rx="3" fill="#3b4150"/><rect x="330" y="120" width="14" height="200" rx="3" fill="#3b4150"/>
    <text x="103" y="112" text-anchor="middle" fill="#eef1f8" font-weight="800">− catod</text><text x="337" y="112" text-anchor="middle" fill="#eef1f8" font-weight="800">anod +</text>
    <path d="M103 90 V40 H180 M260 40 H337 V90" fill="none" stroke="#a7b1c9" stroke-width="3"/>
    <circle cx="220" cy="40" r="26" fill="${lit ? COL.e : '#2a3658'}" ${lit ? 'filter="url(#glow)"' : ''}/><path d="M208 52 L214 34 L220 46 L226 34 L232 52" fill="none" stroke="${lit ? '#7a5a00' : '#7d88a6'}" stroke-width="2"/>
    <defs><filter id="glow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  $('#cellTxt').innerHTML = txt;
}
drawCell();

/* ---------- Cristalul 3D ---------- */
let crystal;
import('./crystal3d.js').then(m => {
  crystal = m.mountCrystal($('#crystal'), { onPick: (na, k) => { $('#cTxt').innerHTML = `Ai ales un ion <b>${na ? 'Na⁺' : 'Cl⁻'}</b>. Îl ating <b>${k}</b> ioni ${na ? 'Cl⁻' : 'Na⁺'}${k === 6 ? ': sus, jos, stânga, dreapta, față, spate' : ' (e la margine; în interior ar fi 6)'}.`; } });
}).catch(() => { $('#crystal .hint').textContent = 'Modelul 3D nu s-a putut încărca pe acest dispozitiv.'; });
$$('#cMode button').forEach(b => b.onclick = () => { $$('#cMode button').forEach(x => x.setAttribute('aria-pressed', x === b)); crystal?.setCompact(b.dataset.c === '1'); });
$$('#cN button').forEach(b => b.onclick = () => { $$('#cN button').forEach(x => x.setAttribute('aria-pressed', x === b)); crystal?.setN(+b.dataset.n); });

/* ---------- Constructorul de cristale ---------- */
const CAT = [['Na', 1], ['Mg', 2], ['Ca', 2], ['Al', 3]], AN = [['Cl', 1], ['O', 2], ['S', 2]];
const NAMES = { Na: 'sodiu', Mg: 'magneziu', Ca: 'calciu', Al: 'aluminiu', Cl: 'clorură', O: 'oxid', S: 'sulfură' };
const st = { cat: 0, an: 0, c: 1, a: 1 };
const q = (s, z, sign) => `${s}${z > 1 ? '⁰¹²³'[z] : ''}${sign}`;
[[CAT, '#catSeg', 'cat', '⁺'], [AN, '#anSeg', 'an', '⁻']].forEach(([arr, id, key, sg]) => arr.forEach(([s, z], i) => {
  const b = document.createElement('button'); b.textContent = q(s, z, sg); b.onclick = () => { st[key] = i; st.c = st.a = 1; build(); }; $(id).append(b);
}));
$$('[data-k]').forEach(b => b.onclick = () => { const [k, d] = b.dataset.k.split(','); st[k] = Math.max(1, Math.min(4, st[k] + +d)); build(); });
function build() {
  const [cs, cz] = CAT[st.cat], [as, az] = AN[st.an];
  $$('#catSeg button').forEach((b, i) => b.setAttribute('aria-pressed', i === st.cat)); $$('#anSeg button').forEach((b, i) => b.setAttribute('aria-pressed', i === st.an));
  $('#catLbl').textContent = q(cs, cz, '⁺'); $('#anLbl').textContent = q(as, az, '⁻'); $('#catN').value = st.c; $('#anN').value = st.a;
  const tot = st.c * cz - st.a * az;
  let svg = '';
  for (let i = 0; i < st.c; i++) svg += `<g transform="translate(${60 + i * 80},70)"><circle r="${22 + cz * 4}" fill="#b48cff"/><text y="7" text-anchor="middle" font-weight="800" font-size="18" fill="#0b1020">${q(cs, cz, '+')}</text></g>`;
  for (let i = 0; i < st.a; i++) svg += `<g transform="translate(${60 + i * 80},170)"><circle r="${30 + az * 3}" fill="#4ade9b"/><text y="7" text-anchor="middle" font-weight="800" font-size="18" fill="#0b1020">${q(as, az, '−')}</text></g>`;
  $('#ionBox').innerHTML = svg;
  if (tot === 0) {
    const g = gcd(st.c, st.a), f = cs + sub(st.c / g) + as + sub(st.a / g);
    $('#ionF').textContent = f; $('#ionF').style.color = 'var(--ok)';
    $('#ionT').innerHTML = `<b>${NAMES[as]} de ${NAMES[cs]}</b><br><span class="mute">+${st.c * cz} și −${st.a * az}: neutru ✓ Raport ${st.c / g} : ${st.a / g}${g > 1 ? ' (simplificat)' : ''}.</span>`;
  } else {
    $('#ionF').textContent = (tot > 0 ? '+' : '−') + Math.abs(tot); $('#ionF').style.color = 'var(--e)';
    $('#ionT').innerHTML = `<span class="mute">Sarcina totală nu e zero. Adaugă ioni ${tot > 0 ? 'negativi' : 'pozitivi'}.</span>`;
  }
}
build();

mountQuest($('#quest'), 'compusii-ionici', () => pickQuestions(BANK['compusii-ionici'], 7));
