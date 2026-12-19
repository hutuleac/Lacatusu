import { test } from 'node:test';
import assert from 'node:assert/strict';
import { marire, aparent } from '../assets/js/biologie/micro.js';

test('microscopul: mărirea și mărimea aparentă', () => {
  assert.equal(marire(10, 40), 400);
  assert.equal(aparent(8, 400), 3.2); // 8 µm × 400 = 3 200 µm = 3,2 mm
});
