/* Brottskatalog 2.6 – frågor till Lär dig brotten. Pilot: brottsbalken 8 kap. och knivlagen.
 *
 * Varje fråga: t = typ (typ, grans, straff, vem, atal, stadie, ovrigt), n = nivå 1–3, q = frågan,
 * a = svarsalternativ som [text eller @brotts-id, förklaring]. Det FÖRSTA alternativet är det rätta; appen blandar ordningen.
 * s = källa som visas under förklaringen.
 *
 * Regler för innehållet:
 *  – Rätt svar ska följa direkt av lagtexten, av förarbetena eller av ett avgörande. Inga egna bedömningar i gråzoner.
 *  – Varje felaktigt alternativ faller på ett namngivet rekvisit, och förklaringen säger vilket.
 *  – Ett rättsfall anges bara om domskälen har lästs hos lagen.nu, som återger Domstolsverkets text. Läs högsta instansens
 *    egna domskäl: sidan innehåller också underrätternas domar och föredragandens förslag, som kan ha en annan utgång.
 *    Undantag i piloten, där bara referatrubriken eller ett senare avgörandes återgivning är läst: NJA 1984 s. 315,
 *    NJA 2005 s. 523, NJA 2009 s. 559 och NJA 2019 s. 951.
 *    Förarbeten som är lästa genom ett avgörande anges tillsammans med avgörandet.
 *  – Vid gradindelade brott frågar typexemplen efter utgångspunkten, eftersom en samlad bedömning alltid görs.
 * Frågor om straffskalan skapas ur brottskorten i ovning-26.js. skipAuto = kort där kortets straffskala inte räcker som facit.
 * lawHash låser frågorna mot kortens lagtext: ändras lagtexten på ett kort faller testet tills frågorna är granskade på nytt
 * (kör node scripts/ovning26_hash.mjs efter granskningen). */
(()=>{
const st='@stold',rs='@ringa-stold',gs='@grov-stold',ib='@inbrottsstold',ran='@ran',gr='@grovt-ran',
 tf='@v03-tillgrepp-av-fortskaffningsmedel',gtf='@v03-grovt-tillgrepp-av-fortskaffningsmedel',rtf='@v04-ringa-tillgrepp-av-fortskaffningsmedel',
 ef='@v03-egenmaktigt-forfarande',gef='@v03-grovt-egenmaktigt-forfarande',sj='@v03-sjalvtakt',en='@v03-olovlig-energiavledning',
 kn='@knivbrott',gkn='@grovt-knivbrott',of='@v03-olovligt-forfogande',fy='@v15-yndo-rseelse',be='@bedrageri',up='@v03-utpressning',
 ot='@v03-olaga-tvang',mi='@misshandel',hf='@hemfridsbrott',sk='@skadegorelse',ob='@v15-olovligt-brkande',vb='@vapenbrott';
const sets={};

// ============================== 8 kap. 1 § Stöld ==============================
sets['stold']=[
{t:'typ',n:1,q:'En person tar en olåst cykel värd 6 000 kr utanför en affär och cyklar hem med den för att behålla den. Vilket brott?',a:[
 [st,'Han tar olovligen något som tillhör någon annan, med uppsåt att behålla det, och ägaren förlorar cykelns värde. Det är alla rekvisit för stöld.'],
 [tf,'Tillgrepp av fortskaffningsmedel gäller bara motordrivna fordon, och bara när gärningen inte är stöld. Här finns dessutom uppsåt att behålla cykeln.'],
 [ef,'Egenmäktigt förfarande gäller bara ”i annat fall än som anges i detta kapitel”. Eftersom han har uppsåt att behålla cykeln är det stöld.'],
 [of,'Olovligt förfogande förutsätter att han redan hade cykeln i sin besittning, till exempel som lånad eller hyrd. Här tog han den.']],s:'BrB 8:1, 8:7 och 8:8'},
{t:'typ',n:1,q:'En kund lägger varor för 2 400 kr i sin ryggsäck i en butik och går ut förbi kassorna utan att betala. Vilket brott?',a:[
 [st,'Det är ett butikstillgrepp över värdegränsen 1 500 kr, och inget annat gör brottet grovt. Då är det stöld av normalgraden.'],
 [rs,'Vid butikstillgrepp går gränsen mellan ringa stöld och stöld vid 1 500 kr. 2 400 kr ligger över den.'],
 [be,'Bedrägeri kräver att någon vilseleds till en handling. Här tar kunden varorna själv utan att någon i butiken gör något på grund av en lögn.'],
 [gs,'Inget av det som särskilt ska beaktas för grov stöld finns här: varorna bars inte av någon, inget vapen, ingen systematik och inget betydande värde.']],s:'BrB 8:1–2; NJA 2025 s. 1024'},
{t:'typ',n:2,q:'På en dansrestaurang tar en person 140 kr ur en handväska som ägaren har lämnat vid bordet medan hon dansar. Vilket brott?',a:[
 [st,'HD har slagit fast att ett sådant tillgrepp i regel är stöld även när summan är liten. Den som tar utnyttjar att väskor lämnas utan tillsyn, och intrånget i ägarens integritet är inte obetydligt.'],
 [rs,'Det låga värdet räcker inte. Vid ringa stöld vägs också övriga omständigheter in, och HD bedömde just den här situationen som stöld.'],
 [fy,'Fyndförseelse gäller hittegods. Pengarna låg i ägarens väska och var inte borttappade.'],
 [ef,'Egenmäktigt förfarande gäller tillgrepp utan uppsåt att behålla saken. Här tar personen pengarna för egen del.']],s:'NJA 1995 s. 561'},
{t:'typ',n:2,q:'En man släpps in i en bostad för att hjälpa till att bära ett piano. Medan ägaren är i rummet intill tar han ägarens plånbok ur en jacka i hallen och går. Vilket brott?',a:[
 [st,'HD bedömde detta som stöld av normalgraden. Plånboken var inte i ägarens omedelbara närhet, och att han utnyttjade att han blivit insläppt gjorde inte i sig brottet grovt.'],
 [ib,'Inbrottsstöld kräver intrång i bostaden. Han var insläppt av ägaren.'],
 [gs,'Ägaren var i ett annat rum, så plånboken var inte i hennes omedelbara närhet. HD fann inte heller gärningen särskilt hänsynslös.'],
 [rs,'Tillgreppet skedde i någons hem och avsåg plånbok med kort och kontanter. HD såg gärningen som allvarlig och dömde för stöld.']],s:'NJA 2024 s. 12 (Pianobäraren)'},
{t:'typ',n:3,q:'På ett tåg tar en person en resväska med en dator värd 12 000 kr från bagagehyllan i vagnens ände. Ägaren sitter längre in i vagnen. Vilket brott är utgångspunkten?',a:[
 [st,'Väskan stod inte i ägarens omedelbara närhet, eftersom ägaren hade lämnat den i bagagehyllan i vagnens ände. Förarbetena nämner just det exemplet. Utan annan försvårande omständighet är det stöld.'],
 [gs,'Grov stöld på den grunden kräver att saken bars av ägaren eller fanns i hans eller hennes omedelbara närhet, till exempel vid fötterna. En väska i bagagehyllan i vagnens ände räknas inte dit.'],
 [rs,'Värdet är långt över vad som kan vara ringa.'],
 [ef,'Personen tar väskan för att behålla den. Med tillägnelseuppsåt är det stöld och inte egenmäktigt förfarande.']],s:'Prop. 2016/17:131 s. 92, återgiven i NJA 2024 s. 12 p. 11; jfr NJA 2016 s. 1143 (Bagagestölderna)'},
{t:'ovrigt',n:1,q:'Vilket uppsåt krävs för stöld utöver uppsåt till själva tillgreppet?',a:[
 ['Uppsåt att tillägna sig det tagna','Stöld kräver tillägnelseuppsåt: gärningspersonen ska vilja behålla saken eller förfoga över den som sin egen.'],
 ['Det räcker att vilja använda saken en stund','Den som tar något bara för att använda det tillfälligt saknar tillägnelseuppsåt. Då blir det i stället egenmäktigt förfarande eller, för motorfordon, tillgrepp av fortskaffningsmedel.'],
 ['Grov oaktsamhet räcker','Stöld är ett uppsåtligt brott. Det finns ingen oaktsam stöld.'],
 ['Uppsåt att skada ägaren personligen','Tillgreppet ska innebära ekonomisk skada, men något syfte att skada ägaren krävs inte.']],s:'BrB 8:1 och 1:2'},
{t:'ovrigt',n:2,q:'Vad menas med att tillgreppet ska ”innebära skada” för att vara stöld?',a:[
 ['Ekonomisk skada: det tagna ska ha ett marknadsvärde eller representera ett förmögenhetsvärde','Så har HD beskrivit skaderekvisitet. Saknar det tagna ett sådant värde är tillgreppet inte stöld.'],
 ['Det räcker att ägaren får utgifter för att ersätta saken','HD har sagt att utgifter för den drabbade inte betyder att tillgreppet inneburit skada i lagens mening. Därför var tillgrepp av ett pass inte stöld.'],
 ['Att ägaren blir ledsen eller kränkt','Skadan ska vara ekonomisk. Kränkning kan däremot påverka hur allvarligt brottet är.'],
 ['Att saken blir förstörd','Skada betyder här en förmögenhetsförlust, inte att saken går sönder.']],s:'NJA 2007 s. 345; NJA 1993 s. 480'},
{t:'vem',n:2,q:'En kvinna monterar ner och tar med sig en skylt som hon uppriktigt tror är hennes egen. I själva verket tillhör skylten ett bolag. Kan hon dömas för stöld?',a:[
 ['Nej, uppsåtet måste omfatta att saken tillhör någon annan','Den som tar något som hon tror är sitt eget kan inte dömas för stöld. HD dömde i stället för egenmäktigt förfarande, eftersom hon olovligen hade rubbat bolagets besittning.'],
 ['Ja, det avgörande är vem som faktiskt äger saken','Det objektiva rekvisitet är uppfyllt, men stöld kräver också uppsåt till att saken tillhör någon annan.'],
 ['Ja, om hennes misstag var oförsvarligt','Det finns ingen oaktsam stöld. Ett uppriktigt misstag om äganderätten utesluter uppsåt, oavsett hur det uppkom.'],
 ['Nej, och hon har inte begått något brott alls','Stöld är uteslutet, men hon rubbade olovligen bolagets besittning. HD dömde för egenmäktigt förfarande.']],s:'NJA 1991 s. 117'},
{t:'stadie',n:2,q:'Vilka förstadier till stöld av normalgraden är straffbara?',a:[
 ['Försök och förberedelse','8 kap. 12 § nämner försök och förberedelse till stöld. Stämpling är straffbar bara vid grov stöld, inbrottsstöld, rån och grovt rån.'],
 ['Försök, förberedelse och stämpling','Stämpling till stöld av normalgraden är inte straffbar. Det gäller bara grov stöld, inbrottsstöld, rån och grovt rån.'],
 ['Bara försök','Även förberedelse till stöld är straffbar enligt 8 kap. 12 §.'],
 ['Inga förstadier','Både försök och förberedelse till stöld är straffbara. Det är ringa stöld som saknar straffbara förstadier.']],s:'BrB 8:12'},
{t:'atal',n:2,q:'En man stjäl sin brors klocka. Vad gäller för åtal?',a:[
 ['Åklagaren får väcka åtal bara om brodern har angett brottet eller åtal är påkallat ur allmän synpunkt','Stöld mot syskon och andra närstående omfattas av åtalsbegränsningen i 8 kap. 13 §.'],
 ['Allmänt åtal utan begränsning','Det gäller normalt, men inte när brottet riktas mot till exempel make, förälder, barn, syskon eller sambo.'],
 ['Bara brodern kan väcka åtal','Det är fortfarande åklagaren som åtalar. Begränsningen gäller när åklagaren får göra det.'],
 ['Stöld mellan syskon är straffri','Gärningen är brottslig. Det är bara åtalsrätten som är begränsad.']],s:'BrB 8:13'}
];

// ============================== 8 kap. 2 § Ringa stöld ==============================
sets['ringa-stold']=[
{t:'typ',n:1,q:'En person stoppar en chokladkaka för 25 kr i fickan i en butik och går ut förbi kassan utan att betala. Vilket brott?',a:[
 [rs,'Rekvisiten för stöld är uppfyllda, men värdet är mycket lågt och inget annat talar emot att brottet är ringa.'],
 [st,'Värdet ligger långt under gränsen 1 500 kr för butikstillgrepp, och det finns inga försvårande omständigheter.'],
 [fy,'Fyndförseelse gäller hittegods. Varan stod i butikens hylla.'],
 [be,'Ingen i butiken har vilseletts till någon handling. Personen tar varan själv.']],s:'BrB 8:2'},
{t:'typ',n:2,q:'En kund går på impuls ut ur en butik med varor för 1 400 kr utan att betala. Inga hjälpmedel används. Vilket brott?',a:[
 [rs,'Värdegränsen vid butikstillgrepp är 1 500 kr sedan HD:s avgörande 2025. Vid butikstillgrepp är värdet i allmänhet helt avgörande.'],
 [st,'Det hade varit stöld med den äldre gränsen 1 250 kr. HD höjde gränsen till 1 500 kr år 2025.'],
 [gs,'Ingen av omständigheterna för grov stöld finns här.'],
 [ef,'Kunden tar varorna för att behålla dem. Med tillägnelseuppsåt är det ett stöldbrott.']],s:'NJA 2025 s. 1024 (Ringa stöld-gränsen II); NJA 2019 s. 951; NJA 2006 s. 524'},
{t:'grans',n:3,q:'En person tar under en eftermiddag varor i tre olika butiker i samma köpcentrum, för 400, 500 och 700 kr. Hur bedöms tillgreppen?',a:[
 ['Tre fall av ringa stöld','Vid butikstillgrepp är varje fullbordat tillgrepp i regel ett eget brott, även när butikerna ligger nära varandra. Varje tillgrepp ligger under 1 500 kr.'],
 ['En stöld, eftersom det sammanlagda värdet är 1 600 kr','HD har avvisat att värdena räknas ihop. Varje butik bedöms för sig.'],
 ['En grov stöld, eftersom tillgreppen är systematiska','Tre impulsartade butikstillgrepp under en eftermiddag gör inte varje gärning till grov stöld.'],
 ['Ett fall av ringa stöld','Det är tre brott, ett för varje butik.']],s:'NJA 2006 s. 524 (Tillgreppen i köpcentret)'},
{t:'ovrigt',n:2,q:'Vad är i allmänhet helt avgörande för om ett vanligt butikstillgrepp är ringa stöld eller stöld?',a:[
 ['Varornas värde','Vid butikstillgrepp är omständigheterna ofta likartade, och då avgör värdet. Över 1 500 kr döms regelmässigt för stöld. Andra omständigheter kan ändå i enskilda fall leda till stöld trots lågt värde.'],
 ['Om personen är tidigare dömd','Tidigare brottslighet påverkar påföljden, inte vilken grad brottet hör till.'],
 ['Om butiken har larmbågar','Butikens utrustning avgör inte graden.'],
 ['Om personen erkänner','Erkännande saknar betydelse för rubriceringen.']],s:'NJA 2006 s. 524; NJA 2025 s. 1024'},
{t:'stadie',n:1,q:'En person stoppas i butiken innan hon har hunnit förbi kassan med en vara för 80 kr. Är försök till ringa stöld straffbart?',a:[
 ['Nej','8 kap. 12 § räknar upp stöld, grov stöld och inbrottsstöld men inte ringa stöld. Försök till ringa stöld är därför inte brott.'],
 ['Ja, alltid','Ringa stöld finns inte med i uppräkningen i 8 kap. 12 §.'],
 ['Ja, om hon har gömt varan','Hur varan förvaras ändrar inte att försök till ringa stöld saknar straffbestämmelse.'],
 ['Ja, men bara med böter','Det finns ingen straffbestämmelse alls för försök till ringa stöld.']],s:'BrB 8:12'},
{t:'ovrigt',n:1,q:'Vad hette brottet ringa stöld före den 1 juli 2017? Namnet används i äldre rättsfall.',a:[
 ['Snatteri','Brottet bytte namn från snatteri till ringa stöld den 1 juli 2017. Äldre avgöranden om ”snatterigränsen” gäller alltså samma gräns.'],
 ['Bodräkt','Bodräkt var ett äldre namn för stöld från närstående och finns inte kvar.'],
 ['Åverkan','Åverkan är ett eget brott i 12 kap. om att ta till exempel växande träd eller gräs.'],
 ['Undandräkt','Undandräkt var den ringa formen av förskingring.']],s:'BrB 8:2 i lydelse enligt SFS 2017:442'},
{t:'grans',n:2,q:'Någon går in i en främmande lägenhet genom en olåst dörr och tar en tia från hallbordet. Kan det bedömas som ringa stöld?',a:[
 ['Nej, tillgrepp efter intrång i bostad är inte ringa stöld ens om värdet är obetydligt','Det sägs uttryckligen i förarbetena till bestämmelsen om inbrottsstöld. Utgångspunkten är inbrottsstöld.'],
 ['Ja, värdet avgör','Värdet avgör vid butikstillgrepp. Intrång i en bostad är en omständighet som utesluter ringa stöld.'],
 ['Ja, eftersom dörren var olåst','Det krävs inget inbrott. Intrång räcker.'],
 ['Ja, om ingen var hemma','Det har ingen betydelse för den här frågan om någon var hemma.']],s:'Prop. 2020/21:52 s. 113; BrB 8:4 a'}
];

// ============================== 8 kap. 4 § Grov stöld ==============================
sets['grov-stold']=[
{t:'typ',n:1,q:'I trängseln på en buss lirkar en person upp plånboken ur en medpassagerares innerficka. Vilket brott är utgångspunkten?',a:[
 [gs,'Tillgreppet avser en sak som någon bar på sig. Det är den första omständigheten som särskilt ska beaktas enligt 8 kap. 4 §.'],
 [st,'Stöld av normalgraden blir det om inget talar för grovt brott. Här bar offret plånboken på sig.'],
 [ran,'Rån kräver våld på person eller hot som innebär trängande fara. Fickstölden sker i smyg.'],
 [rs,'Att saken bars på kroppen gör brottet allvarligare, inte lindrigare, oavsett vad plånboken innehöll.']],s:'BrB 8:4; NJA 2009 s. 559 (Fickstölden)'},
{t:'typ',n:1,q:'En kafégäst har sin ryggsäck på golvet vid fötterna. En person vid bordet intill drar till sig ryggsäcken och går ut med den. Vilket brott är utgångspunkten?',a:[
 [gs,'Ryggsäcken fanns i ägarens omedelbara närhet. Förarbetena anger att tillgrepp av väskor som ställts vid fötterna som utgångspunkt ska bedömas som grova.'],
 [st,'Sedan 2017 räcker det att saken fanns i ägarens omedelbara närhet. Den behöver inte bäras.'],
 [ran,'Inget våld eller hot förekommer.'],
 [ef,'Personen tar ryggsäcken för att behålla den, och då är det ett stöldbrott.']],s:'Prop. 2016/17:131 s. 65 ff. och 91 f., återgiven i NJA 2021 s. 740 p. 7'},
{t:'typ',n:2,q:'En äldre kvinna går med rullator. I rullatorns främre korg ligger hennes handväska. En person går förbi, tar väskan ur korgen och fortsätter. Vilket brott är utgångspunkten?',a:[
 [gs,'En handväska i rullatorns främre korg är förarbetenas eget exempel på en sak i ägarens omedelbara närhet.'],
 [st,'Väskan var under kvinnans omedelbara kontroll, och det är en omständighet som talar för grovt brott.'],
 [ran,'Det sägs inget om våld eller hot. Hade väskan ryckts från henne med våld kunde frågan om rån ha uppkommit.'],
 [rs,'En väska under ägarens omedelbara kontroll är en försvårande omständighet.']],s:'Prop. 2016/17:131 s. 92, återgiven i NJA 2024 s. 12 p. 11'},
{t:'grans',n:3,q:'En kund lämnar sin handväska i kundvagnen och går till en annan gång i butiken för att hämta en vara. Under tiden tar någon väskan. Fanns väskan i ägarens omedelbara närhet?',a:[
 ['Nej, ägaren hade avlägsnat sig från väskan','Förarbetena anger just detta som exempel på när saken inte är i ägarens omedelbara närhet. Utan annan försvårande omständighet är utgångspunkten stöld.'],
 ['Ja, väskan låg i hennes kundvagn','Det avgörande är den fysiska närheten mellan ägaren och saken i stunden, inte vems vagnen är.'],
 ['Ja, allt i en butik räknas','Platsen avgör inte. Närheten mellan ägaren och saken avgör.'],
 ['Frågan saknar betydelse för rubriceringen','Omedelbar närhet är en av de omständigheter som särskilt ska beaktas för grov stöld.']],s:'Prop. 2016/17:131 s. 92, återgiven i NJA 2024 s. 12 p. 11'},
{t:'ovrigt',n:2,q:'Vilken av de här omständigheterna nämns INTE i 8 kap. 4 § som något som särskilt ska beaktas för grov stöld?',a:[
 ['Att stölden begicks nattetid','Tidpunkten finns inte med i uppräkningen.'],
 ['Att saken bars av någon eller fanns i dennes omedelbara närhet','Det är den första omständigheten i uppräkningen.'],
 ['Att gärningspersonen var försedd med vapen eller sprängämne','Det nämns uttryckligen.'],
 ['Att gärningen ingick i brottslighet som utövats systematiskt','Det nämns uttryckligen i paragrafens nuvarande lydelse.']],s:'BrB 8:4 andra stycket'},
{t:'ovrigt',n:2,q:'En av omständigheterna i 8 kap. 4 § andra stycket finns. Måste stölden då bedömas som grov?',a:[
 ['Nej, en samlad bedömning ska alltid göras','Uppräkningen är utgångspunkten, men det är inte nödvändigt att bedöma brottet som grovt bara för att en omständighet finns.'],
 ['Ja, omständigheterna är bindande','De ska ”särskilt beaktas”. De är inte rekvisit som automatiskt ger grovt brott.'],
 ['Ja, om två omständigheter finns','Det finns ingen sådan regel. Bedömningen är samlad.'],
 ['Nej, uppräkningen saknar betydelse','Rubriceringen tar sin utgångspunkt i de uppräknade omständigheterna.']],s:'NJA 2024 s. 12 p. 8; NJA 2016 s. 1143 p. 16–17'},
{t:'grans',n:2,q:'Före 2021 var intrång i bostad en omständighet som talade för grov stöld. Vad gäller i dag för en stöld efter intrång i en bostad?',a:[
 ['Den är ett eget brott: inbrottsstöld','Sedan 2021 finns inbrottsstöld i 8 kap. 4 a §, och intrång i bostad togs samtidigt bort ur uppräkningen i 4 §.'],
 ['Den är fortfarande grov stöld','Den omständigheten flyttades 2021 till den nya bestämmelsen om inbrottsstöld.'],
 ['Den är stöld och hemfridsbrott','Hemfridsbrottet konsumeras normalt av inbrottsstölden.'],
 ['Den är rån','Rån kräver våld eller hot om trängande fara.']],s:'BrB 8:4 a; prop. 2020/21:52 s. 113'},
{t:'stadie',n:2,q:'Två personer kommer överens om att tillsammans begå en grov stöld. Är stämpling till grov stöld straffbar?',a:[
 ['Ja','8 kap. 12 § anger att stämpling till grov stöld och inbrottsstöld är straffbar.'],
 ['Nej, bara försök','Även förberedelse och stämpling till grov stöld är straffbara.'],
 ['Nej, bara försök och förberedelse','Det gäller stöld av normalgraden. För grov stöld är också stämpling straffbar.'],
 ['Bara om stölden sedan genomförs','Stämpling är straffbar som eget förstadium, även om brottet aldrig påbörjas.']],s:'BrB 8:12 och 23:2'},
{t:'atal',n:2,q:'En kvinna begår en grov stöld från sin sambo. Krävs sambons angivelse för att åklagaren ska få väcka åtal?',a:[
 ['Nej, grov stöld är undantagen från åtalsbegränsningen','8 kap. 13 § gäller inte grov stöld, inbrottsstöld, rån eller grovt rån.'],
 ['Ja, som vid alla brott i 8 kap. mot närstående','Fyra brott är undantagna: grov stöld, inbrottsstöld, rån och grovt rån.'],
 ['Ja, om de är folkbokförda ihop','Folkbokföringen saknar betydelse. Grov stöld är undantagen.'],
 ['Åtal kan inte väckas alls','Allmänt åtal gäller utan begränsning.']],s:'BrB 8:13'},
{t:'ovrigt',n:3,q:'HD har sagt att grova stölder i form av fickstöld normalt ska leda till fängelse på grund av brottets art. Gäller detsamma när en väska tas vid någons fötter på ett kafé?',a:[
 ['Nej','HD fann att den typen av grov stöld inte är av sådan art att fängelse normalt ska väljas. Fickstölder skiljer sig genom att de ofta är organiserade och yrkesmässiga.'],
 ['Ja, all grov stöld är artbrott','Stöldbrott särbehandlas normalt inte på grund av sin art. Fickstölder är ett undantag.'],
 ['Ja, eftersom lagtexten säger det','Lagtexten och förarbetena säger inget om särbehandling vid påföljdsvalet.'],
 ['Nej, och den är inte heller grov stöld','Rubriceringen grov stöld stod fast. Frågan gällde bara valet av påföljd.']],s:'NJA 2021 s. 740 (Kaféstölden); NJA 2009 s. 559'}
];

// ============================== 8 kap. 4 a § Inbrottsstöld ==============================
sets['inbrottsstold']=[
{t:'typ',n:1,q:'En person bryter upp ytterdörren till en lägenhet och tar smycken och en dator. Vilket brott?',a:[
 [ib,'Stölden sker efter intrång i en bostad. Det är inbrottsstöld enligt 8 kap. 4 a §.'],
 [gs,'Sedan 2021 är stöld efter intrång i bostad ett eget brott. Även om värdet är betydande ska bara dömas för inbrottsstöld.'],
 [st,'Intrånget i bostaden gör att det inte är stöld av normalgraden.'],
 [hf,'Intrånget är också ett hemfridsbrott, men det konsumeras normalt av inbrottsstölden.']],s:'BrB 8:4 a; prop. 2020/21:52 s. 113'},
{t:'typ',n:2,q:'En person går in i en villa genom en olåst altandörr medan familjen sover och tar en väska i hallen. Vilket brott?',a:[
 [ib,'Det krävs inget inbrott i ordets vardagliga mening. Det räcker att stölden sker efter intrång i bostaden.'],
 [st,'Att dörren var olåst gör inte brottet till stöld av normalgraden. Intrånget i bostaden är avgörande.'],
 [gs,'Intrång i bostad hör sedan 2021 till inbrottsstöld, inte till grov stöld.'],
 [ef,'Väskan tas för att behållas. Med tillägnelseuppsåt är det ett stöldbrott.']],s:'BrB 8:4 a; prop. 2020/21:52 s. 62 (med hänvisning till prop. 1987/88:14 s. 7–9)'},
{t:'typ',n:2,q:'En kvinna tränger sig in i en äldre mans lägenhet på ett serviceboende genom att påstå att hon är vikarie från vårdcentralen. Hon tar sex trisslotter värda 180 kr. Vilket brott?',a:[
 [ib,'Hovrätten dömde för inbrottsstöld. Det låga värdet gjorde inte gärningen mindre allvarlig, eftersom hon trängde in i mannens bostad när han var hemma och utnyttjade hans utsatta läge.'],
 [rs,'Tillgrepp efter intrång i bostad ska inte bedömas som ringa stöld ens när värdet är obetydligt.'],
 [st,'Undantaget för gärningar av mindre allvarlig art ska tillämpas restriktivt och var inte aktuellt här.'],
 [be,'Lögnen användes för att komma in. Själva lotterna tog hon själv, och då är det ett tillgreppsbrott.']],s:'RH 2021:17; prop. 2020/21:52 s. 113'},
{t:'typ',n:2,q:'En person bryter upp ett fönster till ett fritidshus under vintern och tar en tv. Vilket brott?',a:[
 [ib,'Med bostad avses i första hand permanentbostäder och fritidshus. Stöld efter intrång i ett fritidshus är alltså inbrottsstöld.'],
 [st,'Fritidshus räknas som bostad även när ingen är där.'],
 [gs,'Intrång i bostad hör sedan 2021 till inbrottsstöld.'],
 [sk,'Fönstret skadas, men huvudbrottet är stölden efter intrång.']],s:'Prop. 2020/21:52 s. 62; BrB 8:4 a'},
{t:'grans',n:1,q:'Måste gärningspersonen ha brutit sig in för att det ska vara inbrottsstöld?',a:[
 ['Nej, det räcker med intrång i bostaden','Lagtexten talar om intrång. En stöld kan vara lika allvarlig även om inget lås behövde brytas upp.'],
 ['Ja, ett lås eller fönster måste ha forcerats','Det är inget rekvisit. Den som går in genom en olåst dörr gör också intrång.'],
 ['Ja, eller ha använt falsk nyckel','Lagtexten ställer inget krav på hur intrånget går till.'],
 ['Nej, det räcker att stölden sker i en bostad','Den som har släppts in av den boende har inte gjort intrång. Då är det inte inbrottsstöld.']],s:'BrB 8:4 a; prop. 2020/21:52 s. 62; NJA 2024 s. 12'},
{t:'ovrigt',n:2,q:'En inbrottsstöld avser dessutom smycken av betydande värde. Vad ska gärningen rubriceras som?',a:[
 ['Bara inbrottsstöld','Förarbetena anger att endast inbrottsstöld ska dömas ut. Det betydande värdet får i stället höja straffvärdet.'],
 ['Grov stöld, som är det allvarligare brottet','Brotten har samma straffskala, och förarbetena pekar ut inbrottsstöld som rubricering.'],
 ['Både inbrottsstöld och grov stöld','Det ska inte dömas för båda. Värdet beaktas inom inbrottsstölden.'],
 ['Grov inbrottsstöld','Det finns ingen sådan brottsrubricering.']],s:'Prop. 2020/21:52 s. 113'},
{t:'ovrigt',n:3,q:'Vad gäller om en stöld efter intrång i bostad är av mindre allvarlig art?',a:[
 ['Då döms inte för inbrottsstöld utan för annat brott som gärningen innefattar, men undantaget ska tillämpas restriktivt','Utan annan försvårande omständighet blir det då som regel stöld av normalgraden, och intrånget beaktas vid straffmätningen.'],
 ['Då döms för ringa inbrottsstöld','Det finns ingen ringa grad av inbrottsstöld.'],
 ['Då döms för ringa stöld','Tillgrepp efter intrång i bostad ska inte bedömas som ringa stöld ens om värdet är obetydligt.'],
 ['Då är gärningen straffri','Gärningen bedöms som annat brott, normalt stöld.']],s:'BrB 8:4 a andra stycket; prop. 2020/21:52 s. 113'},
{t:'stadie',n:2,q:'Vilka förstadier till inbrottsstöld är straffbara?',a:[
 ['Försök, förberedelse och stämpling','Alla tre nämns i 8 kap. 12 §.'],
 ['Bara försök','Också förberedelse och stämpling är straffbara.'],
 ['Försök och förberedelse','Det gäller stöld av normalgraden. För inbrottsstöld är även stämpling straffbar.'],
 ['Inga','Inbrottsstöld har samma förstadier som grov stöld.']],s:'BrB 8:12'}
];

// ============================== 8 kap. 5 § Rån ==============================
sets['ran']=[
{t:'typ',n:1,q:'En man håller fram en kniv mot en kassör och säger åt henne att lämna över pengarna i kassan. Hon gör det. Vilket brott?',a:[
 [ran,'Han tvingar till sig pengarna med ett hot som innebär trängande fara. Det är rån.'],
 [up,'Vid utpressning är tvånget lindrigare. När hotet innebär trängande fara är det rån.'],
 [gs,'Det avgörande är råntvånget. Med hot om trängande fara är gärningen rån och inte grov stöld.'],
 [ot,'Olaga tvång är uppfyllt men konsumeras, eftersom tvånget ger honom vinning och är av det slag som krävs för rån.']],s:'BrB 8:5 första stycket'},
{t:'typ',n:1,q:'En person slår ner en man på gatan för att komma åt hans mobiltelefon, tar den och springer. Vilket brott?',a:[
 [ran,'Han stjäl med våld på person. Våldet används för att genomföra tillgreppet.'],
 [st,'Våldet mot personen gör att det inte stannar vid stöld.'],
 [up,'Utpressning bygger på att offret förmås till en handling genom lindrigare tvång. Här används våld för att ta saken.'],
 [mi,'Misshandeln ingår i rånet och döms inte ut som det enda brottet.']],s:'BrB 8:5 första stycket 1'},
{t:'typ',n:2,q:'En man tar två dvd-filmer för 118 kr i ett varuhus. När en butikskontrollant stoppar honom efter kassan slår han kontrollanten fem–sex gånger med knytnäven i ansiktet och huvudet och knäar honom i bröstet för att komma undan med filmerna. Vilket brott?',a:[
 [ran,'Det är motvärnsfallet av rån: han har begått stöld, anträffats på bar gärning och satt sig till motvärn med våld mot den som ville ta tillbaka varorna. HD dömde för rån, trots det låga värdet, eftersom våldet var relativt omfattande.'],
 ['Ringa stöld och misshandel','Så döms när gärningen är av mindre allvarlig art. HD fann att våldet var för omfattande för det.'],
 [gr,'Inget av det som kännetecknar grovt rån finns här, som livsfarligt våld eller svår kroppsskada.'],
 [rs,'Våldet mot kontrollanten gör att det inte stannar vid tillgreppet.']],s:'NJA 2008 s. 900 (Två DVD-filmer); BrB 8:5 andra stycket'},
{t:'typ',n:2,q:'En person riktar en leksakspistol som ser äkta ut mot en kioskägare och kräver dagskassan. Ägaren tror att vapnet är äkta och lämnar över pengarna. Vilket brott?',a:[
 [ran,'Det räcker att hotet för den hotade framstår som trängande fara. Vapnet behöver inte vara äkta.'],
 [up,'Hotet framstod för ägaren som omedelbart livsfarligt. Då är det rån.'],
 [be,'Ägaren lämnar pengarna på grund av hotet, inte för att han har blivit lurad till en frivillig affär.'],
 [st,'Hotet gör gärningen till rån.']],s:'BrB 8:5 första stycket'},
{t:'typ',n:2,q:'En person hotar att genast misshandla en man om han inte lämnar ifrån sig sitt bankkort. Avsikten är att ta ut pengar med kortet. Mannen lämnar över kortet. Vilket brott?',a:[
 [ran,'Att med råntvång tvinga till sig ett betalningsverktyg för att använda det till vinning är sedan 2023 en egen punkt i rånparagrafen.'],
 [up,'Hotet gäller omedelbart våld och innebär trängande fara. Då är det rån.'],
 [st,'Kortet tas genom hot om omedelbart våld, vilket gör gärningen till rån.'],
 [be,'Bedrägeri kan bli aktuellt för uttagen, men att tvinga till sig kortet är rån.']],s:'BrB 8:5 första stycket 3'},
{t:'typ',n:2,q:'En person häller i hemlighet sömnmedel i en mans drink. När mannen har somnat tar personen hans plånbok och klocka. Vilket brott?',a:[
 [ran,'Att försätta någon i vanmakt eller liknande tillstånd anses lika med våld. Stöld som genomförs så är rån.'],
 [gs,'Sakerna bars visserligen på kroppen, men drogningen räknas som våld och gör gärningen till rån.'],
 [st,'Drogningen likställs med våld på person.'],
 [mi,'Att droga någon kan vara misshandel, men här används det för att stjäla och ingår i rånet.']],s:'BrB 8:5 tredje stycket'},
{t:'grans',n:3,q:'Två män tränger in i en villa och tvingar under vapenhot den boende att lämna över sina bilnycklar. De vill bara använda bilen för att ta sig därifrån och har ingen avsikt att behålla den. Hur bedömde HD gärningen?',a:[
 ['Olaga tvång (grovt) och tillgrepp av fortskaffningsmedel','Stöldfallet av rån kräver tillägnelseuppsåt. Att med råntvång ta en sak bara för att bruka den är inte rån.'],
 [ran,'De hade inte uppsåt att tillägna sig bilen eller nycklarna, och då är det inte stöld och därmed inte rån.'],
 [gr,'Utan tillägnelseuppsåt är det inte rån över huvud taget.'],
 ['Grovt tillgrepp av fortskaffningsmedel','HD ansåg att tvånget var tillräckligt beaktat genom att det olaga tvånget bedömdes som grovt, och dömde för tillgrepp av normalgraden.']],s:'NJA 1992 s. 26'},
{t:'grans',n:3,q:'En man säger till en bekant: ”Betala mig 5 000 kr före fredag, annars kommer jag hem till dig och slår dig.” Den bekante betalar. Varför är detta inte rån?',a:[
 ['Hotet innebär inte trängande fara, eftersom våldet inte är omedelbart förestående','Rån kräver hot som innebär eller framstår som trängande fara. Ett hot om våld längre fram räcker inte. Gärningen kan i stället vara utpressning.'],
 ['Beloppet är för lågt','Det finns ingen beloppsgräns för rån.'],
 ['De känner varandra','Relationen saknar betydelse för rubriceringen.'],
 ['Inget tillgrepp sker','Rån kan också bestå i att tvinga någon till en handling som innebär vinning och skada. Det som saknas är den trängande faran.']],s:'BrB 8:5 och 9:4; jfr NJA 2008 s. 900 (hot om att senare komma tillbaka var inte trängande fara)'},
{t:'ovrigt',n:2,q:'En gärning uppfyller rekvisiten för rån men är av mindre allvarlig art. Vad gäller?',a:[
 ['Det döms inte för rån utan för annat brott som gärningen innefattar','Så står det i 8 kap. 5 § fjärde stycket. I rättsfallet Jackan blev det grov stöld.'],
 ['Det döms för ringa rån','Det finns ingen ringa grad av rån.'],
 ['Det döms för rån med böter','Straffskalan för rån börjar på fängelse ett år och sex månader. Mindre allvarliga fall får en annan rubricering.'],
 ['Gärningen är straffri','Den bedöms som annat brott, till exempel stöld eller grov stöld tillsammans med misshandel eller olaga hot.']],s:'BrB 8:5 fjärde stycket; NJA 2025 s. 187 (Jackan)'},
{t:'ovrigt',n:3,q:'Vad ska bedömningen av om ett rån är av mindre allvarlig art i första hand utgå från, enligt HD?',a:[
 ['Vilken grad av integritetskränkning brottsoffret har utsatts för','Lindrigt våld eller hot talar för mindre allvarlig art. Flera gärningspersoner eller ett offer med särskilda svårigheter att värja sig talar emot.'],
 ['Värdet på det som togs','Värdet kan vägas in men är inte utgångspunkten.'],
 ['Om gärningspersonen är tidigare dömd','Det påverkar påföljden, inte rubriceringen.'],
 ['Om brottet skedde inomhus eller utomhus','Platsen kan ha betydelse men är inte utgångspunkten.']],s:'NJA 2025 s. 187 p. 12'},
{t:'stadie',n:2,q:'Vilket förstadium är straffbart vid rån men inte vid grov stöld?',a:[
 ['Underlåtenhet att avslöja eller förhindra brottet','8 kap. 12 § nämner det bara för rån och grovt rån. Försök, förberedelse och stämpling är straffbara vid båda brotten.'],
 ['Stämpling','Stämpling är straffbar både vid grov stöld och vid rån.'],
 ['Förberedelse','Förberedelse är straffbar vid båda.'],
 ['Försök','Försök är straffbart vid båda.']],s:'BrB 8:12 och 23:6'},
{t:'atal',n:1,q:'En man rånar sin egen far. Gäller åtalsbegränsningen för brott mot närstående?',a:[
 ['Nej, rån är undantaget','8 kap. 13 § gäller inte grov stöld, inbrottsstöld, rån eller grovt rån.'],
 ['Ja, fadern måste ange brottet','Det gäller till exempel stöld av normalgraden, men inte rån.'],
 ['Ja, om de bor ihop','Sammanboende har ingen betydelse här, eftersom rån är undantaget.'],
 ['Rån mot närstående kan inte åtalas','Allmänt åtal gäller.']],s:'BrB 8:13'}
];

// ============================== 8 kap. 6 § Grovt rån ==============================
sets['grovt-ran']=[
{t:'typ',n:1,q:'Tre personer rånar en man på gatan och tvingar honom sedan till hans hem. Där hålls han kvar under hot i närmare en timme medan bostaden söks igenom. Till sist binds han till händer och fötter och låses in i en garderob. Vilket brott?',a:[
 [gr,'HD bedömde detta som grovt rån: flera gärningspersoner, metodiskt genomförande, frihetsberövande under förnedrande former och en särskilt skrämmande ovisshet för offret.'],
 [ran,'Händelsen slutade inte med gaturånet. Det som följde gjorde brottet grovt.'],
 [up,'Våldet och hoten var omedelbara, och det är rån och inte utpressning.'],
 [ot,'Tvånget användes för att ta mannens egendom, och gärningen är därför rån.']],s:'NJA 2011 s. 466 (Det grova överfallsrånet)'},
{t:'typ',n:2,q:'En rånare slår en väktare flera gånger i huvudet med ett järnrör för att komma åt en värdeväska. Våldet är livsfarligt. Vilket brott är utgångspunkten?',a:[
 [gr,'Att våldet har varit livsfarligt är den första omständigheten som särskilt ska beaktas enligt 8 kap. 6 §.'],
 [ran,'Livsfarligt våld talar för grovt rån.'],
 ['Grov misshandel och stöld','Våldet användes för att genomföra tillgreppet. Då är det rån, och här grovt rån.'],
 [gs,'Med våld på person är det rån, inte stöld.']],s:'BrB 8:6 andra stycket 1'},
{t:'typ',n:3,q:'Fyra maskerade personer rånar en guldsmedsbutik. De har likadana kläder, tillhyggen, väskor och en flyktbil som skaffats i förväg. En av dem hanterar en pistol på ett sätt som innebär mycket stora risker för alla i butiken. Hur bedömde HD brottet?',a:[
 ['Grovt rån, vid en helhetsbedömning','Varken hanteringen av vapnet eller planeringen räckte var för sig. Tillsammans, och med övriga omständigheter, gjorde de brottet grovt.'],
 ['Rån, eftersom ingen skadades','Skada krävs inte. De livsfarliga inslagen och planeringen vägde tillsammans över.'],
 ['Grovt rån redan på grund av maskeringen','Maskering är inte en omständighet som ensam gör rånet grovt. HD gjorde en helhetsbedömning.'],
 ['Grov stöld','Hot med vapen mot personerna i butiken gör gärningen till rån.']],s:'NJA 2018 s. 767 (Rånet i guldsmedsbutiken)'},
{t:'ovrigt',n:2,q:'Vilken av de här omständigheterna nämns INTE i 8 kap. 6 § som något som särskilt ska beaktas för grovt rån?',a:[
 ['Att bytet har betydande värde','Värdet nämns inte i uppräkningen för grovt rån, till skillnad från grov stöld.'],
 ['Att våldet har varit livsfarligt','Det är punkt 1.'],
 ['Att gärningspersonen har tillfogat svår kroppsskada eller visat synnerlig råhet','Det är punkt 2.'],
 ['Att gärningen har varit av särskilt farlig art','Det är punkt 3.']],s:'BrB 8:6 andra stycket'},
{t:'ovrigt',n:2,q:'Hur avgörs om ett rån är grovt?',a:[
 ['Genom en helhetsbedömning av omständigheterna, där uppräkningen i lagen inte är uttömmande','HD har uttalat att en allsidig bedömning av samtliga omständigheter ska göras.'],
 ['Minst två av de uppräknade omständigheterna måste finnas','Det finns inget sådant krav.'],
 ['Bara de uppräknade omständigheterna får beaktas','Uppräkningen är inte uttömmande.'],
 ['Värdet på bytet avgör','Värdet nämns inte ens i uppräkningen.']],s:'NJA 2011 s. 466 p. 3–5; NJA 2018 s. 767'}
];

// ============================== 8 kap. 7 § Tillgrepp av fortskaffningsmedel ==============================
sets['v03-tillgrepp-av-fortskaffningsmedel']=[
{t:'typ',n:1,q:'En person tjuvkopplar en främmande bil, kör runt med den under kvällen och lämnar den sedan på en parkering. Han hade aldrig tänkt behålla bilen. Vilket brott?',a:[
 [tf,'Han tar och brukar olovligen ett motorfordon som tillhör någon annan, utan uppsåt att behålla det.'],
 [st,'Stöld kräver uppsåt att tillägna sig bilen. Han tänkte bara använda den.'],
 [ef,'Egenmäktigt förfarande gäller bara fall som inte regleras i en annan bestämmelse i kapitlet. För motorfordon finns 8 kap. 7 §.'],
 [ob,'Olovligt brukande förutsätter att han redan hade bilen i sin besittning. Här tog han den.']],s:'BrB 8:7'},
{t:'typ',n:2,q:'Två personer går ombord på en främmande motorbåt och lossar förtöjningarna. Båten driver sedan med dem längs älven utan att motorn startas. Vilket brott?',a:[
 [tf,'HD har slagit fast att brukande förutsätter att fortskaffningsmedlet används för förflyttning, men att motorn inte behöver användas.'],
 [ef,'En motorbåt är ett motordrivet fortskaffningsmedel, och den brukades för förflyttning. Då gäller 8 kap. 7 §.'],
 [st,'Det framgår inget uppsåt att behålla båten.'],
 ['Inget brott, eftersom motorn aldrig startades','Det krävs inte att motorn används.']],s:'NJA 2024 s. 542 (Båten i Umeälven)'},
{t:'grans',n:2,q:'En person tar en främmande bil för att sälja den vidare. Vilket brott?',a:[
 [st,'Han tar bilen med uppsåt att tillägna sig den. Tillgrepp av fortskaffningsmedel gäller bara när gärningen inte är stöld.'],
 [tf,'Bestämmelsen är subsidiär till stöldbrotten. Med tillägnelseuppsåt är det stöld.'],
 [ef,'Egenmäktigt förfarande gäller tillgrepp utan tillägnelseuppsåt.'],
 [of,'Han hade inte bilen i sin besittning innan han tog den.']],s:'BrB 8:1 och 8:7'},
{t:'grans',n:2,q:'En person lånar en väns bil med lov över dagen men behåller den sedan i en vecka och kör runt med den, trots att vännen kräver tillbaka den. Varför är detta inte tillgrepp av fortskaffningsmedel?',a:[
 ['Han har inte tagit bilen, eftersom han fick den i sin besittning med ägarens samtycke','Bestämmelsen kräver att någon olovligen tar och brukar fordonet. Den som redan har saken och använder den olovligt kan i stället göra sig skyldig till olovligt brukande.'],
 ['En bil är inte ett fortskaffningsmedel','En bil är ett motorfordon och omfattas.'],
 ['Han har inte kört tillräckligt långt','Körsträckan avgör inte om rekvisiten är uppfyllda.'],
 ['De är vänner','Relationen har ingen betydelse för rekvisiten.']],s:'BrB 8:7 och 10:7'},
{t:'ovrigt',n:1,q:'Vilka färdmedel omfattas av tillgrepp av fortskaffningsmedel?',a:[
 ['Motorfordon och andra motordrivna fortskaffningsmedel','Det står i lagtexten. Bilar, mopeder och motorbåtar omfattas.'],
 ['Alla färdmedel, även vanliga cyklar','En vanlig trampcykel är inte motordriven. Den som lånar en sådan utan lov gör sig i stället skyldig till egenmäktigt förfarande.'],
 ['Bara registrerade fordon','Registrering är inget rekvisit.'],
 ['Bara bilar och motorcyklar','Också andra motordrivna fortskaffningsmedel, till exempel motorbåtar, omfattas.']],s:'BrB 8:7 och 8:8'},
{t:'stadie',n:2,q:'Vilka förstadier till tillgrepp av fortskaffningsmedel är straffbara?',a:[
 ['Försök och förberedelse, men inte om det fullbordade brottet hade varit ringa','Det framgår av 8 kap. 12 §.'],
 ['Försök, förberedelse och stämpling','Stämpling är inte straffbar vid tillgrepp av fortskaffningsmedel.'],
 ['Bara försök','Även förberedelse är straffbar.'],
 ['Inga','Försök och förberedelse är straffbara.']],s:'BrB 8:12'},
{t:'atal',n:2,q:'En 19-åring tar sin mammas bil utan lov och kör en sväng. De bor tillsammans. Vad gäller för åtal?',a:[
 ['Åklagaren får väcka åtal bara om mamman anger brottet eller åtal är påkallat ur allmän synpunkt','Tillgrepp av fortskaffningsmedel mot närstående omfattas av 8 kap. 13 §.'],
 ['Allmänt åtal utan begränsning','Bara grov stöld, inbrottsstöld, rån och grovt rån är undantagna från begränsningen.'],
 ['Gärningen är straffri inom familjen','Den är brottslig, men åtalsrätten är begränsad.'],
 ['Bara mamman kan väcka åtal','Åklagaren åtalar, när förutsättningarna i 13 § är uppfyllda.']],s:'BrB 8:13'}
];
sets['v04-ringa-tillgrepp-av-fortskaffningsmedel']=[
{t:'typ',n:2,q:'Två ungdomar tar på impuls en olåst äldre moped med lågt värde och åker ungefär 200 meter innan polisen stoppar dem. Inga skador uppstår. Hur bedömde HD gärningen?',a:[
 ['Tillgrepp av fortskaffningsmedel, ringa brott','Vid en samlad bedömning var brottet ringa: kort sträcka, begränsat värde, inga skador och en impulshandling.'],
 [tf,'Hovrätten dömde för normalgraden, men HD ändrade till ringa brott.'],
 [ef,'En moped är motordriven, så 8 kap. 7 § gäller.'],
 [st,'De hade inget uppsåt att behålla mopeden.']],s:'NJA 2021 s. 1102 (Mopedtillgreppet i Västervik)'},
{t:'stadie',n:2,q:'Någon försöker ta en moped för en kort åktur men kommer aldrig i väg. Det fullbordade brottet hade varit ringa. Är försöket straffbart?',a:[
 ['Nej','8 kap. 12 § säger att gärningen inte ska medföra ansvar om tillgreppet, fullbordat, hade varit ringa.'],
 ['Ja, försök till tillgrepp av fortskaffningsmedel är alltid straffbart','Det finns ett uttryckligt undantag för ringa fall.'],
 ['Ja, men bara som förberedelse','Undantaget gäller både försök och förberedelse.'],
 ['Ja, om det sker nattetid','Tidpunkten har ingen betydelse för undantaget.']],s:'BrB 8:12 sista meningen'}
];
sets['v03-grovt-tillgrepp-av-fortskaffningsmedel']=[
{t:'ovrigt',n:2,q:'Vilken omständighet ska enligt lagtexten särskilt beaktas vid bedömningen av om ett tillgrepp av fortskaffningsmedel är grovt?',a:[
 ['Att gärningen har innefattat våld eller hot om brottslig gärning','Det står först i uppräkningen i 8 kap. 7 § andra stycket.'],
 ['Att fordonet togs nattetid','Tidpunkten nämns inte.'],
 ['Att gärningspersonen saknade körkort','Det kan vara olovlig körning men nämns inte som skäl för grovt brott.'],
 ['Att fordonet var olåst','Det nämns inte, och talar snarast i andra riktningen.']],s:'BrB 8:7 andra stycket'},
{t:'ovrigt',n:3,q:'Vilken uppsättning omständigheter räknas upp för grovt tillgrepp av fortskaffningsmedel?',a:[
 ['Våld eller hot om brottslig gärning, särskilt farlig eller hänsynslös art, betydande värde, synnerligen kännbar skada','Det är uppräkningen i 8 kap. 7 § andra stycket. Samma uppräkning finns för grovt egenmäktigt förfarande.'],
 ['Sak som någon bar på sig, vapen eller sprängämne, systematik','Det är omständigheter för grov stöld.'],
 ['Livsfarligt våld, svår kroppsskada, särskilt farlig art','Det är omständigheter för grovt rån.'],
 ['Särskilt farlig art, betydande värde, synnerligen kännbar skada, men inte våld eller hot','Så ser uppräkningen ut för grov olovlig energiavledning.']],s:'BrB 8:4, 8:6, 8:7 och 8:10'}
];

// ============================== 8 kap. 8 § Egenmäktigt förfarande ==============================
sets['v03-egenmaktigt-forfarande']=[
{t:'typ',n:1,q:'En person tar grannens vanliga trampcykel utan lov för att cykla hem från festen och ställer tillbaka den nästa dag. Vilket brott?',a:[
 [ef,'Han tar och brukar olovligen något, utan uppsåt att behålla det, och inget annat brott i kapitlet är tillämpligt.'],
 [st,'Stöld kräver uppsåt att tillägna sig cykeln. Han tänkte lämna tillbaka den.'],
 [tf,'En trampcykel är inte motordriven.'],
 [ob,'Olovligt brukande förutsätter att han redan hade cykeln i sin besittning. Här tog han den.']],s:'BrB 8:8'},
{t:'typ',n:2,q:'En person skruvar loss registreringsskyltarna från en främmande bil och tar dem med sig. Vilket brott?',a:[
 [ef,'HD har slagit fast att registreringsskyltar saknar eget marknadsvärde och inte representerar något förmögenhetsvärde. Tillgreppet innebär därför inte skada i stöldparagrafens mening och är egenmäktigt förfarande.'],
 [st,'Stöld kräver att tillgreppet innebär ekonomisk skada. Skyltarna har inget marknadsvärde.'],
 [tf,'Fordonet tas inte och brukas inte.'],
 [sk,'Skyltarna tas, de förstörs inte.']],s:'NJA 2007 s. 345'},
{t:'typ',n:2,q:'En person tar en annan persons pass ur hans väska. Vilket brott är själva tillgreppet?',a:[
 [ef,'Genom tillgreppet förs inget förmögenhetsvärde över, och att ägaren får utgifter för ett nytt pass är inte sådan skada som stöld kräver. HD dömde för egenmäktigt förfarande.'],
 [st,'Skaderekvisitet är inte uppfyllt, eftersom passet inte har något förmögenhetsvärde.'],
 [be,'Ingen vilseleds till någon handling.'],
 [of,'Passet var inte i gärningspersonens besittning innan han tog det.']],s:'NJA 1993 s. 480'},
{t:'typ',n:2,q:'En man är osams med sin granne och sätter därför ett eget hänglås på grannens förråd, så att grannen inte kommer åt sina saker. Mannen gör inte anspråk på något i förrådet. Vilket brott?',a:[
 [ef,'Han rubbar olovligen grannens besittning utan tillgrepp, genom att fästa ett lås, och vållar därigenom olägenhet. Det är den andra formen av egenmäktigt förfarande.'],
 [sj,'Självtäkt kräver att åtgärden vidtas för att själv ta sig rätt. Han hävdar ingen rätt, han vill bara jäklas.'],
 [st,'Han tar ingenting.'],
 [sk,'Ingenting skadas eller förstörs.']],s:'BrB 8:8 första stycket andra meningen'},
{t:'typ',n:3,q:'A har lånat B:s gräsklippare med lov. När B kommer för att hämta hem den hotar A att slå honom om han rör den. B går därifrån utan gräsklipparen. Vilket brott enligt 8 kap.?',a:[
 [ef,'Den som med våld eller hot om våld hindrar någon annan att utöva sin rätt att ta något döms för egenmäktigt förfarande. Det är paragrafens tredje form.'],
 [ran,'Motvärnsfallet av rån kräver att någon har begått stöld och anträffats på bar gärning. A hade lånat gräsklipparen med lov.'],
 [sj,'A har ingen egen rätt som han försöker ta sig.'],
 [st,'A har inte tagit gräsklipparen. Han hade den redan med ägarens samtycke.']],s:'BrB 8:8 första stycket tredje meningen'},
{t:'grans',n:3,q:'En kvinna tar en skylt som hon tror är hennes egen, trots att den tillhör och innehas av ett bolag. Stöld är uteslutet. Varför blev det egenmäktigt förfarande och inte självtäkt?',a:[
 ['För självtäkt krävs att hon på grund av någon särskild omständighet trodde sig ha rätt att få skylten i sin besittning just då','HD fann att någon sådan särskild omständighet inte hade anförts. Då blev den olovliga besittningsrubbningen egenmäktigt förfarande.'],
 ['Självtäkt gäller bara fast egendom','Självtäkt kan avse både fast och lös egendom.'],
 ['Självtäkt kräver våld','Våld är inget rekvisit för självtäkt.'],
 ['Självtäkt är avskaffat','Självtäkt finns i 8 kap. 9 §.']],s:'NJA 1991 s. 117'},
{t:'ovrigt',n:1,q:'Hur förhåller sig egenmäktigt förfarande till de andra brotten i 8 kap.?',a:[
 ['Det gäller bara i annat fall än som anges i kapitlet','Bestämmelsen är subsidiär. Är gärningen stöld, rån eller tillgrepp av fortskaffningsmedel döms för det brottet i stället.'],
 ['Det döms alltid ut tillsammans med stöld','Är gärningen stöld döms bara för stöld.'],
 ['Det går före stöld vid låga värden','Låga värden kan ge ringa stöld. Egenmäktigt förfarande gäller när ett stöldrekvisit saknas.'],
 ['Det gäller bara fordon','För motorfordon finns i stället 8 kap. 7 §.']],s:'BrB 8:8'},
{t:'stadie',n:2,q:'Är försök till egenmäktigt förfarande straffbart?',a:[
 ['Nej','Egenmäktigt förfarande finns inte med i uppräkningen i 8 kap. 12 §.'],
 ['Ja','8 kap. 12 § nämner inte egenmäktigt förfarande, varken av normalgraden eller grovt.'],
 ['Ja, om det är grovt','Inte heller grovt egenmäktigt förfarande finns med i 8 kap. 12 §.'],
 ['Ja, men bara förberedelse','Inget förstadium är straffbart.']],s:'BrB 8:12'}
];
sets['v03-grovt-egenmaktigt-forfarande']=[
{t:'ovrigt',n:2,q:'Vilken omständighet nämns INTE i lagtexten som något som särskilt ska beaktas för grovt egenmäktigt förfarande?',a:[
 ['Att gärningspersonen var försedd med vapen','Det är en omständighet för grov stöld.'],
 ['Att gärningen har innefattat våld eller hot om brottslig gärning','Det nämns i 8 kap. 8 § andra stycket.'],
 ['Att gärningen har avsett betydande värde','Det nämns i 8 kap. 8 § andra stycket.'],
 ['Att gärningen har inneburit synnerligen kännbar skada','Det nämns i 8 kap. 8 § andra stycket.']],s:'BrB 8:8 andra stycket'},
{t:'ovrigt',n:2,q:'Hur skiljer sig straffskalan för grovt egenmäktigt förfarande från normalgraden?',a:[
 ['Normalgraden har böter i skalan, det grova brottet börjar på fängelse sex månader','Egenmäktigt förfarande: böter eller fängelse i högst ett år. Grovt: fängelse i lägst sex månader och högst fyra år.'],
 ['Båda har böter i skalan','Det grova brottet har inte böter i skalan.'],
 ['Det grova brottet börjar på fängelse ett år','Minimistraffet är sex månader.'],
 ['Det finns inget grovt egenmäktigt förfarande','Det finns i 8 kap. 8 § andra stycket.']],s:'BrB 8:8'}
];

// ============================== 8 kap. 9 § Självtäkt ==============================
sets['v03-sjalvtakt']=[
{t:'typ',n:1,q:'En hyresvärd anser att hyresgästen ska flytta och byter därför själv lås på lägenheten medan hyresgästen är på jobbet, i stället för att vända sig till Kronofogden. Vilket brott?',a:[
 [sj,'Hyresvärden rubbar hyresgästens besittning för att själv ta sig rätt. Det är självtäkt.'],
 [ef,'Åtgärden är i sig egenmäktigt förfarande, men syftet att själv ta sig rätt gör att det bedöms som självtäkt.'],
 [hf,'Det avgörande här är besittningsrubbningen i syfte att ta sig rätt.'],
 ['Inget brott, det är hyresvärdens hus','Äganderätten ger inte rätt att själv avhysa någon. Det ska ske genom Kronofogden.']],s:'BrB 8:9'},
{t:'typ',n:2,q:'En bilfirma har sålt en bil på avbetalning med förbehåll om återtaganderätt. När köparen slutar betala hämtar firman själv bilen på köparens uppfart en natt. Vilket brott?',a:[
 [sj,'Firman tar bilen ur köparens besittning för att själv ta sig rätt, i stället för att begära handräckning.'],
 [st,'Firman tar inte bilen för att tillägna sig något den saknar rätt till. Den vill göra sin återtaganderätt gällande.'],
 [tf,'Syftet är inte att olovligen bruka bilen utan att ta sig rätt.'],
 ['Inget brott, firman har återtaganderätt','Rätten finns, men den får inte verkställas på egen hand.']],s:'BrB 8:8–9'},
{t:'typ',n:2,q:'Ett arrende har upphört, men arrendatorn brukar fortfarande marken. Fastighetsägaren plöjer då upp ett område av marken utan arrendatorns medgivande. Hur bedömde HD gärningen?',a:[
 [sj,'Ägaren rubbade arrendatorns besittning för att själv ta sig rätt, och det bedömdes som självtäkt.'],
 [sk,'Det avgörande var besittningsrubbningen i syfte att ta sig rätt.'],
 ['Inget brott, eftersom arrendet hade upphört','Arrendatorn hade fortfarande besittningen. Ägaren skulle ha gått den rättsliga vägen.'],
 [ef,'Syftet att ta sig rätt gör att gärningen bedöms som självtäkt.']],s:'NJA 1984 s. 315'},
{t:'ovrigt',n:1,q:'Vad skiljer självtäkt från egenmäktigt förfarande?',a:[
 ['Syftet: åtgärden vidtas för att själv ta sig rätt','Självtäkt är en sådan åtgärd som avses i 8 kap. 8 § men som görs för att själv ta sig rätt.'],
 ['Självtäkt kräver våld','Våld är inget rekvisit.'],
 ['Självtäkt gäller bara fastigheter','Den kan avse också lös egendom.'],
 ['Självtäkt har strängare straff','Det är tvärtom. Självtäkt har böter eller fängelse i högst sex månader, egenmäktigt förfarande högst ett år.']],s:'BrB 8:8–9'},
{t:'stadie',n:2,q:'Är försök till självtäkt straffbart?',a:[
 ['Nej','Självtäkt finns inte med i uppräkningen i 8 kap. 12 §.'],
 ['Ja','8 kap. 12 § nämner inte självtäkt.'],
 ['Ja, om våld används','Det finns inget sådant undantag.'],
 ['Bara förberedelse','Inget förstadium till självtäkt är straffbart.']],s:'BrB 8:12'}
];

// ============================== 8 kap. 10 § Olovlig energiavledning ==============================
sets['v03-olovlig-energiavledning']=[
{t:'typ',n:1,q:'En villaägare kopplar in en ledning förbi elmätaren så att en del av förbrukningen inte registreras. Vilket brott?',a:[
 [en,'Han avleder olovligen elektrisk kraft.'],
 [st,'Elektrisk kraft är inte en sak som kan tas, och därför finns en egen bestämmelse.'],
 [sk,'Det avgörande är att el avleds, inte att något skadas.'],
 [ef,'För olovlig avledning av el finns en särskild bestämmelse i 8 kap. 10 §.']],s:'BrB 8:10'},
{t:'typ',n:2,q:'En fastighetsägare kopplar utan avtal in sitt hus på fjärrvärmenätet och värmer huset med det. Vilket brott?',a:[
 [en,'Bestämmelsen gäller också den som olovligen avleder värmeenergi ur ett rörledningssystem för uppvärmning.'],
 [st,'Värmeenergi är inte en sak. Den omfattas av 8 kap. 10 §.'],
 ['Inget brott, bestämmelsen gäller bara el','Bestämmelsen omfattar också värmeenergi i rörledningssystem.'],
 [be,'Ingen vilseleds till en handling. Energin avleds direkt.']],s:'BrB 8:10 första stycket andra meningen'},
{t:'grans',n:2,q:'En person slangar 300 liter diesel ur tanken på en parkerad lastbil. Vilket brott?',a:[
 [st,'Diesel är en sak som kan tas. Med tillägnelseuppsåt och ekonomisk skada är det stöld.'],
 [en,'Olovlig energiavledning gäller elektrisk kraft och värmeenergi i rörledningssystem, inte bränsle.'],
 [tf,'Lastbilen tas inte och brukas inte.'],
 [ef,'Dieseln tas för att behållas och användas, så tillägnelseuppsåt finns.']],s:'BrB 8:1 och 8:10'},
{t:'stadie',n:2,q:'Vilka förstadier till olovlig energiavledning är straffbara?',a:[
 ['Försök och förberedelse','Olovlig energiavledning och grov olovlig energiavledning nämns i 8 kap. 12 §.'],
 ['Inga','Både försök och förberedelse är straffbara.'],
 ['Försök, förberedelse och stämpling','Stämpling är inte straffbar.'],
 ['Bara försök','Även förberedelse är straffbar.']],s:'BrB 8:12'}
];
sets['v03-grov-olovlig-energiavledning']=[
{t:'ovrigt',n:3,q:'Vilken omständighet nämns för grovt egenmäktigt förfarande och grovt tillgrepp av fortskaffningsmedel men INTE för grov olovlig energiavledning?',a:[
 ['Att gärningen har innefattat våld eller hot om brottslig gärning','För grov olovlig energiavledning nämns bara särskilt farlig art, betydande värde och synnerligen kännbar skada.'],
 ['Att gärningen har avsett betydande värde','Det nämns även för grov olovlig energiavledning.'],
 ['Att gärningen har inneburit synnerligen kännbar skada','Det nämns även för grov olovlig energiavledning.'],
 ['Att gärningen har varit av särskilt farlig art','Det nämns även för grov olovlig energiavledning.']],s:'BrB 8:7, 8:8 och 8:10'},
{t:'ovrigt',n:2,q:'Vilka omständigheter ska särskilt beaktas vid bedömningen av om en olovlig energiavledning är grov?',a:[
 ['Särskilt farlig art, betydande värde eller synnerligen kännbar skada','Det är uppräkningen i 8 kap. 10 § andra stycket.'],
 ['Att avledningen pågått längre än ett år','Tiden nämns inte i lagtexten.'],
 ['Att gärningspersonen är elektriker','Yrket nämns inte.'],
 ['Att elen använts i näringsverksamhet','Användningen nämns inte.']],s:'BrB 8:10 andra stycket'}
];

// ============================== Knivlagen (1988:254) ==============================
sets['knivbrott']=[
{t:'typ',n:1,q:'En man går runt i centrum en lördagskväll med en slidkniv i bältet. Han har inget särskilt skäl att ha kniven med sig. Vilket brott?',a:[
 [kn,'Knivar får inte innehas på allmän plats om innehavet inte är befogat.'],
 [vb,'Vapenbrott gäller skjutvapen och annat som vapenlagen omfattar. För knivar gäller knivlagen.'],
 ['Olaga hot','Han hotar ingen. Det är själva innehavet som är brottsligt.'],
 ['Inget brott så länge kniven inte används','Förbudet gäller innehavet. Det krävs inte att kniven används eller att någon skadas.']],s:'Knivlagen 1 och 4 §§'},
{t:'typ',n:2,q:'Utanför en nöjesplats på natten viftar en yngling med en butterflykniv. En kamrat ber att få hålla den och har den i handen några sekunder innan ordningsvakter tar den. Har kamraten begått brott mot knivlagen?',a:[
 ['Ja, det var ett innehav, det var inte befogat och fallet var inte ringa','HD dömde kamraten. En butterflykniv är i princip bara avsedd för våld, och det skedde bland ungdomar på en tid och plats där risken för knivvåld är som störst.'],
 ['Nej, några sekunder är inget innehav','HD bedömde även den korta befattningen som ett innehav.'],
 ['Nej, kniven var inte hans','Äganderätten saknar betydelse. Förbudet gäller innehav.'],
 ['Nej, det är ett ringa fall','Med hänsyn till knivens art och till tid och plats var fallet inte ringa.']],s:'NJA 1998 s. 604 (Butterflykniven)'},
{t:'typ',n:2,q:'En 16-åring har ett multiverktyg med ett litet knivblad undanstoppat i handskfacket på sin A-traktor, för att kunna laga fordonet. Har han begått brott mot knivlagen?',a:[
 ['Nej, innehavet är befogat','HD frikände. Kniven var liten, en del av ett verktyg med naturlig användning för fordonet, och inget talade för någon påtaglig risk att den skulle användas som vapen. Åldern ändrade inte bedömningen.'],
 ['Ja, knivar får aldrig finnas i fordon på allmän plats','Förbudet gäller inte befogade innehav, och för fordon ska bedömningen vara mycket nyanserad.'],
 ['Ja, eftersom han är under 18 år','Åldern ledde inte till någon annan bedömning.'],
 ['Nej, knivlagen gäller inte i fordon','Lagen gäller i fordon på allmän plats, men innehavet var befogat.']],s:'NJA 2023 s. 1052 (Multiverktyget)'},
{t:'typ',n:2,q:'En snickare åker buss hem från bygget med sin arbetskniv nedpackad i verktygsväskan. Har han begått brott mot knivlagen?',a:[
 ['Nej, innehavet är befogat','Innehav av kniv är som regel befogat om den behövs för arbete, också på väg till och från arbetet.'],
 ['Ja, bussen är allmän plats','Platsen omfattas, men förbudet gäller inte befogade innehav.'],
 ['Ja, om bladet är längre än tio centimeter','Lagen har ingen sådan längdgräns.'],
 ['Ja, men det är ringa','Frågan om ringa fall uppkommer först när innehavet inte är befogat.']],s:'Knivlagen 1 § andra stycket; NJA 2026 s. 117 p. 7'},
{t:'grans',n:3,q:'En man ska vara åhörare vid en rättegång. I säkerhetskontrollen hittas en fällkniv med knappt fyra centimeters blad i hans jackficka. Den hade blivit kvar där sedan en fisketur och han visste inte om den. Hur bedömde HD saken?',a:[
 ['Inget brott: innehavet var obefogat och oaktsamt men ett ringa fall','Kniven var en mindre fickkniv, och inget tydde på att den kunde komma att användas som vapen. Ringa fall utgör inte brott.'],
 ['Oaktsamt brott mot knivlagen','Så blev det i ett annat av målen, där kniven hade sju centimeters blad och ägaren redan en gång hade upptäckt och glömt den.'],
 ['Inget brott, eftersom innehavet var befogat','HD ansåg inte att innehavet var befogat. Det var regeln om ringa fall som gav ansvarsfrihet.'],
 ['Grovt brott, eftersom platsen var en domstol','Ett oaktsamt brott kan inte vara grovt, och kniven var liten.']],s:'NJA 2026 s. 117 III (Knivinnehavet I–IV)'},
{t:'grans',n:3,q:'En annan åhörare har en fällkniv med omkring sju centimeters blad i ryggsäcken när han går in i tingsrätten. Han lade dit den en månad tidigare, upptäckte den senare under en resa men glömde att ta ur den. Hur bedömde HD saken?',a:[
 ['Oaktsamt brott mot knivlagen','Kniven var inte en sådan mindre fickkniv som normalt faller utanför förbudet, innehavet var inte befogat och oaktsamheten var inte så obetydlig att fallet var ringa.'],
 ['Inget brott, ringa fall','Det blev utgången för den som omedvetet hade en kniv med knappt fyra centimeters blad. Här var kniven större och oaktsamheten tydligare.'],
 ['Uppsåtligt brott mot knivlagen','Han hade glömt kniven. Det bedömdes som oaktsamhet.'],
 ['Inget brott, eftersom han inte hade uppsåt','Också oaktsamma innehav är straffbara.']],s:'NJA 2026 s. 117 I (Knivinnehavet I–IV)'},
{t:'ovrigt',n:1,q:'Var gäller knivlagens förbud mot att inneha knivar INTE?',a:[
 ['I den egna bostaden','Förbudet gäller allmän plats, skolområde för grundskola eller gymnasium och fordon på allmän plats.'],
 ['På allmän plats','Där gäller förbudet.'],
 ['Inom skolområde där grundskole- eller gymnasieundervisning bedrivs','Där gäller förbudet.'],
 ['I fordon på allmän plats','Där gäller förbudet.']],s:'Knivlagen 1 § första stycket'},
{t:'vem',n:2,q:'En 19-åring förvarar en springkniv i en byrålåda hemma. Är det brott mot knivlagen?',a:[
 ['Ja, springknivar och springstiletter får inte innehas av personer under 21 år','Förbudet i 1 § tredje stycket gäller oavsett plats.'],
 ['Nej, förbudet gäller bara allmän plats','Det gäller knivar i allmänhet. För springknivar finns ett eget förbud för den som är under 21 år.'],
 ['Nej, han är över 18 år','Åldersgränsen är 21 år.'],
 ['Nej, innehav i hemmet är alltid befogat','Undantaget för befogat innehav gäller förbudet i första stycket, inte åldersförbudet i tredje stycket.']],s:'Knivlagen 1 § tredje stycket'},
{t:'vem',n:2,q:'En butik har knogjärn och kaststjärnor till försäljning i sitt sortiment. Är det brott mot knivlagen?',a:[
 ['Ja, sådana föremål får inte saluhållas','Knogjärn, kaststjärnor och liknande föremål samt springknivar får inte saluhållas, och inte överlåtas till personer under 21 år.'],
 ['Nej, förbudet gäller bara innehav','2 § förbjuder också överlåtelse till den som är under 21 år och saluhållande.'],
 ['Nej, om butiken bara säljer till vuxna över 21 år','Saluhållandet är förbjudet i sig.'],
 ['Nej, knivlagen gäller bara knivar','Lagen gäller också andra farliga föremål.']],s:'Knivlagen 2 och 4 §§; jfr NJA 2005 s. 523'},
{t:'straff',n:2,q:'Vilken straffskala gäller för brott mot knivlagen som begås av oaktsamhet?',a:[
 ['Böter eller fängelse i högst sex månader','Det står i 4 § andra stycket. Uppsåtligt brott har böter eller fängelse i högst ett år.'],
 ['Böter eller fängelse i högst ett år','Det är skalan för uppsåtligt brott.'],
 ['Oaktsamhet är inte straffbart','Också oaktsamma överträdelser är straffbara.'],
 ['Fängelse i lägst sex månader och högst två år','Det är skalan för grovt brott.']],s:'Knivlagen 4 §'},
{t:'ovrigt',n:2,q:'Vad gäller om en överträdelse av knivlagen är ett ringa fall?',a:[
 ['Gärningen utgör inte brott','Det står i 4 § sista stycket. Regeln är tillämplig när innehavet inte är befogat men överträdelsen ändå är mindre allvarlig.'],
 ['Det döms för ringa brott mot knivlagen till penningböter','Det finns ingen ringa grad. Ringa fall är inte brott.'],
 ['Kniven får behållas men böter döms ut','Ringa fall leder inte till något straff.'],
 ['Det blir rapporteftergift men brottet består','Lagen säger att gärningen inte utgör brott.']],s:'Knivlagen 4 § sista stycket; NJA 2026 s. 117 p. 9'},
{t:'grans',n:2,q:'En person bär en oregistrerad pistol på allmän plats. Vilken lag gäller?',a:[
 ['Vapenlagen, i stället för knivlagen','För vapen och andra föremål som vapenlagen är tillämplig på gäller den lagen i stället.'],
 ['Knivlagen, eftersom pistolen är ett farligt föremål','Knivlagen viker för vapenlagen enligt 3 §.'],
 ['Båda lagarna samtidigt','Vapenlagen gäller i stället för knivlagen.'],
 ['Ordningslagen','Innehavet av skjutvapnet regleras i vapenlagen.']],s:'Knivlagen 3 §'}
];
sets['grovt-knivbrott']=[
{t:'straff',n:1,q:'Vilken straffskala har grovt brott mot knivlagen?',a:[
 ['Fängelse i lägst sex månader och högst två år','Det står i 4 § tredje stycket knivlagen.'],
 ['Böter eller fängelse i högst ett år','Det är skalan för uppsåtligt brott av normalgraden.'],
 ['Böter eller fängelse i högst sex månader','Det är skalan för oaktsamt brott.'],
 ['Fängelse i lägst sex månader och högst fyra år','Minimistraffet stämmer, men maximistraffet för grovt brott mot knivlagen är två år.']],s:'Knivlagen 4 §'},
{t:'grans',n:3,q:'En man kontrolleras av polis sent en eftermiddag i ett sällskap på omkring åtta personer. Han har en fällkniv med tio centimeters blad lättillgängligt i byxlinningen och är narkotikapåverkad. Det finns inte så mycket folk på platsen. Hur bedömde HD brottet?',a:[
 ['Brott mot knivlagen av normalgraden','Omständigheterna var försvårande, men inte i sådan grad att brottet var grovt.'],
 ['Grovt brott mot knivlagen','Det var hovrättens bedömning, men HD ändrade den. Ribban för grovt brott ligger högre.'],
 ['Inget brott, ringa fall','Innehavet var uppsåtligt, obefogat och försvårat av flera omständigheter.'],
 ['Oaktsamt brott','Han visste att han bar kniven.']],s:'NJA 2026 s. 117 II (Knivinnehavet I–IV)'},
{t:'ovrigt',n:2,q:'Vilken av de här omständigheterna nämns INTE i 4 § knivlagen som något som särskilt ska beaktas för grovt brott?',a:[
 ['Att innehavaren är under 18 år','Åldern nämns inte bland omständigheterna.'],
 ['Att föremålet har innehafts i ett sammanhang där det kan befaras komma till användning vid angrepp på någons liv, hälsa eller trygghet','Det är punkt 1.'],
 ['Att föremålet har varit av särskilt farlig beskaffenhet','Det är punkt 2.'],
 ['Att innehavet har avsett flera föremål','Det är punkt 3.']],s:'Knivlagen 4 § tredje stycket'},
{t:'ovrigt',n:2,q:'Kan ett brott mot knivlagen som begås av oaktsamhet bedömas som grovt?',a:[
 ['Nej, grovt brott förutsätter ett uppsåtligt brott','4 § tredje stycket gäller ”ett brott som avses i första stycket”, alltså det uppsåtliga brottet.'],
 ['Ja, om kniven är stor','Storleken hjälper inte när uppsåt saknas.'],
 ['Ja, om det sker på en skola','Platsen kan beaktas, men bara vid uppsåtligt brott.'],
 ['Ja, vid grov oaktsamhet','Lagen gör ingen sådan skillnad.']],s:'Knivlagen 4 §'},
{t:'ovrigt',n:3,q:'Vilka föremål har enligt förarbetena ”särskilt farlig beskaffenhet”?',a:[
 ['Större föremål som yxor och svärd, springknivar och gatustridsvapen samt föremål som är gjorda för att vara lätta att dölja','Det som avgör är föremålets effekt vid brottslig användning, dess konstruktion och utformning.'],
 ['Alla knivar med blad över sex centimeter','Det finns ingen sådan längdgräns.'],
 ['Bara skjutvapen','Skjutvapen omfattas av vapenlagen.'],
 ['Alla knivar som bärs dolda','Hur kniven bärs hör till punkten om särskilt farlig art, inte till föremålets beskaffenhet.']],s:'Prop. 2021/22:192 s. 25, återgiven i NJA 2026 s. 117 II p. 17'},
{t:'ovrigt',n:3,q:'Krävs det konkret fara för att punkten om ”sammanhang där föremålet kan befaras komma till användning” ska vara tillämplig?',a:[
 ['Nej, det räcker att föremålet innehas i ett sammanhang där det typiskt sett finns en sådan fara','Det kan vara platser där kriminell verksamhet bedrivs, där alkohol eller narkotika brukas eller där många människor vistas.'],
 ['Ja, någon måste ha blivit hotad','Hot krävs inte.'],
 ['Ja, polisen måste ha sett kniven dras','Det krävs inte.'],
 ['Ja, det måste finnas en utpekad måltavla','Det krävs inte.']],s:'Prop. 2021/22:192 s. 24 f., återgiven i NJA 2026 s. 117 II p. 16'}
];

window.BK_OVNING_DATA26={checked:'2026-12-30',skipAuto:['knivbrott','grovt-knivbrott'],sets,lawHash:{"stold":"12re47o","ringa-stold":"ezxvqs","grov-stold":"1o4zpwa","inbrottsstold":"1lslh8a","ran":"gkb4qv","grovt-ran":"ie2h2q","v03-tillgrepp-av-fortskaffningsmedel":"ki26pu","v04-ringa-tillgrepp-av-fortskaffningsmedel":"18xnk76","v03-grovt-tillgrepp-av-fortskaffningsmedel":"1wsiglq","v03-egenmaktigt-forfarande":"aewgz0","v03-grovt-egenmaktigt-forfarande":"1kdyb8i","v03-sjalvtakt":"znn1wy","v03-olovlig-energiavledning":"3uerkq","v03-grov-olovlig-energiavledning":"1pjowi8","knivbrott":"eztiga","grovt-knivbrott":"1o4fe5a"}};
})();
