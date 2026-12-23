"""Generează testele cu notă (assets/data/istorie/teste-u3.js). Rulare: python3 tools/teste/teste_ist_u3.py"""
from datetime import date
from ist_common import scrie
L = {"agresiunea": "Relațiile internaționale. Agresiunea statelor totalitare", "al-doilea-razboi": "Al Doilea Război Mondial", "romania-al-doilea": "România în al Doilea Război Mondial", "holocaustul": "Studiu de caz: Holocaustul"}
A = [
 ("agresiunea", "Premierul britanic care a semnat Acordul de la München a fost:", ["Winston Churchill", "Neville Chamberlain", "David Lloyd George", "Clement Attlee"], 1, "„Pacea pentru vremea noastră”."),
 ("agresiunea", "Ministrul român de externe care a cerut oprirea agresorilor la Liga Națiunilor a fost:", ["Nicolae Titulescu", "Ion Antonescu", "Ion I. C. Brătianu", "Iuliu Maniu"], 0, "Demis în 1936."),
 ("agresiunea", "În 1935, Italia a atacat:", ["Etiopia", "Polonia", "Franța", "Grecia"], 0, "Liga a dat sancțiuni slabe."),
 ("al-doilea-razboi", "Războiul-fulger (Blitzkrieg) folosea mai ales:", ["tancuri și avioane, rapid", "tranșee", "cavalerie", "nave cu pânze"], 0, "Atacuri rapide și adânci."),
 ("al-doilea-razboi", "Bătălia Angliei (1940) s-a dat mai ales:", ["pe mare", "în aer", "în deșert", "în munți"], 1, "Aviația britanică a rezistat."),
 ("al-doilea-razboi", "La Ialta (1945) s-au întâlnit:", ["Roosevelt, Churchill, Stalin", "Hitler, Mussolini, Hirohito", "Wilson, Clemenceau, Lloyd George", "Chamberlain, Daladier, Hitler"], 0, "Soarta Europei de după război."),
 ("al-doilea-razboi", "Cotitura războiului din Pacific a fost bătălia de la:", ["Midway", "Kursk", "El Alamein", "Dunkerque"], 0, "Iunie 1942."),
 ("romania-al-doilea", "Cadrilaterul a fost cedat în 1940:", ["Ungariei", "Bulgariei", "URSS", "Germaniei"], 1, "Tratatul de la Craiova."),
 ("romania-al-doilea", "Regele care a abdicat în septembrie 1940 a fost:", ["Carol I", "Ferdinand", "Carol al II-lea", "Mihai I"], 2, "În favoarea lui Mihai I."),
 ("romania-al-doilea", "Rafinăriile bombardate de aviația americană în 1943 se aflau lângă:", ["Ploiești", "Cluj", "Iași", "Constanța"], 0, "Dădeau petrol Germaniei."),
 ("holocaustul", "Cel mai mare lagăr de exterminare nazist a fost:", ["Auschwitz-Birkenau", "Dachau", "Gulag", "Bergen-Belsen"], 0, "Peste un milion de oameni uciși."),
 ("holocaustul", "Jurnalul unei fete evreice ascunse la Amsterdam a fost scris de:", ["Anne Frank", "Elie Wiesel", "Regina Maria", "Ecaterina Teodoroiu"], 0, "Citit azi în toată lumea."),
]
B = [
 ("agresiunea", "Germania a remilitarizat Renania în 1936.", True, "Încălcând Tratatul de la Versailles."),
 ("agresiunea", "Japonia a ocupat Manciuria în 1931.", True, "Și a ieșit din Liga Națiunilor."),
 ("al-doilea-razboi", "Franța a rezistat atacului german până în 1944.", False, "A fost cucerită în șase săptămâni, în 1940."),
 ("al-doilea-razboi", "Japonia a capitulat pe 2 septembrie 1945.", True, "După bombele atomice."),
 ("al-doilea-razboi", "După război, Germania a fost împărțită în patru zone de ocupație.", True, "Confirmate la Potsdam: americană, britanică, franceză și sovietică."),
 ("romania-al-doilea", "România a luptat la Stalingrad alături de Germania.", True, "Iarna 1942–1943."),
 ("romania-al-doilea", "Prin Tratatul de la Paris (1947), România a recuperat Basarabia.", False, "Doar nordul Transilvaniei."),
 ("romania-al-doilea", "Armistițiul cu Aliații a fost semnat la Moscova pe 12 septembrie 1944.", True, "Țara rămânea ocupată de armata sovietică."),
 ("holocaustul", "În România, Holocaustul este comemorat pe 9 octombrie.", True, "Începutul deportărilor în Transnistria."),
 ("holocaustul", "Holocaustul s-a petrecut fără participarea autorităților statului.", False, "A fost organizat de stat."),
]
C = [
 ("agresiunea", "Pactul Ribbentrop-Molotov a fost semnat de Germania și ___, iar Germania a atacat ___ pe 1 septembrie 1939.", ["URSS", "Polonia"], ["Polonia", "Franța", "URSS", "Austria"], "Pactul și atacul."),
 ("al-doilea-razboi", "SUA au intrat în război după atacul de la ___, iar cotitura de pe frontul de est a fost la ___.", ["Pearl Harbor", "Stalingrad"], ["Stalingrad", "Verdun", "Pearl Harbor", "Marna"], "1941 și 1943."),
 ("al-doilea-razboi", "Bombele atomice au lovit orașele Hiroshima și ___, iar organizația creată în 1945 pentru pace este ___.", ["Nagasaki", "ONU"], ["ONU", "Tokyo", "Nagasaki", "Liga Națiunilor"], "Sfârșitul războiului."),
 ("romania-al-doilea", "Nordul Transilvaniei a fost luat prin Dictatul de la ___ și a revenit României prin Tratatul de la ___.", ["Viena", "Paris"], ["Paris", "Craiova", "Viena", "München"], "1940 și 1947."),
 ("holocaustul", "Lagărul ___ a fost eliberat pe 27 ianuarie 1945, iar comisia care a studiat Holocaustul în România a fost condusă de Elie ___.", ["Auschwitz", "Wiesel"], ["Wiesel", "Dachau", "Auschwitz", "Frank"], "Comemorare și cercetare."),
]
D = [
 ("agresiunea", "Asociază evenimentul cu anul.", ["Anschluss", "Pactul Ribbentrop-Molotov", "invadarea Manciuriei"], ["1938", "1939", "1931"], ["1931", "1938", "1939", "1945"], "Evenimentul", "Anul", "Drumul spre război."),
 ("al-doilea-razboi", "Asociază bătălia cu locul.", ["Stalingrad", "Normandia", "El Alamein"], ["URSS", "Franța", "Egipt"], ["Egipt", "URSS", "Franța", "Japonia"], "Bătălia", "Țara de azi", "Trei fronturi."),
 ("romania-al-doilea", "Asociază teritoriul cu statul care l-a luat în 1940.", ["Basarabia", "nordul Transilvaniei", "Cadrilaterul"], ["URSS", "Ungaria", "Bulgaria"], ["Bulgaria", "URSS", "Ungaria", "Germania"], "Teritoriul", "Statul", "Vara lui 1940."),
 ("romania-al-doilea", "Asociază data cu evenimentul.", ["22 iunie 1941", "23 august 1944", "10 februarie 1947"], ["intrarea în război împotriva URSS", "trecerea de partea Aliaților", "Tratatul de pace de la Paris"], ["Tratatul de pace de la Paris", "intrarea în război împotriva URSS", "trecerea de partea Aliaților", "Dictatul de la Viena"], "Data", "Evenimentul", "România în război."),
 ("holocaustul", "Asociază persoana cu faptul pentru care e cunoscută.", ["Traian Popovici", "Elie Wiesel", "Anne Frank"], ["a salvat evrei din Cernăuți", "supraviețuitor, scriitor, Nobel pentru Pace", "jurnalul scris în ascunzătoare"], ["jurnalul scris în ascunzătoare", "a salvat evrei din Cernăuți", "supraviețuitor, scriitor, Nobel pentru Pace", "a condus armata"], "Persoana", "Faptul", "Martori și salvatori."),
]
E_ = [
 ("n", "al-doilea-razboi", "Câți ani a durat al Doilea Război Mondial, de la 1 septembrie 1939 la 2 septembrie 1945 (ani întregi)?", (date(1945, 9, 2) - date(1939, 9, 1)).days // 365, "ani", "1945 − 1939 = 6 ani."),
 ("n", "romania-al-doilea", "România a luptat alături de Germania din iunie 1941 până în august 1944. Câte luni întregi înseamnă, de la 22 iunie 1941 la 22 august 1944?", (1944 - 1941) * 12 + (8 - 6), "luni", "3 ani × 12 + 2 = 38 de luni."),
 ("n", "agresiunea", "Câți ani au trecut între Acordul de la München (1938) și Tratatul de pace de la Paris (1947)?", 1947 - 1938, "ani", "1947 − 1938 = 9."),
 ("t", "agresiunea", "De ce a eșuat politica de conciliere?", ["Hitler a văzut în concesii o slăbiciune și a cerut tot mai mult", "Germania nu avea armată", "Franța a atacat prima", "Liga Națiunilor a interzis-o"], 0, "Concesiile l-au întărit."),
 ("t", "al-doilea-razboi", "De ce se spune că războiul a devenit mondial în 1941?", ["s-a luptat de atunci în Europa, Africa, Asia și pe oceane, cu SUA și URSS implicate", "s-a terminat atunci", "a început atunci", "s-a luptat doar în Franța"], 0, "Atacul asupra URSS și Pearl Harbor."),
 ("t", "romania-al-doilea", "De ce a intrat România în război în 1941?", ["ca să recupereze Basarabia și nordul Bucovinei", "ca să cucerească Franța", "pentru că o atacase Germania", "ca să ajute Marea Britanie"], 0, "Pierdute în 1940."),
 ("t", "romania-al-doilea", "Ce a însemnat pentru România armistițiul din septembrie 1944?", ["ieșirea din război", "ocupația armatei sovietice, care a ajutat comuniștii să preia puterea", "unirea cu Basarabia", "intrarea în NATO"], 1, "Urmările s-au văzut în 1947."),
 ("t", "holocaustul", "De ce e important să ne amintim de Holocaust?", ["ca să onorăm victimele și să recunoaștem din timp ura și discriminarea", "ca să învățăm date pe de rost", "nu e important", "ca să găsim vinovați printre colegi"], 0, "Genocidul a început cu vorbe."),
]
scrie(3, "Lumea în război", L, A, B, C, D, E_)
