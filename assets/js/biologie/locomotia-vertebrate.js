import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('locomotia-vertebrate');

// piciorul din profil: gamba, apoi talpa (metatarsul) și degetele; unghiul tălpii față de sol decide tipul
// x0 = locul de pe sol unde se termină degetele
function leg(x0, ground, tilt, hoof) {
  const toe = 30, meta = 60, shin = 90, r = tilt * Math.PI / 180;
  const D = hoof ? { x: x0, y: ground - toe } : { x: x0 - toe, y: ground }; // baza degetelor; la copită, degetul stă vertical
  const M = { x: D.x - meta * Math.cos(r), y: D.y - meta * Math.sin(r) }; // călcâiul
  const K = { x: M.x + 10, y: M.y - shin };                            // genunchiul
  return `<line x1="${K.x}" y1="${K.y}" x2="${M.x}" y2="${M.y}" stroke="#e9e4da" stroke-width="10" stroke-linecap="round"/>
    <line x1="${M.x}" y1="${M.y}" x2="${D.x}" y2="${D.y}" stroke="#5ad1ff" stroke-width="9" stroke-linecap="round"/>
    <line x1="${D.x}" y1="${D.y}" x2="${x0}" y2="${ground}" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/>
    ${hoof ? `<path d="M${x0 - 8} ${ground} l16 0 l-4 -14 h-8z" fill="#a9b4c9"/>` : ''}
    <circle cx="${M.x}" cy="${M.y}" r="5" fill="#ff6b5e"/>`;
}
const TYPES = {
  plant: ['Plantigrad', 0, false, 'Calcă pe toată talpa: degetele și oasele tălpii ating solul, călcâiul (punctul roșu) e jos. Stabil, bun pentru mers și stat în picioare, mai puțin pentru sprint.'],
  digit: ['Digitigrad', 60, false, 'Calcă doar pe degete; talpa e ridicată și călcâiul e sus. Pas mai lung, mers silențios: bun pentru vânat.'],
  ungul: ['Unguligrad', 88, true, 'Calcă pe vârful degetului, protejat de copită. Piciorul e cel mai lung: alergare rapidă, pe distanțe mari.'],
};

/* ---------- Antet: trei feluri de a călca ---------- */
{
  const ids = Object.keys(TYPES);
  $('#heroLv').innerHTML = `<line x1="20" y1="250" x2="380" y2="250" stroke="#a9b4c9" stroke-width="2"/>` +
    ids.map((k, i) => { const [n, t, h] = TYPES[k]; return `<g id="lv${i}" opacity="${i ? .15 : 1}">${leg(110 + i * 115, 250, t, h)}<text x="${80 + i * 115}" y="280" text-anchor="middle" font-size="13" font-weight="700" fill="#eef1f8">${n}</text></g>`; }).join('') +
    `<g font-size="11"><text x="20" y="40" fill="#5ad1ff">albastru: talpa</text><text x="140" y="40" fill="#ffd23f">galben: degetele</text><text x="270" y="40" fill="#ff6b5e">roșu: călcâiul</text></g>` +
    cap('o0', 'omul: pe toată talpa', '#eef1f8', 1, 200, 70) + cap('o1', 'pisica: pe degete', '#eef1f8', 0, 200, 70) + cap('o2', 'calul: pe vârful unui deget', '#eef1f8', 0, 200, 70);
  mountSteps($('#heroLv').parentElement, {
    steps: [
      ['Plantigrad', 'Omul și ursul calcă pe toată talpa.'],
      ['Digitigrad', 'Pisica și câinele calcă pe degete. Ce pare „genunchiul întors” la pisică e de fapt călcâiul.'],
      ['Unguligrad', 'Calul calcă pe vârful degetului din mijloc, în copită.'],
    ],
    build(tl) {
      tl.addLabel('s0');
      [1, 2].forEach(i => { const s = 's' + i; tl.addLabel(s).to('#lv' + i, { opacity: 1, duration: .5 }, s).to('#lv' + (i - 1), { opacity: .35, duration: .5 }, s); swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s3', '+=.2');
    },
    final() { setAttrs('#lv0,#lv1,#lv2', { opacity: 1 }); setAttrs('#o0,#o1', { opacity: 0 }); setAttrs('#o2', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  function draw() {
    const [n, t, h, txt] = TYPES[$('#lvAn [aria-pressed=true]').dataset.v];
    $('#lvLab').innerHTML = `<line x1="10" y1="200" x2="310" y2="200" stroke="#a9b4c9" stroke-width="2"/>${leg(210, 200, t, h)}
      <text x="70" y="60" text-anchor="middle" font-size="16" font-weight="800" fill="#eef1f8">${n}</text>`;
    $('#lvTxt').innerHTML = `<b>${n}.</b> ${txt}`;
  }
  seg('lvAn', draw); draw();
}

mountSort($('#sortLv'), {
  bins: [['i', 'Înot'], ['z', 'Zbor'], ['t', 'Târâre'], ['s', 'Salt'], ['a', 'Mers, alergare']],
  items: [['păstrăvul', 'i', 'Corp fusiform, înotătoare.'], ['delfinul', 'i', 'Mamifer cu membrele transformate în înotătoare.'],
    ['vrabia', 'z', 'Aripi, pene, oase pneumatice.'], ['liliacul', 'z', 'Membrană de piele între degete.'],
    ['șarpele', 't', 'Fără membre: unduiește corpul.'], ['șopârla', 't', 'Membre scurte, depărtate de corp.'],
    ['broasca', 's', 'Picioarele din spate, lungi și puternice.'], ['cangurul', 's', 'Sare pe picioarele din spate.'],
    ['calul', 'a', 'Unguligrad: aleargă pe copite.'], ['ghepardul', 'a', 'Digitigrad, cel mai rapid alergător de uscat.']],
});

quest();
