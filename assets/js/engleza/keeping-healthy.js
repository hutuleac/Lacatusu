import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('keeping-healthy');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', lay(0, `<rect x="34" y="132" width="96" height="48" rx="22" fill="#c084fc"/><rect x="52" y="146" width="60" height="20" rx="10" fill="#0b1020" opacity=".25"/><circle cx="60" cy="108" r="11" fill="${B}"/><circle cx="84" cy="94" r="15" fill="${B}"/><circle cx="110" cy="106" r="9" fill="${B}"/>` + tx(82, 214, 'clean hands', B, 17)) +
  lay(1, `<circle cx="200" cy="140" r="44" fill="none" stroke="${V}" stroke-width="10"/>` + ln([200, 140], [200, 110], '#e8edf7', 6) + ln([200, 140], [220, 152], '#e8edf7', 6) + tx(200, 214, '60 minutes', V, 17)) +
  lay(2, `<path d="M340 176a46 46 0 1 1 0-80 38 38 0 0 0 0 80z" fill="${Y}"/>` + tx(320, 214, '8–10 hours', Y, 17)) + lay(3, tx(200, 268, 'small habits, big results', '#e8edf7', 22)),
  [['Mâini curate', B], ['O oră de mișcare', V], ['Somn', Y], ['Obiceiuri mici']], [['Clean hands', 'Semmelweis a arătat în 1847 cât contează.'], ['Activity', 'Cam o oră pe zi, adunată din bucăți.'], ['Sleep', 'Opt până la zece ore pentru adolescenți.'], ['Habits', 'Contează ce repeți, nu ce faci o dată.']]);
mountCards($('#carti'), [
  ['a habit', 'un obicei', '*a good habit*'], ['health', 'sănătate', 'Adjectivul: *healthy*.'], ['a germ', 'un microb', 'Fals prieten: nu „germen”-ul plantei.'], ['to believe', 'a crede', '*believe someone*'], ['to die', 'a muri', '*dying*, cu *y*'], ['fewer', 'mai puțini', '*few, fewer*'],
  ['to count', 'a conta, a număra', ''], ['to fall asleep', 'a adormi', '*fall, fell, fallen*'], ['to stay healthy', 'a rămâne sănătos', ''], ['a hospital', 'un spital', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['What did Semmelweis want to understand?', 1, 'De ce mureau atâtea mame.'], ['What did he ask the doctors to do?', 2, 'Să se spele pe mâini cu o soluție specială.'], ["Why didn't they believe him?", 4, 'Oamenii nu știau încă de microbi.'],
  ['How much activity do young people need?', 7, 'Cam o oră pe zi.'], ['Do you have to do sport?', 8, 'Nu neapărat: se pun și mersul, dansul, joaca.'], ['What can help you fall asleep?', 10, 'Să lași telefonul înainte de culcare.'],
]);
mountSort($('#sort'), {
  bins: [['f', 'Fapt'], ['m', 'Mit']],
  items: [['Washing your hands helps to stop germs.', 'f', 'Se știe sigur, cu multe studii în spate.'], ['Walking to school counts as exercise.', 'f', 'OMS numără și mersul pe jos.'], ['Teenagers need more sleep than adults.', 'f', 'Adolescenți: 8–10 ore; adulți: cel puțin 7.'], ['If you go out with wet hair, you will catch a cold.', 'm', 'Răceala vine de la virusuri, nu de la părul ud.'], ["We use only 10% of our brain.", 'm', 'Folosim tot creierul, chiar și în somn.'], ['You have to run every day to be healthy.', 'm', 'Contează orice fel de mișcare.']],
});
mountOrder($('#ordine'), [
  { ro: 'Spală-te pe mâini înainte de masă.', w: ['Wash', 'your hands', 'before', 'eating'], ok: ['before eating wash your hands'], x: ['eat'], e: '*before* + -ing.' },
  { ro: 'Dacă mergi pe jos, o să te simți mai bine.', w: ['If', 'you', 'walk', "you'll", 'feel', 'better'], ok: ["you'll feel better if you walk"], x: ['good'], e: '*good, better*' },
]);
mountWrite($('#scrieQ'), [['Scrie adjectivul de la *health*.', ['healthy'], 'Cu *-y*.'], ['*I brush my teeth after … (eat).*', ['eating', 'I brush my teeth after eating'], '*after* + -ing.'], ['Completează cu un cuvânt: *Washing your hands is a good ….* („obicei”)', ['habit', 'Washing your hands is a good habit'], 'Cinci litere.']]);
quest();
