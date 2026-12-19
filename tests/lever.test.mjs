import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bicepsForce } from '../assets/js/biologie/lever.js';

test('bicepsul trage de 8,75 ori greutatea din palmă', () => {
  // 2 kg → G = 20 N; 20 · 35 cm / 4 cm = 175 N
  assert.equal(bicepsForce(2), 175);
  assert.equal(bicepsForce(0), 0);
});
