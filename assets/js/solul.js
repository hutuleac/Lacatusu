import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { mountSort } from './sort.js';
import { mountSteps } from './steps.js';
initPage();

/* ---------- Profilul ---------- */
const LAY = [
  ['O', 'Litiera', 'Frunze, crenguțe și resturi proaspete de plante, încă nedescompuse.', '#6b8f3a', 18],
  ['A', 'Stratul de humus', 'Negru și fertil: minerale amestecate cu humus. Aici cresc cele mai multe rădăcini și trăiesc râmele.', '#3a2a1e', 70],
  ['B', 'Subsolul', 'Mai deschis la culoare, cu argilă și săruri spălate de ploaie din stratul de sus.', '#8a5a3b', 80],
  ['C', 'Roca mărunțită', 'Bucăți de rocă sparte de îngheț, apă și rădăcini. Din ea se formează încet solul.', '#a3896a', 70],
  ['R', 'Roca de bază', 'Roca tare de dedesubt.', '#6e6a66', 60],
];
let y = 30, prof = '<rect x="40" y="10" width="240" height="20" fill="#5ad1ff" opacity=".2"/><path d="M60 30 v-18 M66 22 l-6 -10 l-6 10" stroke="#6b8f3a" stroke-width="4" fill="none"/>';
LAY.forEach(([c, n, , col, h], i) => {
  const rocks = i >= 3 ? Array.from({ length: 8 }, (_, k) => `<ellipse cx="${60 + k * 28}" cy="${y + h / 2 + (k % 2 ? 8 : -8)}" rx="${i === 4 ? 16 : 9}" ry="${i === 4 ? 12 : 6}" fill="#cfc6b8" opacity=".5"/>`).join('') : '';
  prof += `<g class="lay" data-i="${i}" tabindex="0" role="button" style="cursor:pointer"><rect x="40" y="${y}" width="240" height="${h}" fill="${col}"/>${rocks}<text x="292" y="${y + h / 2 + 6}" fill="#eef1f8" font-weight="800">${c}</text></g>`;
  y += h;
});
prof += '<path d="M120 48 q6 40 -6 80 M120 60 q20 20 24 50" stroke="#d9c39a" stroke-width="3" fill="none"/><path d="M180 90 q10 4 16 0 q8 -6 14 0" stroke="#e07a8f" stroke-width="5" fill="none" stroke-linecap="round"/>';
$('#profile').innerHTML = prof;
function lay(i) {
  $('#layTxt').innerHTML = `<b>Orizontul ${LAY[i][0]}: ${LAY[i][1]}.</b> ${LAY[i][2]}`;
  $$('#profile .lay').forEach(g => g.style.opacity = +g.dataset.i === i ? 1 : .55); $$('#layBtns .chip').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
}
LAY.forEach(([c, n], i) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = `${c} · ${n}`; b.onclick = () => lay(i); $('#layBtns').append(b); });
$$('#profile .lay').forEach(g => { g.onclick = () => lay(+g.dataset.i); g.onkeydown = e => { if (e.key === 'Enter') lay(+g.dataset.i); }; });
lay(1);

/* ---------- Compoziția ---------- */
const COMP = [['minerale', 45, '#a3896a', 'Grăunțe de rocă: nisip, mâl, argilă. Dau plantelor săruri minerale.'], ['apă', 25, '#5ad1ff', 'Ține dizolvate sărurile pe care le absorb rădăcinile.'],
  ['aer', 25, '#cfe8ff', 'Umple porii. Rădăcinile, râmele și microbii au nevoie de oxigen.'], ['materie organică', 5, '#3a2a1e', 'Humus, rădăcini, râme, microbi. Puțină, dar face solul fertil.']];
let a0 = -Math.PI / 2;
$('#soilDonut').innerHTML = COMP.map(([n, p, c], i) => { const a1 = a0 + p / 100 * Math.PI * 2, big = p > 50 ? 1 : 0, P = (a, r) => `${160 + r * Math.cos(a)} ${160 + r * Math.sin(a)}`;
  const d = `M${P(a0, 140)} A140 140 0 ${big} 1 ${P(a1 - .01, 140)} L${P(a1 - .01, 78)} A78 78 0 ${big} 0 ${P(a0, 78)}z`; a0 = a1;
  return `<path class="cs" data-i="${i}" d="${d}" fill="${c}" stroke="#0b1020" stroke-width="2" style="cursor:pointer;transform-origin:160px 160px;transition:transform .3s"/>`; }).join('') +
  '<text x="160" y="156" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="24" id="cLab">45%</text><text x="160" y="182" text-anchor="middle" fill="#a7b1c9" font-size="14" id="cSub">minerale</text>';
function comp(i) {
  const c = COMP[i]; $('#compTxt').innerHTML = `<b>${c[0][0].toUpperCase() + c[0].slice(1)}, ~${c[1]}%.</b> ${c[3]}`; $('#cLab').textContent = `~${c[1]}%`; $('#cSub').textContent = c[0];
  $$('.cs').forEach(p => p.style.transform = +p.dataset.i === i ? 'scale(1.06)' : ''); $$('#compBtns .chip').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
}
COMP.forEach(([n], i) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = n; b.onclick = () => comp(i); $('#compBtns').append(b); });
$$('.cs').forEach(p => p.addEventListener('click', () => comp(+p.dataset.i))); comp(0);

/* ---------- Borcanul ---------- */
const BANDS = [['pietriș', '#7d7670', 28, 'cel mai greu: se depune primul, jos'], ['nisip', '#d9b26a', 40, 'grăunțe mijlocii, se depun în câteva minute'], ['mâl', '#a3896a', 30, 'particule fine, se depun în câteva ore'], ['argilă', '#c9a27e', 22, 'cele mai fine, se depun într-o zi sau mai mult']];
function jar(settled) {
  let yb = 312, bands = '';
  if (settled) BANDS.forEach(([n, c, h, t], i) => { yb -= h; bands += `<rect x="62" y="${yb}" width="176" height="${h}" fill="${c}" style="animation:popin .7s ${.6 + i * .9}s both" data-tip="${n}: ${t}"/>`; });
  const murk = settled ? '' : Array.from({ length: 90 }, (_, i) => `<circle cx="${70 + (i * 41) % 160}" cy="${110 + (i * 23) % 200}" r="${2 + i % 4}" fill="${BANDS[i % 4][1]}"/>`).join('');
  $('#jar').innerHTML = `<style>@keyframes shk{25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}</style>
    <g style="transform-origin:150px 200px;${settled === false ? 'animation:shk .25s 4' : ''}"><rect x="90" y="40" width="120" height="30" rx="4" fill="#ff3d9a"/>
    <rect x="60" y="70" width="180" height="246" rx="14" fill="rgb(207 232 255 / .05)" stroke="#cfe8ff" stroke-width="4"/>
    <rect x="62" y="100" width="176" height="214" fill="${settled ? '#5ad1ff' : '#a3896a'}" opacity="${settled ? .25 : .5}" style="transition:all 2s"/>${murk}${bands}
    ${settled ? '<g style="animation:popin .6s 4.4s both" data-tip="humus și resturi de plante: ușoare, plutesc"><ellipse cx="110" cy="104" rx="14" ry="4" fill="#3a2a1e"/><ellipse cx="170" cy="102" rx="10" ry="3" fill="#6b8f3a"/></g>' : ''}</g>`;
}
jar(null);
$('#shake').onclick = () => {
  jar(false); $('#jarTxt').textContent = 'Agiți… totul se amestecă într-o apă tulbure.';
  setTimeout(() => { jar(true); $('#jarTxt').innerHTML = 'Straturile se așază de jos în sus: <b>pietriș, nisip, mâl, argilă</b>. Humusul plutește. Apasă pe straturi ca să afli de ce.'; }, 1200);
};

/* ---------- Apa trece prin sol ---------- */
const SOILS = [['nisip', '#d9b26a', 80, 'trece repede: porii sunt mari'], ['lut', '#8a5a3b', 50, 'ține apa potrivit: cel mai bun pentru grădină'], ['argilă', '#c9a27e', 20, 'trece foarte încet: porii sunt foarte mici']];
function drain(t) {
  $('#drain').innerHTML = SOILS.map(([n, c, out], i) => { const x = 40 + i * 190, v = t ? out : 0;
    return `<path d="M${x} 30 h130 l-50 70 v20 h-30 v-20z" fill="rgb(207 232 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><path d="M${x + 12} 44 h106 l-40 52 h-26z" fill="${c}"/>
      ${t ? [0, 1, 2].map(k => `<circle cx="${x + 65}" cy="130" r="4" fill="#5ad1ff" style="animation:drip ${3 - out / 40}s ${k * .3}s ease-in infinite"/>`).join('') : ''}
      <path d="M${x + 25} 170 h80 v110 h-80z" fill="rgb(207 232 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><rect x="${x + 27}" y="${278 - v}" width="76" height="${v}" fill="#5ad1ff" opacity=".55" style="transition:all 3s ease-out"/>
      <text x="${x + 65}" y="22" text-anchor="middle" fill="#eef1f8" font-weight="800">${n}</text><text x="${x + 140}" y="${280 - v}" fill="#5ad1ff" font-weight="700" font-size="14">${t ? out + ' mL' : ''}</text>`; }).join('') +
    '<style>@keyframes drip{from{transform:translateY(0);opacity:1}to{transform:translateY(40px);opacity:0}}</style>';
}
drain(false); $('#pour').onclick = () => { drain(false); requestAnimationFrame(() => requestAnimationFrame(() => drain(true)));
  $('#drainTxt').innerHTML = 'După 5 minute: <b>nisipul</b> lasă să treacă 80 mL, <b>lutul</b> 50 mL, <b>argila</b> doar 20 mL. Restul apei rămâne în sol. Valorile sunt ilustrative; ordinea e cea reală.'; };

mountSort($('#sortSoil'), {
  bins: [['min', 'Minerală'], ['org', 'Organică'], ['fl', 'Apă sau aer']],
  items: [['nisip', 'min', 'Grăunțe de rocă.'], ['argilă', 'min', 'Particule foarte fine de rocă.'], ['pietriș', 'min', 'Bucăți mari de rocă.'], ['humus', 'org', 'Resturi de plante și animale descompuse.'],
    ['frunze putrezite', 'org', 'Materie organică în descompunere.'], ['râme', 'org', 'Viețuitoare: tot materie organică.'], ['rădăcini', 'org', 'Părți de plante.'],
    ['apa din pori', 'fl', 'Ține dizolvate sărurile minerale.'], ['oxigen din pori', 'fl', 'Îl respiră rădăcinile și râmele.']],
});

mountQuest($('#quest'), 'solul', () => pickQuestions(BANK.solul, 7));

/* ---------- Pas cu pas: cum se formează solul ---------- */
{
  const col = k => LAY.find(l => l[0] === k)[3];
  const frag = Array.from({ length: 16 }, (_, i) => `<rect class="fr" x="${44 + (i % 8) * 30}" y="${150 + Math.floor(i / 8) * 26}" width="24" height="20" rx="5" fill="${col('C')}" opacity="0"/>`).join('');
  const T = (id, y, t, fill = '#eef1f8') => `<text id="${id}" x="300" y="${y}" text-anchor="end" font-size="16" font-weight="800" fill="${fill}" opacity="0">${t}</text>`;
  $('#formSvg').innerHTML = `<rect x="40" y="150" width="240" height="140" fill="${col('R')}"/>
    <g id="cracks" opacity="0" stroke="#0b1020" stroke-width="3" fill="none"><path d="M80 150 l12 40 l-8 30 M160 150 l-6 36 l14 30 M230 150 l10 28 l-12 40"/></g>
    ${frag}<rect id="hB" x="40" y="150" width="240" height="0" fill="${col('B')}"/><rect id="hA" x="40" y="150" width="240" height="0" fill="${col('A')}"/>
    <rect id="hO" x="40" y="150" width="240" height="0" fill="${col('O')}"/>
    <g id="plant" opacity="0" stroke="#6b8f3a" stroke-width="4" fill="none"><path d="M160 150 v-60 M160 110 q-26 -10 -34 -32 M160 100 q24 -8 32 -30"/><path d="M160 150 v40 M160 165 l-18 22 M160 170 l16 20" stroke="#c9a27a" stroke-width="2"/></g>` +
    T('lO', 146, 'O', col('O')) + T('lA', 172, 'A · humus', '#eef1f8') + T('lB', 214, 'B', '#eef1f8') + T('lC', 250, 'C', '#eef1f8');
  mountSteps($('#formSvg').parentElement, {
    steps: [
      ['Roca', 'La început e doar rocă tare. Din ea se va forma solul.'],
      ['Se sparge', 'Înghețul, apa și rădăcinile o crapă. Roca se sparge în bucăți tot mai mici: stratul C.'],
      ['Plantele', 'Pe roca mărunțită cresc plante. Rădăcinile lor intră printre bucăți și le sparg mai departe.'],
      ['Humusul', 'Frunzele și plantele moarte putrezesc. Din resturile lor se face humusul, negru și fertil: stratul A.'],
      ['Solul', 'Ploaia spală săruri și argilă în stratul B. Acum ai un sol întreg. Durează foarte mult: pentru un singur centimetru de sol trec peste 1000 de ani.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#cracks', { opacity: 1, duration: .4 }, 's1').to('#formSvg .fr', { opacity: 1, stagger: .04, duration: .3 }, 's1+=.4')
        .addLabel('s2', '+=.4').to('#plant', { opacity: 1, duration: .6 }, 's2')
        .addLabel('s3', '+=.4').to('#hB', { attr: { y: 120, height: 30 }, duration: .8 }, 's3')
        .to('#hA', { attr: { y: 92, height: 34 }, duration: .8 }, 's3+=.3').to('#plant', { y: -50, duration: .8 }, 's3+=.3')
        .to('#hO', { attr: { y: 84, height: 9 }, duration: .5 }, 's3+=.9').to('#lA', { opacity: 1 }, 's3+=.9')
        .addLabel('s4', '+=.4').to('#lO, #lB, #lC', { opacity: 1, stagger: .15 }, 's4')
        .addLabel('s5', '+=.6');
    },
    final() {
      $('#cracks').setAttribute('opacity', 1); $$('#formSvg .fr').forEach(r => r.setAttribute('opacity', 1)); $('#plant').setAttribute('opacity', 1); $('#plant').setAttribute('transform', 'translate(0 -50)');
      [['hB', 120, 30], ['hA', 92, 34], ['hO', 84, 9]].forEach(([id, y, h]) => { $('#' + id).setAttribute('y', y); $('#' + id).setAttribute('height', h); });
      ['lO', 'lA', 'lB', 'lC'].forEach(id => $('#' + id).setAttribute('opacity', 1));
    },
  });
}
