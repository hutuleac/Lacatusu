"""Generează testele cu notă (assets/data/engleza/teste-u10.js). Rulare: python3 tools/teste/teste_eng_u10.py"""
from ist_common import scrie
en = lambda *o: [f"*{x}*" for x in o]
L = {"my-take-on-the-world": "A blog about worries", "future-continuous": "Future continuous", "about-to": "about to, off to, on the point of", "future-feelings": "Feelings about future events", "cheering-up": "Cheering someone up", "strange-laws": "Strange laws", "silver-lining": "Un final cu speranță"}
A = [
 ("future-continuous", "Completează: *At nine tomorrow, Dad … to work.*", en("will driving", "will be driving", "be driving", "will be drive"), 1, "*will be* + -ing."),
 ("future-continuous", "Care propoziție e corectă?", en("We'll be waiting for you.", "We'll waiting for you.", "We'll be wait for you.", "We be waiting for you."), 0, "Nu lipsește *be*, nici *-ing*."),
 ("about-to", "Completează: *Sit down, please. The show is about … begin.*", en("of", "to", "for", "at"), 1, "*about to* + verb."),
 ("about-to", "Completează: *She was on the point of … the door.*", en("open", "opening", "to open", "opened"), 1, "După *of*: -ing."),
 ("future-feelings", "Completează: *We look forward to … from you.*", en("hear", "hearing", "heard", "be hear"), 1, "*look forward to* + -ing."),
 ("future-feelings", "Completează: *I can't wait … home!*", en("going", "to go", "go", "for go"), 1, "*can't wait to* + verb."),
 ("cheering-up", "Completează: *You look upset. What's the …?*", en("matter", "sorry", "cheer", "mind"), 0, "Ce s-a întâmplat?"),
 ("cheering-up", "Ce spui când auzi o veste tristă?", en("I'm sorry to hear that.", "How exciting!", "I told you so.", "Good for you!"), 0, "Arăți că înțelegi."),
 ("strange-laws", "Completează: *It's against … to steal.*", en("law", "the law", "a law of", "laws the"), 1, "Cu *the*."),
 ("my-take-on-the-world", "Completează: *Don't worry … the weather.*", en("of", "about", "for to", "with"), 1, "*worry about*"),
 ("silver-lining", "Completează: *Suddenly he … a noise.*", en("heared", "heard", "hear", "hearing"), 1, "*hear, heard, heard*"),
 ("about-to", "Ce înseamnă *I'm off to the shops*?", ["Plec la cumpărături.", "Magazinele sunt închise.", "Nu-mi plac magazinele.", "Vin de la magazin."], 0, "*off to* + loc."),
]
B = [
 ("future-continuous", "Future continuous arată o acțiune în desfășurare la un moment din viitor.", True, "*This time tomorrow I'll be flying.*"),
 ("future-continuous", "*He'll be plays tennis* este corect.", False, "*He'll be playing tennis.*"),
 ("about-to", "*About to* se folosește pentru ceva care urmează imediat.", True, "Câteva clipe."),
 ("future-feelings", "*Nervous* înseamnă furios.", False, "Înseamnă emoționat. Furios: *angry*."),
 ("future-feelings", "După *look forward to* vine -ing sau un substantiv.", True, "*to seeing you, to the trip*"),
 ("cheering-up", "*Never mind* înseamnă „nu uita niciodată”.", False, "Înseamnă „nu-i nimic”."),
 ("strange-laws", "O lege britanică interzice să mori în Parlament.", False, "E un mit."),
 ("strange-laws", "În Elveția, un cobai trebuie să aibă companie.", True, "Altfel suferă."),
 ("my-take-on-the-world", "*Ask for help* înseamnă a cere ajutor.", True, "Cu *for*."),
 ("silver-lining", "*Every cloud has a silver lining* e o expresie optimistă.", True, "Și în necaz e ceva bun."),
]
C = [
 ("future-continuous", "This time tomorrow I'll ___ sitting on a plane. My sister will be ___ next to me, and Mum ___ be reading, because she's staying at home.", ["be", "sleeping", "won't"], ["be", "sleeping", "won't", "being", "sleep"], "*will be* + -ing; negativ, *won't*."),
 ("future-feelings", "Our trip is on Friday! I can't ___ to see the sea. Leo is a bit nervous ___ the boat, but he's looking ___ to the food.", ["wait", "about", "forward"], ["wait", "about", "forward", "of", "waiting"], "Trei expresii despre viitor."),
 ("cheering-up", "– What's the ___? – My cat is ill. – Oh, I'm ___ to hear that. ___ don't we make her a soft bed?", ["matter", "sorry", "Why"], ["matter", "sorry", "Why", "mind", "How"], "Întrebi, înțelegi, propui."),
 ("about-to", "I'm just about ___ leave, Mum! I'm ___ to the library, and then I'm meeting Ana. She was on the point ___ going without me!", ["to", "off", "of"], ["to", "off", "of", "at", "for"], "Trei expresii pentru plecare."),
 ("strange-laws", "In Singapore, it's ___ the law to sell normal gum. You ___ keep one guinea pig alone in Switzerland. But the law about dying in Parliament is a ___.", ["against", "mustn't", "myth"], ["against", "mustn't", "myth", "again", "must"], "Două legi reale și un mit."),
]
D = [
 ("future-feelings", "Potrivește cuvântul cu sensul lui.", ["confident", "disappointed", "hopeful"], ["încrezător", "dezamăgit", "plin de speranță"], ["dezamăgit", "plin de speranță", "furios", "încrezător"], "În engleză", "În română", "Furios: *angry*.", "l"),
 ("cheering-up", "Potrivește expresia cu sensul ei.", ["Cheer up!", "Never mind.", "You can count on me."], ["Înveselește-te!", "Nu-i nimic.", "Te poți baza pe mine."], ["Nu-i nimic.", "Te poți baza pe mine.", "Numără până la trei.", "Înveselește-te!"], "Expresia", "Sensul", "*count on* = a se baza pe.", "l"),
 ("future-continuous", "Potrivește locul de mâine cu acțiunea.", ["At the pool", "In the library", "In the kitchen"], ["I'll be swimming.", "I'll be reading.", "I'll be cooking."], ["I'll be reading.", "I'll be cooking.", "I'll be swimming.", "I'll be flying."], "Locul", "Acțiunea", "Ce faci de obicei acolo?", "lr"),
 ("about-to", "Leagă începutul de sfârșit.", ["She's about", "He's on the point", "We're off"], ["to sneeze.", "of giving up.", "to the seaside."], ["of giving up.", "to the seaside.", "to sneeze.", "at the seaside."], "Începutul", "Sfârșitul", "*about to* + verb, *off to* + loc.", "lr"),
 ("strange-laws", "Potrivește cuvântul cu sensul lui.", ["lonely", "stolen", "a guinea pig"], ["singur și trist", "furat", "un cobai"], ["furat", "un cobai", "un porc", "singur și trist"], "În engleză", "În română", "Un porc: *a pig*.", "l"),
]
E_ = [
 ("w", "future-continuous", "*At ten tomorrow, I'll be … (write) a test.*", ["writing", "At ten tomorrow, I'll be writing a test."], "Fără *e*, un singur *t*."),
 ("w", "future-continuous", "Completează cu un cuvânt: *Will you … using your bike this afternoon?*", ["be", "Will you be using your bike this afternoon?"], "*Will … be* + -ing."),
 ("w", "about-to", "Completează cu un cuvânt: *Hurry up! The shop is … to close.*", ["about", "going", "The shop is about to close.", "The shop is going to close."], "Gata-gata."),
 ("w", "future-feelings", "*I'm looking forward to … (meet) your family.*", ["meeting", "I'm looking forward to meeting your family."], "-ing."),
 ("w", "cheering-up", "Completează cu un cuvânt: *I'm … to hear that.* (veste tristă)", ["sorry", "I'm sorry to hear that."], "Îmi pare rău."),
 ("w", "my-take-on-the-world", "Completează cu un cuvânt: *She's worried … her exam.*", ["about", "She's worried about her exam."], "Prepoziția de la *worry*."),
 ("w", "silver-lining", "Pune verbul *run* la past simple: *The dog … to him.*", ["ran", "The dog ran to him."], "Verb neregulat."),
 ("w", "strange-laws", "Completează cu un cuvânt: *It's … the law to drive without a licence.*", ["against", "It's against the law to drive without a licence."], "Ilegal."),
]
scrie(10, "Always look on the bright side", L, A, B, C, D, E_, materie="engleza", pre="en")
