"""Generează testele cu notă (assets/data/engleza/teste-u1.js). Rulare: python3 tools/teste/teste_eng_u1.py"""
from ist_common import scrie
en = lambda *o: [f"*{x}*" for x in o]
L = {"inventions": "Inventions for lazy days", "have-to": "have to", "should-must": "should, must, mustn't", "gadgets": "Gadgets and housework", "like-expressions": "Expressions with like", "asking-clarification": "Asking for clarification", "inventions-culture": "Inventions that changed the world", "housework-paragraph": "Paragraful"}
A = [
 ("have-to", "Completează: *My sister … get up at six every day.*", en("have to", "has to", "must to", "having to"), 1, "*My sister* = *she*."),
 ("should-must", "Completează: *You … feed the animals. It's not allowed.*", en("mustn't", "don't have to", "must", "should"), 0, "*not allowed* = interzis."),
 ("gadgets", "Completează: *It's your turn to … the shopping.*", en("make", "do", "set", "take"), 1, "*do the shopping*."),
 ("like-expressions", "Completează: *What … the food like in Italy?*", en("does", "is", "has", "do"), 1, "*What is … like?* = Cum e?"),
 ("asking-clarification", "Nu știi ce înseamnă *burs*. Ce întrebi?", en("What means burs?", "What does burs mean?", "What is burs mean?", "What do burs like?"), 1, "*What does … mean?*"),
 ("have-to", "*We don't have to hurry* înseamnă:", ["„E interzis să ne grăbim.”", "„Nu e nevoie să ne grăbim.”", "„Trebuie să ne grăbim.”", "„Nu ne-am grăbit.”"], 1, "Avem timp."),
 ("inventions-culture", "Completează: *The patent is … 1827.*", en("on", "from", "at", "since"), 1, "*from 1827* = din 1827."),
 ("housework-paragraph", "Completează: *I was tired, … I went to bed.*", en("because", "so", "but", "or"), 1, "Urmarea oboselii."),
 ("gadgets", "Ce aparat fierbe apa pentru ceai?", en("a kettle", "a fridge", "an iron", "a hairdryer"), 0, "*Put the kettle on.*"),
 ("should-must", "Care propoziție e un sfat?", en("You must stop.", "You should eat more fruit.", "You mustn't smoke here.", "You have to pay."), 1, "*should* = o idee bună."),
 ("inventions", "Completează: *She decided … a machine.*", en("build", "to build", "building", "built"), 1, "*decide* + *to* + verb."),
 ("like-expressions", "Completează: *I … like a glass of water, please.*", en("would", "do", "am", "look"), 0, "*I would like* = aș vrea."),
]
B = [
 ("have-to", "*Does he have to work today?* este corect.", True, "*does* + *have to*."),
 ("should-must", "*He musts go* este corect.", False, "*must* nu primește -s: *He must go.*"),
 ("gadgets", "*A dishwasher* spală haine.", False, "Spală vase. Hainele: *a washing machine*."),
 ("like-expressions", "*What does he look like?* întreabă despre înfățișare.", True, "*look* = a arăta."),
 ("asking-clarification", "*Could you say that again?* cere cuiva să repete.", True, "*say again* = a repeta."),
 ("inventions", "*To discover* și *to invent* înseamnă același lucru.", False, "Descoperi ce exista; inventezi ceva nou."),
 ("should-must", "*You don't have to come* înseamnă „n-ai voie să vii”.", False, "Înseamnă „nu e nevoie să vii”."),
 ("housework-paragraph", "*Because* introduce un motiv.", True, "„Pentru că”."),
 ("gadgets", "Se spune *make the bed*.", True, "Nu *do the bed*."),
 ("have-to", "La trecut, *have to* devine *had to*.", True, "*Yesterday I had to walk.*"),
]
C = [
 ("have-to", "Ana ___ to wear a uniform, but her cousins ___ have to. ___ you have to wear one?", ["has", "don't", "Do"], ["has", "have", "don't", "doesn't", "Do"], "*Ana has*, *cousins don't*, *Do you…?*"),
 ("should-must", "In the museum you ___ buy a ticket, because it isn't free. You ___ touch the paintings: it's forbidden. If you like art, you ___ see the first room, it's beautiful.", ["must", "mustn't", "should"], ["must", "mustn't", "should", "don't have to", "shouldn't"], "Obligatoriu, interzis, sfat."),
 ("gadgets", "Every Saturday I ___ the ironing and Dad ___ a cake. Then we ___ the table for lunch.", ["do", "makes", "set"], ["do", "makes", "set", "make", "does"], "*do the ironing, make a cake, set the table*."),
 ("housework-paragraph", "I don't mind cooking, ___ I hate washing up. We have a dishwasher, ___ it isn't a big problem. I love it ___ it saves time.", ["but", "so", "because"], ["but", "so", "because", "or", "than"], "Contrast, urmare, motiv."),
 ("like-expressions", "– What's your new teacher ___? – She's great! – And what does she ___ like? – She's tall. – I'd like ___ meet her.", ["like", "look", "to"], ["like", "look", "to", "looks", "as"], "*What's … like? look like, I'd like to*."),
]
D = [
 ("should-must", "Potrivește cuvântul cu mesajul.", ["should", "mustn't", "don't have to"], ["sfat", "interzis", "nu e nevoie"], ["interzis", "nu e nevoie", "sfat", "obligatoriu"], "Cuvântul", "Mesajul", "*must* ar fi „obligatoriu”.", "l"),
 ("gadgets", "Potrivește aparatul cu ce face.", ["a hairdryer", "a tin opener", "a vacuum cleaner"], ["usucă părul", "deschide conserve", "aspiră praful"], ["aspiră praful", "usucă părul", "calcă haine", "deschide conserve"], "Aparatul", "Ce face", "Verbul din nume îți spune.", "l"),
 ("asking-clarification", "Potrivește fraza cu ce ceri.", ["Could you speak up?", "Could you repeat that?", "How do you spell it?"], ["să vorbească mai tare", "să repete", "să spună literele"], ["să repete", "să spună literele", "să vorbească mai tare", "să tacă"], "Fraza", "Ce ceri", "*up* = mai tare, *spell* = literă cu literă.", "l"),
 ("like-expressions", "Potrivește întrebarea cu răspunsul.", ["What's he like?", "What does he look like?", "What does he like?"], ["He's very kind.", "He's tall and thin.", "Football and pizza."], ["He's tall and thin.", "Football and pizza.", "He's very kind.", "At five o'clock."], "Întrebarea", "Răspunsul", "Caracter, înfățișare, preferințe.", "lr"),
 ("inventions-culture", "Potrivește invenția cu anul.", ["a fountain pen", "Velcro", "sticky notes"], ["1827", "1941", "1974"], ["1941", "1974", "1893", "1827"], "Invenția", "Anul", "1893 e târgul din Chicago, unde a apărut mașina de spălat vase.", "l"),
]
E_ = [
 ("w", "have-to", "Scrie în engleză: „Trebuie să plec.” Folosește *have to* și *go* sau *leave*.", ["I have to go.", "I have to leave.", "I've to go."], "*I have to* + verbul simplu."),
 ("w", "should-must", "Corectează: *She should to rest.* Scrie propoziția corectă.", ["She should rest."], "După *should* nu pui *to*."),
 ("w", "gadgets", "Completează cu *do* sau *make*: *I have to … my homework.*", ["do", "I have to do my homework."], "Ca *do the ironing*."),
 ("w", "like-expressions", "Întreabă cum e vremea: *… the weather like?* (două cuvinte sau forma scurtă)", ["What is", "What's", "What is the weather like?", "What's the weather like?"], "Întrebarea nu începe cu *How*."),
 ("w", "have-to", "Fă întrebarea: *He has to pay.* → *… he … pay?* Scrie toată întrebarea.", ["Does he have to pay?"], "-s trece la *does*."),
 ("w", "asking-clarification", "Completează cu un cuvânt: *What does this word …?*", ["mean", "What does this word mean?"], "„Ce înseamnă?”"),
 ("w", "should-must", "Completează cu *mustn't* sau *don't have to*: *Tomorrow is Sunday. You … get up early.*", ["don't have to", "You don't have to get up early."], "Nu e nevoie."),
 ("w", "housework-paragraph", "Completează cu un cuvânt: *I like my room … it is quiet.* (motivul)", ["because", "I like my room because it is quiet."], "„Pentru că”."),
]
scrie(1, "The easy life", L, A, B, C, D, E_, materie="engleza", pre="en")
