"""Generează testele cu notă (assets/data/engleza/teste-u3.js). Rulare: python3 tools/teste/teste_eng_u3.py"""
from ist_common import scrie
en = lambda *o: [f"*{x}*" for x in o]
L = {"non-stop-traveller": "The non-stop traveller", "present-perfect": "Present perfect", "ever-never": "ever și never", "perfect-or-past": "Present perfect sau past simple", "transport": "Transport", "look-phrasal": "Expresii cu look", "suggestions": "Making suggestions", "journeys-to-school": "Journeys to school", "personal-profile": "Profilul"}
A = [
 ("present-perfect", "Completează: *Our team … the cup!*", en("have win", "has won", "has win", "is won"), 1, "*Our team has* + participiul *won*."),
 ("perfect-or-past", "Completează: *She … her keys two days ago.*", en("has lost", "lost", "has lose", "loses"), 1, "*ago* cere *past simple*."),
 ("ever-never", "Completează: *I've … been so happy in my life!*", en("ever", "never", "yet", "ago"), 1, "Niciodată până acum."),
 ("transport", "Completează: *We went there … car.*", en("with", "by", "on", "by the"), 1, "*by* + vehicul."),
 ("look-phrasal", "Completează: *He looks … his grandmother every weekend.*", en("after", "up", "out", "forward"), 0, "Are grijă de ea."),
 ("suggestions", "Completează: *How about … a snack?*", en("have", "having", "to have", "has"), 1, "*How about* + -ing."),
 ("present-perfect", "Care e participiul lui *go*, când persoana s-a întors?", en("went", "been", "goed", "going"), 1, "*She's been to Rome* = a fost și s-a întors."),
 ("journeys-to-school", "Completează: *It takes … half an hour.*", en("I", "me", "my", "to me"), 1, "*It takes me*."),
 ("perfect-or-past", "Care întrebare e corectă?", en("When have you seen it?", "When did you see it?", "When did you saw it?", "When you saw it?"), 1, "*When did you* + verb simplu."),
 ("suggestions", "Care replică acceptă o propunere?", en("I'd rather not.", "Sounds good to me!", "I'm not sure.", "Maybe another day."), 1, "Ești de acord."),
 ("transport", "Completează: *I … the bus, so I walked home.*", en("lost", "missed", "caught", "got on"), 1, "*miss* un autobuz."),
 ("personal-profile", "Completează: *I'm … years old.*", en("thirteen", "thirty-teen", "the thirteen", "of thirteen"), 0, "*I'm thirteen years old.*"),
]
B = [
 ("present-perfect", "*Has she arrived?* este corect.", True, "*Has* + *she* + participiu."),
 ("ever-never", "*I haven't never been there* este corect.", False, "Două negații. Corect: *I've never been there.*"),
 ("perfect-or-past", "*Yesterday* merge cu *past simple*.", True, "Spune când."),
 ("transport", "Se spune *get in the car*, dar *get on the bus*.", True, "În mașină te așezi direct."),
 ("look-phrasal", "*Look for* înseamnă „a avea grijă de”.", False, "Înseamnă „a căuta”."),
 ("suggestions", "După *Let's* vine *to*.", False, "*Let's go!*"),
 ("non-stop-traveller", "Laura Dekker a terminat ocolul lumii la 16 ani.", True, "După 518 zile."),
 ("journeys-to-school", "În Bangladesh, unele săli de clasă sunt pe bărci.", True, "Din 2002."),
 ("look-phrasal", "După *look forward to* se folosește forma cu *-ing*.", True, "*looking forward to seeing you*"),
 ("personal-profile", "*I have thirteen years* este corect.", False, "*I'm thirteen.*"),
]
C = [
 ("ever-never", "– Have you ___ slept in a tent? – Yes, I ___. But my sister has ___ tried it.", ["ever", "have", "never"], ["ever", "have", "never", "did", "yet"], "Întrebare, răspuns scurt, negație."),
 ("perfect-or-past", "I've ___ to London twice. The first time I ___ there in 2022, and I ___ the British Museum.", ["been", "went", "visited"], ["been", "went", "visited", "gone", "visit"], "Fără moment: *been*. *In 2022*: past simple."),
 ("transport", "We went to the airport ___ taxi, got out ___ the taxi and ran. In Rome, we explored the city ___ foot.", ["by", "of", "on"], ["by", "of", "on", "in", "with"], "*by taxi, get out of the taxi, on foot*."),
 ("suggestions", "– ___ we go to the beach? – I'd ___ stay here, it's too windy. – OK. What about ___ a game?", ["Shall", "rather", "playing"], ["Shall", "rather", "playing", "Let's", "play"], "*Shall we, I'd rather, What about* + -ing."),
 ("look-phrasal", "I'm looking ___ my dictionary, because I want to look ___ a word. Oh, look ___ the clock! We're late!", ["for", "up", "at"], ["for", "up", "at", "after", "like"], "A căuta, a căuta un cuvânt, a privi."),
]
D = [
 ("present-perfect", "Potrivește verbul cu participiul.", ["see", "break", "swim"], ["seen", "broken", "swum"], ["broken", "saw", "swum", "seen"], "Verbul", "Participiul", "*saw* e past simple.", "lr"),
 ("look-phrasal", "Potrivește verbul cu sensul lui.", ["look after", "look up", "look out"], ["a avea grijă de", "a căuta un cuvânt", "a fi atent"], ["a fi atent", "a semăna cu", "a avea grijă de", "a căuta un cuvânt"], "Verbul", "Sensul", "*look like* = a semăna cu.", "l"),
 ("perfect-or-past", "Leagă începutul de sfârșit.", ["Have you ever", "I saw a bear", "When did"], ["seen a bear?", "last summer.", "you see the bear?"], ["last summer.", "seen a bear?", "saw a bear?", "you see the bear?"], "Începutul", "Sfârșitul", "Participiu, moment, *did* + verb simplu.", "lr"),
 ("transport", "Potrivește cuvântul cu sensul lui.", ["a platform", "a delay", "a traffic jam"], ["un peron", "o întârziere", "un ambuteiaj"], ["un ambuteiaj", "un peron", "un pasager", "o întârziere"], "În engleză", "În română", "Un pasager: *a passenger*.", "l"),
 ("journeys-to-school", "Potrivește locul cu felul în care se face școala.", ["Zanskar", "the Australian outback", "Bangladesh"], ["a walk on ice", "lessons on air", "a boat with desks"], ["lessons on air", "a boat with desks", "a walk on ice", "a cable car"], "Locul", "Cum", "Gheață, radio, barcă.", "lr"),
]
E_ = [
 ("w", "present-perfect", "Scrie participiul lui *write*.", ["written"], "Cu doi *t*."),
 ("w", "ever-never", "Scrie în engleză, cu *never*: „N-am zburat niciodată.”", ["I've never flown.", "I have never flown."], "*fly, flew, flown*"),
 ("w", "perfect-or-past", "*I … (meet) her in 2021.*", ["met", "I met her in 2021."], "*in 2021* spune când."),
 ("w", "transport", "Completează cu un cuvânt: *My dad goes to work … foot.*", ["on", "My dad goes to work on foot."], "Pe jos nu e vehicul."),
 ("w", "look-phrasal", "Completează cu un cuvânt: *Where's my cap? I'm looking … it.*", ["for", "I'm looking for it."], "Îl caută."),
 ("w", "suggestions", "Transformă cu *How about*: *Let's go by train.* → *How about … by train?*", ["going", "How about going by train?"], "*How about* + -ing."),
 ("w", "present-perfect", "Fă propoziția negativă: *She has finished.*", ["She hasn't finished.", "She has not finished."], "*has* + *not*."),
 ("w", "journeys-to-school", "Întreabă pe cineva cum ajunge la școală: *How do you … to school?*", ["get", "go", "travel", "come", "How do you get to school?", "How do you go to school?"], "*get to school* = a ajunge la școală."),
]
scrie(3, "Travellers' tales", L, A, B, C, D, E_, materie="engleza", pre="en")
