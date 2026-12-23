import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('lire-le-voyage');
heroRows([
  ['les portes', 'se ferment', '#ff6b5e', 'Ușile se închid', 'Problema', 'Luca e singur în vagon.'], ['une règle', 'descendre, attendre', '#ffd23f', 'O regulă simplă', 'Regula', 'Coboară la prima stație și așteaptă.'], ['« je suis perdu »', 'une dame aide', '#5ad1ff', 'Cere ajutor', 'Ajutorul', 'O doamnă în uniformă.'], ['ensemble', 'trois minutes après', '#4ade80', 'Împreună', 'Finalul', 'Următorul metrou.'],
]);
mountCards($('#carti'), [
  ['monter', 'a urca', ''], ['descendre', 'a coborî', ''], ['une porte', 'o ușă', ''], ['fermer', 'a închide', ''], ['une vitre', 'un geam', ''], ['un quai', 'un peron', 'Se citește „ké”.'], ['prochain', 'următor', 'Feminin: *prochaine*.'], ['perdu', 'pierdut', 'Feminin: *perdue*.'], ['tout de suite', 'imediat', ''], ['serrer dans ses bras', 'a strânge în brațe', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Pourquoi Luca est-il seul ?', 1, 'A urcat primul și ușile s-au închis.'], ['Comment Luca se sent-il ?', 2, 'Pare speriat.'], ['Quelle est la règle ?', 4, 'Cobori la stația următoare și aștepți pe peron.'], ['Combien de temps Luca attend-il ?', 5, 'Cam trei minute.'], ["Qu'est-ce que Luca a dit à la dame ?", 7, '„Bună ziua, doamnă, m-am pierdut.”'], ['Quel conseil Ana donne-t-elle ?', 9, 'Data viitoare să urce ultimul.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [['Luca monte avant Ana.', 'v', 'Luca monte le premier'], ['Le père panique.', 'f', 'Son père reste calme'], ['La famille a une règle.', 'v', 'On a une règle.'], ['Luca descend au terminus.', 'f', 'à la prochaine station'], ['Une dame est avec Luca.', 'v', 'une dame en uniforme'], ['Luca a dix ans.', 'n', 'Doar „petit frère”.'], ['Ils vont au Louvre.', 'n', 'Textul nu spune unde merg.']],
});
mountOrder($('#ordine'), [
  { ro: 'Coborâm la stația următoare.', w: ['Nous descendons', 'à la', 'prochaine', 'station'], x: ['prochain'], e: 'Feminin.' },
  { ro: 'Ușile se închid.', w: ['Les portes', 'se', 'ferment'], x: ['ferme'], e: 'Plural.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt, vorbește o fată: *Je suis ….* („pierdută”)', ['perdue', 'Je suis perdue'], 'Cu *-e*.'],
  ['Scrie opusul lui *monter*.', ['descendre'], 'A coborî.'],
]);
quest();
