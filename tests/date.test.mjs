import { test } from 'node:test';
import assert from 'node:assert/strict';
import { product, quadrant, distExact, freq, mean, modes } from '../assets/js/matematica/date.js';

test('produsul cartezian', () => {
  assert.deepEqual(product([1, 2, 3], ['a', 'b']), [[1, 'a'], [1, 'b'], [2, 'a'], [2, 'b'], [3, 'a'], [3, 'b']]);
});
test('cadranul unui punct', () => {
  assert.equal(quadrant(3, 2), 'cadranul I'); assert.equal(quadrant(-3, 2), 'cadranul II');
  assert.equal(quadrant(-3, -2), 'cadranul III'); assert.equal(quadrant(3, -2), 'cadranul IV');
  assert.equal(quadrant(3, 0), 'pe axa Ox'); assert.equal(quadrant(0, -1), 'pe axa Oy'); assert.equal(quadrant(0, 0), 'originea O');
});
test('distanța exactă', () => {
  assert.deepEqual(distExact([1, 1], [5, 4]), { sq: 25, text: '5' });
  assert.deepEqual(distExact([0, 0], [2, 4]), { sq: 20, text: '2√5' });
  assert.deepEqual(distExact([-2, -3], [3, 9]), { sq: 169, text: '13' });
  assert.deepEqual(distExact([1, 1], [1, 1]), { sq: 0, text: '0' });
});
test('frecvențe, medie, mod', () => {
  const n = [5, 5, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 9, 9, 9, 10];
  assert.deepEqual(freq(n), [[5, 2], [6, 3], [7, 5], [8, 6], [9, 3], [10, 1]]);
  assert.equal(mean(n), 7.4); assert.deepEqual(modes(n), [8]); assert.deepEqual(modes([4, 4, 9, 9]), [4, 9]);
});
