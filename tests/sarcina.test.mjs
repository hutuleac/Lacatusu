import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nastere, saptamana } from '../assets/js/biologie/sarcina.js';

test('nașterea: cam 266 de zile (38 de săptămâni) după fecundație', () => {
  assert.equal(nastere('2026-01-01'), '2026-09-24');
});
test('săptămâna de sarcină, numărată ca la medic (+2 față de fecundație)', () => {
  assert.equal(saptamana(0), 2);
  assert.equal(saptamana(266), 40);
});
