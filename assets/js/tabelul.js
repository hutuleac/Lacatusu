import { initPage, mountQuest, pickQuestions, $, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { ELEMENTS, position, shells } from './elements.js';
import { buildTable, FAMILY } from './ptable.js';
import { nucleus, shellsSVG, COL } from './draw.js';
import { mountSteps } from './steps.js';
initPage();
const L = ['K', 'L', 'M', 'N'];

/* ---------- Tabelul din hero ---------- */
buildTable($('#ptHero'), {
  onPick: z => {
    const p = position(z), s = shells(z);
    $('#ptInfo').innerHTML = `<b>${ELEMENTS[z][1]} (${ELEMENTS[z][0]})</b>, Z = ${z}, ${FAMILY(z)[0]}.<br>` +
      `Configurație: ${s.map((k, i) => `${L[i]} ${k}`).join(', ')} → <b>${s.length} straturi = perioada ${p.period}</b>, <b>${p.valence} e⁻ pe ultimul strat = grupa ${p.group}</b>${z === 2 ? ' (excepția heliului)' : ''}.`;
  },
});

/* ---------- Dinte de fierăstrău: periodicitatea ---------- */
const saw = $('#saw'); let bars = '';
for (let z = 1; z <= 20; z++) {
  const v = position(z).valence, h = v * 24, x = 20 + (z - 1) * 38.5, noble = [2, 10, 18].includes(z);
  bars += `<g><title>${ELEMENTS[z][1]}: ${v} electroni pe ultimul strat</title>
    <rect x="${x}" y="${210 - h}" width="28" height="${h}" rx="5" fill="${noble ? '#c08bff' : position(z).group === 1 ? '#ff9f5e' : '#5ad1ff'}" opacity=".9" class="sawbar" style="--d:${z * 40}ms"/>
    <text x="${x + 14}" y="232" text-anchor="middle" fill="#eef1f8" font-size="13" font-weight="700">${ELEMENTS[z][0]}</text>
    <text x="${x + 14}" y="${202 - h}" text-anchor="middle" fill="#a7b1c9" font-size="12">${v}</text></g>`;
}
saw.innerHTML = `<style>.sawbar{transform-box:fill-box;transform-origin:bottom;animation:grow .8s var(--d) both cubic-bezier(.16,1,.3,1)}@keyframes grow{from{transform:scaleY(0)}}</style>${bars}
  <text x="20" y="254" fill="#7d88a6" font-size="12">metal alcalin → … → gaz nobil, apoi totul se repetă</text>`;

/* ---------- Joc: adresa elementului ---------- */
let cells, order, round, score;
function game() {
  order = shuffle(ELEMENTS.map((e, z) => z).filter(Boolean)).slice(0, 10); round = 0; score = 0; $('#gNew').hidden = true; ask();
}
function ask() {
  cells.forEach(c => c.classList.remove('good', 'on'));
  $('#gScore').textContent = `Scor: ${score}`;
  if (round === order.length) { $('#gQ').textContent = `Gata! ${score} din 10.`; $('#gFb').textContent = score >= 8 ? 'Știi harta pe de rost.' : 'Mai joacă o dată: grupa e coloana, perioada e rândul.'; $('#gNew').hidden = false; return; }
  const p = position(order[round]);
  $('#gQ').textContent = `Runda ${round + 1}: perioada ${p.period}, grupa ${p.group}`;
}
let busy = false;
cells = buildTable($('#ptGame'), {});
cells.forEach(c => c.onclick = () => {
  if (busy || round >= order.length) return;
  busy = true; // până apare runda următoare, atingerile nu se pun la socoteală
  const z = +c.dataset.z, t = order[round], fb = $('#gFb');
  if (z === t) { score++; c.classList.add('good'); fb.className = 'fb ok'; fb.textContent = `Da, ${ELEMENTS[z][1]}!`; }
  else { c.classList.add('bad'); setTimeout(() => c.classList.remove('bad'), 400); fb.className = 'fb no';
    const p = position(z); fb.textContent = `${ELEMENTS[z][0]} e la perioada ${p.period}, grupa ${p.group}. Răspunsul era ${ELEMENTS[t][0]}.`;
    cells.find(x => +x.dataset.z === t).classList.add('good'); }
  round++; setTimeout(() => { busy = false; ask(); }, 1300);
});
$('#gNew').onclick = game;
game();

mountQuest($('#quest'), 'tabelul', () => pickQuestions(BANK.tabelul, 7));

/* ---------- Pas cu pas: locul sodiului ---------- */
{
  const z = 11, sh = shells(z), pos = position(z), last = sh[sh.length - 1], el = ELEMENTS[z];
  const G = [1, 2, 13, 14, 15, 16, 17, 18], ci = G.indexOf(pos.group), X0 = 300, Y0 = 52, C = 28, S = 31;
  const grid = [1, 2, 3, 4].map((per, r) => `<text x="${X0 - 10}" y="${Y0 + r * S + 19}" text-anchor="end" fill="#a7b1c9" font-size="13">${per}</text>` +
    G.map((g, k) => (per === 1 && k > 0 && k < 7) ? '' : `<rect x="${X0 + k * S}" y="${Y0 + r * S}" width="${C}" height="${C}" rx="4" fill="#1a2440"/>`).join('')).join('') +
    G.map((g, k) => `<text x="${X0 + k * S + C / 2}" y="${Y0 - 8}" text-anchor="middle" fill="#a7b1c9" font-size="12">${g}</text>`).join('');
  const T = (id, x, y, t, fill, size = 17) => `<text id="${id}" x="${x}" y="${y}" font-size="${size}" font-weight="800" fill="${fill}" opacity="0">${t}</text>`;
  $('#locSvg').innerHTML = `<g transform="translate(140 130) scale(.6)">${nucleus(z, 12, 7)}${shellsSVG(sh, { spin: false })}
      <circle id="lastSh" r="${[62, 104, 146][sh.length - 1]}" fill="none" stroke="${COL.e}" stroke-width="5" opacity="0"/></g>
    <text x="140" y="250" text-anchor="middle" font-size="20" font-weight="800" fill="#eef1f8">${el[0]} · Z = ${z}</text>
    ${grid}<rect id="rowH" x="${X0 - 3}" y="${Y0 + (pos.period - 1) * S - 3}" width="${G.length * S + 3}" height="${C + 6}" rx="6" fill="none" stroke="${COL.acc}" stroke-width="3" opacity="0"/>
    <rect id="colH" x="${X0 + ci * S - 3}" y="${Y0 - 3}" width="${C + 6}" height="${4 * S + 3}" rx="6" fill="none" stroke="${COL.e}" stroke-width="3" opacity="0"/>
    <g id="cell" opacity="0"><rect x="${X0 + ci * S}" y="${Y0 + (pos.period - 1) * S}" width="${C}" height="${C}" rx="4" fill="#4ade9b"/>
      <text x="${X0 + ci * S + C / 2}" y="${Y0 + (pos.period - 1) * S + 19}" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">${el[0]}</text></g>` +
    T('tp', X0 - 20, 205, `${sh.length} straturi → perioada ${pos.period}`, COL.acc, 16) + T('tg', X0 - 20, 233, `${last} e⁻ pe ultimul → grupa ${pos.group}`, COL.e, 16);
  mountSteps($('#locSvg').parentElement, {
    steps: [
      ['Atomul', `Sodiul are Z = ${z}, deci ${z} electroni. Se așază pe straturi: ${sh.join(', ')}.`],
      ['Perioada', `Electronii ocupă ${sh.length} straturi. Numărul de straturi e perioada: sodiul e în perioada ${pos.period}.`],
      ['Grupa', `Pe ultimul strat are ${last} electron. Acesta dă grupa: sodiul e în grupa ${pos.group}.`],
      ['Adresa', `Perioada ${pos.period} și grupa ${pos.group} se întâlnesc într-o singură căsuță: acolo stă sodiul.`],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#rowH, #tp', { opacity: 1, duration: .5 }, 's1')
        .addLabel('s2', '+=.5').to('#lastSh', { opacity: .9, duration: .4 }, 's2').to('#colH, #tg', { opacity: 1, duration: .5 }, 's2+=.3')
        .addLabel('s3', '+=.5').to('#cell', { opacity: 1, scale: 1, startAt: { scale: 0 }, transformOrigin: '50% 50%', ease: 'back.out(2)' }, 's3')
        .addLabel('s4', '+=.6');
    },
    final() { ['rowH', 'tp', 'lastSh', 'colH', 'tg', 'cell'].forEach(id => $('#' + id).setAttribute('opacity', 1)); },
  });
}
