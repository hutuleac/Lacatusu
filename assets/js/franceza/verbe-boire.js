import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { de, maj, partitif, present, PRON } from './gram.js';
const quest = lesson('verbe-boire');
heroRows([
  ['je bois', 'nous buvons', '#5ad1ff', 'boi- / buv-', 'je / nous', 'oi devine u.'], ['tu bois', 'vous buvez', '#ffd23f', '-s / -ez', 'tu / vous', 'Vous buvez du thé ?'], ['il boit', 'ils boivent', '#ff6b5e', '-t / -vent', 'il / ils', 'La ils revine oi.'],
]);
const B = [['thé', 'm'], ['limonade', 'f'], ['eau', 'f'], ['jus de pomme', 'm']];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Forma', ['afirmativ', 'negativ']], ['Băutura', B.map(b => b[0])]], (i, f, j) => { const p = maj(PRON[i]), v = present('boire', i), [w, g] = B[j]; return { t: f ? `${p} ne ${v} pas ${de(w)}.` : `${p} ${v} ${partitif(w, g)}.`, e: f ? 'Negativ: partitivul devine *de* sau *d\'*.' : i === 3 || i === 4 ? '*nous, vous* → *buv-*' : i === 5 ? '*ils* → *boivent*' : 'Singular: *boi-*.' }; });
mountSort($('#sort'), {
  bins: [['b', 'on le boit'], ['m', 'on le mange']],
  items: [['du thé au citron', 'b', 'Ceai cu lămâie.'], ['du jus de raisin', 'b', 'Suc de struguri.'], ["de l'eau gazeuse", 'b', 'Apă minerală carbogazoasă.'], ['un chocolat chaud', 'b', 'Ciocolată caldă.'], ['du yaourt aux cerises', 'm', 'Cu lingurița.'], ['une tartine', 'm', 'Pâine cu unt sau gem.'], ['une tablette de chocolat', 'm', 'O tabletă de ciocolată.']],
});
mountOrder($('#ordine'), [
  { ro: 'Beți ceai dimineața?', w: ['Vous', 'buvez', 'du thé', 'le matin'], ok: ['le matin vous buvez du thé', 'buvez vous du thé le matin'], x: ['boivez'], e: '*vous buvez*' },
  { ro: 'Ei nu beau cafea.', w: ['Ils', 'ne', 'boivent', 'pas', 'de café'], x: ['du café', 'buvent'], e: 'Negație: *de*.' },
]);
mountWrite($('#scrieQ'), [
  ['*Nous … (boire) de l\'eau.*', ['buvons', "Nous buvons de l'eau"], '*buv-* + *ons*'],
  ['*Les chats … (boire) du lait.*', ['boivent', 'Les chats boivent du lait'], '*ils boivent*'],
  ['*Il … (boire) trop vite.*', ['boit', 'Il boit trop vite'], '*-t*'],
]);
quest();
