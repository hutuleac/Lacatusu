import { $, lesson, layers, lay, tx, box, seg, val, say, mountSort, mountWrite } from './kit.js';
import { indef } from './gram.js';
const quest = lesson('indefinite-pronouns');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e', G = '#46557f';
const om = (x, c, plin = true) => `<g ${plin ? `fill="${c}"` : `fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="6 6"`}><circle cx="${x}" cy="108" r="19"/><path d="M${x - 30} 186a30 46 0 0 1 60 0z"/></g>`;
const X = [70, 157, 243, 330], rand = f => X.map(f).join('');

layers('hero',
  lay(0, rand(x => om(x, V)) + box(200, 232, 260, 'Everyone is here.', V, 42, 18), 1) +
  lay(1, rand((x, i) => i === 2 ? om(x, Y) + tx(x, 115, '?', '#0b1020', 22) : om(x, G, false)) + box(200, 232, 260, 'Someone is here.', Y, 42, 18), 2) +
  lay(2, rand(x => om(x, G, false)) + box(200, 232, 260, 'No one is here.', R, 42, 18), 3) +
  lay(3, rand(x => om(x, B) + tx(x, 115, '✓', '#0b1020', 20)) + box(200, 232, 260, 'Anyone can come.', B, 42, 18)),
  [['Toți', V], ['Cineva, nu știm cine', Y], ['Nimeni', R], ['Oricine', B]],
  [['everyone', 'Toți cei patru sunt aici. Verbul e totuși la singular: is.'], ['someone', 'E cineva, dar nu știm cine.'], ['no one', 'Nu e nimeni. Verbul rămâne afirmativ: is.'], ['anyone', 'Oricare dintre ei poate veni. În negații, anyone = nimeni: I can\'t see anyone.']]);
{
  const A = ['every', 'some', 'no', 'any'], Z = ['one', 'thing', 'where'];
  const E = [
    [['Everyone in my class has a phone.', 'Toți din clasa mea au telefon.', 'Verbul e la singular: *has*.'], ['Everything is ready for the party.', 'Totul e gata de petrecere.', 'Verbul e la singular: *is*.'], ['I looked everywhere for my keys.', 'Mi-am căutat cheile peste tot.', '*everywhere* = peste tot.']],
    [['Someone has left an umbrella here.', 'Cineva a uitat o umbrelă aici.', 'Nu știm cine.'], ['There is something in my shoe.', 'E ceva în pantoful meu.', 'Nu știm ce.'], ['My glasses are somewhere in this room.', 'Ochelarii mei sunt undeva în camera asta.', 'Nu știm unde.']],
    [['No one knows the password.', 'Nimeni nu știe parola.', '*No one* se scrie în două cuvinte. Verbul rămâne afirmativ.'], ['There is nothing in the fridge.', 'Nu e nimic în frigider.', 'Verbul rămâne afirmativ: *there is*.'], ['There is nowhere to sit.', 'Nu e niciun loc unde să stai.', '*nowhere* = nicăieri.']],
    [["I can't see anyone in the photo.", 'Nu văd pe nimeni în poză.', 'Verbul e deja negativ, deci *any-*, nu *no-*.'], ["I don't need anything from the shop.", 'Nu am nevoie de nimic de la magazin.', 'Verbul e deja negativ, deci *any-*.'], ["I can't find my phone anywhere.", 'Nu-mi găsesc telefonul nicăieri.', 'Verbul e deja negativ, deci *any-*.']],
  ];
  const draw = spoken => {
    const a = val('inceput'), z = val('sfarsit'), w = indef(A[a], Z[z]), [t, ro, why] = E[a][z];
    $('#indTxt').innerHTML = `<b lang="en" class="en">${w}</b><br><span lang="en" class="en">${t.replace(new RegExp(w, 'i'), '<b>$&</b>')}</span><br>${ro}<br><span class="mute">${why.replace(/\*([^*]+)\*/g, '<span lang="en" class="en">$1</span>')}</span>`;
    if (spoken) say(t);
  };
  seg('inceput', () => draw(true)); seg('sfarsit', () => draw(true)); draw();
}
mountSort($('#sort'), {
  bins: [['s', 'some-'], ['a', 'any-'], ['n', 'no-']],
  items: [['I have …thing in my eye. It hurts!', 's', 'Afirmativ: ai ceva în ochi.'], ['…one has left you a message. He said his name was Leo.', 's', 'E o persoană, deci cineva.'], ['Would you like …thing to eat? I made pizza.', 's', 'Întrebare, dar oferi ceva: some-.'], ["I can't hear …thing. It's too noisy.", 'a', "Verbul e negativ: can't."], ["Please don't tell …one! It's a secret.", 'a', "Verbul e negativ: don't."], ["We didn't go …where last summer. We stayed at home.", 'a', "Verbul e negativ: didn't."], ['The box is empty: there is …thing in it.', 'n', 'Verbul e afirmativ, dar sensul e negativ.'], ['I waited for an hour, but …one came. I was alone.', 'n', 'N-a venit nimeni, iar verbul e afirmativ: came.']],
});
mountWrite($('#scrieQ'), [
  ['„Nimeni”: *… lives in that old house. It is empty.*', ['Nobody', 'No one', 'No-one', 'Nobody lives in that old house', 'No one lives in that old house'], 'Verbul *lives* e afirmativ, deci pronumele e cel negativ.'],
  ['Pune verbul *be* la prezent: *Everybody … ready.*', ['is', 'Everybody is ready'], '*Everybody* = „toată lumea”, la singular.'],
  ['„Undeva”: *I left my bag … at school.*', ['somewhere', 'I left my bag somewhere at school'], 'Un loc pe care nu-l știi exact.'],
  ['Corectează cuvântul greșit: *I don\'t want nothing.* Scrie doar cuvântul corect.', ['anything', "I don't want anything"], 'O singură negație: *don\'t* e deja negativ.'],
]);
quest();
