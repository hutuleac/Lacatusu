import test from 'node:test';
import assert from 'node:assert/strict';
import { an, plural, third, clock, span, words, checkEmail } from '../assets/js/engleza/gram.js';

test('a/an după sunet', () => {
  for (const w of ['apple', 'egg', 'hour', 'umbrella', 'orange', 'uncle', 'idea', 'honest man']) assert.equal(an(w), 'an ' + w);
  for (const w of ['dog', 'university', 'uniform', 'house', 'one-way street', 'European country', 'user', 'useful tool']) assert.equal(an(w), 'a ' + w);
});
test('pluralul', () => {
  const P = { mouse: 'mice', child: 'children', knife: 'knives', sheep: 'sheep', box: 'boxes', city: 'cities', boy: 'boys', watch: 'watches', potato: 'potatoes', photo: 'photos', dog: 'dogs' };
  for (const [s, p] of Object.entries(P)) assert.equal(plural(s), p);
});
test('persoana a III-a', () => {
  const V = { taste: 'tastes', go: 'goes', watch: 'watches', study: 'studies', play: 'plays', have: 'has', be: 'is', do: 'does', wash: 'washes', need: 'needs' };
  for (const [v, t] of Object.entries(V)) assert.equal(third(v), t);
});
test('ora', () => {
  assert.equal(clock(8, 0), "eight o'clock"); assert.equal(clock(6, 30), 'half past six'); assert.equal(clock(5, 15), 'a quarter past five');
  assert.equal(clock(12, 45), 'a quarter to one'); assert.equal(clock(11, 40), 'twenty to twelve'); assert.equal(clock(0, 5), 'five past twelve');
});
test('durata și numărul de cuvinte', () => {
  assert.equal(span(1), 'for a month'); assert.equal(span(5), 'for five months');
  assert.equal(words("I don't like Mondays, but well-known songs help."), 8);
});
test('emailul', () => {
  const t = 'Hi Alex,\n' + 'I usually get up early. '.repeat(12) + 'How are you?\nWrite soon,\nMara';
  assert.ok(checkEmail(t).every(x => x[1])); assert.ok(checkEmail('').every(x => !x[1]));
});
