import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNum, sameNum } from '../assets/js/num.js';
test('numere scrise obișnuit: virgulă, punct, minus tipografic, spații la mii', () => {
  for (const [s, v] of [['24,32', 24.32], ['0.5', .5], ['−3', -3], ['–3', -3], ['+7', 7], ['2 500', 2500], ['2\u202f500', 2500], ['1.234,5', 1234.5], ['1.000.000', 1e6], [',5', .5], [' 12 ', 12]])
    assert.equal(parseNum(s), v, s);
});
test('fracții și numere mixte', () => {
  assert.equal(parseNum('3/4'), .75); assert.equal(parseNum('−1/2'), -.5); assert.equal(parseNum('1 1/2'), 1.5);
});
test('ce nu e număr nu se citește pe jumătate', () => {
  for (const s of ['', '  ', 'abc', '2√3', '10^5', '5x', '3/0', '1,2,3', '12 cm', '-']) assert.ok(Number.isNaN(parseNum(s)), s);
});
test('sameNum: „1.500” e bun și ca 1 500, și ca 1,5; unitatea scrisă de copil e acceptată', () => {
  assert.ok(sameNum('1.500', 1500)); assert.ok(sameNum('1.500', 1.5)); assert.ok(sameNum('1.414', 1.41, .01));
  assert.ok(!sameNum('0.125', 125));
  assert.ok(sameNum('12 cm²', 12, 0.001, 'cm²')); assert.ok(sameNum('12cm', 12, 0.001, 'cm')); assert.ok(!sameNum('12 km', 12, 0.001, 'cm'));
  assert.ok(!sameNum('3/2', 3)); assert.ok(!sameNum('', 0));
});
