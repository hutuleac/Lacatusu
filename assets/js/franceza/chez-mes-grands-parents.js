import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('chez-mes-grands-parents');
heroRows([
  ["J'ai aidé papi.", 'am ajutat', '#5ad1ff', 'Am ajutat', 'Am ajutat', "aider → j'ai aidé"], ["J'ai nourri l'âne.", 'am hrănit', '#4ade80', 'Am hrănit', 'Am hrănit', "nourrir → j'ai nourri"], ["J'ai fait un gâteau.", 'am făcut', '#ffd23f', 'Am făcut', 'Am făcut', "faire → j'ai fait"], ["J'ai bien dormi.", 'am dormit', '#c084fc', 'Am dormit', 'Am dormit', "dormir → j'ai dormi"],
]);
mountCards($('#carti'), [
  ['aider', 'a ajuta', ''], ['arroser', 'a uda (plantele)', ''], ['un potager', 'o grădină de legume', ''], ['un verger', 'o livadă', ''], ['ramasser', 'a strânge, a aduna', ''], ['nourrir', 'a hrăni', ''], ['un puits', 'o fântână', 'Și la singular cu *-s*.'], ["l'air pur", 'aerul curat', ''], ['se baigner', 'a se scălda', ''], ['un souvenir', 'o amintire', ''],
]);
mountSort($('#sort'), {
  bins: [['p', 's-a întâmplat'], ['a', 'se întâmplă acum']],
  items: [["J'ai arrosé les tomates.", 'p', 'ai + arrosé'], ['Nous avons joué aux cartes.', 'p', 'avons + joué'], ['Mamie a préparé une tarte.', 'p', 'a + préparé'], ['Tu as vu les lapins ?', 'p', 'as + vu'], ["J'arrose les tomates.", 'a', 'Prezent.'], ['Papi travaille au verger.', 'a', 'Prezent.'], ['Nous jouons aux cartes.', 'a', 'Prezent.']],
});
mountDialog($('#chat'), [
  { who: 'Lina', says: 'Te voilà ! Tu as passé où ta semaine ?', opts: [["J'ai passé la semaine chez mes grands-parents.", true, '*chez* + persoane.'], ["J'ai passer la semaine chez mes grands-parents.", false, 'După *ai* vine participiul: *passé*.'], ['Je passe demain.', false, 'Întreabă despre săptămâna care s-a încheiat.']] },
  { who: 'Lina', says: 'Sans Internet ! Qu\'est-ce que tu as fait ?', opts: [["J'ai aidé mon grand-père au jardin.", true, '*aider* + direct persoana.'], ["J'aide hier.", false, 'Pentru ieri: *j\'ai aidé*.'], ["J'ai faim.", false, 'Asta înseamnă că ți-e foame.']] },
  { who: 'Lina', says: 'Et tu as mangé quoi ?', opts: [["Ma grand-mère a fait des crêpes tous les soirs !", true, '*faire → fait*'], ["Ma grand-mère a faisé des crêpes.", false, 'Participiul lui *faire* e *fait*.'], ["J'ai mangé hier demain.", false, 'Hotărăște-te: ieri sau mâine?']] },
  { who: 'Lina', says: 'Miam ! Et le portable ne t\'a pas manqué ?', opts: [['Un peu, le premier jour. Après, non !', true, 'Scurt și sincer.'], ["Non, j'ai manqué le bus.", false, 'Întreabă dacă ți-a lipsit telefonul.'], ['Oui, il est vert.', false, 'Nu întreabă de culoare.']] },
  { who: 'Lina', says: 'La prochaine fois, je viens avec toi. Pour les crêpes.' },
]);
mountOrder($('#ordine'), [
  { ro: 'Am petrecut o săptămână la bunica.', w: ["J'ai", 'passé', 'une semaine', 'chez', 'mamie'], x: ['à'], e: '*chez* + persoană.' },
  { ro: 'L-am ajutat pe bunicul.', w: ["J'ai", 'aidé', 'mon grand-père'], x: ['à'], e: '*aider* fără *à*.' },
]);
mountWrite($('#scrieQ'), [
  ['Pune la trecut: *Je joue. → J\'ai ….*', ['joué', "J'ai joué"], '*-er → -é*'],
  ['Completează cu un cuvânt: *J\'ai dormi … mes cousins.* („la”)', ['chez', "J'ai dormi chez mes cousins"], 'Persoane.'],
]);
quest();
