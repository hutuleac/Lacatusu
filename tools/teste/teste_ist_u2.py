"""Generează testele cu notă (assets/data/istorie/teste-u2.js). Rulare: python3 tools/teste/teste_ist_u2.py"""
from ist_common import scrie
L = {"viata-cotidiana": "Viața cotidiană între războaie", "marea-criza": "Marea Criză economică", "democratie-totalitarism": "Cetățean și stat: democrație și totalitarism", "comunism-nazism": "Studiu de caz: comunismul și nazismul"}
A = [
 ("viata-cotidiana", "Bucureștiul interbelic era numit:", ["„Micul Paris”", "„Orașul luminilor”", "„Noua Romă”", "„Veneția Estului”"], 0, "Clădiri moderne, viață de oraș mare."),
 ("viata-cotidiana", "Charlie Chaplin a fost un celebru:", ["actor de film", "aviator", "inventator al radioului", "prim-ministru"], 0, "Cel mai cunoscut actor al lumii."),
 ("viata-cotidiana", "Primul stat european în care femeile au votat la alegerile naționale a fost:", ["Finlanda", "Franța", "Elveția", "România"], 0, "Au primit dreptul de vot în 1906 și au votat în 1907."),
 ("marea-criza", "Bursa din care a pornit Marea Criză se afla pe strada:", ["Wall Street", "Champs-Élysées", "Unter den Linden", "Calea Victoriei"], 0, "New York."),
 ("marea-criza", "Președintele american care a lansat New Deal-ul a fost:", ["Woodrow Wilson", "Franklin D. Roosevelt", "Abraham Lincoln", "Herbert Hoover"], 1, "Ales în 1932."),
 ("marea-criza", "Una dintre măsurile New Deal-ului a fost:", ["angajarea șomerilor la construcții publice", "interzicerea partidelor", "colectivizarea", "închiderea școlilor"], 0, "Drumuri, poduri, baraje."),
 ("democratie-totalitarism", "Puterea executivă aparține:", ["guvernului", "parlamentului", "instanțelor", "presei"], 0, "Aplică legile."),
 ("democratie-totalitarism", "Cultul personalității înseamnă:", ["lauda obligatorie a conducătorului", "respectul pentru opoziție", "vot secret", "libertatea presei"], 0, "Portrete peste tot."),
 ("democratie-totalitarism", "Constituția democratică a României interbelice a fost adoptată în:", ["1866", "1923", "1938", "1991"], 1, "Monarhie constituțională."),
 ("comunism-nazism", "Partidul care a preluat puterea în Rusia în 1917 a fost condus de:", ["Lenin", "Stalin", "Hitler", "Mussolini"], 0, "Bolșevicii."),
 ("comunism-nazism", "Poliția secretă nazistă se numea:", ["NKVD", "Gestapo", "Gulag", "Securitate"], 1, "Aresta opozanții."),
 ("comunism-nazism", "Marea Teroare din URSS a avut loc în:", ["1917–1918", "1937–1938", "1945–1946", "1953–1954"], 1, "Sute de mii de execuții."),
]
B = [
 ("viata-cotidiana", "Penicilina a fost folosită pe scară largă imediat după 1928.", False, "Abia din anii 1940."),
 ("viata-cotidiana", "Filmele erau mute până în 1927.", True, "Cu un pianist în sală."),
 ("marea-criza", "Mulți americani cumpărau acțiuni cu bani împrumutați înainte de 1929.", True, "De aceea prăbușirea a fost atât de gravă."),
 ("marea-criza", "În 1932, în Germania erau circa 6 milioane de șomeri.", True, "Criza a ajutat partidul nazist."),
 ("democratie-totalitarism", "În SUA, Curtea Supremă a putut anula unele legi ale lui Roosevelt.", True, "Separația puterilor."),
 ("democratie-totalitarism", "Regimurile autoritare și cele totalitare sunt democrații.", False, "Sunt dictaturi."),
 ("democratie-totalitarism", "Constituția din 1923 a dat drept de vot universal bărbaților din România.", True, "Femeile au votat abia mai târziu."),
 ("comunism-nazism", "Hitler a fost numit legal cancelar în 1933.", True, "Dictatura a construit-o după aceea."),
 ("comunism-nazism", "În URSS, fabricile și pământul erau proprietate privată.", False, "Aparțineau statului."),
 ("comunism-nazism", "Ideologia nazistă era rasistă și antisemită.", True, "Ura față de evrei, romi și alte popoare."),
]
C = [
 ("viata-cotidiana", "Radioul public din România emite din anul ___, iar primul film lung cu dialog a apărut în ___.", ["1928", "1927"], ["1927", "1946", "1928", "1918"], "Radio și cinema."),
 ("marea-criza", "Marea Criză a început cu prăbușirea bursei din ___, iar programul lui Roosevelt s-a numit ___.", ["New York", "New Deal"], ["New Deal", "Londra", "New York", "Planul Marshall"], "Wall Street și „Noua Înțelegere”."),
 ("democratie-totalitarism", "Legile sunt votate de ___, iar justiția e făcută de ___.", ["parlament", "instanțe"], ["instanțe", "guvern", "parlament", "armată"], "Separația puterilor."),
 ("comunism-nazism", "Lagărele sovietice de muncă forțată formau ___, iar poliția secretă nazistă era ___.", ["Gulagul", "Gestapo"], ["Gestapo", "Wehrmacht", "Gulagul", "Komintern"], "Instrumente ale terorii."),
 ("comunism-nazism", "În 1935, legile de la ___ le-au luat evreilor cetățenia, iar în 1938 a avut loc Noaptea de ___.", ["Nürnberg", "cristal"], ["cristal", "Versailles", "Nürnberg", "foc"], "Antisemitismul nazist."),
]
D = [
 ("viata-cotidiana", "Asociază noutatea cu anul.", ["radioul public în România", "primul film lung cu dialog", "reforma agrară în România"], ["1928", "1927", "1921"], ["1921", "1928", "1927", "1946"], "Noutatea", "Anul", "Anii 1920."),
 ("marea-criza", "Asociază termenul cu explicația.", ["Joia Neagră", "New Deal", "faliment"], ["ziua prăbușirii bursei", "programul lui Roosevelt", "o firmă nu-și mai poate plăti datoriile"], ["o firmă nu-și mai poate plăti datoriile", "ziua prăbușirii bursei", "programul lui Roosevelt", "un tratat de pace"], "Termenul", "Explicația", "Vocabularul crizei."),
 ("democratie-totalitarism", "Asociază puterea cu instituția.", ["legislativă", "executivă", "judecătorească"], ["parlamentul", "guvernul", "instanțele"], ["instanțele", "parlamentul", "guvernul", "partidul unic"], "Puterea", "Instituția", "Separația puterilor."),
 ("democratie-totalitarism", "Asociază statul cu regimul din 1938.", ["Marea Britanie", "Italia", "România"], ["democrație", "totalitarism fascist", "dictatură regală"], ["dictatură regală", "democrație", "totalitarism fascist", "republică sovietică"], "Statul", "Regimul", "Europa în 1938."),
 ("comunism-nazism", "Asociază conducătorul cu statul.", ["Stalin", "Hitler", "Mussolini"], ["URSS", "Germania", "Italia"], ["Italia", "URSS", "Germania", "Ungaria"], "Conducătorul", "Statul", "Dictatorii perioadei."),
]
E_ = [
 ("n", "marea-criza", "Indicele Dow Jones a scăzut de la 381 la 41 de puncte. Cu câte puncte a scăzut?", 381 - 41, "puncte", "381 − 41 = 340."),
 ("n", "marea-criza", "În 1933, în SUA era șomer cam 25% din cei care voiau să muncească. Câți șomeri erau la 100 de oameni?", 25, "", "25% din 100 = 25."),
 ("n", "democratie-totalitarism", "Câți ani au trecut de la Constituția României din 1923 până la dictatura regală din 1938?", 1938 - 1923, "ani", "1938 − 1923 = 15."),
 ("t", "marea-criza", "De ce a dus șomajul la și mai mult șomaj în timpul crizei?", ["șomerii cumpărau mai puțin, deci fabricile concediau și mai mulți oameni", "șomerii munceau mai mult", "statul interzicea munca", "băncile dădeau bani tuturor"], 0, "Spirala crizei."),
 ("t", "democratie-totalitarism", "De ce e utilă separația puterilor?", ["ca nicio persoană sau instituție să nu aibă toată puterea", "ca să fie mai multe alegeri", "ca să nu existe legi", "ca regele să conducă singur"], 0, "Puterile se controlează reciproc."),
 ("t", "comunism-nazism", "De ce a putut Hitler să ajungă la putere fără o lovitură de stat?", ["partidul lui devenise cel mai mare în parlament în timpul crizei", "a câștigat un război", "a fost ales rege", "Germania nu avea parlament"], 0, "A fost numit legal cancelar."),
 ("t", "comunism-nazism", "Ce urmăreau regimurile totalitare prin organizațiile de copii și tineri?", ["să-i crească în spiritul ideologiei partidului", "să-i învețe să critice guvernul", "să organizeze alegeri", "să le dea vacanțe"], 0, "Controlul începea din copilărie."),
 ("t", "viata-cotidiana", "De ce schimbările din anii 1920–1930 au ajuns mai greu la sat?", ["lipseau curentul electric, drumurile bune și banii", "țăranii nu voiau noutăți", "erau interzise de lege", "satele erau în alte țări"], 0, "Două lumi diferite."),
]
scrie(2, "Perioada interbelică: o lume în schimbare", L, A, B, C, D, E_)
