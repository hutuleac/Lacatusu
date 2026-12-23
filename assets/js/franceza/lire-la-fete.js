import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('lire-la-fete');
heroRows([
  ['une invitation', "je t'invite", '#5ad1ff', 'Invitația', 'Invitația', 'Îți cere un răspuns.'], ['une carte de vœux', 'je vous souhaite', '#ff6b5e', 'Felicitarea', 'Felicitarea', 'Transmite o urare.'], ['une annonce', 'a lieu', '#4ade80', 'Anunțul', 'Anunțul', 'Informează pe toată lumea.'],
]);
mountCards($('#carti'), [
  ['un rendez-vous', 'o întâlnire', ''], ['chez moi', 'la mine acasă', ''], ['un maillot de bain', 'un costum de baie', ''], ['une piscine', 'o piscină', ''], ['répondre', 'a răspunde', ''], ['souhaiter', 'a ura, a dori', ''], ['embrasser', 'a săruta, a îmbrățișa', ''], ['la santé', 'sănătatea', ''], ['un quartier', 'un cartier', ''], ['gratuit', 'gratuit', 'Feminin: *gratuite*.'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ["Quel âge va avoir Malik ?", 1, 'Treisprezece ani.'], ['Où est la fête de Malik ?', 2, 'La el acasă, pe rue des Lilas.'], ["Quand est-ce que Zoé doit répondre ?", 4, 'Înainte de joi.'], ['Quel cadeau ont reçu Emma et Lucas ?', 6, 'Cărți.'], ['Quand a lieu la fête du quartier ?', 8, 'Duminică, 14 iunie.'], ["Combien coûte l'entrée ?", 11, 'Nimic, e gratuită.'],
]);
mountSort($('#sort'), {
  bins: [['i', 'une invitation'], ['v', 'une carte de vœux'], ['a', 'une annonce']],
  items: [["Je t'invite samedi.", 'i', 'O invitație pentru tine.'], ['Tu peux venir ?', 'i', 'Așteaptă un răspuns.'], ['Dis-moi si tu viens.', 'i', 'Așteaptă un răspuns.'], ['Joyeuses Pâques à toute la famille !', 'v', 'O urare.'], ['Nous te souhaitons une bonne santé.', 'v', 'O urare.'], ['Le concert a lieu au stade.', 'a', 'Informează.'], ['Entrée gratuite pour tous.', 'a', 'Informează pe toată lumea.']],
});
mountOrder($('#ordine'), [
  { ro: 'Te invit la petrecerea mea.', w: ['Je', "t'invite", 'à', 'ma fête'], x: ['dans'], e: '*inviter à*' },
  { ro: 'Fiecare familie aduce un fel de mâncare.', w: ['Chaque', 'famille', 'apporte', 'un plat'], x: ['les'], e: '*chaque* + singular.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Réponds-moi … jeudi.* („înainte de”)', ['avant', 'Réponds-moi avant jeudi'], 'Opusul: *après*.'],
  ['Scrie cu cifre: *soixante-douze, rue des Lilas*', ['72', '72, rue des Lilas', '72 rue des Lilas'], '60 + 12'],
]);
quest();
