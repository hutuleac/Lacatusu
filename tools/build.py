"""Generează paginile fiecărei materii (chimie-7/, fizica-7/ …) și indexul comun.

Chimie: fragmentele din content/. Celelalte materii: content/<materie>/ (vezi SUBJECTS).
Fiecare fragment <slug>.html începe cu un comentariu JSON:
<!--{"nav": [["id", "Etichetă"], ...], "three": true}-->
Restul fișierului e conținutul din <main>, plus <footer> cu sursele.
Rulare: python3 tools/build.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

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

FIZ_UNITS = [
    ("Concepte și modele matematice", "Unitatea 1", [
        ("marimi-vectoriale", "Mărimi scalare și vectoriale", "Ai mers 400 m și ai ajuns tot acasă. Cât te-ai deplasat?", "→"),
        ("compunerea-vectorilor", "Compunerea vectorilor", "De ce doi oameni care trag cu 3 N și 4 N nu dau 7 N?", "+"),
        ("descompunerea-vectorilor", "Descompunerea vectorilor", "De ce e mai ușor să tragi sania cu sfoara aproape de sol?", "x,y"),
        ("concepte-fizica", "Recapitulare: vectori", "Ești gata de test?", "✓"),
        ("teste-u1", "Teste recapitulative, unitatea 1", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Interacțiuni", "Unitatea 2", [
        ("interactiunea", "Interacțiunea. Forța", "Cine împinge racheta în spațiu, unde n-are de ce să se sprijine?", "F"),
        ("greutatea", "Greutatea", "Cât ai cântări pe Lună?", "G"),
        ("forta-elastica", "Forța elastică", "Cum știe cântarul de bucătărie cât pui în el?", "k"),
        ("frecarea", "Forța de frecare", "De ce alunecă pantofii pe gheață, dar nu pe asfalt?", "μ"),
        ("interactiuni", "Recapitulare: interacțiuni", "Ești gata de test?", "✓"),
        ("teste-u2", "Teste recapitulative, unitatea 2", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Lucrul mecanic. Energie", "Unitatea 3", [
        ("lucrul-mecanic", "Lucrul mecanic", "Ții un ghiozdan greu o oră. Ai efectuat lucru mecanic?", "L"),
        ("puterea", "Puterea mecanică", "De ce obosești mai tare urcând scările în fugă?", "W"),
        ("randamentul", "Planul înclinat. Randamentul", "De ce drumurile de munte urcă în serpentine?", "η"),
        ("energia-mecanica", "Energia mecanică", "De unde ia viteză vagonetul din montagne russe?", "E"),
        ("lucrul-energie", "Recapitulare: lucru mecanic și energie", "Ești gata de test?", "✓"),
        ("teste-u3", "Teste recapitulative, unitatea 3", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Echilibrul corpurilor", "Unitatea 4", [
        ("translatie", "Echilibrul de translație", "De ce stă inelul pe loc când trei oameni îl trag?", "R=0"),
        ("momentul-fortei", "Momentul forței. Echilibrul de rotație", "De ce clanța e departe de balamale?", "M"),
        ("parghia", "Pârghia. Pârghii în corpul omului", "Cum ridici o mașină cu o bară?", "⚖"),
        ("scripetele", "Scripetele", "Cum urci o găleată grea fără să tragi de două ori mai tare?", "◎"),
        ("centrul-greutate", "Centrul de greutate", "Unde stă greutatea unei furculițe?", "G"),
        ("echilibru-energie", "Echilibrul corpurilor și energia potențială", "De ce revine hopa-mitică în picioare?", "Ep"),
        ("echilibrul-corpurilor", "Recapitulare: echilibrul corpurilor", "Ești gata de test?", "✓"),
        ("teste-u4", "Teste recapitulative, unitatea 4", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Statica fluidelor", "Unitatea 5", [
        ("presiunea", "Presiunea. Presiunea hidrostatică", "De ce nu te scufunzi în zăpadă cu schiurile?", "p"),
        ("presiunea-atmosferica", "Presiunea atmosferică", "De ce nu au putut 16 cai să despartă două emisfere?", "atm"),
        ("legea-pascal", "Legea lui Pascal. Aplicații", "Cum ridică un deget o mașină?", "Pa"),
        ("legea-arhimede", "Legea lui Arhimede. Aplicații", "Cum plutește un vapor de oțel?", "FA"),
        ("statica-fluidelor", "Recapitulare: statica fluidelor", "Ești gata de test?", "✓"),
        ("teste-u5", "Teste recapitulative, unitatea 5", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Unde mecanice. Sunetul", "Unitatea 6", [
        ("oscilatii", "Oscilații mecanice", "De ce un leagăn are propriul lui ritm?", "T"),
        ("undele", "Unde mecanice", "Ce pleacă din locul unde arunci pietricica în lac?", "λ"),
        ("sunetul", "Sunetul. Propagarea", "Cât de departe a căzut fulgerul?", "v"),
        ("caracteristicile-sunetului", "Caracteristicile sunetului", "De ce sună altfel aceeași notă la pian și la vioară?", "Hz"),
        ("sunetul-recap", "Recapitulare: unde și sunet", "Ești gata de test?", "✓"),
        ("teste-u6", "Teste recapitulative, unitatea 6", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
]

BIO_UNITS = [
    ("Organismul uman. Funcțiile de relație", "Unitatea 1", [
        ("corpul", "Alcătuirea corpului omenesc", "Unde e ficatul: în dreapta sau în stânga?", "◎"),
        ("celula", "Celula și țesuturile", "Ce mare e o celulă?", "◌"),
        ("functiile", "Funcțiile organismului", "Ce au în comun un ochi, un mușchi și o glandă?", "⇄"),
        ("organismul", "Recapitulare: organismul uman", "Ești gata de test?", "✓"),
        ("teste-u1", "Teste recapitulative, unitatea 1", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Sistemul nervos", "Unitatea 2", [
        ("neuronul", "Neuronul și impulsul nervos", "Cât de repede aleargă un semnal prin nervi?", "N"),
        ("maduva", "Măduva spinării", "De ce sare piciorul când medicul îți lovește genunchiul?", "M"),
        ("encefalul", "Encefalul", "Ce parte a creierului te ține pe bicicletă?", "E"),
        ("vegetativ", "Sistemul nervos vegetativ", "De ce ți se usucă gura când ți-e frică?", "V"),
        ("igiena-nervos", "Igiena sistemului nervos", "De ce înveți mai bine după o noapte de somn?", "z"),
        ("nervos", "Recapitulare: sistemul nervos", "Ești gata de test?", "✓"),
        ("teste-u2", "Teste recapitulative, unitatea 2", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Organele de simț și simțurile la om", "Unitatea 3", [
        ("ochiul", "Ochiul și simțul văzului", "De ce nu vezi gaura din imaginea ta?", "◉"),
        ("urechea", "Urechea. Auzul și echilibrul", "Cum ajunge o șoaptă la creier prin trei oscioare?", "♪"),
        ("nasul", "Nasul și simțul mirosului", "De ce nu simți gustul mâncării când ești răcit?", "≈"),
        ("gustul", "Limba și simțul gustului", "Simți dulcele doar cu vârful limbii?", "◔"),
        ("pielea", "Pielea și sensibilitatea cutanată", "De ce simți cu degetul ce nu simți cu spatele?", "✋"),
        ("vertebrate", "Simțurile la vertebrate", "Cum vede un șarpe un șoarece în întuneric?", "V"),
        ("simturile", "Recapitulare: organele de simț", "Ești gata de test?", "✓"),
        ("teste-u3", "Teste recapitulative, unitatea 3", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Glandele endocrine", "Unitatea 4", [
        ("hipofiza", "Glandele endocrine. Hipofiza", "Cum ajunge cineva la 2,5 metri înălțime?", "H"),
        ("tiroida", "Glanda tiroidă", "De ce se pune iod în sarea de bucătărie?", "I"),
        ("suprarenalele", "Glandele suprarenale", "Ce se întâmplă în corpul tău când vezi un urs?", "A"),
        ("pancreasul", "Pancreasul endocrin", "Ce s-a întâmplat cu zahărul din prăjitură?", "◈"),
        ("glandele", "Recapitulare: glandele endocrine", "Ești gata de test?", "✓"),
        ("teste-u4", "Teste recapitulative, unitatea 4", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Locomoția și sistemul locomotor", "Unitatea 5", [
        ("oasele", "Sistemul osos", "De ce nu se rupe femurul când sari?", "Os"),
        ("muschii", "Sistemul muscular", "De ce n-ai niciun mușchi care să împingă?", "M"),
        ("articulatiile", "Articulațiile", "De ce cotul se îndoaie doar într-o parte?", "◠"),
        ("igiena-locomotor", "Igiena sistemului locomotor", "Cât de greu are voie să fie ghiozdanul tău?", "+"),
        ("locomotia-vertebrate", "Locomoția la vertebrate", "Pe ce deget calcă un cal?", "V"),
        ("integrarea", "Integrarea funcțiilor de relație", "Cât de repede prinzi o riglă care cade?", "⟲"),
        ("locomotia", "Recapitulare: locomoția", "Ești gata de test?", "✓"),
        ("teste-u5", "Teste recapitulative, unitatea 5", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Reproducerea", "Unitatea 6", [
        ("reproducerea", "Sistemul reproducător", "De ce sunt ovarele și testiculele și glande?", "⚭"),
        ("pubertatea", "Pubertatea", "De ce crești 10 cm într-un an?", "↑"),
        ("dezvoltarea", "De la o celulă la un bebeluș", "Cât timp crește un copil înainte să se nască?", "◔"),
        ("igiena-reproducerii", "Igiena sistemului reproducător", "Ce vaccin te apără de un cancer?", "+"),
        ("reproducere", "Recapitulare: reproducerea", "Ești gata de test?", "✓"),
        ("teste-u6", "Teste recapitulative, unitatea 6", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Mecanisme de autoreglare", "Unitatea 7", [
        ("homeostazia", "Homeostazia", "Cum își păstrează corpul 37 °C și iarna, și vara?", "≡"),
        ("termoreglarea", "Termoreglarea", "De ce transpiri când alergi și tremuri când ți-e frig?", "°"),
        ("reglarea", "Reglarea nervoasă și umorală", "Cine îți spune că ți-e sete?", "⇅"),
        ("autoreglarea", "Recapitulare: autoreglarea", "Ești gata de test?", "✓"),
        ("teste-u7", "Teste recapitulative, unitatea 7", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
]

IST_UNITS = [
    ("Lumea la sfârșitul secolului al XIX-lea și începutul secolului al XX-lea", "Unitatea 1", [
        ("aliantele", "Marile alianțe", "Cum a ajuns Europa împărțită în două tabere?", "⚔"),
        ("primul-razboi", "Primul Război Mondial", "Cum a pornit un război mondial de la două focuri de armă?", "1914"),
        ("romania-razboi", "România în Primul Război Mondial", "De ce are 1 decembrie două date?", "RO"),
        ("tratatele", "Tratatele de pace. Noua hartă a Europei", "Cum s-a schimbat harta Europei după 1918?", "✎"),
        ("lumea-1914", "Recapitulare: lumea la începutul secolului XX", "Ești gata de test?", "✓"),
        ("teste-u1", "Teste recapitulative, unitatea 1", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Perioada interbelică: o lume în schimbare", "Unitatea 2", [
        ("viata-cotidiana", "Viața cotidiană între războaie", "Cum arăta o zi în 1930?", "☼"),
        ("marea-criza", "Marea Criză economică", "Cum poate pierde bursa 89% în trei ani?", "↘"),
        ("democratie-totalitarism", "Cetățean și stat: democrație și totalitarism", "Ce le lipsește oamenilor într-o dictatură?", "⚖"),
        ("comunism-nazism", "Studiu de caz: comunismul și nazismul", "Cum ajunge un stat să-și terorizeze propriii cetățeni?", "!"),
        ("interbelica", "Recapitulare: perioada interbelică", "Ești gata de test?", "✓"),
        ("teste-u2", "Teste recapitulative, unitatea 2", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Lumea în război", "Unitatea 3", [
        ("agresiunea", "Relațiile internaționale. Agresiunea statelor totalitare", "Cum a cedat Europa în fața lui Hitler, pas cu pas?", "→"),
        ("al-doilea-razboi", "Al Doilea Război Mondial", "Cum a devenit războiul cu adevărat mondial?", "1939"),
        ("romania-al-doilea", "România în al Doilea Război Mondial", "Cum a pierdut România o treime din teritoriu într-o singură vară?", "RO"),
        ("holocaustul", "Studiu de caz: Holocaustul", "De ce ne amintim?", "✡"),
        ("lumea-in-razboi", "Recapitulare: lumea în război", "Ești gata de test?", "✓"),
        ("teste-u3", "Teste recapitulative, unitatea 3", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Lumea postbelică", "Unitatea 4", [
        ("reconstructia", "Reconstrucția și drepturile omului", "Cum s-a ridicat Europa din ruine?", "↑"),
        ("razboiul-rece", "Democrație și comunism: Războiul Rece", "Cum poate fi un război „rece”?", "❄"),
        ("uniunea-europeana", "Uniunea Europeană", "Cum au devenit dușmanii parteneri?", "★"),
        ("lumea-azi", "Lumea contemporană", "Ce înseamnă globalizarea pentru tine?", "◎"),
        ("postbelica", "Recapitulare: lumea postbelică", "Ești gata de test?", "✓"),
        ("teste-u4", "Teste recapitulative, unitatea 4", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
]

# Programa de matematică, clasa a VII-a (OMEN 3393/2017). U4 și U5 păstrează lecțiile site-ului vechi.
MAT_UNITS = [
    ("Mulțimea numerelor reale", "Unitatea 1", [
        ("radacina-patrata", "Rădăcina pătrată. Estimarea ei", "Ce latură are un pătrat cu aria de 2 m²?", "√"),
        ("radicali", "Scoaterea și introducerea factorilor sub radical", "De ce √12 e totuna cu 2√3?", "√a"),
        ("numere-reale", "Numere iraționale. Mulțimea numerelor reale", "Se poate scrie √2 ca fracție?", "ℝ"),
        ("modul-ordonare", "Modulul. Compararea și ordonarea numerelor reale", "Care e mai mare: 3√2 sau 2√3?", "|x|"),
        ("operatii-reale", "Operații cu numere reale. Raționalizarea", "Cum scapi de radical de la numitor?", "±"),
        ("medii", "Media aritmetică ponderată și media geometrică", "Cum se calculează media la purtare… și la teză?", "x̄"),
        ("reale-recap", "Recapitulare: numere reale", "Ești gata de test?", "✓"),
        ("teste-u1", "Teste recapitulative, unitatea 1", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Ecuații și sisteme de ecuații liniare", "Unitatea 2", [
        ("ecuatii", "Ecuații de forma ax + b = 0", "Ce număr ascunde x când 3x + 5 = 20?", "x"),
        ("sisteme", "Sisteme de două ecuații. Substituția și reducerea", "Câte găini și câți iepuri sunt în curte?", "{"),
        ("probleme-ecuatii", "Probleme rezolvate cu ecuații și sisteme", "Cum transformi o problemă în ecuație?", "?"),
        ("ecuatii-recap", "Recapitulare: ecuații și sisteme", "Ești gata de test?", "✓"),
        ("teste-u2", "Teste recapitulative, unitatea 2", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Elemente de organizare a datelor", "Unitatea 3", [
        ("produs-cartezian", "Produsul cartezian. Sistemul de axe", "Cum găsești o navă în jocul de vapoare?", "×"),
        ("distanta-puncte", "Distanța dintre două puncte în plan", "Cât de departe e școala, în linie dreaptă?", "↔"),
        ("dependente", "Dependențe funcționale: tabele și grafice", "Cât costă 7 kg de mere, după grafic?", "↗"),
        ("statistica", "Date statistice. Poligonul frecvențelor", "Care e cea mai frecventă notă din clasă?", "▥"),
        ("date-recap", "Recapitulare: organizarea datelor", "Ești gata de test?", "✓"),
        ("teste-u3", "Teste recapitulative, unitatea 3", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Patrulaterul", "Unitatea 4", [
        ("patrulaterul-convex", "Patrulaterul convex. Suma măsurilor unghiurilor", "De ce fac unghiurile oricărei foi rupte în patru colțuri tot 360°?", "360°"),
        ("paralelogramul", "Paralelogramul. Proprietăți", "Ce figură apare când două linii de tramvai se încrucișează?", "▱"),
        ("linia-mijlocie", "Linia mijlocie în triunghi. Centrul de greutate", "În ce punct ții un triunghi de carton în echilibru pe un creion?", "△"),
        ("dreptunghiul", "Dreptunghiul. Proprietăți", "Cum verifică un tâmplar că o ramă are colțurile drepte, fără echer?", "▭"),
        ("rombul", "Rombul. Proprietăți", "Ce au în comun Coloana Infinită, zmeul și un covor oltenesc?", "◇"),
        ("patratul", "Pătratul. Proprietăți", "Indicatorul galben „Drum cu prioritate” e romb sau pătrat?", "□"),
        ("trapezul", "Trapezul. Linia mijlocie în trapez", "Ce legătură are aparatul acrobaților de la circ cu geometria?", "⏢"),
        ("perimetre-arii", "Perimetre și arii", "De ce un paralelogram „strâmb” are aceeași arie ca un dreptunghi?", "A"),
        ("patrulaterul", "Recapitulare: Patrulaterul", "Ești gata de testul despre patrulatere?", "✓"),
        ("teste-u4", "Teste recapitulative, unitatea 4", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Cercul", "Unitatea 5", [
        ("coarde-arce", "Cercul. Coarde și arce. Proprietăți", "De ce o pizza tăiată „în stea” are felii egale?", "◯"),
        ("unghi-inscris", "Unghi înscris în cerc", "De unde vezi poarta sub același unghi, oriunde ai sta pe un arc?", "∠"),
        ("tangente", "Tangente la cerc", "În ce direcție zboară ciocanul când atletul îi dă drumul?", "⊥"),
        ("poligoane-regulate", "Poligoane regulate înscrise în cerc", "Cum desenezi un hexagon perfect doar cu un compas?", "⬡"),
        ("lungimea-aria", "Lungimea cercului și aria discului", "Ce pizza e mai avantajoasă: una mică sau una mare?", "π"),
        ("cercul", "Recapitulare: Cercul", "Ești gata de testul despre cerc?", "✓"),
        ("teste-u5", "Teste recapitulative, unitatea 5", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Asemănarea triunghiurilor", "Unitatea 6", [
        ("segmente-proportionale", "Segmente proporționale. Paralele echidistante", "Cum împarți o scândură în 7 părți egale fără riglă gradată?", "a:b"),
        ("thales", "Teorema lui Thales și reciproca", "Cum afli lățimea unui lac fără să-l treci?", "∥"),
        ("triunghiuri-asemenea", "Triunghiuri asemenea. Teorema fundamentală", "De ce o fotografie mărită nu se deformează?", "∼"),
        ("criterii-asemanare", "Criteriile de asemănare. Aplicații", "Cât de înalt e un copac, dacă știi cât e umbra ta?", "≈"),
        ("asemanare-recap", "Recapitulare: asemănarea", "Ești gata de test?", "✓"),
        ("teste-u6", "Teste recapitulative, unitatea 6", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Relații metrice în triunghiul dreptunghic", "Unitatea 7", [
        ("proiectii", "Proiecții ortogonale. Teorema înălțimii", "Ce umbră lasă un băț luminat drept de sus?", "⊥"),
        ("teorema-catetei", "Teorema catetei", "Ce legătură are o catetă cu proiecția ei?", "c²"),
        ("pitagora", "Teorema lui Pitagora și reciproca", "Cum faci un unghi drept doar cu o sfoară cu noduri?", "a²+b²"),
        ("trigonometrie", "Sinus, cosinus, tangentă, cotangentă", "Cât de abruptă e o pantă de 10%?", "sin"),
        ("rezolvare-triunghi", "Rezolvarea triunghiului dreptunghic", "Cât de lungă trebuie să fie scara pompierilor?", "△"),
        ("metrice-recap", "Recapitulare: relații metrice", "Ești gata de test?", "✓"),
        ("teste-u7", "Teste recapitulative, unitatea 7", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
]

FAVICON = ("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E"
           "%3Ccircle cx=%2216%22 cy=%2216%22 r=%2215%22 fill=%22%230b1020%22/%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%225%22 fill=%22%23ff6b5e%22/%3E"
           "%3Ccircle cx=%2227%22 cy=%2216%22 r=%223%22 fill=%22%23ffd23f%22/%3E%3C/svg%3E")
LIBS = {
    "three": {"three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
              "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"},
    "gsap": {"gsap": "https://cdn.jsdelivr.net/npm/gsap@3.13.0/+esm"},
    "leaflet": {"leaflet": "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet-src.esm.js"},
    "matter": {"matter-js": "https://cdn.jsdelivr.net/npm/matter-js@0.20.0/+esm"},
    "jsxgraph": {"jsxgraph": "https://cdn.jsdelivr.net/npm/jsxgraph@1.14.4/distrib/jsxgraphcore.mjs"},
    "katex": {"katex": "https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.mjs"},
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


def lesson_page(S, slug, short, meta, body):
    order = S["order"]
    i = [s for s, *_ in order].index(slug)
    nxt = order[i + 1] if i + 1 < len(order) else None
    nav = "".join(f'<a href="#{a}">{b}</a>' for a, b in meta.get("nav", []))
    title = S["titles"][slug]
    main, footer = body.split("<footer>", 1) if "<footer>" in body else (body, "")
    next_btn = (f'<a class="btn" href="{nxt[0]}.html">Mai departe: {nxt[1]} →</a>' if nxt else "")
    return (head(f"{title} · {S['name']} {S['grade']} · Învață altfel", meta["desc"], meta) +
            f"""<header class="top"><div class="wrap">
  <a href="index.html">{S['short']} <span class="crumb">/ {short}</span></a>
  <nav aria-label="Secțiuni">{nav}</nav>
  <div class="bar" id="bar"></div>
</div></header>
<main>
{main.strip()}
<section class="next"><div class="wrap row">{next_btn}<a class="btn ghost" href="index.html">Toate lecțiile</a></div></section>
</main>
<footer>{footer.strip()}
<script type="module" src="../assets/js/{meta.get('js', S['js'] + slug)}.js"></script>
</body>
</html>
""")


ENG_UNITS = [
    ("The easy life", "Unitatea 1", [
        ("inventions", "Reading: Inventions for lazy days", "Ce ai inventa ca să scapi de treburile plictisitoare?", "✎"),
        ("have-to", "Grammar: have to / don't have to", "„Nu trebuie” înseamnă „nu e nevoie” sau „e interzis”?", "!"),
        ("should-must", "Grammar: should, must, mustn't", "Care e diferența dintre un sfat și o regulă?", "§"),
        ("gadgets", "Vocabulary: Gadgets and housework", "Cum se numesc în engleză aparatele și treburile din casă?", "⌂"),
        ("like-expressions", "WordWise: Expressions with like", "Ce înseamnă „What's it like?” și de ce nu e despre plăcut?", "≈"),
        ("asking-clarification", "Functions: Asking for repetition and clarification", "Ce spui când n-ai înțeles, fără să te blochezi?", "?"),
        ("inventions-culture", "Culture: Inventions that changed the world", "Ce invenție folosești zilnic fără să te gândești la ea?", "✦"),
        ("housework-paragraph", "Writing: A paragraph about housework", "Cum scrii un paragraf care se leagă, nu o listă de propoziții?", "@"),
        ("the-easy-life", "Recapitulare: The easy life", "Ești gata de test?", "✓"),
        ("teste-u1", "Teste recapitulative, unitatea 1", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Sporting moments", "Unitatea 2", [
        ("never-give-up", "Reading: Never give up", "Ce face un sportiv în ziua în care pierde?", "✎"),
        ("past-continuous", "Grammar: Past continuous", "Ce făceai ieri la ora cinci?", "~"),
        ("past-simple-continuous", "Grammar: Past continuous vs. past simple; when, while", "Cum povestești ceva care a întrerupt altceva?", "⏸"),
        ("sports", "Vocabulary: Sports and sports verbs", "De ce zici „play tennis”, dar „go swimming” și „do karate”?", "⚽"),
        ("sequence-adverbs", "Vocabulary: Adverbs of sequence", "Cum legi întâmplările, ca povestea să curgă?", "1·2·3"),
        ("talking-about-feelings", "Functions: Talking about feelings", "Cum întrebi pe cineva ce simte și ce răspunzi?", "♥"),
        ("olympic-games", "Culture: The Olympic Games", "Ce au și ce n-au reușit Jocurile Olimpice?", "◯"),
        ("sports-article", "Writing: An article about a sporting event", "Cum scrii despre un meci pentru cineva care nu l-a văzut?", "@"),
        ("sporting-moments", "Recapitulare: Sporting moments", "Ești gata de test?", "✓"),
        ("teste-u2", "Teste recapitulative, unitatea 2", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Travellers' tales", "Unitatea 3", [
        ("non-stop-traveller", "Reading: A traveller's blog", "Poți călători ani la rând fără să te oprești?", "✎"),
        ("present-perfect", "Grammar: Present perfect simple", "Cum spui că ai făcut ceva, fără să spui când?", "✔"),
        ("ever-never", "Grammar: Present perfect with ever / never", "Ai mâncat vreodată ceva ciudat?", "?"),
        ("perfect-or-past", "Grammar: Present perfect vs. past simple", "De ce „I have seen it yesterday” e greșit?", "⇄"),
        ("transport", "Vocabulary: Transport, travel and travel verbs", "Prinzi, pierzi sau iei autobuzul, în engleză?", "→"),
        ("look-phrasal", "WordWise: Phrasal verbs with look", "Cum se schimbă „look” cu un singur cuvințel după el?", "◉"),
        ("suggestions", "Functions: Making suggestions", "Cum propui ceva fără să pari șef?", "…"),
        ("journeys-to-school", "Culture: Hard journeys to school", "Cât de greu poate fi drumul până la școală?", "⛰"),
        ("personal-profile", "Writing: A personal profile", "Cum te prezinți în câteva rânduri?", "@"),
        ("travellers-tales", "Recapitulare: Travellers' tales", "Ești gata de test?", "✓"),
        ("teste-u3", "Teste recapitulative, unitatea 3", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("The ways we learn", "Unitatea 4", [
        ("tinkering-school", "Reading: A school with real tools", "Ai lăsa niște copii să construiască un montagne russe cu unelte adevărate?", "✎"),
        ("for-since", "Grammar: Present perfect with for and since", "„Locuiesc aici de trei ani”: cum spui asta fără „I live”?", "⟼"),
        ("school-subjects", "Vocabulary: School subjects", "Cum se numesc în engleză orele din orarul tău?", "Aa"),
        ("asking-permission", "Functions: Asking, giving and refusing permission", "Cum ceri bicicleta cuiva fără să sune a ordin?", "?"),
        ("brain-change", "Reading: Learning is brain change", "Creierul tău e ca un hard disk sau ca o grădină?", "✎"),
        ("verbs-thinking", "Vocabulary: Verbs about thinking", "Cum spui „mă întreb”, „îmi dau seama” și „bănuiesc”?", "…"),
        ("articles", "Grammar: Countable and uncountable nouns; a, an, the", "De ce zici „an apple”, dar „sugar” fără nimic?", "a·an"),
        ("irregular-plurals", "Grammar: Irregular plurals", "Un șoarece, doi… „mouses”?", "×2"),
        ("subject-verb", "Grammar: Subject–verb agreement", "De ce „sugar tastes”, dar „carrots taste”?", "-s"),
        ("day-in-the-life", "Culture: A day in the life of…", "Cum arată o zi la o școală de muzică sau de sport?", "24h"),
        ("school-email", "Writing: An email about your school routine", "Un prieten din Anglia te întreabă cum e la școală. Ce îi scrii?", "@"),
        ("the-ways-we-learn", "Recapitulare: The ways we learn", "Ești gata de test?", "✓"),
        ("teste-u4", "Teste recapitulative, unitatea 4", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Social networking", "Unitatea 5", [
        ("online-behaviour", "Reading: Think before you act online", "Ce se poate întâmpla cu o postare scrisă în zece secunde?", "✎"),
        ("indefinite-pronouns", "Grammar: Indefinite pronouns", "Care e diferența dintre „someone”, „anyone” și „no one”?", "∃"),
        ("it-terms", "Vocabulary: IT terms, modern technology", "Cum spui că ți s-a blocat calculatorul?", "⌨"),
        ("all-some-none-of-them", "Grammar: all / some / none / any of them", "Toți, unii, niciunul: cum spui asta despre un grup?", "∀"),
        ("messages", "Reading: Messages, notes, posts and emails", "Cum recunoști un mesaj, un anunț, o postare și un email?", "✉"),
        ("prepositional-verbs", "Grammar: Prepositional verbs", "De ce „listen to music”, nu „listen music”?", "to"),
        ("phrasal-verbs", "Grammar: Phrasal verbs", "De ce merge „turn it off”, dar nu „turn off it”?", "⏻"),
        ("phrases-for-fluency", "Speaking: Phrases for fluency; just", "Cum suni mai natural când vorbești?", "“”"),
        ("offering-encouragement", "Functions: Offering encouragement", "Ce spui unui prieten căruia îi e frică să încerce?", "♥"),
        ("communication-history", "Culture: Communication through history", "Cum s-a ajuns de la pictura din peșteră la mesajul de azi?", "⌛"),
        ("web-page-advice", "Writing: A web page giving advice", "Cum scrii sfaturi pe care le înțelege oricine?", "@"),
        ("social-networking", "Recapitulare: Social networking", "Ești gata de test?", "✓"),
        ("teste-u5", "Teste recapitulative, unitatea 5", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("My life in music", "Unitatea 6", [
        ("singer-songwriter", "Reading: Advice for a young songwriter", "Ce sfat i-ai da cuiva care vrea să cânte pe scenă?", "✎"),
        ("perfect-continuous", "Grammar: Present perfect continuous", "Cum spui că exersezi de două ore și încă n-ai terminat?", "…"),
        ("perfect-simple-continuous", "Grammar: Present perfect simple vs. continuous", "Contează rezultatul sau cât a durat?", "⇄"),
        ("making-music", "Vocabulary: Making music", "Cum se numesc instrumentele și oamenii din trupă?", "♫"),
        ("out-phrasal", "Vocabulary: Phrasal verbs with out", "Ce au în comun „find out” și „run out”?", "out"),
        ("helpful-suggestions", "Functions: Feelings and helpful suggestions", "Cum ajuți pe cineva care e supărat?", "♥"),
        ("music-of-ireland", "Culture: The music of Ireland", "De ce are Irlanda o harpă pe monede?", "☘"),
        ("band-story", "Writing: The story of your favourite band", "Cum spui povestea unei trupe în ordine?", "@"),
        ("my-life-in-music", "Recapitulare: My life in music", "Ești gata de test?", "✓"),
        ("teste-u6", "Teste recapitulative, unitatea 6", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Future bodies", "Unitatea 7", [
        ("changing-bodies", "Reading: Changing bodies", "Cum ar putea arăta oamenii peste mii de ani?", "✎"),
        ("will-predictions", "Grammar: will / won't for predictions", "Cum spui ce crezi că se va întâmpla?", "will"),
        ("first-conditional", "Grammar: First conditional", "Dacă plouă, ce faci? De ce nu spui „if it will rain”?", "if"),
        ("time-clauses", "Grammar: Time clauses with when / as soon as", "De ce „when I get home”, nu „when I will get home”?", "⌚"),
        ("parts-of-the-body", "Vocabulary: Parts of the body", "Cum îi spui medicului unde te doare?", "Aa"),
        ("do-expressions", "WordWise: Expressions with do", "Ce „faci” cu „do” și ce „faci” cu „make”?", "do"),
        ("health-problem", "Functions: A health problem; sympathising", "Ce spui când te doare și ce spui când îl doare pe altul?", "+"),
        ("keeping-healthy", "Culture: Keeping healthy", "Ce făceau oamenii ca să fie sănătoși, înainte de medicina de azi?", "♥"),
        ("phone-message", "Writing: A phone message; a story", "Ce trebuie să conțină un mesaj scurt?", "@"),
        ("future-bodies", "Recapitulare: Future bodies", "Ești gata de test?", "✓"),
        ("teste-u7", "Teste recapitulative, unitatea 7", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Making a difference", "Unitatea 8", [
        ("hot-topic", "Reading: The environment", "Ce poate schimba o clasă de elevi?", "✎"),
        ("may-might-could", "Grammar: may, might, could for possibility", "Cum spui „poate” cu verbe diferite?", "%"),
        ("unless", "Grammar: unless in first conditional", "Cum spui „dacă nu” cu un singur cuvânt?", "≠"),
        ("environment", "Vocabulary: The environment", "Cum vorbești despre poluare și reciclare?", "♻"),
        ("energy-verbs", "Vocabulary: Verbs to talk about energy", "Lași lumina aprinsă sau o stingi, în engleză?", "⚡"),
        ("surprise-enthusiasm", "Functions: Expressing surprise and enthusiasm", "Cum arăți că te bucuri, nu doar „OK”?", "!"),
        ("before-its-too-late", "Culture: Before it's too late", "Ce specii au fost salvate la limită?", "✦"),
        ("magazine-article", "Writing: An article for the school magazine", "Cum convingi pe cineva în 100 de cuvinte?", "@"),
        ("making-a-difference", "Recapitulare: Making a difference", "Ești gata de test?", "✓"),
        ("teste-u8", "Teste recapitulative, unitatea 8", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("News from the future", "Unitatea 9", [
        ("world-today", "Reading: News from the future", "Cum ar suna un ziar din viitor?", "✎"),
        ("future-forms", "Grammar: Future forms", "will, going to sau present continuous?", "→"),
        ("question-tags", "Grammar: Question tags", "Cum spui „nu-i așa?” în engleză?", "?"),
        ("so-neither", "Grammar: So / Neither / Nor", "Cum spui „și eu” și „nici eu”?", "="),
        ("future-time", "Vocabulary: Future time expressions", "Poimâine, peste o lună, în curând: cum le spui?", "⌛"),
        ("arranging-a-party", "Vocabulary: Arranging a party; about", "Ce ai de făcut ca să iasă o petrecere?", "✦"),
        ("checking-information", "Functions: Checking information, agreeing", "Cum verifici că ai înțeles bine?", "✔"),
        ("life-in-the-future", "Culture: Life 100 years from today", "Ce preziceri despre viitor s-au împlinit?", "24"),
        ("invitation", "Writing: An invitation", "Ce trebuie să afle invitatul din invitație?", "@"),
        ("news-from-the-future", "Recapitulare: News from the future", "Ești gata de test?", "✓"),
        ("teste-u9", "Teste recapitulative, unitatea 9", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Always look on the bright side", "Unitatea 10", [
        ("my-take-on-the-world", "Reading: A blog about worries", "Ce faci cu o grijă care nu-ți dă pace?", "✎"),
        ("future-continuous", "Grammar: Future continuous", "Ce vei face mâine la ora asta?", "~"),
        ("about-to", "Vocabulary: about to, off to, on the point of", "Cum spui că ești gata-gata să faci ceva?", "→"),
        ("future-feelings", "Vocabulary: Feelings about future events", "Abia aștepți sau te îngrijorezi?", "♥"),
        ("cheering-up", "Functions: Cheering someone up", "Ce spui ca să înveselești pe cineva?", "☀"),
        ("strange-laws", "Culture: Strange laws around the world", "Care legi ciudate sunt adevărate și care sunt inventate?", "§"),
        ("silver-lining", "Writing: A short story ending", "Cum închei o poveste cu speranță?", "@"),
        ("bright-side", "Recapitulare: Always look on the bright side", "Ești gata de test?", "✓"),
        ("teste-u10", "Teste recapitulative, unitatea 10", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
]


FR_UNITS = [
    ("On fait les courses !", "Unitatea 1", [
        ("au-marche", "Je repère : au marché", "Ce îi spui vânzătorului când vrei un kilogram de mere?", "✎"),
        ("exprimer-quantite", "Exprimer la quantité", "Un kilogram, o felie, o sticlă: cum spui cât vrei?", "kg"),
        ("les-commerces", "Les commerces", "Pâinea de la „boulangerie”, dar carnea de unde?", "⌂"),
        ("les-aliments", "Les aliments", "Ce ai în frigider, în franceză?", "Aa"),
        ("article-partitif", "L'article partitif", "De ce francezul mănâncă „du pain”, nu „pain”?", "du"),
        ("adverbes-quantite", "Les adverbes de quantité", "Mult, puțin, prea mult: ce se întâmplă cu „du” după ele?", "±"),
        ("verbe-devoir", "Le présent du verbe devoir", "Cum spui „trebuie să” și cum spui „nu trebuie”?", "!"),
        ("lire-les-courses", "Je lis et je comprends : la liste oubliée", "Ce faci dacă ai uitat lista de cumpărături acasă?", "☰"),
        ("gouts-de-france", "Je m'informe : goûts de France", "De ce a ajuns bagheta pe lista UNESCO?", "✦"),
        ("une-specialite", "Projet : l'histoire d'une spécialité", "Cum prezinți un fel de mâncare în șase propoziții?", "@"),
        ("on-fait-les-courses", "Recapitulare : On fait les courses !", "Ești gata de test?", "✓"),
        ("teste-u1", "Teste recapitulative, unitatea 1", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Ma journée", "Unitatea 2", [
        ("ma-matinee", "Je repère : une matinée de Léa", "Ce faci între ceasul care sună și prima oră?", "✎"),
        ("situer-dans-le-temps", "Situer dans le temps", "E șapte și jumătate sau opt fără un sfert?", "⌚"),
        ("activites-quotidiennes", "Les activités quotidiennes", "Te trezești, te speli, te îmbraci: cum le spui?", "Aa"),
        ("les-repas", "Les repas de la journée", "Câte mese are o zi în franceză?", "◐"),
        ("verbes-pronominaux", "Les verbes pronominaux en -er", "De ce „je me lave”, dar „je lave la voiture”?", "se"),
        ("tout-chaque", "Tout et chaque", "„Toată ziua” și „în fiecare zi”: care e diferența?", "∀"),
        ("verbe-boire", "Le présent du verbe boire", "Nous boivons sau nous buvons?", "◡"),
        ("lire-une-journee", "Je lis et je comprends : deux journées", "Cum arată ziua unei înotătoare și cea a unui brutar?", "☰"),
        ("repas-en-france", "Je m'informe : le repas en France", "De ce mănâncă francezii brânza înainte de desert?", "✦"),
        ("un-menu-francais", "Projet : un menu français", "Cum compui un meniu cu entrée, plat și dessert?", "@"),
        ("ma-journee", "Recapitulare : Ma journée", "Ești gata de test?", "✓"),
        ("teste-u2", "Teste recapitulative, unitatea 2", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("On va faire la fête !", "Unitatea 3", [
        ("une-fete-surprise", "Je repère : une fête surprise", "Cum organizezi o petrecere fără să afle sărbătoritul?", "✎"),
        ("decrire-un-evenement", "Décrire un événement", "Cine, când, unde, de ce: cum povestești o sărbătoare?", "?"),
        ("fetes-de-famille", "Les fêtes de famille", "Ce îi urezi cuiva de ziua lui și ce îi urezi la nuntă?", "✧"),
        ("plats-traditionnels", "Les plats traditionnels", "Ce se mănâncă la sărbători în Franța și la noi?", "Aa"),
        ("nombres-60-100", "Les nombres de 60 à 100", "De ce 99 se spune „patru-douăzeci-zece-nouă”?", "99"),
        ("verbe-vouloir", "Le présent du verbe vouloir", "„Vreau” sau „aș vrea”: care sună politicos?", "V"),
        ("pronom-cod", "Le pronom complément d'objet direct", "Cum spui „îl văd”, „o aștept”, „le cumpăr”?", "le"),
        ("lire-la-fete", "Je lis et je comprends : trois invitations", "Cum recunoști o invitație, o felicitare și un anunț?", "☰"),
        ("repas-de-noel", "Je m'informe : le repas de Noël", "De ce mănâncă francezii un buștean de Crăciun?", "✦"),
        ("livret-de-cuisine", "Projet : un livret de cuisine", "Cum scrii o rețetă pe care o poate urma oricine?", "@"),
        ("on-va-faire-la-fete", "Recapitulare : On va faire la fête !", "Ești gata de test?", "✓"),
        ("teste-u3", "Teste recapitulative, unitatea 3", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("À chacun son style", "Unitatea 4", [
        ("parler-de-mode", "Je repère : parler de mode et de style", "Blugi și hanorac sau cămașă și pantofi: cum îți descrii stilul?", "✎"),
        ("gouts-preferences", "Exprimer ses goûts et ses préférences", "Câte trepte are gustul în franceză?", "♥"),
        ("comparer-qualites", "Comparer : plus, aussi, moins … que", "Rochia sau blugii: care e mai scumpă, mai comodă, mai elegantă?", "⇄"),
        ("les-vetements", "Les vêtements", "Știai că vorbești deja franceză când te îmbraci?", "Aa"),
        ("les-accessoires", "Les accessoires", "Pălărie, ceas, eșarfă, inel: unde le porți, în franceză?", "◇"),
        ("verbe-mettre", "Le présent du verbe mettre", "De ce sună la fel trei forme scrise diferit?", "M"),
        ("feminin-adjectifs", "Le féminin des adjectifs", "Un pull neuf, o rochie… „neufe”?", "-e"),
        ("degres-comparaison", "Les degrés de comparaison de l'adjectif", "Cum spui „cel mai” în franceză?", "▲"),
        ("lire-la-mode", "Je lis et je comprends : la mode des ados", "Adevărat, fals sau textul nu spune?", "☰"),
        ("grands-magasins", "Je m'informe : le chic à la française", "Ce sunt „les grands magasins” din Paris?", "✦"),
        ("defile-de-mode", "Projet : le défilé de mode", "Cum îți prezinți ținuta în 30 de secunde?", "@"),
        ("a-chacun-son-style", "Recapitulare : À chacun son style", "Ești gata de test?", "✓"),
        ("teste-u4", "Teste recapitulative, unitatea 4", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Accro à mon portable", "Unitatea 5", [
        ("accro-portable", "Je repère : accro à mon portable", "Cum spui în franceză ce faci cu telefonul?", "✎"),
        ("exprimer-intention", "Exprimer l'intention, faire des projets", "„Vreau”, „aș vrea”, „am de gând”, „sper”: cum îți spui planurile?", "→"),
        ("ordinateur-internet", "L'ordinateur et Internet", "Tastatură, mouse, imprimantă: cum le spune un francez?", "⌨"),
        ("portable-textos", "Le portable et les textos", "„Slt ! T ou ? A+”: poți citi un SMS scris de un adolescent francez?", "✉"),
        ("feminin-noms", "Le féminin des noms", "Un acteur devine une actrice. Dar un chanteur?", "-e"),
        ("pluriel-noms", "Le pluriel des noms", "De ce des journaux, dar des pneus?", "×2"),
        ("futur-simple", "Le futur simple", "Cum vorbești despre viitor în franceză?", "⌛"),
        ("verbe-pouvoir", "Le présent du verbe pouvoir. Le « e » muet", "Cum ceri ceva și cum spui ce nu poți?", "P"),
        ("lire-le-numerique", "Je lis et je comprends : un téléphone fait maison", "Ce ai face cu un telefon construit de tine?", "☰"),
        ("youtubeurs", "Je m'informe : les youtubeurs des ados", "De unde află știrile un adolescent francez?", "✦"),
        ("mon-appli-video", "Projet : une vidéo sur mon appli préférée", "Poți face un clip de două minute în franceză?", "@"),
        ("accro-a-mon-portable", "Recapitulare : Accro à mon portable", "Ești gata de test?", "✓"),
        ("teste-u5", "Teste recapitulative, unitatea 5", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Nos amis, les animaux", "Unitatea 6", [
        ("sortie-au-zoo", "Je repère : une sortie au zoo", "Ce spui când vezi prima girafă adevărată?", "✎"),
        ("parler-experiences", "Donner des informations, dire ce qu'on est en train de faire", "Cum spui „tocmai fac asta”?", "…"),
        ("animaux-sauvages", "Les animaux sauvages", "Leu, urs, veveriță: cum le spui?", "Aa"),
        ("milieux-naturels", "Les milieux naturels", "Unde trăiește pinguinul și unde trăiește manchotul?", "⛰"),
        ("pronoms-indefinis", "Les pronoms indéfinis", "Cineva, nimeni, ceva, nimic: cum le așezi în propoziție?", "∃"),
        ("pronom-quoi", "Le pronom interrogatif quoi", "Când e „que” și când e „quoi”?", "?"),
        ("verbe-savoir", "Le présent du verbe savoir. Le h muet", "Știi să înoți sau poți să înoți?", "S"),
        ("lire-les-animaux", "Je lis et je comprends : le loup et le lynx", "S-au întors lupii în Franța?", "☰"),
        ("zoo-de-beauval", "Je m'informe : le ZooParc de Beauval", "Cum a ajuns o grădină cu păsări să aibă panda?", "✦"),
        ("depliant-zoo", "Projet : un dépliant pour un zoo", "Cum convingi pe cineva să vină, pe o singură foaie?", "@"),
        ("nos-amis-les-animaux", "Recapitulare : Nos amis, les animaux", "Ești gata de test?", "✓"),
        ("teste-u6", "Teste recapitulative, unitatea 6", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("Mes vacances à la campagne", "Unitatea 7", [
        ("chez-mes-grands-parents", "Je repère : chez mes grands-parents", "Ce ai făcut o săptămână fără internet?", "✎"),
        ("raconter-au-passe", "Raconter un événement au passé", "Hier, puis, enfin: cum legi întâmplările?", "1·2·3"),
        ("a-la-campagne", "À la campagne : fleurs, arbres, paysages", "Ce vezi de pe o potecă, în franceză?", "Aa"),
        ("animaux-ferme", "Les animaux de la ferme", "Cum face cocoșul în franceză?", "♪"),
        ("passe-compose", "Le passé composé avec avoir", "De ce ai nevoie de două cuvinte ca să spui „am mâncat”?", "é"),
        ("verbe-dire", "Le présent du verbe dire. La liaison", "Vous disez sau vous dites?", "D"),
        ("lire-la-campagne", "Je lis et je comprends : deux messages de vacances", "Doi copii, aceeași fermă: cine s-a plictisit?", "☰"),
        ("village-prefere", "Je m'informe : le village préféré des Français", "Cum aleg francezii satul preferat?", "✦"),
        ("diaporama-region", "Projet : ma région en diaporama", "Cum arăți frumusețea locului tău în cinci imagini?", "@"),
        ("mes-vacances-a-la-campagne", "Recapitulare : Mes vacances à la campagne", "Ești gata de test?", "✓"),
        ("teste-u7", "Teste recapitulative, unitatea 7", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
    ("J'adore les voyages", "Unitatea 8", [
        ("un-week-end-a-paris", "Je repère : un week-end à Paris", "Două zile în Paris: ce vezi întâi?", "✎"),
        ("s-orienter", "S'orienter dans l'espace", "Cum ajungi la muzeu fără hartă?", "↱"),
        ("decrire-un-monument", "Décrire un monument", "Câte trepte, câți metri, ce an: cum descrii un monument?", "▲"),
        ("en-ville", "En ville", "Primărie, gară, farmacie: cum le găsești?", "Aa"),
        ("article-contracte", "L'article contracté", "De ce „au musée”, dar „à la gare”?", "au"),
        ("pronom-ca", "Ça, cela, ce", "Un cuvânt de două litere care merge peste tot", "ça"),
        ("verbe-voir", "Le présent du verbe voir. L'intonation", "Cum se aude o întrebare?", "V"),
        ("lire-le-voyage", "Je lis et je comprends : perdus dans le métro", "Cum te descurci când ai greșit direcția?", "☰"),
        ("attractions-paris", "Je m'informe : Paris en cinq lieux", "Ce monument trebuia dărâmat după 20 de ani?", "✦"),
        ("carnet-de-voyage", "Projet : un carnet de voyage", "Cum ții minte un weekend în patru pagini?", "@"),
        ("j-adore-les-voyages", "Recapitulare : J'adore les voyages", "Ești gata de test?", "✓"),
        ("teste-u8", "Teste recapitulative, unitatea 8", "10 teste cu notă, ca la sfârșitul unității", "10"),
    ]),
]


ICONS = {
    "eprubeta": '<path d="M24 6h16M28 6v30l-12 20a4 4 0 0 0 3 6h26a4 4 0 0 0 3-6L36 36V6"/><path d="M20 48h24" opacity=".5"/><circle cx="30" cy="54" r="2" fill="currentColor"/><circle cx="37" cy="50" r="1.6" fill="currentColor"/>',
    "natura": '<path d="M14 26a8 8 0 0 1 2-15 11 11 0 0 1 21 3 7 7 0 0 1 1 12z"/><path d="M22 34c-4 6-5 9-5 11a5 5 0 0 0 10 0c0-2-1-5-5-11z"/><path d="M30 58l12-20 8 12 4-5 8 13z"/>',
    "atom": '<circle cx="32" cy="32" r="4" fill="currentColor"/><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-60 32 32)"/>',
    "molecula": '<circle cx="32" cy="34" r="10"/><circle cx="12" cy="20" r="6"/><circle cx="52" cy="20" r="6"/><circle cx="32" cy="56" r="5"/><path d="M17 23l7 5M47 23l-7 5M32 44v7"/>',
    # pârghie pe reazem, cu două greutăți
    "parghie": '<path d="M6 30l52-10"/><path d="M32 25l-8 20h16z"/><rect x="8" y="20" width="10" height="10" rx="2"/><rect x="44" y="9" width="12" height="12" rx="2"/><path d="M14 52h36"/>',
    # pahar cu lichid și corp care plutește
    # două săgeți și rezultanta lor
    "vector": '<path d="M10 54L50 14"/><path d="M36 14h14v14"/><path d="M10 54h30" opacity=".6"/><path d="M40 54V24" opacity=".6"/>',
    # resort cu greutate
    "resort": '<path d="M32 4v8l-10 4 20 6-20 6 20 6-20 6 10 4v6"/><rect x="20" y="50" width="24" height="10" rx="2"/>',
    # fulger: energie
    "energie": '<path d="M36 4L14 36h16l-4 24 24-34H34z"/>',
    # undă sinusoidală
    "unda": '<path d="M4 32c6-18 10-18 14 0s8 18 14 0 8-18 14 0 8 18 14 0"/>',
    # ochi
    "ochi": '<path d="M4 32c8-12 17-18 28-18s20 6 28 18c-8 12-17 18-28 18S12 44 4 32z"/><circle cx="32" cy="32" r="9"/><circle cx="32" cy="32" r="3" fill="currentColor"/>',
    # glandă cu picătură de hormon
    "glanda": '<path d="M20 12c-10 4-12 22-4 30s24 8 30-2 2-28-10-30-10 0-16 2z"/><path d="M48 44c-3 5-4 8-4 10a4 4 0 0 0 8 0c0-2-1-5-4-10z"/>',
    # celulă cu nucleu
    "celula": '<circle cx="32" cy="32" r="22"/><circle cx="36" cy="28" r="7"/>',
    # termometru
    "termo": '<rect x="26" y="8" width="12" height="36" rx="6"/><circle cx="32" cy="50" r="8"/><path d="M32 22v24"/>',
    # corp: siluetă
    "corp": '<circle cx="32" cy="12" r="6"/><path d="M32 18v22M20 26l12 -4 12 4M26 58l6 -18 6 18"/>',
    # neuron: corp, dendrite, axon
    "neuron": '<circle cx="20" cy="22" r="7"/><path d="M14 17l-6-7M20 15v-8M26 17l6-6M14 27l-7 4"/><path d="M26 27l20 20"/><path d="M46 47l4 9M46 47l9 3M46 47l8-3"/>',
    # os lung
    "os": '<path d="M18 46L46 18"/><circle cx="14" cy="44" r="6"/><circle cx="20" cy="50" r="6"/><circle cx="44" cy="14" r="6"/><circle cx="50" cy="20" r="6"/>',
    # cască de soldat
    "casca": '<path d="M10 40c0-14 10-24 22-24s22 10 22 24z"/><path d="M4 40h56"/><path d="M32 16v-4"/>',
    # bobină de film
    "film": '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="4"/><circle cx="32" cy="18" r="5"/><circle cx="32" cy="46" r="5"/><circle cx="18" cy="32" r="5"/><circle cx="46" cy="32" r="5"/>',
    # avion
    "avion": '<path d="M32 6v52M8 32l24-6 24 6M22 54l10-4 10 4"/>',
    # glob
    "glob": '<circle cx="32" cy="32" r="24"/><ellipse cx="32" cy="32" rx="10" ry="24"/><path d="M8 32h48M12 20h40M12 44h40"/>',
    # matematică: radical, balanță-ecuație, grafic, patrulater, cerc, triunghiuri asemenea, triunghi dreptunghic
    "radical": '<path d="M6 36l8-4 10 22L38 10h22"/>',
    "ecuatie": '<path d="M32 10v44M18 54h28M10 20h44M10 20l-6 12h12zM54 20l-6 12h12z"/>',
    "grafic": '<path d="M8 6v50h50"/><path d="M14 48l12-14 10 6 18-24"/>',
    "patrulater": '<path d="M10 50L18 14h36l-8 36z"/><path d="M10 50L54 14" opacity=".5"/>',
    "cerc": '<circle cx="32" cy="32" r="24"/><path d="M32 32l17-17M14 48l36-2" /><circle cx="32" cy="32" r="2" fill="currentColor"/>',
    "asemanare": '<path d="M4 54l14-24 14 24z"/><path d="M28 54l14-44 18 44z" opacity=".7"/>',
    "pitagora": '<path d="M12 52V16l36 36z"/><path d="M12 44h8v8"/>',
    "bula": '<path d="M8 10h48v32H30L18 54V42H8z"/><path d="M18 22h28M18 31h18"/>',
    "trofeu": '<path d="M20 8h24v16a12 12 0 0 1-24 0zM20 12H9c0 9 4 14 11 14M44 12h11c0 9-4 14-11 14M32 36v12M20 54h24"/>',
    "valiza": '<rect x="8" y="20" width="48" height="34" rx="5"/><path d="M24 20v-8h16v8M22 20v34M42 20v34"/>',
    "carte": '<path d="M32 16c-7-5-16-6-24-5v38c8-1 17 0 24 5 7-5 16-6 24-5V11c-8-1-17 0-24 5zM32 16v38"/>',
    "retea": '<circle cx="32" cy="12" r="6"/><circle cx="12" cy="48" r="6"/><circle cx="52" cy="48" r="6"/><path d="M29 18L15 42M35 18l14 24M18 48h28"/>',
    "nota": '<path d="M22 48V12l28-5v35"/><circle cx="15" cy="48" r="7"/><circle cx="43" cy="42" r="7"/>',
    "bec": '<path d="M22 40a18 18 0 1 1 20 0v6H22zM25 54h14"/>',
    "frunza": '<path d="M54 8C24 8 8 22 10 46c26 4 44-10 44-38zM10 56c4-16 14-26 28-32"/>',
    "ziar": '<path d="M8 10h38v44H14a6 6 0 0 1-6-6zM46 24h10v24a6 6 0 0 1-6 6M16 20h22M16 30h22M16 40h14"/>',
    "soare": '<circle cx="32" cy="32" r="12"/><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M52 12l-6 6M18 46l-6 6"/>',
    # franceză: coș de cumpărături, ceas, tort, cuier, telefon, labă, copac și casă, turn
    "cos": '<path d="M8 24h48l-6 30H14zM20 24L30 8M44 24L34 8M24 34v12M32 34v12M40 34v12"/>',
    "ceas": '<circle cx="32" cy="32" r="24"/><path d="M32 16v16l11 7"/>',
    "tort": '<path d="M10 34h44v20H10zM16 34v-8h32v8M10 44c5 4 9 4 14 0s10 4 15 0 10 4 15 0M32 26V14"/><circle cx="32" cy="10" r="2" fill="currentColor"/>',
    "cuier": '<path d="M32 22v-4a6 6 0 1 0-6-6M32 22L6 44c-3 3-1 8 3 8h46c4 0 6-5 3-8z"/>',
    "telefon": '<rect x="18" y="4" width="28" height="56" rx="6"/><path d="M28 52h8"/>',
    "laba": '<path d="M32 32c-8 0-15 9-15 16 0 5 5 7 9 5 4-1 8-1 12 0 4 2 9 0 9-5 0-7-7-16-15-16z"/><ellipse cx="13" cy="28" rx="5" ry="7"/><ellipse cx="25" cy="15" rx="5" ry="8"/><ellipse cx="39" cy="15" rx="5" ry="8"/><ellipse cx="51" cy="28" rx="5" ry="7"/>',
    "camp": '<path d="M4 56h56M10 56V36l12-10 12 10v20M18 56V44h8v12M48 56V40"/><circle cx="48" cy="28" r="11"/>',
    "turn": '<path d="M32 4v8M28 12h8M29 12c0 18-5 32-15 48M35 12c0 18 5 32 15 48M23 38h18M20 46h24M24 60c0-10 16-10 16 0"/>',
    "fluid": '<path d="M12 10l4 46h32l4-46"/><path d="M14 30c6-3 12 3 18 0s12-3 18 0"/><rect x="24" y="22" width="16" height="14" rx="2"/><path d="M32 44v8M28 48l4 4 4-4"/>',
}
COLORS = ["var(--e)", "var(--acc)", "var(--p)", "var(--ok)", "var(--e)", "var(--acc)", "var(--p)"]

ELEMENTS_BONUS = """<section class="bonus">
    <h2>Primele 20 de elemente</h2>
    <p class="lead">Treci cu mouse-ul peste ele sau apasă pe ele.</p>
    <div class="picker" id="strip" aria-label="Primele 20 de elemente"></div>
    <p class="fb" id="stripInfo" aria-live="polite" style="color:var(--mute);font-weight:400"></p>
  </section>"""

SUBJECTS = {
    "chimie-7": dict(
        name="Chimie", short="Chimie 7", grade="clasa a VII-a", src=ROOT / "content", js="", units=UNITS,
        icons=["eprubeta", "natura", "atom", "molecula"],
        lead="Patru unități, ca în manual. Alege una sau caută direct ce te interesează.",
        search="Caută: apă, atom, mol, soluții…", bonus=ELEMENTS_BONUS,
        tagline="Substanțe, atomi, molecule și calcule, cu modele 3D și laboratoare.",
        desc="Lecții interactive gratuite de chimie pentru clasa a VII-a: laboratorul, substanțe și amestecuri, aerul, apa, solul, soluții, atomul, tabelul periodic, ioni, molecule și calcule, cu modele 3D, laboratoare și misiuni."),
    "fizica-7": dict(
        name="Fizică", short="Fizică 7", grade="clasa a VII-a", src=ROOT / "content" / "fizica-7", js="fizica/", units=FIZ_UNITS,
        icons=["vector", "resort", "energie", "parghie", "fluid", "unda"],
        lead="Șase unități, ca în manual. Alege una sau caută direct ce te interesează.",
        search="Caută: forță, energie, presiune, sunet…", bonus="",
        tagline="Vectori, forțe, energie, echilibru, fluide și sunet, cu laboratoare în care tragi, scufunzi și asculți.",
        desc="Lecții interactive gratuite de fizică pentru clasa a VII-a: echilibrul de translație și de rotație, pârghia, scripetele, centrul de greutate, presiunea, legea lui Pascal și legea lui Arhimede, cu laboratoare și teste."),
    "biologie-7": dict(
        name="Biologie", short="Biologie 7", grade="clasa a VII-a", src=ROOT / "content" / "biologie-7", js="biologie/", units=BIO_UNITS,
        icons=["corp", "neuron", "ochi", "glanda", "os", "celula", "termo"], icon="os",
        lead="Toată materia: corpul și celula, sistemul nervos, simțurile, glandele, locomoția, reproducerea și autoreglarea, cu modele 3D reale.",
        search="Caută: ochi, ureche, hormon, os…", bonus="",
        tagline="De la celulă la sistemul nervos, hormoni și oase, cu modele 3D reale pe care le întorci și le tai.",
        desc="Lecții interactive gratuite de biologie pentru clasa a VII-a: neuronul, măduva, encefalul, ochiul, urechea, nasul, gustul, pielea, simțurile vertebratelor, glandele endocrine, oasele și mușchii, cu modele 3D, laboratoare și teste."),
    "istorie-7": dict(
        name="Istorie", short="Istorie 7", grade="clasa a VII-a", src=ROOT / "content" / "istorie-7", js="istorie/", units=IST_UNITS,
        icons=["casca", "film", "avion", "glob"], icon="casca",
        lead="Secolul XX, ca în programă, cu hărți, cronologii și teste. Alege o unitate sau caută direct ce te interesează.",
        search="Caută: alianțe, 1918, tratat, Unire…", bonus="",
        tagline="Secolul XX pe hartă: războaie mondiale, Marea Unire, dictaturi și democrații, lumea de azi.",
        desc="Lecții interactive gratuite de istorie pentru clasa a VII-a: marile alianțe, Primul Război Mondial, România în război și Marea Unire, tratatele de pace și noua hartă a Europei, cu hărți, cronologii și misiuni."),
    "matematica-7": dict(
        name="Matematică", short="Matematică 7", grade="clasa a VII-a", src=ROOT / "content" / "matematica-7", js="matematica/", units=MAT_UNITS,
        icons=["radical", "ecuatie", "grafic", "patrulater", "cerc", "asemanare", "pitagora"], icon="patrulater",
        lead="Șapte unități, ca în programă. Alege una sau caută direct ce te interesează.",
        search="Caută: ecuație, romb, Pitagora, arie…", bonus="",
        tagline="Numere reale, ecuații, patrulatere, cercul și asemănarea, cu figuri pe care le tragi cu degetul.",
        desc="Lecții interactive gratuite de matematică pentru clasa a VII-a: numere reale, ecuații și sisteme, organizarea datelor, patrulatere, cercul, asemănarea și relațiile metrice în triunghiul dreptunghic, cu figuri interactive, exerciții și teste."),
    "engleza-7": dict(
        name="Engleză", short="Engleză 7", grade="clasa a VII-a", src=ROOT / "content" / "engleza-7", js="engleza/", units=ENG_UNITS,
        icons=["bec", "trofeu", "valiza", "carte", "retea", "nota", "corp", "frunza", "ziar", "soare"], icon="bula",
        lead="Zece unități, în ordinea manualului Art Klett. Explicațiile sunt în română, exemplele în engleză, iar pronunția o auzi atingând textul.",
        search="Caută: for, since, plural, permission…", bonus="",
        tagline="Citești, construiești propoziții și asculți pronunția: gramatică, vocabular și dialoguri în engleză.",
        desc="Lecții interactive gratuite de limba engleză pentru clasa a VII-a: present perfect cu for și since, articolul, pluralul neregulat, vocabular, dialoguri, texte de citit și teste cu notă, cu pronunție."),
    "franceza-7": dict(
        name="Franceză", short="Franceză 7", grade="clasa a VII-a", src=ROOT / "content" / "franceza-7", js="franceza/", units=FR_UNITS,
        icons=["cos", "ceas", "tort", "cuier", "telefon", "laba", "camp", "turn"], icon="turn",
        lead="Opt unități, în ordinea manualului Booklet (limba modernă 2). Explicațiile sunt în română, exemplele în franceză, iar pronunția o auzi atingând textul.",
        search="Caută: mettre, futur, partitif, vêtements…", bonus="",
        tagline="Asculți, construiești propoziții și citești: vocabular, gramatică și dialoguri în franceză.",
        desc="Lecții interactive gratuite de limba franceză pentru clasa a VII-a, limba modernă 2: articolul partitiv, verbe pronominale, comparația, futur simple, passé composé, vocabular, dialoguri și teste cu notă, cu pronunție."),
}
for S in SUBJECTS.values():
    built = {p.stem for p in S["src"].glob("*.html")}
    S["all"] = [l for _, _, ls in S["units"] for l in ls]
    S["order"] = [l for l in S["all"] if l[0] in built]
    S["titles"] = {s: t for s, t, _, _ in S["all"]}


def icon(name):
    return f'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[name]}</svg>'


def index_page(S):
    built = {s for s, *_ in S["order"]}
    tiles, sections = [], []
    for i, (name, label, lessons) in enumerate(S["units"]):
        n, ic, col = i + 1, S["icons"][i], COLORS[i % len(COLORS)]
        les = [l for l in lessons if not l[0].startswith("teste")]
        topics = "".join(f"<li>{t.split('.')[0]}</li>" for _, t, _, _ in les)
        tiles.append(
            f'<a class="utile" href="#u{n}" style="--c:{col}" data-u="{n}">'
            f'<span class="uic">{icon(ic)}</span>'
            f'<span class="ubody"><b>{name}</b><span class="umeta">{label} · {len(les)} lecții + teste</span>'
            f'<ul class="utop">{topics}</ul>'
            f'<span class="ubar"><i></i></span><span class="uprog"></span></span></a>')
        cards = "".join(
            (f'<li class="{"test" if s.startswith("teste") else ""}"><a href="{s}.html" data-l="{s}">'
             f'<span class="sy">{sy}</span><b>{t}</b><small>{sub}</small><span class="st"></span></a></li>\n')
            if s in built else
            f'<li class="soon"><span class="card-soon"><span class="sy">{sy}</span><b>{t}</b><small>În lucru</small></span></li>\n'
            for s, t, sub, sy in lessons)
        sections.append(
            f'<section class="usec" id="u{n}" data-u="{n}" style="--c:{col}">'
            f'<div class="uhead"><span class="uic">{icon(ic)}</span><h2>{name}<span>{label}</span></h2>'
            f'<a class="totop" href="#top">Sus ↑</a></div>'
            f'<ul class="cards">\n{cards}</ul></section>')
    return (head(f"{S['name']} {S['grade']}: lecții interactive · Învață altfel", S["desc"]) +
            f"""<header class="top"><div class="wrap"><a href="../index.html">Învață altfel</a><nav aria-label="Site"><a href="../index.html">Alte materii</a></nav></div></header>
<main><div class="wrap">
  <div class="hero" id="top">
    <h1>{S['name']}, {S['grade']}</h1>
    <p class="lead">{S['lead']}</p>
    <div class="hero-row">
      <label class="search"><span class="sr">Caută o lecție</span><input id="q" type="search" placeholder="{S['search']}" autocomplete="off"></label>
      <a class="btn" id="resume" href="{S['order'][0][0]}.html">Începe cu prima lecție →</a>
    </div>
  </div>
  <nav class="utiles" aria-label="Unități">
    {''.join(tiles)}
  </nav>
  <p class="none" id="none" hidden>Nicio lecție nu se potrivește. Încearcă alt cuvânt.</p>
  <div class="units">
    {''.join(sections)}
  </div>
  {S['bonus']}
</div></main>
<footer><div class="wrap">Lecțiile pornesc de la manualul de {S['grade']}. Progresul se păstrează doar pe acest dispozitiv.</div></footer>
<script type="module" src="../assets/js/index.js"></script>
</body>
</html>
""")


def lessons(S):
    n = len([l for l in S["order"] if not l[0].startswith("teste")])
    return "1 lecție" if n == 1 else f"{n} lecții"


def home_page():
    cards = "".join(
        f'<li><a href="{d}/index.html" data-subj="{d}"><span class="sy">{icon(S.get("icon", S["icons"][-1]))}</span>'
        f'<b>{S["name"]}, {S["grade"]}</b><small>{S["tagline"]}</small>'
        f'<span class="st">{lessons(S)}</span></a></li>\n'
        for d, S in SUBJECTS.items())
    return (head("Învață altfel: lecții interactive pentru gimnaziu",
                 "Lecții interactive gratuite pentru gimnaziu, după manual: chimie, fizică, biologie, istorie, matematică și engleză pentru clasa a VII-a, cu laboratoare, animații și teste.")
            .replace('href="../assets', 'href="assets') +
            f"""<header class="top"><div class="wrap"><a href="index.html">Învață altfel</a></div></header>
<main><div class="wrap">
  <div class="hero" id="top">
    <h1>Învață altfel</h1>
    <p class="lead">Lecții interactive după manual: citești puțin, încerci mult. Alege materia.</p>
  </div>
  <ul class="cards subjects">
{cards}  </ul>
</div></main>
<footer><div class="wrap">Lecții alternative, scrise independent după programa școlară. Progresul se păstrează doar pe acest dispozitiv.</div></footer>
</body>
</html>
""")


def sources_footer(S, slug):
    f = S["src"] / "surse.json"
    items = json.loads(f.read_text(encoding="utf-8")).get(slug, []) if f.exists() else []
    lis = "".join(f"<li>{i}</li>" for i in items)
    return f'<footer><div class="wrap"><h3>Surse</h3><ul>{lis}</ul></div></footer>'


def main():
    for d, S in SUBJECTS.items():
        out = ROOT / d
        out.mkdir(exist_ok=True)
        for src in sorted(S["src"].glob("*.html")):
            text = src.read_text(encoding="utf-8")
            m = re.match(r"\s*<!--(\{.*?\})-->\s*", text, re.S)
            meta = json.loads(m.group(1))
            slug = src.stem
            body = text[m.end():]
            if "<footer>" not in body:
                body += sources_footer(S, slug)
            (out / f"{slug}.html").write_text(lesson_page(S, slug, meta["short"], meta, body), encoding="utf-8")
            print("ok", d, slug)
        (out / "index.html").write_text(index_page(S), encoding="utf-8")
    (ROOT / "index.html").write_text(home_page(), encoding="utf-8")


if __name__ == "__main__":
    main()
