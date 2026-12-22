import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('music-of-ireland');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', lay(0, `<circle cx="80" cy="140" r="62" fill="#a9b4c9"/><circle cx="80" cy="140" r="47" fill="${Y}"/><path d="M62 172V112q20-16 38 4-10 14-6 28 2 16-30 28z" fill="none" stroke="#0b1020" stroke-width="6" stroke-linejoin="round"/>` + [70, 79, 88].map((x, i) => ln([x, 110], [x, 166 - i * 7], '#0b1020', 2)).join('') + tx(80, 232, 'a harp', Y, 18)) +
  lay(1, `<ellipse cx="200" cy="146" rx="33" ry="44" fill="${V}"/>` + ln([200, 106], [222, 66], '#e8edf7', 8) + ln([220, 170], [240, 208], '#e8edf7', 6) + ln([208, 178], [220, 212], '#e8edf7', 6) + `<path d="M150 150l20-14v34z" fill="#a9b4c9"/>` + tx(200, 240, 'uilleann pipes', V, 16)) +
  lay(2, `<circle cx="322" cy="140" r="50" fill="${B}"/><circle cx="322" cy="140" r="41" fill="#e8edf7"/>` + ln([300, 156], [346, 128], '#46557f', 8) + tx(322, 232, 'a bodhrán', B, 18)),
  [['Harpa, pe monede', Y], ['Cimpoiul uilleann', V], ['Toba bodhrán', B]], [['The harp', 'E simbolul Irlandei și apare pe monedele ei.'], ['The pipes', 'Aerul vine din mișcarea brațului, nu din suflat.'], ['The drum', 'Se ține pe genunchi și se bate cu un băț scurt.']]);
mountCards($('#carti'), [
  ['a harp', 'o harpă', '*play the harp*'], ['a coin', 'o monedă', 'Bancnotă: *a banknote*.'], ['a symbol', 'un simbol', '/ˈsɪmbəl/'], ['to blow', 'a sufla', '*blow, blew, blown*'], ['an elbow', 'un cot', 'La braț.'], ['skin', 'piele', 'La tobă și la om.'],
  ['a stick', 'un băț', ''], ['a heartbeat', 'o bătaie a inimii', '*heart* + *beat*'], ['the host', 'gazda', 'Țara care primește concursul.'], ['a contest', 'un concurs', 'Sinonim: *a competition*.'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Why is there a harp on Irish coins?', 1, 'E simbolul Irlandei.'], ['Where can you see the old harp?', 2, 'La Trinity College, în Dublin.'], ['How do the uilleann pipes get air?', 5, 'Din mișcarea brațului: *with your arm*.'],
  ['How do you play the bodhrán?', 7, 'Pe genunchi, cu un băț scurt.'], ['What happened during the Eurovision break in 1994?', 10, 'S-au arătat șapte minute de dans irlandez.'], ['Is Riverdance still travelling?', 11, 'Da: *it has been travelling … since then*.'],
]);
mountSort($('#sort'), {
  bins: [['h', 'the harp'], ['p', 'the uilleann pipes'], ['b', 'the bodhrán']],
  items: [['You can find it on a coin.', 'h', 'Simbolul de pe monede.'], ['It has strings.', 'h', 'Harpa are corzi: strings.'], ["You don't blow, but it needs air.", 'p', 'Aerul vine din mișcarea brațului.'], ['You can talk while you play it.', 'p', 'Gura rămâne liberă, spre deosebire de cimpoiul scoțian.'], ['You hit it with a stick.', 'b', 'E o tobă.'], ['It is round and has a skin.', 'b', 'O tobă rotundă, cu piele pe o parte.']],
});
mountOrder($('#ordine'), [
  { ro: 'Harpa este simbolul Irlandei.', w: ['The harp', 'is', 'the symbol', 'of', 'Ireland'], x: ['the Ireland'], e: '*Ireland*, fără articol.' },
  { ro: 'Poți cânta din gură în timp ce cânți la cimpoi.', w: ['You', 'can', 'sing', 'while', 'you', 'are playing', 'the pipes'], ok: ['while you are playing the pipes you can sing'], x: ['during'], e: '*while* + propoziție; *during* + substantiv.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Nobody spoke … the concert.* („în timpul”)', ['during', 'Nobody spoke during the concert'], 'Urmează un substantiv, deci nu *while*.'],
  ['Scrie adjectivul de la *Ireland*.', ['Irish'], 'Cu majusculă, terminat în *-ish*.'],
]);
quest();
