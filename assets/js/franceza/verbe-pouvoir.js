import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { elide, maj, present, PRON } from './gram.js';
const quest = lesson('verbe-pouvoir');
heroRows([
  ['je peux', 'nous pouvons', '#5ad1ff', 'eu / ou', 'je / nous', 'La nous și vous: ou.'], ['tu peux', 'vous pouvez', '#ffd23f', '-x la je și tu', 'tu / vous', 'Tu peux m\'aider ?'], ['il peut', 'ils peuvent', '#ff6b5e', '-t / -vent', 'il / ils', '-ent nu se aude, v da.'],
]);
const A = [['venir', 'să vină'], ["répondre à l'appel", 'răspunde la apel'], ['sortir ce soir', 'ieși diseară']], F = ['afirmativ', 'negativ', 'întrebare'];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Forma', F], ['Acțiunea', A.map(a => a[0])]], (i, f, j) => { const p = PRON[i], v = present('pouvoir', i), a = A[j][0]; return { t: f === 0 ? `${maj(p)} ${v} ${a}.` : f === 1 ? `${maj(p)} ne ${v} pas ${a}.` : `Est-ce ${elide(p) ? `qu'${p}` : `que ${p}`} ${v} ${a} ?`, e: i < 2 ? '*je, tu* → *-x*' : i === 3 || i === 4 ? '*nous, vous* → *pouv-*' : i === 2 ? '*il* → *-t*' : '*ils* → *peuvent*' }; });
mountSort($('#sort'), {
  bins: [['m', 'e mut'], ['a', 'e se aude']],
  items: [['une carte', 'm', 'Ultimul e nu se aude.'], ['le téléphone', 'm', 'Ultimul e nu se aude; é, da.'], ['ils parlent', 'm', 'Nici -ent al verbului nu se aude.'], ['une image', 'm', 'Ultimul e nu se aude.'], ['le café', 'a', 'é cu accent se aude.'], ['la clé', 'a', 'é cu accent se aude.'], ['le marché', 'a', 'é cu accent se aude.'], ['une idée', 'a', 'é se aude, ultimul e nu.']],
});
mountOrder($('#ordine'), [
  { ro: 'Poți să-mi împrumuți încărcătorul tău?', w: ['Tu', 'peux', 'me', 'prêter', 'ton chargeur'], ok: ['peux tu me prêter ton chargeur'], x: ['peut'], e: '*tu peux* + infinitiv.' },
  { ro: 'Nu putem veni mâine.', w: ['Nous', 'ne', 'pouvons', 'pas', 'venir', 'demain'], ok: ['demain nous ne pouvons pas venir'], x: ['de'], e: 'Negația în jurul lui *pouvons*.' },
  { ro: 'Ei pot descărca aplicația.', w: ['Ils', 'peuvent', 'télécharger', "l'application"], x: ['pouvent'], e: '*ils peuvent*' },
]);
mountWrite($('#scrieQ'), [
  ['*Vous … (pouvoir) répéter, s\'il vous plaît ?*', ['pouvez', "Vous pouvez répéter, s'il vous plaît"], '*vous* → *-ez*'],
  ['*Mes amis … (pouvoir) rester.*', ['peuvent', 'Mes amis peuvent rester'], '*ils* → *peuvent*'],
  ['Pune la negativ: *Je peux sortir.*', ['Je ne peux pas sortir', 'Je ne peux sortir'], '*ne … pas* în jurul verbului conjugat.'],
]);
quest();
