import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { elide, maj, present, PRON } from './gram.js';
const quest = lesson('verbe-devoir');
heroRows([
  ['je dois', 'nous devons', '#5ad1ff', 'doi- / dev-', 'je / nous', 'La nous și vous: dev-.'], ['tu dois', 'vous devez', '#ffd23f', '-s / -ez', 'tu / vous', 'Vous devez attendre.'], ['il doit', 'ils doivent', '#ff6b5e', '-t / -vent', 'il / ils', 'La ils se aude v.'],
]);
const A = ['partir', 'faire les courses', 'attendre ici'];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Forma', ['afirmativ', 'negativ', 'întrebare']], ['Acțiunea', A]], (i, f, j) => { const p = PRON[i], v = present('devoir', i), a = A[j]; return { t: f === 0 ? `${maj(p)} ${v} ${a}.` : f === 1 ? `${maj(p)} ne ${v} pas ${a}.` : `Est-ce ${elide(p) ? `qu'${p}` : `que ${p}`} ${v} ${a} ?`, e: f === 1 ? 'Interdicție: nu ai voie.' : i < 2 ? '*je, tu* → *dois*' : i === 2 ? '*il* → *doit*' : i < 5 ? '*nous, vous* → *dev-*' : '*ils* → *doivent*' }; });
mountSort($('#sort'), {
  bins: [['o', 'e obligatoriu'], ['i', 'e interzis'], ['d', 'datorezi ceva']],
  items: [['Tu dois faire tes devoirs.', 'o', 'Trebuie să-ți faci temele.'], ['Nous devons partir maintenant.', 'o', 'Trebuie să plecăm.'], ['Vous devez porter un casque.', 'o', 'Casca e obligatorie.'], ['Tu ne dois pas courir ici.', 'i', "N-ai voie să alergi."], ['On ne doit pas copier.', 'i', 'Nu e voie să copiezi.'], ['Je te dois cinq euros.', 'd', 'Îți datorez cinci euro.'], ['Combien je vous dois ?', 'd', 'Cât vă datorez?']],
});
mountOrder($('#ordine'), [
  { ro: 'Trebuie să cumpărăm pâine.', w: ['Nous', 'devons', 'acheter', 'du pain'], x: ["d'acheter"], e: '*devoir* + infinitiv.' },
  { ro: 'Nu trebuie să uiți lista.', w: ['Tu', 'ne', 'dois', 'pas', 'oublier', 'la liste'], x: ['doit'], e: 'Negația în jurul lui *dois*.' },
  { ro: 'Ei trebuie să aștepte.', w: ['Ils', 'doivent', 'attendre'], x: ['devent'], e: '*ils doivent*' },
]);
mountWrite($('#scrieQ'), [
  ['*Vous … (devoir) payer à la caisse.*', ['devez', 'Vous devez payer à la caisse'], '*dev-* + *ez*'],
  ['*Mes parents … (devoir) travailler.*', ['doivent', 'Mes parents doivent travailler'], '*ils* → *doivent*'],
  ['Pune la negativ: *Tu dois crier.*', ['Tu ne dois pas crier'], '*ne … pas* în jurul verbului conjugat.'],
]);
quest();
