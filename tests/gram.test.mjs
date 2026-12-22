import test from 'node:test';
import assert from 'node:assert/strict';
import { an, plural, third, clock, span, words, checkEmail, quant, indef, phrasal, dayTime, checkAdvice, checkText, haveTo } from '../assets/js/engleza/gram.js';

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
test('all, some, none of them', () => {
  assert.equal(quant(0, 6), 'none of them'); assert.equal(quant(1, 6), 'some of them'); assert.equal(quant(5, 6), 'some of them'); assert.equal(quant(6, 6), 'all of them');
});
test('pronumele nehotărâte', () => {
  assert.equal(indef('no', 'one'), 'no one'); assert.equal(indef('no', 'thing'), 'nothing'); assert.equal(indef('every', 'where'), 'everywhere');
});
test('verbele frazale: pronumele stă la mijloc doar dacă verbul se desparte', () => {
  assert.deepEqual(phrasal('turn', 'off', 'the TV', true, false), ['turn off the TV', 'turn the TV off']);
  assert.deepEqual(phrasal('turn', 'off', 'it', true, true), ['turn it off']);
  assert.deepEqual(phrasal('look', 'forward to', 'it', false, true), ['look forward to it']);
});
test('istoria scrisului pe un ceas de 24 de ore', () => {
  assert.equal(dayTime(-3300, -3300, 2026), '00:00'); assert.equal(dayTime(2026, -3300, 2026), '24:00');
  assert.equal(dayTime(1, -1, 3), '08:00'); // de la 1 î.Hr. la 1 d.Hr. trece un singur an
  assert.equal(dayTime(1992, -3300, 2026), '23:50'); // 34 de ani din 5325 = 9,2 minute
});
test('pagina cu sfaturi', () => {
  const t = 'Group chats: four tips\nThis page is for you.\nBe polite!\nAlways write politely. ' + 'Nice words help. '.repeat(18) + '\nAsk first!\nDon’t add people.\nTake breaks!\nYou should rest.\nGet help!\nTalk to an adult.';
  assert.ok(checkAdvice(t).every(x => x[1]), JSON.stringify(checkAdvice(t))); assert.ok(checkAdvice('').every(x => !x[1]));
});
test('have to și lista generică', () => {
  assert.equal(haveTo('I', 0, 'go'), 'I have to go.'); assert.equal(haveTo('she', 0, 'go'), 'She has to go.'); assert.equal(haveTo('my sister', 1, 'cook'), "My sister doesn't have to cook.");
  assert.equal(haveTo('my parents', 0, 'work'), 'My parents have to work.'); assert.equal(haveTo('My brother', 2, 'help'), 'Does my brother have to help?');
  assert.deepEqual(checkText('one two', [['x', /two/]], 2, 3).map(x => x[1]), [true, true]); assert.deepEqual(checkText('', [['x', /two/]], 2, 3).map(x => x[1]), [false, false]);
});
