import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('portable-textos');
heroRows([
  ['slt', 'salut', '#5ad1ff', 'Doar consoanele', 'slt', 'Vocalele dispar.'], ['stp', "s'il te plaît", '#ffd23f', 'Primele litere', 'stp', 'Către un adult: svp (vous).'], ['2m1', 'demain', '#4ade80', 'Citit cu voce tare', '2m1', 'deux + m + un = demain'], ['A+', 'à plus tard', '#c084fc', 'Pe mai târziu', 'A+', 'à plus'],
]);
mountCards($('#carti'), [
  ['un texto', 'un mesaj scris', 'Sau *un SMS*.'], ['un appel', 'un apel', ''], ['une sonnerie', 'o sonerie, un ton de apel', ''], ['la batterie', 'bateria', "*Je n'ai plus de batterie.*"], ['recharger', 'a încărca', ''], ['un numéro', 'un număr (de telefon)', 'Cantitatea: *un nombre*.'], ['décrocher', 'a răspunde la telefon', 'Literal: a scoate din cui.'], ['raccrocher', 'a închide (apelul)', ''], ['un réseau social', 'o rețea socială', '*des réseaux sociaux*'], ['une pièce jointe', 'un fișier atașat', ''],
]);
mountSort($('#sort'), {
  bins: [['a', 'unui prieten'], ['p', 'unui profesor']],
  items: [['Slt ! T où ?', 'a', "Salut ! T'es où ?"], ['Bonjour monsieur, je suis malade.', 'p', 'Cuvinte întregi și monsieur.'], ['Mdr ! Trop drôle !', 'a', 'mort de rire'], ['Cordialement, Ana Popescu', 'p', 'O încheiere oficială.'], ['Je vous envoie mon devoir.', 'p', 'vous: politicos.'], ['On se voit 2m1 ?', 'a', 'demain'], ['Merci bcp, A+ !', 'a', 'beaucoup, à plus']],
});
mountOrder($('#ordine'), [
  { ro: 'Îți trimit un mesaj mâine.', w: ['Je', "t'envoie", 'un texto', 'demain'], ok: ["demain je t'envoie un texto"], x: ["t'appelle"], e: '*envoyer un texto*' },
  { ro: 'Nu mai am baterie.', w: ['Je', "n'ai", 'plus', 'de batterie'], x: ['la'], e: '*ne … plus de* = nu mai … deloc.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie întreg: *slt*', ['salut'], 'Vocalele înapoi la loc.'],
  ['Scrie întreg: *stp*', ["s'il te plaît", "s'il te plait"], '„Te rog”, unui prieten.'],
  ['Scrie întreg: *bcp*', ['beaucoup'], 'Se aude „bocu”.'],
  ['Scrie întreg: *2m1*', ['demain'], '„Mâine”.'],
]);
quest();
