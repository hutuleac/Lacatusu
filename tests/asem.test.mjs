import { test } from 'node:test';
import assert from 'node:assert/strict';
import { split, fourth, at, isParallel, similar } from '../assets/js/matematica/asem.js';

test('împărțirea unui segment în părți proporționale', () => {
  assert.deepEqual(split(30, [2, 3, 5]), [6, 9, 15]);
  assert.deepEqual(split(35, [2, 3]), [14, 21]);
});
test('a patra proporțională: a/b = c/x', () => {
  assert.equal(fourth(4, 6, 6), 9); assert.equal(fourth(1.6, 8, 2), 10);
});
test('punctul de pe segment', () => assert.deepEqual(at([0, 0], [10, 20], .4), [4, 8]));
test('reciproca lui Thales', () => { assert.ok(isParallel(3, 5, 4.5, 7.5)); assert.ok(!isParallel(2, 4, 3, 5)); });
test('raportul de asemănare din laturi', () => {
  assert.equal(similar([3, 4, 5], [10, 6, 8]), 2); assert.equal(similar([3, 4, 5], [5, 6, 7]), 0);
});
