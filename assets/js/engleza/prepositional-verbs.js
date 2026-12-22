import { $, lesson, layers, lay, gone, ln, tx, box, seg, val, say, mountCards, mountSort, mountOrder, mountWrite } from './kit.js';
const quest = lesson('prepositional-verbs');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e', G = '#a9b4c9';

layers('hero',
  box(82, 130, 110, 'listen', B, 48, 20) + lay(1, box(180, 130, 74, 'to', Y, 48, 20)) + gone(1, `<rect x="146" y="106" width="68" height="48" rx="12" fill="none" stroke="${Y}" stroke-width="3" stroke-dasharray="6 6"/>` + tx(180, 138, '?', Y, 22)) + lay(2, box(286, 130, 126, 'music', V, 48, 20)) +
  lay(3, box(82, 226, 110, 'wait', B, 44, 19) + box(180, 226, 74, 'for', Y, 44, 19) + box(286, 226, 126, 'the bus', V, 44, 19)),
  [['Un verb care cere ceva', B], ['Prepoziția lui', Y], ['Apoi obiectul', V], ['Alt verb, altă prepoziție']],
  [['listen', 'În română: ascult muzica. În engleză lipsește o piesă.'], ['to', 'Listen merge cu to. Se învață împreună.'], ['music', 'Obiectul vine după prepoziție: listen to music.'], ['wait for', 'Fiecare verb are prepoziția lui: wait for the bus.']]);

mountCards($('#carti'), [
  ['listen to', 'a asculta', '*Listen to this song!*'], ['wait for', 'a aștepta', '*Wait for me!*'], ['look for', 'a căuta', '*I\'m looking for my phone.*'], ['look after', 'a avea grijă de', '*Look after your brother.*'], ['believe in', 'a crede în', '*I believe in you.*'], ['agree with', 'a fi de acord cu', '*I agree with Ana.* Fără *am*.'],
  ['depend on', 'a depinde de', '*It depends on the weather.*'], ['talk about', 'a vorbi despre', '*Let\'s talk about the trip.*'], ['belong to', 'a aparține cuiva', '*This bag belongs to Leo.*'], ['think of', 'a se gândi la', '*I\'m thinking of buying a bike.*'],
], 10);
{
  const cat = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><ellipse cx="0" cy="10" rx="28" ry="17"/><circle cx="26" cy="-8" r="14"/><path d="M15 -16l3 -15 9 9zM28 -21l9 -9 2 14zM-26 6q-22 -6 -16 -28l6 1q-4 16 14 19z"/><rect x="-18" y="18" width="7" height="16" rx="3"/><rect x="10" y="18" width="7" height="16" rx="3"/></g>`;
  const ana = `<circle cx="84" cy="74" r="24" fill="#e8c7a8"/><path d="M60 70a24 24 0 0 1 48 0q-24 -14 -48 0z" fill="#8a5a3b"/><path d="M50 172a34 66 0 0 1 68 0z" fill="${B}"/><circle cx="93" cy="76" r="3" fill="#0b1020"/>`;
  const S = [
    [cat(290, 130, G) + ln([116, 80], [246, 116], Y, 3, 'stroke-dasharray="4 9"'), 'Ana is looking at the cat.', 'Ana se uită la pisică.', 'at', 'O vede și o privește.'],
    [`<rect x="236" y="96" width="120" height="76" rx="10" fill="#46557f"/>` + cat(330, 86, G, .55) + tx(178, 74, '?', Y, 44), 'Ana is looking for the cat.', 'Ana caută pisica.', 'for', 'N-o vede: pisica stă ascunsă după cutie.'],
    [cat(262, 130, G) + `<path d="M306 150h64l-10 22h-44z" fill="${R}"/><ellipse cx="338" cy="150" rx="30" ry="7" fill="${Y}"/>`, 'Ana is looking after the cat.', 'Ana are grijă de pisică.', 'after', 'Îi dă de mâncare și o îngrijește.'],
  ];
  const draw = spoken => {
    const [svg, t, ro, p, why] = S[val('lookPrep')];
    $('#lookSvg').innerHTML = ln([20, 172], [380, 172], '#2a3557', 4) + ana + svg;
    $('#lookTxt').innerHTML = `<span lang="en" class="en">${t.replace(` ${p} `, ` <b>${p}</b> `)}</span><br>${ro}<br><span class="mute">${why}</span>`;
    if (spoken) say(t);
  };
  seg('lookPrep', () => draw(true)); draw();
}
mountSort($('#sort'), {
  bins: [['to', 'to'], ['for', 'for'], ['on', 'on']],
  items: [['listen … the radio', 'to', 'listen to = a asculta'], ['This book belongs … me.', 'to', 'belong to = a aparține'], ['Explain it … your sister.', 'to', 'explain … to = a explica cuiva'], ['Thank you … your help.', 'for', 'thank … for = a mulțumi pentru'], ['Wait … me at the bus stop!', 'for', 'wait for = a aștepta'], ['It depends … the weather.', 'on', 'depend on = a depinde de'], ["I can't concentrate … my homework.", 'on', 'concentrate on = a se concentra la']],
});
mountOrder($('#ordine'), [
  { ro: 'Ea ascultă muzică în fiecare zi.', w: ['She', 'listens', 'to', 'music', 'every day'], ok: ['every day she listens to music'], x: ['at'], e: '*listen to*, iar la *she* verbul are -s.' },
  { ro: 'Pe cine aștepți?', w: ['Who', 'are', 'you', 'waiting', 'for'], x: ['to'], e: 'În întrebare, prepoziția rămâne la sfârșit.' },
  { ro: 'Mă gândesc să mă înscriu în trupă.', w: ["I'm", 'thinking', 'of', 'joining', 'the band'], x: ['join'], e: 'După prepoziție, verbul are -ing.' },
]);
mountWrite($('#scrie'), [
  ['„A fi de acord cu”: *I agree … you.*', ['with', 'I agree with you'], 'Ca în română: „cu”.'],
  ['„A avea grijă de”: *Can you look … my dog this weekend?*', ['after', 'Can you look after my dog this weekend?'], 'Nu e *for*: acela înseamnă „a căuta”.'],
  ['Pune verbul *help* la forma potrivită: *Thank you for … me.*', ['helping', 'Thank you for helping me'], 'După prepoziție vine forma cu -ing.'],
]);
quest();
