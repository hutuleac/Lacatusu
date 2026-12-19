import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
const quest = lesson('termoreglarea');

// secțiune prin piele; st: 'frig' | 'normal' | 'cald'
function piele(st) {
  const vas = { frig: 4, normal: 9, cald: 16 }[st], par = st === 'frig' ? -35 : -10, sweat = st === 'cald';
  return `<rect x="20" y="70" width="360" height="40" fill="#ffcfa8"/><rect x="20" y="110" width="360" height="110" fill="#f4b6a0"/>
    <path d="M20 190 C120 190 280 190 380 190" stroke="#ff6b5e" stroke-width="${vas}" fill="none" opacity=".9"/>
    <g transform="rotate(${par} 110 150)"><line x1="110" y1="150" x2="110" y2="30" stroke="#5a3a2a" stroke-width="4"/><ellipse cx="110" cy="154" rx="8" ry="12" fill="#5a3a2a"/></g>
    <line x1="116" y1="140" x2="140" y2="112" stroke="#ff8f84" stroke-width="4"/>
    <path d="M280 200 q-14 -10 0 -20 q14 -10 0 -20 q-14 -10 0 -20 V70" stroke="#5ad1ff" stroke-width="4" fill="none"/>
    ${sweat ? [0, 1, 2].map(i => `<path d="M${268 + i * 12} ${60 - i * 4} q4 8 0 12 q-4 -4 0 -12z" fill="#5ad1ff"/>`).join('') + '<path d="M300 40 q6 -10 0 -20 M316 44 q6 -10 0 -20" stroke="#a9b4c9" stroke-width="2" fill="none"/>' : ''}
    <text x="20" y="245" font-size="12" fill="#a9b4c9">fir de păr · vas de sânge · glandă sudoripară</text>`;
}

/* ---------- Antet ---------- */
{
  const S = [
    ['pNo', 'pielea la cameră', '#a9b4c9', piele('normal')],
    ['pCa', 'la cald: transpirație', '#5ad1ff', piele('cald')],
    ['pFr', 'la frig: vase strâmte, păr ridicat', '#ffd23f', piele('frig')],
    ['pHi', 'comanda: hipotalamusul', '#3ddc84', piele('normal') + '<ellipse cx="316" cy="36" rx="58" ry="22" fill="#3ddc84"/><text x="316" y="41" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">hipotalamus</text>'],
  ];
  $('#heroTe').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 280)).join('');
  mountSteps($('#heroTe').parentElement, {
    steps: [
      ['Cameră', 'Pielea: fire de păr cu mușchii lor, vase de sânge, glande sudoripare.'],
      ['Cald', 'Vasele se lărgesc, glandele sudoripare lucrează: căldura pleacă.'],
      ['Frig', 'Vasele se strâmtează, firele de păr se ridică: căldura rămâne.'],
      ['Comanda', 'Hipotalamusul primește informații de la receptori și trimite comenzile.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) tl.to('#' + S[i - 1][0], { opacity: 0, duration: .3 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#pHi', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  const T = {
    frig: '<b>Ger.</b> Vasele din piele se strâmtează (pielea se albește), mușchii firelor de păr le ridică, iar mușchii scheletici au frisoane.',
    normal: '<b>Cameră.</b> Vase de lărgime obișnuită, transpirație foarte puțină, pe care nici n-o simți.',
    cald: '<b>Alergi vara.</b> Vasele se lărgesc (te înroșești), glandele sudoripare udă pielea, iar evaporarea răcește. Bea apă: pierzi multă prin transpirație.',
  };
  const draw = () => { const v = $('#tMod [aria-pressed=true]').dataset.v; $('#tLab').innerHTML = piele(v); $('#tTxt').innerHTML = T[v]; };
  seg('tMod', draw); draw();
}

quest();
