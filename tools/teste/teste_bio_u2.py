"""Generează testele cu notă (assets/data/biologie/teste-u2.js). Rulare: python3 tools/teste/teste_bio_u2.py"""
import json
from pathlib import Path
L = {"neuronul": "Neuronul și impulsul nervos", "maduva": "Măduva spinării", "encefalul": "Encefalul",
     "vegetativ": "Sistemul nervos vegetativ", "igiena-nervos": "Igiena sistemului nervos"}
A = [
 ("neuronul", "Prelungirea lungă a neuronului, care duce impulsul, este:", ["dendrita", "axonul", "corpul celular", "sinapsa"], 1, "Axonul, de obicei cu mielină."),
 ("neuronul", "Ganglionii nervoși fac parte din:", ["sistemul nervos central", "sistemul nervos periferic", "encefal", "măduvă"], 1, "Periferic: nervi și ganglioni."),
 ("neuronul", "Substanțele care trec impulsul printr-o sinapsă sunt:", ["hormoni", "neurotransmițători", "enzime digestive", "vitamine"], 1, "Eliberate de butonii terminali."),
 ("maduva", "Rădăcina anterioară a nervului spinal este:", ["senzitivă", "motoare", "mixtă", "vegetativă"], 1, "Duce comenzi spre mușchi."),
 ("maduva", "Lichidul cefalorahidian circulă:", ["în vasele de sânge", "între meninge", "în stomac", "în oase"], 1, "Amortizează encefalul și măduva."),
 ("maduva", "Nervul spinal este mixt pentru că:", ["are mielină", "are o rădăcină senzitivă și una motoare", "pleacă din creier", "e foarte lung"], 1, "Cele două rădăcini se unesc."),
 ("encefalul", "Din trunchiul cerebral NU face parte:", ["bulbul", "puntea", "mezencefalul", "cerebelul"], 3, "Cerebelul e separat, în spate."),
 ("encefalul", "Centrul auzului este în lobul:", ["temporal", "occipital", "frontal", "parietal"], 0, "Deasupra urechii."),
 ("encefalul", "Talamusul și hipotalamusul fac parte din:", ["trunchiul cerebral", "diencefal", "cerebel", "măduvă"], 1, "Diencefalul."),
 ("vegetativ", "Ramura „odihnă și digestie” este:", ["simpaticul", "parasimpaticul", "somaticul", "cerebelul"], 1, "Parasimpaticul."),
 ("vegetativ", "Simpaticul face bronhiile:", ["să se strâmteze", "să se dilate", "să dispară", "să secrete salivă"], 1, "Intră mai mult aer."),
 ("igiena-nervos", "Un adolescent de 14 ani are nevoie, pe noapte, de:", ["5–6 ore", "8–10 ore", "12–14 ore", "3 ore"], 1, "8–10 ore între 13 și 18 ani."),
]
B = [
 ("neuronul", "Dendritele primesc impulsul.", True, "Axonul îl duce mai departe."),
 ("neuronul", "Prin sinapsă impulsul trece în ambele sensuri.", False, "Într-un singur sens."),
 ("maduva", "Măduva spinării se termină cam la a doua vertebră lombară.", True, "Mai jos coboară doar nervii."),
 ("maduva", "Substanța albă a măduvei conține corpurile neuronilor.", False, "Le conține substanța cenușie."),
 ("encefalul", "Bulbul conține centri vitali.", True, "Respirația și inima."),
 ("encefalul", "Lobul occipital conduce mișcările voluntare.", False, "Lobul frontal; occipitalul e al văzului."),
 ("encefalul", "Cerebelul menține echilibrul.", True, "Și coordonează mișcările."),
 ("vegetativ", "Parasimpaticul încetinește bătăile inimii.", True, "„Odihnă și digestie”."),
 ("vegetativ", "Sistemul nervos vegetativ poate fi condus prin voință.", False, "Lucrează fără voia noastră."),
 ("igiena-nervos", "Alcoolul încetinește reacțiile.", True, "Încetinește transmiterea impulsurilor."),
]
C = [
 ("neuronul", "Sistemul nervos central e format din ___ și ___ spinării.", ["encefal", "măduva"], ["măduva", "nervi", "encefal", "ganglioni"], "Encefal și măduva spinării."),
 ("maduva", "Rădăcina ___ e senzitivă, iar cea ___ e motoare.", ["posterioară", "anterioară"], ["anterioară", "posterioară", "laterală", "centrală"], "Bell-Magendie."),
 ("encefalul", "Echilibrul ține de ___, iar văzul de lobul ___.", ["cerebel", "occipital"], ["occipital", "frontal", "cerebel", "bulb"], "Cerebel; occipital."),
 ("vegetativ", "Simpaticul ___ pupila, iar parasimpaticul o ___.", ["dilată", "micșorează"], ["micșorează", "colorează", "dilată", "închide"], "Efecte opuse."),
 ("encefalul", "Centrii respirației sunt în ___, iar setea e reglată de ___.", ["bulb", "hipotalamus"], ["hipotalamus", "cerebel", "bulb", "lobul temporal"], "Bulb; hipotalamus."),
]
D = [
 ("neuronul", "Asociază partea neuronului cu rolul ei.", ["dendrita", "axonul", "teaca de mielină"], ["primește impulsul", "duce impulsul", "grăbește impulsul"], ["duce impulsul", "grăbește impulsul", "primește impulsul", "produce hormoni"], "Partea", "Rolul", "Dendrita primește, axonul duce, mielina grăbește."),
 ("encefalul", "Asociază lobul cu funcția.", ["frontal", "temporal", "occipital"], ["mișcări voluntare", "auz", "văz"], ["văz", "auz", "mișcări voluntare", "echilibru"], "Lobul", "Funcția", "Frontal, temporal, occipital."),
 ("encefalul", "Asociază partea encefalului cu rolul ei.", ["bulbul", "cerebelul", "hipotalamusul"], ["centrul respirației", "echilibrul", "temperatura corpului"], ["echilibrul", "temperatura corpului", "centrul respirației", "auzul"], "Partea", "Rolul", "Centri vitali, coordonare, reglare."),
 ("vegetativ", "Asociază situația cu ramura care domină.", ["fugi de un câine", "dormi după masă", "ridici mâna voluntar"], ["simpaticul", "parasimpaticul", "sistemul somatic"], ["sistemul somatic", "simpaticul", "parasimpaticul", "cerebelul"], "Situația", "Ramura", "Pericol, odihnă, mișcare voluntară."),
 ("maduva", "Asociază partea măduvei cu ce conține.", ["substanța cenușie", "substanța albă", "rădăcina posterioară"], ["corpuri de neuroni", "axoni cu mielină", "ganglionul spinal"], ["axoni cu mielină", "ganglionul spinal", "corpuri de neuroni", "lichid sinovial"], "Partea", "Conține", "Cenușie, albă, rădăcină."),
]
E_ = [
 ("n", "neuronul", "Un impuls parcurge 1,2 m pe o fibră cu mielină, cu 80 m/s. În câte secunde? (cu trei zecimale)", 1.2 / 80, "s", "t = 1,2 / 80 = 0,015 s."),
 ("n", "neuronul", "Același drum de 1,2 m, pe o fibră fără mielină, cu 1,5 m/s. În câte secunde?", 1.2 / 1.5, "s", "t = 1,2 / 1,5 = 0,8 s."),
 ("t", "maduva", "Un om nu mai simte piciorul și nu are reflex rotulian, dar își poate mișca piciorul voluntar. Ce s-a lezat?", ["rădăcina anterioară", "rădăcina posterioară", "cerebelul", "lobul occipital"], 1, "Calea senzitivă e întreruptă."),
 ("t", "encefalul", "După o lovitură la ceafă, un om vede încețoșat, deși ochii sunt sănătoși. Ce zonă a fost afectată probabil?", ["lobul frontal", "lobul occipital", "bulbul", "cerebelul"], 1, "Centrul văzului."),
 ("t", "encefalul", "Un om merge clătinat și nu-și poate coordona mișcările după un accident vascular. Ce parte e afectată probabil?", ["cerebelul", "lobul temporal", "hipofiza", "măduva lombară"], 0, "Coordonarea și echilibrul."),
 ("n", "igiena-nervos", "Te trezești la 6:30. Câte ore dormi dacă te culci la 21:30?", 9, "ore", "De la 21:30 la 6:30 sunt 9 ore."),
 ("t", "vegetativ", "Înainte de un concurs ai gura uscată și inima bate repede. Ce ramură domină?", ["parasimpaticul", "simpaticul", "somaticul", "niciuna"], 1, "„Luptă sau fugi”."),
 ("t", "igiena-nervos", "Ce obicei ajută cel mai mult memoria înaintea unui test?", ["să înveți toată noaptea", "să dormi destul", "o băutură energizantă", "să stai pe telefon până târziu"], 1, "Somnul fixează ce ai învățat."),
]
q = {}
for i, (l, t, o, a, e) in enumerate(A): q[f"bi2-a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
for i, (l, t, a, e) in enumerate(B): q[f"bi2-b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
for i, (l, t, a, o, e) in enumerate(C): q[f"bi2-c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
for i, (l, t, left, a, right, ha, hb, e) in enumerate(D): q[f"bi2-d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l}
for i, x in enumerate(E_):
    if x[0] == "t": _, l, t, o, a, e = x; q[f"bi2-e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    else: _, l, t, a, u, e = x; q[f"bi2-e{i+1:02}"] = {"t": "num", "q": t, "a": round(a, 4), "u": u, "tol": 0.05 if a > 0.1 else 0.0015, "e": e, "lectie": l}
for k, v in q.items():
    if v["t"] == "match": assert len(set(v["a"])) == 3 and all(x in v["right"] for x in v["a"]), k
    if v["t"] == "fill": assert all(x in v["o"] for x in v["a"]), k
tests = []
for k in range(10):
    a = [f"bi2-a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]; b = [f"bi2-b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
    tests.append([{"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
        {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
        {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"bi2-c{k % 5 + 1:02}"]},
        {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"bi2-d{k % 5 + 1:02}"]},
        {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"bi2-e{k % 8 + 1:02}"]}])
T = {"key": "biologie-7-u2", "unit": 2, "unitTitle": "Sistemul nervos", "time": 30, "tests": tests, "q": q,
     "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
open(Path(__file__).resolve().parents[2] / "assets/data/biologie/teste-u2.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(q))
