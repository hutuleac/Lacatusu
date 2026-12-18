import { initPage, mountQuest, pickQuestions, $, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { ELEMENTS, position, shells } from './elements.js';
import { buildTable, FAMILY } from './ptable.js';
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
  if (round === order.length) { $('#gQ').textContent = `Gata! ${score} din 10.`; $('#gFb').textContent = score >= 8 ? 'Știi harta pe de rost.' : 'Mai joacă o dată: grupa e coloana, perioada e rândul.'; $('#gNew').hidden = false; return; }
  const p = position(order[round]);
  $('#gQ').textContent = `Runda ${round + 1}: perioada ${p.period}, grupa ${p.group}`;
  $('#gScore').textContent = `Scor: ${score}`;
}
cells = buildTable($('#ptGame'), {});
cells.forEach(c => c.onclick = () => {
  if (round >= order.length) return;
  const z = +c.dataset.z, t = order[round], fb = $('#gFb');
  if (z === t) { score++; c.classList.add('good'); fb.className = 'fb ok'; fb.textContent = `Da, ${ELEMENTS[z][1]}!`; }
  else { c.classList.add('bad'); setTimeout(() => c.classList.remove('bad'), 400); fb.className = 'fb no';
    const p = position(z); fb.textContent = `${ELEMENTS[z][0]} e la perioada ${p.period}, grupa ${p.group}. Răspunsul era ${ELEMENTS[t][0]}.`;
    cells.find(x => +x.dataset.z === t).classList.add('good'); }
  round++; setTimeout(ask, 1300);
});
$('#gNew').onclick = game;
game();

mountQuest($('#quest'), 'tabelul', () => pickQuestions(BANK.tabelul, 7));
