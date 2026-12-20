import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simplify, bounds, rationalize, weighted, geo, rad } from '../assets/js/matematica/reale.js';

test('scoaterea factorilor de sub radical', () => {
  assert.deepEqual(simplify(12), [2, 3]);
  assert.deepEqual(simplify(72), [6, 2]);
  assert.deepEqual(simplify(50), [5, 2]);
  assert.deepEqual(simplify(7), [1, 7]);
  assert.deepEqual(simplify(49), [7, 1]);
  assert.deepEqual(simplify(0), [0, 1]);
});
test('scrierea a√b', () => {
  assert.equal(rad(2, 3), '2√3');
  assert.equal(rad(1, 5), '√5');
  assert.equal(rad(7, 1), '7');
});
test('estimarea: √2 între 1,4 și 1,5; √20 între 4 și 5', () => {
  assert.deepEqual(bounds(2, 1), [1.4, 1.5]);
  assert.deepEqual(bounds(2, 2), [1.41, 1.42]);
  assert.deepEqual(bounds(20, 0), [4, 5]);
  assert.deepEqual(bounds(16, 0), [4, 5]);
});
test('raționalizarea a / (b√c)', () => {
  assert.deepEqual(rationalize(6, 1, 3), { num: 2, rad: 3, den: 1 });  // 6/√3 = 2√3
  assert.deepEqual(rationalize(5, 2, 5), { num: 1, rad: 5, den: 2 });  // 5/(2√5) = √5/2
  assert.deepEqual(rationalize(4, 3, 2), { num: 2, rad: 2, den: 3 });  // 4/(3√2) = 4√2/6 = 2√2/3
});
test('mediile', () => {
  assert.equal(weighted([9, 7], [3, 1]), 8.5);
  assert.equal(weighted([10, 8, 6], [1, 2, 1]), 8);
  assert.equal(geo(4, 9), 6);
  assert.equal(geo(2, 8), 4);
});
