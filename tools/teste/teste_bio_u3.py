"""Generează testele cu notă (assets/data/biologie/teste-uN.js). Rulare: python3 tools/teste/teste_bio_u3.py"""
import json
from pathlib import Path
L = {"ochiul": "Ochiul și simțul văzului", "urechea": "Urechea. Auzul și echilibrul", "nasul": "Nasul și simțul mirosului",
     "gustul": "Limba și simțul gustului", "pielea": "Pielea și sensibilitatea cutanată", "vertebrate": "Simțurile la vertebrate"}
A = [  # alegere: (lecție, întrebare, variante, index corect, explicație)
 ("ochiul", "Celulele retinei care funcționează la lumină slabă sunt:", ["conurile", "bastonașele", "celulele irisului", "fibrele sclerei"], 1, "Bastonașele, foarte sensibile, dar fără culori."),
 ("ochiul", "Partea transparentă din fața globului ocular este:", ["sclerotica", "corneea", "coroida", "retina"], 1, "Corneea face parte din tunica externă."),
 ("ochiul", "Acomodarea ochiului se realizează prin modificarea bombării:", ["corneei", "cristalinului", "retinei", "irisului"], 1, "Mușchiul ciliar schimbă forma cristalinului."),
 ("urechea", "Organul lui Corti se află în:", ["urechea externă", "casa timpanului", "melc", "canalele semicirculare"], 2, "În melc, în urechea internă."),
 ("urechea", "Osciorul prins de fereastra ovală este:", ["ciocanul", "nicovala", "scărița", "timpanul"], 2, "Scărița împinge în fereastra ovală."),
 ("urechea", "Poziția capului față de verticală o simt:", ["utricula și sacula", "oscioarele", "pavilionul", "organul lui Corti"], 0, "Rotația o simt canalele semicirculare."),
 ("nasul", "Fibrele nervului olfactiv trec prin:", ["osul nazal", "lama ciuruită a etmoidului", "cornetul inferior", "vomer"], 1, "Spre bulbul olfactiv."),
 ("nasul", "Mucoasa respiratorie a nasului are rolul de a:", ["simți mirosurile", "încălzi, umezi și curăța aerul", "produce salivă", "simți gustul"], 1, "Mirosurile le simte doar mucoasa olfactivă."),
 ("gustul", "Papilele care simt doar atingerea, fără muguri gustativi, sunt:", ["fungiforme", "foliate", "circumvalate", "filiforme"], 3, "Filiformele sunt cele mai numeroase."),
 ("gustul", "Gustul glutamatului din supa de carne se numește:", ["amar", "umami", "acru", "sărat"], 1, "Al cincilea gust de bază."),
 ("pielea", "Vibrațiile sunt simțite mai ales de:", ["corpusculii Pacini", "corpusculii Meissner", "glandele sebacee", "melanină"], 0, "Stau adânc, în dermă și hipodermă."),
 ("vertebrate", "Organul care simte căldura prăzii la unii șerpi este:", ["linia laterală", "gropița dintre ochi și nară", "organul lui Corti", "pata galbenă"], 1, "Simte radiația infraroșie."),
]
B = [  # adevărat/fals
 ("ochiul", "Pata oarbă conține cele mai multe conuri.", False, "Pata oarbă nu are fotoreceptori; cele mai multe conuri sunt în pata galbenă."),
 ("ochiul", "Hipermetropia se corectează cu lentile convergente.", True, "Globul e prea scurt; lentila convergentă aduce imaginea pe retină."),
 ("urechea", "Trompa lui Eustachio egalează presiunea de o parte și de alta a timpanului.", True, "Leagă urechea medie de faringe."),
 ("urechea", "Canalele semicirculare servesc la auz.", False, "Servesc la echilibru: simt rotația."),
 ("nasul", "Celulele olfactive se află în toată mucoasa nazală.", False, "Doar în mucoasa olfactivă, sus în fosele nazale."),
 ("gustul", "Pe o limbă uscată, gustul unei substanțe solide se simte cu întârziere.", True, "Substanța trebuie întâi să se dizolve în salivă."),
 ("gustul", "Vârful limbii simte doar dulcele.", False, "Toți mugurii simt toate gusturile."),
 ("pielea", "Epiderma conține vase de sânge.", False, "Epiderma nu are vase."),
 ("pielea", "Pe vârful degetului receptorii tactili sunt mai deși decât pe spate.", True, "De aceea pragul de două puncte e mai mic."),
 ("vertebrate", "Linia laterală se întâlnește la pești.", True, "Și la larvele de amfibieni."),
]
C = [  # completare: (lecție, text cu ___, răspunsuri, variante, explicație)
 ("ochiul", "Imaginea se formează pe ___, iar centrul văzului se află în lobul ___.", ["retină", "occipital"], ["cristalin", "occipital", "retină", "temporal"], "Retina, apoi nervul optic, apoi lobul occipital."),
 ("urechea", "Urechea medie conține ciocanul, nicovala și ___, iar receptorii auzului se află în ___.", ["scărița", "melc"], ["melc", "pavilion", "scărița", "timpan"], "Oscioarele în urechea medie; organul lui Corti în melc."),
 ("nasul", "Celulele olfactive se află în mucoasa ___, iar centrul mirosului e în lobul ___.", ["olfactivă", "temporal"], ["olfactivă", "parietal", "respiratorie", "temporal"], "Mucoasa olfactivă, lobul temporal."),
 ("gustul", "Mugurii gustativi se află în ___, iar substanța trebuie dizolvată în ___.", ["papile", "salivă"], ["apă rece", "papile", "salivă", "smalț"], "Papilele fungiforme, circumvalate și foliate; saliva."),
 ("pielea", "Stratul de suprafață al pielii este ___, iar stratul cu grăsime este ___.", ["epiderma", "hipoderma"], ["derma", "epiderma", "hipoderma", "melanina"], "Epidermă, dermă, hipodermă."),
]
D = [  # asociere: (lecție, cerință, stânga, răspunsuri, dreapta, antet A, antet B, explicație)
 ("ochiul", "Asociază partea ochiului cu rolul ei.", ["irisul", "cristalinul", "retina"], ["reglează pupila", "strânge razele", "conține fotoreceptori"], ["conține fotoreceptori", "hrănește ochiul", "reglează pupila", "strânge razele"], "Partea", "Rolul", "Irisul: pupila; cristalinul: lentila; retina: conuri și bastonașe."),
 ("urechea", "Asociază partea urechii cu regiunea în care se află.", ["pavilionul", "nicovala", "melcul"], ["urechea externă", "urechea medie", "urechea internă"], ["creier", "urechea externă", "urechea internă", "urechea medie"], "Partea", "Regiunea", "Pavilion: externă; oscioare: medie; melc: internă."),
 ("pielea", "Asociază receptorul cu ce simte.", ["Meissner", "Pacini", "terminații libere"], ["atingerea fină", "presiunea, vibrațiile", "durerea"], ["atingerea fină", "durerea", "lumina", "presiunea, vibrațiile"], "Receptorul", "Simte", "Meissner: tact fin; Pacini: presiune; libere: durere."),
 ("vertebrate", "Asociază animalul cu simțul lui special.", ["peștele", "liliacul", "șarpele"], ["linia laterală", "ecolocația", "organul lui Jacobson"], ["ecolocația", "linia laterală", "organul lui Corti", "organul lui Jacobson"], "Animalul", "Simțul", "Pește: linia laterală; liliac: ecolocație; șarpe: Jacobson."),
 ("ochiul", "Asociază simțul cu centrul din scoarța cerebrală.", ["văzul", "auzul", "simțul tactil"], ["lobul occipital", "lobul temporal", "lobul parietal"], ["lobul frontal", "lobul occipital", "lobul parietal", "lobul temporal"], "Simțul", "Centrul", "Văz: occipital; auz: temporal; tact: parietal."),
]
E_ = [  # aplicație
 ("t", "ochiul", "Un elev vede clar tabla, dar literele din carte i se par încețoșate. Ce defect are și ce lentile îi trebuie?", ["miopie, lentile divergente", "hipermetropie, lentile convergente", "miopie, lentile convergente", "daltonism, ochelari colorați"], 1, "Vede bine departe, neclar aproape: hipermetropie, corectată cu lentile convergente."),
 ("n", "vertebrate", "Un liliac aude ecoul după 0,01 s. La câți metri e insecta? (v = 340 m/s)", 1.7, "m", "d = 340 · 0,01 / 2 = 1,7 m."),
 ("t", "urechea", "După o coborâre rapidă cu liftul îți „pocnesc” urechile când înghiți. Ce s-a întâmplat?", ["s-a rupt timpanul", "trompa lui Eustachio s-a deschis și presiunea s-a egalat", "s-au mișcat canalele semicirculare", "a intrat apă în ureche"], 1, "Înghițitul deschide trompa lui Eustachio."),
 ("t", "nasul", "Cu nasul astupat, un copil nu deosebește bucățile de măr de cele de cartof crud. Care e explicația?", ["limba nu are muguri pentru măr", "aromele nu ajung la mucoasa olfactivă", "saliva nu dizolvă mărul", "mărul nu are gust"], 1, "Rămân doar gusturile de bază și textura."),
 ("n", "pielea", "Pragul de două puncte e de 3 mm pe deget și de 40 mm pe spate. De câte ori e mai mare pe spate? (rotunjit la întreg)", 13, "ori", "40 / 3 ≈ 13,3, adică circa 13 ori."),
 ("t", "gustul", "Un copil spune că simte acrul lămâii doar pe marginile limbii. Ce îi răspunzi?", ["are dreptate, acolo e zona acrului", "toți mugurii simt toate gusturile; harta limbii e un mit", "acrul se simte doar în gât", "acrul îl simte nasul"], 1, "Harta din 1942 a redesenat greșit datele lui Hänig."),
 ("n", "urechea", "Fulgerul se vede, iar tunetul se aude după 6 s. La câți metri a căzut? (v = 340 m/s)", 2040, "m", "d = 340 · 6 = 2 040 m; sunetul merge doar dus."),
 ("t", "ochiul", "Intri dintr-o cameră luminată într-una întunecată. La început nu vezi nimic, apoi vezi tot mai bine. Ce se întâmplă?", ["se închide pupila", "pupila se lărgește și bastonașele devin mai sensibile", "se bombează cristalinul", "se mișcă retina"], 1, "Adaptarea la întuneric: pupila se dilată, iar bastonașele își refac pigmentul."),
]
q = {}
for i, (l, t, o, a, e) in enumerate(A): q[f"bi3-a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
for i, (l, t, a, e) in enumerate(B): q[f"bi3-b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
for i, (l, t, a, o, e) in enumerate(C): q[f"bi3-c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
for i, (l, t, left, a, right, ha, hb, e) in enumerate(D): q[f"bi3-d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l}
for i, x in enumerate(E_):
    if x[0] == "t": _, l, t, o, a, e = x; q[f"bi3-e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    else: _, l, t, a, u, e = x; q[f"bi3-e{i+1:02}"] = {"t": "num", "q": t, "a": a, "u": u, "tol": 0.01, "e": e, "lectie": l}
# verificări: numerele calculate, nu scrise de mână
assert abs(340 * .01 / 2 - 1.7) < 1e-9 and round(40 / 3) == 13 and 340 * 6 == 2040
tests = []
for k in range(10):
    a = [f"bi3-a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]
    b = [f"bi3-b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
    tests.append([
        {"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
        {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
        {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"bi3-c{k % 5 + 1:02}"]},
        {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"bi3-d{k % 5 + 1:02}"]},
        {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"bi3-e{k % 8 + 1:02}"]}])
    assert len(set(a)) == 4 and len(set(b)) == 3
T = {"key": "biologie-7-u3", "unit": 3, "unitTitle": "Organele de simț", "time": 30, "tests": tests, "q": q,
     "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
open(Path(__file__).resolve().parents[2] / "assets/data/biologie/teste-u3.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(q), "întrebări")
