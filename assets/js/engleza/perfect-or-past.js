import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('perfect-or-past');
heroRows([
  ['Am spus când?', '', '#e8edf7', 'O singură întrebare', 'Întrebarea', 'Caută în propoziție un moment: yesterday, in 2020, last week.'], ['Da: yesterday', 'I went', '#ffd23f', 'past simple', 'Da', 'I went there yesterday.'], ['Nu', "I've been", '#5ad1ff', 'present perfect', 'Nu', "I've been there. Contează experiența, nu data."],
]);
const V = [['see', 'seen', 'saw', 'this film', 'văzut filmul ăsta'], ['read', 'read', 'read', 'this book', 'citit cartea asta'], ['be', 'been', 'went', 'to Sibiu', 'fost la Sibiu']], T = [['', 0, 'Am {}.', 'N-ai spus când: *present perfect*.'], ['before', 0, 'Am mai {}.', '*before* = înainte, dar nu când exact: *present perfect*.'], ['yesterday', 1, 'Ieri am {}.', '*yesterday* spune când: *past simple*.'], ['in 2024', 1, 'În 2024 am {}.', '*in 2024* spune când: *past simple*.']];
mountLab($('#lab'), [['Ce', V.map(v => v[4])], ['Când', ['nu spun', '*before*', '*yesterday*', '*in 2024*']]], (v, t) => {
  const [, p, s, o, r] = V[v], [w, past, ro, e] = T[t], end = (w ? ' ' + w : '') + '.';
  return { t: past ? `I ${s} ${o}${end}` : `I've ${p} ${o}${end}`, x: past ? `I've ${p} ${o}${end}` : '', ro: ro.replace('{}', r), e };
});
mountSort($('#sort'), {
  bins: [['p', 'Present perfect'], ['s', 'Past simple']],
  items: [['… last Monday', 's', 'Spune când.'], ['… two years ago', 's', 'Spune când.'], ['When…?', 's', 'Întreabă de moment: When did you…?'], ['… when I was six', 's', 'Spune când.'], ['… ever …?', 'p', 'Vreodată: nu contează când.'], ['… never …', 'p', 'Niciodată până acum.'], ['… already …', 'p', 'Deja: contează rezultatul.'], ['… yet?', 'p', 'Până acum: Have you finished yet?']],
});
mountOrder($('#ordine'), [
  { ro: 'Când ai ajuns?', w: ['When', 'did', 'you', 'arrive'], x: ['have'], e: '*When* cere *past simple*.' },
  { ro: 'Am fost la Cluj anul trecut.', w: ['I', 'went', 'to Cluj', 'last year'], ok: ['last year I went to Cluj'], x: ["I've been"], e: '*last year* spune când.' },
  { ro: 'N-am terminat încă.', w: ['I', "haven't", 'finished', 'yet'], x: ["didn't"], e: '*yet* merge cu *present perfect*.' },
]);
mountWrite($('#scrieQ'), [
  ['*I … (lose) my phone last night.*', ['lost', 'I lost my phone last night'], '*last night* spune când.'],
  ['*She … (never / be) to Spain.* Scrie forma verbului, cu *never*.', ['has never been', "'s never been", "She's never been to Spain", 'She has never been to Spain'], 'Nu spui când: *present perfect*.'],
  ['*When … you … (buy) this bike?* Scrie toată întrebarea.', ['When did you buy this bike?'], '*When* + *did*.'],
]);
quest();
