import { $, lesson, heroRows, mountDraft, mountLab, mountSeq } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('un-menu-francais');
heroRows([
  ['Comme entrée,', 'une salade', '#4ade80', 'Entrée', 'Entrée', 'Ceva proaspăt.'], ['Comme plat,', 'du poulet', '#ff6b5e', 'Plat', 'Plat', 'Ceva consistent.'], ['Comme dessert,', 'une tarte', '#c084fc', 'Dessert', 'Dessert', 'Ceva dulce.'], ['Pour boire,', "de l'eau", '#5ad1ff', 'Boisson', 'Băutura', 'Pour boire, il y a…'],
]);
const E = [['une salade verte', 1], ["une soupe à l'oignon", 1], ['des crudités', 1]], F = [['du saumon avec du riz', 0], ['un gratin de légumes', 1], ['du poulet avec des frites', 0]], G = [['une salade de fruits', 1], ['une mousse au chocolat', 0], ['une tarte aux pommes', 1]];
mountLab($('#lab'), [['Entrée', E.map(x => x[0])], ['Plat', F.map(x => x[0])], ['Dessert', G.map(x => x[0])]], (i, j, k) => ({ t: `Comme entrée, il y a ${E[i][0]}. Comme plat, ${F[j][0]}. Comme dessert, ${G[k][0]}.`, e: `Feluri cu fructe sau legume: ${E[i][1] + F[j][1] + G[k][1]} din 3.` }));
mountSeq($('#ordine'), [["Bonsoir ! Une table pour deux, s'il vous plaît.", 'Întâi ceri o masă.'], ['Voilà la carte.', 'Primești meniul.'], ['Comme entrée, je voudrais la salade.', 'Comanzi primul fel.'], ['Et comme plat, le saumon.', '*Et*: continui comanda.'], ["Mmm, c'est très bon !", 'Mănânci.'], ["L'addition, s'il vous plaît.", 'Ceri nota de plată.']], '', 'Ai cinat la restaurant.');
mountDraft($('#draft'), $('#lista'), 'ia-franceza7-meniu', t => checkText(t, [
  ['Un început: *Bienvenue* sau *Voici*', /(bienvenue|voici|bonjour)/i], ['Entrée: *comme entrée* sau *en entrée*', /(comme|en) entrée/i], ['Plat: *comme plat* sau *en plat*', /(comme|en) plat/i],
  ['Dessert: *comme dessert* sau *en dessert*', /(comme|en) dessert/i], ['Un articol partitiv: *du, de la, de l\'*', /(?<!\p{L})(du|de la|de l['’])/iu], ['Încheierea: *Bon appétit !*', /bon appétit/i],
], 40, 90));
quest();
