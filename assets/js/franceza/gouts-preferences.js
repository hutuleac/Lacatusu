import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('gouts-preferences');
heroRows([
  ["J'adore", '♥♥', '#4ade80', 'Ador', 'Adorer', 'Treapta cea mai de sus.'], ["J'aime bien", '♥', '#5ad1ff', 'Îmi place', 'Aimer', "J'aime bien le bleu."], ["Je n'aime pas", '✗', '#ffd23f', 'Nu-mi place', 'Ne pas aimer', 'ne … pas în jurul verbului; articolul rămâne.'], ['Je déteste', '✗✗', '#ff6b5e', 'Detest', 'Détester', 'Ca „detest”, din aceeași familie.'],
]);
const V = [["J'adore", 'Ador'], ["J'aime bien", 'Îmi place'], ['Je préfère', 'Prefer'], ["Je n'aime pas", 'Nu-mi place'], ['Je déteste', 'Detest']], O = [['les baskets', ['adidașii', 1], 'Un lucru: articol hotărât.'], ['la mode', ['moda', 0], 'Un lucru: articol hotărât.'], ['dessiner', ['să desenez', 0], 'O acțiune: infinitiv, fără *de*.'], ['faire du shopping', ['să merg la cumpărături', 0], 'O acțiune: infinitiv.']];
mountLab($('#lab'), [['Gustul', V.map(v => v[0])], ['Ce', O.map(o => o[0])]], (i, j) => ({ t: `${V[i][0]} ${O[j][0]}.`, ro: `${i === 3 && O[j][1][1] ? 'Nu-mi plac' : i === 1 && O[j][1][1] ? 'Îmi plac' : V[i][1]} ${O[j][1][0]}.`, e: O[j][2] }));
mountSort($('#sort'), {
  bins: [['p', 'Îmi place'], ['n', 'Nu-mi place']],
  items: [["J'adore cette robe !", 'p', 'Ador.'], ["J'aime beaucoup le vert.", 'p', 'Îmi place mult.'], ["C'est mon pull préféré.", 'p', 'E puloverul meu preferat.'], ["Ça me plaît.", 'p', 'Îmi place (asta).'], ['Je déteste les cravates.', 'n', 'Detest.'], ["Je n'aime pas du tout ce jean.", 'n', 'pas du tout = deloc.'], ["J'ai horreur du rose.", 'n', 'Nu suport rozul.'], ["Bof, ce n'est pas mon style.", 'n', 'Bof = nu prea.']],
});
mountOrder($('#ordine'), [
  { ro: 'Nu-mi plac cravatele.', w: ['Je', "n'aime", 'pas', 'les cravates'], x: ['de'], e: 'Articolul rămâne: *les*.' },
  { ro: 'Prefer să port blugi.', w: ['Je', 'préfère', 'porter', 'un jean'], x: ['de'], e: 'Infinitiv, fără *de*.' },
  { ro: 'Îmi place mult albastrul.', w: ["J'aime", 'beaucoup', 'le bleu'], x: ['du'], e: '*beaucoup* imediat după verb.' },
  { ro: 'Prefer fusta în locul rochiei.', w: ['Je', 'préfère', 'la jupe', 'à la robe'], x: ['que'], e: '*préférer … à …*' },
]);
mountWrite($('#scrieQ'), [
  ['Pune la negativ: *J\'aime les bottes.*', ["Je n'aime pas les bottes"], '*ne … pas* în jurul verbului; *les* rămâne.'],
  ['Completează cu un cuvânt: *J\'aime … musique.*', ['la', "J'aime la musique"], 'Feminin, articol hotărât.'],
  ['Scrie forma: *Elle … (préférer) le noir.*', ['préfère', 'Elle préfère le noir'], 'Al doilea *e* are accent grav.'],
]);
quest();
