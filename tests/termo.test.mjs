import { test } from 'node:test';
import assert from 'node:assert/strict';
import { raspuns, pas } from '../assets/js/biologie/termo.js';

test('termoreglarea: răspunsul după temperatura corpului', () => {
  assert.equal(raspuns(36.0), 'frig');
  assert.equal(raspuns(37.0), 'normal');
  assert.equal(raspuns(38.0), 'cald');
});
test('feedback negativ: temperatura revine spre 37 °C', () => {
  assert.equal(pas(38, 0), 37.7);   // fără căldură din afară, corecția scade 0,3 °C
  assert.equal(pas(36, 0), 36.3);
  assert.equal(pas(37, 0), 37);
});
