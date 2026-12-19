import { test } from 'node:test';
import assert from 'node:assert/strict';
import { membri } from '../assets/js/istorie/ue.js';

test('membrii UE pe ani', () => {
  assert.equal(membri(1957).length, 6);   // cei șase fondatori
  assert.equal(membri(2004).length, 25);  // 15 + 10
  assert.equal(membri(2007).length, 27);  // + Bulgaria, România
  assert.equal(membri(2013).length, 28);  // + Croația
  assert.equal(membri(2026).length, 27);  // fără Marea Britanie
  assert.ok(membri(2007).includes('România'));
});
