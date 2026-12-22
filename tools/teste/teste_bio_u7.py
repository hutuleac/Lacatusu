"""Generează testele cu notă (assets/data/biologie/teste-u7.js). Rulare: python3 tools/teste/teste_bio_u7.py"""
import json
from pathlib import Path
L = {"homeostazia": "Homeostazia", "termoreglarea": "Termoreglarea", "reglarea": "Reglarea nervoasă și umorală"}
A = [
 ("homeostazia", "Mediul intern al organismului este format din:", ["aerul din plămâni", "sânge, limfă și lichidul dintre celule", "conținutul stomacului", "urină"], 1, "Lichidele care scaldă celulele."),
 ("homeostazia", "Ordinea corectă într-o buclă de reglare este:", ["efector, centru, receptor", "receptor, centru, efector", "centru, efector, receptor", "receptor, efector, centru"], 1, "Abatere, receptor, centru, efector."),
 ("homeostazia", "pH-ul normal al sângelui este:", ["puțin acid, 6", "puțin bazic, 7,35–7,45", "neutru, exact 7", "bazic, 9"], 1, "Limite foarte strânse."),
 ("homeostazia", "Glicemia normală pe nemâncate este:", ["70–99 mg/dl", "10–20 mg/dl", "200–300 mg/dl", "500 mg/dl"], 0, "Adică 0,7–1 g/l."),
 ("termoreglarea", "La frig, vasele de sânge din piele:", ["se lărgesc", "se strâmtează", "se rup", "nu se schimbă"], 1, "Vasoconstricție."),
 ("termoreglarea", "Efectorii răcirii sunt:", ["glandele sudoripare", "glandele salivare", "rinichii", "pancreasul"], 0, "Transpirația."),
 ("termoreglarea", "Hipotermia înseamnă:", ["temperatură prea mare", "temperatură a corpului prea mică", "febră", "insolație"], 1, "Sub circa 35 °C."),
 ("termoreglarea", "Într-o zi umedă te răcești mai greu pentru că:", ["transpiri mai puțin", "transpirația se evaporă greu", "aerul e mai rece", "vasele se strâmtează"], 1, "Evaporarea răcește."),
 ("reglarea", "Mesagerul reglării umorale este:", ["impulsul nervos", "hormonul", "neuronul", "mușchiul"], 1, "Purtat de sânge."),
 ("reglarea", "Când ai pierdut multă apă, vasopresina:", ["scade", "crește", "dispare", "nu se schimbă"], 1, "Rinichii rețin apa."),
 ("reglarea", "Glicemia mare după masă pornește eliberarea de:", ["glucagon", "insulină", "vasopresină", "adrenalină"], 1, "Insulina scade glicemia."),
 ("reglarea", "Reglarea nervoasă are efecte:", ["lente și de durată", "rapide și de scurtă durată", "doar asupra oaselor", "doar noaptea"], 1, "Prin nervi."),
]
B = [
 ("homeostazia", "Homeostazia înseamnă păstrarea constantă a mediului intern.", True, "Echilibrul intern."),
 ("homeostazia", "În feedback-ul negativ, răspunsul amplifică schimbarea.", False, "O anulează."),
 ("homeostazia", "Reglarea e și nervoasă, și umorală.", True, "Nervi și hormoni."),
 ("termoreglarea", "Centrul termoreglării este hipotalamusul.", True, "Termostatul corpului."),
 ("termoreglarea", "Frisoanele răcesc corpul.", False, "Produc căldură."),
 ("termoreglarea", "La cald, vasele din piele se lărgesc.", True, "Vasodilatație."),
 ("termoreglarea", "Febra apare pentru că hipotalamusul fixează temperatura mai sus.", True, "În infecții."),
 ("reglarea", "Senzația de sete vine din stomac.", False, "Din hipotalamus."),
 ("reglarea", "Vasopresina reduce cantitatea de urină.", True, "Rinichii rețin apa."),
 ("reglarea", "Hormonii acționează mai repede decât impulsurile nervoase.", False, "Mai încet."),
]
C = [
 ("homeostazia", "Păstrarea constantă a mediului intern se numește ___, iar răspunsul opus schimbării se numește feedback ___.", ["homeostazie", "negativ"], ["negativ", "pozitiv", "homeostazie", "digestie"], "Homeostazie; negativ."),
 ("termoreglarea", "Ca să se răcească, corpul folosește ___, iar ca să se încălzească, folosește ___.", ["transpirația", "frisoanele"], ["frisoanele", "digestia", "transpirația", "somnul"], "Transpirație; frisoane."),
 ("termoreglarea", "La frig vasele din piele se ___, iar firele de păr se ___.", ["strâmtează", "ridică"], ["ridică", "lărgesc", "strâmtează", "rup"], "Vasoconstricție; piele de găină."),
 ("reglarea", "Setea e controlată de ___, iar apa e reținută de rinichi sub acțiunea ___.", ["hipotalamus", "vasopresinei"], ["vasopresinei", "cerebel", "hipotalamus", "insulinei"], "Hipotalamus; vasopresina."),
 ("reglarea", "Reglarea ___ e rapidă, iar cea ___ e lentă și de durată.", ["nervoasă", "umorală"], ["umorală", "osoasă", "nervoasă", "musculară"], "Nervoasă; umorală."),
]
D = [
 ("homeostazia", "Asociază valoarea cu nivelul ei normal.", ["temperatura corpului", "glicemia pe nemâncate", "pH-ul sângelui"], ["în jur de 37 °C", "70–99 mg/dl", "7,35–7,45"], ["7,35–7,45", "în jur de 37 °C", "70–99 mg/dl", "120 de bătăi pe minut"], "Valoarea", "Normal", "Trei constante ale mediului intern."),
 ("termoreglarea", "Asociază răspunsul cu efectul lui.", ["transpirația", "frisoanele", "vasoconstricția"], ["răcește prin evaporare", "produce căldură", "reduce pierderea de căldură"], ["produce căldură", "reduce pierderea de căldură", "răcește prin evaporare", "crește glicemia"], "Răspunsul", "Efectul", "Cald și frig."),
 ("reglarea", "Asociază hormonul cu efectul.", ["vasopresina", "insulina", "glucagonul"], ["reține apa", "scade glicemia", "crește glicemia"], ["crește glicemia", "reține apa", "scade glicemia", "crește temperatura"], "Hormonul", "Efectul", "Apă și glicemie."),
 ("reglarea", "Asociază caracteristica cu tipul de reglare.", ["prin nervi", "prin sânge", "ambele, prin hipotalamus"], ["nervoasă", "umorală", "neuro-umorală"], ["umorală", "neuro-umorală", "nervoasă", "osoasă"], "Caracteristica", "Reglarea", "Nervi, hormoni, ambele."),
 ("homeostazia", "Asociază etapa buclei cu exemplul la cald.", ["receptor", "centru", "efector"], ["receptorii de cald din piele", "hipotalamusul", "glandele sudoripare"], ["glandele sudoripare", "hipotalamusul", "receptorii de cald din piele", "rinichii"], "Etapa", "Exemplul", "Bucla de termoreglare."),
]
E_ = [
 ("t", "termoreglarea", "Un alpinist e prins de viscol și începe să tremure puternic. Ce mecanism vezi?", ["transpirație", "frisoane, pentru a produce căldură", "vasodilatație", "febră"], 1, "Mușchii produc căldură."),
 ("t", "reglarea", "După un antrenament lung vara, urina e puțină și închisă la culoare. De ce?", ["ai mâncat mult", "vasopresina a crescut și rinichii au reținut apa", "insulina a crescut", "ai frisoane"], 1, "Ai pierdut apă prin transpirație."),
 ("t", "homeostazia", "Un termostat pornește încălzirea la 19 °C și o oprește la 21 °C. Ce parte a corpului joacă rolul termostatului?", ["pielea", "hipotalamusul", "mușchii", "rinichii"], 1, "Centrul de reglare."),
 ("t", "termoreglarea", "Un copil are febră și frisoane la început. Ce se întâmplă?", ["corpul se răcește", "hipotalamusul a urcat setarea, iar corpul produce căldură ca s-o atingă", "s-a deshidratat", "are hipotermie"], 1, "Febra e o reglare la o valoare mai mare."),
 ("n", "homeostazia", "Glicemia unui elev e 1,1 g/l. Cât e în mg/dl? (1 g/l = 100 mg/dl)", round(1.1 * 100), "mg/dl", "1,1 · 100 = 110 mg/dl."),
 ("n", "termoreglarea", "Temperatura corpului e 38,2 °C. Cu câte grade e peste 37 °C?", round(38.2 - 37, 1), "°C", "38,2 − 37 = 1,2 °C."),
 ("t", "reglarea", "Ce schimbare apare cel mai repede când vezi un câine care latră?", ["crește talia", "inima bate mai repede, pe cale nervoasă", "crește glicemia după o zi", "urina se schimbă imediat"], 1, "Simpaticul, în câteva secunde."),
 ("t", "homeostazia", "Ce situație NU e un exemplu de feedback negativ?", ["transpirația la cald", "insulina după masă", "frisoanele la frig", "creșterea înălțimii în copilărie"], 3, "Creșterea nu readuce o valoare la normal."),
]
q = {}
for i, (l, t, o, a, e) in enumerate(A): q[f"bi7-a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
for i, (l, t, a, e) in enumerate(B): q[f"bi7-b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
for i, (l, t, a, o, e) in enumerate(C): q[f"bi7-c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
for i, (l, t, left, a, right, ha, hb, e) in enumerate(D): q[f"bi7-d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l}
for i, x in enumerate(E_):
    if x[0] == "t": _, l, t, o, a, e = x; q[f"bi7-e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    else: _, l, t, a, u, e = x; q[f"bi7-e{i+1:02}"] = {"t": "num", "q": t, "a": round(a, 4), "u": u, "tol": 0.05 if a > 0.1 else 0.0015, "e": e, "lectie": l}
for k, v in q.items():
    if v["t"] == "match": assert len(set(v["a"])) == 3 and all(x in v["right"] for x in v["a"]), k
    if v["t"] == "fill": assert all(x in v["o"] for x in v["a"]), k
tests = []
for k in range(10):
    a = [f"bi7-a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]; b = [f"bi7-b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
    tests.append([{"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
        {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
        {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"bi7-c{k % 5 + 1:02}"]},
        {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"bi7-d{k % 5 + 1:02}"]},
        {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"bi7-e{k % 8 + 1:02}"]}])
T = {"key": "biologie-7-u7", "unit": 7, "unitTitle": "Mecanisme de autoreglare", "time": 30, "tests": tests, "q": q,
     "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
open(Path(__file__).resolve().parents[2] / "assets/data/biologie/teste-u7.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(q))
