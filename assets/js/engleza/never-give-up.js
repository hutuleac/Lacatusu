import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSeq, mountWrite, tx } from './kit.js';
const quest = lesson('never-give-up');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e';
const om = (x, y, c) => `<circle cx="${x}" cy="${y - 34}" r="11" fill="#e8c7a8"/><path d="M${x - 14} ${y}a14 24 0 0 1 28 0z" fill="${c}"/>`;
layers('hero', `<rect x="40" y="90" width="320" height="170" rx="85" fill="none" stroke="#46557f" stroke-width="22"/>` + ln([200, 247], [200, 273], '#e8edf7', 5) + tx(200, 292, 'START · FINISH', '#a9b4c9', 14) +
  lay(0, om(236, 262, B), 1) + lay(1, `<path d="M200 260H275a75 75 0 0 0 75 -85" fill="none" stroke="${B}" stroke-width="7"/>` + om(350, 176, R), 2) + lay(2, `<path d="M200 260H275A75 75 0 0 0 275 90H125" fill="none" stroke="${B}" stroke-width="7"/>` + om(125, 96, B) + om(98, 106, Y), 3) +
  lay(3, `<rect x="40" y="90" width="320" height="170" rx="85" fill="none" stroke="${V}" stroke-width="7"/>` + om(214, 262, B) + om(186, 262, Y) + tx(200, 180, 'He finished!', V, 24)),
  [['Semifinala de 400 m', B], ['O durere în picior', R], ['Tatăl intră pe pistă', Y], ['Ultimul, dar la sosire', V]],
  [['The start', 'Derek alergă bine în semifinală.'], ['The injury', 'Simte o durere puternică și se oprește.'], ['Help', 'Se ridică și merge. Tatăl lui îl sprijină.'], ['The finish', 'Ajunge la sosire. N-a renunțat: he didn\'t give up.']]);
mountCards($('#carti'), [
  ['a race', 'o cursă', '*run a race*'], ['an injury', 'o accidentare', '/ˈɪndʒəri/'], ['pain', 'durere', '*a pain in my leg*'], ['a track', 'o pistă', 'Pe stadion.'], ['a lap', 'un tur de pistă', '400 de metri.'],
  ['a semi-final', 'o semifinală', 'Înainte de *the final*.'], ['to cheer', 'a aclama', '*The crowd cheered.*'], ['to train', 'a se antrena', '*a trainer* = un antrenor; *trainers* = și adidași'], ['to give up', 'a renunța', '*Never give up!*'], ['a medal', 'o medalie', '*win a medal*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['How many operations did Derek have?', 1, '*Eight operations*: opt.'], ['What happened during the race?', 2, 'A simțit o durere puternică în picior.'], ['What was Derek doing when the others finished?', 3, '*He was sitting on the track.*'],
  ['Who helped him?', 6, 'Tatăl lui: *his father*.'], ['Did he win a medal?', 8, 'Nu, în ziua aceea n-a câștigat nicio medalie.'], ['Why do people remember the race?', 9, 'Pentru că n-a renunțat.'],
]);
mountSeq($('#ordine2'), ['Derek had eight operations.', 'The semi-final started.', 'He felt a pain in his leg.', 'He stood up and started to walk.', 'His father ran onto the track.', 'They reached the finish together.'], 'Recitește textul și caută *before*, *when* și *then*.', 'Ai pus toată cursa în ordine.');
mountOrder($('#ordine'), [
  { ro: 'Plângea, dar nu voia să se oprească.', w: ['He', 'was crying', 'but', 'he', "didn't want", 'to stop'], x: ['stopped'], e: 'După *didn\'t want* vine *to* + verb.' },
  { ro: 'N-a renunțat niciodată.', w: ['He', 'never', 'gave', 'up'], x: ["didn't"], e: '*Never* e deja negativ și stă înaintea verbului.' },
]);
mountWrite($('#scrieQ'), [
  ['Pune verbul *run* la past simple: *His father … onto the track.*', ['ran', 'His father ran onto the track'], '*run, …, run*'],
  ['„A câștiga”, la past simple: *She … two medals.*', ['won', 'She won two medals'], 'Verb neregulat: *win*.'],
  ['Pune verbul *feel* la past simple: *He … a pain in his leg.*', ['felt', 'He felt a pain in his leg'], 'Verb neregulat.'],
]);
quest();
