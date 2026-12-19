import { test } from 'node:test';
import assert from 'node:assert/strict';
import { timp, culcare, somnOre } from '../assets/js/biologie/nerv.js';

test('impulsul: t = d / v', () => {
  assert.equal(timp(1.5, 100), 0.015);
  assert.equal(timp(1.5, 1), 1.5);
});
test('ora de culcare, cu trecere peste miezul nopții', () => {
  assert.equal(culcare('07:00', 9), '22:00');
  assert.equal(culcare('06:30', 10.5), '20:00');
  assert.equal(culcare('01:00', 8), '17:00');
});
test('somnul recomandat pe vârste (AASM)', () => {
  assert.deepEqual(somnOre(12), [9, 12]);
  assert.deepEqual(somnOre(13), [8, 10]);
});
