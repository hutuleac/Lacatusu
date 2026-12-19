import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { parseNum } from '../common.js';
import { mountGlande } from './glande3d.js';
import { puls } from './glande.js';
const quest = lesson('suprarenalele');

/* ---------- Antet: ursul ---------- */
{
  const S = [
    ['uOc', 'ochii văd ursul', '#a9b4c9', '<circle cx="70" cy="90" r="22" fill="#e9e4da"/><circle cx="70" cy="90" r="9" fill="#0b1020"/><path d="M110 70 q14 -16 28 0 q14 -16 28 0 v40 h-56z" fill="#8a5a3c"/><text x="138" y="130" text-anchor="middle" font-size="12" fill="#a9b4c9">ursul</text>'],
    ['uNe', 'nervii dau alarma', '#5ad1ff', '<path d="M90 110 C130 160 160 180 196 200" stroke="#5ad1ff" stroke-width="4" fill="none" stroke-dasharray="6 6"/>'],
    ['uSr', 'suprarenalele: adrenalină', '#ffd23f', '<ellipse cx="220" cy="236" rx="18" ry="28" fill="#ff8f84"/><path d="M206 214 L220 194 L234 214z" fill="#ffd23f"/>' + [0, 1, 2, 3].map(i => `<circle class="uAd" cx="${244 + i * 16}" cy="${200 - i * 10}" r="5" fill="#ffd23f"/>`).join('')],
    ['uIn', 'inima și mușchii se pregătesc', '#ff6b5e', '<path id="uHeart" d="M330 120 c-20 -24 -48 4 0 34 c48 -30 20 -58 0 -34z" fill="#ff6b5e"/><rect x="300" y="180" width="60" height="18" rx="9" fill="#3ddc84"/><text x="330" y="216" text-anchor="middle" font-size="12" fill="#a9b4c9">mușchi</text>'],
  ];
  $('#heroSr').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 30)).join('');
  mountSteps($('#heroSr').parentElement, {
    steps: [
      ['Pericol', 'Ochii văd ursul; creierul recunoaște pericolul în mai puțin de o secundă.'],
      ['Nervii', 'Pe nervi, ordinul ajunge repede la medulara suprarenalelor.'],
      ['Adrenalina', 'Suprarenalele varsă adrenalină în sânge.'],
      ['Gata de fugă', 'Inima bate mai repede, respirația se grăbește, mușchii primesc glucoză și oxigen.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.fromTo('.uAd', { x: -24, y: 24 }, { x: 0, y: 0, duration: .7, stagger: .08 }, 's2');
      tl.fromTo('#uHeart', { scale: 1 }, { scale: 1.15, transformOrigin: '50% 50%', duration: .25, yoyo: true, repeat: 3 }, 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountGlande('gl3d', 'glParts', 'glTxt', 'Glandele suprarenale');

/* ---------- Laborator: ursul ---------- */
{
  // [liniște, alarmă]
  const V = { puls: [75, 120], resp: [15, 30], pup: [6, 14], gluc: [.35, .9] };
  const draw = () => {
    const k = +$('#uMod [aria-pressed=true]').dataset.v, g = x => V[x][k];
    const box = (x, t, inner, val) => `<rect x="${x}" y="20" width="88" height="200" rx="14" fill="#1b2747"/>${inner}<text x="${x + 44}" y="200" text-anchor="middle" font-size="15" font-weight="800" fill="#e9e4da">${val}</text><text x="${x + 44}" y="245" text-anchor="middle" font-size="12" fill="#a9b4c9">${t}</text>`;
    $('#uLab').innerHTML =
      box(8, 'puls/min', `<path d="M52 ${88 - k * 8} c-${20 + k * 6} -${24 + k * 6} -${48 + k * 10} 4 0 ${34 + k * 8} c${48 + k * 10} -${30 + k * 8} ${20 + k * 6} -${58 + k * 10} 0 -${34 + k * 8}z" fill="#ff6b5e"/>`, g('puls')) +
      box(106, 'respirații/min', `<ellipse cx="136" cy="100" rx="${14 + k * 6}" ry="${30 + k * 10}" fill="#9fdcff" opacity=".7"/><ellipse cx="164" cy="100" rx="${14 + k * 6}" ry="${30 + k * 10}" fill="#9fdcff" opacity=".7"/>`, g('resp')) +
      box(204, 'pupila', `<circle cx="248" cy="100" r="34" fill="#5ad1ff"/><circle cx="248" cy="100" r="${g('pup') * 1.6}" fill="#0b1020"/>`, k ? 'dilatată' : 'normală') +
      box(302, 'glucoză', `<rect x="330" y="40" width="32" height="130" rx="8" fill="#2a3557"/><rect x="330" y="${170 - 130 * g('gluc')}" width="32" height="${130 * g('gluc')}" rx="8" fill="#3ddc84"/>`, k ? 'multă' : 'puțină');
    $('#uTxt').innerHTML = k ? '<b>Adrenalină în sânge.</b> Inima bate mai repede, respiri mai des, pupilele se lărgesc, ficatul eliberează glucoză pentru mușchi. Pielea se poate albi: sângele merge spre mușchi.' : '<b>Repaus.</b> Pulsul și respirația au valori obișnuite.';
  };
  seg('uMod', draw); draw();
}

/* ---------- Pulsul tău ---------- */
{
  const go = () => {
    const n = parseNum($('#pIn').value), out = $('#pOut');
    if (!Number.isInteger(n) || n < 5 || n > 60) { out.className = 'fb no'; out.textContent = 'Scrie un număr întreg de bătăi, de exemplu 19.'; return; }
    out.className = 'fb ok';
    out.textContent = `${n} · 4 = ${puls(n)} bătăi pe minut. De la 10 ani în sus, în repaus, pulsul obișnuit e între 60 și 100. După ce alergi, e mai mare.`;
  };
  $('#pGo').onclick = go;
  $('#pIn').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
}

quest();
