import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';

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
  b.onclick = e => { e.stopPropagation(); if (b.closest('[data-got]')) return; $$('#pool .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); sel = b; }; $('#pool').append(b); });
$$('[data-bin]').forEach(bin => bin.onclick = () => {
  const fb = $('#sortFb'); if (!sel) { fb.className = 'fb'; fb.textContent = 'Întâi apasă pe o substanță de sus, apoi pe cutie.'; return; }
  if (sel.dataset.k === bin.dataset.bin) { sel.setAttribute('aria-pressed', false); $('[data-got]', bin).append(sel); fb.className = 'fb ok';
    fb.textContent = $('#pool').children.length ? `Da: ${sel.textContent} ${WHY[sel.dataset.k]}.` : `Gata, toate 12! ${errors ? `Ai greșit de ${errors} ori pe drum.` : 'Fără nicio greșeală.'}`; }
  else { errors++; fb.className = 'fb no'; fb.textContent = `Nu: ${sel.textContent} ${WHY[sel.dataset.k]}.`; sel.classList.add('shake'); const s = sel; setTimeout(() => s.classList.remove('shake'), 400); }
  sel = null;
});

/* ---------- Misiunea mixtă ---------- */
const U4 = ['metalele', 'nemetalele', 'compusii-ionici', 'moleculele', 'valenta', 'formulele', 'masa-molara', 'calcule', 'ioni-molecule'];
mountQuest($('#quest'), 'ioni-molecule', () => pickQuestions(U4.flatMap(k => BANK[k]), 10));
