import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { shellsSVG, COL } from './draw.js';
import { gcd, sub } from './elements.js';
initPage();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';

/* ---------- Hero: transferul electronului ---------- */
const tr = $('#xfer');
function playTransfer() {
  const R = [30, 52, 74];
  tr.innerHTML = `<g id="na" transform="translate(150,170)"><circle r="16" fill="${COL.p}"/>${shellsSVG([2, 8, 1], { R, spin: false })}<text y="118" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="22" id="naT">Na</text></g>
    <g id="cl" transform="translate(440,170)"><circle r="18" fill="${COL.p}"/>${shellsSVG([2, 8, 7], { R, spin: false })}<text y="118" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="22" id="clT">Cl</text></g>`;
  // electronul singuratic al sodiului e sus pe stratul M
  const e = document.createElementNS(NS, 'circle'); e.setAttribute('r', 8); e.setAttribute('fill', COL.acc); e.setAttribute('cx', 150); e.setAttribute('cy', 96); tr.append(e);
  tr.querySelector('#na g:last-of-type circle')?.setAttribute('opacity', 0);
  if (reduce) { e.setAttribute('cx', 366); e.setAttribute('cy', 170); $('#naT', tr).textContent = 'Na⁺'; $('#clT', tr).textContent = 'Cl⁻'; return; }
  e.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(108px,-40px)', offset: .5 }, { transform: 'translate(216px,74px)' }], { duration: 1600, delay: 500, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' })
    .onfinish = () => {
      $('#naT', tr).textContent = 'Na⁺'; $('#clT', tr).textContent = 'Cl⁻';
      tr.querySelector('#na').animate([{ transform: 'translate(150px,170px)' }, { transform: 'translate(200px,170px)' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
      tr.querySelector('#cl').animate([{ transform: 'translate(440px,170px)' }, { transform: 'translate(400px,170px)' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
      e.animate([{ transform: 'translate(216px,74px)' }, { transform: 'translate(176px,74px)' }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
    };
}
playTransfer(); $('#replay').onclick = playTransfer;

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
