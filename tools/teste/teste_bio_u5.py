"""Generează testele cu notă (assets/data/biologie/teste-uN.js). Rulare: python3 tools/teste/teste_bio_u5.py"""
import json
from pathlib import Path
import math
L = {"oasele": "Sistemul osos", "muschii": "Sistemul muscular", "articulatiile": "Articulațiile", "igiena-locomotor": "Igiena sistemului locomotor",
     "locomotia-vertebrate": "Locomoția la vertebrate", "integrarea": "Integrarea funcțiilor de relație"}
A = [
 ("oasele", "Partea osului lung care îl hrănește și îl face să crească în grosime este:", ["periostul", "măduva galbenă", "cartilajul articular", "osul spongios"], 0, "Periostul are vase și nervi."),
 ("oasele", "Coloana vertebrală are în zona lombară:", ["7 vertebre", "12 vertebre", "5 vertebre", "3 vertebre"], 2, "7 cervicale, 12 toracale, 5 lombare."),
 ("oasele", "Osul ars în flacără devine sfărâmicios pentru că:", ["pierde sărurile minerale", "pierde substanța organică", "se umple cu aer", "absoarbe apă"], 1, "Focul arde oseina."),
 ("muschii", "Partea activă a sistemului locomotor este formată din:", ["oase", "mușchi", "ligamente", "cartilaje"], 1, "Oasele sunt partea pasivă."),
 ("muschii", "Tricepsul brahial:", ["îndoaie cotul", "întinde cotul", "ridică umărul", "închide mâna"], 1, "E antagonistul bicepsului."),
 ("muschii", "Proprietatea mușchiului de a rămâne ușor încordat în repaus se numește:", ["contractilitate", "elasticitate", "tonicitate", "excitabilitate"], 2, "Tonusul muscular."),
 ("articulatiile", "Genunchiul funcționează mai ales ca articulație:", ["sferică", "de tip balama", "fixă", "pivot"], 1, "Îndoire și întindere."),
 ("articulatiile", "Când întorci palma în sus și în jos lucrează o articulație de tip:", ["pivot, între radius și ulnă", "sferică", "fixă", "în șa"], 0, "Radiusul se rotește în jurul ulnei."),
 ("igiena-locomotor", "Spatele cocoșat corespunde:", ["scoliozei", "cifozei", "lordozei", "entorsei"], 1, "Curbura toracală accentuată."),
 ("igiena-locomotor", "„Scrântirea” gleznei este de obicei:", ["o fractură", "o entorsă", "o luxație", "o scolioză"], 1, "Ligamentele se întind sau se rup."),
 ("locomotia-vertebrate", "Câinele este:", ["plantigrad", "digitigrad", "unguligrad", "fără membre"], 1, "Calcă pe degete."),
 ("integrarea", "Neuronul care duce impulsul de la receptor la centrul nervos formează calea:", ["eferentă", "aferentă", "motoare", "efectoare"], 1, "Aferentă: spre centru."),
]
B = [
 ("oasele", "Măduva roșie produce celulele sângelui.", True, "Se află în osul spongios."),
 ("oasele", "Omoplatul este un os lung.", False, "Este un os lat."),
 ("muschii", "Mușchiul cardiac obosește repede.", False, "Lucrează toată viața fără să obosească."),
 ("muschii", "Bicepsul și tricepsul sunt mușchi antagoniști.", True, "Unul îndoaie, celălalt întinde cotul."),
 ("articulatiile", "Lichidul sinovial este produs de membrana sinovială.", True, "Unge cartilajele."),
 ("articulatiile", "Între oasele craniului sunt articulații mobile.", False, "Sunt fixe: suturi."),
 ("igiena-locomotor", "Luxația înseamnă ieșirea unui os din articulație.", True, "O pune la loc doar medicul."),
 ("locomotia-vertebrate", "Liliacul zboară cu aripi acoperite de pene.", False, "Aripa lui e o membrană de piele."),
 ("locomotia-vertebrate", "Peștii au corp fusiform, potrivit pentru înot.", True, "Și înotătoare."),
 ("integrarea", "În arcul reflex, efectorul poate fi o glandă.", True, "Sau un mușchi."),
]
C = [
 ("oasele", "Osul are substanțe organice, ca ___, care îi dau elasticitate, și săruri ___, care îi dau duritate.", ["oseina", "minerale"], ["minerale", "oseina", "grăsimi", "vitamine"], "Oseina și sărurile minerale."),
 ("muschii", "Mușchiul se prinde de os prin ___, iar inima are mușchi ___.", ["tendoane", "cardiac"], ["cardiac", "ligamente", "neted", "tendoane"], "Tendoanele; mușchiul cardiac."),
 ("articulatiile", "Oasele unei articulații mobile sunt ținute împreună de ___, iar frecarea e redusă de lichidul ___.", ["ligamente", "sinovial"], ["ligamente", "sanguin", "sinovial", "tendoane"], "Ligamentele; lichidul sinovial."),
 ("igiena-locomotor", "Curbura laterală a coloanei este ___, iar ruperea unui os este ___.", ["scolioza", "fractura"], ["entorsa", "fractura", "lordoza", "scolioza"], "Scolioza; fractura."),
 ("integrarea", "Arcul reflex începe cu ___ și se termină cu ___.", ["receptorul", "efectorul"], ["centrul", "efectorul", "nervul", "receptorul"], "Receptor ... efector."),
]
D = [
 ("oasele", "Asociază regiunea scheletului cu un os din ea.", ["craniul", "membrul inferior", "cutia toracică"], ["mandibula", "femurul", "sternul"], ["femurul", "humerusul", "mandibula", "sternul"], "Regiunea", "Osul", "Mandibula: craniu; femurul: picior; sternul: torace."),
 ("articulatiile", "Asociază articulația cu tipul ei.", ["umărul", "cotul", "suturile craniului"], ["sferică", "balama", "fixă"], ["balama", "fixă", "semimobilă", "sferică"], "Articulația", "Tipul", "Umăr: sferică; cot: balama; craniu: fixă."),
 ("muschii", "Asociază tipul de mușchi cu locul lui.", ["striat scheletic", "neted", "cardiac"], ["biceps", "peretele stomacului", "inima"], ["biceps", "inima", "peretele stomacului", "tendon"], "Tipul", "Unde", "Scheletic: biceps; neted: stomac; cardiac: inimă."),
 ("locomotia-vertebrate", "Asociază animalul cu felul în care calcă.", ["ursul", "pisica", "calul"], ["plantigrad", "digitigrad", "unguligrad"], ["digitigrad", "plantigrad", "pe coadă", "unguligrad"], "Animalul", "Cum calcă", "Urs: talpa; pisică: degetele; cal: copita."),
 ("igiena-locomotor", "Asociază accidentul cu ce se lezează.", ["fractura", "entorsa", "luxația"], ["osul se rupe", "ligamentele", "osul iese din articulație"], ["ligamentele", "mușchiul cardiac", "osul iese din articulație", "osul se rupe"], "Accidentul", "Ce se întâmplă", "Fractură: os; entorsă: ligamente; luxație: articulație."),
]
assert abs(10 * 35 / 4 - 87.5) < 1e-9 and abs(math.sqrt(2 * .196 / 9.8) - .2) < 1e-9 and round(.1 * 45, 1) == 4.5 and abs(9.8 * .15 ** 2 / 2 * 100 - 11.025) < 1e-9
E_ = [
 ("n", "muschii", "Ții 3 kg în palmă (G = 30 N), la 35 cm de cot. Bicepsul trage la 4 cm de cot. Cu ce forță trage? (N, cu o zecimală)", 262.5, "N", "F = 30 · 35 / 4 = 262,5 N."),
 ("n", "igiena-locomotor", "Un elev cântărește 45 kg. Cât poate cântări cel mult ghiozdanul, la 10% din greutatea lui? (kg)", 4.5, "kg", "45 · 10 / 100 = 4,5 kg."),
 ("n", "integrarea", "Rigla cade 19,6 cm până o prinzi. Care e timpul de reacție? (g = 9,8 m/s²)", 0.2, "s", "t = √(2 · 0,196 / 9,8) = 0,2 s."),
 ("t", "articulatiile", "Un baschetbalist se rotește pe un picior, cu brațul ridicat și mișcat în toate direcțiile. Ce tip de articulație permite mișcarea brațului?", ["balama, la cot", "sferică, la umăr", "fixă, la craniu", "semimobilă, la vertebre"], 1, "Umărul: cap rotund în cupă."),
 ("t", "oasele", "Un os de pui stă 3 zile în oțet. Ce observi și de ce?", ["se sfărâmă: pierde oseina", "se îndoaie ușor: pierde sărurile minerale", "nu se schimbă", "devine mai tare"], 1, "Oțetul dizolvă sărurile minerale."),
 ("t", "locomotia-vertebrate", "De ce zboară păsările, deși au schelet?", ["au oase pline, grele", "au oase pneumatice, ușoare, și mușchi pectorali mari prinși de carenă", "n-au deloc oase", "au membrane între degete"], 1, "Ușor și puternic."),
 ("n", "integrarea", "Cât cade o riglă în 0,15 s? (în cm, cu o zecimală; g = 9,8 m/s²)", round(9.8 * .15 ** 2 / 2 * 100, 1), "cm", "d = 9,8 · 0,15² / 2 ≈ 0,110 m, adică circa 11 cm."),
 ("t", "igiena-locomotor", "Un coleg cade și glezna i se umflă repede. Ce faci?", ["îl pui să meargă ca să treacă", "îi imobilizezi glezna, pui ceva rece și chemi un adult", "îi tragi de picior", "îi dai să mănânce"], 1, "Poate fi entorsă sau fractură."),
]
q = {}
for i, (l, t, o, a, e) in enumerate(A): q[f"bi5-a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
for i, (l, t, a, e) in enumerate(B): q[f"bi5-b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
for i, (l, t, a, o, e) in enumerate(C): q[f"bi5-c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
for i, (l, t, left, a, right, ha, hb, e) in enumerate(D): q[f"bi5-d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l}
for i, x in enumerate(E_):
    if x[0] == "t": _, l, t, o, a, e = x; q[f"bi5-e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    else: _, l, t, a, u, e = x; q[f"bi5-e{i+1:02}"] = {"t": "num", "q": t, "a": a, "u": u, "tol": 0.05 if a >= 1 else 0.005, "e": e, "lectie": l}
assert abs(30 * 35 / 4 - 262.5) < 1e-9
tests = []
for k in range(10):
    a = [f"bi5-a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]; b = [f"bi5-b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
    tests.append([{"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
        {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
        {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"bi5-c{k % 5 + 1:02}"]},
        {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"bi5-d{k % 5 + 1:02}"]},
        {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"bi5-e{k % 8 + 1:02}"]}])
T = {"key": "biologie-7-u5", "unit": 5, "unitTitle": "Locomoția și sistemul locomotor", "time": 30, "tests": tests, "q": q,
     "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
open(Path(__file__).resolve().parents[2] / "assets/data/biologie/teste-u5.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(q))
