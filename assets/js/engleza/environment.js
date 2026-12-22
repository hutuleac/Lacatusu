import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('environment');
heroRows([
  ['reduce', 'folosește mai puțin', '#4ade80', '1. Cel mai mult ajută', 'reduce', 'Ce nu cumperi nu devine gunoi.'], ['reuse', 'folosește din nou', '#5ad1ff', '2. Aceeași sticlă, iar', 'reuse', '/ˌriːˈjuːz/: re- = din nou.'], ['recycle', 'reciclează', '#ffd23f', '3. Când nu se mai poate altfel', 'recycle', 'Materialul devine altceva, dar cere energie.'],
]);
mountCards($('#carti'), [
  ['the environment', 'mediul', 'Mereu cu *the*.'], ['pollution', 'poluare', 'Verbul: *to pollute*.'], ['climate change', 'schimbările climatice', '/ˈklaɪmət/'], ['litter', 'gunoi aruncat pe jos', '*Don\'t drop litter!*'], ['a bin', 'un coș de gunoi', '*a recycling bin*'],
  ['a forest', 'o pădure', 'Mai mică: *a wood*.'], ['a flood', 'o inundație', ''], ['a drought', 'o secetă', '/draʊt/'], ['solar energy', 'energie solară', ''], ['to protect', 'a proteja', '*protect the environment*'],
]);
mountSort($('#sort'), {
  bins: [['g', 'glass'], ['p', 'paper'], ['m', 'metal'], ['l', 'plastic']],
  items: [['a window', 'g', 'glass = sticlă'], ['a jam jar', 'g', 'a jar = un borcan'], ['a newspaper', 'p', 'paper = hârtie'], ['an egg box', 'p', 'De obicei, din carton.'], ['a drinks can', 'm', 'a can = o cutie, o doză'], ['a key', 'm', 'metal'], ['a shampoo bottle', 'l', 'plastic'], ['a toy brick', 'l', 'plastic, de cele mai multe ori']],
});
mountSort($('#sort2'), {
  bins: [['r', 'reduce'], ['u', 'reuse'], ['c', 'recycle']],
  items: [['You turn off the tap while you brush your teeth.', 'r', 'Folosești mai puțină apă.'], ['You buy only what you need.', 'r', 'Cumperi mai puțin.'], ['You keep pencils in an old jam jar.', 'u', 'Borcanul are o viață nouă.'], ['You give your old coat to your cousin.', 'u', 'Haina se poartă din nou.'], ['You put cans in the special bin.', 'c', 'Metalul se topește și devine altceva.'], ['Old newspapers become new paper.', 'c', 'Materialul se transformă.']],
});
mountOrder($('#ordine'), [
  { ro: 'Trebuie să protejăm mediul.', w: ['We', 'must', 'protect', 'the', 'environment'], x: ['to'], e: '*must* + verb simplu.' },
  { ro: 'Nu arunca gunoi pe jos.', w: ["Don't", 'drop', 'litter'], x: ['litters'], e: '*litter* e nenumărabil.' },
  { ro: 'Pune sticla aia de plastic în coș.', w: ['Put', 'that', 'plastic', 'bottle', 'in the bin'], x: ['of'], e: 'Materialul stă înainte: *a plastic bottle*.' },
]);
mountWrite($('#scrieQ'), [['Completează cu un cuvânt: *Don\'t throw that jar away! We can … it.* („a folosi din nou”)', ['reuse', 'We can reuse it'], 'Începe cu *re-*.'], ['Scrie în engleză: „un coș de gunoi”.', ['a bin', 'bin', 'a rubbish bin', 'a dustbin', 'a litter bin'], 'Trei litere, după *a*.'], ['Substantivul de la *pollute*.', ['pollution'], 'Se termină în *-ion*.']]);
quest();
