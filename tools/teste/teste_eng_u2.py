"""Generează testele cu notă (assets/data/engleza/teste-u2.js). Rulare: python3 tools/teste/teste_eng_u2.py"""
from ist_common import scrie
en = lambda *o: [f"*{x}*" for x in o]
L = {"never-give-up": "Never give up", "past-continuous": "Past continuous", "past-simple-continuous": "when și while", "sports": "Sports and sports verbs", "sequence-adverbs": "Adverbs of sequence", "talking-about-feelings": "Talking about feelings", "olympic-games": "The Olympic Games", "sports-article": "Articolul"}
A = [
 ("past-continuous", "Completează: *My parents … TV at nine.*", en("was watching", "were watching", "were watch", "is watching"), 1, "*My parents* = *they*."),
 ("past-simple-continuous", "Completează: *I was running when I … .*", en("fall", "fell", "was falling", "falls"), 1, "Acțiunea scurtă: past simple."),
 ("sports", "Completează: *We … cycling last weekend.*", en("did", "played", "went", "made"), 2, "*go cycling*, la trecut."),
 ("talking-about-feelings", "Completează: *I'm … about the holiday!*", en("exciting", "excited", "excite", "excitement"), 1, "Tu simți: -ed."),
 ("sequence-adverbs", "Completează: *We waited for hours. …, the bus came.*", en("At first", "Finally", "First", "Meanwhile we"), 1, "„În cele din urmă”."),
 ("past-continuous", "Completează: *… you sleeping when I called?*", en("Was", "Did", "Were", "Are"), 2, "*you* cere *were*."),
 ("olympic-games", "Completează: *The first modern Games took … in Athens.*", en("part", "place", "care", "time"), 1, "*take place* = a avea loc."),
 ("never-give-up", "*He never gave up* înseamnă că:", ["n-a renunțat niciodată", "a renunțat imediat", "n-a dat nimic", "s-a trezit târziu"], 0, "*give up* = a renunța."),
 ("sports", "Completează: *Our team … the match 2–0. We're so happy!*", en("beat", "won", "lost", "drew"), 1, "*win a match*; *beat* cere adversarul."),
 ("past-simple-continuous", "Care e corect?", en("While I was eating, the phone rang.", "While I ate, the phone was ringing once.", "While the phone rang, I was eat.", "When I was eat, the phone rang."), 0, "*while* + acțiunea lungă."),
 ("sports-article", "Ce timp duce povestea înainte într-un articol?", en("past simple", "present simple", "present perfect", "will"), 0, "*She jumped, threw and scored.*"),
 ("talking-about-feelings", "Ce spui la o veste proastă?", en("How exciting!", "I'm sorry to hear that.", "Well done!", "Good luck!"), 1, "Arăți compasiune."),
]
B = [
 ("past-continuous", "*We were having lunch at one* este corect.", True, "*we were* + -ing."),
 ("past-simple-continuous", "*When* stă de obicei lângă acțiunea scurtă.", True, "*when the phone rang*"),
 ("sports", "Se spune *go to swimming*.", False, "*go swimming*, fără *to*."),
 ("sequence-adverbs", "*Suddenly* înseamnă „în fiecare zi”.", False, "Înseamnă „deodată”."),
 ("talking-about-feelings", "*Nervous* înseamnă în primul rând „furios”.", False, "Înseamnă „cu emoții”. Furios: *angry*."),
 ("olympic-games", "Primele Jocuri Paralimpice au avut loc la Roma, în 1960.", True, "Cam 400 de sportivi."),
 ("never-give-up", "*Win* și *beat* se folosesc la fel.", False, "*win a match*, *beat a team*."),
 ("past-continuous", "*She was swiming* este scris corect.", False, "*swimming*, cu doi *m*."),
 ("sports-article", "*Last Friday* spune cititorului când a avut loc meciul.", True, "„Vinerea trecută”."),
 ("past-simple-continuous", "*I got up, was having breakfast and left* e forma potrivită pentru fapte pe rând.", False, "*I got up, had breakfast and left.*"),
]
C = [
 ("past-simple-continuous", "Yesterday I ___ walking in the park when I ___ a strange noise. Two boys ___ playing drums behind a tree!", ["was", "heard", "were"], ["was", "were", "heard", "hear", "are"], "*I was*, acțiunea scurtă *heard*, *boys were*."),
 ("sports", "My sister ___ judo and I ___ running. On Sundays we both ___ tennis.", ["does", "go", "play"], ["does", "go", "play", "do", "goes"], "*do judo, go running, play tennis*."),
 ("sequence-adverbs", "At ___ the sea was calm. Then the wind started. ___, a big wave hit the boat! In the ___, nobody was hurt.", ["first", "Suddenly", "end"], ["first", "Suddenly", "end", "last", "After"], "La început, deodată, până la urmă."),
 ("talking-about-feelings", "– How do you ___? – I'm a bit ___: the final is tomorrow. – Don't worry. We're all proud ___ you.", ["feel", "nervous", "of"], ["feel", "nervous", "of", "boring", "with"], "Întrebarea, emoția, prepoziția."),
 ("olympic-games", "Athletes from 14 countries took ___ in the Games in 1896. Women weren't ___ to compete. Today the Games ___ a lot of money.", ["part", "allowed", "cost"], ["part", "place", "allowed", "cost", "costs"], "*take part, allowed to, the Games cost*."),
]
D = [
 ("talking-about-feelings", "Potrivește emoția cu sensul ei.", ["proud", "nervous", "disappointed"], ["mândru", "cu emoții", "dezamăgit"], ["dezamăgit", "mândru", "nervos, furios", "cu emoții"], "În engleză", "În română", "Atenție la *nervous*.", "l"),
 ("sports", "Potrivește verbul cu sportul.", ["play", "go", "do"], ["basketball", "skating", "athletics"], ["athletics", "basketball", "skating", "a goal"], "Verbul", "Sportul", "Joc, -ing, restul.", "lr"),
 ("sequence-adverbs", "Potrivește expresia cu sensul ei.", ["At first", "After that", "In the end"], ["la început", "după aceea", "până la urmă"], ["până la urmă", "la început", "între timp", "după aceea"], "Expresia", "Sensul", "*Meanwhile* = între timp.", "l"),
 ("past-simple-continuous", "Potrivește începutul cu sfârșitul.", ["I was brushing my teeth", "We were waiting at the station", "She was cutting the bread"], ["when the toothbrush broke.", "when the train came.", "when she cut her finger."], ["when the train came.", "when she cut her finger.", "when it is five o'clock.", "when the toothbrush broke."], "Începutul", "Sfârșitul", "Leagă după sens.", "lr"),
 ("never-give-up", "Potrivește verbul cu forma de past simple.", ["win", "feel", "run"], ["won", "felt", "ran"], ["felt", "ran", "winned", "won"], "Verbul", "Past simple", "Toate trei sunt neregulate.", "lr"),
]
E_ = [
 ("w", "past-continuous", "Scrie în engleză: „Dormeam.” Începe cu *I*.", ["I was sleeping."], "*I was* + -ing."),
 ("w", "past-simple-continuous", "Pune verbul *cook* la forma potrivită: *Dad … when I came home.*", ["was cooking", "Dad was cooking when I came home."], "Era în desfășurare."),
 ("w", "sports", "Completează cu *play*, *go* sau *do*: *I want to … karate.*", ["do", "I want to do karate."], "Artă marțială."),
 ("w", "talking-about-feelings", "*interested* sau *interesting*? *It's a very … book.*", ["interesting", "It's a very interesting book."], "Cartea provoacă interesul."),
 ("w", "sequence-adverbs", "Scrie într-un cuvânt, în engleză: „deodată”.", ["suddenly", "all of a sudden"], "Cu *-ly* la sfârșit."),
 ("w", "past-continuous", "Fă propoziția negativă: *They were listening.*", ["They weren't listening.", "They were not listening."], "*were* + *not*."),
 ("w", "never-give-up", "Completează cu un cuvânt: *Don't give …! You can do it.*", ["up", "Don't give up! You can do it."], "„Nu renunța!”"),
 ("w", "past-simple-continuous", "Pune verbul *find* la forma potrivită: *While I was cleaning, I … an old photo.*", ["found", "While I was cleaning, I found an old photo."], "Acțiunea scurtă: past simple."),
]
scrie(2, "Sporting moments", L, A, B, C, D, E_, materie="engleza", pre="en")
