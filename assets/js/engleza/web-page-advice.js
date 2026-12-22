import { $, lesson, layers, lay, box, mountSort, mountOrder, mountDraft } from './kit.js';
import { checkAdvice } from './gram.js';
const quest = lesson('web-page-advice');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', P = '#c084fc', T = ['Read first!', 'Be polite!', 'Ask first!', 'Take a break!'];
const loc = i => [122 + (i % 2) * 156, 168 + (i >> 1) * 70], rnd = (x, y, w) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="6" rx="3" fill="#46557f"/>`;

layers('hero',
  `<rect x="36" y="48" width="328" height="242" rx="14" fill="#0e1530" stroke="#2a3557" stroke-width="3"/>` +
  lay(0, box(200, 78, 260, 'Group chats: four tips', Y, 36, 17)) + lay(1, rnd(200, 108, 280) + rnd(200, 120, 220) + rnd(200, 132, 250)) +
  lay(2, T.map((t, i) => box(...loc(i), 146, t, V, 34, 16)).join('')) + lay(3, T.map((_, i) => rnd(loc(i)[0], loc(i)[1] + 25, 130) + rnd(loc(i)[0], loc(i)[1] + 36, 100)).join('').replaceAll('#46557f', B)),
  [['1. Titlul', Y], ['2. Introducerea'], ['3. Patru puncte', V], ['4. Explicațiile', B]],
  [['Title', 'Scurt: cititorul știe din prima despre ce e vorba.'], ['Introduction', 'Una sau două propoziții: de ce merită citită pagina.'], ['Four tips', 'Fiecare punct începe cu un verb și se termină cu semnul exclamării.'], ['Reasons', 'Sub fiecare punct explici de ce sau cum.']]);

mountOrder($('#ordine'), [
  { ro: 'Ar trebui să te deconectezi mereu.', w: ['You', 'should', 'always', 'log out'], ok: ['You always should log out'], x: ['to'], e: '*always* stă înaintea verbului principal, iar după *should* nu pui *to*.' },
  { ro: 'Citește regulile cu atenție.', w: ['Read', 'the rules', 'carefully'], ok: ['Carefully read the rules'], x: ['careful'], e: 'Cum citești? *carefully*, cu *-ly*.' },
  { ro: 'Ai grijă să ceri voie înainte.', w: ['Make', 'sure', 'you', 'ask', 'first'], x: ['to'], e: '*Make sure you* + verb.' },
  { ro: 'Nu-ți spune niciodată parola.', w: ['Never', 'share', 'your', 'password'], x: ["don't"], e: '*Never* e deja negativ, deci fără *don\'t*.' },
]);
mountSort($('#sort'), {
  bins: [['s', 'Sfat'], ['p', 'Părere sau fapt']],
  items: [['Never share your password.', 's', 'Îți spune ce să nu faci.'], ['Make sure you log out.', 's', 'Îți spune ce să faci.'], ['You had better ask an adult.', 's', 'had better = ai face bine să.'], ['Take a break every hour.', 's', 'Imperativ: Take.'], ['I think online games are fun.', 'p', 'I think anunță o părere.'], ['My cousin has two phones.', 'p', 'Spune doar un fapt.'], ['In my opinion, this website is slow.', 'p', 'In my opinion = după părerea mea.']],
});
mountDraft($('#pagina'), $('#lista'), 'ia-engleza7-sfaturi', checkAdvice);
quest();
