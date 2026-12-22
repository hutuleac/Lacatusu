import { $, lesson, heroRows, mountDialog, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('suggestions');
heroRows([
  ["Let's go!", 'verb simplu', '#ffd23f', "Let's + verb", "Let's", "Let's go by train. Nu: let's to go."], ['Shall we go?', 'verb simplu', '#5ad1ff', 'Shall we + verb', 'Shall we', 'O întrebare politicoasă.'],
  ["Why don't we go?", 'verb simplu', '#4ade80', "Why don't we + verb", "Why don't we", 'De ce să nu mergem?'], ['How about going?', 'verb + ing', '#ff6b5e', 'How about + -ing', 'How about', 'Singura cu -ing. La fel: What about.'],
]);
const F = [["Let's", 0, '.', 'Hai să'], ['Shall we', 0, '?', 'Vrei să'], ["Why don't we", 0, '?', 'De ce să nu'], ['How about', 1, '?', 'Ce-ar fi să']], A = [['take the train', 'taking the train', 'mergem cu trenul'], ['visit the castle', 'visiting the castle', 'vizităm castelul'], ['have a picnic', 'having a picnic', 'facem un picnic']];
mountLab($('#lab'), [['Formula', F.map(f => `*${f[0]}…*`)], ['Activitatea', A.map(a => a[2])]], (f, a) => ({ t: `${F[f][0]} ${A[a][F[f][1]]}${F[f][2]}`, x: F[f][1] ? `How about ${A[a][0]}?` : '', ro: `${F[f][3]} ${A[a][2]}${F[f][2]}`, e: F[f][1] ? 'După *How about*: *-ing*.' : 'Verb simplu, fără *to*.' }));
mountSort($('#sort'), {
  bins: [['d', 'Accepți'], ['n', 'Refuzi politicos'], ['a', 'Propui altceva']],
  items: [["That's a great idea!", 'd', 'Ești de acord.'], ['Yes, let\'s!', 'd', 'Ești de acord.'], ['Sounds good to me.', 'd', 'Ești de acord.'], ["I'm not sure. I'm a bit tired.", 'n', 'Refuzi și dai un motiv.'], ["I'd rather not, thanks.", 'n', "I'd rather not = aș prefera să nu."], ['How about the cinema instead?', 'a', 'instead = în schimb'], ["Why don't we go on Sunday?", 'a', 'Propui altă zi.']],
});
mountDialog($('#chat'), [
  { who: 'Ema', says: "We're free on Saturday! What shall we do?", opts: [['How about going to the lake?', true, '*How about* + -ing.'], ['How about go to the lake?', false, 'După *How about*: *going*.'], ["Let's to go to the lake.", false, 'După *Let\'s*, fără *to*.']] },
  { who: 'Ema', says: "Hmm, I think it's going to rain.", opts: [["OK, why don't we visit the Train Museum instead?", true, 'Ai ascultat motivul și propui altceva.'], ['I don\'t care. The lake!', false, 'Nu ții cont de ce a spus.'], ["Why don't we visiting the museum?", false, 'După *Why don\'t we*: verb simplu.']] },
  { who: 'Ema', says: 'Good idea! Shall we take the bus?', opts: [["I'd rather walk. It's only fifteen minutes.", true, '*I\'d rather* + verb simplu, plus un motiv.'], ['No.', false, 'E corect, dar sună tăios. Dă un motiv.'], ["I'd rather to walk.", false, 'Fără *to* după *I\'d rather*.']] },
  { who: 'Ema', says: 'Fine, on foot! What time shall we meet?', opts: [["Let's meet at ten in front of the school.", true, 'Oră și loc: planul e gata.'], ['We meet yesterday.', false, 'Planul e pentru sâmbătă, nu pentru ieri.'], ["Let's meeting at ten.", false, 'După *Let\'s*: verb simplu.']] },
  { who: 'Ema', says: 'Perfect. See you on Saturday!' },
]);
mountOrder($('#ordine'), [
  { ro: 'Ce-ar fi să mergem cu trenul?', w: ['How', 'about', 'going', 'by train'], x: ['go'], e: '*How about* + -ing.' },
  { ro: 'De ce să nu comandăm o pizza?', w: ['Why', "don't", 'we', 'order', 'a pizza'], x: ['ordering'], e: 'Verb simplu.' },
  { ro: 'Aș prefera să stau acasă.', w: ["I'd", 'rather', 'stay', 'at home'], x: ['to'], e: '*I\'d rather* + verb simplu.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *… we go for a walk?*', ['Shall', 'Shall we go for a walk?', 'Should', 'Can', 'Could'], 'Întrebarea politicoasă începe cu *Sh-*.'],
  ['*What about … (have) lunch in the park?*', ['having', 'What about having lunch in the park?'], 'La fel ca *How about*.'],
  ['Scrie cu *Let\'s*: „Hai să așteptăm.”', ["Let's wait.", "Let's wait"], '*Let\'s* + verb simplu.'],
]);
quest();
