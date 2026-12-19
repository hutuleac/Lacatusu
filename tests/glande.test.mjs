import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toGL, glicemie, puls } from '../assets/js/biologie/glande.js';

test('glicemia: mg/dl în g/l și clasificarea pe nemâncate', () => {
  assert.equal(toGL(90), 0.9);
  assert.equal(glicemie(60), 'scăzută');
  assert.equal(glicemie(70), 'normală');
  assert.equal(glicemie(99), 'normală');
  assert.equal(glicemie(110), 'prediabet');
  assert.equal(glicemie(126), 'diabet');
});

test('pulsul: bătăi în 15 s, înmulțite cu 4', () => {
  assert.equal(puls(19), 76);
});
