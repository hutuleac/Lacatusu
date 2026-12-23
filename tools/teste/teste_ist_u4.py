"""Generează testele cu notă (assets/data/istorie/teste-u4.js). Rulare: python3 tools/teste/teste_ist_u4.py"""
from ist_common import scrie
L = {"reconstructia": "Reconstrucția și drepturile omului", "razboiul-rece": "Democrație și comunism: Războiul Rece", "uniunea-europeana": "Uniunea Europeană", "lumea-azi": "Lumea contemporană"}
A = [
 ("reconstructia", "Planul Marshall a fost propus de:", ["SUA", "URSS", "Franța", "ONU"], 0, "Secretarul de stat George Marshall."),
 ("reconstructia", "Mișcarea pentru drepturile civile din SUA a fost condusă de:", ["Martin Luther King", "John F. Kennedy", "Elvis Presley", "George Marshall"], 0, "Anii 1950–1960."),
 ("reconstructia", "Primul articol al Declarației Drepturilor Omului spune că oamenii se nasc:", ["liberi și egali în demnitate și în drepturi", "supuși statului", "diferiți în drepturi", "fără drepturi"], 0, "Drepturi pentru fiecare om."),
 ("razboiul-rece", "Expresia „cortina de fier” a fost folosită în 1946 de:", ["Winston Churchill", "Stalin", "Gorbaciov", "Roosevelt"], 0, "Despărțirea Europei."),
 ("razboiul-rece", "Pactul de la Varșovia a fost înființat în:", ["1949", "1955", "1961", "1989"], 1, "Alianța statelor comuniste."),
 ("razboiul-rece", "Primul om care a pășit pe Lună a fost:", ["Iuri Gagarin", "Neil Armstrong", "Tim Berners-Lee", "Mihail Gorbaciov"], 1, "20 iulie 1969."),
 ("razboiul-rece", "Poliția politică a României comuniste era:", ["Securitatea", "Gestapo", "NKVD", "Jandarmeria"], 0, "Creată în 1948."),
 ("uniunea-europeana", "Tratatul de la Roma (1957) a creat:", ["Comunitatea Economică Europeană", "NATO", "ONU", "Pactul de la Varșovia"], 0, "Piața comună."),
 ("uniunea-europeana", "Monedele și bancnotele euro au intrat în circulație în:", ["1992", "2002", "2007", "2020"], 1, "Peste 300 de milioane de oameni."),
 ("uniunea-europeana", "Statul care a ieșit din Uniunea Europeană în 2020 este:", ["Marea Britanie", "Franța", "Grecia", "Danemarca"], 0, "Brexit."),
 ("lumea-azi", "Omul care fuge din țara lui din cauza războiului sau a persecuțiilor se numește:", ["turist", "refugiat", "ambasador", "navetist"], 1, "Protejat de o convenție internațională din 1951."),
 ("lumea-azi", "Gruparea teroristă responsabilă de atentatele din 11 septembrie 2001 a fost:", ["Al-Qaida", "Gestapo", "Securitatea", "Mișcarea Legionară"], 0, "Patru avioane deturnate."),
]
B = [
 ("reconstructia", "După 1945, milioane de oameni erau refugiați.", True, "Fără casă, departe de familie."),
 ("reconstructia", "În Est, economia era planificată de stat.", True, "Planuri pe cinci ani."),
 ("razboiul-rece", "Germania a fost împărțită în două state: RFG și RDG.", True, "Din 1949 până în 1990."),
 ("razboiul-rece", "URSS a lansat primul satelit artificial, Sputnik.", True, "În 1957."),
 ("razboiul-rece", "Revoluția română din 1989 a fost pașnică, fără victime.", False, "Peste o mie de oameni au murit."),
 ("uniunea-europeana", "România a devenit membră NATO în 2004.", True, "Și a UE în 2007."),
 ("uniunea-europeana", "Parlamentul European este numit de guverne, nu ales.", False, "E ales direct din 1979."),
 ("uniunea-europeana", "Libera circulație a persoanelor este una dintre libertățile pieței unice.", True, "Alături de mărfuri, servicii, capitaluri."),
 ("lumea-azi", "În 2023, în țările sărace, mai puțin de o treime din oameni foloseau internetul.", True, "Circa 27%."),
 ("lumea-azi", "Globalizarea privește doar economia.", False, "Și oameni, idei, cultură."),
]
C = [
 ("reconstructia", "Ajutorul american s-a numit Planul ___, iar Declarația Drepturilor Omului a fost adoptată de ___.", ["Marshall", "ONU"], ["ONU", "Schuman", "Marshall", "NATO"], "1948."),
 ("razboiul-rece", "Alianța occidentală este ___, iar cea a statelor comuniste a fost Pactul de la ___.", ["NATO", "Varșovia"], ["Varșovia", "ONU", "NATO", "Roma"], "Două tabere."),
 ("razboiul-rece", "Zidul Berlinului a fost construit în ___ și a căzut în ___.", ["1961", "1989"], ["1989", "1945", "1961", "1991"], "28 de ani."),
 ("uniunea-europeana", "Ziua Europei se sărbătorește pe 9 ___, iar Uniunea Europeană s-a născut prin Tratatul de la ___.", ["mai", "Maastricht"], ["Maastricht", "decembrie", "mai", "Roma"], "Schuman și 1992."),
 ("lumea-azi", "Web-ul a fost inventat la ___ de Tim ___.", ["CERN", "Berners-Lee"], ["Berners-Lee", "NASA", "CERN", "Armstrong"], "1989."),
]
D = [
 ("reconstructia", "Asociază evenimentul cu anul.", ["Declarația Drepturilor Omului", "protestele de la Paris", "ultimele ajutoare prin Planul Marshall"], ["1948", "1968", "1952"], ["1952", "1948", "1968", "1989"], "Evenimentul", "Anul", "După război."),
 ("razboiul-rece", "Asociază persoana cu faptul.", ["Gagarin", "Gorbaciov", "Ceaușescu"], ["primul om în spațiu", "reformele din URSS", "conducătorul României comuniste din 1965"], ["conducătorul României comuniste din 1965", "primul om în spațiu", "reformele din URSS", "Planul Marshall"], "Persoana", "Faptul", "Războiul Rece."),
 ("razboiul-rece", "Asociază criza cu anul.", ["blocada Berlinului", "criza rachetelor din Cuba", "căderea Zidului Berlinului"], ["1948", "1962", "1989"], ["1989", "1948", "1962", "1975"], "Criza", "Anul", "Momente-cheie."),
 ("uniunea-europeana", "Asociază instituția cu rolul.", ["Parlamentul European", "Comisia Europeană", "Curtea de Justiție"], ["votează legile, ales de cetățeni", "propune legile", "veghează la aplicarea legilor"], ["veghează la aplicarea legilor", "votează legile, ales de cetățeni", "propune legile", "comandă armata"], "Instituția", "Rolul", "Cum funcționează UE."),
 ("lumea-azi", "Asociază termenul cu explicația.", ["globalizare", "lume multipolară", "terorism"], ["legăturile strânse dintre țări", "mai multe centre de putere", "violență împotriva nevinovaților, ca să răspândească frica"], ["violență împotriva nevinovaților, ca să răspândească frica", "legăturile strânse dintre țări", "mai multe centre de putere", "economie planificată"], "Termenul", "Explicația", "Lumea de azi."),
]
E_ = [
 ("n", "razboiul-rece", "Câți ani a stat în picioare Zidul Berlinului (1961–1989)?", 1989 - 1961, "ani", "1989 − 1961 = 28."),
 ("n", "uniunea-europeana", "UE avea 28 de state înainte de 2020. Câte a avut după ieșirea Marii Britanii?", 28 - 1, "", "28 − 1 = 27."),
 ("n", "lumea-azi", "Dacă 67 din 100 de oameni folosesc internetul, câți nu-l folosesc?", 100 - 67, "", "100 − 67 = 33."),
 ("t", "reconstructia", "De ce au refuzat statele din Est Planul Marshall?", ["URSS le-a interzis să-l accepte", "nu aveau nevoie de ajutor", "erau mai bogate", "nu fuseseră afectate de război"], 0, "Stalin vedea în el o influență americană."),
 ("t", "razboiul-rece", "De ce nu s-au luptat direct SUA și URSS?", ["armele nucleare ar fi distrus ambele țări", "erau aliate", "nu aveau armate", "erau prea departe"], 0, "Descurajarea nucleară."),
 ("t", "razboiul-rece", "De ce a fost construit Zidul Berlinului?", ["ca să-i oprească pe locuitorii din Est să fugă în Vest", "ca să apere orașul de inundații", "ca să oprească o invazie americană", "pentru turiști"], 0, "Milioane fugiseră înainte de 1961."),
 ("t", "uniunea-europeana", "De ce a propus Schuman punerea în comun a cărbunelui și oțelului?", ["ca un nou război între Franța și Germania să devină imposibil", "ca să scadă prețul cărbunelui", "ca să înființeze NATO", "ca să construiască Zidul"], 0, "Materiile prime ale armelor."),
 ("t", "lumea-azi", "Care este un semn al tulburării de joc, după OMS?", ["jocul trece înaintea școlii, somnului și prietenilor timp îndelungat", "te joci o dată pe săptămână", "îți place un joc", "joci cu prietenii"], 0, "Cel puțin 12 luni."),
]
scrie(4, "Lumea postbelică", L, A, B, C, D, E_)
