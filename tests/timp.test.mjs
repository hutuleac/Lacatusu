import { test } from 'node:test';
import assert from 'node:assert/strict';
import { zile, stilNou, scrie } from '../assets/js/istorie/timp.js';

test('Primul Război Mondial: 28 iulie 1914 – 11 noiembrie 1918', () => {
  // 4 ani cu 1916 bisect = 1461 de zile, plus 3 + 31 + 30 + 31 + 11 = 106
  assert.equal(zile('1914-07-28', '1918-11-11'), 1567);
});
test('stil vechi → stil nou, +13 zile', () => {
  assert.equal(stilNou('1916-08-14'), '1916-08-27'); // intrarea României în război
  assert.equal(stilNou('1918-11-18'), '1918-12-01'); // Alba Iulia
  assert.equal(stilNou('1918-03-27'), '1918-04-09'); // Basarabia
  assert.throws(() => stilNou('1850-01-01'));
});
test('data scrisă în română', () => assert.equal(scrie('1918-12-01'), '1 decembrie 1918'));
import { scadere } from '../assets/js/istorie/timp.js';
test('Dow Jones, septembrie 1929 → iulie 1932: −89,2%', () => {
  // (381,17 − 41,22) / 381,17 = 0,8919
  assert.equal(scadere(381.17, 41.22), 89.2);
});
test('al Doilea Război Mondial: 1 septembrie 1939 – 8 mai 1945 (Europa), – 2 septembrie 1945 (tot)', () => {
  // 6 ani cu 1940 și 1944 bisecte = 2192 de zile până la 1 septembrie 1945
  assert.equal(zile('1939-09-01', '1945-09-02'), 2193);
  // minus 8 mai → 1 septembrie: 23 + 30 + 31 + 31 + 1 = 116
  assert.equal(zile('1939-09-01', '1945-05-08'), 2076);
});
