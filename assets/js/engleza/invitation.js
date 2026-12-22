import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('invitation');
heroRows([
  ["I'm having a party", 'ce', '#ffd23f', '1. Ce', 'Ce', "Planul e fixat: I'm having."], ['on Saturday at 4', 'când', '#5ad1ff', '2. Când', 'Când', 'on + zi, at + oră.'], ["at my gran's", 'unde', '#4ade80', '3. Unde', 'Unde', 'Locul, clar.'], ['bring a hat', 'ce aduci', '#c084fc', '4. Ce aduci', 'Ce aduci', 'Could you bring…?'], ['by Wednesday', 'răspunsul', '#ff6b5e', '5. Până când răspunzi', 'Răspunsul', 'Let me know by…'],
]);
mountSeq($('#ordine'), [['Dear Vlad,', 'Întâi, pentru cine e.'], ['Would you like to come to our film night?', 'Ce: evenimentul.'], ["It's on Friday at seven, in our garden.", 'Când și unde.'], ['Bring a blanket, because it gets cold there at night.', '*there* = în grădină, spusă deja.'], ['Please let me know by Thursday.', 'Termenul de răspuns.'], ['See you soon, Ema', 'La sfârșit, semnătura.']], '', 'Invitația e completă.');
mountSort($('#sort'), {
  bins: [['d', 'Vine'], ['n', 'Nu vine']],
  items: [["Thanks! I'd love to come.", 'd', "I'd love to = cu mare drag."], ["I'll be there!", 'd', 'Va fi acolo.'], ["Count me in!", 'd', 'Pune-mă și pe mine la socoteală.'], ["I'm sorry, but I'm visiting my gran that day.", 'n', 'Un refuz cu motiv.'], ["I'd love to, but I can't.", 'n', '„Mi-ar plăcea, dar nu pot.”'], ["Thanks for inviting me, but I'm away.", 'n', 'away = plecat.']],
});
mountDraft($('#draft'), $('#lista'), 'ia-engleza7-invitatie', t => checkText(t, [
  ['Salutul: *Hi … / Dear …*', /^\s*(hi|hello|dear|hey)\s+\w+/i], ['Ce: *party, film night, picnic*… sau *come to*', /\b(party|picnic|film|birthday|match|concert|game|barbecue|sleepover|come to)\b/i], ['Ziua', /\b((mon|tues|wednes|thurs|fri|satur|sun)day|tomorrow|\d{1,2} (january|february|march|april|may|june|july|august|september|october|november|december))\b/i],
  ['Ora', /\b((at|from) (\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|a quarter|noon)|\d{1,2} ?[ap]m|\d{1,2}[.:]\d\d)\b/i], ['Ce aduce: *bring*', /\bbring\b/i], ['Termenul: *let me know by…*', /\bby \w+/i],
], 50, 100));
quest();
