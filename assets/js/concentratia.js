import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { fmt } from './fmt.js';
initPage();

// Paharul: culoarea se intensifică cu concentrația; bilele albe = substanța dizolvată
function beaker(ms, md, w = 320) {
  const c = ms ? md / ms : 0, h = Math.min(220, 40 + ms * .4), top = 290 - h;
  return `<path d="M60 50 h200 l-14 240 h-172z" fill="rgb(207 232 255 / .05)" stroke="#cfe8ff" stroke-width="4"/>
    <path d="M${60 + 14 * (top - 50) / 240 + 3} ${top} H${260 - 14 * (top - 50) / 240 - 3} L243 288 H77z" fill="#ff3d9a" opacity="${.12 + c * 1.6}" style="transition:all .5s"/>
    ${Array.from({ length: Math.min(80, Math.round(md / 1.5)) }, (_, i) => `<circle cx="${84 + (i * 53) % 152}" cy="${top + 10 + (i * 37) % Math.max(10, h - 20)}" r="2.5" fill="#eef1f8"/>`).join('')}
    <text x="160" y="30" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="18">${fmt(ms)} g soluție</text>`;
}

// Hero: 3 pahare
$('#heroC').innerHTML = [[1, '1%'], [10, '10%'], [25, '25%']].map(([p, l], i) => `<g transform="translate(${10 + i * 135},20) scale(.42)">${beaker(100, p)}</g><text x="${77 + i * 135}" y="170" text-anchor="middle" fill="#ffd23f" font-weight="800" font-size="20">${l}</text>`).join('') +
  '<text x="210" y="230" text-anchor="middle" fill="#eef1f8">aceeași masă de soluție,</text><text x="210" y="256" text-anchor="middle" fill="#eef1f8">tot mai multă substanță dizolvată</text>';

/* ---------- Mixer + misiuni ---------- */
const GOALS = [
  ['Fă 200 g de soluție de 10%.', (md, ms) => ms === 200 && Math.abs(md / ms * 100 - 10) < .01],
  ['Fă o soluție de 20%, oricât de mare.', (md, ms) => ms > 0 && Math.abs(md / ms * 100 - 20) < .01],
  ['Fă 500 g de soluție de 2%.', (md, ms) => ms === 500 && Math.abs(md / ms * 100 - 2) < .01],
  ['Fă o soluție de 25% cu 300 g de apă.', (md, ms) => ms - md === 300 && Math.abs(md / ms * 100 - 25) < .01],
];
let gi = 0, lock = false;
function mixer() {
  const md = +$('#md').value, mw = +$('#mw').value, ms = md + mw, c = ms ? md / ms * 100 : 0;
  $('#mdV').textContent = `${md} g`; $('#mwV').textContent = `${mw} g`; $('#mix').innerHTML = beaker(ms, md);
  $('#cV').textContent = `${fmt(c, 1)}%`; $('#msV').textContent = `ms = ${md} + ${mw} = ${ms} g`; $('#cCalc').textContent = `c = ${md} / ${ms} · 100`;
  const m = $('#mxMission');
  if (lock) return;
  if (gi < GOALS.length && GOALS[gi][1](md, ms)) { lock = true; m.classList.add('done'); m.textContent = `✓ ${GOALS[gi][0]} Rezolvat: ${md} g sare + ${mw} g apă.`; gi++;
    setTimeout(() => { lock = false; m.classList.remove('done'); mixer(); }, 2200); return; }
  m.textContent = gi < GOALS.length ? `Misiunea ${gi + 1}/${GOALS.length}: ${GOALS[gi][0]}` : '✓ Toate misiunile rezolvate. Ești chimist de soluții!';
}
$('#md').addEventListener('input', mixer); $('#mw').addEventListener('input', mixer); mixer();

/* ---------- Diluare / concentrare ---------- */
let D, log;
function dilReset() { D = { md: 20, w: 80 }; log = ['start: 100 g soluție de 20%']; dil(''); }
function dil(msg) {
  const ms = D.md + D.w, c = D.md / ms * 100;
  $('#dil').innerHTML = beaker(ms, D.md);
  $('#dilTbl').innerHTML = `<tr><th>md (sare)</th><th>m apă</th><th>ms</th><th>c</th></tr><tr><td><b>${fmt(D.md)} g</b></td><td>${fmt(D.w)} g</td><td>${fmt(ms)} g</td><td><b>${fmt(c, 1)}%</b></td></tr>`;
  $('#dilTxt').innerHTML = msg || 'Alege o operație.';
}
$$('[data-op]').forEach(b => b.onclick = () => {
  const op = b.dataset.op, before = D.md / (D.md + D.w) * 100;
  if (op === 'r') return dilReset();
  if (op === 'w') D.w += 50; if (op === 's') D.md += 10;
  if (op === 'e') { if (D.w <= 20) return dil('Nu mai e destulă apă de evaporat.'); D.w -= 20; }
  const after = D.md / (D.md + D.w) * 100;
  dil(`${op === 'w' ? '<b>Diluare</b>: md rămâne la fel, ms crește' : op === 'e' ? '<b>Concentrare prin evaporare</b>: md rămâne, ms scade' : '<b>Concentrare</b>: crește md și ms, dar md crește mai repede ca proporție'}. c: ${fmt(before, 1)}% → <b>${fmt(after, 1)}%</b>.`);
});
dilReset();

mountQuest($('#quest'), 'concentratia', () => pickQuestions(BANK.concentratia, 7));
