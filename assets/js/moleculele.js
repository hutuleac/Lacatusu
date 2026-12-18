import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { COL } from './draw.js';
initPage();

const SHOW = ['H2', 'Cl2', 'HCl', 'H2O', 'NH3', 'CH4', 'O2', 'N2'];
const LBL = { H2: 'H₂', Cl2: 'Cl₂', HCl: 'HCl', H2O: 'H₂O', NH3: 'NH₃', CH4: 'CH₄', O2: 'O₂', N2: 'N₂' };
const NOTE = {
  H2: 'Cea mai mică moleculă. Fiecare H ajunge la dublet.', Cl2: 'Un bețișor: o pereche pusă în comun.', HCl: 'H are dublet, Cl are octet.',
  H2O: 'Molecula e îndoită, cu un unghi de circa 104,5°, nu dreaptă ca în H–O–H.', NH3: 'O piramidă cu azotul în vârf.', CH4: 'Un tetraedru: unghiuri de circa 109,5° între legături.',
  O2: 'Două bețișoare: oxigenii pun în comun două perechi.', N2: 'Trei bețișoare: trei perechi puse în comun. Legătură foarte puternică.',
};
const segBtns = (host, keys, on) => keys.forEach(k => { const b = document.createElement('button'); b.textContent = LBL[k]; b.dataset.k = k; b.onclick = () => { $$('button', host).forEach(x => x.setAttribute('aria-pressed', x === b)); on(k); }; host.append(b); });

/* ---------- 3D: hero, trusa, ghicitoarea ---------- */
import('./molecule3d.js').then(({ mountMolecule, MOLS }) => {
  const hero = mountMolecule($('#heroMol'), { mol: 'Cl2' });
  segBtns($('#heroSeg'), ['Cl2', 'H2O', 'CH4'], k => hero.set(k)); $('#heroSeg button').setAttribute('aria-pressed', true);

  const kit = mountMolecule($('#kit'), { mol: 'H2O' });
  const kitTxt = k => $('#kitTxt').innerHTML = `<b>${MOLS[k].name}</b>. ${NOTE[k]}`;
  segBtns($('#kitSeg'), SHOW, k => { kit.set(k); kitTxt(k); }); $$('#kitSeg button')[3].setAttribute('aria-pressed', true); kitTxt('H2O');
  $$('#kitMode button').forEach(b => b.onclick = () => { $$('#kitMode button').forEach(x => x.setAttribute('aria-pressed', x === b)); kit.setCompact(b.dataset.c === '1'); });

  const g = mountMolecule($('#guess'), { mol: 'NH3' }); g.setCompact(true);
  let ans, score = 0, n = 0;
  const round = () => {
    ans = shuffle(['H2O', 'NH3', 'CH4', 'HCl', 'N2'])[0]; g.set(ans);
    const opts = shuffle(['H2O', 'NH3', 'CH4', 'HCl', 'N2', 'Cl2']).filter(k => k !== ans).slice(0, 2).concat(ans);
    $('#guessOpts').innerHTML = shuffle(opts).map((k, i) => `<button class="opt" data-k="${k}"><span class="k">${'ABC'[i]}</span>${LBL[k]}</button>`).join('');
    $('#guessFb').textContent = ''; $('#guessNext').hidden = true;
    $$('#guessOpts .opt').forEach(b => b.onclick = () => {
      $$('#guessOpts .opt').forEach(x => { x.disabled = true; if (x.dataset.k === ans) x.classList.add('right'); });
      const ok = b.dataset.k === ans; if (!ok) b.classList.add('wrong'); n++; if (ok) score++;
      $('#guessFb').className = 'fb ' + (ok ? 'ok' : 'no'); $('#guessFb').textContent = `${ok ? 'Corect!' : 'E ' + LBL[ans] + '.'} ${NOTE[ans]} (${score}/${n})`;
      $('#guessNext').hidden = false;
    });
  };
  $('#guessNext').onclick = round; round();
}).catch(() => $$('.big3d .hint').forEach(h => h.textContent = 'Modelele 3D nu s-au putut încărca pe acest dispozitiv.'));

/* ---------- Laborator: leagă hidrogeni ---------- */
const CENTER = { Cl: [1, 'HCl', 'acid clorhidric'], O: [2, 'H₂O', 'apă'], N: [3, 'NH₃', 'amoniac'], C: [4, 'CH₄', 'metan'], H: [1, 'H₂', 'hidrogen'] };
const VAL = { Cl: 7, O: 6, N: 5, C: 4, H: 1 };
let center = 'O', nH = 0, done = new Set();
Object.keys(CENTER).forEach(k => { const b = document.createElement('button'); b.textContent = k; b.onclick = () => { center = k; nH = 0; drawLab(); }; $('#centerSeg').append(b); });
$('#addH').onclick = () => { if (nH < CENTER[center][0]) nH++; else return drawLab(`${center} are deja ${center === 'H' ? 'dublet' : 'octet'}. Încă un H nu mai are loc.`); drawLab(); };
$('#remH').onclick = () => { if (nH) nH--; drawLab(); };
function drawLab(warn) {
  $$('#centerSeg button').forEach(b => b.setAttribute('aria-pressed', b.textContent === center));
  const need = CENTER[center][0], lone = VAL[center] - nH; // electroni neparticipanți ai atomului central
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let svg = `<text x="0" y="18" text-anchor="middle" font-size="54" font-weight="800" fill="#eef1f8">${center}</text>`;
  for (let i = 0; i < nH; i++) { const [dx, dy] = dirs[i]; svg += `<line x1="${dx * 40}" y1="${dy * 40}" x2="${dx * 92}" y2="${dy * 92}" stroke="${COL.acc}" stroke-width="5" stroke-linecap="round"/><text x="${dx * 120}" y="${dy * 120 + 15}" text-anchor="middle" font-size="44" font-weight="800" fill="#eef1f8">H</text>`; }
  // electronii rămași, pe pozițiile libere, în perechi
  let left = lone; for (let i = nH; i < 4 && left > 0; i++) { const [dx, dy] = dirs[i], k = Math.min(2, left); left -= k;
    for (let j = 0; j < k; j++) { const off = k === 2 ? (j ? 8 : -8) : 0; svg += `<circle cx="${dx * 52 + (dy ? off : 0)}" cy="${dy * 52 + (dx ? off : 0)}" r="6" fill="${COL.e}"/>`; } }
  $('#lewisLab').innerHTML = svg;
  const complete = nH === need;
  $('#molF').textContent = !nH ? center : center === 'H' ? 'H₂' : center === 'Cl' ? 'HCl' : center === 'O' && nH === 2 ? 'H₂O' : center + 'H' + ['', '', '₂', '₃', '₄'][nH];
  $('#molT').innerHTML = warn ? `<span style="color:var(--bad)">${warn}</span>` : complete
    ? `<b>${CENTER[center][2]}</b><br><span class="mute">${center === 'H' ? 'Fiecare H are dublet.' : `${center} are octet (${nH} perechi în comun${lone ? ` + ${lone} electroni neparticipanți` : ''}), fiecare H are dublet.`}</span>`
    : `<span class="mute">${center} are ${VAL[center] + nH} electroni în jur. Îi mai trebuie ${need - nH} ca să ajungă la ${center === 'H' ? 'dublet' : 'octet'}.</span>`;
  if (complete && !warn) done.add(center);
  const m = $('#molMission'); const all = ['Cl', 'O', 'N', 'C'];
  const missing = all.filter(k => !done.has(k));
  m.classList.toggle('done', !missing.length);
  m.textContent = missing.length ? `Provocare: construiește HCl, H₂O, NH₃ și CH₄. Mai ai: ${missing.map(k => CENTER[k][1]).join(', ')}.` : '✓ Ai construit toate patru moleculele din manual.';
}
drawLab();

/* ---------- Sortare pe stări de agregare ---------- */
const SUBST = [['hidrogen', 'gaz'], ['oxigen', 'gaz'], ['azot', 'gaz'], ['metan', 'gaz'], ['amoniac', 'gaz'], ['apă', 'lichid'], ['brom', 'lichid'], ['sulf', 'solid'], ['iod', 'solid']];
let sel = null;
shuffle(SUBST).forEach(([s, st]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = s; b.dataset.st = st;
  b.onclick = e => { e.stopPropagation(); if (b.closest('[data-got]')) return; $$('#sortPool .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); sel = b; }; $('#sortPool').append(b); });
$$('[data-bin]').forEach(bin => bin.onclick = () => {
  const fb = $('#sortFb'); if (!sel) { fb.className = 'fb'; fb.textContent = 'Întâi apasă pe o substanță de sus, apoi pe cutie.'; return; }
  if (sel.dataset.st === bin.dataset.bin) { sel.setAttribute('aria-pressed', false); $('[data-got]', bin).append(sel); fb.className = 'fb ok';
    fb.textContent = $('#sortPool').children.length ? `Corect: ${sel.textContent} e ${bin.dataset.bin}.` : 'Gata! Toate sunt substanțe din molecule, dar în stări diferite.'; }
  else { fb.className = 'fb no'; fb.textContent = `Nu: ${sel.textContent} nu e ${bin.dataset.bin} la temperatura camerei.`; }
  sel = null;
});

mountQuest($('#quest'), 'moleculele', () => pickQuestions(BANK.moleculele, 7));
