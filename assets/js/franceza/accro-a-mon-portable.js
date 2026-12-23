import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('accro-a-mon-portable', 10, ['accro-portable', 'exprimer-intention', 'ordinateur-internet', 'portable-textos', 'feminin-noms', 'pluriel-noms', 'futur-simple', 'verbe-pouvoir', 'lire-le-numerique', 'youtubeurs', 'mon-appli-video']);
heroRows([
  ['parler + ai', 'je parlerai', '#5ad1ff', 'Viitorul', 'Viitorul', 'Infinitiv + terminațiile lui avoir.'], ['je peux', 'nous pouvons', '#ffd23f', 'Pouvoir', 'Pouvoir', 'eu / ou'], ['un acteur', 'une actrice', '#4ade80', 'Femininul', 'Femininul', '-euse, -trice, -ère'], ['un journal', 'des journaux', '#c084fc', 'Pluralul', 'Pluralul', '-al → -aux'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["J'irai à Paris.", 'c', 'aller → ir-'], ["J'ai l'intention de partir.", 'c', 'avoir l\'intention de'], ['des jeux vidéo', 'c', 'jeu → jeux'], ['Elle est directrice.', 'c', '-teur → -trice'], ['Je peut venir.', 'g', 'Corect: Je peux venir.'], ['Je veux de dormir.', 'g', 'Corect: Je veux dormir.'], ['une chantrice', 'g', 'Corect: une chanteuse'], ['Nous avons deux chevals.', 'g', 'Corect: deux chevaux']],
});
mountWrite($('#scrieQ'), [
  ['Corectează: *Ils peut rester.*', ['Ils peuvent rester'], '*ils* → *peuvent*'],
  ['Corectează: *Demain, je allerai au collège.*', ["Demain, j'irai au collège"], '*aller → ir-*'],
  ['Corectează: *des animals sauvages*', ['des animaux sauvages'], '*-al → -aux*'],
]);
mountOrder($('#ordine'), [
  { ro: 'Vom avea un calculator nou.', w: ['Nous', 'aurons', 'un nouvel', 'ordinateur'], x: ['auront'], e: '*nouvel* înaintea unei vocale; *nous* → *-ons*.' },
  { ro: 'Poți să trimiți mesajul?', w: ['Tu', 'peux', 'envoyer', 'le message'], ok: ['peux tu envoyer le message'], x: ['peut'], e: '*tu peux*' },
]);
quest();
