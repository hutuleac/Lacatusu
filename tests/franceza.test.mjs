import test from 'node:test';
import assert from 'node:assert/strict';
import { le, un, de, partitif, contract, conj, pronominal, futur, passe, nombre, feminin, pluriel } from '../assets/js/franceza/gram.js';
import { setLang, sameText, accentOnly, mark, accentKeys, WRITE_ATTRS } from '../assets/js/text.js';

const eq = (f, L) => L.forEach(([...x]) => { const r = x.pop(); assert.equal(f(...x), r); });
test('eliziunea și h aspirat', () => {
  eq(le, [['école', 'f', "l'école"], ['homme', 'm', "l'homme"], ['hamster', 'm', 'le hamster'], ['hibou', 'm', 'le hibou'], ['harpe', 'f', 'la harpe'], ['yaourt', 'm', 'le yaourt'], ['yeux', 'p', 'les yeux'], ['hippopotame', 'm', "l'hippopotame"], ['huile', 'f', "l'huile"]]);
  eq(de, [['eau', "d'eau"], ['lait', 'de lait'], ['œufs', "d'œufs"], ['haricots', 'de haricots']]); eq(un, [['robe', 'f', 'une robe']]);
});
test('articolul partitiv și articolul contractat', () => {
  eq(partitif, [['pain', 'm', 'du pain'], ['confiture', 'f', 'de la confiture'], ['eau', 'f', "de l'eau"], ['ail', 'm', "de l'ail"], ['pâtes', 'p', 'des pâtes']]);
  eq(contract, [['à', 'musée', 'm', 'au musée'], ['à', 'gare', 'f', 'à la gare'], ['à', 'hôpital', 'm', "à l'hôpital"], ['à', 'magasins', 'p', 'aux magasins'], ['de', 'cinéma', 'm', 'du cinéma'], ['de', 'école', 'f', "de l'école"], ['de', 'jardins', 'p', 'des jardins'], ['de', 'poste', 'f', 'de la poste']]);
});
test('prezentul', () => eq(conj, [['aimer', 0, "j'aime"], ['manger', 3, 'nous mangeons'], ['commencer', 3, 'nous commençons'], ['finir', 5, 'ils finissent'], ['devoir', 5, 'ils doivent'], ['boire', 3, 'nous buvons'], ['vouloir', 0, 'je veux'], ['pouvoir', 5, 'ils peuvent'], ['mettre', 2, 'il met'], ['savoir', 4, 'vous savez'], ['dire', 4, 'vous dites'], ['voir', 5, 'ils voient'], ['acheter', 0, "j'achète"], ['acheter', 3, 'nous achetons'], ['préférer', 1, 'tu préfères'], ['préférer', 4, 'vous préférez'], ['nettoyer', 2, 'il nettoie']]));
test('verbele pronominale', () => eq(pronominal, [['lever', 0, false, 'je me lève'], ['lever', 3, false, 'nous nous levons'], ['amuser', 1, false, "tu t'amuses"], ['appeler', 5, false, "ils s'appellent"], ['habiller', 0, true, "je ne m'habille pas"], ['amuser', 4, true, 'vous ne vous amusez pas']]));
test('viitorul simplu și passé composé', () => {
  eq(futur, [['parler', 0, 'je parlerai'], ['être', 1, 'tu seras'], ['aller', 0, "j'irai"], ['avoir', 5, 'ils auront'], ['prendre', 3, 'nous prendrons'], ['acheter', 2, 'il achètera'], ['faire', 4, 'vous ferez'], ['finir', 2, 'il finira'], ['préférer', 0, 'je préférerai']]);
  eq(passe, [['manger', 0, false, "j'ai mangé"], ['finir', 1, false, 'tu as fini'], ['vendre', 5, false, 'ils ont vendu'], ['voir', 3, true, "nous n'avons pas vu"], ['prendre', 2, false, 'il a pris'], ['faire', 0, true, "je n'ai pas fait"]]);
});
test('numerele 60–100', () => eq(nombre, [[21, 'vingt et un'], [60, 'soixante'], [61, 'soixante et un'], [70, 'soixante-dix'], [71, 'soixante et onze'], [77, 'soixante-dix-sept'], [80, 'quatre-vingts'], [81, 'quatre-vingt-un'], [91, 'quatre-vingt-onze'], [99, 'quatre-vingt-dix-neuf'], [100, 'cent']]));
test('femininul și pluralul', () => {
  eq(feminin, [['petit', 'petite'], ['rouge', 'rouge'], ['bon', 'bonne'], ['sportif', 'sportive'], ['sérieux', 'sérieuse'], ['léger', 'légère'], ['beau', 'belle'], ['vieux', 'vieille'], ['marron', 'marron'], ['gris', 'grise'], ['neuf', 'neuve'], ['européen', 'européenne'], ['joli', 'jolie']]);
  eq(pluriel, [['souris', 'souris'], ['clavier', 'claviers'], ['journal', 'journaux'], ['cadeau', 'cadeaux'], ['jeu', 'jeux'], ['pneu', 'pneus'], ['bijou', 'bijoux'], ['clou', 'clous'], ['œil', 'yeux']]);
});
test('răspunsurile în franceză: accentele contează, dar mesajul e altul', () => {
  setLang('fr');
  assert.ok(sameText('« Je veux des œufs ! »', 'je veux des oeufs')); assert.ok(sameText('L’école', "l'école"));
  assert.ok(!sameText('ecole', 'école')); assert.ok(accentOnly('ecole', 'école')); assert.ok(accentOnly("j'ai mange", ["j'ai mangé"])); assert.ok(!accentOnly('école', 'école')); assert.ok(!accentOnly('école', 'écoles'));
  assert.equal(mark('*la mer*'), '<span lang="fr" class="en">la mer</span>'); assert.match(WRITE_ATTRS, /lang="fr".*franceză/); assert.match(accentKeys(), /data-acc="é"/);
  setLang('en'); assert.equal(accentKeys(), ''); assert.match(WRITE_ATTRS, /lang="en".*engleză/);
});

test('ora', async () => {
  const { heure } = await import('../assets/js/franceza/gram.js');
  for (const [h, m, t] of [[1, 0, 'une heure'], [7, 30, 'sept heures et demie'], [7, 45, 'huit heures moins le quart'], [12, 30, 'midi et demi'], [12, 50, 'une heure moins dix'], [11, 45, 'midi moins le quart'], [3, 15, 'trois heures et quart'], [6, 20, 'six heures vingt']]) assert.equal(heure(h, m), t);
});
