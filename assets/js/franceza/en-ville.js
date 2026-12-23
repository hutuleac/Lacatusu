import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('en-ville');
heroRows([
  ['la gare', 'le train', '#5ad1ff', 'Gara', 'Gara', 'Pentru metrou: la station.'], ['la poste', 'les timbres', '#ffd23f', 'Poșta: timbrele', 'Poșta', 'un timbre = un timbru'], ['la mairie', 'le maire', '#4ade80', 'Primăria: primarul', 'Primăria', 'Sau l\'hôtel de ville.'], ['la librairie', 'les livres', '#ff6b5e', 'Librăria: cărțile', 'Librăria', 'Biblioteca: la bibliothèque.'],
]);
mountCards($('#carti'), [
  ['la gare', 'gara', ''], ['la mairie', 'primăria', ''], ['la poste', 'poșta', ''], ['la librairie', 'librăria', ''], ['la bibliothèque', 'biblioteca', ''], ["l'église", 'biserica', ''], ['la place', 'piața; locul', ''], ['le marché', 'piața (de alimente)', ''], ['la piscine', 'piscina', ''], ['le trottoir', 'trotuarul', ''], ['un arrêt de bus', 'o stație de autobuz', ''], ['un immeuble', 'un bloc, o clădire', ''],
], 10);
mountSort($('#sort'), {
  bins: [['g', 'à la gare'], ['p', 'à la poste'], ['b', 'à la bibliothèque'], ['m', 'au marché']],
  items: [['prendre le train', 'g', 'Trenul.'], ['regarder l\'heure de départ', 'g', 'Ora de plecare.'], ['acheter des timbres', 'p', 'Timbre.'], ['envoyer un colis', 'p', 'Un colet.'], ['emprunter un roman', 'b', 'A împrumuta.'], ['lire en silence', 'b', 'Liniște.'], ['acheter des tomates', 'm', 'Legume.'], ['choisir un melon', 'm', 'Fructe.']],
});
mountOrder($('#ordine'), [
  { ro: 'Merg la școală pe jos.', w: ['Je vais', "à l'école", 'à', 'pied'], ok: ["je vais à pied à l'école"], x: ['en'], e: '*à pied*' },
  { ro: 'Mergem la mare cu mașina.', w: ['Nous allons', 'à la mer', 'en', 'voiture'], ok: ['nous allons en voiture à la mer'], x: ['à'], e: '*en voiture*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu *en* sau *à*: *Je viens … métro.*', ['en', 'Je viens en métro'], 'Stai înăuntru.'],
  ['Completează cu *en* sau *à*: *Je viens … pied.*', ['à', 'Je viens à pied'], '*à pied*'],
  ['Scrie în franceză, cu *la*: „gara”.', ['la gare'], 'Feminin.'],
]);
quest();
