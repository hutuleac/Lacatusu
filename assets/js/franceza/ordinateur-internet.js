import { $, lesson, heroRows, mountCards, mountOrder, mountSeq, mountSort, mountWrite } from './kit.js';
const quest = lesson('ordinateur-internet');
heroRows([
  ['le clavier', 'tastatura', '#ffd23f', 'Tastatura', 'Tastatura', 'Masculin; are touches = taste.'], ['la souris', 'mouse-ul', '#ff6b5e', 'Mouse-ul', 'Mouse-ul', 'Feminin: șoarecele.'], ["l'écran", 'ecranul', '#5ad1ff', 'Ecranul', 'Ecranul', 'Masculin: un écran.'], ["l'imprimante", 'imprimanta', '#4ade80', 'Imprimanta', 'Imprimanta', 'Feminin: une imprimante.'],
]);
mountCards($('#carti'), [
  ['un ordinateur', 'un calculator', 'Masculin.'], ['un clavier', 'o tastatură', ''], ['une touche', 'o tastă', ''], ['une souris', 'un mouse; un șoarece', ''], ['un écran', 'un ecran', ''], ['une imprimante', 'o imprimantă', ''], ['une clé USB', 'un stick de memorie', '*clé* = cheie'], ['un fichier', 'un fișier', ''], ['un mot de passe', 'o parolă', ''], ['cliquer sur', 'a da clic pe', ''], ['enregistrer', 'a salva; a înregistra', ''], ['imprimer', 'a tipări', ''],
], 10);
mountSort($('#sort'), {
  bins: [['i', 'trimit informații'], ['o', 'le arată sau le redau']],
  items: [['le clavier', 'i', 'Scrii cu ea.'], ['la souris', 'i', 'Dai clic.'], ['le micro', 'i', 'Îți ia vocea.'], ['la webcam', 'i', 'Îți ia imaginea.'], ["l'écran", 'o', 'Arată imaginea.'], ["l'imprimante", 'o', 'Tipărește pe hârtie.'], ['les haut-parleurs', 'o', 'Boxele redau sunetul.']],
});
mountSeq($('#ordine2'), [["J'allume l'ordinateur.", 'Întâi îl pornești.'], ['Je tape mon mot de passe.', 'Apoi parola.'], ["J'ouvre un nouveau document.", 'Deschizi un document nou.'], ["J'écris mon exposé.", 'Scrii referatul.'], ["J'enregistre le fichier.", 'Îl salvezi, ca să nu-l pierzi.'], ["J'imprime trois pages.", 'Îl tipărești.'], ["J'éteins l'ordinateur.", 'La sfârșit îl închizi.']], '', 'Referatul e gata.');
mountOrder($('#ordine'), [
  { ro: 'Dau clic pe imagine.', w: ['Je', 'clique', 'sur', "l'image"], x: ['à'], e: '*cliquer sur*' },
  { ro: 'Nu uita să salvezi fișierul!', w: ["N'oublie pas", "d'enregistrer", 'le fichier'], x: ['enregistrer'], e: '*oublier de* + infinitiv.' },
  { ro: 'Mouse-ul meu nu funcționează.', w: ['Ma souris', 'ne', 'marche', 'pas'], x: ['mon'], e: '*marcher* = a merge, a funcționa.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie în franceză, cu articol: „o tastatură”.', ['un clavier'], 'Masculin!'],
  ['Scrie în franceză, cu articol: „o imprimantă”.', ['une imprimante'], 'Feminin.'],
  ['Completează cu trei cuvinte: *J\'ai oublié mon ….* („parola”)', ['mot de passe', "J'ai oublié mon mot de passe"], 'Literal, „cuvânt de trecere”.'],
]);
quest();
