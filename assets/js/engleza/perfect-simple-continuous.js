import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('perfect-simple-continuous');
heroRows([
  ["I've read", 'two books', '#ffd23f', 'How many? Rezultatul', 'How many', "Un număr sau ceva gata: I've read two books."], ["I've been reading", 'all day', '#5ad1ff', 'How long? Activitatea', 'How long', "Durata: I've been reading all day."],
  ["I've cooked.", "Dinner's ready!", '#4ade80', 'Rezultatul se vede', 'Rezultat', 'Mâncarea e gata.'], ["I've been cooking.", "I'm tired.", '#c084fc', 'Activitatea lasă urme', 'Urme', 'De aceea sunt obosit sau am făină pe mâini.'],
]);
const A = [["I've painted three walls.", 'Am vopsit trei pereți.', "I've been painting since breakfast.", 'Vopsesc de la micul dejun.', "I've been painting. That's why my hands are blue.", 'Am tot vopsit. De aceea am mâinile albastre.'], ["I've written two songs.", 'Am scris două cântece.', "I've been writing for hours.", 'Scriu de ore întregi.', "I've been writing. That's why my hand hurts.", 'Am tot scris. De aceea mă doare mâna.'], ["I've run five kilometres.", 'Am alergat cinci kilometri.', "I've been running for forty minutes.", 'Alerg de patruzeci de minute.', "I've been running. That's why I'm red.", 'Am alergat. De aceea sunt roșu la față.']];
mountLab($('#lab'), [['Activitatea', ['vopsit', 'scris', 'alergat']], ['Unde te uiți', ['Cât ai făcut', 'De cât timp', 'Ce urme a lăsat']]], (a, u) => ({ t: A[a][u * 2], ro: A[a][u * 2 + 1], e: ['Un număr: forma simplă.', 'O durată: forma continuă.', 'Urmele activității: forma continuă.'][u] }));
mountSort($('#sort'), {
  bins: [['s', "I've done"], ['c', "I've been doing"]],
  items: [['How many emails (you / send)?', 's', 'How many: rezultatul, numărat.'], ['I (eat) four biscuits.', 's', 'Patru: un număr.'], ['She (finish) her project.', 's', 'E gata.'], ['We (know) them for years.', 's', 'know: verb de stare.'], ['How long (you / wait)?', 'c', 'How long + activitate.'], ['It (snow) all night.', 'c', 'all night: durata.'], ["I'm wet. I (wash) the dog.", 'c', 'Urmele activității.']],
});
mountOrder($('#ordine'), [
  { ro: 'Am citit trei capitole azi.', w: ["I've", 'read', 'three chapters', 'today'], ok: ["today I've read three chapters"], x: ['been reading'], e: 'Trei: un număr, deci forma simplă.' },
  { ro: 'Se antrenează de dimineață.', w: ["She's", 'been', 'training', 'since', 'this morning'], x: ['trained'], e: 'Încă ține: forma continuă.' },
  { ro: 'De cât timp ai câinele ăsta?', w: ['How long', 'have', 'you', 'had', 'this dog'], x: ['been having'], e: '*have* = a deține: fără -ing.' },
]);
mountWrite($('#scrieQ'), [
  ['*I … (drink) three glasses of water today.*', ['have drunk', "'ve drunk", "I've drunk three glasses of water today", 'I have drunk three glasses of water today'], 'Un număr cere forma simplă.'],
  ['*They … (argue) all morning. I can\'t concentrate!*', ['have been arguing', "'ve been arguing", "They've been arguing all morning", 'They have been arguing all morning'], '*all morning* = durata.'],
  ['Completează cu *long* sau *many*: *How … songs have you learned?*', ['many', 'How many songs have you learned?'], 'Urmează un plural.'],
]);
quest();
