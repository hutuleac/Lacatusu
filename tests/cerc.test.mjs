import { test } from 'node:test';
import assert from 'node:assert/strict';
import { arcDeg, chordLen, chordDist, tangents, linePos, regular } from '../assets/js/matematica/cerc.js';

const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);

test('arcul AB care nu conține P', () => {
  const O = [0, 0], A = [1, 0], B = [0, 1];
  near(arcDeg(O, A, B, [-1, 0]), 90);   // P pe arcul mare: arcul mic
  near(arcDeg(O, A, B, [0.6, 0.8]), 270); // P pe arcul mic: arcul mare
});
test('coarda și distanța la centru: hexagonul are latura = raza', () => {
  near(chordLen(6, 60), 6);
  near(chordLen(5, 180), 10);
  near(chordDist(10, 120), 5);
});
test('tangentele din P(5, 0) la cercul de rază 3: lungimea 4, raza ⊥ tangenta', () => {
  const t = tangents([0, 0], 3, [5, 0]);
  near(t.len, 4);
  for (const T of t.pts) { near(Math.hypot(...T), 3); near(T[0] * (5 - T[0]) + T[1] * (0 - T[1]), 0); }
  assert.equal(tangents([0, 0], 3, [1, 1]), null);
});
test('poziția dreptei față de cerc', () => {
  assert.equal(linePos(5, 3), 'exterioară');
  assert.equal(linePos(3, 3), 'tangentă');
  assert.equal(linePos(2, 3), 'secantă');
});
test('poligoane regulate', () => {
  assert.deepEqual(regular(6), { central: 60, interior: 120, exterior: 60 });
  assert.equal(regular(5).interior, 108);
  assert.equal(regular(18).interior, 160);
});
