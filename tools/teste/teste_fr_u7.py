"""Generează testele cu notă (assets/data/franceza/teste-u7.js). Rulare: python3 tools/teste/teste_fr_u7.py"""
from ist_common import scrie
fr = lambda *o: [f"*{x}*" for x in o]
L = {"chez-mes-grands-parents": "La bunici", "raconter-au-passe": "Povestește la trecut", "a-la-campagne": "La țară", "animaux-ferme": "Animalele de la fermă", "passe-compose": "Passé composé cu avoir", "verbe-dire": "Dire și legarea", "lire-la-campagne": "Citim: două mesaje de vacanță", "village-prefere": "Satul preferat", "diaporama-region": "Regiunea mea"}
A = [
 ("passe-compose", "Completează: *Tu as … ton livre ?*", fr("finir", "fini", "finis", "finé"), 1, "*-ir → -i*"),
 ("passe-compose", "Completează: *Ils … visité la ferme.*", fr("sont", "ont", "avons", "a"), 1, "*ils ont*"),
 ("passe-compose", "Participiul lui *attendre*:", fr("attendé", "attendi", "attendu", "attendre"), 2, "*-re → -u*"),
 ("passe-compose", "Care negație e corectă?", fr("Nous n'avons pas joué.", "Nous n'avons joué pas.", "Nous ne pas avons joué.", "Nous avons ne joué pas."), 0, "În jurul lui *avoir*."),
 ("verbe-dire", "Completează: *Vous … oui ou non ?*", fr("disez", "dites", "disent", "disons"), 1, "Ca *vous faites*."),
 ("verbe-dire", "Unde se face legătura?", fr("les filles", "les enfants", "les garçons", "les héros"), 1, "Urmează o vocală."),
 ("raconter-au-passe", "*Il y a deux ans* înseamnă:", ["peste doi ani", "acum doi ani", "de două ori pe an", "are doi ani"], 1, "În urmă cu."),
 ("raconter-au-passe", "Completează: *…, j'ai vu un hibou.*", fr("Demain soir", "Hier soir", "Dans une heure", "Samedi prochain"), 1, "Trecut."),
 ("animaux-ferme", "*Le cochon* este:", ["porcul", "cocoșul", "calul", "câinele"], 0, "Face *groin groin*."),
 ("a-la-campagne", "*Une colline* este:", ["o coloană", "un deal", "o câmpie", "o floare"], 1, "Mai mică decât un munte."),
 ("chez-mes-grands-parents", "Completează: *J'ai passé l'été … mes grands-parents.*", fr("à", "chez", "dans", "aux"), 1, "Persoane."),
 ("village-prefere", "Completează: *Le village est près … la mer.*", fr("à", "de", "en", "sur"), 1, "*près de*"),
]
B = [
 ("passe-compose", "*J'ai pris* vine de la *prendre*.", True, "Neregulat."),
 ("passe-compose", "*Elle a faisé* este corect.", False, "*Elle a fait*"),
 ("passe-compose", "Participiul verbelor în *-er* se termină în *-é*.", True, "*mangé, joué*"),
 ("verbe-dire", "*Ils disent* este corect.", True, "*dis-* + *ent*"),
 ("raconter-au-passe", "*Demain* înseamnă „ieri”.", False, "Înseamnă „mâine”."),
 ("animaux-ferme", "*Le veau* este puiul vacii.", True, "Vițelul."),
 ("a-la-campagne", "*Le tournesol* este floarea-soarelui.", True, "*tourner* + *soleil*"),
 ("lire-la-campagne", "*Trois fois* înseamnă „trei zile”.", False, "Înseamnă „de trei ori”."),
 ("verbe-dire", "După *et* se face legătura.", False, "Niciodată."),
 ("chez-mes-grands-parents", "Se spune *aider à quelqu'un*.", False, "*aider quelqu'un*, fără *à*."),
]
C = [
 ("passe-compose", "Hier, j'ai ___ une glace, tu as ___ un film et il a ___ ses devoirs.", ["mangé", "vu", "fait"], ["mangé", "vu", "fait", "manger", "voir"], "*manger, voir, faire*"),
 ("verbe-dire", "Je ___ bonjour, vous ___ merci et ils ___ au revoir.", ["dis", "dites", "disent"], ["dis", "dites", "disent", "dit", "disez"], "*je, vous, ils*"),
 ("raconter-au-passe", "___, j'ai joué dehors. ___, il pleut et je reste ici. ___, je jouerai encore.", ["Hier", "Aujourd'hui", "Demain"], ["Hier", "Aujourd'hui", "Demain", "Il y a", "Puis"], "Trecut, prezent, viitor."),
 ("animaux-ferme", "La ___ donne du lait, la ___ pond des œufs et le ___ garde la maison.", ["vache", "poule", "chien"], ["vache", "poule", "chien", "mouton", "jument"], "Fiecare cu treaba lui."),
 ("passe-compose", "Nous ___ attendu le bus, mais il n'___ pas roulé. Alors, j'___ appelé papa.", ["avons", "a", "ai"], ["avons", "a", "ai", "ont", "est"], "*avoir* conjugat."),
]
D = [
 ("passe-compose", "Potrivește infinitivul cu participiul.", ["voir", "faire", "choisir"], ["vu", "fait", "choisi"], ["fait", "choisi", "vu", "pris"], "Infinitiv", "Participiu", "*prendre → pris*", "lr"),
 ("animaux-ferme", "Potrivește animalul cu sunetul.", ["le coq", "la vache", "le canard"], ["cocorico", "meuh", "coin-coin"], ["meuh", "coin-coin", "cocorico", "miaou"], "Animalul", "Sunetul", "*le chat*: miaou", "lr"),
 ("a-la-campagne", "Potrivește cuvântul cu traducerea.", ["un champ", "un chemin", "le blé"], ["un câmp", "o cărare", "grâul"], ["o cărare", "grâul", "un câmp", "iarba"], "În franceză", "În română", "Iarba: *l'herbe*.", "l"),
 ("raconter-au-passe", "Potrivește expresia cu traducerea.", ["la semaine dernière", "il y a deux jours", "dans deux jours"], ["săptămâna trecută", "acum două zile", "peste două zile"], ["acum două zile", "peste două zile", "săptămâna trecută", "săptămâna viitoare"], "În franceză", "În română", "*la semaine prochaine* = săptămâna viitoare", "l"),
 ("verbe-dire", "Potrivește persoana cu forma.", ["tu", "nous", "vous"], ["dis", "disons", "dites"], ["disons", "dites", "dis", "disent"], "Persoana", "Forma", "*ils disent*", "lr"),
]
E_ = [
 ("w", "passe-compose", "La trecut: *J'… (aider) ma sœur.*", ["ai aidé", "J'ai aidé ma sœur"], "*ai* + *aidé*"),
 ("w", "passe-compose", "La trecut: *Il … (boire) un jus.*", ["a bu", "Il a bu un jus"], "*boire → bu*"),
 ("w", "passe-compose", "Pune la negativ: *Tu as gagné.*", ["Tu n'as pas gagné"], "*n'as pas* + participiu"),
 ("w", "passe-compose", "Participiul lui *prendre*:", ["pris"], "Neregulat."),
 ("w", "verbe-dire", "*Elle … (dire) la vérité.*", ["dit", "Elle dit la vérité"], "*-t*"),
 ("w", "animaux-ferme", "Pune la plural: *un cheval → des …*", ["chevaux", "des chevaux"], "*-al → -aux*"),
 ("w", "a-la-campagne", "Completează cu un cuvânt: *Je vais … la campagne.*", ["à", "Je vais à la campagne"], "*à la campagne*"),
 ("w", "lire-la-campagne", "Completează cu un cuvânt: *Il a sonné deux ….* („ori”)", ["fois", "Il a sonné deux fois"], "*deux fois*"),
]
scrie(7, "Mes vacances à la campagne", L, A, B, C, D, E_, materie="franceza", pre="fr")
