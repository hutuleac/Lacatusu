# Învață altfel · clasa a VII-a

Lecții interactive de chimie, fizică, biologie, istorie, matematică, engleză și franceză pentru clasa a VII-a (12–13 ani), după programa școlară. Fiecare lecție are o animație în pași, laboratoare, jocuri, probleme pas cu pas și o misiune finală. Fiecare unitate are 10 teste recapitulative care dau notă ca la școală.

**Online:** https://hutuleac.github.io/Lacatusu/ (index comun), [Chimie 7](https://hutuleac.github.io/Lacatusu/chimie-7/), [Fizică 7](https://hutuleac.github.io/Lacatusu/fizica-7/), [Biologie 7](https://hutuleac.github.io/Lacatusu/biologie-7/), [Istorie 7](https://hutuleac.github.io/Lacatusu/istorie-7/), [Matematică 7](https://hutuleac.github.io/Lacatusu/matematica-7/), [Engleză 7](https://hutuleac.github.io/Lacatusu/engleza-7/), [Franceză 7](https://hutuleac.github.io/Lacatusu/franceza-7/)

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

## Istorie 7

| Unitate | Lecții |
|---|---|
| 1 · Lumea la sfârșitul secolului al XIX-lea și începutul secolului al XX-lea | Marile alianțe, Primul Război Mondial, România în război, Tratatele de pace, Recapitulare, Teste U1 |
| 2 · Perioada interbelică: o lume în schimbare | Viața cotidiană, Marea Criză, Democrație și totalitarism, Comunismul și nazismul, Recapitulare, Teste U2 |
| 3 · Lumea în război | Agresiunea statelor totalitare, Al Doilea Război Mondial, România în război, Holocaustul, Recapitulare, Teste U3 |
| 4 · Lumea postbelică | Reconstrucția, Războiul Rece, Uniunea Europeană, Lumea contemporană, Recapitulare, Teste U4 |

Toate cele patru unități, după programa din 2017 (clasa a VII-a = secolul XX). Hărți Leaflet pe contururi Natural Earth (`assets/data/istorie/europa.json`, `lume.json`), cronologii și joc de ordonare în recapitulări (`recap.js`), calcule de date în `timp.js` și membrii UE în `ue.js`, cu teste. Testele cu notă se generează cu `tools/teste/teste_ist_uN.py`.

## Matematică 7

Șapte unități, după programa din 2017. Toate sunt gata: U1 Numere reale, U2 Ecuații și sisteme, U3 Organizarea datelor, U4 Patrulaterul, U5 Cercul, U6 Asemănarea, U7 Relații metrice, fiecare cu recapitulare și 10 teste. Figurile pe care le tragi folosesc JSXGraph (`"jsxgraph": true`, încărcat prin `assets/js/matematica/libs.js`, cu rezervă), iar formulele pot folosi KaTeX (`"katex": true`). Toată geometria se calculează în `assets/js/matematica/geom.js`, cu teste în `tests/geom.test.mjs`; cercul, în `cerc.js`; ecuațiile, în `alg.js`; datele, în `date.js`; asemănarea, în `asem.js`; relațiile metrice, în `metric.js`, toate cu teste în `tests/`. Lecțiile U4 și U5, banca de întrebări și testele U4 și U5 sunt preluate de pe site-ul vechi (lacatusu.com/invata-altfel/matematica-7/).

## Engleză 7

Zece unități, în ordinea manualului Art Klett 2024, fiecare cu lecții, recapitulare și 10 teste. Lecțiile importă din `assets/js/engleza/kit.js`, iar gramatica se calculează în `assets/js/engleza/gram.js`, cu teste în `tests/gram.test.mjs`. Testele cu notă se generează cu `tools/teste/teste_eng_uN.py`.

## Franceză 7

Opt unități, în ordinea manualului Booklet 2024 (limba modernă 2). Uneltele comune cu engleza sunt în `assets/js/limba.js`, iar gramatica se calculează în `assets/js/franceza/gram.js`, cu teste în `tests/franceza.test.mjs`. Testele cu notă se generează cu `tools/teste/teste_fr_uN.py`.

## Cum lucrezi

```sh
python3 tools/build.py          # generează index.html și folderele celor șapte materii din content/
python3 -m http.server 8765     # apoi http://localhost:8765/
node --test tests/              # formulele, gramatica și structura întrebărilor, la toate materiile
```

Site static: HTML și JavaScript fără framework. Bibliotecile vin de pe CDN și se încarcă doar pe paginile care le cer (vezi [Licențe](#licențe-și-surse)). Generatorul rulează doar pe calculatorul tău; GitHub Pages servește fișierele direct din `main`.

## Structură

- `content/<lecție>.html`: conținutul lecției, cu un comentariu JSON de metadate pe primul rând (`short`, `desc`, `nav`, opțional `three`, `gsap`, `js`).
- `content/fizica-7/<lecție>.html` și `content/fizica-7/surse.json`: lecțiile de fizică și sursele lor.
- `content/biologie-7/`, `content/istorie-7/`, `content/engleza-7/`, `content/franceza-7/`: lecțiile celorlalte materii, cu `surse.json` proprii.
- `chimie-7/`, `fizica-7/`, `biologie-7/`, `istorie-7/`, `matematica-7/`, `engleza-7/`, `franceza-7/`, `index.html`: pagini generate. Nu le edita direct, se suprascriu.
- `tools/build.py`: materiile (`SUBJECTS`), lista lecțiilor (`UNITS`, `FIZ_UNITS`, `BIO_UNITS`, `IST_UNITS`, `MAT_UNITS`, `ENG_UNITS`, `FR_UNITS`), antetul, navigarea, butonul spre lecția următoare, cuprinsul fiecărei materii și indexul comun.
- `assets/js/fizica/`: lecțiile de fizică, `kit.js` (unelte comune) și formulele testate: `mech.js` (U1–U4), `fluids.js` (U5), `waves.js` (U6).
- `assets/data/fizica/`: `bank.js` + `bank-noi.js` (misiunile), `teste-u1.js` … `teste-u6.js`.
- `assets/js/biologie/`, `assets/data/biologie/`: lecțiile, modelele 3D (`assets/models/*.glb`), misiunile și testele U1–U7.
- `assets/js/istorie/`, `assets/data/istorie/`: lecțiile, `harta.js`, `recap.js`, misiunile, testele U1–U4 și contururile hărților.
- `content/matematica-7/`, `assets/js/matematica/`, `assets/data/matematica/`: lecțiile de matematică, kitul, calculele testate (`reale.js`, `alg.js`, `date.js`, `geom.js`, `cerc.js`, `asem.js`, `metric.js`), banca și testele.
- `assets/js/engleza/`, `assets/js/franceza/`, `assets/data/engleza/`, `assets/data/franceza/`: lecțiile, întrebările și testele de limbi; uneltele comune sunt în `assets/js/limba.js`.
- `tools/teste/`: generatoarele testelor cu notă de biologie, istorie, matematică, engleză și franceză.
- `assets/js/<lecție>.js`: interacțiunile fiecărei lecții.
- `assets/js/` module comune: `common.js` (pași, predicții, verificări, carduri, misiunea), `fx.js` (indicii proactive, confetti, animații de intrare, efect la apăsare), `explain.js` (explicații pentru termeni și particule, text SVG lizibil pe mobil), `steps.js` (`mountSteps`: animații în pași cu GSAP, cu butoane pe pași, glisor și stare de rezervă; în compușii ionici, metale, nemetale, învelișul de electroni, valență și formule), `elements.js` (date și calcule chimice), `draw.js` (SVG), `atom3d.js`, `crystal3d.js`, `molecule3d.js`, `ptable.js`, `ionlab.js`, `teste.js`.
- `assets/data/`: `bank.js` (întrebările misiunilor; unitățile 1–2 în `bank-u12.js`), `teste-u1.js` … `teste-u4.js`, `tips.js` (explicațiile desenelor și graficelor, pe lecții).
- `assets/css/app.css`: sistemul de design. `PRODUCT.md`: publicul și principiile.
- `assets/fonts/`, `assets/img/`: fonturile găzduite local (cu textele licențelor) și fotografiile de la fizică.
- Pagina salvată a site-ului vechi e păstrată doar ca referință.

## Pe telefon

- Butoanele nu fac zoom la dublu-tap (`touch-action: manipulation`).
- Modelele 3D se rotesc cu swipe orizontal; swipe-ul vertical și rotița derulează pagina.
- Termenii subliniați punctat, particulele, desenele și graficele arată o explicație la atingere.
- Textul din desene nu coboară sub 12 px.

Progresul elevului (scoruri, note) se salvează doar în browser (`localStorage`), separat pe materie: `ia-chimie7`, `ia-fizica7`, `ia-biologie7`, `ia-istorie7`, `ia-matematica7`, `ia-engleza7`, `ia-franceza7`.

## Licențe și surse

© 2026 Peter. Proiectul are două licențe:

| Ce | Licență | Pe scurt |
|---|---|---|
| **Codul**: `tools/`, `tests/`, `assets/js/`, `assets/css/` | [MIT](LICENSE) | orice folosire, inclusiv comercială, cu păstrarea notei de copyright |
| **Lecțiile**: textele din `content/` și din paginile generate, întrebările și testele din `assets/data/`, explicațiile și desenele (și cele scrise în fișierele de cod) | [CC BY-NC-SA 4.0](LICENSE-CONTENT) | le poți copia și adapta cu menționarea autorului și a linkului spre proiect, necomercial, iar adaptările păstrează aceeași licență |

Materialele altor autori de mai jos nu intră în aceste două licențe și le păstrează pe ale lor.

### Biblioteci (de pe jsDelivr)

| Bibliotecă | Versiune | La ce o folosim | Licență |
|---|---|---|---|
| [Three.js](https://threejs.org/) | 0.170.0 | modele și desene 3D | [MIT](https://cdn.jsdelivr.net/npm/three@0.170.0/LICENSE) |
| [GSAP](https://gsap.com/) | 3.13.0 | animații în pași | [Standard „no charge”](https://gsap.com/standard-license) |
| [Matter.js](https://brm.io/matter-js/) | 0.20.0 | bazinul de la legea lui Arhimede | [MIT](https://cdn.jsdelivr.net/npm/matter-js@0.20.0/LICENSE) |
| [JSXGraph](https://jsxgraph.org/) | 1.14.4 | geometrie trasă cu degetul | [MIT](https://cdn.jsdelivr.net/npm/jsxgraph@1.14.4/LICENSE.MIT) sau LGPL-3.0-or-later |
| [KaTeX](https://katex.org/) | 0.19.1 | formule matematice | [MIT](https://cdn.jsdelivr.net/npm/katex@0.19.1/LICENSE) |
| [Leaflet](https://leafletjs.com/) | 1.9.4 | hărțile de istorie | [BSD-2-Clause](https://cdn.jsdelivr.net/npm/leaflet@1.9.4/LICENSE) |

GSAP nu este open source. Licența lui e gratuită, inclusiv pentru proiecte comerciale, dar interzice folosirea în unelte de animație fără cod care concurează cu Webflow.

### Fonturi (găzduite în `assets/fonts/`)

| Font | Autor | Licență |
|---|---|---|
| Atkinson Hyperlegible | © 2020 Braille Institute of America | [SIL OFL 1.1](assets/fonts/OFL-atkinson-hyperlegible.txt) |
| Bricolage Grotesque | © 2022 The Bricolage Grotesque Project Authors | [SIL OFL 1.1](assets/fonts/OFL-bricolage-grotesque.txt) |
| `paralel.woff` (semnul ∥) | creat pentru acest proiect | MIT, ca restul codului |

OFL permite folosirea și redistribuirea gratuită, cu condiția ca textul licenței să însoțească fonturile și ca ele să nu fie vândute separat.

### Modele 3D (`assets/models/*.glb`)

BodyParts3D, © The Database Center for Life Science, [CC BY 4.0](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html).

Modificări față de original (`tools/obj2glb.py`): pornesc de la arhiva cu poligoane reduse (`partof_BP3D_4.0_obj_99.zip`), sunt convertite din OBJ în GLB, centrate și scalate. Scheletul e grupat pe regiuni și creierul pe lobi (fără substanța albă internă și ventricule), ambele simplificate suplimentar.

### Fotografii și gravuri (`assets/img/fizica/`)

Toate vin din Wikimedia Commons și sunt convertite în WebP, cele mari fiind micșorate. Cele cu CC BY sau CC BY-SA cer menționarea autorului; la CC BY-SA, și variantele modificate păstrează aceeași licență.

| Fișier | Sursă | Autor | Licență |
|---|---|---|---|
| `linia-plutire.webp` | [Linia de plutire pe „Alexander Grin”](https://commons.wikimedia.org/wiki/File:International_Load_Line_on_%22Alexander_Grin%22_-_geograph.org.uk_-_1759965.jpg) | David Wright | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| `lacul-ursu.webp` | [Lacul Ursu, Sovata](https://commons.wikimedia.org/wiki/File:Lacul_Ursu_resort,_seen_through_foliage_from_across_the_lake,_Sovata,_2017.jpg) | DimiTalen | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `baraj-vidraru.webp` | [Barajul Vidraru](https://commons.wikimedia.org/wiki/File:Vidraru_Dam.jpg) | Andrei Stroe | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5) |
| `falkirk-wheel.webp` | [Falkirk Wheel](https://commons.wikimedia.org/wiki/File:FalkirkWheelSide_2004_SeanMcClean.jpg) | Sean Mack | [CC BY 2.5](https://creativecommons.org/licenses/by/2.5) |
| `fantana-cumpana.webp` | [Fântână cu cumpănă](https://commons.wikimedia.org/wiki/File:Fantana_cu_cumpana.jpg) | Superbe777 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `butoiul-pascal.webp` | [Butoiul lui Pascal](https://commons.wikimedia.org/wiki/File:Pascal%27s_Barrel.png) | Amédée Guillemin | domeniu public |
| `tom-tit-farfuria.webp` | [Farfuria pe un ac (Tom Tit)](https://commons.wikimedia.org/wiki/File:La_Science_Amusante_L%27assiette_sur_une_aiguille_Tom_Tit.png) | Arthur Good / Louis Poyet | domeniu public |
| `emisferele-magdeburg.webp` | [Emisferele de la Magdeburg](https://commons.wikimedia.org/wiki/File:Magdeburger-Halbkugeln.jpg) | Gaspar Schott | domeniu public |
| `perier-puy-de-dome.webp` | [Périer pe Puy de Dôme](https://commons.wikimedia.org/wiki/File:Florin_P%C3%A9rier_measuring_the_mercury_level_in_a_Torricelli_barometer_near_the_top_of_the_Puy_de_D%C3%B4me.jpg) | gravură de Yan Dargent | domeniu public |

### Hărți și date

- Contururile țărilor (`assets/data/istorie/`): [Natural Earth](https://www.naturalearthdata.com/), domeniu public.
- Sursele faptelor din lecții sunt în `content/<materie>/surse.json` și apar pe pagini.

### Pagina salvată a site-ului vechi

Folderul `Chimie clasa a VII-a … _files` conține și `count.js` de la [GoatCounter](https://www.goatcounter.com/), sub licență ISC. E păstrat doar ca referință.

## Backlog

Toate lecțiile sunt construite, la toate cele șapte materii. Rămân:

1. **Verificare de specialitate.** Lecțiile de biologie, istorie, matematică și franceză nu au fost încă citite de un profesor. Prioritar: Holocaustul, reproducerea, România în cele două războaie.
2. **Franceză, unitatea 8.** Linkurile către toureiffel.paris și dior.com resping verificarea automată; de deschis o dată manual.
3. **Franceză, informații care expiră.** Perechea de panda de la Beauval (2027), estimarea numărului de lupi (iarna 2025–2026), satul preferat al francezilor (2026).
4. **Indexurile materiilor.** Verificarea de design semnalează iconițele așezate deasupra titlurilor; s-a decis să rămână. O schimbare se face o singură dată, în `index_page` din `tools/build.py`, pentru toate materiile.
5. **Biblioteci, doar la nevoie:** mhchem pentru KaTeX și 3Dmol.js.

### Istoria, comparată cu programa oficială (23 decembrie 2026)

Lecțiile au fost comparate cu [anexa 2 la OMENCS 3393/2017](https://edumedia-depot.gei.de/handle/11163/4741), clasa a VII-a. Cele patru domenii și toate conținuturile sunt acoperite. Lipsea studiul de caz „Migrații în lumea contemporană”, adăugat în `lumea-azi`; au fost completate victimele noului armament și cultura interbelică. Faptele corectate au sursele instituționale în `content/istorie-7/surse.json`. Trimiterile la Wikipedia au fost înlocuite cu documente, instituții publice, muzee și universități (AGERPRES și Radio România unde nu există altceva deschis).
