import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('future-forms');
heroRows([
  ['The bus leaves at 7.', 'orar', '#a9b4c9', 'Orar: present simple', 'Orar', 'Trenuri, filme, cursuri: programul e fix.'], ["I'm meeting Dan.", 'plan fixat', '#4ade80', 'Plan fixat: present continuous', 'Plan fixat', 'E în agendă, cu oră și cu cineva.'],
  ["I'm going to try.", 'intenție', '#ffd23f', 'Intenție: going to', 'Intenție', 'Te-ai hotărât dinainte, dar nu e nimic fixat.'], ["I'll help you!", 'pe loc', '#5ad1ff', 'Hotărâre pe loc: will', 'Pe loc', 'Chiar acum ți-a venit ideea.'],
]);
const L = [['orar', "The film starts at six.", 'Filmul începe la șase.', "Mum's yoga class starts at six.", 'Cursul de yoga al mamei începe la șase.', 'Un program fix: *present simple*.'], ['bilete cumpărate', "I'm flying to Rome on Friday.", 'Zbor la Roma vineri.', "Mum's flying to Rome on Friday.", 'Mama zboară la Roma vineri.', 'Biletul e luat: *present continuous*.'], ['o intenție', "I'm going to learn Italian.", 'Am de gând să învăț italiana.', "Mum's going to learn Italian.", 'Mama are de gând să învețe italiana.', 'Hotărât, dar nefixat: *going to*.'], ['sună la ușă', "I'll open it!", 'Deschid eu!', "Mum will open it.", 'O să deschidă mama.', 'Hotărâre pe loc: *will*.']];
mountLab($('#lab'), [['Situația', L.map(l => l[0])], ['Cine', ['eu', 'mama']]], (i, w) => ({ t: L[i][1 + w * 2], ro: L[i][2 + w * 2], e: L[i][5] }));
mountSort($('#sort'), {
  bins: [['s', 'Orar'], ['c', 'Plan fixat'], ['g', 'Intenție'], ['w', 'Pe loc']],
  items: [['The lesson ends at ten to nine.', 's', 'Programul școlii.'], ['Our plane lands at 14.20.', 's', 'Orarul avionului.'], ["I'm seeing the doctor at four today.", 'c', 'Programare făcută.'], ["We're having lunch with Gran on Sunday.", 'c', 'Stabilit cu bunica.'], ["I'm going to be a vet one day.", 'g', 'Ce vrei să faci.'], ["She's going to tidy her room this weekend.", 'g', 'Are de gând.'], ["It's heavy? Wait, I'll carry it.", 'w', 'Te oferi acum.'], ["You've got no pen? I'll give you mine.", 'w', 'Te oferi acum.']],
});
mountOrder($('#ordine'), [
  { ro: 'Mă întâlnesc cu Ana la cinci. (e stabilit)', w: ["I'm", 'meeting', 'Ana', 'at five'], ok: ["at five I'm meeting Ana"], x: ['meet'], e: 'Plan fixat: *present continuous*.' },
  { ro: 'Trenul pleacă la opt.', w: ['The train', 'leaves', 'at eight'], ok: ['at eight the train leaves'], x: ['leave'], e: 'Orar: *present simple*, cu -s.' },
  { ro: 'Am de gând să economisesc bani.', w: ["I'm", 'going', 'to', 'save', 'money'], x: ['saving'], e: '*going to* + verb simplu.' },
]);
mountWrite($('#scrieQ'), [
  ['Colegul tău a scăpat cărțile. Te oferi: *Wait, I … (help) you!*', ["'ll help", 'will help', "I'll help you", 'I will help you', "Wait, I'll help you!"], 'Hotărâre pe loc.'],
  ['Orar: *The museum … (open) at ten tomorrow.*', ['opens', 'The museum opens at ten tomorrow'], 'Present simple, cu -s.'],
  ['Intenție: *She … (be) going to buy a bike.* Scrie forma lui *be*.', ['is', "'s", "She's going to buy a bike", 'She is going to buy a bike'], 'Fără *be*, *going to* nu merge.'],
]);
quest();
