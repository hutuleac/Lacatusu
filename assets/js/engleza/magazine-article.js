import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('magazine-article');
heroRows([
  ['How many…?', 'întrebarea', '#ffd23f', '1. Prinde cititorul', 'Întrebarea', 'Direct, despre cititor.'], ['Unless we…', 'problema', '#ff6b5e', '2. Un fapt, nu o sperietură', 'Problema', 'Ce se întâmplă dacă nu facem nimic.'], ['You could…', 'soluțiile', '#4ade80', '3. Două-trei lucruri ușoare', 'Soluțiile', 'First… Second… You could also…'], ["Why don't you…?", 'îndemnul', '#5ad1ff', '4. Un pas pentru azi', 'Îndemnul', 'Ultima propoziție rămâne în minte.'],
]);
mountSeq($('#ordine'), [['Where does your plastic bottle go?', 'Întâi titlul, sub formă de întrebare.'], ['You drink the water in five minutes, but the bottle stays here for hundreds of years.', 'Problema: *the bottle* din titlu.'], ['So what can we do about it?', 'Întrebarea care duce la soluții.'], ['First, bring your own bottle to school. Second, ask for a water tap in the hall.', 'Soluțiile, cu *First* și *Second*.'], ['Why don\'t you try it tomorrow?', 'La sfârșit, îndemnul.']], '', 'Articolul e complet.');
mountSort($('#sort'), {
  bins: [['b', 'Începe bine'], ['s', 'Începe slab']],
  items: [['When did you last walk to school?', 'b', 'Întrebare directă.'], ['Imagine your street without a single tree.', 'b', 'Cititorul vede imaginea.'], ['There are 27 plastic bags in my kitchen. I counted.', 'b', 'Un detaliu concret.'], ['Nature is very important for us all.', 's', 'Prea general.'], ['In this article I will write about nature.', 's', 'Anunță, nu începe.'], ['I had to write this for homework.', 's', 'Nu-l interesează pe cititor.']],
});
mountDraft($('#draft'), $('#lista'), 'ia-engleza7-mediu', t => checkText(t, [
  ['Un titlu pe primul rând', /^\s*\S[^\n]{3,60}\n+\s*\S/], ['Cel puțin două întrebări', /\?[\s\S]*\?/], ['Soluții în ordine: *First… Second…* sau *also*', /\b(first|second|also|finally)\b/i], ['*could*, *may* sau *might*', /\b(could|may|might)\b/i],
  ['*if* sau *unless*', /\b(if|unless)\b/i], ['Cuvinte despre mediu: *energy, waste, recycle, water*…', /\b(energy|wast\w+|recycl\w+|reus\w+|water|plastic|pollution|litter|rubbish|trees?|environment|planet)\b/i],
], 90, 150));
quest();
