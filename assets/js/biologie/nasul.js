import { $, $$, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
const quest = lesson('nasul');

// secțiune prin cap, din profil (nasul spre stânga); desen simplificat
const head = p => `
  <path d="M150 20 C240 0 320 40 320 130 C320 200 290 240 250 250 L200 250 L196 210 C170 214 150 206 140 196 L120 196 C110 186 118 176 112 168 C104 160 112 150 108 140 L78 122 L108 66 C116 40 130 26 150 20z" fill="#1b2747" stroke="#a9b4c9" stroke-width="2"/>
  <path id="${p}cav" d="M84 120 L112 72 L196 78 L204 128 L120 132z" fill="#a9b4c9" opacity=".18" stroke="#a9b4c9" stroke-width="1.5"/>
  <path id="${p}gura" d="M118 160 C150 150 190 150 204 160 L204 176 C180 184 140 184 122 176z" fill="#ff6b5e" opacity=".25"/>
  <path id="${p}gat" d="M204 128 L214 132 L212 210 L200 210 L204 176" fill="#a9b4c9" opacity=".18"/>
  <path id="${p}etm" d="M128 66 L196 70" stroke="#a9b4c9" stroke-width="4" stroke-dasharray="6 4"/>
  <path id="${p}muc" d="M130 74 L192 78" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/>
  <path id="${p}bulb" d="M136 58 C150 50 180 52 196 58" stroke="#ffd23f" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path id="${p}tr" d="M196 58 C230 60 250 90 260 120" stroke="#ffd23f" stroke-width="4" fill="none"/>
  <ellipse id="${p}tem" cx="262" cy="130" rx="34" ry="20" fill="#ff6b5e" opacity=".3" stroke="#ff6b5e" stroke-width="2"/>`;

/* ---------- Antet: drumul mirosului ---------- */
{
  const dots = [0, 1, 2, 3, 4].map(i => `<circle class="mol" cx="${20 + i * 8}" cy="${120 + (i % 2) * 10}" r="4" fill="#3ddc84"/>`).join('');
  $('#heroNa').innerHTML = `<g transform="translate(20 30)">${head('h')}${dots}
    <text id="hLab" x="262" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="#eef1f8" opacity="0">lob temporal</text></g>` +
    cap('o0', 'moleculele intră pe nări', '#3ddc84', 1, 200, 24) + cap('o1', 'mucoasa olfactivă le simte', '#ffd23f', 0, 200, 24) +
    cap('o2', 'nervul olfactiv urcă prin etmoid', '#ffd23f', 0, 200, 24) + cap('o3', 'lobul temporal: recunoști mirosul', '#ff6b5e', 0, 200, 24);
  setAttrs('#hmuc,#hbulb,#htr,#htem', { opacity: .2 });
  mountSteps($('#heroNa').parentElement, {
    steps: [
      ['Aerul', 'Moleculele mirositoare intră cu aerul pe nări, în fosele nazale.'],
      ['Mucoasa', 'Sus, în tavanul foselor nazale, moleculele se dizolvă în mucus și ating cilii celulelor olfactive.'],
      ['Nervul', 'Impulsurile pleacă pe nervul olfactiv, prin lama ciuruită a etmoidului, spre bulbul olfactiv.'],
      ['Creierul', 'Centrul olfactiv din lobul temporal recunoaște mirosul.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('.mol', { x: (i) => 90 + i * 6, y: (i) => -50 - (i % 2) * 6, duration: 1.4, stagger: .08 }, 's0');
      tl.addLabel('s1').to('#hmuc', { opacity: 1, duration: .4 }, 's1').to('.mol', { opacity: 0, duration: .4 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').to('#hbulb', { opacity: 1, duration: .4 }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3').to(['#htr', '#htem', '#hLab'], { opacity: 1, duration: .5 }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#hmuc,#hbulb,#htr,#htem,#hLab', { opacity: 1 }); setAttrs('.mol', { opacity: 0 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Scheletul nasului 3D ---------- */
const PARTS = {
  'os-nazal-d': { name: 'Oasele nazale', color: 0xe9e4da, info: 'Două oase mici care formează rădăcina nasului, între ochi.' },
  'os-nazal-s': { name: 'Oasele nazale', color: 0xe9e4da },
  'cartilaj-lateral-d': { name: 'Cartilajele laterale', color: 0x9fdcff, info: 'Cartilaje elastice care continuă oasele nazale spre vârf. De aceea vârful nasului se îndoaie.' },
  'cartilaj-lateral-s': { name: 'Cartilajele laterale', color: 0x9fdcff },
  'cartilaj-alar-d': { name: 'Cartilajele aripilor', color: 0x5ad1ff, info: 'Dau forma vârfului și a nărilor.' },
  'cartilaj-alar-s': { name: 'Cartilajele aripilor', color: 0x5ad1ff },
  sept: { name: 'Septul', color: 0xa9b4c9, info: 'Peretele dintre cele două fose nazale. În față e cartilaj, în spate e os (vomerul).' },
  vomer: { name: 'Septul', color: 0xa9b4c9 },
  'cornet-d': { name: 'Cornetele', color: 0xff8f84, info: 'Lame osoase răsucite pe pereții foselor. Aerul se învârte printre ele, se încălzește și se umezește.' },
  'cornet-s': { name: 'Cornetele', color: 0xff8f84 },
  etmoid: { name: 'Etmoidul', color: 0xffd23f, info: 'Osul din tavanul foselor nazale. Lama lui ciuruită are găuri prin care firele nervului olfactiv urcă spre bulbul olfactiv. Sub el stă mucoasa olfactivă.' },
};
{
  const first = n => Object.values(PARTS).find(x => x.name === n && x.info);
  const show = p => { const q = first(p.name); $('#noseTxt').innerHTML = `<b>${q.name}</b>: ${q.info}`; $$('#noseParts .chip').forEach(c => c.setAttribute('aria-pressed', c.textContent === p.name)); };
  $('#noseParts').innerHTML = [...new Set(Object.values(PARTS).map(p => p.name))].map(n => `<button class="chip">${n}</button>`).join('');
  let organ = null;
  $$('#noseParts .chip').forEach(c => c.onclick = () => organ ? organ.pick(c.textContent) : show(first(c.textContent)));
  const fail = () => { organ = null; $('#nose3d').innerHTML = '<p class="def" style="margin:20px">Modelul 3D nu s-a putut încărca. Lista de părți merge în continuare.</p>'; };
  import('./organ3d.js').then(({ mountOrgan }) => {
    organ = mountOrgan($('#nose3d'), { model: 'nas', parts: PARTS, view: [-2.4, .5, 2], onPick: show });
    organ.ready.catch(fail);
  }).catch(fail);
}

/* ---------- Laborator: gust fără miros ---------- */
{
  const FOOD = {
    mar: ['dulce și puțin acru', 'aroma de măr'],
    cartof: ['aproape fără gust, puțin dulce', 'mirosul de cartof crud, de pământ'],
    ceapa: ['dulce, puțin amar', 'aroma înțepătoare de ceapă'],
  };
  function draw() {
    const f = $('#naFood [aria-pressed=true]').dataset.v, shut = $('#naNose [aria-pressed=true]').dataset.v === '1';
    const path = shut ? '' : `<path d="M160 168 C210 168 216 140 210 110 C200 84 170 76 150 78" fill="none" stroke="#3ddc84" stroke-width="3" stroke-dasharray="6 5"/>`;
    $('#naLab').innerHTML = `<g transform="translate(-60 -20)">${head('l')}</g>${path}
      ${shut ? '<g><rect x="12" y="92" width="34" height="16" rx="6" fill="#ff6b5e"/><text x="29" y="88" text-anchor="middle" font-size="11" fill="#ff6b5e">astupat</text></g>' : ''}
      <circle cx="140" cy="160" r="7" fill="#3ddc84"/><text x="140" y="228" text-anchor="middle" font-size="12" fill="#a9b4c9">${shut ? 'aroma nu ajunge la mucoasa olfactivă' : 'aroma urcă din gură spre mucoasa olfactivă'}</text>`;
    $('#lmuc').setAttribute('opacity', shut ? .3 : 1);
    $('#naTxt').innerHTML = shut
      ? `<b>Simți doar:</b> ${FOOD[f][0]}. Limba simte gusturile de bază, dar fără nas nu poți spune sigur ce mănânci.`
      : `<b>Simți:</b> ${FOOD[f][0]}, plus ${FOOD[f][1]}. Recunoști imediat alimentul.`;
  }
  seg('naFood', draw); seg('naNose', draw); draw();
}

quest();
