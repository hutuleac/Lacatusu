import { test } from 'node:test';
import assert from 'node:assert/strict';
import { focus } from '../assets/js/biologie/optic.js';

test('ochiul normal vede clar departe și la 25 cm', () => {
  assert.equal(focus('normal', Infinity).sharp, true);
  assert.equal(focus('normal', .25).sharp, true);
  assert.equal(focus('normal', .25).cryst, 64);
});
test('miopul: imaginea cade înaintea retinei departe; lentila de −3 D o corectează', () => {
  assert.equal(focus('miop', Infinity).where, 'înainte');
  assert.equal(focus('miop', .25).sharp, true);
  assert.equal(focus('miop', Infinity, -3).sharp, true);
});
test('hipermetropul: clar departe, imaginea cade după retină aproape; lentila de +3 D o corectează', () => {
  assert.equal(focus('hipermetrop', Infinity).sharp, true);
  assert.equal(focus('hipermetrop', .25).where, 'după');
  assert.equal(focus('hipermetrop', .25, 3).sharp, true);
});
