import { $, $$, lesson, layers, lay, box, ln, val, seg, say, mountCards, mountSort, mountOrder, mountWrite } from './kit.js';
import { phrasal } from './gram.js';
const quest = lesson('phrasal-verbs');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e';
const p = (x, y, w, t, c) => box(x, y, w, t, c, 40, 18);

layers('hero',
  lay(0, p(90, 80, 84, 'turn', B) + p(176, 80, 72, 'off', B) + p(282, 80, 124, 'the TV', Y)) +
  lay(1, p(90, 134, 84, 'turn', B) + p(202, 134, 124, 'the TV', Y) + p(308, 134, 72, 'off', B)) +
  lay(2, p(90, 188, 84, 'turn', B) + p(170, 188, 60, 'it', V) + p(244, 188, 72, 'off', B)) +
  lay(3, p(90, 246, 84, 'turn', '#a9b4c9') + p(176, 246, 72, 'off', '#a9b4c9') + p(250, 246, 60, 'it', '#a9b4c9') + ln([302, 234], [326, 258], R, 6) + ln([326, 234], [302, 258], R, 6)),
  [['Obiectul la sfârșit', Y], ['Obiectul la mijloc', Y], ['Pronumele: la mijloc', V], ['Așa nu se poate', R]],
  [['turn off the TV', 'Substantivul poate sta după off.'], ['turn the TV off', 'Substantivul poate sta și la mijloc. Sensul e același.'], ['turn it off', 'Un pronume (it, them, him, her) stă doar la mijloc.'], ['turn off it', 'Greșit: pronumele nu poate sta la sfârșit.']]);

mountCards($('#carti'), [
  ['turn off', 'a opri, a stinge', 'Opusul: *turn on*.'], ['give back', 'a da înapoi', '*Give it back!*'], ['give up', 'a renunța', '*Don\'t give up!*'], ['throw away', 'a arunca la gunoi', '*Don\'t throw it away.*'], ['look up', 'a căuta într-un dicționar sau pe internet', '*Look the word up.*'],
  ['wake up', 'a se trezi, a trezi', '*wake, woke, woken*'], ['break down', 'a se strica', 'Pentru mașini și aparate: *The car broke down.*'], ['get on', 'a urca în autobuz sau în tren', 'Opusul: *get off*.'], ['put on', 'a îmbrăca, a pune pe tine', 'Opusul: *take off*.'], ['look forward to', 'a aștepta cu nerăbdare', '*I\'m looking forward to the trip.*'],
], 10);
{
  const L = [['turn', 'off', 'the TV', 'it', true, 'oprește televizorul'], ['give', 'back', 'the books', 'them', true, 'dă înapoi cărțile'], ['throw', 'away', 'the box', 'it', true, 'aruncă cutia'], ['wake', 'up', 'your brother', 'him', true, 'trezește-l pe fratele tău'], ['look', 'up', 'the word', 'it', true, 'caută cuvântul'], ['get', 'on', 'the bus', 'it', false, 'urcă în autobuz'], ['look', 'forward to', 'the party', 'it', false, 'așteaptă cu nerăbdare petrecerea']];
  let k = 0;
  const E = t => `<span lang="en" class="en">${t}</span>`;
  const draw = spoken => {
    const pr = val('pobj') === 1, [v, pt, noun, pron, sep, ro] = L[k], ok = phrasal(v, pt, pr ? pron : noun, sep, pr);
    const bad = pr && sep ? `${v} ${pt} ${pron}` : !sep ? `${v} ${pr ? pron : noun} ${pt}` : '';
    $('#pv').innerHTML = L.map(([a, b], i) => `<button class="chip" lang="en" data-j="${i}" aria-pressed="${i === k}">${a} ${b}</button>`).join('');
    $$('#pv .chip').forEach(b => b.onclick = () => { k = +b.dataset.j; draw(true); $(`#pv [data-j="${k}"]`).focus({ preventScroll: true }); });
    $('#pvTxt').innerHTML = ok.map(t => `<b>✓ ${E(t)}</b>`).join('<br>') + (bad ? `<br><span class="mute">✗ <i lang="en">${bad}</i></span>` : '') + `<br>${ro}. ${!sep ? 'Verbul nu se desparte, orice obiect ar avea.' : pr ? 'Pronumele stă doar la mijloc.' : 'Substantivul merge în ambele locuri.'}`;
    if (spoken) say(ok[0]);
  };
  seg('pobj', () => draw(true)); draw();
}
mountSort($('#sort'), {
  bins: [['d', 'Se poate despărți'], ['n', 'Nu se desparte']],
  items: [['turn off (the light)', 'd', 'turn the light off'], ['give back (the pen)', 'd', 'give the pen back'], ['throw away (the paper)', 'd', 'throw the paper away'], ['put on (your coat)', 'd', 'put your coat on'], ['get on (the train)', 'n', 'get on the train, get on it'], ['look forward to (the holiday)', 'n', 'look forward to it'], ['break down', 'n', 'Nu are obiect: The car broke down.']],
});
mountOrder($('#ordine'), [
  { ro: 'Stinge lumina, te rog. Stinge-o!', w: ['Turn', 'it', 'off'], x: ['the'], e: 'Pronumele *it* stă la mijloc.' },
  { ro: 'A aruncat cutia.', w: ['He', 'threw', 'away', 'the box'], ok: ['He threw the box away'], x: ['throwed'], e: 'Substantivul merge în ambele locuri. *throw, threw, thrown*' },
  { ro: 'Abia aștept vacanța.', w: ["I'm", 'looking', 'forward', 'to', 'the holiday'], x: ['for'], e: '*look forward to* nu se desparte.' },
]);
mountWrite($('#scrieQ'), [
  ['Înlocuiește *the books* cu un pronume: *Give back the books.*', ['Give them back.', 'Give them back'], 'Pronumele (la plural) stă la mijloc.'],
  ['Pune verbul la past simple: *Our car … down on the way home.* (*break*)', ['broke', 'Our car broke down on the way home'], 'Verb neregulat: *break, …, broken*.'],
  ['„A renunța”: *Don\'t … up! You\'re nearly there.*', ['give', "Don't give up", "Don't give up! You're nearly there"], 'Același verb ca în „a da”.'],
  ['Pune verbul *meet* la forma potrivită: *I\'m looking forward to … you.*', ['meeting', "I'm looking forward to meeting you"], 'După *look forward to* vine forma cu -ing.'],
]);
quest();
