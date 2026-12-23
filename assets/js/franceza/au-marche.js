import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('au-marche');
heroRows([
  ['Bonjour madame !', 'saluți', '#4ade80', 'Saluți', 'Saluți', 'Fără salut, pari nepoliticos.'], ['Je voudrais…', 'ceri', '#ffd23f', 'Ceri', 'Ceri', "Je voudrais un kilo de pommes, s'il vous plaît."], ['Ça fait combien ?', 'plătești', '#5ad1ff', 'Întrebi prețul', 'Prețul', 'Ça fait trois euros.'], ['Merci, au revoir !', 'mulțumești', '#c084fc', 'Mulțumești', 'Mulțumești', 'Sau: bonne journée !'],
]);
mountCards($('#carti'), [
  ['Vous désirez ?', 'Ce doriți?', ''], ['Je voudrais…', 'Aș vrea…', ''], ['Ça fait combien ?', 'Cât face?', ''], ['Et avec ceci ?', 'Și altceva?', ''], ["C'est tout, merci.", 'Asta e tot, mulțumesc.', ''], ['la monnaie', 'restul; mărunțișul', 'Banii: *l\'argent*.'], ['le marché', 'piața', ''], ['un client, une cliente', 'un client, o clientă', ''], ['cher, chère', 'scump, scumpă', ''], ['Voilà !', 'Poftim!', ''],
]);
mountSort($('#sort'), {
  bins: [['v', 'le vendeur'], ['c', 'le client']],
  items: [['Vous désirez ?', 'v', 'Te întreabă ce dorești.'], ['Et avec ceci ?', 'v', 'Te întreabă dacă mai vrei ceva.'], ['Voilà votre monnaie.', 'v', 'Îți dă restul.'], ['Ça fait quatre euros.', 'v', 'Îți spune prețul.'], ['Ça fait combien ?', 'c', 'Întrebi prețul.'], ['Je voudrais du raisin.', 'c', 'Ceri struguri.'], ["C'est tout, merci.", 'c', 'Ai terminat cumpărăturile.']],
});
mountDialog($('#chat'), [
  { who: 'La vendeuse', says: 'Bonjour ! Vous désirez ?', opts: [["Bonjour madame. Je voudrais un kilo de pommes, s'il vous plaît.", true, 'Salut, *je voudrais*, *s\'il vous plaît*: perfect.'], ['Donne des pommes !', false, 'Prea brusc. Încearcă *je voudrais*.'], ['Je voudrais un kilo des pommes.', false, 'După o cantitate, doar *de*.']] },
  { who: 'La vendeuse', says: 'Voilà vos pommes. Et avec ceci ?', opts: [['Une barquette de fraises, merci.', true, '*une barquette* = o caserolă.'], ['Avec ma sœur.', false, 'Întreabă ce mai cumperi, nu cu cine ești.'], ['Oui, je suis tout.', false, 'Ca să termini: *C\'est tout*.']] },
  { who: 'La vendeuse', says: "D'accord. C'est tout ?", opts: [["Oui, c'est tout. Ça fait combien ?", true, 'Închei și întrebi prețul.'], ['Oui. Combien es-tu ?', false, 'Prețul: *Ça fait combien ?*'], ['Quelle heure est-il ?', false, 'Asta întreabă ora.']] },
  { who: 'La vendeuse', says: 'Ça fait quatre euros cinquante.', opts: [['Voilà cinq euros.', true, 'Dai banii cu *voilà*.'], ["C'est cinquante ans.", false, '*ans* sunt anii.'], ["Voilà cinq fraises.", false, 'Plătești cu bani: *cinq euros*.']] },
  { who: 'La vendeuse', says: 'Merci, et voilà votre monnaie : cinquante centimes. Bonne journée !' },
]);
mountOrder($('#ordine'), [
  { ro: 'Aș vrea un kilogram de piersici.', w: ['Je', 'voudrais', 'un kilo', 'de pêches'], x: ['des pêches'], e: 'Cantitate + *de*.' },
  { ro: 'Cât costă căpșunile?', w: ['Combien', 'coûtent', 'les fraises'], ok: ['les fraises coûtent combien'], x: ['coûte'], e: '*les fraises* → *coûtent*' },
  { ro: 'Asta e tot, mulțumesc.', w: ["C'est", 'tout,', 'merci'], ok: ["merci c'est tout,"], x: ['toute'], e: '*C\'est tout.*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Ça … combien ?*', ['fait', 'Ça fait combien', 'coûte'], '*Ça fait combien ?* sau *Ça coûte combien ?*'],
  ['Spune politicos: *Je veux du pain.* → *Je … du pain.*', ['voudrais', 'Je voudrais du pain'], '„Aș vrea”.'],
  ['Unui vânzător adult îi spui: *s\'il … plaît*', ['vous', "s'il vous plaît"], 'Unui prieten: *s\'il te plaît*.'],
]);
quest();
