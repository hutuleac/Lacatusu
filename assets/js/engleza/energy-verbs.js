import { $, lesson, box, lay, layers, mountCards, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('energy-verbs');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e';
layers('hero', `<circle cx="200" cy="170" r="50" fill="#0e1530" stroke="#a9b4c9" stroke-width="6"/><path d="M200 136v26" stroke="#a9b4c9" stroke-width="7" stroke-linecap="round"/>` + tx(200, 192, 'turn', '#e8edf7', 22) + [['on', 'pornește', 70, 110, V], ['off', 'oprește', 330, 110, R], ['up', 'mai tare', 70, 214, Y], ['down', 'mai încet', 330, 214, B]].map(([t, r, x, y, c], i) => lay(i, box(x, y, 116, t, c, 44, 22) + tx(x, y + 44, r, c, 16))).join(''),
  [['turn on', V], ['turn off', R], ['turn up', Y], ['turn down', B]], [['turn on', 'Turn on the light: aprinde lumina.'], ['turn off', 'Turn off the TV: oprește televizorul.'], ['turn up', 'Turn up the radio: dă mai tare.'], ['turn down', 'Turn down the heating: dă căldura mai încet.']]);
mountCards($('#carti'), [
  ['turn on', 'a porni, a aprinde', 'Și *switch on*.'], ['turn off', 'a opri, a stinge', 'Și *switch off*.'], ['turn up', 'a da mai tare', ''], ['turn down', 'a da mai încet', ''], ['plug in', 'a băga în priză', '*a plug* = un ștecher'], ['unplug', 'a scoate din priză', ''], ['to charge', 'a încărca', '*charge your phone*'], ['to save', 'a economisi, a salva', ''], ['to waste', 'a risipi', ''],
], 9);
mountSort($('#sort'), {
  bins: [['s', 'save energy'], ['w', 'waste energy']],
  items: [['You leave the TV on all night.', 'w', 'leave on = a lăsa pornit'], ['You put on a jumper and turn down the heating.', 's', 'Mai puțină căldură.'], ['You unplug your charger.', 's', 'Nu mai trage curent.'], ['You open the window and turn up the heating.', 'w', 'Încălzești strada.'], ['You turn off the lights when you go out.', 's', 'Nu luminezi o cameră goală.'], ['You boil a full kettle for one cup of tea.', 'w', 'Încălzești apă pe care n-o bei.']],
});
const A = [['the light', 'it', 'lumina', '-o'], ['the speakers', 'them', 'boxele', '-le'], ['my phone', 'it', 'telefonul meu', '-l']], K = [['turn', 'on', 'pornește'], ['turn', 'off', 'oprește'], ['plug', 'in', 'bagă în priză']];
const V2 = [['Aprinde lumina.', 'Stinge lumina.', 'Bagă lampa în priză.'], ['Pornește boxele.', 'Oprește boxele.', 'Bagă boxele în priză.'], ['Pornește telefonul.', 'Oprește telefonul.', 'Bagă telefonul la încărcat.']], N = [['the light', 'the light', 'the lamp'], ['the speakers', 'the speakers', 'the speakers'], ['your phone', 'your phone', 'your phone']];
mountLab($('#lab'), [['Aparatul', ['lumina', 'boxele', 'telefonul']], ['Comanda', K.map(k => k[2])], ['Cum îl numești', ['cu numele', 'cu *it / them*']]], (a, k, p) => { const [v, q] = K[k], pr = A[a][1]; return { t: p ? `${v[0].toUpperCase() + v.slice(1)} ${pr} ${q}.` : `${v[0].toUpperCase() + v.slice(1)} ${q} ${N[a][k]}.`, x: p ? `${v[0].toUpperCase() + v.slice(1)} ${q} ${pr}.` : '', ro: V2[a][k], e: p ? 'Pronumele stă mereu la mijloc.' : `Merge și: *${v[0].toUpperCase() + v.slice(1)} ${N[a][k]} ${q}.*` }; });
mountOrder($('#ordine'), [
  { ro: 'Muzica e prea tare. Dă-o mai încet.', w: ['The music', 'is', 'too loud', 'Turn', 'it', 'down'], ok: ['turn it down the music is too loud'], x: ['up'], e: '*turn it down*: pronumele la mijloc.' },
  { ro: 'Nu uita să stingi lumina.', w: ["Don't forget", 'to', 'turn off', 'the light'], x: ['close'], e: 'Lumina nu se „închide” în engleză.' },
  { ro: 'Trebuie să-mi încarc telefonul.', w: ['I', 'need', 'to', 'charge', 'my phone'], x: ['load'], e: '*charge* = a încărca o baterie.' },
]);
mountWrite($('#scrieQ'), [
  ['Înlocuiește *the TV* cu *it*: *Turn on the TV.*', ['Turn it on.', 'Turn it on'], 'Pronumele stă la mijloc.'],
  ['Completează cu un cuvânt: *I can\'t hear the film. Can you turn it …?*', ['up', 'Can you turn it up?'], 'Mai tare.'],
  ['Opusul lui *save energy*: *… energy*', ['waste', 'waste energy'], '„A risipi”.'],
]);
quest();
