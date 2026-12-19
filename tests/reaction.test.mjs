import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dropDistance, reactionTime } from '../assets/js/biologie/reaction.js';

test('rigla prinsă la 19,6 cm înseamnă 0,2 s', () => {
  // 9,8 · 0,2² / 2 = 0,196 m
  assert.ok(Math.abs(dropDistance(.2) - .196) < 1e-9);
  assert.ok(Math.abs(reactionTime(.196) - .2) < 1e-9);
});
