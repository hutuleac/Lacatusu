import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('diaporama-region');
heroRows([
  ['1. La carte', 'elle se trouve…', '#5ad1ff', 'Unde e', '1. Harta', 'dans le nord, dans le sud'], ['2. Le paysage', 'il y a…', '#4ade80', 'Peisajul', '2. Peisajul', 'des collines, des forêts'], ['3. Le monument', 'on peut visiter…', '#ffd23f', 'Un loc de văzut', '3. Locul', 'on peut + infinitiv'], ['4. Le plat', 'on mange…', '#ff6b5e', 'Un fel de mâncare', '4. Mâncarea', 'une spécialité'], ['5. Un souvenir', "j'ai fait…", '#c084fc', 'O amintire', '5. Amintirea', 'La trecut: passé composé.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'la carte'], ['p', 'le paysage'], ['m', 'le monument'], ['s', 'un souvenir']],
  items: [["Ma région se trouve dans l'ouest.", 'c', 'Unde se află.'], ['Elle est près de la mer Noire.', 'c', 'Unde se află.'], ['Il y a des lacs et des montagnes.', 'p', 'Natura.'], ['Au printemps, les champs sont verts.', 'p', 'Natura.'], ['Ce château a six cents ans.', 'm', 'O clădire veche.'], ["On peut visiter l'église en bois.", 'm', 'O clădire de văzut.'], ["L'été dernier, j'ai dormi sous une tente.", 's', 'O amintire, la trecut.'], ["J'ai appris à nager ici.", 's', 'O amintire, la trecut.']],
});
mountSeq($('#ordine'), [['Bonjour ! Je vais vous présenter la Dobroudja.', 'Introducerea.'], ['Elle se trouve dans le sud-est de la Roumanie.', 'Harta.'], ['Il y a la mer Noire et le delta du Danube.', 'Peisajul.'], ['On peut visiter les ruines grecques d\'Histria.', 'Locul de văzut.'], ['On y mange beaucoup de poisson.', 'Mâncarea.'], ["L'été dernier, j'ai vu des pélicans. C'était magique !", 'Amintirea.'], ['Merci de votre attention !', 'Încheierea.']], '', 'Șapte propoziții, cinci imagini.');
mountDraft($('#draft'), $('#lista'), 'ia-franceza7-regiune', t => checkText(t, [
  ['Unde e: *se trouve dans…*', /se trouve/i], ['Peisajul: *il y a*', /il y a/i], ['Ce vizitezi: *on peut visiter / voir…*', /on peut \p{L}+(er|ir|re)(?!\p{L})/iu], ['Ce se mănâncă: *on mange / une spécialité*', /(mange|spécialité|plat)/i],
  ['O amintire la trecut: *j\'ai…é, nous avons…*', /(j['’]ai|nous avons|on a) \p{L}+/iu], ['O întrebare sau *merci* la final', /(\?|merci)/i],
], 50, 110));
quest();
