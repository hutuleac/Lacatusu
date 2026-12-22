"""Generează testele cu notă (assets/data/engleza/teste-u6.js). Rulare: python3 tools/teste/teste_eng_u6.py"""
from ist_common import scrie
en = lambda *o: [f"*{x}*" for x in o]
L = {"singer-songwriter": "The young singer-songwriter", "perfect-continuous": "Present perfect continuous", "perfect-simple-continuous": "Perfect simple sau continuous", "making-music": "Making music", "out-phrasal": "Expresii cu out", "helpful-suggestions": "Making helpful suggestions", "music-of-ireland": "The music of Ireland", "band-story": "Povestea unei formații"}
A = [
 ("perfect-continuous", "Completează: *She … the violin for six years.*", en("plays", "has been playing", "is playing", "played since"), 1, "A început și încă ține."),
 ("perfect-continuous", "Completează: *We've been living here … 2018.*", en("for", "since", "from", "in"), 1, "2018 e începutul."),
 ("perfect-simple-continuous", "Completează: *He … four chapters today.*", en("has been reading", "has read", "have read", "is read"), 1, "Un număr: forma simplă."),
 ("making-music", "Completează: *Do you play … drums?*", en("at", "the", "in", "on the"), 1, "*play the* + instrument."),
 ("out-phrasal", "Completează: *We've … out of sugar. Can you buy some?*", en("found", "run", "come", "handed"), 1, "*run out of* = a rămâne fără."),
 ("helpful-suggestions", "Completează: *Have you tried … louder?*", en("sing", "singing", "to singing", "sang"), 1, "*try* + -ing."),
 ("perfect-simple-continuous", "Întrebi de durată. Cum începi?", en("How many have you", "How long have you been", "How much are you", "How far do you"), 1, "*How long have you been* + -ing."),
 ("music-of-ireland", "Completează: *I fell asleep … the concert.*", en("while", "during", "since", "for"), 1, "*during* + substantiv."),
 ("singer-songwriter", "Ce înseamnă *the lyrics*?", ["versurile", "corzile", "biletele", "publicul"], 0, "Cuvintele unui cântec."),
 ("band-story", "Completează: *The group … in 2019.*", en("has started", "started", "has been starting", "starts"), 1, "*in 2019* spune când."),
 ("perfect-continuous", "Care e corect?", en("I've been having this phone for a year.", "I've had this phone for a year.", "I have this phone for a year.", "I'm having this phone since a year."), 1, "A deține: fără -ing."),
 ("out-phrasal", "Completează: *Her new book … out last week.*", en("came", "found", "ran", "worked"), 0, "*come out* = a apărea."),
]
B = [
 ("perfect-continuous", "*since* + momentul în care a început acțiunea.", True, "*since Monday*"),
 ("perfect-simple-continuous", "*I've been doing three exercises* e forma potrivită când exercițiile sunt gata.", False, "*I've done three exercises.*"),
 ("making-music", "*A drummer* se scrie cu doi *m*.", True, "*drum, drummer*"),
 ("making-music", "Se spune *play the tennis*.", False, "*play tennis*: fără *the* la sport."),
 ("out-phrasal", "*Find out* înseamnă „a afla”.", True, "*find* singur = a găsi."),
 ("helpful-suggestions", "*You could to rest* este corect.", False, "*You could rest.*"),
 ("music-of-ireland", "Harpa este simbolul Irlandei.", True, "Apare și pe monede."),
 ("perfect-continuous", "*I am waiting since an hour* este corect.", False, "*I've been waiting for an hour.*"),
 ("band-story", "*So far* înseamnă „până acum”.", True, "Merge cu *present perfect*."),
 ("singer-songwriter", "*She sings good* este forma recomandată.", False, "*She sings well.*"),
]
C = [
 ("perfect-continuous", "Dan has ___ learning Spanish ___ two years, and his sister has been learning it ___ September.", ["been", "for", "since"], ["been", "for", "since", "being", "from"], "Forma, durata, începutul."),
 ("perfect-simple-continuous", "– How ___ have you been cooking? – Since ten! – And how ___ pizzas have you ___? – Six!", ["long", "many", "made"], ["long", "many", "made", "much", "making"], "Durată, număr, participiu."),
 ("out-phrasal", "I can't work this ___. Can we find out the answer online? Quick, we're running out ___ time! The results ___ out tomorrow.", ["out", "of", "come"], ["out", "of", "come", "up", "comes"], "*work out, run out of, come out*."),
 ("helpful-suggestions", "– I can't learn this song. – Have you tried ___ it every day? You could ___ with the chorus. And why ___ you ask Mara?", ["playing", "start", "don't"], ["playing", "start", "don't", "play", "starting"], "*tried* + -ing, *could* + verb, *why don't you*."),
 ("band-story", "The Pencils ___ in 2020. They've been ___ together since then, and they've ___ two albums.", ["formed", "playing", "recorded"], ["formed", "playing", "recorded", "have formed", "recording"], "Moment, durată, număr."),
]
D = [
 ("making-music", "Potrivește instrumentul cu muzicianul.", ["the piano", "the drums", "the cello"], ["a pianist", "a drummer", "a cellist"], ["a drummer", "a pianist", "a singer", "a cellist"], "Instrumentul", "Muzicianul", "*-ist* sau *-er*.", "lr"),
 ("out-phrasal", "Potrivește verbul cu sensul lui.", ["find out", "sell out", "eat out"], ["a afla", "a se vinde complet", "a mânca în oraș"], ["a se vinde complet", "a afla", "a mânca în oraș", "a împărți foi"], "Verbul", "Sensul", "*hand out* = a împărți.", "l"),
 ("perfect-continuous", "Potrivește situația cu explicația.", ["Her hair is wet.", "He's very tired.", "The street is white."], ["She's been swimming.", "He's been moving boxes.", "It's been snowing."], ["He's been moving boxes.", "It's been snowing.", "She's been swimming.", "She's been knowing."], "Situația", "Explicația", "Activitatea lasă urme.", "lr"),
 ("singer-songwriter", "Potrivește cuvântul cu sensul lui.", ["a chord", "the audience", "on stage"], ["un acord", "publicul", "pe scenă"], ["publicul", "pe scenă", "un caiet", "un acord"], "În engleză", "În română", "Un caiet: *a notebook*.", "l"),
 ("music-of-ireland", "Potrivește instrumentul cu felul în care se cântă.", ["the harp", "the bodhrán", "the uilleann pipes"], ["you pull the strings", "you hit it with a stick", "you move air with your arm"], ["you hit it with a stick", "you move air with your arm", "you blow into it", "you pull the strings"], "Instrumentul", "Cum se cântă", "La cimpoiul irlandez nu se suflă.", "lr"),
]
E_ = [
 ("w", "perfect-continuous", "*for* sau *since*? *I've been waiting … twenty minutes.*", ["for", "I've been waiting for twenty minutes."], "Durata."),
 ("w", "perfect-continuous", "Scrie în engleză: „Plouă de două ore.” Începe cu *It*.", ["It has been raining for two hours.", "It's been raining for two hours."], "*has been* + -ing + *for*."),
 ("w", "perfect-simple-continuous", "*They … (score) three goals so far.*", ["have scored", "'ve scored", "They have scored three goals so far.", "They've scored three goals so far."], "Un număr: forma simplă."),
 ("w", "making-music", "Cine cântă cu vocea? *a …*", ["singer", "a singer", "vocalist", "a vocalist"], "*sing* + *-er*."),
 ("w", "out-phrasal", "Completează cu un cuvânt: *I want to … out who did it.*", ["find", "I want to find out who did it."], "„A afla”."),
 ("w", "helpful-suggestions", "*Have you tried … (write) it down?*", ["writing", "Have you tried writing it down?"], "Cu un singur *t*."),
 ("w", "music-of-ireland", "Scrie adjectivul de la *Scotland*, ca în *… bagpipes*.", ["Scottish", "Scottish bagpipes"], "Se termină ca *Irish*."),
 ("w", "band-story", "Completează cu un cuvânt: *They've been famous … 2022.*", ["since", "They've been famous since 2022."], "Începutul."),
]
scrie(6, "My life in music", L, A, B, C, D, E_, materie="engleza", pre="en")
