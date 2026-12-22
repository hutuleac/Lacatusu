"""Generează testele cu notă (assets/data/engleza/teste-u7.js). Rulare: python3 tools/teste/teste_eng_u7.py"""
from ist_common import scrie
en = lambda *o: [f"*{x}*" for x in o]
L = {"changing-bodies": "Changing bodies", "will-predictions": "will și going to", "first-conditional": "First conditional", "time-clauses": "when, until, as soon as", "parts-of-the-body": "Parts of the body", "do-expressions": "Expresii cu do", "health-problem": "Talking about a health problem", "keeping-healthy": "Keeping healthy", "phone-message": "Mesajul la telefon"}
A = [
 ("first-conditional", "Completează: *If we … now, we'll catch the train.*", en("will leave", "leave", "left", "leaving"), 1, "După *if*: prezentul."),
 ("time-clauses", "Completează: *I'll help you when I … this.*", en("will finish", "finish", "finished", "am finish"), 1, "După *when*: prezentul."),
 ("will-predictions", "Completează: *I'm sure you … a great time.*", en("will have", "will has", "having", "will having"), 0, "*will* + verb simplu."),
 ("do-expressions", "Completează: *Everybody … mistakes.*", en("does", "makes", "do", "make"), 1, "*make mistakes*; *everybody* cere -s."),
 ("parts-of-the-body", "Ce e între umăr și încheietura mâinii?", en("the ankle", "the elbow", "the knee", "the heel"), 1, "Cotul."),
 ("health-problem", "Completează: *My tooth ….*", en("hurt", "hurts", "ache me", "is hurts"), 1, "Un singur dinte: cu -s."),
 ("will-predictions", "Vezi un pahar care se răstoarnă. Ce spui?", en("It will fall in 2030.", "It's going to fall!", "It falls every day.", "It fell."), 1, "Semnele se văd acum."),
 ("first-conditional", "Completează: *She'll be sad if we … her.*", en("don't invite", "won't invite", "didn't to invite", "doesn't invite"), 0, "După *if*: prezentul, la *we*."),
 ("time-clauses", "Completează: *Don't cross … the light is green.*", en("while", "until", "after that", "during"), 1, "Aștepți până atunci."),
 ("phone-message", "Cum te prezinți la telefon?", en("I am here Dan.", "It's Dan.", "Here is Dan.", "My is Dan."), 1, "Sau *This is Dan.*"),
 ("keeping-healthy", "Completează: *Swimming keeps you ….*", en("health", "healthy", "healthily", "the health"), 1, "Adjectivul: *healthy*."),
 ("changing-bodies", "Completează: *Your body … change a lot during your teens.*", en("will", "will to", "wills", "is"), 0, "*will* + verb simplu."),
]
B = [
 ("first-conditional", "După *if* pui *will* când vorbești despre viitor.", False, "După *if*: prezentul."),
 ("time-clauses", "*As soon as* înseamnă „imediat ce”.", True, "Fără pauză."),
 ("will-predictions", "*Won't* e forma scurtă a lui *will not*.", True, "Cu *o*."),
 ("do-expressions", "Se spune *do your best*.", True, "Nu *make*."),
 ("parts-of-the-body", "*Wrist* înseamnă gleznă.", False, "Încheietura mâinii. Glezna: *ankle*."),
 ("health-problem", "*I'm cold* înseamnă „sunt răcit”.", False, "Înseamnă „mi-e frig”. Răcit: *I've got a cold.*"),
 ("keeping-healthy", "Mersul pe jos se pune ca mișcare.", True, "Orice activitate contează."),
 ("changing-bodies", "Adolescenții au nevoie de 8–10 ore de somn.", True, "Mai mult decât adulții."),
 ("will-predictions", "*He going to win* este corect.", False, "*He's going to win.*"),
 ("phone-message", "*Call back* înseamnă „a suna înapoi”.", True, "*Please call her back.*"),
]
C = [
 ("first-conditional", "If it ___ tomorrow, we ___ go to the beach. If the sun ___, we'll swim.", ["rains", "won't", "shines"], ["rains", "won't", "shines", "will rain", "don't"], "*if* + prezent; urmarea negativă: *won't*."),
 ("time-clauses", "Wash your hands ___ you eat. Then sit down and don't get up ___ you finish. I'll bring the cake as ___ as you're ready!", ["before", "until", "soon"], ["before", "until", "soon", "during", "well"], "Înainte să, până când, imediat ce."),
 ("health-problem", "– What's the ___? – I've got a sore ___ and my ears ___.", ["matter", "throat", "hurt"], ["matter", "throat", "hurt", "hurts", "problem's"], "Întrebarea, gâtul, plural fără -s."),
 ("do-expressions", "I ___ my best in the test, but I ___ two mistakes. Still, the teacher said I did ___.", ["did", "made", "well"], ["did", "made", "well", "good", "make"], "*do your best, make a mistake, do well*."),
 ("phone-message", "– Can I ___ to Mrs Pop, please? – She's out. Can I ___ a message? – Yes. Please ask her to call me ___.", ["speak", "take", "back"], ["speak", "take", "back", "tell", "do"], "*speak to, take a message, call back*."),
]
D = [
 ("parts-of-the-body", "Potrivește cuvântul cu sensul lui.", ["the wrist", "the ankle", "the shoulder"], ["încheietura mâinii", "glezna", "umărul"], ["glezna", "umărul", "încheietura mâinii", "genunchiul"], "În engleză", "În română", "Genunchiul: *the knee*.", "l"),
 ("do-expressions", "Potrivește verbul cu expresia.", ["do", "make", "take"], ["someone a favour", "a decision", "a message"], ["a decision", "a message", "someone a favour", "hungry"], "Verbul", "Restul", "*do a favour, make a decision, take a message*.", "lr"),
 ("first-conditional", "Leagă condiția de urmare.", ["If you eat all that ice cream,", "If you don't wear a coat,", "If you practise,"], ["you'll be sick.", "you'll be cold.", "you'll play better."], ["you'll be cold.", "you'll play better.", "you'll be sick.", "you were tired."], "Condiția", "Urmarea", "Leagă după sens.", "lr"),
 ("health-problem", "Potrivește simptomul cu sensul lui.", ["a cough", "a temperature", "a stomach ache"], ["tuse", "febră", "durere de burtă"], ["febră", "durere de burtă", "tuse", "durere de cap"], "În engleză", "În română", "Durere de cap: *a headache*.", "l"),
 ("time-clauses", "Potrivește cuvântul cu sensul lui.", ["until", "before", "while"], ["până când", "înainte să", "în timp ce"], ["înainte să", "în timp ce", "până când", "de când"], "Cuvântul", "Sensul", "„De când”: *since*.", "l"),
]
E_ = [
 ("w", "first-conditional", "*If she … (win), she'll be very happy.*", ["wins", "If she wins, she'll be very happy."], "Prezent, la *she*."),
 ("w", "will-predictions", "Fă propoziția negativă, cu forma scurtă: *They will come.*", ["They won't come.", "They will not come."], "*won't*"),
 ("w", "time-clauses", "Scrie în engleză, cu *when*: *I'll call you … I … home.* (ajung) Scrie toată propoziția.", ["I'll call you when I get home.", "I will call you when I get home.", "I'll call you when I arrive home.", "I'll call you when I come home."], "După *when*: prezentul."),
 ("w", "parts-of-the-body", "Scrie în engleză: „genunchi” (singular).", ["knee", "a knee"], "Cu *k* mut."),
 ("w", "do-expressions", "*do* sau *make*? *Can you … me a favour?*", ["do", "Can you do me a favour?"], "Un serviciu."),
 ("w", "health-problem", "Scrie în engleză: „Mă doare capul.” Începe cu *My* sau *I*.", ["My head hurts.", "I've got a headache.", "I have a headache.", "I have got a headache.", "My head is hurting.", "My head aches."], "Două tipare sunt bune."),
 ("w", "keeping-healthy", "*Wash your hands before … (cook).*", ["cooking", "Wash your hands before cooking."], "*before* + -ing."),
 ("w", "phone-message", "Completează cu un cuvânt: *Can I take a …?* (la telefon)", ["message", "Can I take a message?"], "Ce notezi pentru altcineva."),
]
scrie(7, "Future bodies", L, A, B, C, D, E_, materie="engleza", pre="en")
