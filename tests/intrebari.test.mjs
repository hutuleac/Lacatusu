// Structura întrebărilor din misiuni și din testele cu notă, la toate materiile.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const ROOT = new URL('../', import.meta.url);
const SUBJ = { '': 'chimie-7', 'fizica/': 'fizica-7', 'biologie/': 'biologie-7', 'istorie/': 'istorie-7', 'matematica/': 'matematica-7', 'engleza/': 'engleza-7', 'franceza/': 'franceza-7' };
const dup = a => new Set(a).size !== a.length;
// ce e greșit la o întrebare; listă goală = totul e bine
function faults(q, inTest) {
  const f = [], bad = (c, m) => c && f.push(m);
  bad(!q.q?.trim(), 'fără enunț');
  if (q.t === 'mcq') { bad(!(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length), 'cheie în afara variantelor'); bad(dup(q.o), 'variante repetate'); bad(q.o.length > (inTest ? 4 : 5), 'prea multe variante'); }
  else if (q.t === 'tf') bad(typeof q.a !== 'boolean', 'cheia nu e true/false');
  else if (q.t === 'num') bad(!Number.isFinite(q.a), 'cheia nu e număr');
  else if (q.t === 'fill') { bad(q.q.split('___').length - 1 !== q.a.length, 'spații ≠ răspunsuri'); bad(q.a.some(x => !q.o.includes(x)), 'răspuns lipsă din listă'); bad(dup(q.o), 'cuvinte repetate'); }
  else if (q.t === 'match' && q.pairs) bad(dup(q.pairs.map(p => p[0])), 'elemente repetate în stânga');
  else if (q.t === 'match') { bad(q.left.length !== q.a.length, 'stânga ≠ răspunsuri'); bad(q.a.some(x => !q.right.includes(x)), 'răspuns lipsă din dreapta'); bad(dup(q.left) || dup(q.right), 'elemente repetate'); }
  else if (q.t === 'write') bad(!Array.isArray(q.a) || !q.a.length || q.a.some(x => !x.trim()), 'fără răspunsuri acceptate');
  else f.push('tip necunoscut ' + q.t);
  // <select> strânge spațiile: textul trebuie să fie deja curat
  if (q.right) bad(q.right.some(x => x !== x.replace(/[ \t\n\r\f]+/g, ' ').trim()), 'spații duble în dreapta');
  return f;
}
for (const [dir, page] of Object.entries(SUBJ)) {
  const base = new URL('assets/data/' + dir, ROOT);
  test(`întrebările din ${page}`, async () => {
    const out = [];
    const { BANK } = await import(new URL('bank.js', base));
    for (const [slug, qs] of Object.entries(BANK)) qs.forEach((q, i) => faults(q, false).forEach(m => out.push(`${slug}[${i}]: ${m}`)));
    for (const file of fs.readdirSync(base).filter(f => /^teste-u\d+\.js$/.test(f))) {
      const { TESTE: T } = await import(new URL(file, base));
      Object.entries(T.q).forEach(([id, q]) => {
        faults(q, true).forEach(m => out.push(`${file} ${id}: ${m}`));
        if (!q.lectie || !fs.existsSync(new URL(`${page}/${q.lectie}.html`, ROOT))) out.push(`${file} ${id}: lecție inexistentă ${q.lectie}`);
      });
      T.tests.forEach((t, i) => {
        const ids = t.flatMap(s => s.qs), pts = t.reduce((s, x) => s + x.pts * x.qs.length, 0);
        if (dup(ids)) out.push(`${file} testul ${i + 1}: întrebare repetată`);
        if (ids.some(id => !T.q[id])) out.push(`${file} testul ${i + 1}: id inexistent`);
        if (Math.abs(pts - 9) > 1e-9) out.push(`${file} testul ${i + 1}: ${pts} puncte, nu 9`);
      });
    }
    assert.deepEqual(out, []);
  });
}
