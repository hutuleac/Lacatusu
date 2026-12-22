import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sq, term, fromProj, isRight, regulat, TRIG } from '../assets/js/matematica/metric.js';

test('radicali și fracții cu radical', () => {
  assert.equal(sq(225), '15'); assert.equal(sq(20), '2√5');
  assert.equal(term(6, 2, 3), '3√3'); assert.equal(term(5, 2, 3), '5√3/2'); assert.equal(term(1, 2, 3), '√3/2'); assert.equal(term(7, 2, 1), '7/2'); assert.equal(term(4, 2, 1), '2');
});
test('triunghiul 15, 20, 25 din proiecțiile 9 și 16', () => {
  assert.deepEqual(fromProj(9, 16), { bc: 25, ad: 144, ab: 225, ac: 400 }); // ad, ab, ac: pătratele
});
test('reciproca lui Pitagora', () => {
  assert.ok(isRight(5, 13, 12)); assert.ok(isRight(9, 40, 41)); assert.ok(!isRight(4, 5, 6)); assert.ok(isRight(2.4, .7, 2.5));
});
test('poligoane regulate, după latură', () => {
  const t = regulat(3, 6), p = regulat(4, 6), h = regulat(6, 6);
  assert.deepEqual([t.ap, t.arie, t.per], ['√3', '9√3', 18]);
  assert.deepEqual([p.ap, p.arie, p.per], ['3', '36', 24]);
  assert.deepEqual([h.ap, h.arie, h.per], ['3√3', '54√3', 36]);
  // valoarea numerică: arie = perimetru · apotemă : 2
  for (const n of [3, 4, 6]) { const r = regulat(n, 5); assert.ok(Math.abs(r.arieV - r.per * r.apV / 2) < 1e-9); }
});
test('valorile exacte se potrivesc cu Math', () => {
  const v = s => { const [n, d = '1'] = s.split('/'), [k, r = '1'] = n.includes('√') ? n.split('√') : [n]; return (+k || 1) * Math.sqrt(+r) / +d; };
  for (const [u, [s, c, t, g]] of Object.entries(TRIG)) { const x = u * Math.PI / 180; [[s, Math.sin(x)], [c, Math.cos(x)], [t, Math.tan(x)], [g, 1 / Math.tan(x)]].forEach(([a, b]) => assert.ok(Math.abs(v(a) - b) < 1e-9, `${u}: ${a}`)); }
});
