import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
const quest = lesson('pielea');

/* ---------- Antet: straturile și receptorii ---------- */
{
  const R = [
    ['rMei', 'Meissner: atingere fină', '#ffd23f', `<ellipse cx="90" cy="112" rx="7" ry="12" fill="#ffd23f"/><ellipse cx="210" cy="112" rx="7" ry="12" fill="#ffd23f"/>`],
    ['rPac', 'Pacini: presiune, vibrații', '#5ad1ff', `<g fill="none" stroke="#5ad1ff" stroke-width="3"><ellipse cx="150" cy="230" rx="12" ry="18"/><ellipse cx="150" cy="230" rx="7" ry="11"/></g><g fill="none" stroke="#5ad1ff" stroke-width="3"><ellipse cx="300" cy="236" rx="12" ry="18"/><ellipse cx="300" cy="236" rx="7" ry="11"/></g>`],
    ['rLib', 'terminații libere: durere, temperatură', '#ff6b5e', `<path d="M60 160 l10 -50 M64 130 l-8 -16 M260 160 l-6 -54 M258 130 l10 -14" stroke="#ff6b5e" stroke-width="2.5" fill="none" stroke-linecap="round"/>`],
  ];
  $('#heroPi').innerHTML = `
    <rect id="lEp" x="20" y="60" width="360" height="40" fill="#e9c9a8" opacity=".85"/><rect x="20" y="60" width="360" height="8" fill="#c9a888"/>
    <rect id="lDe" x="20" y="100" width="360" height="90" fill="#ff8f84" opacity=".35"/>
    <rect id="lHi" x="20" y="190" width="360" height="80" fill="#ffd23f" opacity=".15"/>
    ${[50, 90, 130, 170, 230, 280, 330].map((x, i) => `<circle cx="${x}" cy="${215 + (i % 2) * 25}" r="14" fill="#ffd23f" opacity=".25"/>`).join('')}
    <path d="M330 60 V30 M330 100 l0 60" stroke="#2b2f38" stroke-width="3"/><ellipse cx="330" cy="162" rx="7" ry="10" fill="#a9b4c9"/>
    <path d="M110 180 C120 150 100 140 110 100" stroke="#5ad1ff" stroke-width="3" fill="none"/>
    <g font-size="13" font-weight="700" fill="#eef1f8"><text id="tEp" x="26" y="86" opacity="0">epidermă</text><text id="tDe" x="26" y="182" opacity="0">dermă</text><text id="tHi" x="26" y="262" opacity="0">hipodermă</text></g>
    ${R.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('')}` +
    cap('o0', 'trei straturi', '#eef1f8', 1, 200, 30) + R.map(([id, t, c], i) => cap('o' + (i + 1), t, c, 0, 200, 30)).join('');
  mountSteps($('#heroPi').parentElement, {
    steps: [
      ['Straturile', 'Epiderma la suprafață, derma dedesubt, apoi hipoderma, cu grăsime.'],
      ['Meissner', 'Corpusculii Meissner, sus în dermă, simt atingerea fină.'],
      ['Pacini', 'Corpusculii Pacini, mari și cu foițe ca o ceapă, stau adânc. Simt presiunea și vibrațiile.'],
      ['Terminații libere', 'Fire nervoase fără înveliș, până aproape de suprafață: durerea, căldura și frigul.'],
    ],
    build(tl) {
      tl.addLabel('s0').to(['#tEp', '#tDe', '#tHi'], { opacity: 1, duration: .4, stagger: .3 }, 's0');
      R.forEach(([id], i) => { const s = 's' + (i + 1); tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); swap(tl, '#o' + i, '#o' + (i + 1), s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#tEp,#tDe,#tHi,#rMei,#rPac,#rLib', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: discriminarea a două puncte ---------- */
{
  // pragul, în mm: cea mai mică distanță la care simți două vârfuri (valori medii rotunjite)
  const T = { deget: 3, buza: 5, palma: 10, antebrat: 35, spate: 40 };
  const NAME = { deget: 'vârful degetului', buza: 'buză', palma: 'palmă', antebrat: 'antebraț', spate: 'spate' };
  const K = 3; // px pe mm
  function draw() {
    const z = $('#piZone [aria-pressed=true]').dataset.v, d = +$('#piDist [aria-pressed=true]').dataset.v, two = d >= T[z];
    const w = T[z] * K, x1 = 160 - d * K / 2, x2 = 160 + d * K / 2;
    const fields = [];
    for (let x = 160 - w * Math.ceil(150 / w); x <= 320; x += w) fields.push(`<circle cx="${x}" cy="110" r="${w / 2}" fill="#5ad1ff" fill-opacity=".1" stroke="#5ad1ff" stroke-opacity=".5"/>`);
    $('#piLab').innerHTML = `<rect x="0" y="80" width="320" height="60" fill="#e9c9a8" opacity=".35"/>${fields.join('')}
      <path d="M${x1} 110 L160 30 L${x2} 110" fill="none" stroke="#eef1f8" stroke-width="3"/><circle cx="160" cy="30" r="5" fill="#eef1f8"/>
      <circle cx="${x1}" cy="110" r="5" fill="${two ? '#3ddc84' : '#ff6b5e'}"/><circle cx="${x2}" cy="110" r="5" fill="${two ? '#3ddc84' : '#ff6b5e'}"/>
      <text x="160" y="172" text-anchor="middle" font-size="15" font-weight="800" fill="${two ? '#3ddc84' : '#ff6b5e'}">${two ? 'simți două vârfuri' : 'simți un singur vârf'}</text>
      <text x="160" y="192" text-anchor="middle" font-size="12" fill="#a9b4c9">cercurile: zonele acoperite de câte un receptor</text>`;
    $('#piTxt').innerHTML = `Pe ${NAME[z]}, pragul e de circa <b>${T[z]} mm</b>. ${two ? 'Vârfurile sunt mai departe unul de altul: ating receptori diferiți.' : 'Vârfurile sunt prea apropiate: creierul primește un singur semnal.'}`;
  }
  seg('piZone', draw); seg('piDist', draw); draw();
}

quest();
