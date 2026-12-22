import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { BANK } from '../assets/data/engleza/bank.js';

// La grilele de engleză, ghicitul mereu pe aceeași literă nu trebuie să dea notă bună
const maxim = a => { const n = {}; a.forEach(i => n[i] = (n[i] || 0) + 1); return Math.max(...Object.values(n)) / a.length; };

test('engleză: răspunsul corect nu stă mereu pe aceeași literă', async () => {
  assert.ok(maxim(Object.values(BANK).flat().filter(q => q.t === 'mcq').map(q => q.a)) < 0.4, 'bănci');
  const T = [], dir = new URL('../assets/data/engleza/', import.meta.url);
  for (const f of readdirSync(dir).filter(f => /^teste-u\d+\.js$/.test(f))) T.push(...Object.values((await import(new URL(f, dir))).TESTE.q).filter(q => q.t === 'mcq').map(q => q.a));
  assert.ok(maxim(T) < 0.4, 'teste');
  const c = new URL('../content/engleza-7/', import.meta.url), P = [];
  for (const f of readdirSync(c).filter(f => f.endsWith('.html'))) for (const m of readFileSync(new URL(f, c), 'utf8').matchAll(/data-predict>([\s\S]*?)<\/div>\s*<div class="reveal"><div><p>(?:<b>([A-D])\.<\/b>)?/g)) {
    const i = [...m[1].matchAll(/data-ok="(\d)"/g)].findIndex(x => x[1] === '1');
    P.push(i); if (m[2]) assert.equal(m[2], 'ABCD'[i], `${f}: litera din explicație`);
  }
  assert.ok(P.length > 80 && maxim(P) < 0.45, `antete ${P.length} ${maxim(P)}`);
});
