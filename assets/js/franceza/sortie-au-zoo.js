import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('sortie-au-zoo');
heroRows([
  ['Regarde !', 'uite!', '#5ad1ff', 'Uite!', 'Uite!', 'Regarde le lion !'], ['Quelle girafe !', 'ce girafă!', '#ffd23f', 'quel + substantiv', 'Quelle', 'Fără articol după quel.'], ['Comme il est beau !', 'ce frumos e!', '#4ade80', 'comme + propoziție', 'Comme', 'Comme il court vite !'], ["J'ai peur !", 'mi-e frică!', '#ff6b5e', 'Mi-e frică!', 'Frică', 'avoir peur de'],
]);
mountCards($('#carti'), [
  ['une cage', 'o cușcă', ''], ['un enclos', 'un țarc', ''], ['un soigneur', 'un îngrijitor', 'Feminin: *une soigneuse*.'], ['nourrir', 'a hrăni', ''], ['un panneau', 'un panou', ''], ['interdit', 'interzis', ''], ['sauvage', 'sălbatic', ''], ['avoir peur de', 'a-i fi frică de', ''], ['un petit', 'un pui (de animal)', ''], ['drôle', 'amuzant', ''],
]);
mountSort($('#sort'), {
  bins: [['o', 'ai voie'], ['n', 'e interzis']],
  items: [['Vous pouvez prendre des photos.', 'o', 'Fotografii, da.'], ['Regardez les animaux en silence.', 'o', 'Privește, dar în liniște.'], ['Les pique-niques sont autorisés.', 'o', 'autorisé = permis'], ['Défense de nourrir les singes.', 'n', 'défense de = interzis'], ['Il est interdit de courir.', 'n', 'interdit de + infinitiv'], ['Ne frappez pas sur la vitre.', 'n', 'Nu bateți în geam.'], ['Les chiens ne sont pas admis.', 'n', 'Câinii nu au voie.']],
});
mountDialog($('#chat'), [
  { who: 'Nina', says: 'Regarde, une girafe ! Elle mange des feuilles tout en haut.', opts: [['Oh, comme elle est grande !', true, '*comme* + propoziție.'], ['Oh, quel elle est grande !', false, '*quel* stă lângă un substantiv.'], ['Oh, comment grande !', false, '*comment* întreabă „cum”.']] },
  { who: 'Nina', says: 'Et là-bas ? C\'est quoi, ce petit animal roux ?', opts: [["C'est un écureuil. Quelle belle queue !", true, 'Coada e feminină: *quelle*.'], ["C'est un écureuil. Quel belle queue !", false, '*la queue* → *quelle*.'], ["C'est jeudi.", false, 'Întreabă ce animal e.']] },
  { who: 'Nina', says: 'Je veux lui donner mon sandwich.', opts: [["Non, c'est interdit de nourrir les animaux.", true, '*interdit de* + infinitiv.'], ["Non, c'est interdit nourrir.", false, 'Lipsește *de*.'], ['Oui, et une glace aussi !', false, 'Mâncarea noastră le face rău.']] },
  { who: 'Nina', says: 'D\'accord. On va voir les serpents ?', opts: [["Vas-y sans moi, j'ai peur des serpents !", true, '*avoir peur de* + *les* = *des*.'], ['Je suis peur des serpents.', false, 'Se spune *avoir peur*.'], ['Les serpents ont une cravate.', false, 'Amuzant, dar nu răspunde.']] },
  { who: 'Nina', says: 'Bon, alors on commence par les singes. Ils sont si drôles !' },
]);
mountOrder($('#ordine'), [
  { ro: 'Ce animal frumos!', w: ['Quel', 'bel', 'animal'], x: ['un', 'beau'], e: '*beau* devine *bel* înaintea unei vocale.' },
  { ro: 'E interzis să hrănești animalele.', w: ['Il est interdit', 'de', 'nourrir', 'les animaux'], x: ['à'], e: '*interdit de*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu *quel* sau *quelle*: *… belle surprise !*', ['quelle', 'Quelle belle surprise'], '*une surprise*'],
  ['Completează cu un cuvânt: *J\'ai … des araignées.* („frică”)', ['peur', "J'ai peur des araignées"], '*avoir peur de*'],
]);
quest();
