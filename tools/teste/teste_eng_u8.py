"""Generează testele cu notă (assets/data/engleza/teste-u8.js). Rulare: python3 tools/teste/teste_eng_u8.py"""
from ist_common import scrie
en = lambda *o: [f"*{x}*" for x in o]
L = {"hot-topic": "A hot topic", "may-might-could": "may, might, could", "unless": "unless", "environment": "The environment", "energy-verbs": "Verbs for energy issues", "surprise-enthusiasm": "Surprise and enthusiasm", "before-its-too-late": "Before it's too late", "magazine-article": "Articolul"}
A = [
 ("may-might-could", "Completează: *I don't know where Ion is. He … be in the garden.*", en("is", "might", "will to", "can to"), 1, "Nu ești sigur."),
 ("may-might-could", "Care propoziție e corectă?", en("She might knows.", "She might know.", "She might to know.", "She mights know."), 1, "Verb simplu."),
 ("unless", "Completează: *You won't get better … you rest.*", en("if", "unless", "because", "so"), 1, "Fără odihnă, nu."),
 ("unless", "Completează: *Unless he …, he'll fail.*", en("doesn't study", "studies", "will study", "study"), 1, "Prezent, afirmativ, la *he*."),
 ("environment", "Cum spui „o sticlă din sticlă”?", en("a bottle of glasses", "a glass bottle", "a bottle glass", "a glassy of bottle"), 1, "Materialul înainte."),
 ("energy-verbs", "Completează: *The TV is on, but nobody's watching. Turn … !*", en("off it", "it off", "it up", "on it"), 1, "Pronumele la mijloc."),
 ("surprise-enthusiasm", "Completează: *… wonderful present!*", en("How", "What a", "What", "How a"), 1, "*present*: singular."),
 ("before-its-too-late", "Ce înseamnă *endangered*?", ["în pericol de dispariție", "periculos", "dispărut", "domestic"], 0, "Periculos: *dangerous*."),
 ("hot-topic", "Completează: *Don't … food!*", en("waste", "rubbish", "litter", "weigh"), 0, "*waste* = a risipi."),
 ("environment", "Care acțiune înseamnă *reduce*?", en("You use less paper.", "You put cans in the recycling bin.", "You wash an old jar and use it again.", "You throw paper away."), 0, "Folosești mai puțin."),
 ("magazine-article", "Ce pui la începutul unui articol?", ["o întrebare care prinde cititorul", "toate soluțiile", "scuze", "nota"], 0, "Apoi vine problema."),
 ("energy-verbs", "Completează: *I'll … my phone tonight. The battery is low.*", en("save", "charge", "turn up", "waste"), 1, "A încărca."),
]
B = [
 ("may-might-could", "*Might not* înseamnă „s-ar putea să nu”.", True, "*She might not come.*"),
 ("unless", "*Unless* înseamnă „până când”.", False, "Înseamnă „dacă nu”. Până când: *until*."),
 ("energy-verbs", "*Turn down* înseamnă a da mai încet.", True, "Sunetul, lumina, căldura."),
 ("surprise-enthusiasm", "*How exciting!* este corect.", True, "*How* + adjectiv."),
 ("environment", "*Litter* înseamnă litru.", False, "Gunoi aruncat pe jos. Litru: *a litre*."),
 ("before-its-too-late", "Oryxul arab a dispărut din libertate în 1972 și a fost readus.", True, "În Oman, zece ani mai târziu."),
 ("hot-topic", "*To throw away* înseamnă a arunca la gunoi.", True, "*throw* singur = a arunca o minge."),
 ("may-might-could", "*Maybe* stă de obicei la mijlocul propoziției, ca verb.", False, "Stă la început. Verbul e *may be*."),
 ("magazine-article", "Două-trei soluții explicate conving mai bine decât o listă de douăzeci.", True, "Puține și clare."),
 ("surprise-enthusiasm", "*What beautiful day!* este corect.", False, "*What a beautiful day!*"),
]
C = [
 ("may-might-could", "– Where's Mia? – I'm not sure. She ___ be at the library. – ___ she's at home. – No, she ___ be at home: her bike is here.", ["might", "Maybe", "can't"], ["might", "Maybe", "can't", "May be", "will to"], "Posibil, poate, imposibil."),
 ("unless", "We'll have a picnic ___ it rains. ___ it's too hot, we'll sit under a tree. We won't go home ___ six.", ["unless", "If", "until"], ["unless", "If", "until", "because", "during"], "Decât dacă, dacă, până la."),
 ("energy-verbs", "It's dark, so turn ___ the light. Great! Now ___ in the lamp too. And don't forget: we want to ___ energy, not waste it.", ["on", "plug", "save"], ["on", "plug", "save", "open", "charge"], "*turn on, plug in, save energy*."),
 ("surprise-enthusiasm", "– We're getting a puppy! – ___ way! ___ exciting! – And his name is Biscuit. – What ___ funny name!", ["No", "How", "a"], ["No", "How", "a", "an", "What"], "*No way! How exciting! What a…!*"),
 ("environment", "Before you throw something ___, think: can you ___ it? If not, put it in the recycling ___.", ["away", "reuse", "bin"], ["away", "reuse", "bin", "litter", "off"], "*throw away, reuse, a bin*."),
]
D = [
 ("environment", "Potrivește cuvântul cu sensul lui.", ["a forest", "a drought", "a flood"], ["o pădure", "o secetă", "o inundație"], ["o secetă", "o inundație", "o pădure", "un deșert"], "În engleză", "În română", "Deșert: *a desert*.", "l"),
 ("energy-verbs", "Potrivește verbul cu sensul lui.", ["turn up", "unplug", "charge"], ["a da mai tare", "a scoate din priză", "a încărca"], ["a încărca", "a da mai tare", "a stinge", "a scoate din priză"], "Verbul", "Sensul", "A stinge: *turn off*.", "l"),
 ("unless", "Leagă cele două jumătăți.", ["The baby will cry", "We'll be late", "The milk will go bad"], ["unless you give her the toy.", "unless we take a taxi.", "unless you put it in the fridge."], ["unless we take a taxi.", "unless you put it in the fridge.", "unless you give her the toy.", "unless it was Monday."], "Începutul", "Sfârșitul", "Ce rezolvă problema?", "lr"),
 ("surprise-enthusiasm", "Potrivește începutul cu restul.", ["What a", "What", "How"], ["clever girl!", "beautiful eyes!", "strange!"], ["beautiful eyes!", "strange!", "clever girl!", "it is!"], "Începutul", "Restul", "Singular, plural, doar adjectiv.", "lr"),
 ("before-its-too-late", "Potrivește cuvântul cu sensul lui.", ["extinct", "in the wild", "huge"], ["dispărut", "în sălbăticie", "uriaș"], ["în sălbăticie", "uriaș", "sălbatic și rău", "dispărut"], "În engleză", "În română", "*in the wild* = liber, în natură.", "l"),
]
E_ = [
 ("w", "may-might-could", "Spune cu *might*: *Maybe they are lost.*", ["They might be lost."], "*are* devine *be*."),
 ("w", "unless", "Rescrie cu *unless*: *If we don't leave now, we'll be late.*", ["Unless we leave now, we'll be late.", "Unless we leave now, we will be late.", "We'll be late unless we leave now."], "*don't* dispare."),
 ("w", "energy-verbs", "Înlocuiește *the lights* cu *them*: *Turn off the lights.*", ["Turn them off."], "Pronumele la mijloc."),
 ("w", "surprise-enthusiasm", "Completează cu două cuvinte: *… … funny story!*", ["What a", "What a funny story!"], "*story*: singular."),
 ("w", "environment", "Completează cu un cuvânt: *Don't put glass in this bin. We can … it.* (devine sticlă nouă)", ["recycle", "We can recycle it."], "Al treilea *re-*."),
 ("w", "hot-topic", "Pune verbul *throw* la past simple: *I … it away yesterday.*", ["threw", "I threw it away yesterday."], "Verb neregulat."),
 ("w", "before-its-too-late", "Superlativul lui *heavy*: *It's the … animal in the zoo.*", ["heaviest", "It's the heaviest animal in the zoo."], "*y* devine *i*."),
 ("w", "may-might-could", "Corectează: *It might snows.* Scrie propoziția corectă.", ["It might snow."], "Verb simplu."),
]
scrie(8, "Making a difference", L, A, B, C, D, E_, materie="engleza", pre="en")
