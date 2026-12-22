import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { COL } from './draw.js';
import { mountSteps } from './steps.js';

/* ---------- Harta unității (cărți care se întorc) ---------- */
const MAP = [
  ['Metale. Ionii pozitivi', '1, 2, 3 e⁻ de valență → cedează → ioni pozitivi. Electropozitive.', 'Na → Na⁺ + e⁻', 'metalele'],
  ['Nemetale. Ionii negativi', '5, 6, 7 e⁻ de valență → acceptă → ioni negativi. Electronegative.', 'Cl + e⁻ → Cl⁻', 'nemetalele'],
  ['Compușii ionici', 'transfer de electroni; solizi; conduc în soluție și topitură.', 'NaCl, CaCl₂', 'compusii-ionici'],
  ['Molecule', 'nemetalele pun electroni în comun; în toate stările.', 'H₂, H₂O, NH₃, CH₄', 'moleculele'],
  ['Valența', 'metale: cifra unităților; nemetale: 18 − grupa (față de H).', 'Al III, Cl I, S VI', 'valenta'],
  ['Formule chimice', 'simboluri + indici; în cruce, simplificat.', 'Al₂O₃, CO₂, CaO', 'formulele'],
  ['Masa molară', '1 mol = 6,022 · 10²³ particule; n = m / M.', 'M(H₂O) = 18 g/mol', 'masa-molara'],
  ['Calcule', 'raport atomic și de masă, procente, formula din procente.', 'Al₂S₃: 9 : 16', 'calcule'],
];
$('#map').innerHTML = MAP.map(([t, txt, ex]) => `<button class="flip"><div class="in"><div class="f" style="background:var(--s2);border-color:var(--line)"><small>Lecția</small><b style="font-family:var(--disp);font-size:1.15rem">${t}</b></div>
  <div class="b" style="background:var(--s1);border-color:var(--acc)"><span style="font-size:15px">${txt}</span><b style="margin-top:6px">${ex}</b></div></div></button>`).join('');
initPage(); // leagă și cărțile din hartă

/* ---------- Sortare ---------- */
const BINS = [['pos', 'Ion pozitiv'], ['neg', 'Ion negativ'], ['mol', 'Moleculă'], ['ion', 'Compus ionic']];
const ITEMS = [['Na⁺', 'pos'], ['Al³⁺', 'pos'], ['Ca²⁺', 'pos'], ['Cl⁻', 'neg'], ['O²⁻', 'neg'], ['S²⁻', 'neg'], ['H₂O', 'mol'], ['NH₃', 'mol'], ['Cl₂', 'mol'], ['NaCl', 'ion'], ['CaO', 'ion'], ['MgCl₂', 'ion']];
const WHY = { pos: 'are mai puțini electroni decât protoni', neg: 'are mai mulți electroni decât protoni', mol: 'e format numai din nemetale care pun electroni în comun', ion: 'e format dintr-un metal și un nemetal, adică din ioni' };
$('#bins').innerHTML = BINS.map(([k, t]) => `<button class="case" data-bin="${k}" style="cursor:pointer;color:inherit;font:inherit;text-align:left;min-height:120px"><b>${t}</b><div class="picker" data-got></div></button>`).join('');
let sel = null, errors = 0;
shuffle(ITEMS).forEach(([s, k]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = s; b.dataset.k = k;
  b.onclick = () => { $$('#pool .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); sel = b; }; $('#pool').append(b); });
$$('[data-bin]').forEach(bin => bin.onclick = () => {
  const fb = $('#sortFb'); if (!sel) { fb.className = 'fb'; fb.textContent = 'Întâi apasă pe o substanță de sus, apoi pe cutie.'; return; }
  if (sel.dataset.k === bin.dataset.bin) { const got = document.createElement('span'); got.className = 'chip'; got.textContent = sel.textContent; sel.remove(); $('[data-got]', bin).append(got); fb.className = 'fb ok';
    fb.textContent = $('#pool').children.length ? `Da: ${sel.textContent} ${WHY[sel.dataset.k]}.` : `Gata, toate 12! ${errors ? `Ai greșit de ${errors} ori pe drum.` : 'Fără nicio greșeală.'}`; }
  else { errors++; fb.className = 'fb no'; fb.textContent = `Nu: ${sel.textContent} ${WHY[sel.dataset.k]}.`; sel.classList.add('shake'); const s = sel; setTimeout(() => s.classList.remove('shake'), 400); }
  sel.setAttribute('aria-pressed', false); sel = null;
});

/* ---------- Misiunea mixtă ---------- */
const U4 = ['metalele', 'nemetalele', 'compusii-ionici', 'moleculele', 'valenta', 'formulele', 'masa-molara', 'calcule', 'ioni-molecule'];
mountQuest($('#quest'), 'ioni-molecule', () => pickQuestions(U4.flatMap(k => BANK[k]), 10));

/* ---------- Pas cu pas: clorul cu un metal și cu un nemetal ---------- */
{
  const at = (id, x, sym, r = 32) => `<circle id="${id}" cx="${x}" cy="120" r="${r}" fill="#1a2440" stroke="${COL.acc}" stroke-opacity=".4"/><text x="${x}" y="131" text-anchor="middle" font-size="28" font-weight="800" fill="#eef1f8">${sym}</text>`;
  const e = (id, x, y, f = COL.e) => `<circle id="${id}" cx="${x}" cy="${y}" r="7" fill="${f}"/>`;
  const T = (id, x, y, t, fill, size = 17) => `<text id="${id}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill}" opacity="0">${t}</text>`;
  $('#twoSvg').innerHTML = `<line x1="300" y1="20" x2="300" y2="240" stroke="#2a3658" stroke-width="2"/>` +
    T('hm', 150, 34, 'metal + nemetal', '#a7b1c9', 15) + T('hn', 450, 34, 'nemetal + nemetal', '#a7b1c9', 15) +
    at('na', 90, 'Na') + at('cl1', 210, 'Cl') + e('eNa', 128, 108, '#ff6b5e') + e('eCl1', 172, 132) +
    at('h', 390, 'H') + at('cl2', 510, 'Cl') + e('eH', 428, 120, '#ff6b5e') + e('eCl2', 472, 120) +
    `<line id="bond" x1="422" y1="120" x2="478" y2="120" stroke="#eef1f8" stroke-width="6" stroke-linecap="round" opacity="0"/>` +
    T('qNa', 120, 80, '+', COL.p, 30) + T('qCl', 246, 80, '−', COL.acc, 34) +
    T('rL', 150, 200, 'Na⁺ Cl⁻ → NaCl', '#eef1f8', 19) + T('rL2', 150, 228, 'compus ionic', '#4ade9b', 16) +
    T('rR', 450, 200, 'H–Cl', '#eef1f8', 19) + T('rR2', 450, 228, 'moleculă', '#4ade9b', 16);
  mountSteps($('#twoSvg').parentElement, {
    steps: [
      ['Clorul', 'În ambele părți e un atom de clor, cu 7 electroni pe ultimul strat. Îi mai trebuie unul pentru octet. Arătăm doar electronii care contează.'],
      ['Cu sodiul', 'Sodiul e metal și cedează ușor electronul lui. Clorul îl primește: Na devine Na⁺, Cl devine Cl⁻.'],
      ['Compus ionic', 'Ionii cu sarcini opuse se atrag. Așa se formează NaCl, un compus ionic.'],
      ['Cu hidrogenul', 'Hidrogenul e nemetal și nu cedează electronul. El și clorul pun în comun câte un electron: o pereche comună.'],
      ['Moleculă', 'Perechea comună se scrie ca o liniuță: H–Cl. Rezultatul e o moleculă, nu ioni.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('#hm, #hn', { opacity: 1, duration: .5 }, 's0').to('#eCl1, #eCl2', { attr: { r: 10 }, yoyo: true, repeat: 1, duration: .3 }, 's0')
        .addLabel('s1', '+=.4').to('#eNa', { attr: { cx: 172, cy: 108 }, duration: 1.1, ease: 'power2.inOut' }, 's1')
        .to('#na', { attr: { r: 24 }, duration: .5 }, 's1+=.8').to('#cl1', { attr: { r: 38 }, duration: .5 }, '<')
        .to('#qNa, #qCl', { opacity: 1, duration: .4 }, 's1+=1')
        .addLabel('s2', '+=.4').to('#rL, #rL2', { opacity: 1, duration: .5 }, 's2')
        .addLabel('s3', '+=.6').to('#eH', { attr: { cx: 450, cy: 110 }, duration: 1, ease: 'power2.inOut' }, 's3').to('#eCl2', { attr: { cx: 450, cy: 130 }, duration: 1, ease: 'power2.inOut' }, 's3')
        .addLabel('s4', '+=.4').to('#eH, #eCl2', { opacity: 0, duration: .4 }, 's4').to('#bond', { opacity: 1, duration: .4 }, 's4+=.2').to('#rR, #rR2', { opacity: 1, duration: .5 }, 's4+=.3')
        .addLabel('s5', '+=.6');
    },
    final() {
      $('#eNa').setAttribute('cx', 172); $('#na').setAttribute('r', 24); $('#cl1').setAttribute('r', 38);
      ['eH', 'eCl2'].forEach(id => $('#' + id).setAttribute('opacity', 0));
      ['hm', 'hn', 'qNa', 'qCl', 'rL', 'rL2', 'bond', 'rR', 'rR2'].forEach(id => $('#' + id).setAttribute('opacity', 1));
    },
  });
}
