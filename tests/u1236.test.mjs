import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resultant, components, work, power, incline, kinetic, elastic } from '../assets/js/fizica/mech.js';
import { frequency, pendulum, wavelength, echo, audible } from '../assets/js/fizica/waves.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);

test('3 N și 4 N perpendiculare dau 5 N; în sens opus, 1 N', () => {
  near(resultant([[3, 0], [4, 90]]).R, 5); near(resultant([[3, 0], [4, 180]]).R, 1);
});
test('10 N la 60° are componentele 5 N și 8,66 N', () => {
  const c = components(10, 60); near(c.x, 5); near(c.y, 8.660254, 1e-5);
});
test('lucrul mecanic: 20 N pe 5 m = 100 J; la 60° = 50 J; la 90° = 0', () => {
  near(work(20, 5), 100); near(work(20, 5, 60), 50); assert.equal(work(20, 5, 90), 0); near(work(20, 5, 180), -100);
});
test('puterea: 600 J în 2 s = 300 W', () => near(power(600, 2), 300));
test('plan fără frecare: F = G·h/l și randament 100%; cu frecare, sub 100%', () => {
  const a = incline(10, 3, 5); near(a.F, 60); near(a.eta, 1);
  const b = incline(10, 3, 5, 0.5); near(b.F, 100); near(b.eta, 0.6);
});
test('energia cinetică 2 kg la 3 m/s = 9 J; elastică 100 N/m la 0,1 m = 0,5 J', () => {
  near(kinetic(2, 3), 9); near(elastic(100, 0.1), 0.5);
});
test('unde: T = 0,5 s → 2 Hz; 340 m/s la 170 Hz → 2 m; ecou după 2 s → 340 m', () => {
  near(frequency(0.5), 2); near(wavelength(340, 170), 2); near(echo(2), 340);
});
test('pendulul de 1 m are perioada ≈ 2 s; auzul 20–20 000 Hz', () => {
  near(pendulum(1), 2.007, 1e-3); assert.ok(audible(440)); assert.ok(!audible(30000)); assert.ok(!audible(10));
});
