import { $, $$, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
const quest = lesson('oasele');

/* ---------- Antet: secțiune prin osul lung ---------- */
{
  const L = [
    ['lPer', 'periostul', '#ff8f84', `<path d="M70 110 H330 M70 190 H330" stroke="#ff8f84" stroke-width="5"/>`],
    ['lCom', 'osul compact', '#e9e4da', `<path d="M70 116 H330 V132 H70z M70 168 H330 V184 H70z" fill="#e9e4da"/>`],
    ['lSpo', 'osul spongios, cu măduvă roșie', '#ff6b5e', `<g fill="#ff6b5e" opacity=".7">${Array.from({ length: 18 }, (_, i) => `<circle cx="${44 + (i % 3) * 14 + (i > 8 ? 270 : 0)}" cy="${122 + Math.floor((i % 9) / 3) * 22}" r="5"/>`).join('')}</g>`],
    ['lGal', 'canalul cu măduvă galbenă', '#ffd23f', `<rect x="90" y="134" width="220" height="32" rx="10" fill="#ffd23f" opacity=".7"/>`],
  ];
  $('#heroOs').innerHTML = `<path d="M70 110 H330 C350 80 400 100 380 150 C400 200 350 220 330 190 H70 C50 220 0 200 20 150 C0 100 50 80 70 110z" fill="#1b2747" stroke="#a9b4c9" stroke-width="2"/>
    ${L.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('')}
    <text x="200" y="250" text-anchor="middle" font-size="13" fill="#a9b4c9">femur, secțiune pe lungime (schemă)</text>` +
    L.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 40)).join('');
  mountSteps($('#heroOs').parentElement, {
    steps: [
      ['Periostul', 'La exterior: periostul, o membrană cu vase de sânge și nervi. Hrănește osul și îl îngroașă.'],
      ['Os compact', 'Sub periost: osul compact, dens și tare. Formează pereții tubului.'],
      ['Os spongios', 'La capete: osul spongios, ca un burete, cu măduvă roșie, care produce celulele sângelui.'],
      ['Canalul', 'La mijloc: canalul medular, cu măduvă galbenă, bogată în grăsime. Tubul gol face osul ușor.'],
    ],
    build(tl) {
      L.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(L.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Scheletul 3D ---------- */
const PARTS = {
  craniu: { name: 'Craniul', color: 0xe9e4da, info: 'Oasele cutiei craniene, sudate între ele, apără creierul; oasele feței susțin ochii, nasul și dinții. Singurul os mobil al capului e mandibula.' },
  coloana: { name: 'Coloana vertebrală', color: 0xffd23f, info: '33–34 de vertebre: 7 cervicale, 12 toracale, 5 lombare, sacrul (5 sudate) și coccisul. Are patru curburi și apără măduva spinării.' },
  torace: { name: 'Cutia toracică', color: 0x9fdcff, info: '12 perechi de coaste, prinse de vertebrele toracale în spate și, cele mai multe, de stern în față. Apără inima și plămânii.' },
  umar: { name: 'Centura scapulară', color: 0x3ddc84, info: 'Cele două clavicule și cei doi omoplați. Leagă membrele superioare de trunchi.' },
  'membru-sup': { name: 'Membrele superioare', color: 0x5ad1ff, info: 'Humerusul în braț, radiusul și ulna în antebraț, apoi oasele mâinii.' },
  bazin: { name: 'Bazinul', color: 0xff8f84, info: 'Centura pelviană: cele două oase coxale, prinse în spate de sacru. Duce greutatea trunchiului spre picioare.' },
  'membru-inf': { name: 'Membrele inferioare', color: 0xff6b5e, info: 'Femurul, cel mai lung os din corp, rotula, tibia și fibula (peroneul), apoi oasele piciorului.' },
};
{
  const show = p => { $('#skTxt').innerHTML = `<b>${p.name}</b>: ${p.info}`; $$('#skParts .chip').forEach(c => c.setAttribute('aria-pressed', c.textContent === p.name)); };
  $('#skParts').innerHTML = Object.values(PARTS).map(p => `<button class="chip">${p.name}</button>`).join('');
  let organ = null;
  $$('#skParts .chip').forEach(c => c.onclick = () => organ ? organ.pick(c.textContent) : show(Object.values(PARTS).find(p => p.name === c.textContent)));
  const fail = () => { organ = null; $('#sk3d').innerHTML = '<p class="def" style="margin:20px">Modelul 3D nu s-a putut încărca. Lista de regiuni merge în continuare.</p>'; };
  import('./organ3d.js').then(({ mountOrgan }) => {
    organ = mountOrgan($('#sk3d'), { model: 'schelet', parts: PARTS, view: [0, 0, 2.9], onPick: show });
    organ.ready.catch(fail);
  }).catch(fail);
}

/* ---------- Laborator: oțet și flacără ---------- */
{
  const R = {
    proaspat: ['#e9e4da', 'Se îndoaie foarte puțin, apoi se rupe dacă forțezi. E tare și puțin elastic: are și substanțe organice, și minerale.', 10],
    otet: ['#ffe7b8', 'Se îndoaie ca un cauciuc și poți chiar să-l înnozi! Oțetul a dizolvat sărurile minerale; a rămas doar oseina, care e elastică.', 70],
    ars: ['#a9b4c9', 'Se sfărâmă la prima apăsare. Focul a ars oseina; au rămas doar sărurile minerale, tari, dar casante.', 0],
  };
  let bent = false;
  function draw() {
    const m = $('#osMode [aria-pressed=true]').dataset.v, [col, txt, ang] = R[m];
    let bone;
    if (bent && m === 'ars') bone = [40, 90, 140, 190, 240].map((x, i) => `<rect x="${x + i * 4}" y="${96 + (i % 2) * 14}" width="36" height="14" rx="3" fill="${col}" transform="rotate(${i * 17 - 30} ${x + 18} 103)"/>`).join('');
    else { const k = bent ? ang : 0; bone = `<path d="M40 100 Q160 ${100 + k * 1.4} 280 100" stroke="${col}" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="40" cy="100" r="13" fill="${col}"/><circle cx="280" cy="100" r="13" fill="${col}"/>`; }
    $('#osLab').innerHTML = bone + `<text x="160" y="190" text-anchor="middle" font-size="13" fill="#a9b4c9">${bent ? 'după îndoire' : 'înainte'}</text>`;
    $('#osTxt').textContent = bent ? txt : 'Apasă „Îndoaie osul”.';
  }
  seg('osMode', () => { bent = false; draw(); });
  $('#osBend').onclick = () => { bent = true; draw(); };
  draw();
}

quest();
