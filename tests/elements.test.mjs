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
