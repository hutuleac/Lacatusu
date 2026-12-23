"""Generează testele cu notă (assets/data/franceza/teste-u4.js). Rulare: python3 tools/teste/teste_fr_u4.py"""
from ist_common import scrie
fr = lambda *o: [f"*{x}*" for x in o]
L = {"parler-de-mode": "Modă și stil", "gouts-preferences": "Gusturi și preferințe", "comparer-qualites": "Comparația", "les-vetements": "Hainele", "les-accessoires": "Accesoriile", "verbe-mettre": "Mettre", "feminin-adjectifs": "Femininul adjectivelor", "degres-comparaison": "Superlativul", "lire-la-mode": "Citim: moda", "grands-magasins": "Marile magazine", "defile-de-mode": "Parada modei"}
A = [
 ("verbe-mettre", "Completează: *Ils … leurs manteaux.*", fr("mets", "mettent", "met", "mettez"), 1, "*ils* → *-ent*."),
 ("gouts-preferences", "Completează: *Je déteste … chaussettes jaunes.*", fr("de", "les", "aux", "du"), 1, "Verb de gust + articol hotărât."),
 ("comparer-qualites", "Completează: *Cette robe est … belle que l'autre.* (egal)", fr("plus", "aussi", "comme", "moins"), 1, "*aussi … que*"),
 ("feminin-adjectifs", "Completează: *une élève … (sérieux)*", fr("sérieuxe", "sérieuse", "sérieux", "sérieue"), 1, "*-x → -se*"),
 ("les-vetements", "Care cuvânt e masculin?", fr("jupe", "robe", "manteau", "cravate"), 2, "*un manteau*"),
 ("les-accessoires", "Ce porți *au poignet*?", fr("une montre", "un bonnet", "des bottes", "une écharpe"), 0, "*le poignet* = încheietura mâinii."),
 ("degres-comparaison", "Completează: *la plus grande ville … pays*", fr("dans", "du", "que", "au"), 1, "*de + le = du*"),
 ("parler-de-mode", "Completează: *Je … une veste noire.*", fr("suis", "ai porte", "porte", "porter"), 2, "*je porte*"),
 ("comparer-qualites", "Cum spui „mai bună”?", fr("plus bonne", "meilleure", "plus meilleure", "la bonne"), 1, "Femininul lui *meilleur*."),
 ("defile-de-mode", "Care ordine e corectă?", fr("un sac grand noir", "un noir grand sac", "un grand sac noir", "grand un sac noir"), 2, "*grand* înainte, culoarea după."),
 ("lire-la-mode", "Textul: *Zoé achète un pull.* Afirmația: *Le pull est vert.*", fr("Vrai", "Faux", "On ne sait pas"), 2, "Culoarea nu apare în text."),
 ("feminin-adjectifs", "Completează: *une … jupe (nouveau)*", fr("nouveaue", "nouvelle", "nouveau", "nouvele"), 1, "Doi *l*."),
]
B = [
 ("verbe-mettre", "*Nous mettons* se scrie cu doi *t*.", True, "*mettons, mettez, mettent*"),
 ("gouts-preferences", "*J'aime les jeans* înseamnă „Nu-mi plac blugii”.", False, "„Îmi plac blugii.”"),
 ("comparer-qualites", "*Moins cher que* înseamnă „mai ieftin decât”.", True, "Mai puțin scump."),
 ("les-vetements", "*Un pantalon* se spune la singular pentru o pereche.", True, "La fel: *un jean, un short*."),
 ("les-accessoires", "*Des lunettes de soleil* sunt cercei.", False, "Ochelari de soare."),
 ("feminin-adjectifs", "Femininul lui *cher* este *chère*.", True, "*-er → -ère*"),
 ("degres-comparaison", "*Le plus bon* este corect.", False, "*le meilleur*"),
 ("grands-magasins", "*Les Galeries Lafayette* sunt la Lyon.", False, "La Paris, pe boulevard Haussmann."),
 ("parler-de-mode", "*Démodé* este opusul lui *à la mode*.", True, "demodat / la modă"),
 ("defile-de-mode", "Culorile stau de obicei după substantiv.", True, "*une robe bleue*"),
]
C = [
 ("verbe-mettre", "Je ___ mes gants, tu mets ton bonnet et nous ___ la table. Les enfants ___ leurs bottes.", ["mets", "mettons", "mettent"], ["mets", "mettons", "mettent", "met", "mettez"], "*je, nous, ils*."),
 ("comparer-qualites", "Le pull coûte 30 € et la veste 80 €. La veste est ___ chère ___ le pull. Le pull est ___ cher.", ["plus", "que", "moins"], ["plus", "que", "moins", "aussi", "comme"], "80 > 30."),
 ("gouts-preferences", "J'adore ___ mode, mais je n'aime pas ___ cravates. Je préfère porter ___ tee-shirt.", ["la", "les", "un"], ["la", "les", "un", "de", "du"], "*la mode, les cravates, un tee-shirt*."),
 ("feminin-adjectifs", "Ma sœur est très ___. Elle porte une veste ___ et des baskets ___.", ["sportive", "neuve", "blanches"], ["sportive", "neuve", "blanches", "sportif", "blancs"], "Acord cu *sœur, veste, baskets*."),
 ("degres-comparaison", "L'Everest est ___ plus haut sommet ___ monde. Il est ___ haut !", ["le", "du", "très"], ["le", "du", "très", "de", "que"], "Superlativ relativ, apoi absolut."),
]
D = [
 ("les-vetements", "Potrivește haina cu traducerea.", ["une chemise", "un manteau", "une jupe"], ["o cămașă", "un palton", "o fustă"], ["un palton", "o fustă", "o rochie", "o cămașă"], "În franceză", "În română", "Rochia: *une robe*.", "l"),
 ("les-accessoires", "Potrivește accesoriul cu locul lui.", ["un collier", "une casquette", "des bottes"], ["autour du cou", "sur la tête", "aux pieds"], ["sur la tête", "aux pieds", "au poignet", "autour du cou"], "Accesoriul", "Locul", "*au poignet*: o brățară, un ceas.", "lr"),
 ("feminin-adjectifs", "Potrivește masculinul cu femininul.", ["vieux", "bon", "actif"], ["vieille", "bonne", "active"], ["bonne", "active", "vieille", "vieuse"], "Masculin", "Feminin", "*vieux* e neregulat.", "lr"),
 ("grands-magasins", "Potrivește creatorul cu piesa lui.", ["Coco Chanel", "Christian Dior", "Yves Saint Laurent"], ["la petite robe noire", "le New Look", "le smoking pour femmes"], ["le New Look", "le smoking pour femmes", "la petite robe noire", "le jean"], "Creatorul", "Piesa", "1926, 1947, 1966.", "lr"),
 ("degres-comparaison", "Potrivește forma cu sensul ei.", ["moins long", "le plus long", "très long"], ["mai puțin lung", "cel mai lung", "foarte lung"], ["cel mai lung", "foarte lung", "mai puțin lung", "la fel de lung"], "În franceză", "În română", "La fel de lung: *aussi long*.", "l"),
]
E_ = [
 ("w", "verbe-mettre", "Completează: *Vous … (mettre) vos lunettes.*", ["mettez", "Vous mettez vos lunettes"], "*vous* → *-ez*."),
 ("w", "gouts-preferences", "Pune la negativ: *J'aime les robes.*", ["Je n'aime pas les robes"], "*les* rămâne."),
 ("w", "feminin-adjectifs", "Pune la feminin: *un sac blanc → une chemise …*", ["blanche", "une chemise blanche"], "Neregulat."),
 ("w", "comparer-qualites", "Completează cu un cuvânt: *Il est moins grand … son frère.*", ["que", "Il est moins grand que son frère"], "„decât”"),
 ("w", "les-vetements", "Scrie în franceză, cu articol: „o cămașă”.", ["une chemise"], "Feminin."),
 ("w", "degres-comparaison", "Completează cu un cuvânt: *C'est mon … ami.* („cel mai bun”)", ["meilleur", "C'est mon meilleur ami"], "De la *bon*."),
 ("w", "les-accessoires", "Scrie în franceză, cu articol: „o șapcă”.", ["une casquette"], "Feminin."),
 ("w", "defile-de-mode", "Pune adjectivul la locul lui: *un sac (joli)*", ["un joli sac"], "*joli* stă înainte."),
]
scrie(4, "À chacun son style", L, A, B, C, D, E_, materie="franceza", pre="fr")
