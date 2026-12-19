"""Generează testele cu notă (assets/data/biologie/teste-uN.js). Rulare: python3 tools/teste/teste_bio_u4.py"""
import json
from pathlib import Path
L = {"hipofiza": "Glandele endocrine. Hipofiza", "tiroida": "Glanda tiroidă", "suprarenalele": "Glandele suprarenale", "pancreasul": "Pancreasul endocrin"}
A = [
 ("hipofiza", "Glandele care își varsă produsul printr-un canal se numesc:", ["endocrine", "exocrine", "mixte", "hormonale"], 1, "Ex.: glandele sudoripare, salivare."),
 ("hipofiza", "Hipofiza se află:", ["la baza creierului", "în fața traheii", "deasupra rinichilor", "în spatele stomacului"], 0, "Legată de hipotalamus printr-o tijă."),
 ("hipofiza", "Gigantismul apare la:", ["hiposecreția hormonului de creștere la copil", "hipersecreția hormonului de creștere la copil", "hipersecreția tiroidiană", "lipsa insulinei"], 1, "Oasele lungi cresc mult."),
 ("tiroida", "Mixedemul apare la:", ["adultul cu prea puțini hormoni tiroidieni", "copilul cu prea mult hormon de creștere", "adultul cu prea mult cortizol", "lipsa insulinei"], 0, "Umflare, frig, inimă lentă."),
 ("tiroida", "Tiroida are nevoie pentru hormonii ei de:", ["iod", "glucoză", "calciu", "fier"], 0, "Iodul din hrană și sare."),
 ("tiroida", "Cretinismul este asociat cu:", ["nanismul hipofizar", "nanismul tiroidian", "acromegalia", "boala Addison"], 1, "Copil mic, disproporționat, întârziere mintală."),
 ("suprarenalele", "Hormonul reacției „luptă sau fugi” este:", ["insulina", "adrenalina", "vasopresina", "glucagonul"], 1, "Din medulara suprarenalei."),
 ("suprarenalele", "Cortizolul este produs de:", ["medulara suprarenalei", "corticala suprarenalei", "hipofiză", "pancreas"], 1, "Partea din afară."),
 ("suprarenalele", "Boala Addison apare la:", ["prea mult cortizol", "prea puțin cortizol", "prea multă adrenalină", "prea puțină insulină"], 1, "Tensiune mică, piele închisă."),
 ("pancreasul", "Hormonul care scade glicemia este:", ["glucagonul", "insulina", "adrenalina", "cortizolul"], 1, "Glucoza intră în celule."),
 ("pancreasul", "Insulele lui Langerhans se află în:", ["ficat", "pancreas", "tiroidă", "suprarenale"], 1, "Partea endocrină a pancreasului."),
 ("pancreasul", "Pancreasul se află:", ["în spatele stomacului", "deasupra rinichilor", "în gât", "în craniu"], 0, "Între duoden și splină."),
]
B = [
 ("hipofiza", "Hormonii sunt transportați de sânge.", True, "Glandele endocrine n-au canal."),
 ("hipofiza", "Acromegalia apare la copii.", False, "La adulți; la copii apare gigantismul."),
 ("hipofiza", "Vasopresina ajută rinichii să rețină apa.", True, "Lipsa ei dă diabet insipid."),
 ("tiroida", "Boala Basedow-Graves vine din prea mulți hormoni tiroidieni.", True, "Gușă, exoftalmie, slăbire."),
 ("tiroida", "Gușa endemică se datorează lipsei de iod.", True, "Se previne cu sare iodată."),
 ("tiroida", "Paratiroidele se află în fața tiroidei.", False, "În spatele ei."),
 ("suprarenalele", "Adrenalina dilată pupilele.", True, "Intră mai multă lumină."),
 ("suprarenalele", "Suprarenalele fac parte din rinichi.", False, "Sunt glande separate, deasupra rinichilor."),
 ("pancreasul", "Glucagonul crește glicemia.", True, "Ficatul eliberează glucoză."),
 ("pancreasul", "Diabetul zaharat se datorează prea multei insuline.", False, "Prea puținei insuline."),
]
C = [
 ("hipofiza", "Glandele endocrine varsă ___ direct în ___.", ["hormoni", "sânge"], ["sânge", "hormoni", "canal", "urină"], "Hormoni în sânge."),
 ("tiroida", "Lipsa iodului produce ___ endemică, prevenită cu sare ___.", ["gușa", "iodată"], ["iodată", "gușa", "dulce", "acromegalia"], "Gușa; sare iodată."),
 ("suprarenalele", "Medulara suprarenalei face ___, iar corticala face ___.", ["adrenalină", "cortizol"], ["cortizol", "insulină", "adrenalină", "vasopresină"], "Adrenalina în centru, cortizolul la exterior."),
 ("pancreasul", "___ scade glicemia, iar ___ o crește.", ["insulina", "glucagonul"], ["glucagonul", "adrenalina", "insulina", "tiroxina"], "Doi hormoni cu efecte opuse."),
 ("hipofiza", "Hipofiza este comandată de ___; prea mult hormon de creștere la adult produce ___.", ["hipotalamus", "acromegalie"], ["acromegalie", "hipotalamus", "cerebel", "nanism"], "Hipotalamus; acromegalie."),
]
D = [
 ("hipofiza", "Asociază glanda cu locul ei.", ["hipofiza", "tiroida", "suprarenalele"], ["baza creierului", "în fața traheii", "deasupra rinichilor"], ["baza creierului", "deasupra rinichilor", "în fața traheii", "în spatele stomacului"], "Glanda", "Locul", "Fiecare glandă are locul ei."),
 ("tiroida", "Asociază boala cu cauza ei.", ["mixedem", "boala Basedow-Graves", "gigantism"], ["prea puțini hormoni tiroidieni la adult", "prea mulți hormoni tiroidieni", "prea mult hormon de creștere la copil"], ["prea mult hormon de creștere la copil", "prea mulți hormoni tiroidieni", "prea puțini hormoni tiroidieni la adult", "prea puțină insulină"], "Boala", "Cauza", "Hipo- și hipersecreții."),
 ("suprarenalele", "Asociază hormonul cu glanda.", ["adrenalina", "insulina", "vasopresina"], ["suprarenalele", "pancreasul", "hipofiza"], ["hipofiza", "pancreasul", "suprarenalele", "tiroida"], "Hormonul", "Glanda", "Vasopresina e păstrată și eliberată de hipofiză."),
 ("pancreasul", "Asociază situația cu efectul ei.", ["prea puțină insulină", "prea multă insulină", "prea puțin cortizol"], ["diabet zaharat", "hipoglicemie", "boala Addison"], ["boala Addison", "hipoglicemie", "diabet zaharat", "acromegalie"], "Situația", "Efectul", "Insulina și cortizolul."),
 ("hipofiza", "Asociază tipul de glandă cu un exemplu.", ["exocrină", "endocrină", "mixtă"], ["glanda salivară", "tiroida", "pancreasul"], ["pancreasul", "glanda salivară", "tiroida", "ficatul"], "Tipul", "Exemplu", "Canal, fără canal, ambele."),
]
E_ = [
 ("n", "suprarenalele", "Ai numărat 18 bătăi ale inimii în 15 secunde. Care este pulsul pe minut?", 18 * 4, "bătăi/min", "18 · 4 = 72 de bătăi pe minut."),
 ("n", "pancreasul", "O glicemie de 1,2 g/l cât înseamnă în mg/dl? (1 g/l = 100 mg/dl)", round(1.2 * 100), "mg/dl", "1,2 · 100 = 120 mg/dl."),
 ("t", "hipofiza", "Un bărbat de 40 de ani observă că îi rămân mici inelele și pantofii, iar falca i s-a mărit. Înălțimea nu s-a schimbat. Ce glandă și ce boală?", ["tiroida, mixedem", "hipofiza, acromegalie", "suprarenalele, Cushing", "pancreasul, diabet"], 1, "Prea mult hormon de creștere la adult."),
 ("t", "tiroida", "Într-un sat de munte, mulți oameni au gâtul umflat. Ce măsură îi ajută cel mai bine?", ["mai mult zahăr", "sare iodată", "injecții cu insulină", "mai puțină apă"], 1, "Gușa endemică vine din lipsa iodului."),
 ("t", "suprarenalele", "Un câine te latră brusc. Care schimbare NU apare datorită adrenalinei?", ["inima bate mai repede", "pupilele se dilată", "respirația se rărește", "mușchii primesc mai multă glucoză"], 2, "Respirația se grăbește."),
 ("n", "pancreasul", "Glicemia pe nemâncate e 135 mg/dl. Cu cât depășește pragul de diabet de 126 mg/dl? (mg/dl)", 135 - 126, "mg/dl", "135 − 126 = 9 mg/dl."),
 ("t", "pancreasul", "Un copil cu diabet de tip 1 își face injecții. Ce conțin?", ["glucagon", "insulină", "adrenalină", "iod"], 1, "Pancreasul lui nu mai face insulină."),
 ("t", "tiroida", "Un adult slăbește, transpiră, are inima rapidă și ochi ieșiți în afară. Diagnosticul probabil:", ["mixedem", "boala Basedow-Graves", "boala Addison", "acromegalie"], 1, "Prea mulți hormoni tiroidieni."),
]
q = {}
for i, (l, t, o, a, e) in enumerate(A): q[f"bi4-a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
for i, (l, t, a, e) in enumerate(B): q[f"bi4-b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
for i, (l, t, a, o, e) in enumerate(C): q[f"bi4-c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
for i, (l, t, left, a, right, ha, hb, e) in enumerate(D): q[f"bi4-d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l}
for i, x in enumerate(E_):
    if x[0] == "t": _, l, t, o, a, e = x; q[f"bi4-e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    else: _, l, t, a, u, e = x; q[f"bi4-e{i+1:02}"] = {"t": "num", "q": t, "a": a, "u": u, "tol": 0.05, "e": e, "lectie": l}
for k, v in q.items():
    if v["t"] == "match": assert sorted(v["a"]) == sorted(set(v["a"])) and all(x in v["right"] for x in v["a"]), k
    if v["t"] == "fill": assert all(x in v["o"] for x in v["a"]), k
tests = []
for k in range(10):
    a = [f"bi4-a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]; b = [f"bi4-b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
    tests.append([{"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
        {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
        {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"bi4-c{k % 5 + 1:02}"]},
        {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"bi4-d{k % 5 + 1:02}"]},
        {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"bi4-e{k % 8 + 1:02}"]}])
T = {"key": "biologie-7-u4", "unit": 4, "unitTitle": "Glandele endocrine", "time": 30, "tests": tests, "q": q,
     "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
open(Path(__file__).resolve().parents[2] / "assets/data/biologie/teste-u4.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(q))
