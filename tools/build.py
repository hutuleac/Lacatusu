"""Generează paginile din chimie-7/ din fragmentele din content/.

Fiecare fragment content/<slug>.html începe cu un comentariu JSON:
<!--{"nav": [["id", "Etichetă"], ...], "three": true}-->
Restul fișierului e conținutul din <main>, plus <footer> cu sursele.
Rulare: python3 tools/build.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "chimie-7"

UNITS = [
    ("Chimia și viața. Substanțele în natură", "Unitatea 1", [
        ("laboratorul", "Laboratorul de chimie. Ustensile și reguli de protecție", "Ce faci dacă îți sare acid pe mână?", "⚗"),
        ("substante", "Materie, corp, substanță. Proprietăți", "Ce au în comun un cui și o lingură?", "Fe"),
        ("fenomene", "Fenomene fizice și fenomene chimice", "Gheața care se topește e tot apă. Hârtia arsă mai e hârtie?", "🔥"),
        ("amestecuri", "Substanțe pure și amestecuri", "Apa de la robinet e o substanță pură?", "⊕"),
        ("separare", "Separarea amestecurilor", "Cum scoți sarea din apa de mare?", "⇵"),
        ("teste-u1", "Teste recapitulative, unitatea 1", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Aerul. Apa. Solul", "Unitatea 2", [
        ("aerul", "Aerul, amestec omogen. Arderea. Poluarea", "Din ce e făcut aerul pe care îl respiri?", "O₂"),
        ("apa", "Apa în natură. Apa potabilă și apa distilată", "Câtă apă din lume poți bea, de fapt?", "H₂O"),
        ("solul", "Solul, amestec eterogen", "Ce se ascunde într-o mână de pământ?", "⛰"),
        ("solutii", "Soluții apoase. Dizolvarea", "De ce zahărul se dizolvă mai repede în ceai fierbinte?", "≈"),
        ("concentratia", "Concentrația procentuală de masă", "Ce înseamnă „ser fiziologic 0,9%”?", "c%"),
        ("teste-u2", "Teste recapitulative, unitatea 2", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Atomul. Tabelul periodic", "Unitatea 3", [
        ("atomul", "Atom. Element chimic. Simbol chimic", "Dacă atomul ar fi un stadion, nucleul ar fi o gămălie de ac", "C"),
        ("izotopi", "Izotopi. Masa atomică relativă. Mol de atomi", "Cum numeri atomii dintr-un cui fără să-i vezi?", "¹⁴C"),
        ("invelisul", "Învelișul de electroni. Configurații electronice", "De ce aleargă toți pe culoarul din interior?", "e⁻"),
        ("tabelul", "Tabelul periodic al elementelor", "Cum a „văzut” Mendeleev elemente pe care nu le descoperise nimeni?", "Md"),
        ("teste-u3", "Teste recapitulative, unitatea 3", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Ioni. Molecule. Calcule", "Unitatea 4", [
        ("metalele", "Metale. Formarea ionilor pozitivi", "De ce sodiul „aruncă” un electron?", "Na⁺"),
        ("nemetalele", "Nemetale. Formarea ionilor negativi", "Unde se duc electronii pe care îi aruncă metalele?", "Cl⁻"),
        ("compusii-ionici", "Formarea compușilor ionici", "De ce sarea uscată nu aprinde becul, dar saramura da?", "NaCl"),
        ("moleculele", "Molecule. Proprietăți fizice", "Ce faci când nimeni nu vrea să-ți dea electroni?", "H₂"),
        ("valenta", "Valența", "Câte „mâini” are un atom?", "IV"),
        ("formulele", "Formule chimice", "Cum scrii o substanță cu doar câteva litere?", "H₂O"),
        ("masa-molara", "Masă molară. Calcule cu molul", "Câte molecule înghiți cu o gură de apă?", "mol"),
        ("calcule", "Calcule pe baza formulei chimice", "Cât fier scoți dintr-o tonă de minereu?", "%"),
        ("ioni-molecule", "Recapitulare: ioni, molecule, calcule", "Ești gata de test?", "✓"),
        ("teste-u4", "Teste recapitulative, unitatea 4", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
]
ORDER = [l for _, _, ls in UNITS for l in ls]
TITLES = {s: t for s, t, _, _ in ORDER}

FAVICON = ("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E"
           "%3Ccircle cx=%2216%22 cy=%2216%22 r=%2215%22 fill=%22%230b1020%22/%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%225%22 fill=%22%23ff6b5e%22/%3E"
           "%3Ccircle cx=%2227%22 cy=%2216%22 r=%223%22 fill=%22%23ffd23f%22/%3E%3C/svg%3E")
LIBS = {
    "three": {"three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
              "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"},
    "gsap": {"gsap": "https://cdn.jsdelivr.net/npm/gsap@3.13.0/+esm"},
}


def importmap(meta):
    imports = {k: v for lib, m in LIBS.items() if meta.get(lib) for k, v in m.items()}
    return f'<script type="importmap">{json.dumps({"imports": imports})}</script>\n' if imports else ""


def head(title, desc, meta=None):
    return f"""<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#0b1020">
<link rel="icon" href="{FAVICON}">
<script>document.documentElement.classList.add("js")</script>
<link rel="preload" href="../assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/css/app.css">
{importmap(meta or {})}</head>
<body>
"""


def lesson_page(slug, short, meta, body):
    i = [s for s, *_ in ORDER].index(slug)
    nxt = ORDER[i + 1] if i + 1 < len(ORDER) else None
    nav = "".join(f'<a href="#{a}">{b}</a>' for a, b in meta.get("nav", []))
    title = TITLES[slug]
    main, footer = body.split("<footer>", 1) if "<footer>" in body else (body, "")
    next_btn = (f'<a class="btn" href="{nxt[0]}.html">Mai departe: {nxt[1]} →</a>' if nxt else "")
    return (head(f"{title} · Chimie clasa a VII-a · Învață altfel", meta["desc"], meta) +
            f"""<header class="top"><div class="wrap">
  <a href="index.html">Chimie 7 <span class="crumb">/ {short}</span></a>
  <nav aria-label="Secțiuni">{nav}</nav>
  <div class="bar" id="bar"></div>
</div></header>
<main>
{main.strip()}
<section class="next"><div class="wrap row">{next_btn}<a class="btn ghost" href="index.html">Toate lecțiile</a></div></section>
</main>
<footer>{footer.strip()}
<script type="module" src="../assets/js/{meta.get('js', slug)}.js"></script>
</body>
</html>
""")


UNIT_ICONS = [
    # eprubetă
    '<path d="M24 6h16M28 6v30l-12 20a4 4 0 0 0 3 6h26a4 4 0 0 0 3-6L36 36V6"/><path d="M20 48h24" opacity=".5"/><circle cx="30" cy="54" r="2" fill="currentColor"/><circle cx="37" cy="50" r="1.6" fill="currentColor"/>',
    # nor, picătură, munte
    '<path d="M14 26a8 8 0 0 1 2-15 11 11 0 0 1 21 3 7 7 0 0 1 1 12z"/><path d="M22 34c-4 6-5 9-5 11a5 5 0 0 0 10 0c0-2-1-5-5-11z"/><path d="M30 58l12-20 8 12 4-5 8 13z"/>',
    # atom
    '<circle cx="32" cy="32" r="4" fill="currentColor"/><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-60 32 32)"/>',
    # moleculă
    '<circle cx="32" cy="34" r="10"/><circle cx="12" cy="20" r="6"/><circle cx="52" cy="20" r="6"/><circle cx="32" cy="56" r="5"/><path d="M17 23l7 5M47 23l-7 5M32 44v7"/>',
]
UNIT_COLORS = ["var(--e)", "var(--acc)", "var(--p)", "var(--ok)"]


def icon(i):
    return f'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{UNIT_ICONS[i]}</svg>'


def index_page():
    tiles, sections = [], []
    for i, (name, label, lessons) in enumerate(UNITS):
        n = i + 1
        les = [l for l in lessons if not l[0].startswith("teste")]
        topics = "".join(f"<li>{t.split('.')[0]}</li>" for _, t, _, _ in les)
        tiles.append(
            f'<a class="utile" href="#u{n}" style="--c:{UNIT_COLORS[i]}" data-u="{n}">'
            f'<span class="uic">{icon(i)}</span>'
            f'<span class="ubody"><b>{name}</b><span class="umeta">{label} · {len(les)} lecții + teste</span>'
            f'<ul class="utop">{topics}</ul>'
            f'<span class="ubar"><i></i></span><span class="uprog"></span></span></a>')
        cards = "".join(
            f'<li class="{"test" if s.startswith("teste") else ""}"><a href="{s}.html" data-l="{s}">'
            f'<span class="sy">{sy}</span><b>{t}</b><small>{sub}</small><span class="st"></span></a></li>\n'
            for s, t, sub, sy in lessons)
        sections.append(
            f'<section class="usec" id="u{n}" data-u="{n}" style="--c:{UNIT_COLORS[i]}">'
            f'<div class="uhead"><span class="uic">{icon(i)}</span><h2>{name}<span>{label}</span></h2>'
            f'<a class="totop" href="#top">Sus ↑</a></div>'
            f'<ul class="cards">\n{cards}</ul></section>')
    return (head("Chimie clasa a VII-a: lecții interactive · Învață altfel",
                 "Lecții interactive gratuite de chimie pentru clasa a VII-a: laboratorul, substanțe și amestecuri, aerul, apa, solul, soluții, atomul, tabelul periodic, ioni, molecule și calcule, cu modele 3D, laboratoare și misiuni.") +
            f"""<header class="top"><div class="wrap"><a href="https://lacatusu.com/invata-altfel/index.html">Învață altfel</a><nav aria-label="Site"><a href="https://lacatusu.com/invata-altfel/index.html">Alte materii</a></nav></div></header>
<main><div class="wrap">
  <div class="hero" id="top">
    <h1>Chimie, clasa a VII-a</h1>
    <p class="lead">Patru unități, ca în manual. Alege una sau caută direct ce te interesează.</p>
    <div class="hero-row">
      <label class="search"><span class="sr">Caută o lecție</span><input id="q" type="search" placeholder="Caută: apă, atom, mol, soluții…" autocomplete="off"></label>
      <a class="btn" id="resume" href="{ORDER[0][0]}.html">Începe cu prima lecție →</a>
    </div>
  </div>
  <nav class="utiles" aria-label="Unități">
    {''.join(tiles)}
  </nav>
  <p class="none" id="none" hidden>Nicio lecție nu se potrivește. Încearcă alt cuvânt.</p>
  <div class="units">
    {''.join(sections)}
  </div>
  <section class="bonus">
    <h2>Primele 20 de elemente</h2>
    <p class="lead">Treci cu mouse-ul peste ele sau apasă pe ele.</p>
    <div class="picker" id="strip" aria-label="Primele 20 de elemente"></div>
    <p class="fb" id="stripInfo" aria-live="polite" style="color:var(--mute);font-weight:400"></p>
  </section>
</div></main>
<footer><div class="wrap">Lecțiile pornesc de la manualul de clasa a VII-a. Progresul se păstrează doar pe acest dispozitiv.</div></footer>
<script type="module" src="../assets/js/index.js"></script>
</body>
</html>
""")


def sources_footer(slug):
    items = json.loads((ROOT / "content" / "surse.json").read_text(encoding="utf-8")).get(slug, [])
    lis = "".join(f"<li>{i}</li>" for i in items)
    return f'<footer><div class="wrap"><h3>Surse</h3><ul>{lis}</ul></div></footer>'


def main():
    for src in sorted((ROOT / "content").glob("*.html")):
        text = src.read_text(encoding="utf-8")
        m = re.match(r"\s*<!--(\{.*?\})-->\s*", text, re.S)
        meta = json.loads(m.group(1))
        slug = src.stem
        body = text[m.end():]
        if "<footer>" not in body:
            body += sources_footer(slug)
        (OUT / f"{slug}.html").write_text(lesson_page(slug, meta["short"], meta, body), encoding="utf-8")
        print("ok", slug)
    (OUT / "index.html").write_text(index_page(), encoding="utf-8")


if __name__ == "__main__":
    main()
