import { $, lesson, layers, lay, box, mountSort, mountSeq, mountDraft } from './kit.js';
import { checkEmail } from './gram.js';
const quest = lesson('school-email');
const C = ['#ffd23f', '#5ad1ff', '#4ade80', '#c084fc', '#ff6b5e'];
const P = ['Hi Alex,', 'Thanks for your email!', 'My school is big and noisy.', 'What about you?', 'Write soon, Mara'];

layers('hero', '<rect x="50" y="52" width="300" height="236" rx="16" fill="#0e1530" stroke="#2a3557" stroke-width="2"/>' + P.map((t, i) => lay(i, box(200, 80 + i * 45, 260, t, C[i], 34, 16))).join(''),
  [['1. Salutul', C[0]], ['2. Începutul', C[1]], ['3. Detaliile', C[2]], ['4. Întrebarea', C[3]], ['5. Încheierea', C[4]]],
  [['Salut', 'Hi sau Hello, numele, virgulă.'], ['Început', 'Mulțumești pentru mesaj sau întrebi ce mai face.'], ['Detalii', 'Partea cea mai lungă: programul, materiile, ce faci după ore.'], ['Întrebare', 'Prietenul tău are la ce să răspundă.'], ['Încheiere', 'Write soon sau Best wishes, apoi numele tău.']]);
mountSeq($('#ordine'), ['Hi Tom,', 'Thanks for your message! How are you?', 'We have six lessons a day, and I like Art best.', 'What is your favourite subject?', 'Best wishes,', 'Ioana'],
  'Gândește-te la ordine: salut, început, detalii, întrebare, încheiere, nume.', 'Emailul e complet.');
mountSort($('#sort'), {
  bins: [['p', 'Către un prieten'], ['o', 'Oficial']],
  items: [['Hi there!', 'p', 'Salut prietenos.'], ['Write soon!', 'p', '„Scrie-mi curând!”'], ['How are things?', 'p', '„Cum merge?”'], ['Take care,', 'p', '„Ai grijă de tine.”'], ['Dear Sir or Madam,', 'o', 'Când nu știi numele persoanei.'], ['Yours faithfully,', 'o', 'Încheiere foarte oficială.'], ['I am writing to ask for information.', 'o', 'Ton oficial.']],
});
mountDraft($('#mail'), $('#lista'), 'ia-engleza7-email', checkEmail);
quest();
