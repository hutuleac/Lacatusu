import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('cheering-up');
heroRows([
  ["What's the matter?", 'întrebi', '#5ad1ff', '1. Întrebi și asculți', 'Întrebi', "La fel: What's wrong? Are you OK?"], ["I'm sorry to hear that.", 'înțelegi', '#ffd23f', '2. Arăți că înțelegi', 'Înțelegi', 'Fără să minimalizezi.'], ["It'll be all right.", 'încurajezi', '#4ade80', '3. Încurajezi', 'Încurajezi', "Apoi propui ceva: Why don't we…?"],
]);
mountCards($('#carti'), [
  ["What's the matter?", 'Ce s-a întâmplat?', "Sau: *What's wrong?*"], ["I'm sorry to hear that.", 'Îmi pare rău să aud asta.', ''], ['Never mind.', 'Nu-i nimic, lasă.', ''], ['Cheer up!', 'Înveselește-te!', ''], ["It'll be all right.", 'O să fie bine.', ''], ["It's not the end of the world.", 'Nu e sfârșitul lumii.', 'Doar la necazuri mici.'], ["You can count on me.", 'Te poți baza pe mine.', ''], ['Better luck next time!', 'Data viitoare va fi mai bine!', 'După un joc pierdut.'],
], 8);
mountSort($('#sort'), {
  bins: [['a', 'Ajută'], ['d', 'Doare']],
  items: [['Do you want to talk about it?', 'a', 'Lași omul să aleagă.'], ["That must be hard. I'm here.", 'a', 'Arăți că înțelegi.'], ["Why don't we go for a walk?", 'a', 'Propui ceva împreună.'], ['Stop crying, you baby!', 'd', 'Îl faci să se rușineze.'], ["That's nothing. My day was worse.", 'd', 'Muți discuția la tine.'], ['I told you so!', 'd', '„Ți-am spus eu!” nu ajută.']],
});
mountDialog($('#chat'), [
  { who: 'Nico', says: "Oh, hi. I don't really want to talk.", opts: [["That's OK. I'll just sit here with you for a bit.", true, 'Nu-l forțezi, dar rămâi lângă el.'], ['You must tell me now!', false, 'Prea insistent.'], ['Cheer up! It is nothing!', false, 'Nu știi încă ce s-a întâmplat.']] },
  { who: 'Nico', says: "We lost the final. And I missed the last shot.", opts: [["Oh, I'm sorry to hear that. You trained so hard.", true, 'Arăți că înțelegi.'], ["I'm sorry to hearing that.", false, 'Corect: *sorry to hear*.'], ['So it was your fault!', false, 'Asta doare.']] },
  { who: 'Nico', says: "Everybody will be laughing at me tomorrow.", opts: [["I don't think so. Your team knows how well you played.", true, 'Încurajezi cu un motiv adevărat.'], ['Yes, they will be laugh.', false, 'Nu ajută și e greșit: *will be laughing*.'], ["Who cares?", false, 'Lui îi pasă.']] },
  { who: 'Nico', says: 'Maybe. Thanks. I feel a bit better.', opts: [["Good! Why don't we get an ice cream? I'm buying.", true, 'La sfârșit, propui ceva.'], ["Why don't we to get an ice cream?", false, 'Fără *to* după *Why don\'t we*.'], ['Then stop talking about it.', false, 'Închide ușa pe care tocmai a deschis-o.']] },
  { who: 'Nico', says: "Deal! But I'm having two." },
]);
mountOrder($('#ordine'), [
  { ro: 'Îmi pare rău să aud asta.', w: ["I'm", 'sorry', 'to', 'hear', 'that'], x: ['hearing'], e: '*sorry to* + verb simplu.' },
  { ro: 'Hai să mergem la o plimbare!', w: ['Why', "don't", 'we', 'go', 'for a walk'], x: ['to'], e: '*Why don\'t we* + verb simplu.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *You look sad. What\'s the …?*', ['matter', "What's the matter?", 'problem'], '„Ce s-a întâmplat?”'],
  ['Completează cu un cuvânt: *… up! Tomorrow is a new day.*', ['Cheer', 'Cheer up!'], '„Înveselește-te!”'],
  ['Completează cu un cuvânt: *You can count … me.*', ['on', 'You can count on me'], '„Pe mine.”'],
]);
quest();
