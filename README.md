# Învață altfel · clasa a VII-a

Lecții interactive de chimie și fizică pentru clasa a VII-a (12–13 ani), după programa școlară. Fiecare lecție are o animație în pași, laboratoare, jocuri, probleme pas cu pas și o misiune finală. Fiecare unitate are 10 teste recapitulative care dau notă ca la școală.

**Online:** https://hutuleac.github.io/Lacatusu/ (index comun), [Chimie 7](https://hutuleac.github.io/Lacatusu/chimie-7/), [Fizică 7](https://hutuleac.github.io/Lacatusu/fizica-7/)

## Chimie 7

| Unitatea | Lecții |
|---|---|
| 1 · Chimia și viața | Laboratorul, Substanțe, Fenomene, Amestecuri, Separarea, Teste U1 |
| 2 · Aerul. Apa. Solul | Aerul, Apa, Solul, Soluții, Concentrația, Teste U2 |
| 3 · Atomul | Atomul, Izotopi, Învelișul de electroni, Tabelul periodic, Teste U3 |
| 4 · Ioni, molecule, calcule | Metale, Nemetale, Compuși ionici, Molecule, Valența, Formule, Masa molară, Calcule, Recapitulare, Teste U4 |

## Fizică 7

U4 și U5 sunt refăcute după lacatusu.com/invata-altfel/fizica-7/. U1–U3 și U6 sunt scrise după programa din 2017, pentru că pe site-ul vechi erau „În lucru”.

| Unitatea | Lecții |
|---|---|
| 1 · Concepte și modele matematice | Mărimi vectoriale, Compunerea vectorilor, Descompunerea vectorilor, Recapitulare, Teste U1 |
| 2 · Interacțiuni | Interacțiunea, Greutatea, Forța elastică, Frecarea, Recapitulare, Teste U2 |
| 3 · Lucrul mecanic. Energie | Lucrul mecanic, Puterea, Planul înclinat și randamentul, Energia mecanică, Recapitulare, Teste U3 |
| 4 · Echilibrul corpurilor | Translația, Momentul forței, Pârghia, Scripetele, Centrul de greutate, Echilibru și energie, Recapitulare, Teste U4 |
| 5 · Statica fluidelor | Presiunea, Presiunea atmosferică, Legea lui Pascal, Legea lui Arhimede, Recapitulare, Teste U5 |
| 6 · Unde mecanice. Sunetul | Oscilațiile, Undele, Sunetul, Caracteristicile sunetului, Recapitulare, Teste U6 |

## Biologie 7

Toate cele șapte unități, cu modele 3D din BodyParts3D (CC BY 4.0). Testele cu notă se generează cu `tools/teste/teste_bio_uN.py`.

| Unitatea | Lecții |
|---|---|
| 1 · Organismul uman | Alcătuirea corpului, Celula și țesuturile, Funcțiile organismului, Recapitulare, Teste U1 |
| 2 · Sistemul nervos | Neuronul, Măduva spinării, Encefalul, Sistemul vegetativ, Igiena, Recapitulare, Teste U2 |
| 3 · Organele de simț | Ochiul, Urechea, Nasul, Gustul, Pielea, Simțurile la vertebrate, Recapitulare, Teste U3 |
| 4 · Glandele endocrine | Hipofiza, Tiroida, Suprarenalele, Pancreasul, Recapitulare, Teste U4 |
| 5 · Locomoția | Oasele, Mușchii, Articulațiile, Igiena, Locomoția la vertebrate, Integrarea, Recapitulare, Teste U5 |
| 6 · Reproducerea | Sistemul reproducător, Pubertatea, Dezvoltarea, Igiena, Recapitulare, Teste U6 |
| 7 · Mecanisme de autoreglare | Homeostazia, Termoreglarea, Reglarea nervoasă și umorală, Recapitulare, Teste U7 |

## Cum lucrezi

```sh
python3 tools/build.py          # generează index.html, chimie-7/, fizica-7/ și biologie-7/ din content/
python3 -m http.server 8765     # apoi http://localhost:8765/
node --test tests/              # testele formulelor de chimie, fizică și biologie
```

Site static: HTML, JavaScript fără framework, Three.js și GSAP de pe CDN (Matter.js doar la Arhimede). Generatorul rulează doar pe calculatorul tău; GitHub Pages servește fișierele direct din `main`.

## Structură

- `content/<lecție>.html`: conținutul lecției, cu un comentariu JSON de metadate pe primul rând (`short`, `desc`, `nav`, opțional `three`, `gsap`, `js`).
- `content/fizica-7/<lecție>.html` și `content/fizica-7/surse.json`: lecțiile de fizică și sursele lor.
- `chimie-7/`, `fizica-7/`, `index.html`: pagini generate. Nu le edita direct, se suprascriu.
- `tools/build.py`: materiile (`SUBJECTS`), lista lecțiilor (`UNITS`, `FIZ_UNITS`), antetul, navigarea, butonul spre lecția următoare, cuprinsul fiecărei materii și indexul comun.
- `assets/js/fizica/`: lecțiile de fizică, `kit.js` (unelte comune) și formulele testate: `mech.js` (U1–U4), `fluids.js` (U5), `waves.js` (U6).
- `assets/data/fizica/`: `bank.js` + `bank-noi.js` (misiunile), `teste-u1.js` … `teste-u6.js`.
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

Progresul elevului (scoruri, note) se salvează doar în browser (`localStorage`), separat pe materie: `ia-chimie7`, `ia-fizica7`.

## Istorie 7

| Unitate | Lecții |
|---|---|
| 1 · Lumea la sfârșitul secolului al XIX-lea și începutul secolului al XX-lea | Marile alianțe, Primul Război Mondial, România în război, Tratatele de pace, Recapitulare, Teste U1 |
| 2 · Perioada interbelică: o lume în schimbare | Viața cotidiană, Marea Criză, Democrație și totalitarism, Comunismul și nazismul, Recapitulare, Teste U2 |
| 3 · Lumea în război | Agresiunea statelor totalitare, Al Doilea Război Mondial, România în război, Holocaustul, Recapitulare, Teste U3 |
| 4 · Lumea postbelică | Reconstrucția, Războiul Rece, Uniunea Europeană, Lumea contemporană, Recapitulare, Teste U4 |

Hărți Leaflet pe contururi Natural Earth (`assets/data/istorie/europa.json`), cronologie și convertor stil vechi / stil nou (`assets/js/istorie/timp.js`).
