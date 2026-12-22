import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('health-problem');
heroRows([
  ["I've got", 'a headache', '#ffd23f', "I've got + problema", "I've got", 'a cold, a cough, a temperature, a stomach ache'], ['My knee', 'hurts', '#ff6b5e', 'partea + hurts', 'hurts', 'Plural: my knees hurt, fără -s.'], ['I feel', 'sick', '#5ad1ff', 'I feel + adjectiv', 'I feel', 'sick = îmi e greață; dizzy = amețit'],
]);
mountCards($('#carti'), [
  ['a headache', 'durere de cap', '/ˈhedeɪk/'], ['a stomach ache', 'durere de burtă', '/ˈstʌmək eɪk/'], ['a toothache', 'durere de dinți', ''], ['a sore throat', 'durere în gât', '/sɔː θrəʊt/'], ['a cough', 'tuse', '/kɒf/'], ['a temperature', 'febră', '*have a temperature*'], ['a cold', 'răceală', '*catch a cold*'], ['dizzy', 'amețit', '*I feel dizzy.*'], ['to sneeze', 'a strănuta', ''], ['medicine', 'medicament', '/ˈmedsən/'],
]);
mountSort($('#sort'), {
  bins: [['g', "I've got…"], ['h', 'My…'], ['f', 'I feel…']],
  items: [['a sore throat', 'g', "I've got a sore throat."], ['a temperature', 'g', "I've got a temperature."], ['a cough', 'g', "I've got a cough."], ['back hurts', 'h', 'My back hurts.'], ['feet hurt', 'h', 'My feet hurt.'], ['dizzy', 'f', 'I feel dizzy.'], ['sick', 'f', 'I feel sick.'], ['better today', 'f', 'I feel better today.']],
});
mountDialog($('#chat'), [
  { who: 'Nurse', says: "Come in and sit down. What's the matter?", opts: [["I've got a headache and I feel dizzy.", true, '*I\'ve got* + problema, *I feel* + adjectiv.'], ['Me hurts the head.', false, 'Corect: *My head hurts.*'], ["I'm a headache.", false, 'Înseamnă că TU ești o durere de cap!']] },
  { who: 'Nurse', says: 'Oh dear. How long have you had it?', opts: [['Since this morning. I played football in the sun.', true, '*since* + începutul.'], ['Since three hours.', false, 'Durata cere *for three hours*.'], ['I have it yesterday.', false, 'Timpul nu se potrivește: *Since yesterday.*']] },
  { who: 'Nurse', says: 'Did you drink any water?', opts: [["Not much. I forgot my bottle.", true, 'Un răspuns sincer o ajută pe asistentă.'], ['I drink tomorrow.', false, 'Te-a întrebat despre trecut.'], ['Yes, my bottle hurts.', false, 'Sticla nu doare.']] },
  { who: 'Nurse', says: "You've probably had too much sun. You should drink some water and lie down in the shade.", opts: [['All right. What should I do if I feel worse?', true, 'Întrebi ce faci mai departe: *if* + prezent.'], ['What should I do if I will feel worse?', false, 'După *if*, fără *will*.'], ["No, I mustn't.", false, 'Înseamnă „am interdicție”.']] },
  { who: 'Nurse', says: "If you feel worse, tell an adult at once and we'll call a doctor." },
]);
mountOrder($('#ordine'), [
  { ro: 'Mă dor picioarele. (labele picioarelor)', w: ['My', 'feet', 'hurt'], x: ['hurts'], e: 'Plural: fără -s.' },
  { ro: 'De când ai febră?', w: ['How long', 'have', 'you', 'had', 'a temperature'], x: ['has'], e: '*have you had*' },
  { ro: 'Ar trebui să mergi la dentist.', w: ['You', 'should', 'go', 'to', 'the dentist'], x: ['goes'], e: '*should* + verb simplu.' },
]);
mountWrite($('#scrieQ'), [
  ['Pune verbul *hurt* la forma potrivită: *My elbow ….*', ['hurts', 'My elbow hurts'], 'Un singur cot.'],
  ['Scrie într-un cuvânt: „durere de cap”: *I\'ve got a …*', ['headache', 'a headache', "I've got a headache"], '*head* + *ache*.'],
  ['Completează cu un cuvânt: *I\'m sneezing. I\'ve got a ….* („răceală”)', ['cold', "I've got a cold"], 'Același cuvânt cu „rece”.'],
]);
quest();
