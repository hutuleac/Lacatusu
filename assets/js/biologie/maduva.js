import { $, cap, swap, setAttrs, mountSteps, lesson, seg, arrow } from './kit.js';
const quest = lesson('maduva');

// secțiunea prin măduvă: centrul (cx, cy), raza R
const sectiune = (cx, cy, R) => `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * .8}" fill="#e9e4da"/>
  <path d="M${cx - 6} ${cy} C${cx - 20} ${cy - 30} ${cx - 40} ${cy - 40} ${cx - 26} ${cy - 10} C${cx - 40} ${cy + 30} ${cx - 20} ${cy + 40} ${cx - 6} ${cy + 6} H${cx + 6} C${cx + 20} ${cy + 40} ${cx + 40} ${cy + 30} ${cx + 26} ${cy - 10} C${cx + 40} ${cy - 40} ${cx + 20} ${cy - 30} ${cx + 6} ${cy}z" fill="#a9b4c9" transform="scale(1)"/>
  <circle cx="${cx}" cy="${cy + 2}" r="3" fill="#0b1020"/>`;

/* ---------- Antet: reflexul rotulian ---------- */
{
  const S = [
    ['rLo', 'lovitura întinde tendonul', '#ffd23f', '<rect x="40" y="200" width="60" height="14" rx="7" fill="#ffd23f" transform="rotate(-20 70 207)"/><circle cx="110" cy="232" r="12" fill="#e9e4da"/>'],
    ['rSe', 'nervul senzitiv urcă', '#5ad1ff', arrow(120, 226, 236, 130, '#5ad1ff', 4)],
    ['rMd', 'măduva răspunde', '#e9e4da', sectiune(280, 110, 46)],
    ['rMo', 'nervul motor: piciorul sare', '#ff6b5e', arrow(270, 150, 170, 250, '#ff6b5e', 4) + '<rect x="120" y="244" width="90" height="16" rx="8" fill="#ff6b5e"/>'],
  ];
  $('#heroMd').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 34)).join('');
  mountSteps($('#heroMd').parentElement, {
    steps: [
      ['Lovitura', 'Ciocănelul lovește tendonul de sub rotulă și întinde puțin mușchiul coapsei.'],
      ['Calea senzitivă', 'Receptorii din mușchi trimit impulsul pe nerv, prin rădăcina posterioară, spre măduvă.'],
      ['Măduva', 'În substanța cenușie, impulsul trece direct pe neuronul motor. Creierul nu e întrebat.'],
      ['Calea motoare', 'Prin rădăcina anterioară, comanda ajunge la mușchiul coapsei, care se contractă: gamba sare.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: leziuni ---------- */
{
  const R = {
    0: [true, true, true, 'Totul merge: simte atingerea, mișcă piciorul când vrea, iar reflexul rotulian apare.'],
    post: [false, true, false, 'Rădăcina <b>posterioară</b> (senzitivă) e ruptă: nu mai simte piciorul și reflexul dispare, fiindcă informația nu ajunge în măduvă. Dar îl poate mișca voluntar.'],
    ant: [true, false, false, 'Rădăcina <b>anterioară</b> (motoare) e ruptă: simte atingerea, dar nu poate mișca mușchiul, nici voluntar, nici prin reflex.'],
    sus: [false, false, true, 'Măduva e ruptă <b>mai sus</b>, de exemplu în spate: creierul nu mai primește și nu mai trimite nimic spre picior. Nu simte și nu mișcă voluntar, dar reflexul rotulian poate apărea, fiindcă centrul lui e mai jos, în măduva lombară.'],
  };
  const draw = () => {
    const v = $('#mCut [aria-pressed=true]').dataset.v, [sim, mis, refl, t] = R[v];
    const x = (on, x1, y1, x2, y2) => on ? '' : `<path d="M${(x1 + x2) / 2 - 10} ${(y1 + y2) / 2 - 10} l20 20 m0 -20 l-20 20" stroke="#ff6b5e" stroke-width="4"/>`;
    $('#mLab').innerHTML = sectiune(200, 110, 70) +
      `<path d="M150 70 C120 50 90 60 60 70" stroke="#5ad1ff" stroke-width="6" fill="none"/><circle cx="100" cy="60" r="10" fill="#5ad1ff"/>
       <path d="M150 150 C120 170 90 160 60 150" stroke="#ff6b5e" stroke-width="6" fill="none"/>
       <text x="40" y="44" font-size="13" fill="#5ad1ff">rădăcina posterioară (senzitivă)</text><text x="40" y="186" font-size="13" fill="#ff6b5e">rădăcina anterioară (motoare)</text>
       <text x="200" y="204" text-anchor="middle" font-size="12" fill="#a9b4c9">în sus, spre creier</text>` +
      (v === 'post' ? x(false, 60, 70, 150, 70) : '') + (v === 'ant' ? x(false, 60, 150, 150, 150) : '') +
      (v === 'sus' ? '<path d="M180 6 l40 0" stroke="#ff6b5e" stroke-width="5"/><text x="230" y="12" font-size="12" fill="#ff6b5e">ruptură mai sus</text>' : '') +
      [['simte', sim], ['mișcă voluntar', mis], ['reflex', refl]].map(([n, ok], i) => `<text x="${70 + i * 130}" y="240" text-anchor="middle" font-size="14" font-weight="700" fill="${ok ? '#3ddc84' : '#ff6b5e'}">${ok ? '✓' : '✗'} ${n}</text>`).join('');
    $('#mTxt').innerHTML = t;
  };
  seg('mCut', draw); draw();
}

quest();
