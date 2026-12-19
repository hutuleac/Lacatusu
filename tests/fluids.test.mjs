import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buoyancy, apparent, floatFraction, crownVolume } from '../assets/js/fizica/fluids.js';

const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);

test('forța arhimedică pe 1 L de apă este 10 N', () => near(buoyancy(1000, 0.001), 10));
test('piatra de 25 N cu 1 L arată 15 N sub apă (exemplul din manual)', () => near(apparent(2500, 1000, 0.001), 15));
test('jumătate scufundat: forța e pe jumătate', () => near(apparent(7800, 1000, 0.001, 0.5), 73));
test('lemnul de 800 kg/m³ stă 80% sub apă; fierul se scufundă', () => {
  near(floatFraction(800, 1000), 0.8);
  assert.equal(floatFraction(7800, 1000), 1);
});
test('coroana de 1 kg: aur pur 51,8 cm³, cu 30% argint 64,8 cm³', () => {
  near(crownVolume(1, 0) * 1e6, 51.81, 0.01);
  near(crownVolume(1, 0.3) * 1e6, 64.84, 0.01);
});
