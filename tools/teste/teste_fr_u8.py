"""Generează testele cu notă (assets/data/franceza/teste-u8.js). Rulare: python3 tools/teste/teste_fr_u8.py"""
from ist_common import scrie
fr = lambda *o: [f"*{x}*" for x in o]
L = {"un-week-end-a-paris": "Un weekend la Paris", "s-orienter": "Cum ajung la…?", "decrire-un-monument": "Descrie un monument", "en-ville": "În oraș", "article-contracte": "Au, du, aux, des", "pronom-ca": "Ça, cela, ce", "verbe-voir": "Voir și intonația", "lire-le-voyage": "Citim: pierduți în metrou", "attractions-paris": "Paris în cinci locuri", "carnet-de-voyage": "Carnetul de călătorie"}
A = [
 ("article-contracte", "Completează: *Nous allons … théâtre.*", fr("à le", "au", "à la", "aux"), 1, "*à + le = au*"),
 ("article-contracte", "Completează: *Je viens … gare.*", fr("du", "de la", "des", "de"), 1, "*la gare*"),
 ("article-contracte", "Completează: *près … magasins*", fr("de les", "des", "du", "de la"), 1, "*de + les = des*"),
 ("article-contracte", "Completează: *Elle est … hôpital.*", fr("au", "à l'", "à la", "aux"), 1, "*h* mut"),
 ("pronom-ca", "Completează: *… coûte combien ?*", fr("C'est", "Ça", "Ce", "Sa"), 1, "Alt verb decât *être*."),
 ("pronom-ca", "Completează: *… des touristes.*", fr("Ça", "Ce sont", "Il est", "Ces"), 1, "Plural."),
 ("verbe-voir", "Completează: *Vous … le musée ?*", fr("voiez", "voyez", "voient", "voyons"), 1, "*i → y*"),
 ("s-orienter", "Cum spui „la dreapta”?", fr("tout droit", "à droite", "à droit", "le droit"), 1, "Cu *-e*."),
 ("en-ville", "Unde cumperi un roman?", fr("à la bibliothèque", "à la librairie", "à la mairie", "à la poste"), 1, "*la librairie*"),
 ("en-ville", "Completează: *Il vient … pied.*", fr("en", "à", "au", "sur"), 1, "*à pied*"),
 ("decrire-un-monument", "*La tour mesure 50 mètres* înseamnă:", ["Turnul are 50 de metri.", "Turul durează 50 de minute.", "Turnul e la 50 de metri.", "Turnul are 50 de ani."], 0, "*mesurer*"),
 ("un-week-end-a-paris", "*Un aller simple* este:", ["un bilet dus", "un bilet dus-întors", "o alee simplă", "un bilet gratuit"], 0, "Fără întoarcere."),
]
B = [
 ("article-contracte", "*De + le* devine *du*.", True, "*du parc*"),
 ("article-contracte", "*Je vais à le marché* este corect.", False, "*au marché*"),
 ("article-contracte", "*À + les* devine *aux*.", True, "*aux toilettes*"),
 ("pronom-ca", "*Ça va* se scrie cu sedilă.", True, "*Sa* e altceva."),
 ("verbe-voir", "*Nous voyons* este corect.", True, "*i → y*"),
 ("verbe-voir", "*Tu viens ?* se rostește cu vocea în urcare.", True, "Răspuns: *oui / non*."),
 ("s-orienter", "*Tout droit* înseamnă „la dreapta”.", False, "Înseamnă „drept înainte”."),
 ("en-ville", "*La mairie* este primăria.", True, "Acolo lucrează *le maire*."),
 ("attractions-paris", "*La Joconde* se află la Notre-Dame.", False, "La Luvru."),
 ("lire-le-voyage", "*Descendre* înseamnă „a urca”.", False, "Înseamnă „a coborî”."),
]
C = [
 ("article-contracte", "Je vais ___ cinéma, puis ___ poste, et enfin ___ toilettes.", ["au", "à la", "aux"], ["au", "à la", "aux", "du", "des"], "*le cinéma, la poste, les toilettes*"),
 ("verbe-voir", "Je ___ un pont, vous ___ un château et ils ___ un bateau.", ["vois", "voyez", "voient"], ["vois", "voyez", "voient", "voit", "voyons"], "*je, vous, ils*"),
 ("pronom-ca", "___ mon frère. ___ mes sœurs. ___ marche bien entre nous !", ["C'est", "Ce sont", "Ça"], ["C'est", "Ce sont", "Ça", "Sa", "Ces"], "Singular, plural, alt verb."),
 ("s-orienter", "Allez tout ___ , tournez à ___ , puis prenez la deuxième ___ .", ["droit", "gauche", "rue"], ["droit", "gauche", "rue", "loin", "pont"], "Înainte, la stânga, strada."),
 ("un-week-end-a-paris", "Je ___ une chambre pour deux ___ , avec un grand ___ .", ["voudrais", "nuits", "lit"], ["voudrais", "nuits", "lit", "clé", "nuit"], "La hotel."),
]
D = [
 ("article-contracte", "Potrivește suma cu rezultatul.", ["à + le", "de + le", "à + les"], ["au", "du", "aux"], ["du", "aux", "au", "des"], "Suma", "Rezultatul", "*de + les = des*", "lr"),
 ("en-ville", "Potrivește locul cu traducerea.", ["la gare", "le pont", "la bibliothèque"], ["gara", "podul", "biblioteca"], ["podul", "biblioteca", "gara", "librăria"], "În franceză", "În română", "Librăria: *la librairie*.", "l"),
 ("verbe-voir", "Potrivește persoana cu forma.", ["tu", "nous", "ils"], ["vois", "voyons", "voient"], ["voyons", "voient", "vois", "voyez"], "Persoana", "Forma", "*vous voyez*", "lr"),
 ("s-orienter", "Potrivește cuvântul cu traducerea.", ["traverser", "loin", "à côté de"], ["a traversa", "departe", "lângă"], ["departe", "lângă", "a traversa", "vizavi de"], "În franceză", "În română", "Vizavi: *en face de*.", "l"),
 ("attractions-paris", "Potrivește locul cu indiciul.", ["le Louvre", "la tour Eiffel", "Notre-Dame"], ["La Joconde", "330 mètres", "une cathédrale"], ["330 mètres", "une cathédrale", "La Joconde", "une plage"], "Locul", "Indiciul", "Trei locuri din Paris.", "lr"),
]
E_ = [
 ("w", "article-contracte", "Completează: *Je vais … stade.* (*le stade*)", ["au", "Je vais au stade"], "*à + le*"),
 ("w", "article-contracte", "Completează: *Il sort … musée.* (*le musée*)", ["du", "Il sort du musée"], "*de + le*"),
 ("w", "article-contracte", "Completează: *Tu parles … professeurs ?* („profesorilor”)", ["aux", "Tu parles aux professeurs"], "*à + les*"),
 ("w", "pronom-ca", "Completează cu *ça* sau *sa*: *… va ?*", ["ça", "Ça va"], "Cu sedilă."),
 ("w", "verbe-voir", "*Nous … (voir) les montagnes.*", ["voyons", "Nous voyons les montagnes"], "*i → y*"),
 ("w", "verbe-voir", "*Elle … (voir) un bateau.*", ["voit", "Elle voit un bateau"], "*-t*"),
 ("w", "en-ville", "Completează cu *en* sau *à*: *On y va … train.*", ["en", "On y va en train"], "Stai înăuntru."),
 ("w", "s-orienter", "La imperativ, cu *vous*: *(tourner) … à gauche.*", ["tournez", "Tournez à gauche"], "*-ez*"),
]
scrie(8, "J'adore les voyages", L, A, B, C, D, E_, materie="franceza", pre="fr")
