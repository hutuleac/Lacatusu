import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('arranging-a-party');
heroRows([
  ["I'll bring the music.", 'mă ofer', '#4ade80', 'Te oferi', "I'll", 'Hotărâre pe loc.'], ['Could you help me?', 'cer', '#ffd23f', 'Ceri politicos', 'Could you', 'Mai blând decât Can you.'], ['Shall I invite Ana?', 'întreb', '#5ad1ff', 'Întrebi dacă e bine', 'Shall I', 'Te oferi, dar ceri părerea.'], ["We're meeting at five.", 'e stabilit', '#c084fc', 'Planul e fixat', 'Fixat', 'Present continuous.'],
]);
mountCards($('#carti'), [
  ['to have a party', 'a da o petrecere', 'Nu *make*!'], ['a guest', 'un invitat', ''], ['to invite', 'a invita', ''], ['decorations', 'decorațiuni', ''], ['a surprise party', 'o petrecere-surpriză', ''], ['snacks', 'gustări', ''], ['to blow out the candles', 'a sufla în lumânări', ''], ['a balloon', 'un balon', 'Cu doi *l* și doi *o*.'], ['to tidy up', 'a face ordine', ''], ['to arrange', 'a stabili, a organiza', ''],
]);
mountSort($('#sort'), {
  bins: [['o', 'Te oferi'], ['c', 'Ceri'], ['f', 'E stabilit']],
  items: [["I'll blow up the balloons.", 'o', "I'll: te oferi."], ['Shall I make the sandwiches?', 'o', 'Shall I: te oferi și întrebi.'], ['Could you bring some chairs?', 'c', 'Could you: ceri.'], ['Can you send the invitations?', 'c', 'Can you: ceri.'], ["We're meeting at Leo's at six.", 'f', 'Plan fixat.'], ["Twelve people are coming.", 'f', 'Au confirmat deja.']],
});
mountDialog($('#chat'), [
  { who: 'Luca', says: "Mia's birthday is on Saturday. Let's have a surprise party!", opts: [['Great idea! Shall I invite our class?', true, 'Accepți și te oferi.'], ['Great idea! We make a party.', false, 'În engleză: *have a party*.'], ["I'm inviting you.", false, 'Luca e gazda, ca și tine.']] },
  { who: 'Luca', says: "Yes, but don't tell Mia! Who can make a cake?", opts: [["I'll make one. I've got my gran's recipe.", true, 'Te oferi pe loc: *I\'ll*.'], ['I make one yesterday.', false, 'Timpul nu se potrivește.'], ["I'll do one cake.", false, '*make a cake*, nu *do*.']] },
  { who: 'Luca', says: "Brilliant. We need music too.", opts: [['Could you ask your sister? She\'s got big speakers.', true, 'Ceri politicos.'], ['Your sister must bring music!', false, 'Sună a ordin.'], ['Could you to ask your sister?', false, 'Fără *to* după *could*.']] },
  { who: 'Luca', says: "OK. How do we get Mia to come?", opts: [["I'll tell her we're watching a film at your house, shall I?", true, 'Un plan și o întrebare de confirmare.'], ['We tell her about the party.', false, 'Atunci nu mai e surpriză!'], ["She will comes.", false, 'Fără -s după *will*.']] },
  { who: 'Luca', says: "Perfect! So we're all meeting at half past four." },
]);
mountOrder($('#ordine'), [
  { ro: 'Dăm o petrecere vineri.', w: ["We're", 'having', 'a party', 'on Friday'], ok: ["on Friday we're having a party"], x: ['making'], e: '*have a party*' },
  { ro: 'Vrei să aduc eu farfuriile?', w: ['Shall', 'I', 'bring', 'the plates'], x: ['to'], e: '*Shall I* + verb simplu.' },
  { ro: 'Ai putea să cumperi niște suc?', w: ['Could', 'you', 'buy', 'some', 'juice'], x: ['buying'], e: 'La o cerere politicoasă: *some*.' },
]);
mountWrite($('#scrieQ'), [
  ['Oferă-te: *The bag is heavy. – … I carry it for you?*', ['Shall', 'Shall I carry it for you?', 'Can', 'Could', 'Should'], 'Începe cu *Sh-*.'],
  ['Completează cu un cuvânt: *We\'re … a party tomorrow!*', ['having', "We're having a party tomorrow!", 'throwing'], 'De la *have*.'],
  ['Completează cu un cuvânt: *How many … are coming?* („invitați”)', ['guests', 'How many guests are coming?', 'people'], 'La plural.'],
]);
quest();
