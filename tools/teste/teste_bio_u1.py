"""Generează testele cu notă (assets/data/biologie/teste-u1.js). Rulare: python3 tools/teste/teste_bio_u1.py"""
import json
from pathlib import Path
L = {"corpul": "Alcătuirea corpului omenesc", "celula": "Celula și țesuturile", "functiile": "Funcțiile organismului"}
A = [
 ("corpul", "Țesuturile formează:", ["celule", "organe", "molecule", "organite"], 1, "Mai multe țesuturi formează un organ."),
 ("corpul", "Plămânii se află în cavitatea:", ["abdominală", "toracică", "pelviană", "craniană"], 1, "Apărați de coaste."),
 ("corpul", "Organul aflat în stânga abdomenului, sub diafragmă, este:", ["ficatul", "stomacul", "vezica urinară", "inima"], 1, "Ficatul e în dreapta."),
 ("corpul", "Regiunile corpului sunt:", ["capul, gâtul, trunchiul, membrele", "toracele și abdomenul", "oasele și mușchii", "celulele și țesuturile"], 0, "Patru regiuni."),
 ("celula", "Învelișul celulei animale este:", ["peretele celular", "membrana", "nucleul", "cloroplastul"], 1, "Alege ce intră și ce iese."),
 ("celula", "Cartilajul este un țesut:", ["epitelial", "conjunctiv", "nervos", "muscular"], 1, "Leagă și susține."),
 ("celula", "Mușchiul din peretele stomacului este:", ["striat scheletic", "neted", "cardiac", "nervos"], 1, "Nu-l comanzi voluntar."),
 ("celula", "Ocular 10×, obiectiv 4×. Mărirea totală:", ["14×", "40×", "400×", "4×"], 1, "10 · 4 = 40."),
 ("functiile", "Sistemul digestiv ține de funcția de:", ["relație", "nutriție", "reproducere", "coordonare"], 1, "Aduce hrana."),
 ("functiile", "Centrul nervos:", ["primește stimulul", "prelucrează informația și dă comanda", "execută mișcarea", "produce hormoni"], 1, "Măduva sau encefalul."),
 ("functiile", "Sistemul locomotor ține de funcțiile de:", ["nutriție", "relație", "reproducere", "excreție"], 1, "Mișcarea, răspuns la mediu."),
 ("functiile", "Ordinea corectă este:", ["efector, receptor, centru, stimul", "stimul, receptor, centru nervos, efector", "receptor, stimul, efector, centru", "centru, stimul, efector, receptor"], 1, "De la cauză la răspuns."),
]
B = [
 ("corpul", "Diafragma este un mușchi.", True, "Principalul mușchi al respirației."),
 ("corpul", "Ficatul se află în cavitatea toracică.", False, "În cea abdominală, sub diafragmă."),
 ("corpul", "Encefalul se află în cavitatea craniană.", True, "Apărat de oasele craniului."),
 ("celula", "Nucleul conține ADN-ul.", True, "Informația ereditară."),
 ("celula", "Țesutul nervos se contractă.", False, "Se contractă țesutul muscular."),
 ("celula", "Mărirea totală a microscopului este suma măririlor ocularului și obiectivului.", False, "Este produsul lor."),
 ("celula", "Osul este un țesut conjunctiv.", True, "Conjunctiv dur."),
 ("functiile", "Organele de simț țin de funcțiile de relație.", True, "Primesc stimuli."),
 ("functiile", "Plămânii țin de funcția de relație.", False, "Țin de nutriție (respirația)."),
 ("functiile", "O glandă poate fi efector.", True, "Răspunde prin secreție."),
]
C = [
 ("corpul", "Toracele e despărțit de abdomen prin ___, iar vezica urinară stă în cavitatea ___.", ["diafragmă", "pelviană"], ["pelviană", "coaste", "diafragmă", "toracică"], "Diafragma; pelviană."),
 ("celula", "Celula este învelită de o ___, are citoplasmă, iar ADN-ul se află în ___.", ["membrană", "nucleu"], ["nucleu", "vacuolă", "membrană", "ribozom"], "Membrană, citoplasmă, nucleu."),
 ("celula", "La microscop, lentila la care pui ochiul se numește ___, iar lentila de lângă preparat se numește ___.", ["ocular", "obiectiv"], ["obiectiv", "lamelă", "ocular", "oglindă"], "Ocular la ochi, obiectiv lângă preparat; mărirea totală e produsul măririlor lor."),
 ("functiile", "Stimulul e primit de ___, iar răspunsul îl dă ___.", ["receptor", "efector"], ["efector", "nerv", "receptor", "os"], "Receptor; efector."),
 ("functiile", "Digestia și respirația țin de funcția de ___, iar organele de simț de funcția de ___.", ["nutriție", "relație"], ["relație", "reproducere", "nutriție", "mișcare"], "Nutriție; relație."),
]
D = [
 ("corpul", "Asociază organul cu cavitatea.", ["inima", "stomacul", "vezica urinară"], ["toracică", "abdominală", "pelviană"], ["pelviană", "craniană", "toracică", "abdominală"], "Organul", "Cavitatea", "Torace, abdomen, bazin."),
 ("celula", "Asociază partea celulei cu rolul ei.", ["membrana", "nucleul", "mitocondria"], ["controlează ce intră și iese", "păstrează ADN-ul", "produce energie"], ["produce energie", "păstrează ADN-ul", "controlează ce intră și iese", "face fotosinteză"], "Partea", "Rolul", "Membrană, nucleu, mitocondrie."),
 ("celula", "Asociază exemplul cu țesutul.", ["sângele", "bicepsul", "pielea (stratul de sus)"], ["conjunctiv", "muscular", "epitelial"], ["epitelial", "nervos", "conjunctiv", "muscular"], "Exemplul", "Țesutul", "Sânge, mușchi, piele."),
 ("functiile", "Asociază sistemul cu funcția.", ["sistemul nervos", "sistemul respirator", "sistemul reproducător"], ["relație", "nutriție", "reproducere"], ["nutriție", "reproducere", "relație", "excreție"], "Sistemul", "Funcția", "Trei funcții."),
 ("functiile", "Asociază elementul cu rolul lui.", ["ochiul", "creierul", "mușchiul"], ["receptor", "centru nervos", "efector"], ["efector", "receptor", "stimul", "centru nervos"], "Elementul", "Rolul", "Receptor, centru, efector."),
]
E_ = [
 ("n", "celula", "Un neuron de 30 µm, privit cu mărirea 100×. Cât de mare pare, în mm?", 30 * 100 / 1000, "mm", "30 · 100 = 3 000 µm = 3 mm."),
 ("n", "celula", "Ocular 10×, obiectiv 40×. Care e mărirea totală?", 10 * 40, "×", "10 · 40 = 400."),
 ("n", "celula", "Un globul roșu de 8 µm pare de 3,2 mm la microscop. Ce mărire s-a folosit?", 3200 / 8, "×", "3 200 µm / 8 µm = 400."),
 ("t", "corpul", "Un om are dureri sub coastele din dreapta. Ce organ e cel mai probabil implicat?", ["stomacul", "ficatul", "inima", "vezica urinară"], 1, "Ficatul e în dreapta, sub diafragmă."),
 ("t", "corpul", "Un medic ascultă inima. Unde pune stetoscopul?", ["pe abdomen", "pe piept, ușor spre stânga", "pe spate, jos", "pe gât"], 1, "Inima e în torace, cu vârful spre stânga."),
 ("t", "functiile", "Simți miros de pâine caldă și ți se umple gura de salivă. Care e efectorul?", ["nasul", "glandele salivare", "creierul", "pâinea"], 1, "Glanda răspunde prin secreție."),
 ("t", "functiile", "Atingi o plită fierbinte și retragi mâna. Care e receptorul?", ["mușchii brațului", "receptorii din piele", "măduva spinării", "plita"], 1, "Receptorii pentru cald și durere."),
 ("t", "celula", "Ce țesut vezi la microscop dacă observi celule turtite, ca niște plăci, cu nucleu mic?", ["nervos", "epitelial", "muscular", "osos"], 1, "Ca în epiteliul din obraz."),
]
q = {}
for i, (l, t, o, a, e) in enumerate(A): q[f"bi1-a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
for i, (l, t, a, e) in enumerate(B): q[f"bi1-b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
for i, (l, t, a, o, e) in enumerate(C): q[f"bi1-c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
for i, (l, t, left, a, right, ha, hb, e) in enumerate(D): q[f"bi1-d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l}
for i, x in enumerate(E_):
    if x[0] == "t": _, l, t, o, a, e = x; q[f"bi1-e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    else: _, l, t, a, u, e = x; q[f"bi1-e{i+1:02}"] = {"t": "num", "q": t, "a": round(a, 4), "u": u, "tol": 0.05 if a > 0.1 else 0.0015, "e": e, "lectie": l}
for k, v in q.items():
    if v["t"] == "match": assert len(set(v["a"])) == 3 and all(x in v["right"] for x in v["a"]), k
    if v["t"] == "fill": assert all(x in v["o"] for x in v["a"]), k
tests = []
for k in range(10):
    a = [f"bi1-a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]; b = [f"bi1-b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
    tests.append([{"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
        {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
        {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"bi1-c{k % 5 + 1:02}"]},
        {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"bi1-d{k % 5 + 1:02}"]},
        {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"bi1-e{k % 8 + 1:02}"]}])
T = {"key": "biologie-7-u1", "unit": 1, "unitTitle": "Organismul uman. Funcțiile de relație", "time": 30, "tests": tests, "q": q,
     "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
open(Path(__file__).resolve().parents[2] / "assets/data/biologie/teste-u1.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(q))
