import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('making-a-difference', 10, ['hot-topic', 'may-might-could', 'unless', 'environment', 'energy-verbs', 'surprise-enthusiasm', 'before-its-too-late', 'magazine-article']);
heroRows([
  ['It might rain.', 's-ar putea', '#5ad1ff', 'might + verb simplu', 'might', 'La fel: may, could.'], ['unless we run', "if we don't run", '#ffd23f', 'unless = if … not', 'unless', 'Verbul rămâne afirmativ.'], ['Turn it off!', 'oprește-l', '#ff6b5e', 'pronumele la mijloc', 'turn off', 'turn on, off, up, down'], ['What a day!', 'ce zi!', '#4ade80', 'What a + singular', 'What a', 'How + adjectiv: How nice!'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [['She may not come.', 'c', 'may not + verb'], ["I'll go unless it rains.", 'c', 'unless + prezent'], ['Please turn it down.', 'c', 'pronumele la mijloc'], ['What lovely flowers!', 'c', 'plural: What'], ['It might to be true.', 'g', 'Corect: It might be true.'], ["We'll lose unless we don't try.", 'g', "Corect: We'll lose unless we try."], ['Close the light, please.', 'g', 'Corect: Turn off the light, please.'], ['How beautiful day!', 'g', 'Corect: What a beautiful day!']],
});
mountWrite($('#scrieQ'), [
  ['*if* sau *unless*? *You can\'t swim here … you wear a cap.*', ['unless', "You can't swim here unless you wear a cap"], 'Fără cască nu ai voie.'],
  ['Înlocuiește *the radio* cu *it*: *Turn up the radio.*', ['Turn it up.', 'Turn it up'], 'Pronumele la mijloc.'],
  ['Completează cu un cuvânt: *Glass, paper and metal: you can … them.*', ['recycle', 'reuse', 'You can recycle them'], 'Unul dintre cele trei *re-*.'],
]);
mountOrder($('#ordine'), [
  { ro: 'S-ar putea să fie în bucătărie.', w: ['It', 'could', 'be', 'in the kitchen'], x: ['is'], e: '*could* + *be*.' },
  { ro: 'Ce veste bună!', w: ['What', 'good', 'news'], x: ['a'], e: '*news* e nenumărabil: fără *a*.' },
  { ro: 'Planta moare dacă nu o uzi.', w: ['The plant', 'will die', 'unless', 'you', 'water', 'it'], ok: ['unless you water it the plant will die'], x: ["don't"], e: 'Negația e în *unless*.' },
]);
quest();
