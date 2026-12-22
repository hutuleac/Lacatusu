import { $, lesson, layers, lay, ln, tx, box, mountCards, mountSort, mountDialog, mountWrite } from './kit.js';
const quest = lesson('it-terms');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e';
const sus = (x, y0, y1, c) => { const d = Math.sign(y1 - y0) * 14; return ln([x, y0], [x, y1], c, 6) + ln([x - 12, y1 - d], [x, y1], c, 6) + ln([x + 12, y1 - d], [x, y1], c, 6); };

layers('hero',
  `<g fill="#a9b4c9"><circle cx="170" cy="92" r="26"/><circle cx="206" cy="80" r="32"/><circle cx="240" cy="94" r="24"/><rect x="150" y="92" width="110" height="28" rx="14"/></g>` + tx(204, 106, 'internet', '#0b1020', 17) +
  `<rect x="164" y="196" width="78" height="98" rx="12" fill="#0e1530" stroke="#a9b4c9" stroke-width="4"/>` +
  lay(0, `<rect x="180" y="222" width="46" height="36" rx="5" fill="${Y}"/>`) +
  lay(1, sus(130, 236, 104, V) + tx(70, 176, 'upload', V, 19)) + lay(2, sus(276, 104, 236, B) + tx(342, 176, 'download', B, 19)) +
  lay(3, `<rect x="168" y="200" width="70" height="90" rx="9" fill="${R}"/>` + ln([190, 232], [216, 258], '#0b1020', 6) + ln([216, 232], [190, 258], '#0b1020', 6) + tx(312, 276, 'It has frozen!', R, 17)),
  [['O poză pe telefon', Y], ['Urcă pe internet', V], ['Coboară la tine', B], ['Telefonul s-a blocat', R]],
  [['A photo', 'Poza e pe telefonul tău.'], ['upload', 'Up = în sus. Fișierul pleacă de la tine spre internet.'], ['download', 'Down = în jos. Fișierul vine de pe internet la tine.'], ['freeze', 'Ecranul nu mai răspunde: My phone has frozen!']]);

mountCards($('#carti'), [
  ['to upload', 'a încărca pe internet', '*I uploaded the photo.*'], ['to download', 'a descărca de pe internet', '*Download the file.*'], ['to delete', 'a șterge', '*Delete old messages.*'], ['to install', 'a instala', '*Install the program.* Pentru calculator se scrie *program*, nu *programme*.'],
  ['to key in a password', 'a tasta o parolă', 'Se spune și *type in a password*.'], ['to save a file', 'a salva un fișier', '*Save it before you close it.*'], ['an app', 'o aplicație', 'De la *application*.'], ['an account', 'un cont', '*Create an account.*'], ['a screen', 'un ecran', '*a phone screen*'], ['an update', 'o actualizare', '*Install the update.*'],
]);
mountSort($('#sort'), {
  bins: [['u', 'upload'], ['d', 'download']],
  items: [['put your holiday photos on the class website', 'u', 'Pozele pleacă de la tine.'], ['send a video from your phone to an online channel', 'u', 'Filmul pleacă de la tine.'], ['add your homework to the online classroom', 'u', 'Tema pleacă de la tine.'], ['get a new game from the app store', 'd', 'Jocul vine la tine.'], ['save a song from the internet on your laptop', 'd', 'Melodia vine la tine.'], ['get a PDF from the school website', 'd', 'Fișierul vine la tine.']],
});
mountCards($('#carti2'), [
  ['The program freezes.', 'Programul se blochează, nimic nu se mai mișcă.', '*freeze, froze, frozen*'], ['The app crashes.', 'Aplicația se închide brusc, singură.', '*crash* înseamnă și „accident”.'], ['The screen goes blank.', 'Ecranul rămâne gol.', '*blank* = gol, fără nimic scris.'], ['I get an error message.', 'Îmi apare un mesaj de eroare.', '/ˈerə/'], ['The battery is flat.', 'Bateria e descărcată.', 'Se spune și *dead*.'], ['I lost my work.', 'Mi-am pierdut ce lucrasem.', 'Se întâmplă când nu salvezi.'],
], 6);
mountDialog($('#chat'), [
  { who: 'Ruby', says: 'Hi! What’s the problem?', opts: [['My laptop has frozen. Nothing moves.', true, 'Spui exact ce vezi.'], ['My laptop is very cold.', false, 'Ruby ar crede că laptopul e rece. *freeze* se folosește ca verb: *It has frozen.*'], ['Yes, I have a laptop.', false, 'Nu răspunde la întrebare.']] },
  { who: 'Ruby', says: 'When did it start?', opts: [['When I installed a new program.', true, 'La trecut: *installed*.'], ['When I install a new program tomorrow.', false, 'Ruby întreabă despre trecut.'], ['For two hours.', false, '*When* cere un moment, nu o durată.']] },
  { who: 'Ruby', says: 'Did you save your work?', opts: [['Yes, I saved it five minutes ago.', true, 'Răspuns la past simple, cu *ago*.'], ['Yes, I downloaded it from myself.', false, 'A salva un fișier: *to save*.'], ['Yes, I crashed it.', false, '*crash* = a se strica brusc, nu a salva.']] },
  { who: 'Ruby', says: 'Great. Turn the laptop off, then turn it on again.', opts: [['It works! I just need to key in my password.', true, '*key in* = a tasta.'], ['It works! I just need to upload my password.', false, 'Parola nu se încarcă pe internet, se tastează.'], ['It works! I just need to post my password.', false, 'Parola nu se publică niciodată.']] },
  { who: 'Ruby', says: 'Perfect. And don’t tell me what it is!' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie opusul lui *upload*.', ['download', 'to download'], 'De pe internet, în jos, la tine.'],
  ['„S-a blocat”, la past simple: *My phone … yesterday.* (*freeze*)', ['froze', 'My phone froze yesterday'], 'Verb neregulat: *freeze, …, frozen*.'],
  ['„Ecranul”: *The … went blank.*', ['screen', 'The screen went blank'], 'Îl au și telefonul, și televizorul.'],
  ['„Parola”: *Never tell anyone your ….*', ['password', 'Never tell anyone your password'], 'Se scrie într-un singur cuvânt.'],
]);
quest();
