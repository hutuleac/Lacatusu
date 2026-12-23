import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('feminin-noms');
heroRows([
  ['un ami', 'une amie', '#5ad1ff', '+ e', '+ e', 'un voisin → une voisine'], ['un chanteur', 'une chanteuse', '#ffd23f', '-eur → -euse', '-euse', 'De la verbul chanter.'], ['un acteur', 'une actrice', '#4ade80', '-teur → -trice', '-trice', 'un directeur → une directrice'], ['un boulanger', 'une boulangère', '#c084fc', '-er → -ère', '-ère', 'un infirmier → une infirmière'],
]);
const N = [['un ami', 'une amie', 'prieten', '+ *e*'], ['un vendeur', 'une vendeuse', 'vânzător', '*vendre → -euse*'], ['un acteur', 'une actrice', 'actor', '*-teur → -trice*'], ['un pâtissier', 'une pâtissière', 'cofetar', '*-er → -ère*'], ['un informaticien', 'une informaticienne', 'informatician', '*-ien → -ienne*'], ['un élève', 'une élève', 'elev', 'Are deja *-e*: se schimbă doar articolul.'], ['un copain', 'une copine', 'amic', 'Neregulat.']];
mountLab($('#lab'), [['Cuvântul', N.map(n => n[0])], ['Cine', ['un băiat', 'o fată']]], (i, f) => ({ t: f ? `Elle, c'est ${N[i][1]}.` : `Lui, c'est ${N[i][0]}.`, e: f ? N[i][3] : `„${N[i][2]}”: forma de bază.` }));
mountSort($('#sort'), {
  bins: [['u', '-euse'], ['t', '-trice'], ['r', '-ère'], ['e', '+ e']],
  items: [['un danseur', 'u', 'danser → une danseuse'], ['un coiffeur', 'u', 'coiffer → une coiffeuse'], ['un directeur', 't', 'une directrice'], ['un animateur', 't', 'une animatrice'], ['un infirmier', 'r', 'une infirmière'], ['un boucher', 'r', 'une bouchère'], ['un avocat', 'e', 'une avocate'], ['un voisin', 'e', 'une voisine']],
});
mountOrder($('#ordine'), [
  { ro: 'Vecina mea e actriță.', w: ['Ma voisine', 'est', 'actrice'], x: ['une', 'acteuse'], e: 'La meserii, după *être*, fără articol.' },
  { ro: 'Sora mea vrea să devină cântăreață.', w: ['Ma sœur', 'veut', 'devenir', 'chanteuse'], x: ['chantrice'], e: '*chanter → chanteuse*' },
]);
mountWrite($('#scrieQ'), [
  ['Pune la feminin: *un étudiant → une …*', ['étudiante', 'une étudiante'], '+ *e*'],
  ['Pune la feminin: *un vendeur → une …*', ['vendeuse', 'une vendeuse'], '*vendre → -euse*'],
  ['Pune la feminin: *un lecteur → une …*', ['lectrice', 'une lectrice'], '*-teur → -trice*'],
  ['Pune la feminin: *un cuisinier → une …*', ['cuisinière', 'une cuisinière'], '*-er → -ère*'],
]);
quest();
