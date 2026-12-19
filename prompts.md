# Prompts și decizii: cum a evoluat Chimie 7

Drumul de la paginile vechi de pe lacatusu.com/invata-altfel/chimie-7 la lecțiile interactive de acum. Prompturile sunt cele scrise de autor (din claude-mem, 18–19 decembrie 2026), păstrate cum au fost scrise. Deciziile și bibliotecile vin din conversații și din istoricul git.

## Pe scurt

1. **Rescriere:** lecțiile statice devin pagini interactive pentru copii de 12–13 ani, cu un generator Python (`tools/build.py`) și fără framework.
2. **Mobil și accesibilitate:** fără zoom la dublu-tap, derulare liberă, text lizibil în desene, căsuțe care primesc cifre, contrast verificat automat.
3. **Animații în pași:** GSAP, pornit ca pilot și extins apoi la ioni, învelișul de electroni, valență și formule, prin modulul comun `mountSteps`.

## 1. Rescrierea (18 dec., 17:58–18:37)

> arunca un ochi peste fisierele din folderul de lucru. daca mai ai nevoie de alte detalii, te poti uita peste sursa direct: https://lacatusu.com/invata-altfel/chimie-7/index.html Poti sa le rescrii 10x better si mai potrivite pelntru clasa 7's, si pentru nivelul de intelegere a unui copil din clasa respectiva ? Focus maxim pe partea vizuala, interactivitate, explicatii, hover effects, si alte best practices pentru asa ceva. Foloseste librariile disponibile din python, sau abordeaza altele mai potrivite pentru partea grafica, dinamica, 3D. Daca ajuta in etapa asta, sau mai incolo foloseste skill-urile de la impecable. La final fa push: https://github.com/hutuleac/Lacatusu.git Intreaba daca e nevoie de clarificari

> fa o pagine pe github si da-mi un link direct

> continua cu restul lectiilor pana la final, si push.

> scrie un claude.md si readme

**Decizii:**
- Pagini statice pe GitHub Pages, servite direct din `main`. Conținutul stă în `content/*.html`, iar `tools/build.py` generează `chimie-7/*.html` (antet, navigare, cuprins, lecția următoare).
- Fără npm și fără framework. Three.js vine prin importmap, doar pe paginile care îl cer.
- O lecție-pilot (Atomul) a fixat șablonul. Apoi au urmat restul lecțiilor și testele.
- Tot textul e în română, cu diacritice. Masele atomice sunt rotunjite ca în manual, iar numerele se scriu cu virgulă zecimală.

## 2. Mișcare, mobil, explicații (18 dec., 20:15–21:07)

> arata rezonabil dar nu 100% functinal si responsive. adauga mai multe animatii, miscari, chiar sicproactive, care sa sugereze userului ca poate interactiona cu butoanele, animatiile, ca poate selecta anumite optiuni! go wile and even 10x more dynamic, animated, interactive and captivating. ise bold colors to point some things

> fixeaza si aceste semnalari

> si verifica partea de adaptivitate sicmobile friendly. sunt cateva butoane care nu le poti apasa prea repede, ca ia in considerare dubblu click si face zoom. mai sunt unele imagini, si cand dai scool pe pagina se blocheaza cumva sicramane la ele sa interactionezi cu ele, trebuie sa dai click pein alte pari sa poti derula din nou mai sus sau jos

> dupa ce finalizezi fixurile. sa faci conmit si push

> mareste textul mic din desene pe mobil si adauga mai multe interactiuni, hover, si explicatii pentru elementele prezentate, imagini, grafice, explicatii

> fa-le si mobile friendly

> Rândul tău: câți moli sunt în 4 g de sulf (S = 32)? verifica casuta de aici. pe mobil nu pot pune nici o valoare. verifica si altele similare

> verifica toate jocurile si laboratoarele pe mobil updateaza si documentatia!

> adauga explicatii si la grafice si desenele fara particule

**Decizii:**
- `fx.js` aduce indicii proactive (grupurile interactive „respiră” până le atingi), confetti și animații de intrare. Toate respectă `prefers-reduced-motion`.
- Culori tari, dar pline: fără text cu gradient și fără strălucire colorată (semnalate de verificarea de design Impeccable).
- Pe mobil: `touch-action: manipulation` (fără zoom la dublu-tap). Modelele 3D se rotesc doar cu swipe orizontal, ca pagina să se poată derula.
- `explain.js` pune explicații la atingere pe termeni, particule, desene și grafice (`data-tip`, `tips.js`, glosar). Textul din desene nu coboară sub 12 px.
- Bug corectat: handlerele de tastă de forma `onkeydown = e => cond && f()` blocau tastarea. Regula a intrat în CLAUDE.md.
- Verificarea de la fiecare push: teste, zero erori în consolă, fără depășire la 390 px, fiecare buton atins pe mobil emulat.

## 3. Unitățile 1–2 și prima pagină (18 dec., 21:10–22:01)

> fa si unitatile 1 si 2

> fix the finding also

> refa si prima pagina, si structureaza-o intr-un mod mai clar, usor de urmarit si navigat spre ce te intereseaza specific. Poti crea box-uri mari, cu pictograme/skeme/ iconuri, sau ce e potrivit pentru a fi extrem de usor de urmarit si cautat ce te intereseaza. Fa o structura logica si simpla

> verifica te rog la Citește volumul din cilindrul gradat PAre ca atunci cand adaugi valoare in casuta pentru test, nu este tocmai varianta corecta. Pare mai mare cu 2, dar verifica

**Decizii:**
- Zece lecții noi și teste pentru unitățile 1–2. Jocurile de sortare folosesc `mountSort`, iar întrebările stau în `bank-u12.js`.
- Prima pagină are unități ca plăci mari, căutare, carduri de lecții cu simbol și butonul „continuă” (progresul e în `localStorage`).
- Cilindrul gradat: baza meniscului cade acum exact pe volumul cerut (desenul era cu 2 mL mai sus).

## 4. Bibliotecile (18 dec., 22:12–22:30)

> care e stack-ul folosit aici in repo ? mai ales pentru animatii, transizii

> ce alte librarii sau stack-uri ar ajuta ? Pentru mai multe animatii, explicatii 3d, randari de obiecte si fenomene fizice/chimice (poate mai incolo si matematica sau biologie si isotrie

> da, fă pilotul GSAP pe compusii-ionici. Si noteaza aceste recomandari de librarii pentru folosirea lor viitoare.

> da. hai sa mergem l urmatorul candidat

**Decizii:**
- Stack-ul de atunci: CSS, Web Animations API și Three.js 0.170. Fără nicio bibliotecă de animație.
- **Adăugat:** GSAP 3.13, pentru cronologii pe pași. `LIBS` din `build.py` pune o bibliotecă în importmap doar pe paginile care o cer în meta (`"gsap": true`).
- **La nevoie:** KaTeX + mhchem (ecuații), Matter.js (fizică 2D, întâi un pilot), 3Dmol.js (molecule reale), JSXGraph (matematică), Leaflet + GeoJSON (istorie), modele `.glb` cu GLTFLoader (biologie).
- **Evităm:** React, Vue, Svelte (ar cere un pas de compilare), Babylon.js și A-Frame (dublează Three.js), D3 (prea greu), Lottie (ar cere After Effects).
- Pilotul a mers, așa că a devenit modul comun: `steps.js` / `mountSteps` (legendă, buton pe fiecare pas, glisor, mișcare redusă, stare de rezervă fără GSAP). L-au folosit apoi metalele și nemetalele.

## 5. Animații în pași pe alte lecții (19 dec.)

> continue with Următorii candidați buni ar fi învelișul de electroni (cum se umplu straturile K, L, M) și valența.

> fix tese also

> continue with formulele criss-cross animation

> fix the two siimplifications also

> update th documentation

> continue with calcule, masa-molara, moleculele and separare

> continue with solutii, concentratia, fenomene, izotopi and atomul

> fix the othe 8 left: The 8 left are amestecuri, aerul, apa, solul, tabelul, substante, laboratorul, and ioni-molecule, which is a review page and doesn't need one.

**Decizii:**
- Învelișul: o secțiune nouă în care calciul își umple straturile K, L, M, N (2, 8, 8, 2), calculate cu `shells()`. Calciul arată și că M se oprește la 8.
- Valența: „mâinile” lui H, O, N, C, apoi H₂O legătură cu legătură. Apa e desenată îndoită (≈104,5°), nu în linie, ca să nu învețe copiii o formă greșită.
- Contrast: butoanele cu gradient au acum fundal plin dedesubt, iar albul pe roz (3,3:1) a devenit text închis. Verificarea de design a rămas fără semnalări.
- Calcule: antetul arată Fe₂O₃ (atomi față de masă, 70% fier, 700 kg dintr-o tonă de Fe₂O₃ pur). Masa molară: secțiune nouă, 36 g de apă împărțite în pachete de câte 18 g. Moleculele: HCl, de la electronii separați la liniuță. Separarea: antetul arată cristalizarea în pași.
- Soluții: zahărul se dizolvă, particulă cu particulă. Concentrația: serul fiziologic 0,9%. Fenomene: gheața se topește (fizic), hârtia arde (chimic). Izotopi: masa atomică a clorului, 35,48 ≈ 35,5, din 100 de atomi. Atomul: fierul, protoni, electroni și neutroni numărați. La izotopi și atom, animația înlocuiește lista de pași cu text.
- Ultimele 8: pahare pure, omogene și eterogene (amestecuri); 100 de particule de aer sortate (aerul); câtă apă e la îndemână, 0,025% (apa); formarea solului (solul); locul sodiului în tabel (tabelul); cuiul, sârma și lingura din fier (substanțe); încălzirea în siguranță (laboratorul); clorul pe două căi (ioni-molecule). Pe mobil, `explain.js` mărește textul din desene, așa că etichetele lungi se rup pe două rânduri, nu se micșorează.
- Formulele: regula în cruce în 5 pași, cu alegere între Al₂O₃, CO₂ (C₂O₄ → CO₂) și CaO (Ca₂O₂ → CaO). Indicii vin din `crossFormula` și `gcd`.

## Reguli care au rămas din toate acestea

- Afirmațiile științifice se pot verifica, iar ce se poate calcula se calculează în cod.
- Mai întâi pilot pe o lecție, apoi extindere.
- Orice schimbare se verifică pe mobil emulat înainte de push. După deploy, URL-urile live trebuie să răspundă cu 200.
- Detaliile curente stau în `CLAUDE.md` și `README.md`. Fișierul ăsta e istoria lor.

## Ce a rămas de făcut

Stare la 19 decembrie 2026: 23 de lecții și 4 pagini de teste. Toate cele 23 de lecții au acum cel puțin o animație în pași (`mountSteps`), inclusiv recapitularea `ioni-molecule`. Mai jos e ordinea în care au fost făcute.

### 1. Animații în pași (gata)

Toate sunt făcute. Rămâne doar verificarea periodică pe telefoane reale.

| Prioritate | Lecția | Ce ar arăta animația în pași |
|---|---|---|
| ✓ | `calcule` | Masa moleculară a H₂O, apoi procentul de H, apoi fierul dintr-o tonă de Fe₂O₃. Numerele vin din `molarMass`. |
| ✓ | `masa-molara` | Un mol înseamnă 6,022·10²³ particule: 1 mol de C cântărește 12 g, iar 1 mol de H₂O 18 g. Apoi n = m / M pe exemplul cu 4 g de S. |
| ✓ | `moleculele` | Doi atomi de H își pun în comun electronii: dublet, apoi H₂. Același lucru pentru Cl₂ și HCl. Modelul 3D rămâne lângă animație. |
| ✓ | `separare` | Evaporarea apei sărate, picătură cu picătură, până rămân cristalele. Apoi filtrarea și decantarea. |
| ✓ | `solutii` | Zahărul se dizolvă: moleculele de apă desprind particulele de pe cub. La cald merge mai repede. |
| ✓ | `concentratia` | c = md / ms · 100, construită pe serul fiziologic (0,9 g în 100 g). Apoi diluarea. |
| ✓ | `fenomene` | Gheața se topește, dar moleculele rămân H₂O (fenomen fizic). Hârtia arde și apar substanțe noi (fenomen chimic). |
| ✓ | `izotopi` | Protiu, deuteriu, tritiu: se adaugă câte un neutron, iar Z rămâne 1. Apoi masa atomică medie, ca la Cl 35,5. |
| ✓ | `atomul` | Construcția atomului: protonii dau Z, neutronii dau A, electronii completează. Antetul 3D rămâne. |
| ✓ | `amestecuri` | Pahar cu substanță pură, apoi amestec omogen (nu vezi componentele), apoi eterogen (le vezi). |
| ✓ | `aerul` | Cele 100 de particule se sortează pe rând: 78 N₂, 21 O₂, 1 Ar și restul. |
| ✓ | `apa` | Circuitul apei în natură, în 4 pași. Apoi cât din toată apa e dulce și potabilă. |
| ✓ | `solul` | Straturile solului se așază de jos în sus. Apoi ce conține o mână de pământ. |
| ✓ | `tabelul` | Cum citești o căsuță (Z, simbol, masă), apoi perioada (numărul de straturi) și grupa (electronii de pe ultimul strat). |
| ✓ | `substante` | Fierul din cui, din sârmă și din cheie are aceiași atomi. Diferă doar forma obiectului. |
| ✓ | `laboratorul` | Reguli de siguranță în pași: becul de gaz, eprubeta încălzită spre perete, ochelarii. |
| ✓ | `ioni-molecule` | Clorul pe două căi: cu sodiul primește un electron (NaCl, ionic), cu hidrogenul pune în comun o pereche (HCl, moleculă). |

Pentru fiecare: `"gsap": true` în meta, apoi `mountSteps` cu pașii, `build(tl)` și `final()`. Valorile se calculează în cod, iar animația se verifică pe mobil emulat, cu mișcare redusă și cu GSAP blocat.

### 2. Biblioteci, când apare nevoia

- **KaTeX + mhchem:** ecuațiile de la `calcule`, `masa-molara` și `concentratia`, dacă formulele scrise ca text nu mai ajung.
- **Matter.js:** un pilot pe `separare` sau `amestecuri` (decantare, sedimentare, plutire). Se extinde doar dacă pilotul merge pe mobil.
- **3Dmol.js:** doar dacă `moleculele` are nevoie de molecule reale, din fișiere PDB sau SDF.

### 3. Conținut și verificări

- **Programa:** de comparat lista lecțiilor cu programa școlară de clasa a VII-a și cu manualul, ca să vedem dacă lipsește vreun capitol (de exemplu, ce urmează după unitatea 4 în semestrul al doilea).
- **Mișcarea redusă:** de verificat din nou pe `invelisul`, `valenta` și `formulele` (`formulele` doar după ultima schimbare). La cele 9 lecții animate pe 19 decembrie, după `formulele`, e verificată.
- **Testele:** paginile de teste nu au animații și nici nu au nevoie. Rămâne de verificat că fiecare unitate are cele 10 teste cu notă și că întrebările acoperă lecțiile noi.
- **Sursele:** afirmațiile istorice și numerele din lecțiile noi trebuie să aibă sursă în `content/surse.json`.
