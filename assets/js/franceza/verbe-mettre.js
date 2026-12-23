import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { conj, maj } from './gram.js';
const quest = lesson('verbe-mettre');
heroRows([
  ['je mets', 'nous mettons', '#5ad1ff', 'Un t scris, mut / doi t auziți', 'je / nous', 'mets: „me”; mettons: se aude t.'], ['tu mets', 'vous mettez', '#ffd23f', '-s la tu, -ez la vous', 'tu / vous', 'tu mets sună exact ca je mets.'], ['il met', 'ils mettent', '#ff6b5e', '-ent nu se citește', 'il / ils', 'il met: „me”; ils mettent: „met”.'],
]);
const RO = ['Pun', 'Pui', 'Pune', 'Punem', 'Puneți', 'Pun'], O = [['des baskets', 'adidași', '*mettre* + haină sau încălțăminte = a-și pune.'], ['une écharpe', 'un fular', '*mettre* + haină = a-și pune.'], ['la table', 'masa', '*mettre la table*: farfurii, tacâmuri, pahare.'], ['du sucre dans le thé', 'zahăr în ceai', '*mettre … dans …* = a pune în.']];
mountLab($('#lab'), [['Cine', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Ce', O.map(o => o[0])]], (i, j) => ({ t: `${maj(conj('mettre', i))} ${O[j][0]}.`, ro: `${RO[i]} ${O[j][1]}.`, e: O[j][2] + (i > 2 ? ' Se aude *t*.' : ' *ts / t* de la sfârșit nu se aude.') }));
mountSort($('#sort'), {
  bins: [['h', 'a (se) îmbrăca'], ['p', 'a așeza, a pune'], ['t', 'a-i lua timp']],
  items: [['Je mets mon pull.', 'h', 'Îmi pun puloverul.'], ['Mets tes gants !', 'h', 'Pune-ți mănușile!'], ['Elle met la table.', 'p', 'Pune masa.'], ['Vous mettez les livres dans le sac.', 'p', 'Puneți cărțile în geantă.'], ['Nous mettons du sucre dans le thé.', 'p', 'Punem zahăr în ceai.'], ['Je mets dix minutes pour aller au collège.', 't', 'Îmi ia zece minute până la școală.'], ['Ils mettent une heure en train.', 't', 'Le ia o oră cu trenul.']],
});
mountOrder($('#ordine'), [
  { ro: 'Punem masa în grădină.', w: ['Nous', 'mettons', 'la table', 'dans le jardin'], x: ['mettez'], e: '*nous* → *-ons*.' },
  { ro: 'Ei își pun cizmele.', w: ['Ils', 'mettent', 'leurs bottes'], x: ['met'], e: '*ils* → *mettent*.' },
  { ro: 'Ce îți pui azi?', w: ["Qu'est-ce que", 'tu', 'mets', "aujourd'hui"], x: ['met'], e: '*tu* → *mets*, cu *-s*.' },
]);
mountWrite($('#scrieQ'), [
  ['*Nous … (mettre) nos manteaux.*', ['mettons', 'Nous mettons nos manteaux'], 'Doi *t* + *-ons*.'],
  ['*Il … (mettre) ses lunettes.*', ['met', 'Il met ses lunettes'], 'Fără *-s*.'],
  ['*Vous … (mettre) la table ?*', ['mettez', 'Vous mettez la table'], '*vous* → *-ez*.'],
  ['La fel ca *mettre*: *Je te le … !* (promettre)', ['promets', 'Je te le promets'], '*pro* + *mets*.'],
]);
quest();
