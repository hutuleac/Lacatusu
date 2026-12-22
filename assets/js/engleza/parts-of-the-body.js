import { $, lesson, lay, layers, ln, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('parts-of-the-body');
const mana = x => { const m = v => x < 0 ? 300 - v : v; return `<path d="M${m(116)} 120L${m(90)} 176L${m(76)} 230" fill="none" stroke="#46557f" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${m(72)}" cy="248" rx="11" ry="15" fill="#46557f"/><path d="M${m(134)} 226L${m(131)} 312L${m(128)} 386" fill="none" stroke="#46557f" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="${m(120)}" cy="402" rx="21" ry="9" fill="#46557f"/>`; };
const SIL = '<ellipse cx="150" cy="50" rx="29" ry="36" fill="#46557f"/><rect x="139" y="78" width="22" height="26" fill="#46557f"/><path d="M118 100h64q18 0 14 22l-14 62 4 48h-72l4-48-14-62q-4-22 14-22z" fill="#46557f"/>' + mana(1) + mana(-1);
layers('hero', `<g transform="translate(40 34) scale(.62)">${SIL}</g>` + [['shoulder', 156, 107, '#ffd23f'], ['elbow', 170, 143, '#5ad1ff'], ['wrist', 178, 175, '#4ade80'], ['knee', 145, 227, '#c084fc'], ['ankle', 147, 272, '#ff6b5e']].map(([t, x, y, c], i) => lay(i, `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>` + ln([x + 8, y], [256, 82 + i * 47], c, 2) + `<text x="264" y="${89 + i * 47}" font-size="22" font-weight="800" fill="${c}">${t}</text>`)).join(''),
  [['Umărul', '#ffd23f'], ['Cotul', '#5ad1ff'], ['Încheietura', '#4ade80'], ['Genunchiul', '#c084fc'], ['Glezna', '#ff6b5e']], [['shoulder', '/ˈʃəʊldə/: umărul'], ['elbow', '/ˈelbəʊ/: cotul'], ['wrist', '/rɪst/: w nu se aude.'], ['knee', '/niː/: k nu se aude.'], ['ankle', '/ˈæŋkəl/: glezna']]);
const PT = [['forehead', 'fruntea', 150, 28], ['chin', 'bărbia', 150, 76], ['shoulder', 'umărul', 114, 114], ['chest', 'pieptul', 150, 140], ['elbow', 'cotul', 90, 176], ['wrist', 'încheietura mâinii', 77, 226], ['hip', 'șoldul', 126, 222], ['knee', 'genunchiul', 131, 312], ['ankle', 'glezna', 128, 386]];
const svg = $('#corp'), q = $('#corpQ'), f = $('#corpF'); let rest = [], n = 0;
svg.innerHTML = SIL + PT.map(([t, , x, y], i) => `<g class="pct" data-i="${i}" role="button" tabindex="0" aria-label="Punctul ${i + 1}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="19" fill="transparent"/><circle class="d" cx="${x}" cy="${y}" r="9" fill="#e8edf7"/></g>`).join('');
const next = () => { q.innerHTML = rest.length ? `Atinge: <b lang="en">${PT[rest[0]][0]}</b>` : `Gata! Ai găsit ${PT.length} din ${PT.length}, cu ${n} ${n === 1 ? 'greșeală' : 'greșeli'}.`; };
const start = () => { rest = PT.map((_, i) => i).sort(() => Math.random() - .5); n = 0; f.textContent = ''; svg.querySelectorAll('.d').forEach(d => d.setAttribute('fill', '#e8edf7')); next(); };
const tap = g => {
  if (!rest.length) return; const i = +g.dataset.i;
  if (i === rest[0]) { g.querySelector('.d').setAttribute('fill', '#4ade80'); f.className = 'feedback ok'; f.innerHTML = `Da: <span lang="en">${PT[i][0]}</span> = ${PT[i][1]}.`; rest.shift(); next(); }
  else { n++; f.className = 'feedback no'; f.innerHTML = `Acolo e ${PT[i][1]}, <span lang="en">${PT[i][0]}</span>. Mai caută.`; }
};
svg.querySelectorAll('.pct').forEach(g => { g.onclick = () => tap(g); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g); } }; });
$('#corpR').onclick = start; start();
mountCards($('#carti'), [
  ['a shoulder', 'un umăr', ''], ['an elbow', 'un cot', ''], ['a wrist', 'o încheietură a mâinii', '*w* nu se aude.'], ['a thumb', 'degetul mare (la mână)', '*b* nu se aude: /θʌm/.'], ['a knee', 'un genunchi', '*k* nu se aude.'], ['an ankle', 'o gleznă', ''], ['a toe', 'un deget de la picior', '/təʊ/'], ['a heel', 'un călcâi', ''], ['the chest', 'pieptul', ''], ['the chin', 'bărbia', ''],
], 10);
mountSort($('#sort'), {
  bins: [['c', 'Capul'], ['b', 'Brațul'], ['p', 'Piciorul']],
  items: [['chin', 'c', 'bărbia'], ['forehead', 'c', 'fruntea'], ['eyebrow', 'c', 'sprânceana'], ['elbow', 'b', 'cotul'], ['wrist', 'b', 'încheietura mâinii'], ['thumb', 'b', 'degetul mare de la mână'], ['knee', 'p', 'genunchiul'], ['ankle', 'p', 'glezna'], ['toe', 'p', 'degetul de la picior']],
});
mountOrder($('#ordine'), [
  { ro: 'Mi-am rupt încheietura.', w: ['I', 'broke', 'my', 'wrist'], x: ['the'], e: 'Cu părțile corpului: *my*.' },
  { ro: 'Se spală pe dinți.', w: ['She', 'is brushing', 'her', 'teeth'], x: ['tooths'], e: '*tooth, teeth*' },
]);
mountWrite($('#scrieQ'), [['Scrie în engleză: „un genunchi”.', ['a knee', 'knee'], 'Începe cu o literă mută.'], ['Scrie pluralul lui *foot*.', ['feet'], 'Ca *tooth, teeth*.'], ['Completează cu un cuvânt: *You wear a watch on your ….*', ['wrist', 'You wear a watch on your wrist'], 'Încheietura mâinii.']]);
quest();
