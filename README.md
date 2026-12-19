# Învață altfel · Chimie clasa a VII-a

Lecții interactive de chimie pentru clasa a VII-a (12–13 ani), după programa școlară. Fiecare lecție are vizualizări (unele 3D), laboratoare, jocuri, probleme pas cu pas și o misiune finală. Două pagini de teste recapitulative dau notă ca la școală.

**Online:** https://hutuleac.github.io/Lacatusu/chimie-7/

## Conținut

| Unitatea | Lecții |
|---|---|
| 1 · Chimia și viața | Laboratorul, Substanțe, Fenomene, Amestecuri, Separarea, Teste U1 |
| 2 · Aerul. Apa. Solul | Aerul, Apa, Solul, Soluții, Concentrația, Teste U2 |
| 3 · Atomul | Atomul, Izotopi, Învelișul de electroni, Tabelul periodic, Teste U3 |
| 4 · Ioni, molecule, calcule | Metale, Nemetale, Compuși ionici, Molecule, Valența, Formule, Masa molară, Calcule, Recapitulare, Teste U4 |

## Cum lucrezi

```sh
python3 tools/build.py          # generează chimie-7/*.html din content/
python3 -m http.server 8765     # apoi http://localhost:8765/chimie-7/
node --test tests/              # testele logicii de chimie
```

Site static: HTML, JavaScript fără framework și Three.js de pe CDN. Generatorul rulează doar pe calculatorul tău; GitHub Pages servește fișierele direct din `main`.

## Structură

- `content/<lecție>.html`: conținutul lecției, cu un comentariu JSON de metadate pe primul rând (`short`, `desc`, `nav`, opțional `three`, `gsap`, `js`).
- `chimie-7/`: pagini generate. Nu le edita direct, se suprascriu.
- `tools/build.py`: lista lecțiilor (`UNITS`), antetul, navigarea, butonul spre lecția următoare și cuprinsul.
- `assets/js/<lecție>.js`: interacțiunile fiecărei lecții.
- `assets/js/` module comune: `common.js` (pași, predicții, verificări, carduri, misiunea), `fx.js` (indicii proactive, confetti, animații de intrare, efect la apăsare), `explain.js` (explicații pentru termeni și particule, text SVG lizibil pe mobil), `steps.js` (`mountSteps`: animații în pași cu GSAP, cu butoane pe pași, glisor și stare de rezervă; în compușii ionici, metale, nemetale, învelișul de electroni, valență și formule), `elements.js` (date și calcule chimice), `draw.js` (SVG), `atom3d.js`, `crystal3d.js`, `molecule3d.js`, `ptable.js`, `ionlab.js`, `teste.js`.
- `assets/data/`: `bank.js` (întrebările misiunilor; unitățile 1–2 în `bank-u12.js`), `teste-u1.js` … `teste-u4.js`, `tips.js` (explicațiile desenelor și graficelor, pe lecții).
- `assets/css/app.css`: sistemul de design. `PRODUCT.md`: publicul și principiile.
- Pagina salvată a site-ului vechi e păstrată doar ca referință.

## Pe telefon

- Butoanele nu fac zoom la dublu-tap (`touch-action: manipulation`).
- Modelele 3D se rotesc cu swipe orizontal; swipe-ul vertical și rotița derulează pagina.
- Termenii subliniați punctat, particulele, desenele și graficele arată o explicație la atingere.
- Textul din desene nu coboară sub 12 px.

Progresul elevului (scoruri, note) se salvează doar în browser (`localStorage`, cheia `ia-chimie7`).
