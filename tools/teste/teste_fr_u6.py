"""Generează testele cu notă (assets/data/franceza/teste-u6.js). Rulare: python3 tools/teste/teste_fr_u6.py"""
from ist_common import scrie
fr = lambda *o: [f"*{x}*" for x in o]
L = {"sortie-au-zoo": "O ieșire la zoo", "parler-experiences": "Ce faci chiar acum", "animaux-sauvages": "Animale sălbatice", "milieux-naturels": "Mediile naturale", "pronoms-indefinis": "Cineva, nimeni, ceva, nimic", "pronom-quoi": "Quoi", "verbe-savoir": "Savoir și h mut", "lire-les-animaux": "Citim: lupul și râsul", "zoo-de-beauval": "ZooParc de Beauval", "depliant-zoo": "Pliantul unui zoo"}
A = [
 ("pronoms-indefinis", "Completează: *Je n'entends …, tout est calme.*", fr("quelque chose", "rien", "personne ne", "quelqu'un"), 1, "Nimic."),
 ("pronoms-indefinis", "Cum spui „Nimeni nu vine”?", fr("Personne vient.", "Personne ne vient.", "Personne ne vient pas.", "Rien ne vient personne."), 1, "Subiect + *ne*"),
 ("pronom-quoi", "Completează: *De … parlez-vous ? — Du match.*", fr("que", "quoi", "quel", "où"), 1, "Prepoziție + *quoi*"),
 ("pronom-quoi", "Completează: *… regardes-tu ? — Un film.*", fr("Que", "Quoi", "À quoi", "De quoi"), 0, "Înaintea verbului."),
 ("verbe-savoir", "Completează: *Vous … cuisiner ?*", fr("savent", "savez", "sachez", "sais"), 1, "*sav-* + *ez*"),
 ("verbe-savoir", "Alege forma corectă.", fr("l'hérisson", "la hérisson", "le hérisson", "l'hérissons"), 2, "*h* aspirat."),
 ("parler-experiences", "Completează: *Je suis en train … écrire.*", fr("de", "d'", "à", "en"), 1, "Vocală: *d'*."),
 ("animaux-sauvages", "*Le loup* este:", ["lupul", "lupa", "râsul", "leul"], 0, "Masculin."),
 ("milieux-naturels", "Unde trăiește delfinul?", fr("dans la savane", "dans l'océan", "dans la forêt", "sur la banquise"), 1, "*le dauphin*"),
 ("sortie-au-zoo", "Completează: *… grande girafe !*", fr("Quel", "Quelle", "Comme", "Quels"), 1, "*une girafe*"),
 ("depliant-zoo", "Ce înseamnă *Venez !*?", ["Pleacă!", "Veniți!", "Vând!", "Vântul!"], 1, "Imperativul lui *venir*."),
 ("zoo-de-beauval", "La început, la Beauval erau doar:", ["păsări", "lei", "panda", "pești"], 0, "În 1980."),
]
B = [
 ("pronoms-indefinis", "*Je ne vois pas rien* este corect.", False, "*Je ne vois rien.*"),
 ("pronoms-indefinis", "*Quelqu'un* înseamnă „cineva”.", True, "Opusul: *personne*."),
 ("pronom-quoi", "*Avec quoi écris-tu ?* este corect.", True, "Prepoziție + *quoi*."),
 ("verbe-savoir", "*Je sais nager* înseamnă „am voie să înot”.", False, "Înseamnă „știu să înot”."),
 ("verbe-savoir", "*L'homme* are apostrof fiindcă *h* e mut.", True, "Ca la vocale."),
 ("animaux-sauvages", "*Le renard* este vulpea.", True, "Masculin în franceză."),
 ("milieux-naturels", "*Le manchot* zboară.", False, "Înoată, dar nu zboară."),
 ("parler-experiences", "*Être en train de* arată o acțiune de chiar acum.", True, "Fără nicio legătură cu trenul."),
 ("sortie-au-zoo", "*Interdit* înseamnă „permis”.", False, "Înseamnă „interzis”."),
 ("milieux-naturels", "*La forêt* este pădurea.", True, "Cu accent circumflex."),
]
C = [
 ("pronoms-indefinis", "Il y a ___ à la porte ? Non, il n'y a ___. Et dans la boîte ? Elle est vide : il n'y a ___.", ["quelqu'un", "personne", "rien"], ["quelqu'un", "personne", "rien", "quelque chose", "pas"], "Persoană, nimeni, nimic."),
 ("verbe-savoir", "Je ___ nager, mes frères ___ skier et nous ___ tous faire du vélo.", ["sais", "savent", "savons"], ["sais", "savent", "savons", "sait", "savez"], "*je, ils, nous*"),
 ("milieux-naturels", "Le lion vit dans la ___, la baleine dans l'___ et l'ours blanc sur la ___.", ["savane", "océan", "banquise"], ["savane", "océan", "banquise", "forêt", "rivière"], "Fiecare la casa lui."),
 ("pronom-quoi", "À ___ joues-tu ? — Aux échecs. Avec ___ ? — Avec ma sœur. ___ gagnes-tu ? — Un livre !", ["quoi", "qui", "Que"], ["quoi", "qui", "Que", "où", "quel"], "Lucru, persoană, înaintea verbului."),
 ("parler-experiences", "Chut ! Le lion est en ___ de dormir. Il est là ___ dix ans. Ce soir, il ___ manger.", ["train", "depuis", "va"], ["train", "depuis", "va", "pour", "aller"], "Acum, de când, în curând."),
]
D = [
 ("animaux-sauvages", "Potrivește animalul cu traducerea.", ["l'écureuil", "le singe", "le hibou"], ["veverița", "maimuța", "bufnița"], ["maimuța", "bufnița", "veverița", "ursul"], "În franceză", "În română", "Ursul: *l'ours*.", "l"),
 ("pronoms-indefinis", "Potrivește pronumele cu opusul.", ["quelqu'un", "quelque chose", "toujours"], ["personne", "rien", "jamais"], ["rien", "jamais", "personne", "souvent"], "Afirmativ", "Negativ", "*toujours ↔ jamais*", "lr"),
 ("verbe-savoir", "Potrivește persoana cu forma.", ["tu", "on", "vous"], ["sais", "sait", "savez"], ["sait", "savez", "sais", "savons"], "Persoana", "Forma", "*nous savons*", "lr"),
 ("pronom-quoi", "Potrivește verbul cu întrebarea.", ["avoir peur de", "penser à", "commencer par"], ["De quoi ?", "À quoi ?", "Par quoi ?"], ["À quoi ?", "Par quoi ?", "De quoi ?", "Sur quoi ?"], "Verbul", "Întrebarea", "*compter sur → Sur quoi ?*", "lr"),
 ("sortie-au-zoo", "Potrivește cuvântul cu traducerea.", ["un soigneur", "une cage", "interdit"], ["un îngrijitor", "o cușcă", "interzis"], ["o cușcă", "interzis", "un îngrijitor", "un panou"], "În franceză", "În română", "Un panou: *un panneau*.", "l"),
]
E_ = [
 ("w", "pronoms-indefinis", "Răspunde negativ: *Tu connais quelqu'un ? — Non, je ne connais ….*", ["personne", "Non, je ne connais personne", "Je ne connais personne"], "Nimeni."),
 ("w", "pronoms-indefinis", "Completează cu un cuvânt: *Rien … bouge.*", ["ne", "Rien ne bouge"], "Subiect + *ne*"),
 ("w", "pronom-quoi", "Completează cu un cuvânt: *À … ça sert ?*", ["quoi", "À quoi ça sert"], "Prepoziție + *quoi*"),
 ("w", "verbe-savoir", "*Elles … (savoir) danser.*", ["savent", "Elles savent danser"], "*ils savent*"),
 ("w", "verbe-savoir", "Pune articolul hotărât: *… homme*", ["l'", "l", "l'homme"], "*h* mut"),
 ("w", "animaux-sauvages", "Scrie în franceză, cu *un* sau *une*: „o maimuță”.", ["un singe"], "Masculin."),
 ("w", "sortie-au-zoo", "Completează cu forma lui *quel*: *… beaux lions !*", ["quels", "Quels beaux lions"], "Masculin plural."),
 ("w", "parler-experiences", "*Elle … (être) en train de chanter.*", ["est", "Elle est en train de chanter"], "*être en train de*"),
]
scrie(6, "Nos amis, les animaux", L, A, B, C, D, E_, materie="franceza", pre="fr")
