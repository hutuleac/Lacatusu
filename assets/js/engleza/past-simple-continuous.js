import { $, lesson, box, lay, layers, ln, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('past-simple-continuous');
const Y = '#ffd23f', B = '#5ad1ff', R = '#ff6b5e', V = '#4ade80';
layers('hero', ln([30, 190], [370, 190], '#2a3557', 6) + lay(0, `<rect x="50" y="140" width="300" height="42" rx="12" fill="${B}"/>` + tx(136, 167, 'was sleeping', '#0b1020', 18)) +
  lay(1, `<path d="M240 74l-16 50h18l-10 62 34-72h-20l14-40z" fill="${Y}"/>` + tx(312, 104, 'rang', Y, 21)) + lay(2, box(300, 226, 120, 'when', R, 38, 18) + box(110, 226, 120, 'while', V, 38, 18)) + lay(3, tx(200, 282, 'I was sleeping when the phone rang.', '#e8edf7', 17)),
  [['Lungă: was sleeping', B], ['Scurtă: rang', Y], ['while + lung, when + scurt'], ['Împreună']],
  [['Banda', 'Somnul era în desfășurare: past continuous.'], ['Fulgerul', 'Telefonul a sunat o dată: past simple.'], ['Legătura', 'while stă de obicei lângă bandă, when lângă fulger.'], ['Propoziția', 'I was sleeping when the phone rang.']]);
const A = [['I was having a shower', 'Făceam duș'], ['We were playing tennis', 'Jucam tenis'], ['Dad was cooking dinner', 'Tata gătea cina']], Z = [['the lights went out', 's-a luat lumina'], ['it started to rain', 'a început să plouă'], ['my aunt arrived', 'a sosit mătușa mea']];
mountLab($('#lab'), [['Acțiunea lungă', ['duș', 'tenis', 'cina']], ['Acțiunea scurtă', ['s-a luat lumina', 'a început ploaia', 'a sosit mătușa']], ['Legătura', ['*when*', '*while*']]], (a, z, l) => {
  const [t, r] = A[a], [u, q] = Z[z], low = t.startsWith('I ') || t.startsWith('Dad') ? t : t[0].toLowerCase() + t.slice(1);
  return l ? { t: `While ${low}, ${u}.`, ro: `În timp ce ${r[0].toLowerCase() + r.slice(1)}, ${q}.`, e: '*while* + acțiunea lungă, apoi virgulă.' } : { t: `${t} when ${u}.`, ro: `${r} când ${q}.`, e: '*when* + acțiunea scurtă, la past simple.' };
});
mountSort($('#sort'), {
  bins: [['l', 'Lungă: past continuous'], ['s', 'Scurtă: past simple']],
  items: [['(walk) home when I saw Dan', 'l', 'was walking: eram pe drum.'], ['While I (wait) for the bus, …', 'l', 'was waiting: while + acțiunea lungă.'], ['(sleep) when the alarm rang', 'l', 'was sleeping: era în desfășurare.'], ['While we (watch) the match, …', 'l', 'were watching'], ['… when I (break) my arm', 's', 'broke: s-a întâmplat într-o clipă.'], ['… when the teacher (come) in', 's', 'came: într-o clipă.'], ['While I was reading, the phone (ring).', 's', 'rang: a întrerupt cititul.'], ['… when I (find) a coin', 's', 'found: într-o clipă.']],
});
mountOrder($('#ordine'), [
  { ro: 'Mergeam spre casă când am găsit un telefon.', w: ['I', 'was walking', 'home', 'when', 'I found', 'a phone'], x: ['was finding'], e: 'Drumul era în desfășurare, găsitul a fost scurt.' },
  { ro: 'În timp ce găteam, a sunat cineva la ușă.', w: ['While', 'I', 'was cooking', 'somebody', 'rang', 'the bell'], x: ['cooked'], e: '*while* + acțiunea lungă.' },
  { ro: 'Ce făceai când a început cutremurul?', w: ['What', 'were', 'you', 'doing', 'when', 'the earthquake started'], ok: ['when the earthquake started what were you doing'], x: ['did'], e: 'Întrebi despre acțiunea în desfășurare.' },
]);
mountWrite($('#scrieQ'), [
  ['*I … (read) when the lights went out.*', ['was reading', 'I was reading when the lights went out'], 'Cititul era în desfășurare.'],
  ['*While we were playing, Tom … (hurt) his knee.*', ['hurt', 'While we were playing, Tom hurt his knee'], 'S-a întâmplat într-o clipă. *hurt, hurt, hurt*'],
  ['*What … you … (do) when I called?* Scrie toată întrebarea.', ['What were you doing when I called?'], 'Întrebi despre acțiunea în desfășurare: *were* + *you* + -ing.'],
]);
quest();
