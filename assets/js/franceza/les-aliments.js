import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('les-aliments');
heroRows([
  ['les fruits', 'la fraise, le melon', '#ff6b5e', 'Fructele', 'Fructele', 'La plural: les fruits.'], ['les légumes', 'la carotte, le poireau', '#4ade80', 'Legumele', 'Legumele', 'un légume: masculin'], ['les laitages', 'le lait, le yaourt', '#5ad1ff', 'Lactatele', 'Lactatele', 'Sau: les produits laitiers.'], ['la viande', 'le poulet, le bœuf', '#c084fc', 'Carnea', 'Carnea', 'la viande: feminin'],
]);
mountCards($('#carti'), [
  ['la pomme', 'mărul', ''], ['la pomme de terre', 'cartoful', ''], ['la fraise', 'căpșuna', ''], ['la pêche', 'piersica', 'Și pescuitul.'], ['le raisin', 'strugurii', 'La singular!'], ['la pastèque', 'pepenele verde', ''], ['le poireau', 'prazul', ''], ["l'oignon", 'ceapa', 'Se citește „onion”; masculin.'], ['les petits pois', 'mazărea', ''], ['le poulet', 'puiul', ''], ['le fromage', 'brânza', 'Masculin.'], ['le miel', 'mierea', 'Masculin.'],
], 10);
mountSort($('#sort'), {
  bins: [['f', 'les fruits'], ['l', 'les légumes'], ['p', 'les produits laitiers']],
  items: [['la framboise', 'f', 'Zmeura.'], ['le raisin', 'f', 'Strugurii.'], ['la pêche', 'f', 'Piersica.'], ['la carotte', 'l', 'Morcovul.'], ['le poireau', 'l', 'Prazul.'], ["l'oignon", 'l', 'Ceapa.'], ['le beurre', 'p', 'Untul.'], ['le yaourt', 'p', 'Iaurtul.']],
});
mountWrite($('#ghici'), [
  ['*Je suis long et orange. Les lapins m\'adorent.*', ['la carotte', 'une carotte', 'carotte', 'les carottes'], 'Morcovul.'],
  ['*Je suis verte dehors, rouge dedans, et très grosse.*', ['la pastèque', 'une pastèque', 'pastèque'], 'Pepenele verde.'],
  ['*Je fais pleurer le cuisinier.*', ["l'oignon", 'un oignon', 'oignon', 'les oignons', "l'ognon", 'un ognon', 'ognon', 'les ognons'], 'Ceapa te face să plângi.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Prefer strugurii.', w: ['Je', 'préfère', 'le raisin'], x: ['les raisins'], e: 'Fructul în general: *le raisin*, singular.' },
  { ro: 'Nu-mi place prazul.', w: ['Je', "n'aime", 'pas', 'les poireaux'], x: ['de poireaux'], e: '*aimer* păstrează articolul hotărât și la negativ.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie în franceză, cu *le* sau *la*: „brânza”.', ['le fromage'], 'Masculin.'],
  ['Scrie în franceză, cu *le* sau *la*: „cartoful”.', ['la pomme de terre'], '„Mărul din pământ”.'],
  ['Pune la plural: *un œuf → des …*', ['œufs', 'des œufs'], 'La plural, f-ul nu se aude.'],
]);
quest();
