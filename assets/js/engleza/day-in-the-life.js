import { $, lesson, layers, lay, box, tx, ln, mountEvidence, mountSort, mountOrder } from './kit.js';
import { clock } from './gram.js';
const quest = lesson('day-in-the-life');
const C = ['#ffd23f', '#5ad1ff', '#4ade80', '#c084fc'];
const E = [[6, 30, 'gets up'], [8, 0, 'has lessons'], [13, 30, 'plays in the orchestra'], [22, 0, 'goes to bed']];
const row = ([h, m, t], i) => tx(86, 92 + i * 52, `${h}.${String(m).padStart(2, '0')}`, C[i], 20) + box(256, 86 + i * 52, 230, t, C[i], 40, 16);

layers('hero', E.map((e, i) => lay(i, row(e, i))).join(''), E.map(([h, m], i) => ["at " + clock(h, m), C[i]]),
  [['Dimineața', 'Nina gets up at half past six and practises the violin.'], ['Ore', 'Her lessons start at eight o\'clock.'], ['După-amiaza', 'After lunch, she plays in the school orchestra.'], ['Seara', 'She is never in bed before ten.']]);
{
  const o = $('#ora'), m = $('#minut');
  const draw = () => {
    const h = +o.value, mi = +m.value, a = (mi * 6 - 90) * Math.PI / 180, b = ((h % 12) * 30 + mi / 2 - 90) * Math.PI / 180, p = (r, t) => [120 + r * Math.cos(t), 120 + r * Math.sin(t)];
    $('#cadran').innerHTML = `<circle cx="120" cy="120" r="108" fill="#0e1530" stroke="#2a3557" stroke-width="4"/>` + [...Array(12)].map((_, i) => { const [x, y] = p(88, ((i + 1) * 30 - 90) * Math.PI / 180); return tx(x, y + 6, i + 1, '#a9b4c9', 17); }).join('') + ln([120, 120], p(52, b), '#5ad1ff', 8) + ln([120, 120], p(78, a), '#4ade80', 5) + '<circle cx="120" cy="120" r="7" fill="#e8edf7"/>';
    $('#oraTxt').innerHTML = `<b>${h}:${String(mi).padStart(2, '0')}</b> <span lang="en" class="en">It's ${clock(h, mi)}.</span><br><span class="mute">${mi === 0 ? 'Oră fixă.' : mi <= 30 ? 'Până la jumătate: past, după ora trecută.' : 'După jumătate: to, spre ora următoare.'}</span>`;
    for (const r of [o, m]) r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%');
  };
  o.oninput = m.oninput = draw; draw();
}
mountEvidence($('#text'), $('#dovezi'), [
  ['Why does Nina get up so early?', 1, '*Because she practises the violin*: motivul vine după *because*.'],
  ['When do Nina\'s lessons finish?', 2, '*At one*: la ora unu.'],
  ['How long does Tom swim in the morning?', 7, '*For two hours*: o durată.'],
  ['Why does Tom go to bed early?', 9, '*Because he is so tired.*'],
  ['What do they both miss?', 10, '*Their old friends*. *To miss* = a-ți fi dor.'],
]);
mountSort($('#sort'), {
  bins: [['n', 'Nina'], ['t', 'Tom'], ['a', 'Both']],
  items: [['gets up before six', 't', 'Ceasul lui sună la 5:15.'], ['plays in an orchestra', 'n', 'După prânz.'], ['goes to bed after ten', 'n', 'Nu e niciodată în pat înainte de zece.'], ['trains twice a day', 't', 'Dimineața și după-amiaza.'], ['starts lessons at nine', 't', 'Nina începe la opt.'], ['misses old friends', 'a', 'Scrie despre amândoi.'], ['sleeps late on Sundays', 'a', 'they both sleep late']],
});
mountOrder($('#ordine'), [
  { ro: 'De obicei merg pe jos la școală.', w: ['I', 'usually', 'walk', 'to school'], ok: ['usually I walk to school', 'I walk to school usually'], e: '*usually* stă înaintea verbului.' },
  { ro: 'Ea nu întârzie niciodată la ore.', w: ['She', 'is', 'never', 'late', 'for', 'lessons'], x: ['not'], e: 'După *be* vine *never*, fără altă negație.' },
  { ro: 'Lunea mă trezesc la șapte.', w: ['I', 'get up', 'at seven', 'on Mondays'], ok: ['on Mondays I get up at seven', 'I get up on Mondays at seven', 'at seven I get up on Mondays'], x: ['in seven'], e: '*at* + oră, *on* + zi.' },
]);
quest();
