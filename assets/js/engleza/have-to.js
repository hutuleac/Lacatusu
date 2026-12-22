import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { haveTo } from './gram.js';
const quest = lesson('have-to');
heroRows([
  ['I have to go.', 'trebuie', '#ffd23f', 'E nevoie', 'have to', 'Trebuie: cineva sau ceva te obligă. I have to go to school.'],
  ["I don't have to go.", 'nu e nevoie', '#4ade80', 'Nu e nevoie, dar poți', "don't have to", 'Nu te obligă nimeni. Poți merge, dacă vrei.'],
  ["I mustn't go.", 'e interzis', '#ff6b5e', 'E interzis', "mustn't", 'Asta e altceva: n-ai voie.'],
]);
const S = [['I', 'eu'], ['My sister', 'sora mea'], ['We', 'noi'], ['My parents', 'părinții mei']], RO = [['Eu trebuie să fac curat.', 'Sora mea trebuie să facă curat.', 'Noi trebuie să facem curat.', 'Părinții mei trebuie să facă curat.'], ['Nu e nevoie să fac curat.', 'Nu e nevoie ca sora mea să facă curat.', 'Nu e nevoie să facem curat.', 'Nu e nevoie ca părinții mei să facă curat.'], ['Trebuie să fac curat?', 'Trebuie ca sora mea să facă curat?', 'Trebuie să facem curat?', 'Trebuie ca părinții mei să facă curat?']];
mountLab($('#lab'), [['Cine', S.map(s => `*${s[0]}*`), 1], ['Forma', ['E nevoie', 'Nu e nevoie', 'Întrebare']]], (s, f) => ({
  t: haveTo(S[s][0], f, 'tidy up'), x: s === 1 ? ['My sister have to tidy up.', "My sister doesn't has to tidy up.", 'Has my sister to tidy up?'][f] : '', ro: RO[f][s],
  e: f === 0 ? (s === 1 ? '*My sister* = *she*, deci *has to*.' : 'Aici rămâne *have to*.') : s === 1 ? '-s e deja la *does*, deci rămâne *have to*.' : 'Negația și întrebarea se fac cu *do*.',
}));
mountSort($('#sort'), {
  bins: [['h', 'have to'], ['d', "don't have to"]],
  items: [['The bus leaves at 7. I … get up early.', 'h', 'Altfel pierzi autobuzul.'], ["It's Sunday. I … get up early.", 'd', 'Duminica nu e nevoie.'], ['The museum is free. We … pay.', 'd', 'E gratuit, deci nu plătim.'], ["There's no food at home. I … go shopping.", 'h', 'E nevoie: nu e mâncare.'], ['We have a dishwasher, so I … wash the plates.', 'd', 'Le spală mașina.'], ['My eyes are bad. I … wear glasses.', 'h', 'Ai nevoie de ochelari.'], ["You can stay here. You … leave now.", 'd', 'Poți să mai stai.']],
});
mountOrder($('#ordine'), [
  { ro: 'Trebuie să porți uniformă?', w: ['Do', 'you', 'have to', 'wear', 'a uniform'], x: ['are'], e: 'Întrebarea începe cu *Do*.' },
  { ro: 'El nu trebuie să gătească azi. (nu e nevoie)', w: ['He', "doesn't", 'have to', 'cook', 'today'], ok: ["today he doesn't have to cook"], x: ['has to'], e: 'După *doesn\'t* rămâne *have to*.' },
  { ro: 'Ieri a trebuit să ajut.', w: ['Yesterday', 'I', 'had to', 'help'], ok: ['I had to help yesterday'], x: ['have to'], e: 'La trecut: *had to*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu forma lui *have to*: *My brother … wear glasses. He can\'t see well.*', ['has to', 'My brother has to wear glasses'], '*My brother* = *he*.'],
  ['Scrie în engleză: „Nu trebuie să vii.” (nu e nevoie). Începe cu *You*.', ["You don't have to come."], 'Nu e o interdicție.'],
  ['Completează cu un cuvânt: *… she have to work on Sundays?*', ['Does', 'Does she have to work on Sundays?'], 'Întrebare la *she*, cu forma lui *do*.'],
]);
quest();
