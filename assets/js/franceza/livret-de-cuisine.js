import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('livret-de-cuisine');
heroRows([
  ['Mélangez', 'amestecați', '#5ad1ff', '1. Amesteci', 'Amesteci', 'la farine et les œufs'], ['Ajoutez', 'adăugați', '#ffd23f', '2. Adaugi', 'Adaugi', 'le lait'], ['Versez', 'turnați', '#4ade80', '3. Torni', 'Torni', 'la pâte dans la poêle'], ['Faites cuire', 'coaceți', '#ff6b5e', '4. Gătești', 'Gătești', 'pendant vingt minutes'],
]);
mountSort($('#sort'), {
  bins: [['i', 'un ingrédient'], ['p', 'une étape']],
  items: [['250 g de farine', 'i', 'Cantitate + produs.'], ['une pincée de sel', 'i', 'Un praf de sare.'], ['trois œufs', 'i', 'Număr + produs.'], ['un demi-litre de lait', 'i', 'Jumătate de litru.'], ['Ajoutez le lait.', 'p', 'O comandă.'], ['Mélangez bien.', 'p', 'O comandă.'], ['Faites cuire dix minutes.', 'p', 'O comandă.'], ['Coupez les pommes.', 'p', 'O comandă.']],
});
mountSeq($('#ordine'), [['Voici la recette des crêpes, pour quatre personnes.', 'Întâi titlul.'], ['Il faut 250 g de farine, trois œufs et un demi-litre de lait.', 'Ingredientele.'], ["D'abord, mélangez la farine et les œufs.", '*D\'abord*: primul pas.'], ['Ensuite, ajoutez le lait petit à petit.', '*Ensuite*: al doilea pas.'], ['Puis, versez un peu de pâte dans une poêle chaude.', 'Aluatul e gata, îl torni.'], ['Faites cuire une minute de chaque côté.', 'Pe ambele părți.'], ['Enfin, ajoutez du sucre et servez !', '*Enfin*: ultimul pas.']], '', 'Poftă bună!');
mountDraft($('#draft'), $('#lista'), 'ia-franceza7-reteta', t => checkText(t, [
  ['Pentru câte persoane: *pour … personnes*', /pour .{1,14}personnes/i], ['O cantitate: *grammes de, litre de, cuillères de…*', /(grammes?|(?<!\p{L})k?g|litres?|cuillères?|pincée|tasses?|verres?) (de |d['’])/iu], ['Doi pași la imperativ: *mélangez, ajoutez…*', /(mélangez|ajoutez|versez|coupez|mettez|faites|battez|lavez|servez)[\s\S]+(mélangez|ajoutez|versez|coupez|mettez|faites|battez|lavez|servez)/i],
  ['Ordinea: *d\'abord, puis, ensuite, enfin*', /(d['’]abord|puis|ensuite|enfin)/i], ['Timpul: *minutes* sau *heures*', /(minute|heure)/i], ['Încheierea: *Bon appétit !*', /bon appétit/i],
], 40, 90));
quest();
