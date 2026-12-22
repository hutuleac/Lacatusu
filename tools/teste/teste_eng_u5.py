"""Generează testele cu notă (assets/data/engleza/teste-u5.js). Rulare: python3 tools/teste/teste_eng_u5.py"""
from ist_common import scrie
L = {"online-behaviour": "Think before you act online", "indefinite-pronouns": "Indefinite pronouns", "it-terms": "IT terms", "all-some-none-of-them": "all / some / none of them", "messages": "Messages, notes, posts and emails", "prepositional-verbs": "Prepositional verbs", "phrasal-verbs": "Phrasal verbs", "phrases-for-fluency": "Phrases for fluency; just", "offering-encouragement": "Offering encouragement", "communication-history": "Communication through history", "web-page-advice": "Pagina cu sfaturi"}
en = lambda *o: [f"*{x}*" for x in o]
A = [
 ("indefinite-pronouns", "Completează: *She didn't say … about the party.*", en("nothing", "anything", "someone", "nowhere"), 1, "Verbul e negativ, deci *any-*."),
 ("phrasal-verbs", "Te întorci la bibliotecă cu o carte. Ce faci cu ea?", en("I give it back.", "I give back it.", "I give it up.", "I break it down."), 0, "*give back* = a da înapoi, iar *it* stă la mijloc."),
 ("prepositional-verbs", "Completează: *Wait … me!*", en("on", "at", "for", "to"), 2, "*wait for* = a aștepta."),
 ("it-terms", "Iei un joc de pe internet pe telefonul tău. Ce faci?", en("I upload it.", "I download it.", "I delete it.", "I crash it."), 1, "Vine de pe internet la tine."),
 ("all-some-none-of-them", "Completează: *We have three dogs. … of them are black and one is white.*", en("None", "All", "Two", "Any"), 2, "Trei câini, unul alb: rămân doi."),
 ("phrases-for-fluency", "*I've just had lunch* înseamnă:", ["„Am mâncat doar prânzul.”", "„Tocmai am mâncat de prânz.”", "„O să mănânc de prânz.”", "„Prânzul a fost grozav.”"], 1, "*have just* + participiu = tocmai."),
 ("offering-encouragement", "Prietenul tău vrea să renunțe. Ce îi spui ca să-l încurajezi?", en("Don't give up!", "Don't bother!", "Forget it!", "Give up!"), 0, "„Nu renunța!”"),
 ("web-page-advice", "Completează: *You should … your work every ten minutes.*", en("to save", "saving", "save", "saved"), 2, "După *should*: verbul simplu."),
 ("indefinite-pronouns", "Completează: *Everyone in my family … early.*", en("get up", "gets up", "getting up", "are getting up"), 1, "Verbul e la singular."),
 ("communication-history", "Completează: *The first text message was sent … 3 December 1992.*", en("in", "at", "on", "to"), 2, "*on* + zi."),
 ("online-behaviour", "*Her profile was public* înseamnă că profilul putea fi văzut de:", ["oricine", "familia ei", "nimeni", "profesori"], 0, "*public* e opusul lui *private*."),
 ("messages", "Unde găsești un *notice*?", ["pe un perete sau pe un avizier", "doar în telefonul cuiva", "într-un plic închis", "într-un dicționar"], 0, "E un anunț pentru oricine trece."),
]
B = [
 ("indefinite-pronouns", "*I don't know nobody here* este corect.", False, "Două negații. Corect: *I don't know anybody here.*"),
 ("phrasal-verbs", "*Turn the TV off* este corect.", True, "Substantivul poate sta la mijloc."),
 ("prepositional-verbs", "*Look for* înseamnă a căuta.", True, "*look after* = a avea grijă de."),
 ("all-some-none-of-them", "*None of them came* înseamnă că au venit doar câțiva.", False, "N-a venit niciunul."),
 ("it-terms", "*The app crashed* înseamnă că aplicația s-a închis brusc.", True, "*crash* = a se închide sau a se strica brusc."),
 ("phrases-for-fluency", "În *It was just a joke*, cuvântul *just* înseamnă „tocmai”.", False, "Înseamnă „doar”: a fost doar o glumă."),
 ("offering-encouragement", "*Well done!* se spune cuiva care a reușit.", True, "„Bravo!”"),
 ("online-behaviour", "O postare ștearsă poate rămâne în capturile de ecran ale altora.", True, "*a screenshot* = o captură de ecran."),
 ("communication-history", "Telefonul lui Bell a apărut înaintea tiparului lui Gutenberg.", False, "Tiparul: pe la 1450. Telefonul: 1876."),
 ("web-page-advice", "*Two advices* este forma corectă pentru „două sfaturi”.", False, "*two pieces of advice*: *advice* nu se numără."),
]
C = [
 ("indefinite-pronouns", "I looked ___ for my phone, in every room, but I couldn't find it ___. Then ___ rang me, and I heard it in my bag!", ["everywhere", "anywhere", "someone"], ["everywhere", "anywhere", "someone", "no one", "everything"], "Peste tot, nicăieri (cu *couldn't*), cineva."),
 ("prepositional-verbs", "Ana is waiting ___ the bus. She is listening ___ music and thinking ___ buying a guitar.", ["for", "to", "of"], ["for", "to", "of", "at", "from"], "*wait for, listen to, think of* + -ing."),
 ("phrasal-verbs", "Please turn ___ the lights before you leave the room. Don't throw ___ the old paper: we can use it again. And give ___ my pen, I need it!", ["off", "away", "back"], ["off", "away", "back", "after", "down"], "*turn off, throw away, give back*."),
 ("it-terms", "My laptop has ___: nothing moves on the screen. I didn't ___ my work, so I've lost it. Now I must turn it on again and key in my ___.", ["frozen", "save", "password"], ["frozen", "save", "password", "download", "account"], "S-a blocat, n-am salvat, parola."),
 ("offering-encouragement", "– I'm nervous about the show. – You ___ do it! It's ___ a try, and I'll ___ you practise.", ["can", "worth", "help"], ["can", "worth", "help", "to", "never"], "Curaj, motiv, ajutor."),
]
D = [
 ("prepositional-verbs", "Potrivește verbul cu sensul lui.", ["look at", "look for", "look after"], ["a privi", "a căuta", "a avea grijă de"], ["a avea grijă de", "a privi", "a asculta", "a căuta"], "În engleză", "În română", "Același verb, trei prepoziții.", "l"),
 ("phrases-for-fluency", "Potrivește propoziția cu sensul lui *just*.", ["I've just arrived.", "It's just a game.", "It's just awful!"], ["tocmai", "doar", "pur și simplu"], ["doar", "pur și simplu", "tocmai", "niciodată"], "Propoziția", "Sensul lui *just*", "Uită-te ce e în jurul lui *just*.", "l"),
 ("messages", "Potrivește textul cu tipul lui.", ["Subject: Our trip", "Mum, dinner is in the oven. Tom", "Football club: every Monday, sports hall"], ["email", "note", "notice"], ["note", "notice", "email", "dictionary"], "Textul", "Tipul", "Subiect, persoană anume, oricine trece.", "lr"),
 ("communication-history", "Potrivește invenția cu perioada ei.", ["the first text message", "the telephone", "the first writing"], ["1992", "1876", "acum peste 5 000 de ani"], ["1876", "acum peste 5 000 de ani", "1450", "1992"], "Invenția", "Când", "În 1450 e tiparul lui Gutenberg.", "l"),
 ("all-some-none-of-them", "Opt prieteni au fost invitați. Potrivește propoziția cu numărul celor care au venit.", ["All of them came.", "Some of them came.", "None of them came."], ["8", "5", "0"], ["5", "8", "0", "9"], "Propoziția", "Câți au venit", "Toți, unii, niciunul.", "l"),
]
E_ = [
 ("w", "phrasal-verbs", "Înlocuiește *the radio* cu un pronume: *Turn off the radio.*", ["Turn it off."], "Pronumele stă la mijloc."),
 ("w", "indefinite-pronouns", "Scrie în engleză: „Nimeni nu știe.” (două sau trei cuvinte)", ["Nobody knows.", "No one knows.", "No-one knows.", "Nobody knows it.", "No one knows it."], "O singură negație, iar verbul are -s."),
 ("w", "prepositional-verbs", "Completează cu un cuvânt: *I agree … you.*", ["with", "I agree with you."], "„Sunt de acord cu tine.”"),
 ("w", "it-terms", "Scrie în engleză opusul lui *download*.", ["upload", "to upload"], "De la tine, în sus, spre internet."),
 ("w", "all-some-none-of-them", "Completează cu un cuvânt: *I have ten cousins, but I haven't met … of them.*", ["any", "I have ten cousins, but I haven't met any of them."], "Verbul e deja negativ: *haven't met*."),
 ("w", "web-page-advice", "Pune cuvintele în ordine: *always / your homework / you / check / should*.", ["You should always check your homework.", "You always should check your homework."], "*always* stă înaintea verbului principal."),
 ("w", "phrases-for-fluency", "Pune *just* la locul lui: *She has left.* („Tocmai a plecat.”)", ["She has just left.", "She's just left."], "Între *has* și participiu."),
 ("w", "phrasal-verbs", "Pune verbul *break* la past simple: *Our bus … down this morning.*", ["broke", "Our bus broke down this morning."], "*break, broke, broken*"),
]
scrie(5, "Social networking", L, A, B, C, D, E_, materie="engleza", pre="en")
