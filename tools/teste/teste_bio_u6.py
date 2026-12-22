"""Generează testele cu notă (assets/data/biologie/teste-u6.js). Rulare: python3 tools/teste/teste_bio_u6.py"""
import json
from pathlib import Path
from datetime import date, timedelta
L = {"reproducerea": "Sistemul reproducător", "pubertatea": "Pubertatea", "dezvoltarea": "De la o celulă la un bebeluș", "igiena-reproducerii": "Igiena sistemului reproducător"}
A = [
 ("reproducerea", "Gameții feminini se formează în:", ["uter", "ovare", "trompe", "placentă"], 1, "Ovarele fac ovule."),
 ("reproducerea", "Spermatozoizii se formează în:", ["prostată", "testicule", "rinichi", "vezică"], 1, "Și testosteronul."),
 ("reproducerea", "Celula-ou are:", ["23 de cromozomi", "46 de cromozomi", "92 de cromozomi", "un cromozom"], 1, "23 + 23."),
 ("reproducerea", "Organul în care se dezvoltă copilul este:", ["ovarul", "uterul", "trompa", "stomacul"], 1, "Organ muscular."),
 ("pubertatea", "Hormonii care pornesc gonadele la pubertate vin de la:", ["pancreas", "hipofiză", "tiroidă", "suprarenale"], 1, "La semnalul hipotalamusului."),
 ("pubertatea", "Estrogenii sunt produși de:", ["testicule", "ovare", "ficat", "rinichi"], 1, "Hormoni sexuali feminini."),
 ("pubertatea", "La băieți, pubertatea începe de obicei între:", ["5 și 7 ani", "9 și 14 ani", "18 și 20 de ani", "2 și 4 ani"], 1, "Interval larg."),
 ("dezvoltarea", "Fătul e legat de placentă prin:", ["trompa uterină", "cordonul ombilical", "lichidul amniotic", "ovar"], 1, "Ombilicul e locul unde era prins."),
 ("dezvoltarea", "Inima embrionului începe să bată cam în săptămâna:", ["a patra de la fecundație", "a 30-a", "a 38-a", "după naștere"], 0, "Foarte devreme."),
 ("dezvoltarea", "De la ce săptămână de la fecundație embrionul se numește făt?", ["a doua", "a noua", "a 30-a", "a 38-a"], 1, "După primele 8 săptămâni."),
 ("igiena-reproducerii", "Se pot preveni prin vaccinare:", ["HPV și hepatita B", "doar gripa", "acneea", "pubertatea"], 0, "Două vaccinuri importante."),
 ("igiena-reproducerii", "Dacă cineva îți cere online poze care te fac să te simți inconfortabil:", ["trimiți ca să nu-l superi", "refuzi și spui unui adult de încredere", "nu spui nimănui", "ștergi telefonul"], 1, "Poți suna și la 116 111."),
]
B = [
 ("reproducerea", "Gonadele sunt glande mixte.", True, "Gameți și hormoni."),
 ("reproducerea", "Fecundația are loc de obicei în uter.", False, "În trompa uterină."),
 ("reproducerea", "Progesteronul este un hormon produs de ovare.", True, "Alături de estrogeni."),
 ("pubertatea", "Puseul de creștere apare la pubertate.", True, "În anul cel mai rapid, mulți copii cresc cu 8–10 cm."),
 ("pubertatea", "Pubertatea începe la toți copiii la aceeași vârstă.", False, "Fiecare are ritmul lui."),
 ("dezvoltarea", "Placenta permite trecerea oxigenului de la mamă la făt.", True, "Și a hranei."),
 ("dezvoltarea", "Fătul respiră aer în uter.", False, "Plămânii sunt plini cu lichid."),
 ("dezvoltarea", "Oxitocina întărește contracțiile uterului la naștere.", True, "Eliberată de hipofiză."),
 ("igiena-reproducerii", "Multe infecții transmise sexual pot să nu dea semne.", True, "Se află prin analize."),
 ("igiena-reproducerii", "Vaccinul HPV conține virusul viu, capabil să se înmulțească.", False, "Doar învelișul gol."),
]
C = [
 ("reproducerea", "Ovarele produc ___, iar testiculele produc ___.", ["ovule", "spermatozoizi"], ["spermatozoizi", "hormoni tiroidieni", "ovule", "anticorpi"], "Gameții."),
 ("reproducerea", "Gameții au ___ de cromozomi, iar celula-ou are ___.", ["23", "46"], ["46", "12", "23", "92"], "Jumătate și întreg."),
 ("pubertatea", "Testiculele fac ___, iar ovarele fac ___.", ["testosteron", "estrogeni"], ["estrogeni", "insulină", "testosteron", "adrenalină"], "Hormonii sexuali."),
 ("dezvoltarea", "Fătul primește oxigen prin ___ și plutește în lichidul ___.", ["placentă", "amniotic"], ["amniotic", "sinovial", "placentă", "plămâni"], "Placenta; lichidul amniotic."),
 ("igiena-reproducerii", "Vaccinul ___ apără de un virus care poate produce cancer, iar Telefonul Copilului este ___.", ["HPV", "116 111"], ["116 111", "112", "HPV", "BCG"], "HPV; 116 111."),
]
D = [
 ("reproducerea", "Asociază organul cu rolul.", ["ovarul", "trompa uterină", "uterul"], ["produce ovule", "locul fecundației", "locul dezvoltării copilului"], ["locul dezvoltării copilului", "produce ovule", "locul fecundației", "produce insulină"], "Organul", "Rolul", "Drumul ovulului."),
 ("pubertatea", "Asociază schimbarea cu cauza.", ["vocea mai groasă", "acneea", "puseul de creștere"], ["crește laringele", "glandele sebacee lucrează mai mult", "hormonii de creștere și sexuali"], ["hormonii de creștere și sexuali", "crește laringele", "glandele sebacee lucrează mai mult", "lipsa iodului"], "Schimbarea", "Cauza", "Hormonii pubertății."),
 ("dezvoltarea", "Asociază structura cu rolul.", ["placenta", "cordonul ombilical", "lichidul amniotic"], ["schimbul de substanțe cu mama", "leagă fătul de placentă", "apără fătul"], ["apără fătul", "schimbul de substanțe cu mama", "leagă fătul de placentă", "face anticorpi"], "Structura", "Rolul", "Viața în uter."),
 ("dezvoltarea", "Asociază etapa cu perioada.", ["celula-ou", "embrionul", "fătul"], ["imediat după fecundație", "primele 8 săptămâni", "din săptămâna 9 până la naștere"], ["din săptămâna 9 până la naștere", "imediat după fecundație", "primele 8 săptămâni", "după naștere"], "Etapa", "Perioada", "Trei etape."),
 ("igiena-reproducerii", "Asociază măsura cu ce previne.", ["vaccinul HPV", "vaccinul hepatitei B", "dușul zilnic"], ["anumite cancere", "o boală de ficat", "mirosul neplăcut și iritațiile"], ["o boală de ficat", "anumite cancere", "mirosul neplăcut și iritațiile", "miopia"], "Măsura", "Previne", "Igienă și vaccinare."),
]
E_ = [
 ("n", "reproducerea", "Câți cromozomi are celula-ou, dacă fiecare gamet are 23?", 23 + 23, "", "23 + 23 = 46."),
 ("n", "dezvoltarea", "O sarcină durează cam 266 de zile de la fecundație. Câte săptămâni înseamnă?", 266 / 7, "săptămâni", "266 / 7 = 38."),
 ("n", "dezvoltarea", "Medicii numără cu 2 săptămâni mai mult decât de la fecundație. La 30 de săptămâni de la fecundație, ce săptămână spune medicul?", 30 + 2, "", "30 + 2 = 32."),
 ("t", "dezvoltarea", "De ce nu e bine ca o femeie însărcinată să fumeze?", ["fumul nu ajunge la făt", "nicotina și alte substanțe trec prin placentă la făt", "fumatul ajută plămânii fătului", "nu contează"], 1, "Placenta nu oprește toate substanțele."),
 ("t", "pubertatea", "Doi colegi de 12 ani: unul a crescut mult, celălalt deloc încă. Ce e corect?", ["unul e bolnav", "pubertatea începe la vârste diferite, e normal", "unul mănâncă prea puțin", "doar fetele cresc"], 1, "Intervalul normal e larg."),
 ("t", "igiena-reproducerii", "De ce se recomandă vaccinul HPV la 9–14 ani, nu mai târziu?", ["e mai ieftin", "e mai eficient înainte de orice contact cu virusul", "copiii nu se îmbolnăvesc", "nu e nevoie de el"], 1, "Prevenire, nu tratament."),
 ("t", "reproducerea", "De ce testiculele stau în afara cavității abdominale?", ["sunt prea mari", "spermatozoizii se formează mai bine la o temperatură puțin mai mică", "fac insulină", "întâmplător"], 1, "Temperatura contează."),
 ("t", "dezvoltarea", "Ce se întâmplă cu plămânii copilului la naștere?", ["rămân plini cu lichid", "se umplu cu aer la primul plâns", "se formează abia atunci", "nu se schimbă"], 1, "Până atunci oxigenul venea prin placentă."),
]
assert date(2026, 1, 1) + timedelta(days=266) == date(2026, 9, 24)
q = {}
for i, (l, t, o, a, e) in enumerate(A): q[f"bi6-a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
for i, (l, t, a, e) in enumerate(B): q[f"bi6-b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
for i, (l, t, a, o, e) in enumerate(C): q[f"bi6-c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
for i, (l, t, left, a, right, ha, hb, e) in enumerate(D): q[f"bi6-d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l}
for i, x in enumerate(E_):
    if x[0] == "t": _, l, t, o, a, e = x; q[f"bi6-e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    else: _, l, t, a, u, e = x; q[f"bi6-e{i+1:02}"] = {"t": "num", "q": t, "a": round(a, 4), "u": u, "tol": 0.05 if a > 0.1 else 0.0015, "e": e, "lectie": l}
for k, v in q.items():
    if v["t"] == "match": assert len(set(v["a"])) == 3 and all(x in v["right"] for x in v["a"]), k
    if v["t"] == "fill": assert all(x in v["o"] for x in v["a"]), k
tests = []
for k in range(10):
    a = [f"bi6-a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]; b = [f"bi6-b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
    tests.append([{"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
        {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
        {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"bi6-c{k % 5 + 1:02}"]},
        {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"bi6-d{k % 5 + 1:02}"]},
        {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"bi6-e{k % 8 + 1:02}"]}])
T = {"key": "biologie-7-u6", "unit": 6, "unitTitle": "Reproducerea", "time": 30, "tests": tests, "q": q,
     "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
open(Path(__file__).resolve().parents[2] / "assets/data/biologie/teste-u6.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(q))
