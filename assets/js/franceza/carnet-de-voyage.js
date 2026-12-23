import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('carnet-de-voyage');
heroRows([
  ['1. Le départ', 'nous avons pris…', '#5ad1ff', 'Plecarea', '1. Plecarea', 'Când, unde, cu ce.'], ['2. La visite', 'nous avons vu…', '#ffd23f', 'Vizita', '2. Vizita', 'Un singur loc, bine ales.'], ['3. Le goût', "j'ai mangé…", '#ff6b5e', 'Gustul', '3. Gustul', 'Ce ai mâncat.'], ['4. La surprise', "c'était…", '#4ade80', 'Surpriza', '4. Surpriza', 'Ce nu ai prevăzut.'],
]);
mountSort($('#sort'), {
  bins: [['d', 'le départ'], ['v', 'la visite'], ['g', 'le goût'], ['s', 'la surprise']],
  items: [["Nous avons pris l'avion à six heures.", 'd', 'Drumul.'], ["J'ai fait ma valise le matin.", 'd', 'Bagajul.'], ['Nous avons vu un vieux château.', 'v', 'Un loc.'], ['Le guide a parlé des rois.', 'v', 'La castel sau la muzeu.'], ["J'ai goûté un fromage très fort !", 'g', 'Mâncarea.'], ['Les crêpes étaient délicieuses.', 'g', 'Mâncarea.'], ['Tout à coup, il a neigé en avril !', 's', 'Neprevăzut.'], ["Par hasard, j'ai vu mon professeur dans la rue !", 's', 'Din întâmplare.']],
});
mountSeq($('#ordine'), [['Page 1. Vendredi, nous avons pris le bus pour Brașov.', 'Plecarea.'], ["Le voyage a duré trois heures. Enfin, nous avons vu les montagnes !", 'Drumul.'], ["Page 2. Samedi matin, nous avons visité l'Église noire.", 'Vizita.'], ['Page 3. À midi, après la visite, j\'ai mangé une soupe chaude.', 'Gustul.'], ["Page 4. L'après-midi, un écureuil a volé mon biscuit !", 'Surpriza.'], ["Dimanche, nous avons repris le bus. C'était un beau week-end.", 'Întoarcerea.']], '', 'Un weekend întreg, în patru pagini.');
mountDraft($('#draft'), $('#lista'), 'ia-franceza7-carnet', t => checkText(t, [
  ['Plecarea: *nous avons pris, je suis parti…*', /(ai|avons|a) pris|parti/i], ['Ce ai văzut: *vu* sau *visité*', /(?<!\p{L})(vue?s?|visité)(?!\p{L})/iu], ['Ce ai mâncat: *mangé, goûté, bu*', /(?<!\p{L})(mangé|goûté|bu)(?!\p{L})/iu],
  ['Un cuvânt de timp: *samedi, à midi, le soir…*', /(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|matin|midi|soir|hier)/i], ['O impresie: *C\'était… / C\'est mon meilleur souvenir*', /c['’](était|est)/i], ['Cele patru pagini: *Page 1 … Page 4*', /page 1[\s\S]*page 2[\s\S]*page 3[\s\S]*page 4/i],
], 60, 120));
quest();
