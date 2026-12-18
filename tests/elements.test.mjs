import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shells, describe, element } from '../assets/js/elements.js';

test('straturi 2-8-8-2', () => {
  assert.deepEqual(shells(1), [1]);
  assert.deepEqual(shells(11), [2, 8, 1]);   // Na
  assert.deepEqual(shells(20), [2, 8, 8, 2]); // Ca
  assert.deepEqual(shells(0), []);
});
test('atom neutru vs ion', () => {
  const na = describe(11, 12, 11);
  assert.equal(na.el.sym, 'Na'); assert.equal(na.A, 23); assert.equal(na.kind, 'atom');
  assert.equal(describe(11, 12, 10).chargeLabel, '+');
  assert.equal(describe(8, 8, 10).chargeLabel, '2−');
  assert.equal(describe(8, 8, 10).kind, 'ion negativ');
});
test('Z determină elementul', () => assert.equal(element(6).name, 'carbon'));

import { position, molarMass, crossFormula } from '../assets/js/elements.js';
test('poziția în tabel', () => {
  assert.deepEqual(position(13), { period: 3, group: 13, valence: 3 }); // Al
  assert.equal(position(2).group, 18);  // He: excepția
  assert.equal(position(17).group, 17); // Cl
  assert.equal(position(19).period, 4); // K
});
test('masa molară (valori din manual)', () => {
  assert.equal(molarMass('H2O'), 18);
  assert.equal(molarMass('Fe2S3'), 208);
  assert.equal(molarMass('NaCl'), 58.5);
  assert.equal(molarMass('Fe₂O₃'), 160);
});
test('formula în cruce, simplificată', () => {
  assert.equal(crossFormula('Al', 3, 'O', 2).text, 'Al₂O₃');
  assert.equal(crossFormula('C', 4, 'O', 2).text, 'CO₂');
  assert.equal(crossFormula('Ca', 2, 'O', 2).text, 'CaO');
});
