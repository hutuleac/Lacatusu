import { $, lesson, box, lay, layers, mountDraft, mountSeq, mountSort, tx } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('housework-paragraph');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', lay(0, box(200, 88, 330, 'Everybody helps at home.', Y, 44, 18)) + lay(1, ['Mum cooks,', 'I tidy up,', 'Dad irons.'].map((t, i) => box(82 + i * 118, 160, 110, t, B, 42, 14)).join('')) + lay(2, tx(141, 208, 'and', '#e8edf7', 20) + tx(259, 208, 'but', '#e8edf7', 20)) + lay(3, box(200, 250, 330, 'I think it is fair.', V, 44, 18)),
  [['1. Ideea', Y], ['2. Detaliile', B], ['3. Legăturile'], ['4. Încheierea', V]],
  [['Ideea', 'Prima propoziție spune despre ce e paragraful.'], ['Detaliile', 'Cine, ce, cât de des. Toate despre aceeași idee.'], ['Legăturile', 'and, but, because, so: propozițiile se leagă.'], ['Încheierea', 'O părere sau o concluzie.']]);
mountSeq($('#ordine'), [['Everyone in our flat has a job to do.', 'Începi cu ideea întregului paragraf.'], ['My sister cooks, and I do the washing-up after dinner.', 'Vine primul detaliu: cine ce face.'], ['I also have to take out the rubbish on Mondays.', '*also* adaugă încă o treabă după prima.'], ["It's boring, but it only takes five minutes.", '*It* trimite la treaba de luni.'], ['In my opinion, sharing the housework is fair.', 'La sfârșit vine părerea.']], '', 'Paragraful e complet.');
mountSort($('#sort'), {
  bins: [['b', 'because'], ['s', 'so'], ['c', 'but']],
  items: [['I like cooking … it is creative.', 'b', 'Urmează motivul.'], ['I hate ironing … it takes hours.', 'b', 'Urmează motivul.'], ['The kitchen was dirty, … I cleaned it.', 's', 'Urmează ce ai făcut din cauza asta.'], ['We have a dishwasher, … I don\'t wash plates.', 's', 'Urmează urmarea.'], ['I like cooking, … I hate washing up.', 'c', 'Două păreri opuse.'], ['He is only five, … he can make his bed.', 'c', 'Te-ai aștepta să nu poată.']],
});
mountDraft($('#draft'), $('#lista'), 'ia-engleza7-paragraf', t => checkText(t, [
  ['O treabă din casă: *make my bed, cook, do the washing-up*…', /\b(beds?|cook\w*|wash\w*|iron\w*|tidy|clean\w*|vacuum\w*|table|rubbish|shopping|dishwasher)\b/i],
  ['Motivul: *because*', /\bbecause\b/i], ['Încă o legătură: *but*, *so* sau *also*', /\b(but|so|also)\b/i], ['Cât de des: *always, usually, every day*…', /\b(always|usually|often|sometimes|never|every \w+|on \w+days?)\b/i],
  ['*have to* sau *should*', /\b(ha(ve|s) to|should)\b/i], ['O părere: *I think*, *In my opinion*', /\b(i think|in my opinion|i believe)\b/i],
], 50, 90));
quest();
