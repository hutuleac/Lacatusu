import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('gadgets');
heroRows([
  ['wash + er', 'dishwasher', '#5ad1ff', 'Spală vase', 'wash', 'dish + washer: cel care spală vasele.'],
  ['open + er', 'tin opener', '#ffd23f', 'Deschide conserve', 'open', 'tin + opener: cel care deschide conserva.'],
  ['dry + er', 'hairdryer', '#c084fc', 'Usucă părul', 'dry', 'hair + dryer: cel care usucă părul.'],
  ['clean + er', 'vacuum cleaner', '#4ade80', 'Aspiră praful', 'clean', 'vacuum + cleaner: aspiratorul.'],
]);
mountCards($('#carti'), [
  ['a dishwasher', 'o mașină de spălat vase', '*Put the plates in the dishwasher.*'], ['a washing machine', 'o mașină de spălat rufe', 'Pentru haine.'], ['a vacuum cleaner', 'un aspirator', 'În Anglia se spune și *a hoover*.'], ['a fridge', 'un frigider', 'De la *refrigerator*.'], ['a hairdryer', 'un uscător de păr', '*dry* = uscat'],
  ['a tin opener', 'un deschizător de conserve', '*a tin* = o conservă'], ['a kettle', 'un fierbător, un ceainic', '*Put the kettle on.*'], ['an iron', 'un fier de călcat', '/ˈaɪən/: *r* nu se aude.'], ['a cooker', 'un aragaz', 'Bucătarul e *a cook*.'], ['a remote control', 'o telecomandă', 'Pentru televizor.'],
], 10);
mountCards($('#carti2'), [
  ['do the washing-up', 'a spăla vasele', 'De mână.'], ['do the washing', 'a spăla rufele', 'Fără *up*!'], ['do the ironing', 'a călca rufe', 'Cu *an iron*.'], ['make the bed', 'a face patul', 'Cu *make*, nu cu *do*.'], ['set the table', 'a pune masa', 'Se spune și *lay the table*.'], ['tidy up', 'a face ordine', '*Tidy up your room!*'], ['vacuum the floor', 'a aspira', '/ˈvækjuːm/'], ['load the dishwasher', 'a pune vasele în mașină', 'Opusul: *empty* sau *unload*.'],
]);
mountSort($('#sort'), {
  bins: [['d', 'do'], ['m', 'make'], ['a', 'alt verb']],
  items: [['… the ironing', 'd', 'do the ironing'], ['… the shopping', 'd', 'do the shopping'], ['… the washing-up', 'd', 'do the washing-up'], ['… your homework', 'd', 'do your homework'], ['… your bed', 'm', 'make your bed'], ['… a cake', 'm', 'make a cake: creezi ceva.'], ['… breakfast', 'm', 'make breakfast: pregătești ceva.'], ['… the table (pui masa)', 'a', 'set the table sau lay the table'], ['… out the rubbish (duci gunoiul)', 'a', 'take out the rubbish']],
});
mountOrder($('#ordine'), [
  { ro: 'Cine calcă rufele la tine acasă?', w: ['Who', 'does', 'the ironing', 'in your house'], x: ['makes'], e: '*do the ironing*, iar la *who* verbul are -s.' },
  { ro: 'Trebuie să-mi fac patul în fiecare zi.', w: ['I', 'have to', 'make', 'my bed', 'every day'], ok: ['every day I have to make my bed'], x: ['do'], e: '*make the bed*.' },
  { ro: 'Pune vasele în mașină, te rog.', w: ['Put', 'the plates', 'in', 'the dishwasher', 'please'], ok: ['please put the plates in the dishwasher'], x: ['washing machine'], e: 'În *washing machine* pui haine.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie aparatul: *It keeps your food cold. It\'s a …*', ['fridge', 'a fridge', 'refrigerator', "It's a fridge"], 'E în bucătărie și e rece.'],
  ['Completează cu *do* sau *make*: *Please … your bed before school.*', ['make', 'Please make your bed before school'], 'E excepția din lecție.'],
  ['Scrie aparatul care calcă haine: *an …*', ['iron', 'an iron'], 'Același cuvânt înseamnă și „fier”.'],
]);
quest();
