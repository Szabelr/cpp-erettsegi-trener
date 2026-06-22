window.BAC_SUBJECT_II = [
  {paper:"bac2026_04",no:2,type:"string",title:"Karakterlánc-műveletek eredménye",orig:`Variabilele s și t permit memorarea câte unui șir de maximum 20 de caractere. Scrieți valorile afișate în urma executării secvenței C/C++ alăturate.

strcpy(s,"anatoliana"); strcpy(t,"ana");
cout<<strlen(s)<<' ';
if(strstr(s,t)==s) cout<<"DA "; else cout<<"NU ";
if(strcmp(strstr(s+1,t),t)==0) cout<<"DA"; else cout<<"NU";`,tr:`Az s és t változó legfeljebb 20 karakteres karakterláncokat tárolhat. Írd le, mit jelenít meg az alábbi C++ kódrészlet.

strcpy(s,"anatoliana"); strcpy(t,"ana");
cout<<strlen(s)<<' ';
if(strstr(s,t)==s) cout<<"DA "; else cout<<"NU ";
if(strcmp(strstr(s+1,t),t)==0) cout<<"DA"; else cout<<"NU";`,answer:"10 DA DA",solution:"10 DA DA",hints:["Az anatoliana hossza 10.","A második ana előfordulás a karakterlánc végéig tart."]},
  {paper:"bac2026_04",no:3,type:"struct",title:"Csillagvizsgáló adatainak struktúrája",orig:`Variabila s memorează numărul de stele observate și, pentru fiecare stea, magnitudinea aparentă și distanța în ani-lumină față de Pământ. Definiți o structură cu eticheta observator și declarați variabila s, astfel încât expresiile s.numar, s.stea[0].magnitudine și s.stea[0].distanta să fie corecte.`,tr:`Az s változó egy csillagvizsgáló adatait tárolja: a megfigyelt csillagok számát, valamint minden csillag látszólagos fényességét és a Földtől mért, fényévben megadott távolságát.

Definiálj observator nevű struktúrát, és deklaráld az s változót úgy, hogy az s.numar, s.stea[0].magnitudine és s.stea[0].distanta kifejezések helyesek legyenek.`,responseKind:"code",manualCheck:true,solution:`struct observator {
    int numar;
    struct {
        double magnitudine;
        int distanta;
    } stea[200];
} s;`,hints:["A stea mező struktúrákból álló tömb.","A magnitudine valós, a másik két adat egész típusú."]},
  {paper:"bac2026_model",no:2,type:"tree",title:"Gyökér választása egy fában",orig:`Un arbore cu 9 noduri are muchiile [1,2], [2,8], [2,9], [3,6], [4,6], [5,8], [6,8], [7,8]. Scrieți două noduri care pot fi alese drept rădăcină, astfel încât nodul 8 să aibă doi „frați”.`,tr:`Egy 9 csúcsú fa élei: [1,2], [2,8], [2,9], [3,6], [4,6], [5,8], [6,8], [7,8].

Adj meg két olyan csúcsot, amelyet gyökérnek választva a 8-as csúcsnak pontosan két testvére lesz.`,answer:"2 6",answers:["2 6","6 2","2, 6","6, 2"],solution:"A megfelelő gyökerek: 2 és 6.",hints:["A testvérek szülője közös.","Vizsgáld meg külön, amikor a 8 szülője a 2-es, illetve a 6-os csúcs."]},
  {paper:"bac2026_model",no:3,type:"string",title:"Telefonszám helyi formátumban",orig:`tI conține un număr de telefon în format internațional, pN un prefix național sau șirul vid, iar tL este inițial vid. Scrieți o secvență C/C++ care elimină codul de țară dintre paranteze și construiește în tL numărul local.`,tr:`A tI nemzetközi formátumú telefonszámot tartalmaz, amelyben az országkód zárójelek között áll. A pN a belföldi előhívót tartalmazza, vagy üres, a tL pedig kezdetben üres.

Írj C++ utasítássorozatot, amely a tL-ben előállítja a helyi formátumú számot: a zárójeles országkód helyére a pN tartalma kerüljön.`,responseKind:"code",manualCheck:true,solution:`char *p = strchr(tI, ')');
strcpy(tL, pN);
strcat(tL, p + 1);`,hints:["A strchr segítségével keresd meg a záró zárójelet.","Másold a prefixet tL-be, majd fűzd hozzá a zárójel utáni részt."]},
  {paper:"bac2026_simulare",no:2,type:"graph",title:"Kétkomponensű körmentes gráf",orig:`Un graf neorientat, fără cicluri, are 26 de muchii și două componente conexe. Pentru fiecare componentă scrieți un exemplu de număr de noduri, respectiv de număr de muchii.`,tr:`Egy irányítatlan, körmentes gráfnak 26 éle és két összefüggő komponense van.

Mindkét komponenshez adj meg egy lehetséges csúcsszámot és a hozzá tartozó élszámot.`,manualCheck:true,solution:"Egy lehetséges válasz: 10 csúcs és 9 él; 18 csúcs és 17 él.",hints:["Minden összefüggő, körmentes komponens fa.","Egy n csúcsú fának n-1 éle van."]},
  {paper:"bac2026_simulare",no:3,type:"struct",title:"Vizsgatermek adatainak struktúrája",orig:`Variabila s memorează pentru fiecare dintre cele 10 săli numărul de locuri și durata examenului. Definiți structura sala și declarați s astfel încât s[0].nrLocuri și s[0].durata să fie expresii întregi.`,tr:`Az s változó egy vizsgaközpont mind a 10 terméhez eltárolja a férőhelyek számát és a vizsga órákban kifejezett időtartamát.

Definiálj sala nevű struktúrát, és deklaráld az s változót úgy, hogy az s[0].nrLocuri és s[0].durata kifejezések egész értékűek legyenek.`,responseKind:"code",manualCheck:true,solution:`struct sala {
    int nrLocuri;
    int durata;
};
sala s[10];`,hints:["Mindkét mező egész típusú.","Az s tíz sala típusú elemből álló tömb."]},
  {paper:"bac2025_01",no:2,type:"graph",title:"Euler-körrel rendelkező részgráf",orig:`Un graf neorientat cu 6 noduri este dat prin listele de adiacență. Scrieți mulțimea nodurilor și mulțimea muchiilor unui subgraf fără noduri izolate, care să fie graf eulerian.`,tr:`Egy 6 csúcsú irányítatlan gráf szomszédsági listái:

1: 2,3,4,6; 2: 1,3,5; 3: 1,2,5; 4: 1,5,6; 5: 2,3,4,6; 6: 1,4,5.

Adj meg egy izolált csúcs nélküli, Euler-gráfot alkotó részgráfot a csúcs- és élhalmazával.`,manualCheck:true,solution:"Egy lehetséges válasz: V={1,2,3}, E={[1,2],[2,3],[1,3]}.",hints:["Egy összefüggő gráf akkor Euler-gráf, ha minden csúcsának páros a foka.","Keress háromszöget."]},
  {paper:"bac2025_01",no:3,type:"struct",title:"Sütemény adatainak struktúrája",orig:`Variabila p memorează codul unei prăjituri, prețul și trei informații naturale: tipul glazurii, tipul cremei principale și numărul de blaturi. Definiți structura prajitura și declarați p.`,tr:`A p változó egy sütemény kétjegyű kódját, valós árát és három természetes számot tárol: a máz típusát, a fő krém típusát és a tésztalapok számát.

Definiálj prajitura nevű struktúrát, és deklaráld a p változót úgy, hogy a p.cod, p.pret és p.informatii[0] kifejezések helyesek legyenek.`,responseKind:"code",manualCheck:true,solution:`struct prajitura {
    int cod;
    double pret;
    int informatii[3];
} p;`,hints:["Az informatii három egészből álló tömb.","A pret mező valós számot tárol."]},
  {paper:"bac2025_04",no:2,type:"recursion",title:"Rekurzív függvény értékei",orig:`int f(int x,int y){ if(x*5>y/5) return x; return f(x*5,y/5); } Scrieți valorile f(3,9) și f(1,1000).`,tr:`Adott az alábbi alprogram:

int f(int x,int y) {
    if(x*5 > y/5) return x;
    return f(x*5, y/5);
}

Írd le az f(3,9), majd az f(1,1000) értékét.`,answer:"3 25",answers:["3 25","3, 25","3\n25"],solution:"f(3,9)=3, f(1,1000)=25.",hints:["Az egész osztás lefelé kerekít.","A második hívás állapotai: (1,1000), (5,200), (25,40)."]},
  {paper:"bac2025_04",no:3,type:"struct",title:"Ékszer és nemesfém struktúrája",orig:`Variabila b memorează greutatea unei bijuterii și metalul prețios: denumirea și prețul unui gram. Definiți structura bijuterie și declarați b.`,tr:`A b változó egy ékszer tömegét, valamint a nemesfém adatait tárolja: a fém legfeljebb 30 karakteres nevét és grammonkénti árát.

Definiálj bijuterie nevű struktúrát, és deklaráld a b változót úgy, hogy a b.metal.denumire és b.greutate*b.metal.pret kifejezések helyesek legyenek.`,responseKind:"code",manualCheck:true,solution:`struct bijuterie {
    int greutate;
    struct { char denumire[31]; int pret; } metal;
} b;`,hints:["A metal egy beágyazott struktúra.","A névhez 31 elemű char tömb kell."]},
  {paper:"bac2025_06",no:2,type:"tree",title:"Új gyökér azonos testvérekkel",orig:`Un arbore cu 8 noduri este reprezentat prin vectorul de tați (3,0,2,5,2,5,1,5). Enumerați două noduri, diferite de rădăcina curentă, care pot fi alese drept rădăcină astfel încât nodul 4 să aibă aceiași frați.`,tr:`Egy 8 csúcsú fát a következő szülővektor ad meg: (3,0,2,5,2,5,1,5).

Adj meg két, a jelenlegi gyökértől különböző csúcsot, amelyet új gyökérnek választva a 4-es csúcs testvérei változatlanok maradnak.`,answer:"1 3",answers:["1 3","3 1","1 7","7 1","3 7","7 3"],solution:"A lehetséges új gyökerek: 1, 3 és 7. Ezek közül bármelyik kettő helyes.",hints:["A 4-es szülője maradjon az 5-ös.","Az új gyökér az 5-ösből a 2-es felé induló ágban lehet."]},
  {paper:"bac2025_06",no:3,type:"struct",title:"Négyzet felismerése koordinátákból",orig:`d memorează în A și B colțurile stânga-sus și dreapta-jos ale unui dreptunghi cu laturile paralele cu axele. Scrieți o secvență C/C++ care afișează DA dacă este pătrat și NU în caz contrar.`,tr:`A d változó A és B mezője egy tengelyekkel párhuzamos oldalú téglalap bal felső, illetve jobb alsó csúcsának koordinátáit tárolja.

Írj C++ utasítássorozatot, amely DA-t ír ki, ha a téglalap négyzet, különben NU-t.`,responseKind:"code",manualCheck:true,solution:`if (d.B.x-d.A.x == d.A.y-d.B.y)
    cout << "DA";
else
    cout << "NU";`,hints:["Számítsd ki a szélességet és a magasságot.","Négyzetnél a két érték egyenlő."]},
  {paper:"bac2025_07",no:2,type:"recursion",title:"Rekurzív kivonás eredménye",orig:`int f(int x){ if(x<=4) return x; else return x-f(x-2); } Scrieți valoarea f(2), respectiv f(17).`,tr:`Adott az alábbi alprogram:

int f(int x) {
    if(x<=4) return x;
    return x-f(x-2);
}

Írd le az f(2), majd az f(17) értékét.`,answer:"2 8",answers:["2 8","2, 8","2\n8"],solution:"f(2)=2, f(17)=8.",hints:["f(2) közvetlenül az alapesetből adódik.","Írd fel az egymásba ágyazott hívásokat."]},
  {paper:"bac2025_07",no:3,type:"string",title:"strcpy és strstr követése",orig:`Scrieți șirul s1 și valoarea lui n după secvența: strcpy(s1,"parcarea"); strcpy(s2,strstr(s1,"car")); n=strlen(s2); strcpy(s1+n-2,s2+n-2);`,tr:`Írd le az s1 karakterlánc tartalmát és n értékét az alábbi utasítások végrehajtása után:

strcpy(s1,"parcarea");
strcpy(s2,strstr(s1,"car"));
n=strlen(s2);
strcpy(s1+n-2,s2+n-2);`,answer:"parea 5",answers:["parea 5","parea\n5"],solution:"s1 tartalma parea, n értéke 5.",hints:["A strstr a carea részre mutat.","Az utolsó strcpy az ea szöveget másolja be."]},
  {paper:"bac2025_model",no:2,type:"backtracking",title:"Következő backtracking-megoldások",orig:`Prin backtracking se generează numere cu cifre distincte, având suma cifrelor 6. Primele soluții sunt 1023, 1032, 105 și 1203. Scrieți a cincea și a șasea soluție.`,tr:`Backtrackinggel előállítjuk azokat a különböző számjegyekből álló számokat, amelyek számjegyeinek összege 6. Az első négy megoldás: 1023, 1032, 105, 1203.

Írd le az ötödik és a hatodik megoldást.`,answer:"1230 123",answers:["1230 123","1230, 123","1230\n123"],solution:"Az ötödik megoldás 1230, a hatodik 123.",hints:["A számjegyeket növekvő sorrendben próbálja a generátor.","Folytasd a 12 kezdetű részfát."]},
  {paper:"bac2025_model",no:3,type:"struct",title:"Veterán autó adatainak struktúrája",orig:`Variabila m memorează anul fabricației unei mașini și data ultimei prezentări la o expoziție: ziua și luna. Definiți structura epoca și declarați m.`,tr:`Az m változó egy veterán autó gyártási évét és az adott évi legutóbbi kiállítás dátumát tárolja: a napot és a hónap legfeljebb 15 karakteres nevét.

Definiálj epoca nevű struktúrát, és deklaráld az m változót úgy, hogy az m.anFabricatie, m.expo.zi és m.expo.luna kifejezések helyesek legyenek.`,responseKind:"code",manualCheck:true,solution:`struct epoca {
    int anFabricatie;
    struct { int zi; char luna[16]; } expo;
} m;`,hints:["Az expo egy beágyazott struktúra.","A hónapnévhez 16 elemű char tömb kell."]},
  {paper:"bac2025_simulare",no:2,type:"backtracking",title:"Úszófelszerelések következő csoportjai",orig:`Prin backtracking se generează grupe de accesorii distincte pentru înot, cu preț total 200 de lei. După primele trei soluții date, scrieți a patra și a cincea soluție.`,tr:`Backtrackinggel különböző úszófelszerelésekből pontosan 200 lej összértékű csoportokat állítunk elő. A rendezett készlet árai: úszósapka 20, orrcsipesz 10, úszóruha 50, füldugó 20, uszony 150, úszószemüveg 50, vízi cipő 100, úszódeszka 150.

Add meg a negyedik és ötödik megoldást.`,manualCheck:true,solution:"4. (úszósapka, orrcsipesz, füldugó, úszódeszka)\n5. (úszóruha, uszony)",hints:["A felszereléseket a megadott sorrendben vizsgálja az algoritmus.","A negyedik megoldás árai: 20+10+20+150."]},
  {paper:"bac2025_simulare",no:3,type:"struct",title:"IT-szakemberek adatainak struktúrája",orig:`s memorează datele celor 30 de specialiști IT: CNP-ul, anul nașterii și anul angajării. Definiți structura specialist și declarați s.`,tr:`Az s változó egy vállalat 30 IT-szakemberének személyes adatait és alkalmazási évét tárolja. A személyes adatok: a 13 számjegyes személyi szám (CNP) és a születési év.

Definiálj specialist nevű struktúrát, és deklaráld az s változót úgy, hogy az s[5].personal.CNP, s[5].personal.anNastere és s[5].anAngajare kifejezések helyesek legyenek.`,responseKind:"code",manualCheck:true,solution:`struct specialist {
    struct { char CNP[14]; int anNastere; } personal;
    int anAngajare;
};
specialist s[30];`,hints:["A personal beágyazott struktúra.","A CNP tárolásához 14 elemű char tömb kell."]},
  {paper:"bac2024_03",no:2,type:"tree",title:"Leghosszabb út a gyökértől",orig:`Un arbore cu 8 noduri este reprezentat prin vectorul de „tați” (3,0,2,5,2,5,1,5). Enumerați, în ordinea parcurgerii, nodurile celui mai lung lanț elementar care are extremitatea inițială în rădăcină.`,tr:`Egy 8 csúcsú fát a (3,0,2,5,2,5,1,5) szülővektor ad meg.

Sorold fel bejárási sorrendben annak a leghosszabb egyszerű útnak a csúcsait, amely a gyökérből indul.`,answer:"2 3 1 7",answers:["2 3 1 7","2,3,1,7","2, 3, 1, 7"],solution:"A leghosszabb út: 2, 3, 1, 7.",hints:["A 0 szülőérték jelöli a gyökeret.","Rajzold fel a szülő-gyermek kapcsolatokat, majd keresd a legmélyebb levelet."]},
  {paper:"bac2024_03",no:3,type:"matrix",title:"Szimmetrikus mintázat kitöltése",orig:`Tabloul a are 9 linii și 9 coloane, inițial toate elementele fiind 0. Completați corpul celor două bucle folosind cel mult patru instrucțiuni de atribuire, astfel încât să se obțină matricea indicată, cu valori 4 în cele două colțuri opuse și 2 în rest.`,tr:`Az a egy 9×9-es, 0-tól indexelt egész mátrix, kezdetben minden eleme 0. Egészítsd ki az alábbi ciklusokat legfeljebb négy értékadó utasítással úgy, hogy a bal felső és jobb alsó sarok felé növekvő háromszögek elemei 4-ek, minden más elem 2 legyen.

for(i=0;i<9;i++)
    for(j=0;j<9;j++)
        ...`,responseKind:"code",manualCheck:true,solution:`if (i+j<=3 || i+j>=13)
    a[i][j]=4;
else
    a[i][j]=2;`,hints:["Az azonos mellékátlón álló elemekre i+j állandó.","A két 4-es tartomány feltétele i+j<=3, illetve i+j>=13."]},
  {paper:"bac2024_04",no:2,type:"graph",title:"Összefüggő körmentes részgráf",orig:`Graful neorientat are nodurile 1..6 și muchiile [1,2], [2,3], [2,4], [2,5], [4,5], [4,6], [5,6]. Scrieți listele de adiacență ale unui graf parțial care să fie conex și fără cicluri.`,tr:`Egy irányítatlan gráf csúcsai 1-től 6-ig számozottak, élei: [1,2], [2,3], [2,4], [2,5], [4,5], [4,6], [5,6].

Írd fel egy olyan feszítő részgráfjának szomszédsági listáit, amely összefüggő és körmentes.`,manualCheck:true,solution:"Egy lehetséges megoldás: 1:2; 2:1,3,4; 3:2; 4:2,5,6; 5:4; 6:4.",hints:["Hat csúcsú fához öt él szükséges.","Válassz úgy éleket, hogy minden csúcs elérhető legyen, de kör ne keletkezzen."]},
  {paper:"bac2024_04",no:3,type:"string",title:"Kétbetűs vegyes szó keresése",orig:`Se citesc 10 cuvinte cu litere mici. Completați secvența astfel încât c să fie 1 dacă există cel puțin un cuvânt de două litere care conține o vocală și o consoană, sau 0 altfel.`,tr:`A program 10, kis angol betűkből álló szót olvas be. Egészítsd ki a kódrészletet úgy, hogy c értéke 1 legyen, ha van köztük olyan kétbetűs szó, amely egy magánhangzót és egy mássalhangzót tartalmaz; különben c legyen 0. A magánhangzók: a, e, i, o, u.

c=...;
for(i=1;i<=10;i++) {
    cin>>s;
    ...
}`,responseKind:"code",manualCheck:true,solution:`c=0;
for(i=1;i<=10;i++) {
    cin>>s;
    if(strlen(s)==2 &&
       ((strchr("aeiou",s[0])!=NULL) != (strchr("aeiou",s[1])!=NULL)))
        c=1;
}`,hints:["Először ellenőrizd, hogy a szó hossza pontosan 2.","A két karakter közül pontosan az egyik legyen magánhangzó."]},
  {paper:"bac2024_08",no:2,type:"backtracking",title:"Virágcsokrok szomszédos megoldásai",orig:`Prin backtracking se generează buchete din trei flori distincte din mulțimea ordonată {trandafir, crin, gerbera, iris, eustoma, orhidee, zambilă}; crinul nu poate fi împreună cu eustoma sau zambila. Scrieți soluțiile generate imediat înainte și după (crin, gerbera, orhidee).`,tr:`Backtrackinggel három különböző virágból álló csokrokat állítunk elő a következő sorrendű halmazból: {rózsa, liliom, gerbera, írisz, lizianthus, orchidea, jácint}. A liliom nem kerülhet egy csokorba lizianthusszal vagy jácinttal.

Írd le a (liliom, gerbera, orchidea) csokor előtt közvetlenül, majd utána közvetlenül generált megoldást.`,manualCheck:true,solution:"Előtte: (liliom, gerbera, írisz)\nUtána: (liliom, írisz, orchidea)",hints:["Tartsd meg a virágok megadott sorrendjét.","Csak a liliom-lizianthus és liliom-jácint párosítás tiltott."]},
  {paper:"bac2024_08",no:3,type:"struct",title:"Zenei terc felismerése",orig:`m memorează două note în notație engleză, în ordinea gamei. Scrieți o secvență C/C++ care afișează TERTA dacă între cele două note există exact o altă notă în gamă, sau NU în caz contrar.`,tr:`Az m struktúra nota1 és nota2 mezője két hang angol jelölését tárolja a skálán elfoglalt sorrendjükben. Az angol jelölésben C=do, D=re, E=mi, F=fa, G=sol, A=la, B=si.

Írj C++ utasítássorozatot, amely TERTA szöveget ír ki, ha a két hang tercet alkot, vagyis pontosan egy hang van közöttük; különben NU-t.`,responseKind:"code",manualCheck:true,solution:`if ((m.nota1<='E' && m.nota2==m.nota1+2) ||
    (m.nota1>='F' && m.nota2==m.nota1-5))
    cout<<"TERTA";
else
    cout<<"NU";`,hints:["C, D és E esetén az angol betűk között 2 a különbség.","F és G után a jelölés A, illetve B betűre fordul át."]},
  {paper:"bac2024_model",no:2,type:"struct",title:"Telefon adatainak struktúrája",orig:`Variabila t memorează producătorul unui telefon, frecvența procesorului și dimensiunile: lățime, grosime, lungime. Definiți structura telefon și declarați t astfel încât t.producator, t.dimensiune[0] și t.frecventa să fie corecte.`,tr:`A t változó egy telefon gyártóját jelölő nagybetűt, a processzor természetes számként megadott frekvenciáját és három valós méretét tárolja: szélesség, vastagság, hosszúság.

Definiálj telefon nevű struktúrát, és deklaráld t-t úgy, hogy a t.producator, t.dimensiune[0] és t.frecventa kifejezések helyesek legyenek.`,responseKind:"code",manualCheck:true,solution:`struct telefon {
    char producator;
    int frecventa;
    double dimensiune[3];
} t;`,hints:["A három méret azonos típusú tömbben tárolható.","A gyártó egyetlen karakter."]},
  {paper:"bac2024_model",no:3,type:"matrix",title:"Mátrixoszlopok indexeinek kiírása",orig:`a este un tablou cu 4 linii și 24 de coloane. Fără alte variabile decât i, scrieți o secvență care afișează indicii coloanelor pentru care primul și ultimul element au valoarea 2024.`,tr:`Az a egy 4 soros és 24 oszlopos, 0-tól indexelt egész mátrix, i pedig egész változó. Más változó használata nélkül írj C++ utasítássorozatot, amely szóközzel elválasztva kiírja azoknak az oszlopoknak az indexét, amelyek első és utolsó eleme egyaránt 2024.`,responseKind:"code",manualCheck:true,solution:`for(i=0;i<24;i++)
    if(a[0][i]==2024 && a[3][i]==2024)
        cout<<i<<' ';`,hints:["Az első sor indexe 0, az utolsóé 3.","Oszloponként egyszerre ellenőrizd a két elemet."]},
  {paper:"bac2024_simulare",no:2,type:"tree",title:"Egyetlen közvetlen leszármazott",orig:`Un arbore cu 10 noduri este reprezentat prin vectorul de tați (8,1,4,5,0,9,4,5,4,3). Enumerați toate nodurile care au un singur descendent direct.`,tr:`Egy 10 csúcsú gyökeres fát a (8,1,4,5,0,9,4,5,4,3) szülővektor ad meg.

Sorold fel az összes olyan csúcsot, amelynek pontosan egy közvetlen leszármazottja, vagyis gyermeke van.`,answer:"1 3 8 9",answers:["1 3 8 9","1,3,8,9","1, 3, 8, 9"],solution:"A megfelelő csúcsok: 1, 3, 8 és 9.",hints:["Minden szülővektor-érték azt mutatja, melyik csúcs gyermeke az adott index.","Számold meg, hányszor fordul elő minden csúcsszám a vektorban."]},
  {paper:"bac2024_simulare",no:3,type:"matrix",title:"Alsó háromszög páros értékekkel",orig:`a este un tablou 5×5, inițial cu toate elementele 1. Completați cele două bucle cu cel mult patru atribuiri pentru a obține matricea indicată: pe poziția (i,j) se află dublul indicelui minim.`,tr:`Az a egy 5×5-ös, 0-tól indexelt mátrix, kezdetben minden eleme 1. Egészítsd ki az alábbi ciklusokat legfeljebb négy értékadó utasítással úgy, hogy az eredmény sorai a következők legyenek:

0 0 0 0 0
0 2 2 2 2
0 2 4 4 4
0 2 4 6 6
0 2 4 6 8`,responseKind:"code",manualCheck:true,solution:`for(i=0;i<5;i++)
    for(j=0;j<5;j++)
        if(i<j) a[i][j]=2*i;
        else a[i][j]=2*j;`,hints:["Egy elem értéke az i és j közül a kisebb kétszerese.","A feltétel két szimmetrikus esetet választ szét."]},
  {paper:"bac2023_05",no:2,type:"backtracking",title:"Vízkeverékek szomszédos megoldásai",orig:`Prin backtracking se generează amestecuri din sursele {lac, mare, ocean, ploaie, râu}, cu o sursă de apă sărată și una sau două surse de apă dulce. Scrieți soluția imediat anterioară și cea imediat următoare soluției (ocean, ploaie).`,tr:`Backtrackinggel vízkeverékeket állítunk elő a {tó, tenger, óceán, eső, folyó} rendezett halmazból. Egy keverék pontosan egy sós vizű forrást és egy vagy két édesvizű forrást tartalmaz. A tenger és az óceán sós, a többi forrás édesvizű.

Írd le az (óceán, eső) megoldás előtt közvetlenül, majd utána közvetlenül generált megoldást.`,manualCheck:true,solution:"Előtte: (tenger, folyó)\nUtána: (óceán, eső, folyó)",hints:["Tartsd meg a források megadott sorrendjét.","Minden megoldásban egyetlen sós vizű forrás szerepel."]},
  {paper:"bac2023_05",no:3,type:"struct",title:"Tulipánkészlet struktúrája",orig:`f memorează pentru 10 soiuri de lalele denumirea și stocul: numărul de fire și prețul unui fir. Definiți structura lalea și declarați f astfel încât f[0].denumire și f[0].stoc.nrFire*f[0].stoc.pretFir să fie corecte.`,tr:`Az f változó egy virágbolt 10 tulipánfajtájának adatait tárolja: a fajta legfeljebb 20 karakteres nevét, a készleten lévő szálak számát és egy szál árát.

Definiálj lalea nevű struktúrát, és deklaráld f-et úgy, hogy az f[0].denumire és f[0].stoc.nrFire*f[0].stoc.pretFir kifejezések helyesek legyenek.`,responseKind:"code",manualCheck:true,solution:`struct lalea {
    char denumire[21];
    struct { int nrFire; int pretFir; } stoc;
};
lalea f[10];`,hints:["A stoc beágyazott struktúra.","A névhez 21 elemű char tömb szükséges."]},
  {paper:"bac2023_06",no:2,type:"tree",title:"Egy csúcs összes leszármazottja",orig:`Un arbore cu 8 noduri este reprezentat prin vectorul de „tați” (0,1,1,2,2,4,5,1). Enumerați toți descendenții nodului 2.`,tr:`Egy 8 csúcsú gyökeres fát a (0,1,1,2,2,4,5,1) szülővektor ad meg.

Sorold fel a 2-es csúcs összes közvetlen és közvetett leszármazottját.`,answer:"4 5 6 7",answers:["4 5 6 7","4,5,6,7","4, 5, 6, 7"],solution:"A 2-es csúcs leszármazottai: 4, 5, 6 és 7.",hints:["A 4-es és 5-ös közvetlen gyermek.","A 6-os a 4-es, a 7-es az 5-ös leszármazottja."]},
  {paper:"bac2023_06",no:3,type:"string",title:"Speciális prefixek kiírása",orig:`a este prefix al lui b dacă este identic cu b sau b se obține adăugând caractere la dreapta lui a. Completați bucla astfel încât să se afișeze, în ordine descrescătoare a lungimii, prefixele lui s care se termină cu prima literă a lui s.`,tr:`Az a karakterlánc a b prefixe, ha azonos b-vel, vagy ha b az a jobb oldalára írt további karakterekkel állítható elő.

Egészítsd ki a ciklust úgy, hogy csökkenő hosszúság szerint kiírja az s összes olyan prefixét, amely s első betűjére végződik. A prefixeket szóköz válassza el.

for(k=strlen(s)-1;k>=0;k--) {
    ...
}`,responseKind:"code",manualCheck:true,solution:`for(k=strlen(s)-1;k>=0;k--)
    if(s[k]==s[0]) {
        char c=s[k+1];
        s[k+1]='\0';
        cout<<s<<' ';
        s[k+1]=c;
    }`,hints:["A k. karakter után ideiglenesen tegyél lezáró nullát.","Csak akkor írj ki, ha s[k] megegyezik az első karakterrel."]},
  {paper:"bac2023_07",no:2,type:"tree",title:"Minimális szintszámú gyökerek",orig:`Un arbore cu 6 noduri are muchiile [1,2], [2,3], [2,6], [3,4], [3,5]. Scrieți nodurile care pot fi rădăcină astfel încât arborele să aibă un număr minim de niveluri.`,tr:`Egy 6 csúcsú fa élei: [1,2], [2,3], [2,6], [3,4], [3,5].

Add meg azokat a csúcsokat, amelyeket gyökérnek választva a kapott gyökeres fa szintjeinek száma minimális.`,answer:"2 3",answers:["2 3","3 2","2, 3","3, 2"],solution:"A megfelelő gyökerek: 2 és 3.",hints:["A fa középpontját vagy középpontjait keresd.","A leghosszabb út közepe ad minimális magasságot."]},
  {paper:"bac2023_07",no:3,type:"struct",title:"Terméknév első betűjének kiválasztása",orig:`p memorează denumirea și prețul unui produs. Scrieți o secvență prin care a primește prima literă a denumirii dacă prețul este strict mai mic decât 100, sau caracterul * în caz contrar.`,tr:`A p termékstruktúra denumire mezője a megnevezést, pret mezője az árat tárolja. Az a karakter típusú változó.

Írj C++ utasítást, amely a termék nevének első betűjét adja a-nak, ha az ár 100-nál kisebb; egyébként a '*' karaktert.`,responseKind:"code",manualCheck:true,solution:`if(p.pret<100)
    a=p.denumire[0];
else
    a='*';`,hints:["A név első karakterének indexe 0.","Az értékadás feltételes operátorral is megoldható."]},
  {paper:"bac2023_model",no:2,type:"struct",title:"Csapatok eredmény szerinti sorrendje",orig:`c[3] memorează numele și rezultatul a trei echipe, rezultatele fiind distincte. Scrieți o secvență care afișează numele echipelor în ordinea descrescătoare a rezultatelor.`,tr:`A c egy háromelemű tömb. Minden elem egy csapat legfeljebb 49 karakteres nevét és 0 és 100 közötti eredményét tárolja; az eredmények különbözők.

Írj C++ utasítássorozatot, amely a három csapat nevét eredmény szerint csökkenő sorrendben, szóközzel elválasztva írja ki.`,responseKind:"code",manualCheck:true,solution:`for(int i=0;i<2;i++)
    for(int j=i+1;j<3;j++)
        if(c[i].rezultat<c[j].rezultat) {
            echipa aux=c[i]; c[i]=c[j]; c[j]=aux;
        }
for(int i=0;i<3;i++) cout<<c[i].nume<<' ';`,hints:["Három elem egyszerű rendezéssel is sorba állítható.","A teljes struktúraelemeket cseréld fel, ne csak az eredményt."]},
  {paper:"bac2023_model",no:3,type:"string",title:"Karakterlánc-műveletek kimenete",orig:`Scrieți ce se afișează după secvența: strcpy(s1,"plantau fistic"); p=strchr(s1,' ')-s1; strcpy(s2,s1+p+1); strcpy(s1+p-1,s2+2); strcpy(s2+1,s1+2); cout<<p<<s2;`,tr:`Írd le, mit jelenít meg az alábbi C++ kódrészlet:

strcpy(s1,"plantau fistic");
p=strchr(s1,' ')-s1;
strcpy(s2,s1+p+1);
strcpy(s1+p-1,s2+2);
strcpy(s2+1,s1+2);
cout<<p<<s2;`,answer:"7fantastic",solution:"7fantastic",hints:["A szóköz indexe 7.","Kövesd külön az s1 és s2 tartalmát minden strcpy után."]},
  {paper:"bac2023_simulare",no:2,type:"graph",title:"Fa kiegészítése Euler-gráffá",orig:`Un arbore cu 7 noduri este reprezentat prin vectorul de tați (4,1,1,0,7,4,4). Scrieți trei muchii care pot fi adăugate astfel încât graful obținut să fie eulerian.`,tr:`Egy 7 csúcsú fát a (4,1,1,0,7,4,4) szülővektor ad meg.

Adj meg három új élt, amelyek hozzáadásával a gráf Euler-gráffá válik.`,manualCheck:true,solution:"Egy lehetséges válasz: [1,5], [2,6], [3,4].",hints:["Euler-gráfban minden csúcs foka páros.","Párosítsd össze a fa hat páratlan fokú csúcsát olyan élekkel, amelyek még nem szerepelnek."]},
  {paper:"bac2023_simulare",no:3,type:"matrix",title:"Mátrix kitöltése átlók szerint",orig:`a este un tablou 5×5, indexat de la 1, inițial cu zerouri. Completați buclele pentru a obține matricea indicată: 4 3 2 1 0 / 4 3 2 1 1 / 4 3 2 2 2 / 4 3 3 3 3 / 4 4 4 4 4.`,tr:`Az a egy 5×5-ös, 1-től indexelt mátrix, kezdetben minden eleme 0. Egészítsd ki a két ciklust úgy, hogy a következő mátrixot kapjuk:

4 3 2 1 0
4 3 2 1 1
4 3 2 2 2
4 3 3 3 3
4 4 4 4 4`,responseKind:"code",manualCheck:true,solution:`for(i=1;i<=5;i++)
    for(j=1;j<=5;j++)
        if(i+j<=6) a[i][j]=5-j;
        else a[i][j]=i-1;`,hints:["Az érték az i-1 és 5-j közül a nagyobb.","Az i+j=6 átló választja el a két esetet."]},
  {paper:"bac2022_01",no:2,type:"recursion",title:"Rekurzív függvény bemenetei",orig:`int f(int a,int b){ if(a<=b) return a; return f(a-1,b+1); } Scrieți două valori din [2000,2025] pentru x, astfel încât f(2022,x) să aibă valoarea 2022.`,tr:`Adott az alábbi alprogram:

int f(int a,int b) {
    if(a<=b) return a;
    return f(a-1,b+1);
}

Adj meg két, [2000,2025] intervallumbeli x értéket, amelyekre f(2022,x)=2022.`,manualCheck:true,solution:"Bármely két érték megfelelő a következők közül: 2022, 2023, 2024, 2025.",hints:["A függvény az első hívásban akkor adja vissza 2022-t, ha az alapeset azonnal teljesül.","Ehhez 2022<=x szükséges."]},
  {paper:"bac2022_01",no:3,type:"string",title:"Vezetéknév és évszám összefűzése",orig:`s conține prenumele și numele unei persoane, separate prin spațiu, iar id este inițial vid. Scrieți o secvență C/C++ astfel încât id să conțină numele urmat de 2022. Exemplu: Ana Popescu devine Popescu2022.`,tr:`Az s karakterlánc egy személy keresztnevét és vezetéknevét tartalmazza ebben a sorrendben, egy szóközzel elválasztva. Az id kezdetben üres.

Írj C++ utasítássorozatot, amely az id-be a vezetéknevet, közvetlenül utána pedig a 2022 szöveget írja. Például az Ana Popescu bemenetből Popescu2022 legyen.`,responseKind:"code",manualCheck:true,solution:`char *p=strchr(s,' ');
strcpy(id,p+1);
strcat(id,"2022");`,hints:["A strchr segítségével keresd meg a szóközt.","A vezetéknév a szóköz utáni karaktertől kezdődik."]},
  {paper:"bac2022_04",no:2,type:"graph",title:"Legnagyobb teljes részgráf",orig:`Graful are nodurile 1..6 și muchiile [1,2], [1,3], [1,4], [1,5], [2,3], [2,4], [2,5], [3,5], [4,6], [5,6]. Scrieți mulțimea muchiilor unui subgraf complet cu număr maxim de noduri.`,tr:`Egy irányítatlan gráf csúcsai 1-től 6-ig számozottak, élei:

[1,2], [1,3], [1,4], [1,5], [2,3], [2,4], [2,5], [3,5], [4,6], [5,6].

Írd fel egy maximális csúcsszámú teljes részgráf élhalmazát.`,manualCheck:true,solution:"A teljes részgráf csúcsai {1,2,3,5}, élei: [1,2], [1,3], [1,5], [2,3], [2,5], [3,5].",hints:["Teljes gráfban minden kiválasztott csúcspár között van él.","Vizsgáld meg az 1,2,3,5 csúcsokat."]},
  {paper:"bac2022_04",no:3,type:"struct",title:"Színháztermek teljes bevétele",orig:`t[15] memorează pentru fiecare sală nrLocuri și pret. Scrieți o secvență în urma căreia s memorează suma obținută dacă toate cele 15 săli sunt ocupate complet.`,tr:`A t egy 15 elemű tömb, amely minden színházteremhez eltárolja a férőhelyek számát (nrLocuri) és egy jegy árát (pret). Az i és s egész változók.

Írj C++ utasítássorozatot, amely s-ben kiszámítja a teljes bevételt, ha mind a 15 terem minden helyére eladnak egy jegyet.`,responseKind:"code",manualCheck:true,solution:`s=0;
for(i=0;i<15;i++)
    s+=t[i].nrLocuri*t[i].pret;`,hints:["Egy terem bevétele a férőhelyek és a jegyár szorzata.","Az s változót a ciklus előtt nullázd."]},
  {paper:"bac2022_05",no:2,type:"tree",title:"Gyökerek két testvérhez",orig:`Un arbore cu 9 noduri are muchiile [1,8], [2,3], [2,5], [2,7], [4,5], [5,6], [5,8], [8,9]. Scrieți două noduri care pot fi rădăcină astfel încât nodul 5 să aibă doi frați.`,tr:`Egy 9 csúcsú fa élei: [1,8], [2,3], [2,5], [2,7], [4,5], [5,6], [5,8], [8,9].

Adj meg két olyan csúcsot, amelyet gyökérnek választva az 5-ös csúcsnak pontosan két testvére lesz.`,answer:"2 8",answers:["2 8","8 2","2, 8","8, 2"],solution:"A megfelelő gyökerek: 2 és 8.",hints:["Az 5-ös szülője a 2-es vagy a 8-as lehet.","A szülő többi gyermeke lesz az 5-ös testvére."]},
  {paper:"bac2022_05",no:3,type:"struct",title:"Hőmérséklet minősítése",orig:`x memorează anul și temperatura medie. Scrieți o secvență care afișează CALDUROS dacă temperatura este mai mare decât 11, RACOROS dacă este mai mică decât 10, sau NORMAL în celelalte cazuri.`,tr:`Az x struktúra an mezője egy évet, temperatura mezője pedig az adott év bukaresti átlaghőmérsékletét tárolja Celsius-fokban.

Írj C++ utasítássorozatot, amely CALDUROS szöveget ír ki, ha a hőmérséklet 11-nél nagyobb; RACOROS-t, ha 10-nél kisebb; minden más esetben NORMAL-t.`,responseKind:"code",manualCheck:true,solution:`if(x.temperatura>11)
    cout<<"CALDUROS";
else if(x.temperatura<10)
    cout<<"RACOROS";
else
    cout<<"NORMAL";`,hints:["A három eset kölcsönösen kizárja egymást.","A NORMAL eset a [10,11] zárt intervallum."]},
  {paper:"bac2022_simulare",no:2,type:"tree",title:"Páratlan szinten lévő levelek",orig:`Un arbore cu 10 noduri este reprezentat prin vectorul de tați (10,5,5,10,0,10,9,2,5,2). Enumerați trei dintre frunzele situate pe niveluri impare.`,tr:`Egy 10 csúcsú gyökeres fát a (10,5,5,10,0,10,9,2,5,2) szülővektor ad meg. A gyökér a 0. szinten van.

Sorolj fel három olyan levelet, amely páratlan sorszámú szinten helyezkedik el.`,manualCheck:true,solution:"A megfelelő levelek: 1, 3, 4 és 6. Ezek közül bármelyik három elfogadható.",hints:["Először keresd meg a gyökeret és a leveleket.","A szintet a gyökérig vezető út hossza adja."]},
  {paper:"bac2022_simulare",no:3,type:"matrix",title:"Azonos virágokból álló rombusz",orig:`a este un tablou 3×15 cu literele L, F și N. Patru flori egale formează un romb dacă se află deasupra, la stânga, la dreapta și dedesubtul aceluiași vas. Completați secvența astfel încât ok să fie 1 dacă există cel puțin un romb, altfel 0.`,tr:`Az a egy 3×15-ös, 0-tól indexelt char mátrix. Az L tulipánt, az F fréziát, az N nárciszt jelöl. Négy azonos virág rombuszt alkot, ha egy középső edény fölött, alatt, balra és jobbra helyezkednek el.

Egészítsd ki a kódrészletet úgy, hogy ok értéke 1 legyen, ha van legalább egy ilyen rombusz, különben 0.

ok=...;
for(j=...;j<...;j++)
    ...`,responseKind:"code",manualCheck:true,solution:`ok=0;
for(j=1;j<14;j++)
    if(a[0][j]==a[2][j] &&
       a[0][j]==a[1][j-1] &&
       a[0][j]==a[1][j+1])
        ok=1;`,hints:["A rombusz középpontjának oszlopa csak 1 és 13 közé eshet.","Hasonlítsd össze a felső, alsó, bal és jobb oldali karaktert."]}
];
