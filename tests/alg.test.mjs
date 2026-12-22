import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear, system, frac, nr, combine } from '../assets/js/matematica/alg.js';

test('ax + b = 0: o soluție, niciuna, oricare', () => {
  assert.deepEqual(linear(3, -15), { kind: 'una', x: 5, text: '5' });
  assert.equal(linear(-4, 6).text, '3/2');
  assert.equal(linear(4, 6).text, '−3/2');
  assert.equal(linear(2, 0).text, '0');
  assert.equal(linear(0, 4).kind, 'niciuna');
  assert.equal(linear(0, 0).kind, 'oricare');
});
test('sisteme de două ecuații', () => {
  assert.deepEqual(system(2, 3, 12, 3, -2, 5), [3, 2]);
  assert.deepEqual(system(1, 1, 10, 2, 4, 28), [6, 4]);
  assert.equal(system(1, 1, 3, 1, 1, 5), 'niciuna');
  assert.equal(system(1, 1, 3, 2, 2, 6), 'o infinitate');
});
test('fracții și semne', () => {
  assert.equal(frac(6, -4), '−3/2');
  assert.equal(frac(10, 5), '2');
  assert.equal(nr(-3), '−3');
});
test('combinarea a două ecuații', () => {
  assert.deepEqual(combine([2, 3, 12], [3, -2, 5], 2, 3), [13, 0, 39]);
});
