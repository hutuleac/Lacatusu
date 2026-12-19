import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dist, angleAt, polyAngles, isConvex, area, perimeter, mid, centroid, parallel, classify } from '../assets/js/matematica/geom.js';

const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);

test('unghiul drept și distanța 3-4-5', () => {
  near(angleAt([1, 0], [0, 0], [0, 1]), 90);
  near(dist([0, 0], [3, 4]), 5);
});
test('suma unghiurilor unui patrulater convex = 360°', () => {
  near(polyAngles([[0, 0], [4, 0], [5, 3], [1, 2]]).reduce((a, b) => a + b), 360);
});
test('la concav, unghiul scobit are peste 180° și suma tot 360°', () => {
  const q = [[0, 0], [4, 0], [1, 1], [0, 4]];
  assert.equal(isConvex(q), false);
  assert.ok(polyAngles(q)[2] > 180);
  near(polyAngles(q).reduce((a, b) => a + b), 360);
  assert.equal(isConvex([[0, 0], [1, 0], [1, 1], [0, 1]]), true);
  assert.equal(isConvex([[0, 0], [1, 1], [1, 0], [0, 1]]), false); // fundița
});
test('aria și perimetrul dreptunghiului 4 × 3', () => {
  assert.equal(area([[0, 0], [4, 0], [4, 3], [0, 3]]), 12);
  assert.equal(perimeter([[0, 0], [4, 0], [4, 3], [0, 3]]), 14);
});
test('mijlocul, centrul de greutate, paralelismul', () => {
  assert.deepEqual(mid([0, 0], [6, 4]), [3, 2]);
  assert.deepEqual(centroid([0, 0], [6, 0], [0, 9]), [2, 3]);
  assert.equal(parallel([0, 0], [2, 1], [5, 5], [9, 7]), true);
  assert.equal(parallel([0, 0], [2, 1], [5, 5], [9, 8]), false);
});
test('clasificarea patrulaterelor', () => {
  assert.equal(classify([[0, 0], [2, 0], [2, 2], [0, 2]]), 'pătrat');
  assert.equal(classify([[0, 0], [3, 0], [4.8, 2.4], [1.8, 2.4]]), 'romb'); // latura 3
  assert.equal(classify([[0, 0], [5, 0], [5, 2], [0, 2]]), 'dreptunghi');
  assert.equal(classify([[0, 0], [5, 0], [6, 2], [1, 2]]), 'paralelogram');
  assert.equal(classify([[0, 0], [6, 0], [4, 2], [1, 2]]), 'trapez');
  assert.equal(classify([[0, 0], [6, 0], [5, 3], [1, 2]]), 'oarecare');
  assert.equal(classify([[0, 0], [4, 0], [1, 1], [0, 4]]), 'concav');
});
import { roundSum, isSimple } from '../assets/js/matematica/geom.js';
test('rotunjirea păstrează suma: 89,6 + 90,4 + 89,6 + 90,4 → 360', () => {
  const r = roundSum([89.6, 90.4, 89.6, 90.4]);
  assert.equal(r.reduce((a, b) => a + b), 360);
  assert.deepEqual(roundSum([70.5, 70.5, 109.5, 109.5]).reduce((a, b) => a + b), 360);
  assert.deepEqual(roundSum([60.2, 119.8, 80, 100]), [60, 120, 80, 100]);
});
test('fundița nu e patrulater', () => {
  assert.equal(isSimple([[0, 0], [1, 1], [1, 0], [0, 1]]), false);
  assert.equal(isSimple([[0, 0], [4, 0], [1, 1], [0, 4]]), true);
});
import { isKind } from '../assets/js/matematica/geom.js';
test('pătratul e și romb, și dreptunghi; paralelogramul nu e trapez', () => {
  assert.equal(isKind('pătrat', 'romb'), true);
  assert.equal(isKind('pătrat', 'dreptunghi'), true);
  assert.equal(isKind('romb', 'pătrat'), false);
  assert.equal(isKind('paralelogram', 'trapez'), false);
  assert.equal(isKind('trapez', 'trapez'), true);
});
test('trei vârfuri coliniare sau un vârf pe latura opusă: nu e patrulater', () => {
  assert.equal(isSimple([[0, 0], [2, 0], [4, 0], [1, 3]]), false); // A, B, C coliniare
  assert.equal(isSimple([[0, 0], [4, 0], [2, 0], [2, 3]]), false); // C pe latura AB
  assert.equal(isSimple([[0, 0], [4, 0], [4, 0], [0, 3]]), false); // două vârfuri suprapuse
});
