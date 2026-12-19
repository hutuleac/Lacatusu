// Întrebări pe lecții de istorie, clasa a VII-a. Scrise după programa școlară.
const mcq = (id, q, o, a, e) => ({ id, t: 'mcq', q, o, a, e });
const tf = (id, q, a, e) => ({ id, t: 'tf', q, a, e });

export const BANK = {
  aliantele: [
    mcq('al1', 'Tripla Alianță (1882) era formată din:', ['Franța, Rusia, Marea Britanie', 'Germania, Austro-Ungaria, Italia', 'Germania, Rusia, Italia', 'Serbia, Rusia, Franța'], 1, 'Antanta era tabăra opusă.'),
    mcq('al2', 'Tripla Înțelegere (Antanta) s-a încheiat în anul:', ['1871', '1882', '1907', '1918'], 2, 'Prin acordul anglo-rus.'),
    mcq('al3', 'Franța voia să recupereze de la Germania:', ['Belgia', 'Alsacia și Lorena', 'Bosnia', 'Transilvania'], 1, 'Pierdute în 1871.'),
    mcq('al4', 'Regiunea numită „butoiul cu pulbere al Europei” era:', ['Scandinavia', 'Balcanii', 'Peninsula Iberică', 'Insulele Britanice'], 1, 'Austro-Ungaria și Rusia își disputau influența acolo.'),
    mcq('al5', 'Statul protejat de Rusia în Balcani era:', ['Serbia', 'Austria', 'Italia', 'Belgia'], 0, 'De aceea Rusia a intervenit în 1914.'),
    tf('al6', 'România a aderat în 1883, în secret, la Tripla Alianță.', true, 'În 1914 a rămas totuși neutră.'),
    tf('al7', 'Italia a luptat în Primul Război Mondial de partea Germaniei.', false, 'A intrat în 1915 de partea Antantei.'),
  ],
  'primul-razboi': [
    mcq('pr1', 'Pretextul Primului Război Mondial a fost:', ['invadarea Poloniei', 'atentatul de la Sarajevo', 'scufundarea Titanicului', 'revoluția din Rusia'], 1, '28 iunie 1914.'),
    mcq('pr2', 'La Sarajevo a fost ucis:', ['țarul Nicolae al II-lea', 'arhiducele Franz Ferdinand', 'regele Carol I', 'kaiserul Wilhelm al II-lea'], 1, 'Moștenitorul Austro-Ungariei.'),
    mcq('pr3', 'Primul stat care a declarat război, pe 28 iulie 1914, a fost:', ['Germania', 'Austro-Ungaria', 'Franța', 'Rusia'], 1, 'Împotriva Serbiei.'),
    mcq('pr4', 'Marea Britanie a intrat în război după ce Germania a invadat:', ['Belgia', 'Elveția', 'Spania', 'Olanda'], 0, 'Belgia era neutră.'),
    mcq('pr5', 'Armistițiul care a încheiat luptele s-a semnat pe:', ['28 iunie 1919', '11 noiembrie 1918', '1 decembrie 1918', '28 iulie 1914'], 1, 'La Compiègne.'),
    tf('pr6', 'SUA au intrat în război în 1917.', true, 'În aprilie.'),
    tf('pr7', 'Tancurile au apărut pentru prima dată pe front în 1914.', false, 'În 1916, la Somme.'),
  ],
  'romania-razboi': [
    mcq('rr1', 'În 1914, România a hotărât:', ['intrarea alături de Germania', 'neutralitatea', 'intrarea alături de Antanta', 'unirea cu Serbia'], 1, 'Consiliul de Coroană de la Sinaia.'),
    mcq('rr2', 'România a intrat în război în:', ['1914', '1915', '1916', '1918'], 2, 'August 1916, alături de Antanta.'),
    mcq('rr3', 'După ocuparea Bucureștiului, capitala s-a mutat la:', ['Cluj', 'Iași', 'Craiova', 'Constanța'], 1, 'Decembrie 1916.'),
    mcq('rr4', '„Pe aici nu se trece” se leagă de bătălia de la:', ['Mărășești', 'Verdun', 'Marna', 'Turtucaia'], 0, 'August 1917.'),
    mcq('rr5', 'Transilvania s-a unit cu România la:', ['Chișinău', 'Cernăuți', 'Alba Iulia', 'Iași'], 2, '1 decembrie 1918.'),
    tf('rr6', 'Basarabia a fost prima provincie care s-a unit cu România în 1918.', true, '27 martie / 9 aprilie 1918.'),
    tf('rr7', '18 noiembrie stil vechi și 1 decembrie stil nou sunt aceeași zi.', true, 'Diferența era de 13 zile.'),
  ],
  tratatele: [
    mcq('tr1', 'Tratatul de pace cu Germania s-a semnat la:', ['Trianon', 'Versailles', 'Neuilly', 'Sèvres'], 1, '28 iunie 1919.'),
    mcq('tr2', 'Tratatul de la Trianon a fost semnat cu:', ['Austria', 'Ungaria', 'Bulgaria', 'Germania'], 1, 'A recunoscut unirea Transilvaniei.'),
    mcq('tr3', 'Principiul după care s-au trasat noile granițe a fost:', ['autodeterminarea popoarelor', 'dreptul celui mai puternic', 'tragerea la sorți', 'moștenirea dinastică'], 0, 'Propus de Wilson.'),
    mcq('tr4', 'Sediul Ligii Națiunilor era la:', ['Paris', 'New York', 'Geneva', 'Londra'], 2, 'Din 1920.'),
    mcq('tr5', 'Care dintre aceste state a apărut după Primul Război Mondial?', ['Cehoslovacia', 'Franța', 'Spania', 'Portugalia'], 0, 'Al cehilor și slovacilor.'),
    tf('tr6', 'SUA au fost membre ale Ligii Națiunilor.', false, 'Deși Wilson o propusese.'),
    tf('tr7', 'Statele învinse au negociat tratatele ca egale cu învingătorii.', false, 'Le-au primit gata scrise.'),
  ],
};
