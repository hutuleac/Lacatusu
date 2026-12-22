import { $, lesson, heroRows, mountCards, mountDialog, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('surprise-enthusiasm');
heroRows([
  ['Really?', 'Serios?', '#5ad1ff', 'Surpriză mică', 'Really?', 'Merge la orice. Vocea urcă.'], ['No way!', 'Nu se poate!', '#ffd23f', 'Surpriză mare', 'No way!', 'Între prieteni.'], ["That's amazing!", 'E uimitor!', '#4ade80', 'Entuziasm', 'amazing', 'La fel: brilliant, fantastic.'], ['What a goal!', 'Ce gol!', '#ff6b5e', 'What a + substantiv', 'What a', 'What a great idea! What a day!'],
]);
mountCards($('#carti'), [
  ['No way!', 'Nu se poate!', 'Uneori și „în niciun caz”.'], ["You're joking!", 'Glumești!', ''], ["I can't believe it!", 'Nu-mi vine să cred!', ''], ["That's amazing!", 'E uimitor!', ''], ['Good for you!', 'Bravo ție!', 'Pentru reușita cuiva.'], ['Congratulations!', 'Felicitări!', 'Mereu cu *-s*.'], ['How exciting!', 'Ce palpitant!', ''],
], 7);
const N = [['idea', 'a', 'brilliant', 'Ce idee strălucită!', 'Ce strălucit!'], ['photos', '', 'beautiful', 'Ce poze frumoase!', 'Ce frumos!'], ['weather', '', 'awful', 'Ce vreme groaznică!', 'Ce groaznic!']];
mountLab($('#lab'), [['Despre ce', N.map(n => `*${n[0]}*`)], ['Formula', ['*What…!*', '*How…!*']]], (n, h) => { const [s, a, j, r, q] = N[n]; return h ? { t: `How ${j}!`, x: `How ${j} ${s}!`, ro: q, e: '*How* + adjectiv, fără substantiv.' } : { t: `What ${a ? a + ' ' : ''}${j} ${s}!`, x: a ? `What ${j} ${s}!` : `What a ${j} ${s}!`, ro: r, e: a ? 'Singular: *What a*.' : s === 'photos' ? 'Plural: *What*, fără *a*.' : 'Nenumărabil: *What*, fără *a*.' }; });
mountSort($('#sort'), {
  bins: [['a', 'What a'], ['w', 'What'], ['h', 'How']],
  items: [['… lovely dog!', 'a', 'dog: singular.'], ['… surprise!', 'a', 'surprise: singular.'], ['… big feet!', 'w', 'feet: plural.'], ['… good news!', 'w', 'news: nenumărabil.'], ['… cute!', 'h', 'Doar adjectiv.'], ['… strange!', 'h', 'Doar adjectiv.']],
});
mountDialog($('#chat'), [
  { who: 'Irina', says: 'Guess what! We won the environment prize!', opts: [["No way! That's amazing!", true, 'Surpriză, apoi entuziasm.'], ['OK.', false, 'Sună ca și cum nu ți-ar păsa.'], ['How a surprise!', false, 'Cu substantiv: *What a surprise!*']] },
  { who: 'Irina', says: 'And the prize is a trip to see the wild bison!', opts: [["Wow, how exciting! When are you going?", true, '*How* + adjectiv, apoi o întrebare.'], ['How exciting trip!', false, 'Cu substantiv: *What an exciting trip!*'], ["I'm boring.", false, 'Înseamnă „sunt plictisitor”.']] },
  { who: 'Irina', says: 'In May. And everybody in the club can come. You too!', opts: [["Really? I can't believe it! Thank you!", true, 'Reacția potrivită pentru o surpriză.'], ['Really. Fine.', false, 'Prea rece pentru o asemenea veste.'], ["I can't believe on it!", false, 'Fără *on*: *I can\'t believe it!*']] },
  { who: 'Irina', says: "I've already started a list of things to take.", opts: [['What a good idea! I might need better boots.', true, '*What a* + singular, iar *might* + verb simplu.'], ['What good idea!', false, 'Lipsește *a*: *What a good idea!*'], ['I might to need boots.', false, 'Fără *to* după *might*.']] },
  { who: 'Irina', says: "You'll need them! There's a lot of mud." },
]);
mountOrder($('#ordine'), [{ ro: 'Ce zi frumoasă!', w: ['What', 'a', 'beautiful', 'day'], x: ['how'], e: '*day*: singular, deci *What a*.' }, { ro: 'Nu-mi vine să cred!', w: ['I', "can't", 'believe', 'it'], x: ['on'], e: 'Fără prepoziție.' }]);
mountWrite($('#scrieQ'), [
  ['Completează cu două cuvinte: *… … great goal!*', ['What a', 'What a great goal!'], '*goal*: singular.'], ['Completează cu un cuvânt: *… interesting! Tell me more.*', ['How', 'How interesting!', 'Very', 'So'], 'Adjectiv singur, fără substantiv.'],
  ['Scrie în engleză: „Felicitări!”', ['Congratulations', 'Congratulations!'], 'Cu *-s* la sfârșit.'],
]);
quest();
