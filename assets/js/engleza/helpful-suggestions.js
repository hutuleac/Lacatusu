import { $, lesson, heroRows, mountDialog, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('helpful-suggestions');
heroRows([
  ['Have you tried', 'asking Mara?', '#4ade80', 'Foarte blând: + -ing', 'Have you tried', 'Întrebi dacă a încercat deja.'], ['You could', 'ask Mara.', '#5ad1ff', 'O posibilitate', 'You could', 'Verb simplu, fără to.'],
  ["Why don't you", 'ask Mara?', '#ffd23f', 'O propunere', "Why don't you", 'Verb simplu și semnul întrebării.'], ['You should', 'ask Mara.', '#ff6b5e', 'Mai direct', 'You should', 'E sfat deschis. Folosește-l cu cine te-a întrebat.'],
]);
const PR = [['Nu ține ritmul', 'play', 'playing', 'more slowly', 'să cânți mai rar', 'să cânte'], ['Uită versurile', 'write', 'writing', 'them on your hand', 'să le scrii pe mână', ''], ['Are emoții', 'breathe', 'breathing', 'deeply', 'să respiri adânc', '']], F = [['Have you tried', 1, '?', 'Ai încercat {}?'], ['You could', 0, '.', 'Ai putea {}.'], ["Why don't you", 0, '?', 'Ce-ar fi {}?'], ['You should', 0, '.', 'Ar trebui {}.']];
mountLab($('#lab'), [['Problema', PR.map(p => p[0])], ['Formula', F.map(f => `*${f[0]}…*`)]], (p, f) => ({ t: `${F[f][0]} ${PR[p][1 + F[f][1]]} ${PR[p][3]}${F[f][2]}`, x: F[f][1] ? '' : `${F[f][0]} to ${PR[p][1]} ${PR[p][3]}${F[f][2]}`, ro: F[f][3].replace('{}', PR[p][4]), e: F[f][1] ? '*Have you tried* + -ing.' : 'Verb simplu, fără *to*.' }));
mountSort($('#sort'), {
  bins: [['a', 'Ajută'], ['n', 'Nu ajută']],
  items: [['Have you tried practising in front of a mirror?', 'a', 'Un pas concret.'], ['You could start with the easy part.', 'a', 'Un pas concret.'], ["Why don't we do it together?", 'a', 'Oferi ajutor.'], ["It's easy. Everyone can do it.", 'n', 'Îl faci să se simtă prost.'], ['You always make mistakes.', 'n', 'Critică, nu ajută.'], ['Just be better.', 'n', 'Nu spune cum.']],
});
mountDialog($('#chat'), [
  { who: 'Radu', says: "Our drummer's broken his arm, and the concert's on Friday!", opts: [["Oh no! Have you tried asking Ioana? She's been playing the drums for years.", true, '*Have you tried* + -ing, plus un motiv.'], ['Have you tried ask Ioana?', false, 'După *tried*: *asking*.'], ['That is your problem.', false, 'Nu ajută pe nimeni.']] },
  { who: 'Radu', says: 'Good idea, but she doesn\'t know our songs.', opts: [['You could send her the recordings tonight.', true, '*You could* + verb simplu: un pas concret.'], ['You could to send her the recordings.', false, 'Fără *to* după *could*.'], ['She is bad, then.', false, 'Critică pe cineva care nici nu e acolo.']] },
  { who: 'Radu', says: "OK. But I'm so nervous that I keep forgetting the lyrics.", opts: [["Why don't you write the first word of each line on a card?", true, 'O sugestie clară și ușor de făcut.'], ["Why don't you writing them?", false, 'Verb simplu: *write*.'], ["Don't be nervous. It's stupid.", false, 'Emoțiile nu dispar la comandă.']] },
  { who: 'Radu', says: "That's worth a try. Will you come on Friday?", opts: [["Of course! I've been looking forward to it for weeks.", true, '*look forward to* și *for weeks*.'], ["Of course! I'm looking forward to it since weeks.", false, '*for weeks* și present perfect continuous.'], ['Of course! I look after it.', false, '*look after* = a avea grijă.']] },
  { who: 'Radu', says: "Thanks! You've really helped me." },
]);
mountOrder($('#ordine'), [
  { ro: 'Ai încercat să te înregistrezi?', w: ['Have', 'you', 'tried', 'recording', 'yourself'], x: ['record'], e: '*try* + -ing.' },
  { ro: 'Ai putea să ceri ajutor.', w: ['You', 'could', 'ask', 'for', 'help'], x: ['to'], e: '*could* + verb simplu; *ask for* = a cere.' },
  { ro: 'Merită încercat.', w: ["That's", 'worth', 'a', 'try'], x: ['trying to'], e: 'Răspuns bun la o sugestie.' },
]);
mountWrite($('#scrieQ'), [
  ['*Have you tried … (use) a different string?*', ['using', 'Have you tried using a different string?'], '*try* + -ing; *e* cade.'],
  ['Completează cu un cuvânt: *Why … you take a break?*', ["don't", "Why don't you take a break?", 'not'], '„De ce nu iei o pauză?”'],
  ['Completează cu un cuvânt: *You … try again tomorrow.* (o posibilitate, nu o obligație; începe cu *c*)', ['could', 'can', 'You could try again tomorrow'], 'Se rimează cu *good*.'],
]);
quest();
