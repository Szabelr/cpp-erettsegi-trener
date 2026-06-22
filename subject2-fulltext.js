window.BAC_SUBJECT_II_FULLTEXT = {
"bac2026_04_s2_2":{orig:`Variabilele s și t permit memorarea câte unui șir de maximum 20 de caractere.

Scrieți valorile afișate în urma executării secvenței C/C++ alăturate.

strcpy(s,"anatoliana"); strcpy(t,"ana");
cout<<strlen(s)<<' ';
if(strstr(s,t)==s) cout<<"DA ";
else cout<<"NU ";
if(strcmp(strstr(s+1,t),t)==0) cout<<"DA";
else cout<<"NU";`,tr:`Az s és t változó egy-egy, legfeljebb 20 karakteres karakterlánc tárolására alkalmas.

Írd le az alábbi C++ utasítássorozat végrehajtásakor megjelenő értékeket.

strcpy(s,"anatoliana"); strcpy(t,"ana");
cout<<strlen(s)<<' ';
if(strstr(s,t)==s) cout<<"DA ";
else cout<<"NU ";
if(strcmp(strstr(s+1,t),t)==0) cout<<"DA";
else cout<<"NU";`},
"bac2026_04_s2_3":{orig:`Variabila s memorează datele înregistrate la un observator astronomic: numărul de stele observate (număr natural din intervalul [10,200]), precum și, pentru fiecare stea, magnitudinea aparentă (număr real) și distanța în ani-lumină față de Pământ (număr natural din intervalul [1,10^6]).

Știind că expresiile C/C++ de mai jos au ca valori numărul de stele observate, magnitudinea aparentă a primei stele și distanța în ani-lumină a acesteia față de Pământ, scrieți definiția unei structuri cu eticheta observator, care permite memorarea datelor precizate, și declarați corespunzător variabila s.

s.numar  s.stea[0].magnitudine  s.stea[0].distanta`,tr:`Az s változó egy csillagvizsgálóban rögzített adatokat tárolja: a megfigyelt csillagok számát (a [10,200] intervallumba eső természetes szám), valamint minden csillag látszólagos fényességét (valós szám) és a Földtől mért, fényévben megadott távolságát (az [1,10^6] intervallumba eső természetes szám).

Tudjuk, hogy az alábbi C++ kifejezések rendre a megfigyelt csillagok számát, az első csillag látszólagos fényességét és annak a Földtől mért, fényévben megadott távolságát adják. Írd meg az observator nevű struktúra definícióját, amely alkalmas a megadott adatok tárolására, és deklaráld megfelelően az s változót.

s.numar  s.stea[0].magnitudine  s.stea[0].distanta`},
"bac2026_model_s2_2":{orig:`Un arbore cu 9 noduri, numerotate de la 1 la 9, are muchiile [1,2], [2,8], [2,9], [3,6], [4,6], [5,8], [6,8], [7,8].

Scrieți două noduri care pot fi alese drept rădăcină, astfel încât nodul 8 să aibă doi „frați”.`,tr:`Egy 9 csúcsú fa csúcsait 1-től 9-ig számozzuk, élei pedig: [1,2], [2,8], [2,9], [3,6], [4,6], [5,8], [6,8], [7,8].

Adj meg két olyan csúcsot, amelyet gyökérnek választva a 8-as csúcsnak két testvére lesz.`},
"bac2026_model_s2_3":{orig:`Variabilele tI, pN și tL permit accesul la câte un șir de maximum 20 de caractere. Inițial, șirul accesat prin tL este vid, șirul accesat prin tI reprezintă un număr de telefon în format internațional, iar șirul accesat prin pN reprezintă un prefix național sau este un șir vid.

Numărul de telefon în format internațional conține codul de țară, scris între paranteze rotunde, urmat de cifrele numărului propriu-zis. Codul de țară este format din cifre sau din simbolul + (plus), urmat de cifre. În multe țări, pentru a forma local un număr de telefon, se înlocuiește secvența formată din paranteze și codul de țară cu un prefix național format din cifre (de exemplu 0, în România) sau cu șirul vid (de exemplu în SUA).

Scrieți o secvență de instrucțiuni C/C++ astfel încât, în urma executării acesteia, șirul accesat prin tL să reprezinte numărul de telefon format local. Declarați corespunzător eventualele alte variabile utilizate.

Exemplu: dacă prin variabila tI se accesează șirul (+254)722123456, iar prin variabila pN se accesează șirul 0, atunci numărul format local este 0722123456, iar dacă prin variabila tI se accesează șirul (+1)2121234567, iar prin variabila pN se accesează șirul vid, atunci numărul format local este 2121234567.`,tr:`A tI, pN és tL változó egy-egy, legfeljebb 20 karakteres karakterláncot ér el. Kezdetben a tL által elért karakterlánc üres, a tI által elért karakterlánc nemzetközi formátumú telefonszámot, a pN által elért karakterlánc pedig belföldi előhívót tartalmaz, vagy üres.

A nemzetközi formátumú telefonszámban az országkód kerek zárójelek között áll, ezt követik a tulajdonképpeni telefonszám számjegyei. Az országkód számjegyekből, vagy a + (plusz) jelből és az azt követő számjegyekből áll. Sok országban a helyi híváskor a zárójelekből és az országkódból álló részt számjegyekből álló belföldi előhívóra (Romániában például 0-ra), vagy üres karakterláncra (az Egyesült Államokban például erre) cserélik.

Írj olyan C++ utasítássorozatot, amelynek végrehajtása után a tL által elért karakterlánc a helyi formátumú telefonszámot tartalmazza. Az esetlegesen használt további változókat megfelelően deklaráld.

Példa: ha tI a (+254)722123456 karakterláncot, pN pedig a 0 karakterláncot éri el, akkor a helyi formátumú szám 0722123456. Ha tI a (+1)2121234567 karakterláncot éri el, pN pedig üres karakterláncot, akkor a helyi formátumú szám 2121234567.`},
"bac2026_simulare_s2_2":{orig:`Un graf neorientat, fără cicluri, are 26 de muchii și două componente conexe. Pentru fiecare dintre cele două componente, scrieți un exemplu de număr de noduri, respectiv de număr de muchii.`,tr:`Egy irányítatlan, körmentes gráfnak 26 éle és két összefüggő komponense van. Mindkét komponenshez adj meg egy-egy lehetséges csúcsszámot, illetve a hozzá tartozó élszámot.`},
"bac2026_simulare_s2_3":{orig:`Pentru o sală de examen se memorează următoarele date specifice: numărul de locuri disponibile și durata examenului, exprimată în ore. Variabila s memorează datele specifice pentru fiecare dintre cele 10 săli ale unui centru de testare, iar expresiile de mai jos au valori întregi și reprezintă numărul de locuri ale primei săli, respectiv durata examenului din această sală.

Definiți o structură C/C++ cu eticheta sala, care să permită memorarea datelor pentru o sală de examen, și declarați corespunzător variabila s.

s[0].nrLocuri  s[0].durata`,tr:`Egy vizsgateremről a következő adatokat tároljuk: a rendelkezésre álló helyek számát és a vizsga órákban kifejezett időtartamát. Az s változó egy vizsgaközpont mind a 10 termének adatait tárolja. Az alábbi, egész értékű kifejezések rendre az első terem férőhelyeinek számát és az ott tartott vizsga időtartamát adják.

Definiálj sala nevű C++ struktúrát, amely alkalmas egy vizsgaterem adatainak tárolására, és deklaráld megfelelően az s változót.

s[0].nrLocuri  s[0].durata`},
"bac2025_01_s2_2":{orig:`Un graf neorientat cu 6 noduri, numerotate de la 1 la 6, este reprezentat prin listele de adiacență alăturate.

1: 2, 3, 4, 6
2: 1, 3, 5
3: 1, 2, 5
4: 1, 5, 6
5: 2, 3, 4, 6
6: 1, 4, 5

Scrieți mulțimea nodurilor și mulțimea muchiilor unui subgraf al acestuia, fără noduri izolate, care să fie graf eulerian.`,tr:`Egy 6 csúcsú irányítatlan gráf csúcsait 1-től 6-ig számozzuk. A gráfot az alábbi szomszédsági listák adják meg.

1: 2, 3, 4, 6
2: 1, 3, 5
3: 1, 2, 5
4: 1, 5, 6
5: 2, 3, 4, 6
6: 1, 4, 5

Add meg egy izolált csúcs nélküli, Euler-gráfot alkotó részgráfjának csúcshalmazát és élhalmazát.`},
"bac2025_01_s2_3":{orig:`Variabila p memorează simultan, pentru un tip de prăjitură, codul (un număr natural de două cifre), prețul (număr real) și un set de trei numere naturale din intervalul [1,10^2], reprezentând informații specifice, în această ordine: tipul glazurii, tipul cremei principale și numărul de blaturi.

Știind că expresiile C/C++ de mai jos au ca valori codul, prețul, respectiv tipul glazurii pentru o prăjitură, scrieți definiția unei structuri cu eticheta prajitura, care permite memorarea datelor despre o prăjitură, și declarați corespunzător variabila p.

p.cod  p.pret  p.informatii[0]`,tr:`A p változó egy süteménytípus következő adatait tárolja egyszerre: a kódját (kétjegyű természetes szám), az árát (valós szám), valamint három, az [1,10^2] intervallumba eső természetes számot. Ez utóbbiak rendre a máz típusát, a fő krém típusát és a tésztalapok számát jelölik.

Tudjuk, hogy az alábbi C++ kifejezések rendre egy sütemény kódját, árát és máztípusát adják. Írd meg a prajitura nevű struktúra definícióját, amely alkalmas egy sütemény adatainak tárolására, és deklaráld megfelelően a p változót.

p.cod  p.pret  p.informatii[0]`},
"bac2025_04_s2_2":{orig:`Subprogramul f este definit alăturat. Scrieți valorile f(3,9) și f(1,1000).

int f(int x,int y)
{ if(x*5>y/5) return x;
  return f(x*5,y/5);
}`,tr:`Az f alprogram definíciója az alábbi. Írd le az f(3,9) és az f(1,1000) értékét.

int f(int x,int y)
{ if(x*5>y/5) return x;
  return f(x*5,y/5);
}`},
"bac2025_04_s2_3":{orig:`Variabila b memorează simultan date despre o bijuterie: greutatea acesteia, exprimată în grame, și metalul prețios din care este confecționată (denumirea și prețul unui gram din acel metal). Greutatea bijuteriei și prețul unui gram de metal sunt numere naturale din intervalul [1,10^4], iar denumirea este un șir de maximum 30 de caractere.

Știind că expresiile C/C++ de mai jos au ca valori numele metalului din care este confecționată bijuteria, respectiv prețul acesteia, scrieți definiția unei structuri cu eticheta bijuterie, care permite memorarea datelor precizate mai sus, și declarați corespunzător variabila b.

b.metal.denumire  b.greutate*b.metal.pret`,tr:`A b változó egyszerre tárolja egy ékszer tömegét grammban, valamint annak a nemesfémnek az adatait, amelyből készült: a fém nevét és egy grammjának árát. Az ékszer tömege és a fém grammonkénti ára az [1,10^4] intervallumba eső természetes szám, a megnevezés pedig legfeljebb 30 karakteres karakterlánc.

Tudjuk, hogy az alábbi C++ kifejezések rendre az ékszer fémének nevét, illetve az ékszer árát adják. Írd meg a bijuterie nevű struktúra definícióját, amely alkalmas a fent megadott adatok tárolására, és deklaráld megfelelően a b változót.

b.metal.denumire  b.greutate*b.metal.pret`},
"bac2025_06_s2_2":{orig:`Un arbore cu 8 noduri, numerotate de la 1 la 8, este reprezentat prin vectorul de „tați” (3, 0, 2, 5, 2, 5, 1, 5).

Enumerați două noduri ale arborelui care pot fi alese drept rădăcină (cu excepția rădăcinii curente), astfel încât nodul 4 să aibă aceiași „frați” ca în reprezentarea dată.`,tr:`Egy 8 csúcsú fa csúcsait 1-től 8-ig számozzuk, és a (3, 0, 2, 5, 2, 5, 1, 5) szülővektorral adjuk meg.

Sorolj fel két olyan csúcsot, amelyet a jelenlegi gyökér kivételével új gyökérnek választhatunk úgy, hogy a 4-es csúcs testvérei ugyanazok maradjanak, mint az eredeti ábrázolásban.`},
"bac2025_06_s2_3":{orig:`În declarările alăturate variabila d memorează în câmpurile A și B coordonatele, în sistemul de coordonate xOy, ale vârfurilor din stânga-sus, respectiv din dreapta-jos ale unui dreptunghi cu laturile paralele cu axele sistemului de coordonate.

struct punct { int x,y; };
struct figura { punct A, B; } d;

Scrieți o secvență de instrucțiuni C/C++ în urma executării căreia se afișează pe ecran mesajul DA, dacă figura corespunzătoare variabilei d este pătrat sau mesajul NU în caz contrar.`,tr:`A mellékelt deklarációkban a d változó A és B mezője egy, a koordinátarendszer tengelyeivel párhuzamos oldalú téglalap bal felső, illetve jobb alsó csúcsának koordinátáit tárolja az xOy koordinátarendszerben.

struct punct { int x,y; };
struct figura { punct A, B; } d;

Írj olyan C++ utasítássorozatot, amelynek végrehajtásakor a program DA üzenetet ír ki, ha a d változóhoz tartozó alakzat négyzet, ellenkező esetben pedig NU üzenetet.`},
"bac2025_07_s2_2":{orig:`Subprogramul f este definit alăturat. Scrieți valoarea f(2), respectiv valoarea f(17).

int f(int x)
{ if(x<=4) return x;
  else return x-f(x-2);
}`,tr:`Az f alprogram definíciója az alábbi. Írd le az f(2), illetve az f(17) értékét.

int f(int x)
{ if(x<=4) return x;
  else return x-f(x-2);
}`},
"bac2025_07_s2_3":{orig:`Variabilele s1 și s2 permit accesarea câte unui șir de cel mult 50 de caractere, iar variabila n este de tip întreg.

Scrieți șirul accesat prin variabila s1, precum și valoarea lui n, în urma executării secvenței alăturate.

strcpy(s1,"parcarea");
strcpy(s2,strstr(s1,"car"));
n=strlen(s2);
strcpy(s1+n-2, s2+n-2);`,tr:`Az s1 és s2 változó egy-egy, legfeljebb 50 karakteres karakterláncot ér el, n pedig egész típusú változó.

Írd le az s1 által elért karakterláncot, valamint n értékét az alábbi utasítássorozat végrehajtása után.

strcpy(s1,"parcarea");
strcpy(s2,strstr(s1,"car"));
n=strlen(s2);
strcpy(s1+n-2, s2+n-2);`},
"bac2025_model_s2_2":{orig:`Utilizând metoda backtracking, se generează toate numerele formate din cifre distincte, cifre a căror sumă să fie 6. Primele patru soluții generate sunt, în această ordine: 1023, 1032, 105 și 1203.

Scrieți cea de a cincea și cea de a șasea soluție generată.`,tr:`Backtracking módszerrel előállítjuk az összes olyan számot, amely különböző számjegyekből áll, és számjegyeinek összege 6. Az első négy előállított megoldás ebben a sorrendben: 1023, 1032, 105 és 1203.

Írd le az ötödik és a hatodik előállított megoldást.`},
"bac2025_model_s2_3":{orig:`Variabila m memorează date despre o mașină de epocă: anul fabricației și data (ziua și luna) ultimei prezentări în cadrul unei expoziții de profil care a avut loc în anul curent.

Știind că expresiile C/C++ de mai jos memorează anul fabricației mașinii (număr natural din intervalul [1880,1950]), ziua (număr natural din intervalul [1,31]) și luna (șir de cel mult 15 caractere) din anul curent la care a fost prezentată aceasta la o expoziție, scrieți definiția unei structuri, cu eticheta epoca, înregistrare care să permită memorarea datelor unei mașini de epocă, și declarați variabila m, de acest tip.

m.anFabricatie  m.expo.zi  m.expo.luna`,tr:`Az m változó egy veterán autó adatait tárolja: a gyártási évet, valamint az adott évben rendezett szakkiállításon történt legutóbbi bemutatás dátumát, vagyis a napot és a hónapot.

Tudjuk, hogy az alábbi C++ kifejezések rendre az autó gyártási évét (az [1880,1950] intervallumba eső természetes szám), a bemutatás napját (az [1,31] intervallumba eső természetes szám) és hónapját (legfeljebb 15 karakteres karakterlánc) tárolják. Írd meg az epoca nevű struktúra definícióját, amely alkalmas egy veterán autó adatainak tárolására, és deklaráld az ilyen típusú m változót.

m.anFabricatie  m.expo.zi  m.expo.luna`},
"bac2025_simulare_s2_2":{orig:`Utilizând metoda backtracking se generează toate grupele de accesorii pentru înot din mulțimea ordonată astfel: {cască, clipsuri pentru nas, costum de înot, dopuri pentru urechi, înotătoare, ochelari, pantofi acvatici, placă}.

Accesoriile au prețurile următoare, exprimate în lei: cască - 20, clipsuri pentru nas - 10, costum de înot - 50, dopuri pentru urechi - 20, înotătoare - 150, ochelari - 50, pantofi acvatici - 100, placă - 150. Într-o grupă accesoriile sunt distincte și costă, în total, 200 de lei. Două soluții diferă prin cel puțin un accesoriu.

Primele trei soluții generate sunt, în această ordine: (cască, clipsuri pentru nas, costum de înot, dopuri pentru urechi, pantofi acvatici), (cască, clipsuri pentru nas, dopuri pentru urechi, înotătoare), (cască, clipsuri pentru nas, dopuri pentru urechi, ochelari, pantofi acvatici).

Scrieți a patra și a cincea soluție obținute, în ordinea generării acestora.`,tr:`Backtracking módszerrel előállítjuk az összes úszófelszerelés-csoportot a következő rendezett halmazból: {úszósapka, orrcsipesz, úszóruha, füldugó, uszony, úszószemüveg, vízi cipő, úszódeszka}.

A felszerelések lejben megadott árai: úszósapka - 20, orrcsipesz - 10, úszóruha - 50, füldugó - 20, uszony - 150, úszószemüveg - 50, vízi cipő - 100, úszódeszka - 150. Egy csoportban a felszerelések különbözők, összáruk pedig 200 lej. Két megoldás legalább egy felszerelésben különbözik.

Az első három előállított megoldás ebben a sorrendben: (úszósapka, orrcsipesz, úszóruha, füldugó, vízi cipő), (úszósapka, orrcsipesz, füldugó, uszony), (úszósapka, orrcsipesz, füldugó, úszószemüveg, vízi cipő).

Írd le az előállítás sorrendjében a negyedik és ötödik megoldást.`},
"bac2025_simulare_s2_3":{orig:`Variabila s memorează date ale fiecăruia dintre cei 30 de specialiști IT ai unei companii: date personale (codul numeric personal - CNP și anul nașterii) și anul angajării.

Știind că expresiile C/C++ de mai jos reprezintă codul numeric personal (un șir de 13 caractere/cifre), anul nașterii, respectiv anul angajării (numere naturale din intervalul [1970,2025]) celui de al șaselea angajat, scrieți definiția unei structuri, cu eticheta specialist, înregistrare care să permită memorarea datelor unui specialist IT, și declarați corespunzător variabila s.

s[5].personal.CNP  s[5].personal.anNastere  s[5].anAngajare`,tr:`Az s változó egy vállalat mind a 30 IT-szakemberének adatait tárolja: a személyes adatokat (a személyi számot, vagyis CNP-t, és a születési évet), valamint az alkalmazás évét.

Tudjuk, hogy az alábbi C++ kifejezések rendre a hatodik alkalmazott személyi számát (13 karakterből, illetve számjegyből álló karakterlánc), születési évét és alkalmazási évét (az [1970,2025] intervallumba eső természetes számok) adják. Írd meg a specialist nevű struktúra definícióját, amely alkalmas egy IT-szakember adatainak tárolására, és deklaráld megfelelően az s változót.

s[5].personal.CNP  s[5].personal.anNastere  s[5].anAngajare`},
"bac2024_03_s2_2":{orig:`Un arbore cu 8 noduri, numerotate de la 1 la 8, este reprezentat prin vectorul de „tați”: (3,0,2,5,2,5,1,5).

Enumerați, în ordinea parcurgerii lor, nodurile celui mai lung lanț elementar care are extremitatea inițială în rădăcină.`,tr:`Egy 8 csúcsú fa csúcsait 1-től 8-ig számozzuk, és a következő szülővektorral adjuk meg: (3,0,2,5,2,5,1,5).

Sorold fel a bejárás sorrendjében annak a leghosszabb egyszerű útnak a csúcsait, amelynek kezdő végpontja a gyökér.`},
"bac2024_03_s2_3":{orig:`Variabilele i și j sunt de tip întreg, iar variabila a memorează un tablou bidimensional cu 9 linii și 9 coloane, numerotate începând de la 0, având inițial toate elementele nule.

Scrieți secvența de instrucțiuni de mai jos, înlocuind punctele de suspensie cu instrucțiuni adecvate, dintre care cel mult patru de atribuire, astfel încât, în urma executării secvenței obținute, variabila a să memoreze tabloul alăturat.

4 4 4 4 2 2 2 2 2
4 4 4 2 2 2 2 2 2
4 4 2 2 2 2 2 2 2
4 2 2 2 2 2 2 2 2
2 2 2 2 2 2 2 2 2
2 2 2 2 2 2 2 2 4
2 2 2 2 2 2 2 4 4
2 2 2 2 2 2 4 4 4
2 2 2 2 2 4 4 4 4

for(i=0;i<9;i++)
    for(j=0;j<9;j++)
        ..................`,tr:`Az i és j egész típusú változók, az a pedig egy 9 soros és 9 oszlopos, 0-tól indexelt kétdimenziós tömböt tárol, amelynek kezdetben minden eleme 0.

Egészítsd ki az alábbi utasítássorozatot a pontozott rész helyére írt megfelelő utasításokkal, amelyek között legfeljebb négy értékadó utasítás lehet, úgy, hogy a végrehajtás után az a változó az alábbi tömböt tárolja.

4 4 4 4 2 2 2 2 2
4 4 4 2 2 2 2 2 2
4 4 2 2 2 2 2 2 2
4 2 2 2 2 2 2 2 2
2 2 2 2 2 2 2 2 2
2 2 2 2 2 2 2 2 4
2 2 2 2 2 2 2 4 4
2 2 2 2 2 2 4 4 4
2 2 2 2 2 4 4 4 4

for(i=0;i<9;i++)
    for(j=0;j<9;j++)
        ..................`},
"bac2024_04_s2_2":{orig:`Un graf neorientat cu 6 noduri, numerotate de la 1 la 6, are muchiile [1,2], [2,3], [2,4], [2,5], [4,5], [4,6], [5,6].

Scrieți listele de adiacență ale unui graf parțial al său care să fie conex și fără cicluri.`,tr:`Egy 6 csúcsú irányítatlan gráf csúcsait 1-től 6-ig számozzuk, élei pedig: [1,2], [2,3], [2,4], [2,5], [4,5], [4,6], [5,6].

Írd fel egy olyan feszítő részgráfjának szomszédsági listáit, amely összefüggő és körmentes.`},
"bac2024_04_s2_3":{orig:`Variabilele c și i sunt de tip întreg, iar variabila s permite memorarea unui șir de cel mult 20 de caractere.

Se citesc de la tastatură 10 cuvinte, formate din litere mici ale alfabetului englez și separate prin Enter. Scrieți secvența de mai jos, înlocuind punctele de suspensie astfel încât, în urma executării secvenței obținute, variabila c să memoreze valoarea 1 dacă există printre cuvintele citite cel puțin unul format din două litere și care să conțină o vocală și o consoană, sau valoarea 0 altfel. Se consideră vocale literele a, e, i, o, u.

Exemplu: dacă se citesc cuvintele alăturate, variabila c are valoarea 1.

daca
au
plecat
el
nu
primeste
si
inghetata
de
fragi

c=.....;
for(i=1;i<=10;i++) {
    cin>>s;
    ............
}`,tr:`A c és i egész típusú változók, az s változó pedig legfeljebb 20 karakteres karakterlánc tárolására alkalmas.

A billentyűzetről 10, az angol ábécé kisbetűiből álló szót olvasunk be, mindegyiket külön sorból. Egészítsd ki az alábbi utasítássorozat pontozott részeit úgy, hogy a végrehajtás után c értéke 1 legyen, ha a beolvasott szavak között van legalább egy kétbetűs szó, amely egy magánhangzót és egy mássalhangzót tartalmaz; ellenkező esetben c értéke 0 legyen. Magánhangzónak az a, e, i, o, u betűket tekintjük.

Példa: ha az alábbi szavakat olvassuk be, c értéke 1 lesz.

daca
au
plecat
el
nu
primeste
si
inghetata
de
fragi

c=.....;
for(i=1;i<=10;i++) {
    cin>>s;
    ............
}`},
"bac2024_08_s2_2":{orig:`Utilizând metoda backtracking, se generează toate buchetele formate din câte trei flori distincte din mulțimea ordonată astfel: {trandafir, crin, gerbera, iris, eustoma, orhidee, zambilă}; în același buchet crinul nu poate fi împreună cu eustoma sau cu zambila. Două buchete diferă prin cel puțin o floare.

Primele cinci soluții sunt, în ordinea generării: (trandafir, crin, gerbera), (trandafir, crin, iris), (trandafir, crin, orhidee), (trandafir, gerbera, iris), (trandafir, gerbera, eustoma).

Scrieți două soluții, una generată imediat înainte, iar cealaltă generată imediat după (crin, gerbera, orhidee).`,tr:`Backtracking módszerrel előállítjuk az összes olyan csokrot, amely három különböző virágból áll a következő rendezett halmazból: {rózsa, liliom, gerbera, írisz, lizianthus, orchidea, jácint}. Ugyanabban a csokorban a liliom nem szerepelhet együtt sem a lizianthusszal, sem a jácinttal. Két csokor legalább egy virágban különbözik.

Az első öt megoldás az előállítás sorrendjében: (rózsa, liliom, gerbera), (rózsa, liliom, írisz), (rózsa, liliom, orchidea), (rózsa, gerbera, írisz), (rózsa, gerbera, lizianthus).

Írj le két megoldást: az egyiket, amely közvetlenül a (liliom, gerbera, orchidea) előtt, a másikat pedig, amely közvetlenül utána keletkezik.`},
"bac2024_08_s2_3":{orig:`Gama muzicală conține, în această ordine, notele do, re, mi, fa, sol, la, si. Două note formează un interval muzical, iar acesta este numit terță dacă, în ordinea din gamă, între cele două note există o singură altă notă muzicală.

În notația englezească se folosesc unele litere mari ale alfabetului pentru notele muzicale, astfel: litera A pentru nota la, litera B pentru nota si, apoi, în ordine, litera C pentru nota do, litera D pentru nota re, litera E pentru nota mi, litera F pentru nota fa și litera G pentru nota sol.

Variabila m, declarată alăturat, memorează literele corespunzătoare notației englezești pentru două note care formează un interval muzical, date în ordinea din gamă. Știind că în câmpul nota1 se memorează una dintre literele C, D, E, F sau G, scrieți o secvență de instrucțiuni C/C++ în urma executării căreia să se afișeze pe ecran mesajul TERTA, dacă intervalul respectiv formează o terță, sau mesajul NU, în caz contrar.

struct interval { char nota1; char nota2; } m;

Exemplu: dacă în câmpul nota1 se memorează litera G (pentru nota sol), iar în câmpul nota2 se memorează litera B (pentru nota si), se afișează mesajul TERTA.`,tr:`A zenei hangsor ebben a sorrendben tartalmazza a hangokat: do, re, mi, fa, sol, la, si. Két hang zenei hangközt alkot; ezt tercnek nevezzük, ha a hangsor sorrendjében pontosan egy másik hang található közöttük.

Az angol hangjelölésben az ábécé egyes nagybetűit használják: A jelöli a la, B a si hangot, majd sorrendben C a do, D a re, E a mi, F a fa és G a sol hangot.

A mellékelt deklarációban az m változó két, a hangsor sorrendjében megadott hang angol jelölését tárolja. Tudjuk, hogy a nota1 mező a C, D, E, F vagy G betűk egyikét tartalmazza. Írj olyan C++ utasítássorozatot, amely TERTA üzenetet ír ki, ha a két hang tercet alkot, ellenkező esetben pedig NU üzenetet.

struct interval { char nota1; char nota2; } m;

Példa: ha a nota1 mezőben G (sol), a nota2 mezőben pedig B (si) szerepel, a program a TERTA üzenetet írja ki.`},
"bac2024_model_s2_2":{orig:`Variabila t memorează simultan, pentru un telefon, următoarele date: producătorul (o literă mare a alfabetului englez), frecvența procesorului (număr natural) și dimensiunea, dată prin trei valori, reprezentând lățimea, grosimea și lungimea, în această ordine, în milimetri (numere reale).

Știind că expresiile C/C++ de mai jos au ca valori producătorul și lățimea telefonului, respectiv frecvența procesorului acestuia, scrieți definiția unei structuri cu eticheta telefon, care permite memorarea datelor despre un telefon, și declarați corespunzător variabila t.

t.producator  t.dimensiune[0]  t.frecventa`,tr:`A t változó egy telefon következő adatait tárolja egyszerre: a gyártót (az angol ábécé egy nagybetűje), a processzor frekvenciáját (természetes szám), valamint három, milliméterben megadott valós méretet, ebben a sorrendben: szélesség, vastagság és hosszúság.

Tudjuk, hogy az alábbi C++ kifejezések rendre a telefon gyártóját és szélességét, illetve processzorának frekvenciáját adják. Írd meg a telefon nevű struktúra definícióját, amely alkalmas egy telefon adatainak tárolására, és deklaráld megfelelően a t változót.

t.producator  t.dimensiune[0]  t.frecventa`},
"bac2024_model_s2_3":{orig:`Variabila i este de tip întreg, iar variabila a memorează un tablou bidimensional cu 4 linii și 24 de coloane, numerotate începând cu 0, cu elemente numere întregi.

Fără a utiliza alte variabile decât cele menționate, scrieți o secvență de instrucțiuni în urma executării căreia să se afișeze pe ecran, separate prin câte un spațiu, indicii coloanelor cu proprietatea că atât primul, cât și ultimul lor element, au valoarea 2024.`,tr:`Az i egész típusú változó, az a pedig egy 4 soros és 24 oszlopos, 0-tól indexelt, egész elemeket tartalmazó kétdimenziós tömb.

A megadottakon kívül más változó használata nélkül írj olyan utasítássorozatot, amely szóközzel elválasztva kiírja azoknak az oszlopoknak az indexét, amelyek első és utolsó eleme egyaránt 2024.`},
"bac2024_simulare_s2_2":{orig:`Un arbore cu 10 noduri, numerotate de la 1 la 10, este reprezentat prin vectorul de „tați” (8,1,4,5,0,9,4,5,4,3).

Enumerați toate nodurile arborelui care au câte un singur descendent direct („fiu”).`,tr:`Egy 10 csúcsú fa csúcsait 1-től 10-ig számozzuk, és a (8,1,4,5,0,9,4,5,4,3) szülővektorral adjuk meg.

Sorold fel a fa összes olyan csúcsát, amelynek pontosan egy közvetlen leszármazottja, vagyis gyermeke van.`},
"bac2024_simulare_s2_3":{orig:`Variabilele i și j sunt de tip întreg, iar variabila a memorează un tablou bidimensional cu 5 linii și 5 coloane, numerotate începând de la 0, având inițial toate elementele egale cu 1.

Scrieți secvența de instrucțiuni C/C++ de mai jos, înlocuind punctele de suspensie cu instrucțiuni adecvate, dintre care cel mult patru de atribuire, astfel încât, în urma executării secvenței obținute, variabila a să memoreze tabloul alăturat.

0 0 0 0 0
0 2 2 2 2
0 2 4 4 4
0 2 4 6 6
0 2 4 6 8

for(i=0;i<5;i++)
    for(j=0;j<5;j++)
        ..................`,tr:`Az i és j egész típusú változók, az a pedig egy 5 soros és 5 oszlopos, 0-tól indexelt kétdimenziós tömb, amelynek kezdetben minden eleme 1.

Egészítsd ki az alábbi C++ utasítássorozat pontozott részét megfelelő utasításokkal, amelyek között legfeljebb négy értékadó utasítás lehet, úgy, hogy a végrehajtás után az a változó az alábbi tömböt tárolja.

0 0 0 0 0
0 2 2 2 2
0 2 4 4 4
0 2 4 6 6
0 2 4 6 8

for(i=0;i<5;i++)
    for(j=0;j<5;j++)
        ..................`},
"bac2023_05_s2_2":{orig:`Utilizând metoda backtracking, se generează toate amestecurile de apă provenită din surse distincte din mulțimea {lac, mare, ocean, ploaie, râu}, astfel încât o sursă să fie de apă sărată și una sau două surse să fie de apă dulce. Marea și oceanul sunt surse de apă sărată, iar lacul, ploaia și râul sunt surse de apă dulce. Două amestecuri sunt distincte dacă diferă prin cel puțin o sursă a apei.

Primele patru soluții obținute sunt, în această ordine: (lac, mare), (lac, mare, ploaie), (lac, mare, râu) și (lac, ocean).

Scrieți soluția generată imediat înainte și soluția generată imediat după (ocean, ploaie).`,tr:`Backtracking módszerrel előállítjuk az összes olyan vízkeveréket, amely a {tó, tenger, óceán, eső, folyó} halmaz különböző forrásaiból származik, és pontosan egy sós vizű, valamint egy vagy két édesvizű forrást tartalmaz. A tenger és az óceán sós vizű forrás, a tó, az eső és a folyó pedig édesvizű. Két keverék akkor különböző, ha legalább egy vízforrásban eltérnek.

Az első négy előállított megoldás ebben a sorrendben: (tó, tenger), (tó, tenger, eső), (tó, tenger, folyó) és (tó, óceán).

Írd le a közvetlenül az (óceán, eső) előtt, illetve közvetlenül utána előállított megoldást.`},
"bac2023_05_s2_3":{orig:`Variabila f memorează, pentru fiecare dintre cele 10 soiuri de lalele care se vând într-o florărie, caracteristicile acestora: denumirea (șir de maximum 20 de caractere) și stocul, exprimat prin numărul de fire și prețul unui fir, în lei (numere naturale).

Știind că expresiile de mai jos au ca valori denumirea primului soi de lalele, respectiv suma, în lei, necesară pentru a cumpăra toate lalelele din acest soi, scrieți în limbajul C/C++ definiția unei structuri cu eticheta lalea, care să permită memorarea informațiilor menționate pentru un soi de lalea, și declarați corespunzător variabila f.

f[0].denumire  f[0].stoc.nrFire*f[0].stoc.pretFir`,tr:`Az f változó egy virágboltban árult mind a 10 tulipánfajta következő jellemzőit tárolja: a megnevezést (legfeljebb 20 karakteres karakterlánc), valamint a készletet, amelyet a szálak száma és egy szál lejben megadott ára fejez ki (természetes számok).

Tudjuk, hogy az alábbi kifejezések rendre az első tulipánfajta nevét, illetve az adott fajta teljes készletének megvásárlásához szükséges lejösszeget adják. Írd meg C++ nyelven a lalea nevű struktúra definícióját, amely alkalmas egy tulipánfajta megadott adatainak tárolására, és deklaráld megfelelően az f változót.

f[0].denumire  f[0].stoc.nrFire*f[0].stoc.pretFir`},
"bac2023_06_s2_2":{orig:`Un arbore cu 8 noduri, numerotate de la 1 la 8, este reprezentat prin vectorul de „tați” (0,1,1,2,2,4,5,1).

Enumerați toți descendenții nodului numerotat cu 2.`,tr:`Egy 8 csúcsú fa csúcsait 1-től 8-ig számozzuk, és a (0,1,1,2,2,4,5,1) szülővektorral adjuk meg.

Sorold fel a 2-es sorszámú csúcs összes leszármazottját.`},
"bac2023_06_s2_3":{orig:`Un șir de caractere a este numit prefix al unui șir de caractere b dacă este identic cu b sau dacă b se obține din a prin adăugarea la dreapta a unor alte caractere.

Variabila k este de tip întreg, iar variabila s permite accesul la un șir de cel mult 20 de caractere. Scrieți secvența de instrucțiuni de mai jos, înlocuind punctele de suspensie astfel încât, în urma executării secvenței obținute, să se afișeze pe ecran, în ordinea descrescătoare a lungimii, separate prin câte un spațiu, toate prefixele șirului accesat prin variabila s, fiecare încheindu-se cu prima literă a șirului s, ca în exemplu. Declarați eventualele alte variabile utilizate.

Exemplu: pentru șirul elemente se afișează:
elemente eleme ele e

for(k=strlen(s)-1;k>=0;k--)
{..................}`,tr:`Az a karakterláncot a b karakterlánc prefixének nevezzük, ha azonos b-vel, vagy ha b úgy állítható elő a-ból, hogy annak jobb oldalához további karaktereket fűzünk.

A k egész típusú változó, az s pedig legfeljebb 20 karakteres karakterláncot ér el. Egészítsd ki az alábbi utasítássorozat pontozott részét úgy, hogy a végrehajtás során a program hossz szerint csökkenő sorrendben, szóközzel elválasztva kiírja az s által elért karakterlánc összes olyan prefixét, amely s első betűjére végződik, ahogyan a példa mutatja. Az esetlegesen használt további változókat deklaráld.

Példa: az elemente karakterlánc esetén a program ezt írja ki:
elemente eleme ele e

for(k=strlen(s)-1;k>=0;k--)
{..................}`},
"bac2023_07_s2_2":{orig:`Într-un arbore cu rădăcină un nod se află pe nivelul x dacă lanțul elementar care are o extremitate în nodul respectiv și cealaltă extremitate în rădăcina arborelui are lungimea x. Pe nivelul 0 se află un singur nod (rădăcina).

Un arbore cu 6 noduri, numerotate de la 1 la 6, are muchiile [1,2], [2,3], [2,6], [3,4], [3,5].

Scrieți nodurile care pot fi desemnate ca rădăcină, astfel încât fiecare dintre arborii obținuți să aibă un număr minim de niveluri.`,tr:`Egy gyökeres fában egy csúcs az x. szinten található, ha a csúcs és a fa gyökere közötti egyszerű út hossza x. A 0. szinten egyetlen csúcs, a gyökér található.

Egy 6 csúcsú fa csúcsait 1-től 6-ig számozzuk, élei pedig: [1,2], [2,3], [2,6], [3,4], [3,5].

Add meg azokat a csúcsokat, amelyeket gyökérnek kijelölve a kapott gyökeres fák szintjeinek száma minimális.`},
"bac2023_07_s2_3":{orig:`Variabila p, declarată alăturat, memorează caracteristicile unui produs: denumire și preț.

struct produs { char denumire[20]; int pret; } p;
char a;

Scrieți o secvență de instrucțiuni C/C++ prin care variabila a memorează valoarea primei litere a denumirii produsului, dacă acesta are prețul strict mai mic decât 100, sau caracterul * în caz contrar.`,tr:`A mellékelt deklarációban a p változó egy termék jellemzőit, vagyis a megnevezését és az árát tárolja.

struct produs { char denumire[20]; int pret; } p;
char a;

Írj olyan C++ utasítássorozatot, amely az a változóban a termék nevének első betűjét tárolja, ha a termék ára szigorúan kisebb 100-nál; ellenkező esetben a * karaktert tárolja benne.`},
"bac2023_model_s2_2":{orig:`Variabila c, declarată alăturat, permite accesul la datele fiecăreia dintre cele trei echipe participante la ultima etapă a unui concurs: numele și rezultatul (număr natural din intervalul [0,100]); cele trei echipe au rezultate distincte.

struct echipa { char nume[50]; int rezultat; };
struct echipa c[3];

Scrieți o secvență de instrucțiuni în urma executării căreia să se afișeze pe ecran, separate prin câte un spațiu, numele celor trei echipe, în ordinea descrescătoare a rezultatelor obținute.`,tr:`A mellékelt deklarációban a c változó egy verseny utolsó fordulójában részt vevő három csapat mindegyikének adatait elérhetővé teszi: a nevet és az eredményt (a [0,100] intervallumba eső természetes szám). A három csapat eredménye különböző.

struct echipa { char nume[50]; int rezultat; };
struct echipa c[3];

Írj olyan utasítássorozatot, amely végrehajtásakor a program szóközzel elválasztva kiírja a három csapat nevét az elért eredmények csökkenő sorrendjében.`},
"bac2023_model_s2_3":{orig:`Variabila p este de tip întreg, iar variabilele s1 și s2 permit memorarea câte unui șir de cel mult 30 de caractere.

Scrieți ce se afișează în urma executării secvenței alăturate.

strcpy(s1,"plantau fistic");
p=strchr(s1,' ')-s1;
strcpy(s2,s1+p+1);
strcpy(s1+p-1,s2+2);
strcpy(s2+1,s1+2);
cout<<p<<s2;`,tr:`A p egész típusú változó, az s1 és s2 változó pedig egy-egy, legfeljebb 30 karakteres karakterlánc tárolására alkalmas.

Írd le, mit jelenít meg az alábbi utasítássorozat.

strcpy(s1,"plantau fistic");
p=strchr(s1,' ')-s1;
strcpy(s2,s1+p+1);
strcpy(s1+p-1,s2+2);
strcpy(s2+1,s1+2);
cout<<p<<s2;`},
"bac2023_simulare_s2_2":{orig:`Un arbore cu 7 noduri, numerotate de la 1 la 7, este reprezentat prin vectorul de „tați” (4,1,1,0,7,4,4).

Scrieți trei muchii care i se pot adăuga, astfel încât graful obținut să fie eulerian.`,tr:`Egy 7 csúcsú fa csúcsait 1-től 7-ig számozzuk, és a (4,1,1,0,7,4,4) szülővektorral adjuk meg.

Adj meg három olyan élt, amelyet a fához hozzáadva a kapott gráf Euler-gráf lesz.`},
"bac2023_simulare_s2_3":{orig:`Variabilele i și j sunt de tip întreg, iar variabila a memorează un tablou bidimensional cu 5 linii și 5 coloane, numerotate de la 1 la 5, având inițial toate elementele nule.

Fără a utiliza alte variabile decât cele menționate, scrieți secvența de instrucțiuni de mai jos, înlocuind punctele de suspensie astfel încât, în urma executării secvenței obținute, variabila a să memoreze tabloul alăturat.

4 3 2 1 0
4 3 2 1 1
4 3 2 2 2
4 3 3 3 3
4 4 4 4 4

for(i=1;i<=5;i++)
    for(j=1;j<=5;j++)
        ..................`,tr:`Az i és j egész típusú változók, az a pedig egy 5 soros és 5 oszlopos, 1-től indexelt kétdimenziós tömb, amelynek kezdetben minden eleme 0.

A megadottakon kívül más változó használata nélkül egészítsd ki az alábbi utasítássorozat pontozott részét úgy, hogy a végrehajtás után az a változó az alábbi tömböt tárolja.

4 3 2 1 0
4 3 2 1 1
4 3 2 2 2
4 3 3 3 3
4 4 4 4 4

for(i=1;i<=5;i++)
    for(j=1;j<=5;j++)
        ..................`},
"bac2022_01_s2_2":{orig:`Subprogramul f este definit alăturat.

int f(int a,int b)
{ if(a<=b) return a;
  return f(a-1,b+1);
}

Scrieți două valori din intervalul [2000,2025] pentru variabila întreagă x, astfel încât, pentru fiecare dintre acestea, f(2022,x) să aibă valoarea 2022.`,tr:`Az f alprogram definíciója az alábbi.

int f(int a,int b)
{ if(a<=b) return a;
  return f(a-1,b+1);
}

Adj meg az egész típusú x változóhoz két, a [2000,2025] intervallumba eső értéket úgy, hogy mindkettő esetén f(2022,x) értéke 2022 legyen.`},
"bac2022_01_s2_3":{orig:`Variabilele s și id permit accesul la câte un șir de maximum 50 de caractere, șirul accesat prin id fiind inițial vid, iar cel accesat prin s memorând, în această ordine, separate printr-un spațiu, prenumele și numele unei persoane, fiecare fiind format numai din litere ale alfabetului englez.

Scrieți o secvență de instrucțiuni C/C++ astfel încât, în urma executării acesteia, șirul accesat prin id să memoreze numele persoanei menționate, urmat de 2022. Declarați corespunzător eventualele alte variabile utilizate.

Exemplu: dacă șirul accesat prin variabila s este Ana Popescu, atunci șirul accesat prin variabila id este Popescu2022.`,tr:`Az s és id változó egy-egy, legfeljebb 50 karakteres karakterláncot ér el. Az id által elért karakterlánc kezdetben üres, az s által elért karakterlánc pedig ebben a sorrendben, egy szóközzel elválasztva egy személy keresztnevét és vezetéknevét tárolja; mindkettő kizárólag az angol ábécé betűiből áll.

Írj olyan C++ utasítássorozatot, amelynek végrehajtása után az id által elért karakterlánc a megadott személy vezetéknevét, közvetlenül utána pedig a 2022 szöveget tartalmazza. Az esetlegesen használt további változókat megfelelően deklaráld.

Példa: ha az s változó az Ana Popescu karakterláncot éri el, akkor az id változó által elért karakterlánc Popescu2022 lesz.`},
"bac2022_04_s2_2":{orig:`Un graf neorientat cu 6 noduri, numerotate de la 1 la 6, are muchiile [1,2], [1,3], [1,4], [1,5], [2,3], [2,4], [2,5], [3,5], [4,6], [5,6].

Scrieți mulțimea muchiilor unui subgraf al acestui graf, care să fie complet și să aibă un număr maxim de noduri.`,tr:`Egy 6 csúcsú irányítatlan gráf csúcsait 1-től 6-ig számozzuk, élei pedig: [1,2], [1,3], [1,4], [1,5], [2,3], [2,4], [2,5], [3,5], [4,6], [5,6].

Írd fel a gráf egy olyan részgráfjának élhalmazát, amely teljes gráf, és csúcsainak száma a lehető legnagyobb.`},
"bac2022_04_s2_3":{orig:`Pentru o sală de spectacole se memorează următoarele informații specifice: numărul de locuri disponibile și prețul biletului pentru un loc. Variabilele i și s sunt întregi, iar variabila t memorează informațiile specifice pentru fiecare dintre cele 15 săli de spectacole dintr-un oraș.

struct sala { int nrLocuri; int pret; } t[15];

Scrieți o secvență de instrucțiuni în urma executării căreia variabila s să memoreze suma totală obținută în urma vânzării biletelor pentru un festival de teatru care s-ar desfășura simultan în toate sălile, iar acestea ar fi ocupate complet.`,tr:`Egy előadóteremről a következő adatokat tároljuk: a rendelkezésre álló helyek számát és egy hely jegyárát. Az i és s egész típusú változók, a t pedig egy város mind a 15 előadótermének adatait tárolja.

struct sala { int nrLocuri; int pret; } t[15];

Írj olyan utasítássorozatot, amelynek végrehajtása után az s változó azt a teljes bevételt tárolja, amely egy mind a 15 teremben egyszerre megrendezett színházi fesztivál jegyeladásából származna, ha minden terem teljesen megtelne.`},
"bac2022_05_s2_2":{orig:`Un arbore cu 9 noduri, numerotate de la 1 la 9, are muchiile [1,8], [2,3], [2,5], [2,7], [4,5], [5,6], [5,8], [8,9].

Scrieți două noduri care pot fi alese drept rădăcină, astfel încât nodul 5 să aibă doi „frați”.`,tr:`Egy 9 csúcsú fa csúcsait 1-től 9-ig számozzuk, élei pedig: [1,8], [2,3], [2,5], [2,7], [4,5], [5,6], [5,8], [8,9].

Adj meg két olyan csúcsot, amelyet gyökérnek választva az 5-ös csúcsnak két testvére lesz.`},
"bac2022_05_s2_3":{orig:`Variabila x, declarată alăturat, memorează simultan un an calendaristic și temperatura medie a aerului, măsurată în grade Celsius, înregistrată în București în anul respectiv.

struct meteo { int an, temperatura; } x;

Scrieți o secvență de instrucțiuni în urma executării căreia să se afișeze pe ecran mesajul CALDUROS dacă temperatura menționată a fost strict mai mare decât 11°C, mesajul RACOROS dacă temperatura menționată a fost strict mai mică decât 10°C, sau mesajul NORMAL în orice alt caz.`,tr:`A mellékelt deklarációban az x változó egyszerre tárol egy naptári évet és az adott évben Bukarestben mért, Celsius-fokban megadott évi átlaghőmérsékletet.

struct meteo { int an, temperatura; } x;

Írj olyan utasítássorozatot, amely CALDUROS üzenetet ír ki, ha a megadott hőmérséklet szigorúan nagyobb 11°C-nál; RACOROS üzenetet, ha szigorúan kisebb 10°C-nál; minden más esetben pedig NORMAL üzenetet.`},
"bac2022_simulare_s2_2":{orig:`Într-un arbore cu rădăcină un nod se află pe nivelul x dacă lanțul elementar care are o extremitate în nodul respectiv și cealaltă extremitate în rădăcina arborelui are lungimea x. Pe nivelul 0 se află un singur nod (rădăcina).

Un arbore cu rădăcină are 10 noduri și este reprezentat prin vectorul de „tați” (10,5,5,10,0,10,9,2,5,2).

Enumerați trei dintre frunzele situate în arbore pe niveluri impare.`,tr:`Egy gyökeres fában egy csúcs az x. szinten található, ha a csúcs és a fa gyökere közötti egyszerű út hossza x. A 0. szinten egyetlen csúcs, a gyökér található.

Egy gyökeres fa 10 csúcsból áll, és a (10,5,5,10,0,10,9,2,5,2) szülővektorral adjuk meg.

Sorolj fel három olyan levelet, amely a fában páratlan sorszámú szinten található.`},
"bac2022_simulare_s2_3":{orig:`Într-o seră se folosesc vase pătrate, care conțin câte o singură floare (lalea, frezie sau narcisă). Vasele sunt așezate pe trei rânduri și sunt aliniate ca în exemplu. Patru flori de același tip formează un romb dacă vasele în care se află sunt dispuse în jurul unui alt vas, cu care fiecare are în comun câte o latură.

Variabilele j și ok sunt întregi, iar variabila a este un tablou bidimensional cu 3 linii și 15 coloane, cu elemente de tip char, în care fiecare linie, în ordine, memorează succesiunea de flori aflate pe un rând al serei, notându-se cu L lalelele, cu F freziile și cu N narcisele. Fiecare linie a tabloului corespunde, în ordine, unui rând de vase din seră. Liniile și coloanele sunt numerotate începând de la 0.

Scrieți secvența C/C++ de mai jos, înlocuind punctele de suspensie astfel încât, în urma executării secvenței obținute, variabila ok să aibă valoarea 1 dacă florile formează cel puțin un romb, sau valoarea 0 în caz contrar.

Exemplu: în urma executării secvenței pentru tabloul de mai jos, ok=1 (sunt evidențiate 4 romburi).

L L L N L F F F N F N F N F F
N L L L N L L F F F F N F N F
F N L F L N F L F F N L F F N

ok=........;
for(j=.....;j<.....;j++)
    ..................`,tr:`Egy üvegházban négyzet alakú edényeket használnak, amelyek mindegyike egyetlen virágot tartalmaz: tulipánt, fréziát vagy nárciszt. Az edények három sorban, a példának megfelelően egymáshoz igazítva helyezkednek el. Négy azonos fajtájú virág rombuszt alkot, ha az őket tartalmazó edények egy másik edény körül helyezkednek el, és mindegyiküknek közös oldala van ezzel a középső edénnyel.

A j és ok egész típusú változók, az a pedig egy 3 soros és 15 oszlopos, char elemeket tartalmazó kétdimenziós tömb. A tömb sorai sorrendben az üvegház egy-egy edénysorában található virágokat tárolják: L jelöli a tulipánt, F a fréziát, N a nárciszt. A tömb minden sora sorrendben az üvegház egy-egy edénysorának felel meg. A sorokat és oszlopokat 0-tól indexeljük.

Egészítsd ki az alábbi C++ utasítássorozat pontozott részeit úgy, hogy a végrehajtás után ok értéke 1 legyen, ha a virágok legalább egy rombuszt alkotnak; ellenkező esetben ok értéke 0 legyen.

Példa: az alábbi tömb esetén az utasítássorozat végrehajtása után ok=1; a tömbben négy rombusz található.

L L L N L F F F N F N F N F F
N L L L N L L F F F F N F N F
F N L F L N F L F F N L F F N

ok=........;
for(j=.....;j<.....;j++)
    ..................`}
};

for(const item of window.BAC_SUBJECT_II || []){
  const full=window.BAC_SUBJECT_II_FULLTEXT[item.paper+"_s2_"+item.no];
  if(full) Object.assign(item,full);
}
