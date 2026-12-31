/* Brottskatalog 2.9 – frågor till Lär dig brotten: brottsbalken 3, 4, 6, 8, 9, 12 och 17 kap., knivlagen och tvångsmedlen i rättegångsbalken 23–28 kap.
 *
 * Varje fråga: t = typ (typ, grans, straff, vem, atal, stadie, ovrigt), n = nivå 1–3, q = frågan,
 * a = svarsalternativ som [text eller @brotts-id, förklaring]. Det FÖRSTA alternativet är det rätta; appen blandar ordningen.
 * s = källa som visas under förklaringen. Typexempel har också k = p (praxis), f (förarbeten) eller e (eget exempel ur lagtexten).
 *
 * Frågorna om 8 kap. och knivlagen är blindgranskade av en oberoende granskare (ChatGPT) 2026-12-30: 183 av 187 svar stämde med facit. Ett facit var fel
 * (NJA 1994 s. 732, struket), ett eget exempel om självtäkt ströks och ett tjugotal frågetexter förtydligades.
 *
 * Frågorna om 3, 4, 6, 9, 12 och 17 kap. och om tvångsmedlen är blindgranskade på samma sätt 2026-12-31: 914 av 917 svar stämde med facit.
 * Ett facit var fel (NJA 2025 s. 326, där frågan byggde på den skiljaktiga meningen; rättad och flyttad till grovt barnfridsbrott),
 * två egna exempel skrevs om (olaga tvång, tagande av olovlig väg) och ett hundratal frågetexter förtydligades efter granskarens anmärkningar.
 *
 * Regler för innehållet (scripts/v28_innehall_test.mjs kontrollerar de som går att kontrollera):
 *  – Rätt svar ska följa direkt av lagtexten, av förarbetena eller av ett avgörande. Inga egna bedömningar i gråzoner.
 *  – Ett typexempels frågetext beskriver vad personen gjorde, hämtat ur avgörandets gärningsbeskrivning när det finns ett.
 *    Brottsnamn och deras verbformer får inte stå i frågetexten.
 *  – Varje felaktigt alternativ faller på ett namngivet rekvisit, och förklaringen säger vilket.
 *  – Ett rättsfall anges bara om domstolens egna skäl är lästa och antecknade i källbladet (kallor/blad/). Sidorna hos
 *    lagen.nu innehåller också underrätternas domar, föredragandens förslag och skiljaktiga meningar, som kan ha en annan utgång.
 *  – Äldre avgöranden används inte när lagtexten har ändrats på den punkt de gäller (se anteckningarna i källbladet).
 *  – Vid gradindelade brott frågar typexemplen efter utgångspunkten, eftersom en samlad bedömning alltid görs.
 *  – Ett brott som inte kan få sex säkra typexempel står i farre med skälet. Hellre färre än gissade.
 * Frågor om straffskalan och tvångsmedel skapas ur brottskorten i ovning-26.js. skipAuto = kort där kortets straffskala inte räcker som facit.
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
{t:'typ',k:'e',n:1,q:'En person tar en olåst cykel värd 6 000 kr utanför en affär och cyklar hem med den för att behålla den. Vilket brott?',a:[
 [st,'Han tar olovligen något som tillhör någon annan, med uppsåt att behålla det, och ägaren förlorar cykelns värde. Det är alla rekvisit för stöld.'],
 [tf,'Tillgrepp av fortskaffningsmedel gäller bara motordrivna fordon, och bara när gärningen inte är stöld. Här finns dessutom uppsåt att behålla cykeln.'],
 [ef,'Egenmäktigt förfarande gäller bara ”i annat fall än som anges i detta kapitel”. Eftersom han har uppsåt att behålla cykeln är det stöld.'],
 [of,'Olovligt förfogande förutsätter att han redan hade cykeln i sin besittning, till exempel som lånad eller hyrd. Här tog han den.']],s:'BrB 8:1, 8:7 och 8:8'},
{t:'typ',k:'p',n:1,q:'En kund lägger varor för 2 400 kr i sin ryggsäck i en butik och går ut förbi kassorna utan att betala. Vilket brott?',a:[
 [st,'Det är ett butikstillgrepp över värdegränsen 1 500 kr, och inget annat gör brottet grovt. Då är det stöld av normalgraden.'],
 [rs,'Vid butikstillgrepp går gränsen mellan ringa stöld och stöld vid 1 500 kr. 2 400 kr ligger över den.'],
 [be,'Bedrägeri kräver att någon vilseleds till en handling. Här tar kunden varorna själv utan att någon i butiken gör något på grund av en lögn.'],
 [gs,'Inget av det som särskilt ska beaktas för grov stöld finns här: varorna bars inte av någon, inget vapen, ingen systematik och inget betydande värde.']],s:'BrB 8:1–2; NJA 2025 s. 1024'},
{t:'typ',k:'p',n:2,q:'På en dansrestaurang tar en person 140 kr ur en handväska som ägaren har lämnat vid bordet medan hon dansar. Vilket brott?',a:[
 [st,'HD har slagit fast att ett sådant tillgrepp i regel är stöld även när summan är liten. Den som tar utnyttjar att väskor lämnas utan tillsyn, och intrånget i ägarens integritet är inte obetydligt.'],
 [rs,'Det låga värdet räcker inte. Vid ringa stöld vägs också övriga omständigheter in, och HD bedömde just den här situationen som stöld.'],
 [fy,'Fyndförseelse gäller hittegods. Pengarna låg i ägarens väska och var inte borttappade.'],
 [ef,'Egenmäktigt förfarande gäller tillgrepp utan uppsåt att behålla saken. Här tar personen pengarna för egen del.']],s:'NJA 1995 s. 561'},
{t:'typ',k:'p',n:2,q:'En man släpps in i en bostad för att hjälpa till att bära ett piano. Medan ägaren är i rummet intill tar han ägarens plånbok ur en jacka i hallen och går. Vilket brott?',a:[
 [st,'HD bedömde detta som stöld av normalgraden. Plånboken var inte i ägarens omedelbara närhet, och att han utnyttjade att han blivit insläppt gjorde inte i sig brottet grovt.'],
 [ib,'Inbrottsstöld kräver intrång i bostaden. Han var insläppt av ägaren.'],
 [gs,'Ägaren var i ett annat rum, så plånboken var inte i hennes omedelbara närhet. HD fann inte heller gärningen särskilt hänsynslös.'],
 [rs,'Tillgreppet skedde i någons hem och avsåg plånbok med kort och kontanter. HD såg gärningen som allvarlig och dömde för stöld.']],s:'NJA 2024 s. 12 (Pianobäraren)'},
{t:'typ',k:'f',n:3,q:'På ett tåg tar en person en resväska med en dator värd 12 000 kr från bagagehyllan i vagnens ände. Ägaren sitter längre in i vagnen. Vilket brott är utgångspunkten?',a:[
 [st,'Väskan stod inte i ägarens omedelbara närhet, eftersom ägaren hade lämnat den i bagagehyllan i vagnens ände. Förarbetena nämner just det exemplet. Utan annan försvårande omständighet är det stöld.'],
 [gs,'Grov stöld på den grunden kräver att saken bars av ägaren eller fanns i hans eller hennes omedelbara närhet, till exempel vid fötterna. En väska i bagagehyllan i vagnens ände räknas inte dit.'],
 [rs,'Värdet är långt över vad som kan vara ringa.'],
 [ef,'Personen tar väskan för att behålla den. Med tillägnelseuppsåt är det stöld och inte egenmäktigt förfarande.']],s:'Prop. 2016/17:131 s. 92; BrB 8:1 och 8:4'},
{t:'ovrigt',n:1,q:'Vilket uppsåt krävs för stöld utöver uppsåt till själva tillgreppet?',a:[
 ['Uppsåt att tillägna sig det tagna','Stöld kräver tillägnelseuppsåt: gärningspersonen ska vilja behålla saken eller förfoga över den som sin egen.'],
 ['Det räcker att vilja använda saken en stund','Den som tar något bara för att använda det tillfälligt saknar tillägnelseuppsåt. Då blir det i stället egenmäktigt förfarande eller, för motorfordon, tillgrepp av fortskaffningsmedel.'],
 ['Grov oaktsamhet räcker','Stöld är ett uppsåtligt brott. Det finns ingen oaktsam stöld.'],
 ['Uppsåt att skada ägaren personligen','Tillgreppet ska innebära ekonomisk skada, men något syfte att skada ägaren krävs inte.']],s:'BrB 8:1 och 1:2'},
{t:'ovrigt',n:2,q:'Vad menas med att tillgreppet ska ”innebära skada” för att vara stöld?',a:[
 ['Ekonomisk skada: det tagna ska ha ett marknadsvärde eller representera ett förmögenhetsvärde','Så har HD beskrivit skaderekvisitet. Saknar det tagna ett sådant värde är tillgreppet inte stöld.'],
 ['Att ägaren får kostnader eller besvär för att ersätta det som togs','Det avgörande är att det tagna har ett ekonomiskt värde, inte vilka utgifter ägaren får.'],
 ['Att ägaren förlorar något som har ett personligt värde för honom eller henne','Ett rent affektionsvärde räcker inte. Det tagna ska ha ett marknadsvärde eller representera ett förmögenhetsvärde.'],
 ['Att det tagna förstörs eller försämras så att det inte kan användas','Skadan ligger i att ägaren förlorar något av ekonomiskt värde. Saken behöver inte förstöras.']],s:'NJA 2007 s. 345; NJA 1993 s. 480'},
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
{t:'atal',n:2,q:'Under ett besök hos sin bror tar en man broderns klocka från ett bord och behåller den. Brottet är stöld av normalgraden. Vad gäller för åtal?',a:[
 ['Åklagaren får väcka åtal bara om brodern har angett brottet eller åtal är påkallat ur allmän synpunkt','Stöld mot syskon och andra närstående omfattas av åtalsbegränsningen i 8 kap. 13 §.'],
 ['Åklagaren får väcka åtal utan särskilda förutsättningar, eftersom stöld hör under allmänt åtal','Så är det normalt, men när brottet riktas mot en närstående gäller åtalsbegränsningen i 8 kap. 13 §.'],
 ['Åklagaren får väcka åtal bara om brodern har angett brottet och åtal dessutom är påkallat ur allmän synpunkt','Villkoren är alternativa. Det räcker med ett av dem.'],
 ['Bara brodern själv får väcka åtal, eftersom brottet har begåtts inom familjen','Åklagaren får väcka åtal om brodern anger brottet eller om åtal är påkallat ur allmän synpunkt.']],s:'BrB 8:13'}
];

// ============================== 8 kap. 2 § Ringa stöld ==============================
sets['ringa-stold']=[
{t:'typ',k:'e',n:1,q:'En person stoppar en chokladkaka för 25 kr i fickan i en butik och går ut förbi kassan utan att betala. Vilket brott?',a:[
 [rs,'Rekvisiten för stöld är uppfyllda, men värdet är mycket lågt och inget annat talar emot att brottet är ringa.'],
 [st,'Värdet ligger långt under gränsen 1 500 kr för butikstillgrepp, och det finns inga försvårande omständigheter.'],
 [fy,'Fyndförseelse gäller hittegods. Varan stod i butikens hylla.'],
 [be,'Ingen i butiken har vilseletts till någon handling. Personen tar varan själv.']],s:'BrB 8:2'},
{t:'typ',k:'p',n:2,q:'En kund går på impuls ut ur en butik med varor för 1 400 kr utan att betala. Inga hjälpmedel används. Vilket brott?',a:[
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
 ['Ja, eftersom värdet ligger långt under gränsen för ringa stöld','Värdet avgör inte ensamt. Tillgrepp efter intrång i bostad är inte ringa stöld ens om värdet är obetydligt.'],
 ['Ja, eftersom dörren var olåst och ingenting bröts upp','Också den som går in genom en olåst dörr gör intrång i bostaden.'],
 ['Ja, om ingen var hemma och ingen blev skrämd','Det saknar betydelse om någon var hemma. Intrånget i bostaden gör att stölden inte är ringa.']],s:'Prop. 2020/21:52 s. 113; BrB 8:4 a'}
];

// ============================== 8 kap. 4 § Grov stöld ==============================
sets['grov-stold']=[
{t:'typ',k:'e',n:1,q:'I trängseln på en buss lirkar en person upp plånboken ur en medpassagerares innerficka. Vilket brott är utgångspunkten?',a:[
 [gs,'Tillgreppet avser en sak som någon bar på sig. Det är den första omständigheten som särskilt ska beaktas enligt 8 kap. 4 §.'],
 [st,'Stöld av normalgraden blir det om inget talar för grovt brott. Här bar offret plånboken på sig.'],
 [ran,'Rån kräver våld på person eller hot som innebär trängande fara. Fickstölden sker i smyg.'],
 [rs,'Att saken bars på kroppen gör brottet allvarligare, inte lindrigare, oavsett vad plånboken innehöll.']],s:'BrB 8:4 andra stycket; jfr NJA 2009 s. 559 (Fickstölden)'},
{t:'typ',k:'f',n:1,q:'En kafégäst har sin ryggsäck på golvet vid fötterna. En person vid bordet intill drar till sig ryggsäcken och går ut med den. Vilket brott är utgångspunkten?',a:[
 [gs,'Ryggsäcken fanns i ägarens omedelbara närhet. Förarbetena anger att tillgrepp av väskor som ställts vid fötterna som utgångspunkt ska bedömas som grova.'],
 [st,'Sedan 2017 räcker det att saken fanns i ägarens omedelbara närhet. Den behöver inte bäras.'],
 [ran,'Inget våld eller hot förekommer.'],
 [ef,'Personen tar ryggsäcken för att behålla den, och då är det ett stöldbrott.']],s:'BrB 8:4 andra stycket; prop. 2016/17:131 s. 92; NJA 2021 s. 740 (Kaféstölden)'},
{t:'typ',k:'f',n:2,q:'En äldre kvinna går med rullator. I rullatorns främre korg ligger hennes handväska. En person går förbi, tar väskan ur korgen och fortsätter. Vilket brott är utgångspunkten?',a:[
 [gs,'En handväska i rullatorns främre korg är förarbetenas eget exempel på en sak i ägarens omedelbara närhet.'],
 [st,'Väskan var under kvinnans omedelbara kontroll, och det är en omständighet som talar för grovt brott.'],
 [ran,'Det sägs inget om våld eller hot. Hade väskan ryckts från henne med våld kunde frågan om rån ha uppkommit.'],
 [rs,'En väska under ägarens omedelbara kontroll är en försvårande omständighet.']],s:'Prop. 2016/17:131 s. 92'},
{t:'grans',n:3,q:'En kund lämnar sin handväska i kundvagnen och går till en annan gång i butiken för att hämta en vara. Under tiden tar någon väskan. Fanns väskan i ägarens omedelbara närhet?',a:[
 ['Nej, ägaren hade avlägsnat sig från väskan','Förarbetena anger just detta som exempel på när saken inte är i ägarens omedelbara närhet. Utan annan försvårande omständighet är utgångspunkten stöld.'],
 ['Ja, väskan låg i hennes kundvagn','Det avgörande är den fysiska närheten mellan ägaren och saken i stunden, inte vems vagnen är.'],
 ['Ja, allt i en butik räknas','Platsen avgör inte. Närheten mellan ägaren och saken avgör.'],
 ['Frågan saknar betydelse för rubriceringen','Omedelbar närhet är en av de omständigheter som särskilt ska beaktas för grov stöld.']],s:'Prop. 2016/17:131 s. 92'},
{t:'ovrigt',n:2,q:'En av omständigheterna i 8 kap. 4 § andra stycket finns. Måste stölden då bedömas som grov?',a:[
 ['Nej, en samlad bedömning ska alltid göras','Uppräkningen är utgångspunkten, men det är inte nödvändigt att bedöma brottet som grovt bara för att en omständighet finns.'],
 ['Ja, omständigheterna är bindande','De ska ”särskilt beaktas”. De är inte rekvisit som automatiskt ger grovt brott.'],
 ['Ja, om två omständigheter finns','Det finns ingen sådan regel. Bedömningen är samlad.'],
 ['Nej, uppräkningen saknar betydelse','Rubriceringen tar sin utgångspunkt i de uppräknade omständigheterna.']],s:'NJA 2024 s. 12 p. 8; NJA 2016 s. 1143 p. 16–17'},
{t:'grans',n:2,q:'Före 2021 var intrång i bostad en omständighet som talade för grov stöld. Vad gäller i dag som huvudregel för en stöld efter intrång i en bostad?',a:[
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
 ['Åtal kan inte väckas alls','Allmänt åtal gäller utan begränsning.']],s:'BrB 8:13'}
];

// ============================== 8 kap. 4 a § Inbrottsstöld ==============================
sets['inbrottsstold']=[
{t:'typ',k:'e',n:1,q:'En person bryter upp ytterdörren till en lägenhet och tar smycken och en dator. Vilket brott?',a:[
 [ib,'Stölden sker efter intrång i en bostad. Det är inbrottsstöld enligt 8 kap. 4 a §.'],
 [gs,'Sedan 2021 är stöld efter intrång i bostad ett eget brott. Även om värdet är betydande ska bara dömas för inbrottsstöld.'],
 [st,'Intrånget i bostaden gör att det inte är stöld av normalgraden.'],
 [hf,'Intrånget är också ett hemfridsbrott, men det konsumeras normalt av inbrottsstölden.']],s:'BrB 8:4 a; prop. 2020/21:52 s. 113'},
{t:'typ',k:'f',n:2,q:'En person går in i en villa genom en olåst altandörr medan familjen sover och tar en väska i hallen. Vilket brott?',a:[
 [ib,'Det krävs inget inbrott i ordets vardagliga mening. Det räcker att stölden sker efter intrång i bostaden.'],
 [st,'Att dörren var olåst gör inte brottet till stöld av normalgraden. Intrånget i bostaden är avgörande.'],
 [gs,'Intrång i bostad hör sedan 2021 till inbrottsstöld, inte till grov stöld.'],
 [ef,'Väskan tas för att behållas. Med tillägnelseuppsåt är det ett stöldbrott.']],s:'BrB 8:4 a; prop. 2020/21:52 s. 62 (med hänvisning till prop. 1987/88:14 s. 7–9)'},
{t:'typ',k:'p',n:2,q:'En kvinna tränger sig in i en äldre mans lägenhet på ett serviceboende genom att påstå att hon är vikarie från vårdcentralen. Hon tar sex trisslotter värda 180 kr. Vilket brott?',a:[
 [ib,'Hovrätten dömde för inbrottsstöld. Det låga värdet gjorde inte gärningen mindre allvarlig, eftersom hon trängde in i mannens bostad när han var hemma och utnyttjade hans utsatta läge.'],
 [rs,'Tillgrepp efter intrång i bostad ska inte bedömas som ringa stöld ens när värdet är obetydligt.'],
 [st,'Undantaget för gärningar av mindre allvarlig art ska tillämpas restriktivt och var inte aktuellt här.'],
 [be,'Lögnen användes för att komma in. Själva lotterna tog hon själv, och då är det ett tillgreppsbrott.']],s:'RH 2021:17; prop. 2020/21:52 s. 113'},
{t:'typ',k:'f',n:2,q:'En person bryter upp ett fönster till ett fritidshus under vintern och tar en tv. Vilket brott?',a:[
 [ib,'Med bostad avses i första hand permanentbostäder och fritidshus. Stöld efter intrång i ett fritidshus är alltså inbrottsstöld.'],
 [st,'Fritidshus räknas som bostad även när ingen är där.'],
 [gs,'Intrång i bostad hör sedan 2021 till inbrottsstöld.'],
 [sk,'Fönstret skadas, men huvudbrottet är stölden efter intrång.']],s:'BrB 8:4 a; prop. 2016/17:131 s. 91 och prop. 2020/21:52 s. 113'},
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
 ['Då döms för inbrottsstöld, men straffet får sättas under minimistraffet','Då döms inte alls för inbrottsstöld utan för annat brott som gärningen innefattar.'],
 ['Då döms alltid för ringa stöld, oavsett vad gärningen i övrigt innefattar','Det döms för det brott som gärningen innefattar. Undantaget ska dessutom tillämpas restriktivt.'],
 ['Då är gärningen fri från ansvar, eftersom inbrottsstöld saknar ringa grad','Gärningen blir inte straffri. Det döms för annat brott som gärningen innefattar.']],s:'BrB 8:4 a andra stycket; prop. 2020/21:52 s. 113'},
{t:'stadie',n:2,q:'Vilka förstadier till inbrottsstöld är straffbara?',a:[
 ['Försök, förberedelse och stämpling','Alla tre nämns i 8 kap. 12 §.'],
 ['Bara försök','Också förberedelse och stämpling är straffbara.'],
 ['Försök och förberedelse','Det gäller stöld av normalgraden. För inbrottsstöld är även stämpling straffbar.'],
 ['Inga','Inbrottsstöld har samma förstadier som grov stöld.']],s:'BrB 8:12'}
];

// ============================== 8 kap. 5 § Rån ==============================
sets['ran']=[
{t:'typ',k:'e',n:1,q:'En man håller fram en kniv mot en kassör och säger åt henne att lämna över pengarna i kassan. Hon gör det. Vilket brott?',a:[
 [ran,'Han tvingar till sig pengarna med ett hot som innebär trängande fara. Det är rån.'],
 [up,'Vid utpressning är tvånget lindrigare. När hotet innebär trängande fara är det rån.'],
 [gs,'Det avgörande är råntvånget. Med hot om trängande fara är gärningen rån och inte grov stöld.'],
 [ot,'Olaga tvång är uppfyllt men konsumeras, eftersom tvånget ger honom vinning och är av det slag som krävs för rån.']],s:'BrB 8:5 första stycket'},
{t:'typ',k:'e',n:1,q:'En person slår ner en man på gatan för att komma åt hans mobiltelefon, tar den och springer. Vilket brott?',a:[
 [ran,'Han stjäl med våld på person. Våldet används för att genomföra tillgreppet.'],
 [st,'Våldet mot personen gör att det inte stannar vid stöld.'],
 [up,'Utpressning bygger på att offret förmås till en handling genom lindrigare tvång. Här används våld för att ta saken.'],
 [mi,'Misshandeln ingår i rånet och döms inte ut som det enda brottet.']],s:'BrB 8:5 första stycket 1'},
{t:'typ',k:'p',n:2,q:'En man tar två dvd-filmer för 118 kr i ett varuhus. När en butikskontrollant stoppar honom efter kassan slår han kontrollanten fem–sex gånger med knytnäven i ansiktet och huvudet och knäar honom i bröstet för att komma undan med filmerna. Vilket brott?',a:[
 [ran,'Det är motvärnsfallet av rån: han har begått stöld, anträffats på bar gärning och satt sig till motvärn med våld mot den som ville ta tillbaka varorna. HD dömde för rån, trots det låga värdet, eftersom våldet var relativt omfattande.'],
 ['Ringa stöld och misshandel','Så döms när gärningen är av mindre allvarlig art. HD fann att våldet var för omfattande för det.'],
 [gr,'Inget av det som kännetecknar grovt rån finns här, som livsfarligt våld eller svår kroppsskada.'],
 [rs,'Våldet mot kontrollanten gör att det inte stannar vid tillgreppet.']],s:'NJA 2008 s. 900 (Två DVD-filmer); BrB 8:5 andra stycket'},
{t:'typ',k:'e',n:2,q:'En person riktar en leksakspistol som ser äkta ut mot en kioskägare och kräver dagskassan. Ägaren tror att vapnet är äkta och lämnar över pengarna. Vilket brott?',a:[
 [ran,'Det räcker att hotet för den hotade framstår som trängande fara. Vapnet behöver inte vara äkta.'],
 [up,'Hotet framstod för ägaren som omedelbart livsfarligt. Då är det rån.'],
 [be,'Ägaren lämnar pengarna på grund av hotet, inte för att han har blivit lurad till en frivillig affär.'],
 [st,'Hotet gör gärningen till rån.']],s:'BrB 8:5 första stycket'},
{t:'typ',k:'e',n:2,q:'En person säger till en man på en parkering att han blir slagen på en gång om han inte lämnar ifrån sig sitt bankkort. Personen tänker ta ut pengar med kortet. Mannen lämnar över kortet. Vilket brott?',a:[
 [ran,'Att med råntvång tvinga till sig ett betalningsverktyg för att använda det till vinning är sedan 2023 en egen punkt i rånparagrafen.'],
 [up,'Hotet gäller omedelbart våld och innebär trängande fara. Då är det rån.'],
 [st,'Kortet tas genom hot om omedelbart våld, vilket gör gärningen till rån.'],
 [be,'Bedrägeri kan bli aktuellt för uttagen, men att tvinga till sig kortet är rån.']],s:'BrB 8:5 första stycket 3'},
{t:'typ',k:'e',n:2,q:'För att kunna ta en mans värdesaker häller en person i hemlighet sömnmedel i hans drink. När mannen har somnat tar personen hans plånbok och klocka. Vilket brott?',a:[
 [ran,'Att försätta någon i vanmakt eller liknande tillstånd anses lika med våld. Stöld som genomförs så är rån.'],
 [gs,'Sakerna bars visserligen på kroppen, men drogningen räknas som våld och gör gärningen till rån.'],
 [st,'Drogningen likställs med våld på person.'],
 [mi,'Att droga någon kan vara misshandel, men här används det för att stjäla och ingår i rånet.']],s:'BrB 8:5 tredje stycket'},
{t:'grans',n:3,q:'Två män tränger in i en villa, riktar ett skarpladdat vapen mot kvinnan som bor där och tvingar henne att lämna över sina bilnycklar. De vill bara använda bilen för att ta sig därifrån och lämnar den senare. Varför är detta inte rån?',a:[
 ['De hade inte uppsåt att tillägna sig bilen eller nycklarna','Att med råntvång ta en sak för att bruka den, utan uppsåt att tillägna sig den, är inte rån. HD dömde 1992 för grovt olaga tvång och tillgrepp av fortskaffningsmedel. Sedan 2017 ska våld eller hot särskilt beaktas när man bedömer om tillgreppet av fordonet är grovt.'],
 ['Hotet innebar inte trängande fara','Ett skarpladdat vapen som riktas mot den boende är trängande fara. Det som saknades var uppsåt att tillägna sig det som togs.'],
 ['Bilnycklar har inget ekonomiskt värde','Det var inte värdet som avgjorde utan att de bara ville bruka bilen.'],
 ['Gärningen begicks i en bostad','Platsen hindrar inte rån.']],s:'NJA 1992 s. 26; BrB 8:7 andra stycket; prop. 2016/17:131 s. 92'},
{t:'grans',n:3,q:'En man säger till en bekant: ”Betala mig 5 000 kr före fredag, annars kommer jag hem till dig och slår dig.” Den bekante betalar. Varför är detta inte rån?',a:[
 ['Hotet innebär inte trängande fara, eftersom våldet inte är omedelbart förestående','Rån kräver hot som innebär eller framstår som trängande fara. Ett hot om våld längre fram räcker inte. Gärningen kan i stället vara utpressning.'],
 ['Beloppet är för lågt för att gärningen ska kunna vara rån','Rån kräver inget visst belopp. Skälet är att hotet inte innebär trängande fara.'],
 ['De känner varandra, och då är hotet inte tillräckligt allvarligt','Bekantskapen avgör inte. Skälet är att våldet inte är omedelbart förestående.'],
 ['Han tar inte pengarna själv, utan den bekante lämnar över dem','Rån kan också begås genom att någon tvingas lämna ifrån sig något. Skälet är att hotet inte innebär trängande fara.']],s:'BrB 8:5 och 9:4; jfr NJA 2008 s. 900 (hot om att senare komma tillbaka var inte trängande fara)'},
{t:'ovrigt',n:2,q:'En gärning uppfyller rekvisiten för rån men är av mindre allvarlig art. Vad gäller?',a:[
 ['Det döms inte för rån utan för annat brott som gärningen innefattar','Så står det i 8 kap. 5 § fjärde stycket. I rättsfallet Jackan blev det grov stöld.'],
 ['Det döms för rån, men straffet får sättas under minimistraffet','Det döms inte för rån utan för annat brott som gärningen innefattar.'],
 ['Det döms för ringa rån, som har böter i straffskalan','Något ringa rån finns inte. Det döms för annat brott som gärningen innefattar.'],
 ['Gärningen är fri från ansvar, eftersom rån saknar ringa grad','Gärningen blir inte straffri. Det döms för annat brott som gärningen innefattar.']],s:'BrB 8:5 fjärde stycket; NJA 2025 s. 187 (Jackan)'},
{t:'ovrigt',n:3,q:'Vad ska bedömningen av om ett rån är av mindre allvarlig art i första hand utgå från?',a:[
 ['Vilken grad av integritetskränkning brottsoffret har utsatts för','Lindrigt våld eller hot talar för mindre allvarlig art. Flera gärningspersoner eller ett offer med särskilda svårigheter att värja sig talar emot.'],
 ['Vilket värde det som togs hade','Värdet kan ha betydelse, men utgångspunkten är graden av integritetskränkning.'],
 ['Om gärningspersonen tidigare är dömd för liknande brott','Tidigare brottslighet rör påföljden, inte hur gärningen ska rubriceras.'],
 ['Om gärningen var planerad eller begicks spontant','Det kan vägas in, men utgångspunkten är vilken grad av integritetskränkning brottsoffret har utsatts för.']],s:'NJA 2025 s. 187 p. 12'},
{t:'stadie',n:2,q:'Vilken av de här ansvarsformerna i 8 kap. 12 § gäller vid rån men inte vid grov stöld?',a:[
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
{t:'typ',k:'p',n:1,q:'Tre personer drar bakifrån ner en man på gatan, håller för hans mun och går igenom hans fickor. De håller sedan i honom hela vägen hem till hans lägenhet. Där får han stå på knä på toaletten med en handduk över huvudet medan de söker igenom bostaden och tar dator, kamera och bankkort. En av dem tar strypgrepp på honom. Till sist binder de honom till händer och fötter och låser in honom i en garderob. Allt pågår i närmare en timme. Vilket brott?',a:[
 [gr,'HD bedömde detta som grovt rån: flera gärningspersoner, metodiskt genomförande, frihetsberövande under förnedrande former och en särskilt skrämmande ovisshet för offret.'],
 [ran,'Händelsen slutade inte på gatan. Det som följde i bostaden gjorde brottet grovt.'],
 [up,'Våldet och hoten var omedelbara, och det är rån och inte utpressning.'],
 [ot,'Tvånget användes för att ta mannens egendom, och gärningen är därför rån.']],s:'NJA 2011 s. 466 (Det grova överfallsrånet)'},
{t:'typ',k:'e',n:2,q:'För att komma åt en väktares värdeväska slår en man väktaren upprepade gånger i huvudet med ett järnrör tills väktaren förlorar medvetandet. Sedan tar mannen väskan för att behålla innehållet. Vilket brott är utgångspunkten?',a:[
 [gr,'Upprepade slag i huvudet med ett järnrör är våld med risk för livet. Att våldet har varit livsfarligt är den första omständigheten som särskilt ska beaktas enligt 8 kap. 6 §.'],
 [ran,'Livsfarligt våld talar för grovt rån.'],
 ['Grov misshandel och stöld','Våldet användes för att genomföra tillgreppet. Då är det rån, och här grovt rån.'],
 [gs,'Med våld på person är det rån, inte stöld.']],s:'BrB 8:6 andra stycket 1; NJA 2018 s. 767 p. 8'},
{t:'typ',k:'p',n:3,q:'Fyra maskerade personer, tre av dem i likadana kläder, kommer till en guldsmedsbutik i centrum med en flyktbil som skaffats i förväg. En vaktar dörren med en stor kniv. Inne i butiken slår en av dem ägaren med en kofot. En annan riktar en skarpladdad pistol mot flera personer, gör mantelrörelser med den och slår sönder montrar med den. De tar smycken för omkring 380 000 kr. Hur ska brottet bedömas?',a:[
 ['Grovt rån, vid en helhetsbedömning','Varken hanteringen av vapnet eller planeringen räckte var för sig. Tillsammans, och med övriga omständigheter, gjorde de brottet grovt.'],
 ['Rån, eftersom ingen skadades','Skada krävs inte. De livsfarliga inslagen och planeringen vägde tillsammans över.'],
 ['Grovt rån redan på grund av maskeringen','Maskering är inte en omständighet som ensam gör rånet grovt. HD gjorde en helhetsbedömning.'],
 ['Grov stöld','Hot med vapen mot personerna i butiken gör gärningen till rån.']],s:'NJA 2018 s. 767 II (Rånet i guldsmedsbutiken) p. 19–23'},
{t:'ovrigt',n:2,q:'Hur avgörs om ett rån är grovt?',a:[
 ['Genom en helhetsbedömning av omständigheterna, där uppräkningen i lagen inte är uttömmande','HD har uttalat att en allsidig bedömning av samtliga omständigheter ska göras.'],
 ['Minst två av de uppräknade omständigheterna måste finnas','Det finns inget sådant krav.'],
 ['Bara de uppräknade omständigheterna får beaktas','Uppräkningen är inte uttömmande.'],
 ['Värdet på bytet avgör','Värdet nämns inte ens i uppräkningen.']],s:'NJA 2011 s. 466 p. 3–5; NJA 2018 s. 767'}
];

// ============================== 8 kap. 7 § Tillgrepp av fortskaffningsmedel ==============================
sets['v03-tillgrepp-av-fortskaffningsmedel']=[
{t:'typ',k:'e',n:1,q:'En person tjuvkopplar en främmande bil, kör runt med den under kvällen och lämnar den sedan på en parkering. Han hade aldrig tänkt behålla bilen. Vilket brott?',a:[
 [tf,'Han tar och brukar olovligen ett motorfordon som tillhör någon annan, utan uppsåt att behålla det.'],
 [st,'Stöld kräver uppsåt att tillägna sig bilen. Han tänkte bara använda den.'],
 [ef,'Egenmäktigt förfarande gäller bara fall som inte regleras i en annan bestämmelse i kapitlet. För motorfordon finns 8 kap. 7 §.'],
 [ob,'Olovligt brukande förutsätter att han redan hade bilen i sin besittning. Här tog han den.']],s:'BrB 8:7'},
{t:'typ',k:'p',n:2,q:'Två personer går ombord på en främmande motorbåt och lossar förtöjningarna. Båten driver sedan med dem längs älven utan att motorn startas. Vilket brott?',a:[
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
 ['Han har bara brukat bilen, och brottet kräver att man tänker behålla den','Brottet kräver inget uppsåt att behålla fordonet. Skälet är att han inte har tagit bilen: han fick den med ägarens samtycke.'],
 ['Vännen har inte angett brottet till åtal','Det avgör inte om gärningen är brottslig. Han har inte tagit bilen, eftersom han fick den med ägarens samtycke.'],
 ['Han har inte kört bilen tillräckligt långt eller länge','Körsträckan avgör inte. Han har inte tagit bilen, eftersom han fick den i sin besittning med ägarens samtycke.']],s:'BrB 8:7 och 10:7'},
{t:'ovrigt',n:1,q:'Vilka färdmedel omfattas av tillgrepp av fortskaffningsmedel?',a:[
 ['Motorfordon och andra motordrivna fortskaffningsmedel','Det står i lagtexten. Bilar, mopeder och motorbåtar omfattas.'],
 ['Alla färdmedel, även vanliga cyklar','En vanlig trampcykel är inte motordriven. Den som lånar en sådan utan lov gör sig i stället skyldig till egenmäktigt förfarande.'],
 ['Bara registrerade fordon','Registrering är inget rekvisit.'],
 ['Bara bilar och motorcyklar','Också andra motordrivna fortskaffningsmedel, till exempel motorbåtar, omfattas.']],s:'BrB 8:7 och 8:8'},
{t:'stadie',n:2,q:'Vilka förstadier till tillgrepp av fortskaffningsmedel är straffbara?',a:[
 ['Försök och förberedelse, men inte om det fullbordade brottet hade varit ringa','Det framgår av 8 kap. 12 §.'],
 ['Försök, förberedelse och stämpling, oavsett brottets grad','Stämpling är inte straffbar här, och förstadier till ringa brott är undantagna.'],
 ['Bara försök, och bara när brottet hade varit grovt','Både försök och förberedelse är straffbara, om det fullbordade brottet inte hade varit ringa.'],
 ['Försök men inte förberedelse, oavsett brottets grad','Också förberedelse är straffbar, om det fullbordade brottet inte hade varit ringa.']],s:'BrB 8:12'},
{t:'atal',n:2,q:'En 19-åring tar sin mammas bil utan lov och kör en sväng. De bor tillsammans. Vad gäller för åtal?',a:[
 ['Åklagaren får väcka åtal bara om mamman anger brottet eller åtal är påkallat ur allmän synpunkt','Tillgrepp av fortskaffningsmedel mot närstående omfattas av 8 kap. 13 §.'],
 ['Åklagaren får väcka åtal utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','Så är det normalt, men när brottet riktas mot en närstående gäller åtalsbegränsningen i 8 kap. 13 §.'],
 ['Åklagaren får väcka åtal bara om mamman anger brottet och åtal dessutom är påkallat ur allmän synpunkt','Villkoren är alternativa. Det räcker med ett av dem.'],
 ['Bara mamman själv får väcka åtal, eftersom de bor tillsammans','Åklagaren får väcka åtal om mamman anger brottet eller om åtal är påkallat ur allmän synpunkt.']],s:'BrB 8:13'}
];
sets['v04-ringa-tillgrepp-av-fortskaffningsmedel']=[
{t:'typ',k:'p',n:2,q:'Två ungdomar tar på impuls en olåst äldre moped med lågt värde för en kort tur och hinner åka ungefär 200 meter innan polisen stoppar dem. Inga skador uppstår. Hur ska gärningen bedömas?',a:[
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
{t:'ovrigt',n:3,q:'Vilken uppsättning omständigheter räknas upp för grovt tillgrepp av fortskaffningsmedel?',a:[
 ['Våld eller hot om brottslig gärning, särskilt farlig eller hänsynslös art, betydande värde, synnerligen kännbar skada','Det är uppräkningen i 8 kap. 7 § andra stycket. Samma uppräkning finns för grovt egenmäktigt förfarande.'],
 ['Sak som någon bar på sig, vapen eller sprängämne, systematik','Det är omständigheter för grov stöld.'],
 ['Livsfarligt våld, svår kroppsskada, särskilt farlig art','Det är omständigheter för grovt rån.'],
 ['Särskilt farlig art, betydande värde, synnerligen kännbar skada, men inte våld eller hot','Så ser uppräkningen ut för grov olovlig energiavledning.']],s:'BrB 8:4, 8:6, 8:7 och 8:10'}
];

// ============================== 8 kap. 8 § Egenmäktigt förfarande ==============================
sets['v03-egenmaktigt-forfarande']=[
{t:'typ',k:'e',n:1,q:'En person tar grannens vanliga trampcykel utan lov för att cykla hem från festen och ställer tillbaka den nästa dag. Vilket brott?',a:[
 [ef,'Han tar och brukar olovligen något, utan uppsåt att behålla det, och inget annat brott i kapitlet är tillämpligt.'],
 [st,'Stöld kräver uppsåt att tillägna sig cykeln. Han tänkte lämna tillbaka den.'],
 [tf,'En trampcykel är inte motordriven.'],
 [ob,'Olovligt brukande förutsätter att han redan hade cykeln i sin besittning. Här tog han den.']],s:'BrB 8:8'},
{t:'typ',k:'p',n:2,q:'En person skruvar loss registreringsskyltarna från en främmande bil och tar dem med sig. Vilket brott?',a:[
 [ef,'HD har slagit fast att registreringsskyltar saknar eget marknadsvärde och inte representerar något förmögenhetsvärde. Tillgreppet innebär därför inte skada i stöldparagrafens mening och är egenmäktigt förfarande.'],
 [st,'Stöld kräver att tillgreppet innebär ekonomisk skada. Skyltarna har inget marknadsvärde.'],
 [tf,'Fordonet tas inte och brukas inte.'],
 [sk,'Skyltarna tas, de förstörs inte.']],s:'NJA 2007 s. 345'},
{t:'typ',k:'p',n:2,q:'En man tar en bekants pass i den bekantes lägenhet och har det med sig därifrån. Vilket brott är det att ta passet?',a:[
 [ef,'Genom tillgreppet förs inget förmögenhetsvärde över, och att ägaren får utgifter för ett nytt pass är inte sådan skada som stöld kräver. HD dömde för egenmäktigt förfarande.'],
 [st,'Skaderekvisitet är inte uppfyllt, eftersom passet inte har något förmögenhetsvärde.'],
 [be,'Ingen vilseleds till någon handling.'],
 [of,'Passet var inte i gärningspersonens besittning innan han tog det.']],s:'NJA 1993 s. 480'},
{t:'typ',k:'e',n:2,q:'En man är osams med sin granne och sätter därför ett eget hänglås på grannens förråd, så att grannen inte kommer åt sina saker. Mannen gör inte anspråk på något i förrådet. Vilket brott?',a:[
 [ef,'Han rubbar olovligen grannens besittning utan tillgrepp, genom att fästa ett lås, och vållar därigenom olägenhet. Det är den andra formen av egenmäktigt förfarande.'],
 [sj,'Självtäkt kräver att åtgärden vidtas för att själv ta sig rätt. Han hävdar ingen rätt, han vill bara jäklas.'],
 [st,'Han tar ingenting.'],
 [sk,'Ingenting skadas eller förstörs.']],s:'BrB 8:8 första stycket andra meningen'},
{t:'typ',k:'e',n:3,q:'A har lånat B:s gräsklippare med lov över en vecka. När veckan har gått och B kommer för att hämta hem den säger A att han slår B om B rör den. B går därifrån utan gräsklipparen. Vilket brott enligt 8 kap.?',a:[
 [ef,'Den som med våld eller hot om våld hindrar någon annan att utöva sin rätt att ta något döms för egenmäktigt förfarande. Det är paragrafens tredje form.'],
 [ran,'Motvärnsfallet av rån kräver att någon har begått stöld och anträffats på bar gärning. A hade lånat gräsklipparen med lov.'],
 [sj,'A har ingen egen rätt som han försöker ta sig.'],
 [st,'A har inte tagit gräsklipparen. Han hade den redan med ägarens samtycke.']],s:'BrB 8:8 första stycket tredje meningen'},
{t:'grans',n:3,q:'En kvinna tar en skylt som hon tror är hennes egen, trots att den tillhör och innehas av ett bolag. Stöld är uteslutet. Varför är det egenmäktigt förfarande och inte självtäkt?',a:[
 ['För självtäkt krävs att hon på grund av någon särskild omständighet trodde sig ha rätt att få skylten i sin besittning just då','HD fann att någon sådan särskild omständighet inte hade anförts. Då blev den olovliga besittningsrubbningen egenmäktigt förfarande.'],
 ['Självtäkt gäller bara fast egendom, och en skylt är lös egendom','Självtäkt kan avse både fast och lös egendom.'],
 ['Självtäkt kräver att besittningen rubbas med våld eller hot','Våld är inget rekvisit för självtäkt.'],
 ['Självtäkt förutsätter att saken först har tagits från henne genom brott','Det krävs inte. Det som saknades var en särskild omständighet som fick henne att tro sig ha rätt till skylten just då.']],s:'NJA 1991 s. 117'},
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
{t:'ovrigt',n:2,q:'Hur skiljer sig straffskalan för grovt egenmäktigt förfarande från normalgraden?',a:[
 ['Normalgraden har böter i skalan, det grova brottet börjar på fängelse sex månader','Egenmäktigt förfarande: böter eller fängelse i högst ett år. Grovt: fängelse i lägst sex månader och högst fyra år.'],
 ['Båda har böter i skalan, men det grova brottet har ett högre maximistraff','Det grova brottet har inte böter i skalan. Det börjar på fängelse sex månader.'],
 ['Skalorna är desamma, men vid grovt brott får böter dömas ut bara om det finns särskilda skäl','Det grova brottet har en egen skala som börjar på fängelse sex månader.'],
 ['Normalgraden har bara böter i skalan, det grova brottet börjar på fängelse fjorton dagar','Normalgraden har både böter och fängelse i skalan, och det grova brottet börjar på fängelse sex månader.']],s:'BrB 8:8'}
];

// ============================== 8 kap. 9 § Självtäkt ==============================
sets['v03-sjalvtakt']=[
{t:'typ',k:'e',n:1,q:'Ett hyresavtal har sagts upp och hyrestiden har gått ut, men hyresgästen bor kvar i lägenheten. Hyresvärden, som har rätt att få tillbaka lägenheten, byter själv lås medan hyresgästen är på jobbet, i stället för att vända sig till Kronofogden. Vilket brott?',a:[
 [sj,'Hyresvärden har rätt att få tillbaka lägenheten men rubbar hyresgästens besittning för att själv ta sig den rätten. HD bedömde på samma sätt en fastighetsägare som tog tillbaka mark efter att arrendet hade upphört (NJA 1984 s. 315).'],
 [ef,'Åtgärden är i sig egenmäktigt förfarande, men syftet att själv ta sig rätt gör att det bedöms som självtäkt.'],
 [hf,'Det avgörande här är besittningsrubbningen i syfte att ta sig rätt.'],
 ['Inget brott, det är hyresvärdens hus','Äganderätten ger inte rätt att själv avhysa någon. Det ska ske genom Kronofogden.']],s:'BrB 8:8–9; jfr NJA 1984 s. 315'},
{t:'typ',k:'e',n:2,q:'En bilfirma har sålt en bil på avbetalning med förbehåll om återtaganderätt. Köparen slutar betala, och firman har enligt avtalet rätt att ta tillbaka bilen. Köparen vägrar lämna den. Firman hämtar då själv bilen på köparens uppfart en natt, i stället för att begära handräckning hos Kronofogden. Vilket brott?',a:[
 [sj,'Firman tar bilen ur köparens besittning för att själv ta sig rätt, i stället för att begära handräckning.'],
 [st,'Firman tar inte bilen för att tillägna sig något den saknar rätt till. Den vill göra sin återtaganderätt gällande.'],
 [tf,'Syftet är inte att olovligen bruka bilen utan att ta sig rätt.'],
 ['Inget brott, firman har återtaganderätt','Rätten finns, men den får inte verkställas på egen hand.']],s:'BrB 8:8–9'},
{t:'typ',k:'p',n:2,q:'Ett arrende har upphört, men arrendatorn brukar fortfarande marken. Fastighetsägaren plöjer då upp ett område av marken utan arrendatorns medgivande. Hur ska gärningen bedömas?',a:[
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
{t:'typ',k:'e',n:1,q:'En man drar en förlängningssladd från eluttaget på grannens carport till sitt eget garage och driver en värmefläkt med grannens el hela vintern, utan att grannen vet om det. Vilket brott?',a:[
 [en,'Han avleder olovligen elektrisk kraft från grannens anläggning.'],
 [st,'För olovlig avledning av el finns en egen bestämmelse, som också omfattar gärningar som annars kunde ses som stöld.'],
 [sk,'Ingenting skadas. Det avgörande är att el avleds.'],
 [ef,'Egenmäktigt förfarande gäller bara i annat fall än som anges i kapitlet, och för el finns 8 kap. 10 §.']],s:'BrB 8:10 första stycket; NJA 1984 s. 512'},
{t:'typ',k:'e',n:2,q:'En fastighetsägare kopplar utan avtal in sitt hus på fjärrvärmenätet och värmer huset med det. Vilket brott?',a:[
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
];

// ============================== Knivlagen (1988:254) ==============================
sets['knivbrott']=[
{t:'typ',k:'e',n:1,q:'En man går runt i centrum en lördagskväll med en slidkniv i bältet. Han har inget särskilt skäl att ha kniven med sig. Vilket brott?',a:[
 [kn,'Knivar får inte innehas på allmän plats om innehavet inte är befogat.'],
 [vb,'Vapenbrott gäller skjutvapen och annat som vapenlagen omfattar. För knivar gäller knivlagen.'],
 ['Olaga hot','Han hotar ingen. Det är själva innehavet som är brottsligt.'],
 ['Inget brott så länge kniven inte används','Förbudet gäller innehavet. Det krävs inte att kniven används eller att någon skadas.']],s:'Knivlagen 1 och 4 §§'},
{t:'typ',k:'p',n:2,q:'Utanför en nöjesplats på natten viftar en yngling med en butterflykniv. En kamrat ber att få hålla den och har den i handen några sekunder innan ordningsvakter tar den. Har kamraten begått brott mot knivlagen?',a:[
 ['Ja, det var ett innehav, det var inte befogat och fallet var inte ringa','HD dömde kamraten. En butterflykniv är i princip bara avsedd för våld, och det skedde bland ungdomar på en tid och plats där risken för knivvåld är som störst.'],
 ['Nej, att hålla kniven i några sekunder är inte ett innehav i lagens mening','Också ett mycket kortvarigt innehav är ett innehav.'],
 ['Nej, kniven tillhörde någon annan, och då är det ägaren som ansvarar','Det saknar betydelse vem som äger kniven. Den som har den på allmän plats innehar den.'],
 ['Nej, ett så kortvarigt innehav är ett ringa fall som inte är straffbart','Fallet bedömdes inte som ringa.']],s:'NJA 1998 s. 604 (Butterflykniven)'},
{t:'typ',k:'p',n:2,q:'En 16-åring har ett multiverktyg med ett litet knivblad undanstoppat i handskfacket på sin A-traktor, som han kör på allmän väg, för att kunna laga fordonet. Har han begått brott mot knivlagen?',a:[
 ['Nej, innehavet är befogat','HD frikände. Kniven var liten, en del av ett verktyg med naturlig användning för fordonet, och inget talade för någon påtaglig risk att den skulle användas som vapen. Åldern ändrade inte bedömningen.'],
 ['Ja, knivar får aldrig finnas i fordon på allmän plats','Förbudet gäller inte befogade innehav, och för fordon ska bedömningen vara mycket nyanserad.'],
 ['Ja, eftersom han är under 18 år','Åldern ledde inte till någon annan bedömning.'],
 ['Nej, knivlagen gäller inte i fordon','Lagen gäller i fordon på allmän plats, men innehavet var befogat.']],s:'NJA 2023 s. 1052 (Multiverktyget)'},
{t:'typ',k:'f',n:2,q:'En snickare åker buss hem från bygget med sin arbetskniv nedpackad i verktygsväskan. Har han begått brott mot knivlagen?',a:[
 ['Nej, innehavet är befogat','Innehav av kniv är som regel befogat om den behövs för arbete, också på väg till och från arbetet.'],
 ['Ja, bussen är allmän plats','Platsen omfattas, men förbudet gäller inte befogade innehav.'],
 ['Ja, om bladet är längre än tio centimeter','Lagen har ingen sådan längdgräns.'],
 ['Ja, men det är ringa','Frågan om ringa fall uppkommer först när innehavet inte är befogat.']],s:'Knivlagen 1 § andra stycket; prop. 1987/88:98 s. 9, återgiven i NJA 2016 s. 30 p. 21; NJA 2026 s. 117 I p. 7'},
{t:'typ',k:'p',n:3,q:'En man kontrolleras av polis sent en eftermiddag i ett sällskap på omkring åtta personer. Han har en fällkniv med tio centimeters, delvis sågtandat blad dold men lätt åtkomlig i byxlinningen och är narkotikapåverkad. Det finns inte så mycket folk på platsen. Hur ska brottet bedömas?',a:[
 ['Brott mot knivlagen av normalgraden','Omständigheterna var försvårande, men inte i sådan grad att brottet var grovt.'],
 ['Grovt brott mot knivlagen','Det var hovrättens bedömning, men HD ändrade den. Ribban för grovt brott ligger högre.'],
 ['Inget brott, ringa fall','Innehavet var uppsåtligt, obefogat och försvårat av flera omständigheter.'],
 ['Oaktsamt brott','Han visste att han bar kniven.']],s:'NJA 2026 s. 117 II p. 25–27 (Knivinnehavet I–IV)'},
{t:'grans',n:3,q:'En 17-åring ska vara åhörare vid en rättegång. I säkerhetskontrollen hittas en fällkniv med knappt fyra centimeters blad i hans jackficka. Den hade blivit kvar där sedan en fisketur och han visste inte om den. Hur ska innehavet bedömas?',a:[
 ['Inget brott','En så liten fickkniv omfattas inte av förbudet när inget talar för att den kan komma att användas som vapen. HD frikände. En mindre fickkniv omfattas av knivförbudet bara om särskilda omständigheter ger en mera påtaglig risk för att den används som vapen. Att han omedvetet hade den med sig till säkerhetskontrollen var ingen sådan omständighet.'],
 ['Oaktsamt brott mot knivlagen','Så blev det i ett annat av målen, där kniven hade sju centimeters blad och ägaren redan en gång hade upptäckt och glömt den.'],
 ['Uppsåtligt brott mot knivlagen','Han visste inte att kniven låg i fickan.'],
 ['Grovt brott, eftersom platsen var en domstol','Ett oaktsamt innehav kan inte vara grovt brott, och kniven upptäcktes i säkerhetskontrollen. Det särskilt skyddsvärda området är det som ligger innanför kontrollen.']],s:'NJA 2026 s. 117 III p. 26–27 och I p. 8 och 24–25 (Knivinnehavet I–IV)'},
{t:'grans',n:3,q:'En annan åhörare har en fällkniv med omkring sju centimeters blad i ryggsäcken när han går in i tingsrätten. Han lade dit den en månad tidigare, upptäckte den senare under en resa men glömde att ta ur den. Hur ska innehavet bedömas?',a:[
 ['Oaktsamt brott mot knivlagen','Kniven var inte en sådan mindre fickkniv som normalt faller utanför förbudet, innehavet var inte befogat och oaktsamheten var inte så obetydlig att fallet var ringa.'],
 ['Inget brott, ringa fall','Det blev utgången för den som omedvetet hade en kniv med knappt fyra centimeters blad. Här var kniven större och oaktsamheten tydligare.'],
 ['Uppsåtligt brott mot knivlagen','Han hade glömt kniven. Det bedömdes som oaktsamhet.'],
 ['Inget brott, eftersom han inte hade uppsåt','Också oaktsamma innehav är straffbara.']],s:'NJA 2026 s. 117 I (Knivinnehavet I–IV)'},
{t:'rekv',m:1,n:1,q:'På vilka av följande platser gäller förbudet i 1 § första stycket knivlagen mot att inneha knivar?',a:[
 ['På allmän plats','Det anges i 1 § första stycket.',1],
 ['Inom skolområde där grundskole- eller gymnasieundervisning bedrivs','Det anges i 1 § första stycket.',1],
 ['I fordon på allmän plats','Det anges i 1 § första stycket.',1],
 ['I den egna bostaden','Förbudet gäller på allmän plats, inom skolområde där grundskole- eller gymnasieundervisning bedrivs och i fordon på allmän plats.',0],
 ['I en annan persons bostad','Förbudet gäller på allmän plats, inom skolområde där grundskole- eller gymnasieundervisning bedrivs och i fordon på allmän plats.',0],
 ['På en inhägnad arbetsplats dit allmänheten inte har tillträde','Förbudet gäller på allmän plats, inom skolområde där grundskole- eller gymnasieundervisning bedrivs och i fordon på allmän plats.',0]],s:'Knivlagen 1 § första stycket'},
{t:'vem',n:2,q:'En 19-åring förvarar en springkniv i en byrålåda hemma. Är det brott mot knivlagen?',a:[
 ['Ja, den som är under 21 år får inte inneha springknivar','Förbudet i 1 § tredje stycket gäller oavsett plats.'],
 ['Nej, förbudet i knivlagen gäller bara på allmän plats','Det gäller knivar i allmänhet. För springknivar finns ett eget förbud för den som är under 21 år.'],
 ['Nej, åldersgränsen är 18 år och han är 19','Åldersgränsen är 21 år.'],
 ['Nej, innehav i det egna hemmet är alltid befogat','Undantaget för befogat innehav gäller förbudet i första stycket, inte åldersförbudet i tredje stycket.']],s:'Knivlagen 1 § tredje stycket'},
{t:'vem',n:2,q:'En butik har knogjärn och kaststjärnor till försäljning i sitt sortiment. Är det brott mot knivlagen?',a:[
 ['Ja, sådana föremål får inte saluhållas','Knogjärn, kaststjärnor och liknande föremål samt springknivar får inte saluhållas, och inte överlåtas till personer under 21 år.'],
 ['Nej, förbudet gäller bara innehav','2 § förbjuder också överlåtelse till den som är under 21 år och saluhållande.'],
 ['Nej, om butiken bara säljer till vuxna över 21 år','Saluhållandet är förbjudet i sig.'],
 ['Nej, knivlagen gäller bara knivar','Lagen gäller också andra farliga föremål.']],s:'Knivlagen 2 och 4 §§'},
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
{t:'ovrigt',n:2,q:'Kan ett brott mot knivlagen som begås av oaktsamhet bedömas som grovt?',a:[
 ['Nej, grovt brott förutsätter ett uppsåtligt brott','4 § tredje stycket gäller ”ett brott som avses i första stycket”, alltså det uppsåtliga brottet.'],
 ['Ja, om kniven är stor','Storleken hjälper inte när uppsåt saknas.'],
 ['Ja, om det sker på en skola','Platsen kan beaktas, men bara vid uppsåtligt brott.'],
 ['Ja, vid grov oaktsamhet','Lagen gör ingen sådan skillnad.']],s:'Knivlagen 4 §'},
{t:'ovrigt',n:3,q:'Vilka föremål har ”särskilt farlig beskaffenhet” i knivlagens mening?',a:[
 ['Större föremål som yxor och svärd, springknivar och gatustridsvapen samt föremål som är gjorda för att vara lätta att dölja','Det som avgör är föremålets effekt vid brottslig användning, dess konstruktion och utformning.'],
 ['Alla knivar med ett blad som är längre än sex centimeter, oavsett typ','Bladlängden avgör inte ensam. Förarbetena pekar på större föremål som yxor och svärd, springknivar, gatustridsvapen och föremål gjorda för att lätt kunna döljas.'],
 ['Bara föremål som är tillverkade enbart som vapen och saknar annat användningsområde','Också yxor och andra större föremål räknas, trots att de har andra användningsområden.'],
 ['Bara föremål som faktiskt har använts för att skada eller hota någon','Det är föremålets beskaffenhet som avgör, inte om det har använts.']],s:'Prop. 2021/22:192 s. 25, återgiven i NJA 2026 s. 117 II p. 17'},
{t:'ovrigt',n:3,q:'Enligt 4 § tredje stycket 1 knivlagen ska det särskilt beaktas om föremålet har innehafts ”i ett sammanhang där det kan befaras komma till användning” vid brott mot liv eller hälsa. Krävs det konkret fara?',a:[
 ['Nej, det räcker att föremålet innehas i ett sammanhang där det typiskt sett finns en sådan fara','Det kan vara platser där kriminell verksamhet bedrivs, där alkohol eller narkotika brukas eller där många människor vistas.'],
 ['Ja, någon bestämd person måste ha varit hotad eller utpekad som mål','Det krävs ingen konkret fara. Det räcker att föremålet innehas i ett sammanhang där det typiskt sett finns en sådan fara.'],
 ['Ja, föremålet måste ha tagits fram eller visats upp på platsen','Det krävs ingen konkret fara. Det räcker att föremålet innehas i ett sammanhang där det typiskt sett finns en sådan fara.'],
 ['Nej, varje innehav på allmän plats räcker utan att sammanhanget prövas','Sammanhanget ska prövas: det ska typiskt sett finnas en fara för att föremålet används vid brott mot liv eller hälsa.']],s:'Prop. 2021/22:192 s. 24 f., återgiven i NJA 2026 s. 117 II p. 16'}
];

// ====================================================================================================
// 2.8: fler typexempel och gränsfall för 8 kap. och knivlagen. k = typexemplets källa:
// p = praxis (avgörandet anges), f = förarbeten (propositionen anges), e = eget exempel som följer direkt av lagtexten.
// Frågetexten beskriver vad personen gjorde, utan brottsnamn. Källbladet kallor/blad/brb-8.json visar vad som är läst.
// ====================================================================================================
const gen='@v03-grov-olovlig-energiavledning';
const add=(id,qs)=>sets[id].push(...qs);

add('stold',[
{t:'typ',k:'p',n:2,q:'Två personer plockar under en vecka, med hjälp av andra, 1 300 lådor vitlav på en skogsfastighet som tillhör någon annan, för att sälja laven. Vilket brott?',a:[
 [st,'HD dömde för stöld. Den som tar sådant som växer i skog och mark kan dömas för åverkan, men bara när brottet är ringa. Här var omfattningen stor och värdet betydande, och då gäller reglerna om tillgrepp i 8 kap.'],
 ['Åverkan','Åverkan förutsätter att brottet är ringa med hänsyn till värdet och övriga omständigheter. 1 300 lådor för försäljning är inte det.'],
 ['Inget brott','HD ansåg att bara plockning i ringa omfattning är straffri. Det här var långt mer än så.'],
 [ef,'De tog laven för att sälja den, alltså med uppsåt att tillägna sig den. Då är det stöld.']],s:'NJA 1986 s. 637 (Vitlaven); BrB 8:11 och 12:2 a'},
{t:'typ',k:'p',n:3,q:'En renägare fångar in en omärkt vuxen ren som tillhör samebyn och märker den med sin hustrus renmärke. Vilket brott?',a:[
 [st,'HD dömde för stöld. Genom att märka renen med familjens märke tog han den olovligen från samebyn för att göra den till familjens egen.'],
 [ef,'Han ville göra renen till familjens egendom. Med uppsåt att tillägna sig djuret är det stöld.'],
 [be,'Ingen förmåddes till någon handling genom vilseledande. Han tog renen själv.'],
 [of,'HD såg märkningen som ett olovligt tagande, inte som ett förfogande över något han redan hade i sin besittning.']],s:'NJA 1997 s. 256'},
{t:'typ',k:'p',n:3,q:'En kund betalar 200 kr i sedelautomaten på en bensinstation. Innan kunden hinner börja tanka tar en annan man pumpen och tankar den betalda bensinen i sin egen bil. Vilket brott?',a:[
 [st,'Hovrätten dömde för stöld från stationsinnehavaren, som fortfarande hade bensinen i sin besittning. Trots det låga värdet var brottet inte ringa med hänsyn till omständigheterna.'],
 [rs,'Värdet var lågt, men hovrätten ansåg att omständigheterna gjorde att brottet inte var ringa.'],
 [be,'Ingen vilseleddes. Han tog bensinen själv ur pumpen.'],
 [of,'Han hade inte bensinen i sin besittning innan han tankade.']],s:'RH 2000:33'},
{t:'typ',k:'p',n:3,q:'En man släpps in i ett utrymme på ett apotek dit kunder normalt inte har tillträde. Där tar han en förpackning narkotikaklassade lugnande tabletter värd omkring 100 kr. Vilket brott?',a:[
 [st,'Hovrätten dömde för stöld. Värdet var lågt, men det som togs var narkotikaklassat läkemedel i ett utrymme som inte är öppet för allmänheten, och då var brottet inte ringa.'],
 [rs,'Vid ringa stöld vägs också övriga omständigheter in. Läkemedlets art och platsen gjorde att värdet inte fick avgöra.'],
 [gs,'Hovrätten dömde för stöld av normalgraden. Jämför ett inbrott i ett sjukhus läkemedelsförråd, som har bedömts som grov stöld (RH 1997:126).'],
 [ef,'Han tog tabletterna för egen del, och då är det stöld.']],s:'RH 1995:117'},
{t:'typ',k:'e',n:2,q:'En inbjuden gäst på en middag tar värdens armbandsur, värt 3 000 kr, från en hylla i badrummet och säljer det dagen därpå. Vilket brott?',a:[
 [st,'Gästen tar olovligen värdens klocka för att göra den till pengar. Det är stöld av normalgraden.'],
 [ib,'Inbrottsstöld kräver intrång i bostaden. Gästen var inbjuden, på samma sätt som bärhjälpen i NJA 2024 s. 12.'],
 [gs,'Klockan låg i badrummet och fanns inte i värdens omedelbara närhet, och inget annat av det som särskilt ska beaktas finns här.'],
 [of,'Gästen hade aldrig fått klockan i sin besittning. Den togs.']],s:'BrB 8:1 och 8:4 a; jfr NJA 2024 s. 12 (Pianobäraren)'},
{t:'grans',n:3,q:'En man kommer fram till en uttagsautomat där två femhundrakronorssedlar sitter kvar efter förra kunden, som har gått. Han stoppar på sig sedlarna och går. Varför är detta inte stöld?',a:[
 ['Sedlarna var inte i någons besittning, de var hittegods','Hovrätten ansåg att sedlarna varken var i kundens eller bankens besittning. Den som behåller hittegods kan i stället dömas för olovligt förfogande eller, som i målet, fyndförseelse.'],
 ['Beloppet är för lågt','Värdet avgör inte om något är stöld. Det avgörande var att sedlarna inte togs från någons besittning.'],
 ['Han använde inget våld','Stöld kräver inte våld.'],
 ['Sedlarna tillhörde ingen','De tillhörde fortfarande den förra kunden. Det som saknades var ett tagande ur någons besittning.']],s:'RH 2005:67'},
{t:'stadie',n:3,q:'En man bär en borrmaskin för 2 519 kr från verktygsavdelningen till varuhusets inhägnade trädgårdsavdelning utomhus och lägger den vid stängslet, för att hämta den från utsidan senare. Han stoppas innan dess. Hur ska gärningen bedömas?',a:[
 ['Försök till stöld','Borrmaskinen hade inte förts från varuhusets område, och stölden var därför inte fullbordad.'],
 ['Fullbordad stöld','Varan fanns kvar på varuhusets område, om än utomhus.'],
 ['Inget brott, eftersom han inte hade lämnat varuhuset','Han hade påbörjat tillgreppet, och försök till stöld är straffbart.'],
 ['Förberedelse till stöld','Han hade redan börjat utföra tillgreppet.']],s:'RH 2004:75; BrB 8:12'}
]);

add('ringa-stold',[
{t:'typ',k:'p',n:2,q:'En bilförare tankar bensin för omkring 100 kr på en bemannad bensinstation och kör därifrån utan att betala. Det är en enstaka händelse som inte var förberedd. Vilket brott?',a:[
 [rs,'HD bedömde tankningen som ett ringa tillgrepp: värdet var lågt, gärningen var enstaka och inte förberedd, och personalen kunde hålla uppsikt över pumparna. Brottet hette då snatteri.'],
 [st,'Värdet var lågt och inget annat försvårade gärningen.'],
 [be,'HD dömde för tillgreppsbrottet, inte för bedrägeri.'],
 [ef,'Han tog bensinen för att förbruka den, alltså för att tillägna sig den.']],s:'NJA 1985 s. 384'},
{t:'typ',k:'p',n:2,q:'En man tar vid tre besök på ett sjukhus med sig en pumpflaska handsprit för 54 kr, en flaska för 18 kr och en tavla för 100 kr från korridorerna. Vilket brott är det varje gång?',a:[
 [rs,'Hovrätten bedömde tillgreppen som snatteri, i dag ringa stöld. Att sakerna måste stå obevakade och att det var flera tillgrepp ändrade inte rubriceringen.'],
 [st,'Värdena var mycket låga, och omständigheterna i övrigt räckte inte för stöld.'],
 [gs,'Tre tillgrepp av saker för några tior är inte en brottslighet som utövats systematiskt i lagens mening.'],
 [ef,'Han tog sakerna för att behålla dem.']],s:'RH 1995:68'},
{t:'typ',k:'p',n:2,q:'En butiksanställd utan särskild förtroendeställning tar ett par hörlurar för 90 kr i butiken där han arbetar. Det är inte planerat. Vilket brott?',a:[
 [rs,'Hovrätten dömde för ringa stöld. Att tillgreppet riktades mot arbetsgivaren räckte inte ensamt, när den anställde inte hade någon särskild förtroendeställning och gärningen varken var planerad eller förslagen.'],
 [st,'Illojaliteten mot arbetsgivaren räckte inte för att göra tillgreppet till stöld av normalgraden.'],
 ['Trolöshet mot huvudman','Det brottet kräver en förtroendeställning. Den anställde hade ingen sådan.'],
 [be,'Ingen vilseleddes.']],s:'RH 2019:49'},
{t:'typ',k:'p',n:3,q:'En man klättrar en kväll in på ett inhägnat skrotområde och monterar bort lyktor värda högst 200 kr från en bil som han själv nyss har sålt dit som skrot. Hur ska det han gjorde bedömas?',a:[
 [rs,'HD dömde för snatteri, i dag ringa stöld. Värdet var lågt, det låga värdet var ingen tillfällighet och omständigheterna var vid en samlad bedömning inte försvårande, trots att området var inhägnat och det var mörkt.'],
 [st,'Så dömde hovrätten, men HD ändrade. Inhägnaden och mörkret räckte inte för att göra gärningen till stöld av normalgraden.'],
 [sj,'Han hade sålt bilen och hade ingen rätt till lyktorna som han kunde ta sig.'],
 [ef,'Han tog lyktorna för att behålla dem.']],s:'NJA 1986 s. 663'},
{t:'typ',k:'e',n:1,q:'En kund tar en smörgås för 45 kr ur kyldisken i en livsmedelsbutik, äter upp den inne i butiken och går ut förbi kassorna utan att betala. Vilket brott?',a:[
 [rs,'Det är ett butikstillgrepp långt under värdegränsen 1 500 kr, utan något som försvårar. Då är det ringa stöld.'],
 [st,'Värdet är långt under 1 500 kr och inget annat talar för stöld av normalgraden.'],
 [be,'Kunden tar smörgåsen själv. Ingen i butiken förmås till något genom en lögn.'],
 [fy,'Smörgåsen var inte borttappad. Den låg i butikens kyldisk.']],s:'BrB 8:2; NJA 2025 s. 1024'},
{t:'grans',n:3,q:'En man tar spelfodral i en butik. De är tillsammans värda 2 000 kr, men han tror uppriktigt att de är värda omkring 200 kr. Hur ska tillgreppet rubriceras?',a:[
 ['Ringa stöld','Uppsåtet måste omfatta också de omständigheter som avgör graden. Den som tror att värdet ligger långt under värdegränsen döms för ringa stöld även om det verkliga värdet ligger över.'],
 ['Stöld, eftersom det verkliga värdet avgör','Det verkliga värdet räcker inte. Gärningspersonen måste ha uppsåt till det som gör brottet till stöld av normalgraden.'],
 ['Försök till stöld','Tillgreppet är fullbordat. Frågan gäller bara graden.'],
 ['Inget brott, eftersom han misstog sig','Misstaget gäller värdet, inte att han tar någon annans egendom.']],s:'RH 2003:21; BrB 1:2'},
{t:'stadie',n:3,q:'En kvinna stoppar ett par örhängen för 69 kr i fickan i en butik som saknar kassaspärr och larmbågar. En anställd hejdar henne mitt i dörröppningen på väg ut. Är tillgreppet fullbordat?',a:[
 ['Nej, i en sådan butik är tillgreppet fullbordat först när varan har förts ut ur butiken','Hon hejdades i dörröppningen och hade inte fört ut varan. Försök till ringa stöld är inte straffbart, och hon frikändes.'],
 ['Ja, redan när hon stoppade örhängena i fickan','Att gömma varan räcker inte. Butiken har fortfarande kontroll över den.'],
 ['Ja, när hon gick förbi kassan','Butiken saknade kassaspärr, och då drog hovrätten gränsen vid utgången.'],
 ['Frågan saknar betydelse, försöket är ändå straffbart','Försök till ringa stöld är inte straffbart. Därför avgjorde fullbordanspunkten om hon kunde dömas.']],s:'RH 2007:49; jfr RH 2007:10 (butik med kassaspärr: hela kassaområdet ska ha passerats); BrB 8:12'}
]);

add('grov-stold',[
{t:'typ',k:'f',n:1,q:'En man sitter på en uteservering med sin mobiltelefon på bordet framför sig. En person som går förbi lägger en karta över telefonen, lyfter kartan och går vidare med telefonen. Vilket brott är utgångspunkten?',a:[
 [gs,'Telefonen låg på bordet framför ägaren och var under hans omedelbara kontroll. Förarbetena nämner just en mobiltelefon på bordet framför ägaren som exempel på en sak i någons omedelbara närhet.'],
 [st,'Att saken fanns i ägarens omedelbara närhet ska särskilt beaktas och talar för grov stöld.'],
 [ran,'Inget våld och inget hot används.'],
 [be,'Kartan används för att dölja tagandet. Mannen förmås inte att göra något på grund av en lögn.']],s:'BrB 8:4 andra stycket; prop. 2016/17:131 s. 92'},
{t:'typ',k:'f',n:2,q:'En kvinna äter lunch på en restaurang med sin jacka hängd över stolsryggen. En person vid bordet bakom sträcker in handen i jackfickan och tar hennes plånbok. Vilket brott är utgångspunkten?',a:[
 [gs,'En sak i fickan på ett plagg som hänger över ägarens egen stolsrygg är enligt förarbetena i hennes omedelbara närhet.'],
 [st,'Så hade det varit om jackan hängt i en obevakad garderob. Då har ägaren lämnat plagget.'],
 [ran,'Hon märker inget. Varken våld eller hot används.'],
 [rs,'En sak som tas i någons omedelbara närhet bedöms inte som ringa stöld.']],s:'BrB 8:4 andra stycket; prop. 2016/17:131 s. 92'},
{t:'typ',k:'f',n:2,q:'En resenär på en buss har sin väska på sätet bredvid sig. När bussen stannar tar en person väskan från sätet och kliver av. Vilket brott är utgångspunkten?',a:[
 [gs,'En väska på sätet bredvid ägaren är enligt förarbetena i ägarens omedelbara närhet.'],
 [st,'Så hade det varit om väskan stått i ett bagagefack i andra änden av vagnen. Då har ägaren inte omedelbar kontroll över den.'],
 [ran,'Inget våld och inget hot används.'],
 [ef,'Personen tar väskan för att behålla den.']],s:'BrB 8:4 andra stycket; prop. 2016/17:131 s. 92'},
{t:'typ',k:'p',n:1,q:'En man går fram till en kvinna som sitter på en bänk med sin handväska, rycker till sig väskan och springer. Väskan är värd 350 kr. Vilket brott?',a:[
 [gs,'Hovrätten dömde för grov stöld. Väskan togs från en person som bar den, och det låga värdet ändrade inte det.'],
 [ran,'Rån kräver våld på person eller hot som innebär trängande fara. Hovrätten dömde för grov stöld.'],
 [st,'Att saken bars av någon ska särskilt beaktas och gjorde brottet grovt.'],
 [rs,'En väska som rycks från den som bär den är inte ringa stöld, hur lågt värdet än är.']],s:'RH 1993:28; BrB 8:4 andra stycket'},
{t:'typ',k:'p',n:2,q:'Två personer ställer sig tätt intill en 83-årig kvinna i en galleria. Den ena skymmer medan den andra öppnar handväskan som kvinnan bär och tar plånboken. Vilket brott?',a:[
 [gs,'HD bedömde detta som grov stöld efter en samlad bedömning. Att saken bars av någon ska särskilt beaktas, eftersom fickstöld vanligen visar företagsamhet och övad skicklighet.'],
 [ran,'Kvinnan märkte inget. Varken våld eller hot användes.'],
 [st,'Plånboken togs ur en väska som kvinnan bar.'],
 [be,'Hon förmåddes inte till någon handling. Plånboken togs.']],s:'NJA 2009 s. 559 (Fickstölden)'},
{t:'typ',k:'p',n:3,q:'En man bryter sig in på en ögonmottagning på ett sjukhus och tar narkotikaklassad medicin och ett stort antal sprutor ur läkemedelsförrådet. Vilket brott?',a:[
 [gs,'Hovrätten dömde för grov stöld. Ett inbrott i ett läkemedelsförråd där narkotikaklassade läkemedel tas är typiskt sett farligt.'],
 [ib,'Inbrottsstöld gäller intrång i bostad eller annat liknande boende. En sjukhusmottagning är inte ett boende.'],
 [st,'Jämför sjuksköterskan som tog två ampuller morfin ur förrådet hon själv ansvarade för. Det blev stöld av normalgraden (RH 2014:17). Här var det ett inbrott och en större mängd.'],
 [ef,'Han tog läkemedlen och sprutorna för egen del.']],s:'RH 1997:126; jfr RH 2014:17'},
{t:'grans',n:3,q:'En man säger till en yngre man att han ska skada honom om han inte ger honom sin jacka, och får jackan. Gärningen uppfyller rekvisiten för rån, men den är av mindre allvarlig art. Vilket brott döms han då för?',a:[
 ['Grov stöld','När en gärning som uppfyller rekvisiten för rån är av mindre allvarlig art döms för annat brott som gärningen innefattar. HD dömde för grov stöld.'],
 ['Rån','Rekvisiten var uppfyllda, men undantaget för mindre allvarlig art i 8 kap. 5 § fjärde stycket tillämpades.'],
 ['Olaga hot','Jackan togs också. Gärningen innefattade ett tillgrepp.'],
 ['Inget brott, eftersom jackan lämnades över frivilligt','Ett medgivande som ges under råntvång gör inte tagandet lovligt.']],s:'NJA 2025 s. 187 (Jackan); BrB 8:5 fjärde stycket'}
]);

add('inbrottsstold',[
{t:'typ',k:'f',n:2,q:'En hotellgäst övernattar en natt på ett hotell. Medan gästen äter frukost tar sig en person in i rummet med ett passerkort som han har kommit över och tar gästens dator. Vilket brott?',a:[
 [ib,'Ett hotellrum är ett annat liknande boende: ett låsbart utrymme som gästen disponerar och där gästen kan förvänta sig att få vara i fred. Det gäller även vid enstaka övernattningar.'],
 [st,'Tagandet sker efter intrång i ett boende, och då finns en egen bestämmelse.'],
 [gs,'Intrång i bostad eller liknande boende är sedan 2021 inte en omständighet för grov stöld utan ett eget brott.'],
 [ef,'Personen tar datorn för att behålla den.']],s:'BrB 8:4 a; prop. 2016/17:131 s. 91 och prop. 2020/21:52 s. 113'},
{t:'typ',k:'f',n:2,q:'En familj bor i sin husvagn på en campingplats under semestern. Medan de badar bryter en person upp husvagnsdörren och tar en surfplatta och kontanter. Vilket brott?',a:[
 [ib,'Husvagnar, husbilar och fritidsbåtar räknas enligt förarbetena som annat liknande boende när de används för boende vid tiden för intrånget.'],
 [st,'Husvagnen användes som boende, och då gäller bestämmelsen om inbrottsstöld.'],
 [gs,'Intrång i boende är inte längre en omständighet för grov stöld utan ett eget brott.'],
 [sk,'Dörren skadas, men det centrala är att personen tar familjens saker efter intrång i deras boende.']],s:'BrB 8:4 a; prop. 2016/17:131 s. 91'},
{t:'typ',k:'e',n:1,q:'En person klättrar in genom ett öppet fönster till en lägenhet på bottenvåningen medan den boende är på arbetet och tar en klocka från sovrummet. Vilket brott?',a:[
 [ib,'Personen tar sig olovligen in i någon annans bostad och tar där något för att behålla det. Det krävs inte att något bryts upp.'],
 [st,'Tagandet sker efter intrång i en bostad, och då är det inbrottsstöld.'],
 [hf,'Hemfridsbrottet konsumeras normalt av inbrottsstölden.'],
 [gs,'Intrång i bostad är sedan 2021 ett eget brott och inte en omständighet för grov stöld.']],s:'BrB 8:4 a; prop. 2020/21:52 s. 113'},
{t:'grans',n:3,q:'På ett vandrarhem sover åtta gäster som inte känner varandra i samma sovsal. En person som inte bor där går in i den olåsta salen på dagen och tar en ryggsäck från en säng. Varför är detta inte inbrottsstöld?',a:[
 ['En sovsal på ett vandrarhem är inte ett sådant boende som avses','Med annat liknande boende menas låsbara utrymmen som den bestulne disponerar ensam eller tillsammans med personer som han eller hon aktivt har valt att dela boende med. Förarbetena undantar uttryckligen sovsalar på vandrarhem.'],
 ['Dörren till sovsalen var olåst, och då är det inget intrång','Ett intrång kan ske också genom en olåst dörr. Skälet är att sovsalen inte är ett sådant boende som avses.'],
 ['Tillgreppet skedde på dagen och inte nattetid','Tiden på dygnet saknar betydelse. Skälet är att sovsalen inte är ett sådant boende som avses.'],
 ['En ryggsäck har för lågt värde för att brottet ska vara inbrottsstöld','Värdet avgör inte. Skälet är att sovsalen inte är ett sådant boende som avses.']],s:'Prop. 2016/17:131 s. 91; prop. 2020/21:52 s. 113'}
]);

add('ran',[
{t:'typ',k:'p',n:2,q:'En man följer med en ny bekant till en lägenhet. Där kommer en storvuxen man in i sovrummet, knuffar ner honom i sängen, tar tag i hans skjorta vid halsen och måttar ett slag. Två andra storvuxna män finns i lägenheten. Mannen lämnar ifrån sig plånboken. Vilket brott?',a:[
 [ran,'HD dömde för rån. För den instängde mannen framstod hotet som trängande fara, och gärningen var inte av mindre allvarlig art.'],
 [up,'Utpressning gäller när tvånget inte når upp till råntvång. Här var våldet omedelbart förestående.'],
 [ot,'Tvånget användes för att få mannens plånbok, och då är det rån.'],
 [st,'Plånboken lämnades över under hot om omedelbart våld. Det gör gärningen till rån.']],s:'NJA 1981 s. 273 (Rånet i lägenheten)'},
{t:'typ',k:'p',n:3,q:'En man tar en jacka med plånbok och nycklar på en bar och går. Ägaren får strax veta åt vilket håll han gick, hinner ifatt honom på gatan med jackan på sig och kräver tillbaka den. Mannen ger då ägaren flera knytnävsslag mot huvudet. Vilket brott?',a:[
 [ran,'Hovrätten dömde för rån. Den som har tagit något, påträffas på bar gärning och med våld sätter sig till motvärn mot den som vill ta tillbaka saken döms för rån. Bar gärning omfattar ett kort, sammanhängande förföljande från platsen.'],
 ['Stöld och misshandel','Så blir det när sambandet har brutits, till exempel när bytet redan är undangömt och våldet kommer senare (RH 2006:26). Här pågick förföljandet, och våldet användes för att behålla jackan.'],
 [st,'Tagandet av jackan var först en stöld, men våldet mot ägaren som ville ta tillbaka den gör gärningen till rån.'],
 [mi,'Våldet användes för att behålla det han hade tagit och ingår i rånet.']],s:'RH 2016:43; BrB 8:5 andra stycket'},
{t:'typ',k:'p',n:2,q:'En maskerad man höjer en rörtång mot kassörskan i en butik och kräver 500 kr. När han inte får några pengar tar han varor för 61 kr och höjer rörtången mot butiksföreståndaren, som försöker hindra honom i dörren. Vilket brott?',a:[
 [ran,'Hovrätten dömde för rån. Varorna togs med hjälp av hot som framstod som trängande fara, och det låga värdet ändrade inte det.'],
 ['Olaga hot och ringa stöld','Hotet användes för att komma åt och få med sig egendom. Då är det ett enda brott, rån.'],
 [rs,'Värdet var lågt, men hotet med rörtången gör gärningen till rån.'],
 [up,'Hotet gällde omedelbart våld med ett tillhygge.']],s:'RH 2009:81'},
{t:'typ',k:'p',n:2,q:'En man tar två träningsoveraller och en keps i en sportbutik och går ut utan att betala. Varornas värde ligger klart över den gräns där ett butikstillgrepp ses som ringa. Utanför butiken vill en butikskontrollant ta tillbaka varorna, vilket mannen förstår. Under ett längre handgemäng ger mannen honom vid olika tillfällen tre knytnävsslag i ansiktet och på kroppen. Hur ska gärningen bedömas?',a:[
 [ran,'Hovrätten dömde för rån. Våldet användes mot den som ville ta tillbaka varorna, det var upprepat och delvis riktat mot ansiktet, och gärningen var inte av mindre allvarlig art. En ledamot ville döma för stöld och misshandel. HD har bedömt ett liknande fall på samma sätt (NJA 2008 s. 900).'],
 ['Stöld och misshandel','Våldet användes på bar gärning för att behålla varorna. Då är det motvärnsfallet av rån.'],
 [st,'Slagen mot kontrollanten gör gärningen till rån.'],
 [gr,'Tre knytnävsslag är allvarligt nog för rån men långt från det som krävs för grovt rån.']],s:'RH 1999:116; NJA 2008 s. 900; BrB 8:5 andra stycket'},
{t:'grans',n:3,q:'En man tar plånbok och telefon från en man på gatan, försvinner runt ett hörn och gömmer pengarna. Några minuter senare kommer den bestulne ifatt honom och kräver tillbaka pengarna. Mannen skallar honom då och slår honom i ansiktet. Hur ska gärningarna bedömas?',a:[
 ['Stöld och misshandel','Motvärnsfallet av rån kräver att våldet används för att behålla det som har tagits. Här var bytet redan undangömt när våldet kom.'],
 [ran,'Våldet användes inte för att behålla det tagna, som redan var gömt.'],
 [gr,'Det var inte rån över huvud taget.'],
 ['Bara misshandel','Tagandet av plånboken och telefonen var en stöld.']],s:'RH 2006:26; jfr RH 2016:43'},
{t:'stadie',n:3,q:'Tre män planerar att med vapen ta pengar på en bank. Två av dem åker i en bil som de har tagit till banken med en automatkarbin, overaller, handskar och rånarluvor. De väntar strax intill banken men åker tillbaka utan att ha öppnat bildörren. Hur ska gärningen bedömas?',a:[
 ['Förberedelse till rån','Försökspunkten var inte nådd. Att färdas till platsen med vapen och utrustning är inte att påbörja själva rånet. Befattningen med vapnet som hjälpmedel var däremot förberedelse.'],
 ['Försök till rån','Det var underrätternas bedömning, men HD ändrade den. Försökspunkten ska inte läggas för långt från fullbordan.'],
 ['Inget brott, eftersom de ångrade sig','Förberedelse till rån är straffbar, och den var redan begången.'],
 ['Stämpling till rån','De hade gått längre än att bara komma överens. De hade tagit befattning med hjälpmedel.']],s:'NJA 1995 s. 405 (Getingerånet); BrB 8:12 och 23:1–2'}
]);

add('grovt-ran',[
{t:'typ',k:'p',n:2,q:'Två män beställer en taxiresa till en undanskymd plats. Där riktar mannen i framsätet en laddad gaspistol mot föraren, säger att hon överlever om hon håller sig lugn och tar taxikassan på omkring 3 000 kr. Föraren skadas inte. Vilket brott?',a:[
 [gr,'HD dömde för grovt rån, främst därför att vapenhot riktades mot en person i en så utsatt yrkesgrupp som taxiförare. Enligt förarbetena ska överfall mot taxiförare under yrkesutövning i regel bedömas som grovt rån.'],
 [ran,'Att ingen skadades och att bytet var litet hindrade inte att brottet var grovt.'],
 [up,'Hotet gällde omedelbart, livsfarligt våld.'],
 ['Olaga hot och stöld','Hotet användes för att ta kassan. Det är ett enda brott.']],s:'NJA 2002 s. 270; NJA 2018 s. 767 p. 16'},
{t:'typ',k:'p',n:2,q:'Två män tränger sig in hos en blind man i hans bostad. Den ene håller en kniv mot honom medan de tar föremål och kontanter för omkring 20 000 kr. Vilket brott begår mannen med kniven?',a:[
 [gr,'HD dömde honom för grovt rån: han utnyttjade hänsynslöst den blinde mannens skyddslösa ställning. Medgärningsmannen, vars uppsåt inte omfattade kniven, dömdes för rån.'],
 [ran,'Det blev rubriceringen för den som inte kände till kniven. För mannen med kniven var brottet grovt.'],
 [ib,'Tillgrepp efter intrång i en bostad är inbrottsstöld, men knivhotet mot den boende gör gärningen till rån.'],
 [up,'Hotet gällde omedelbart våld.']],s:'NJA 1992 s. 357; BrB 8:6 andra stycket 2'},
{t:'typ',k:'p',n:3,q:'Två maskerade män tar sig in på ett postkontor på natten. Allteftersom de tio anställda kommer till arbetet binder männen deras händer och fötter och tvingar dem att ligga på mage på golvet, den första i åttio minuter. En kniv trycks mot en kvinnas hals och en pistol hålls mot en anställds tinning. Männen tar omkring 400 000 kr från posten och de anställdas telefoner och pengar. Pistolen är inte skarpladdad. Hur ska brottet bedömas?',a:[
 [gr,'Hovrätten dömde för grovt rån på grund av hänsynslösheten, trots att vapnet inte var skarpladdat.'],
 [ran,'Att vapnet inte var skarpladdat avgjorde inte saken. Behandlingen av de anställda gjorde brottet grovt.'],
 ['Olaga frihetsberövande och stöld','Tvånget användes för att genomföra tillgreppet. Då är det rån, och här grovt rån.'],
 [up,'Våldet och hoten var omedelbara.']],s:'RH 2003:27'},
{t:'typ',k:'p',n:3,q:'Tre män stoppar en värdetransport och riktar skjutvapen mot väktarna. En av dem tvingar ner en väktare på marken, tar tag i hans hår och trycker vapnet mot hans huvud. De tar 5,3 miljoner kronor. Det går inte att utreda om vapnen var äkta eller laddade. Vilket brott?',a:[
 [gr,'Hovrätten dömde för grovt rån, trots att det inte var utrett att vapnen var äkta eller laddade.'],
 [ran,'Osäkerheten om vapnen hindrade inte att brottet bedömdes som grovt.'],
 [gs,'Hot med vapen mot väktarna gör gärningen till rån.'],
 [up,'Hotet gällde omedelbart våld.']],s:'RH 1993:23'},
{t:'grans',n:3,q:'Två män slår ner ägaren till en liten butik, sparkar och slår honom över hela kroppen, tar grepp om hans hals, slår honom i huvudet med en startpistol så att han blöder, avfyrar startpistolen mot honom och säger att hans dotter ska dödas om han inte öppnar kassaskåpet. Våldet är inte livsfarligt, och startpistolen kan inte skjuta ut någon projektil. Hur ska brottet bedömas?',a:[
 ['Rån av normalgraden','Våldet var relativt omfattande men inte livsfarligt, och gärningsmännen visade inte synnerlig råhet. Startpistolen kunde inte skjuta ut någon projektil och jämställdes närmast med en vapenattrapp. HD pekade också på den återhållsamhet som präglar praxis.'],
 [gr,'HD kallade rånet mycket allvarligt men stannade vid normalgraden efter en helhetsbedömning.'],
 ['Grovt rån redan på grund av startpistolen','Ett rån är inte grovt bara för att en vapenattrapp eller något liknande används.'],
 ['Misshandel och stöld','Våldet användes för att ta egendom. Det är rån.']],s:'NJA 2018 s. 767 I (Rånet i guldsmedsbutiken) p. 19–23 och p. 10–13'}
]);

add('v03-tillgrepp-av-fortskaffningsmedel',[
{t:'typ',k:'p',n:3,q:'En man får av en bekant veta var en uppbruten bil står och erbjuds köpa den för 1 500 kr. Han åker dit, startar bilen genom att vrida ihop tändkablarna och kör den några meter innan polisen kommer. Han förstår att bilen är tagen från sin ägare. Vilket brott?',a:[
 [tf,'Hovrätten dömde för tillgrepp av fortskaffningsmedel. Han tog och brukade själv olovligen bilen och kunde inte härleda någon rätt från den som anvisade den.'],
 ['Häleri','Åklagaren yrkade häleri i andra hand, men hovrätten dömde för tillgrepp av fortskaffningsmedel, eftersom han själv tog bilen där den stod.'],
 [rtf,'Hovrätten ansåg inte att brottet var ringa.'],
 [ob,'Olovligt brukande kräver att han redan hade bilen i sin besittning. Han tog den där den stod.']],s:'RH 1994:133'},
{t:'typ',k:'e',n:1,q:'En man tar en främmande snöskoter som står utanför en fjällstuga, kör flera mil till nästa by och lämnar den där. Han tänkte aldrig behålla den. Vilket brott?',a:[
 [tf,'Han tar och brukar olovligen ett motordrivet fortskaffningsmedel som tillhör någon annan, utan uppsåt att tillägna sig det.'],
 [st,'Stöld kräver uppsåt att tillägna sig det som tas. Han ville bara använda skotern.'],
 [ef,'Egenmäktigt förfarande gäller bara i annat fall än som anges i kapitlet. För motordrivna fortskaffningsmedel finns 8 kap. 7 §.'],
 [ob,'Olovligt brukande kräver att han redan hade skotern i sin besittning.']],s:'BrB 8:7 första stycket'},
{t:'typ',k:'e',n:2,q:'En 20-åring tar grannens motorcykel ur carporten medan grannen är bortrest, kör runt med den hela helgen och ställer tillbaka den med tom tank. Vilket brott?',a:[
 [tf,'Han tar och brukar olovligen grannens motorcykel utan uppsåt att tillägna sig den.'],
 [st,'Han ställer tillbaka motorcykeln och hade inte uppsåt att tillägna sig den.'],
 [rtf,'HD har bedömt ett mycket kortvarigt brukande av en moped med lågt värde som ringa (NJA 2021 s. 1102). En hel helgs körning med en motorcykel är något annat.'],
 [ef,'För motordrivna fortskaffningsmedel finns en egen bestämmelse i 8 kap. 7 §.']],s:'BrB 8:7 första stycket; jfr NJA 2021 s. 1102 p. 10–11'},
{t:'typ',k:'e',n:2,q:'En man har slutat på ett åkeri och lämnat tillbaka nycklarna. En kväll går han in på åkeriets gård, tar en av lastbilarna med en reservnyckel som han har behållit, kör den till en annan stad och lämnar den där. Han tänkte aldrig behålla den. Vilket brott?',a:[
 [tf,'Han tar och brukar olovligen lastbilen utan uppsåt att tillägna sig den.'],
 [ob,'Olovligt brukande gäller den som har saken i sin besittning. Han hade slutat och hade inte längre hand om lastbilen.'],
 [st,'Han lämnar lastbilen och hade inte uppsåt att tillägna sig den.'],
 [ef,'För motordrivna fortskaffningsmedel finns en egen bestämmelse i 8 kap. 7 §.']],s:'BrB 8:7 första stycket'}
]);

add('v04-ringa-tillgrepp-av-fortskaffningsmedel',[
{t:'typ',k:'e',n:2,q:'En 17-åring får på väg hem från en fest syn på en olåst äldre moped med lågt värde, sätter sig på den och kör ungefär 100 meter. Sedan ångrar han sig, kör tillbaka och ställer mopeden där den stod. Inget skadas. Vilket brott är utgångspunkten?',a:[
 [rtf,'Allt som HD lade vikt vid i NJA 2021 s. 1102 pekar mot ringa brott, och här är omständigheterna minst lika förmånliga: mycket kort brukande, impuls, lågt värde, inga skador och ingen nämnvärd risk. Dessutom ställde han själv tillbaka mopeden.'],
 [tf,'Brukandet var mycket kortvarigt och ofarligt, och mopeden hade lågt värde. Det talar för ringa brott.'],
 [st,'Han hade inte uppsåt att tillägna sig mopeden.'],
 [ef,'För motordrivna fortskaffningsmedel finns en egen bestämmelse i 8 kap. 7 §.']],s:'BrB 8:7 första stycket; NJA 2021 s. 1102 p. 10–13'},
{t:'typ',k:'e',n:2,q:'Två kamrater på en campingplats ser en äldre moped med lågt värde stå olåst utanför grannens husvagn. På impuls åker de på den omkring 150 meter till kiosken och tillbaka och ställer den där den stod. Inget skadas. Vilket brott är utgångspunkten?',a:[
 [rtf,'Brukandet var mycket kortvarigt, det var en impuls, mopeden hade lågt värde, inget skadades och risken för skada var liten. Det är de omständigheter som enligt HD talar för ringa brott.'],
 [tf,'Med ett så kort och ofarligt brukande av ett fordon med lågt värde är ringa brott utgångspunkten.'],
 [st,'De ställde tillbaka mopeden och hade inte uppsåt att tillägna sig den.'],
 ['Inget brott','De tog och brukade olovligen någon annans moped. Att brottet är ringa gör det inte straffritt.']],s:'BrB 8:7 första stycket; NJA 2021 s. 1102 p. 10–13'},
{t:'typ',k:'e',n:2,q:'En man ser en äldre snöskoter med lågt värde stå olåst vid en stuga. På impuls startar han den, kör omkring 100 meter över ett öppet fält och ställer tillbaka den. Inget skadas och ingen annan finns i närheten. Vilket brott är utgångspunkten?',a:[
 [rtf,'Mycket kort brukande, impuls, lågt värde, inga skador och ingen nämnvärd risk: det är de omständigheter som enligt HD talar för ringa brott.'],
 [tf,'Omständigheterna är så lindriga att ringa brott är utgångspunkten.'],
 [ef,'En snöskoter är ett motordrivet fortskaffningsmedel, och då gäller 8 kap. 7 §.'],
 [st,'Han hade inte uppsåt att tillägna sig skotern.']],s:'BrB 8:7 första stycket; NJA 2021 s. 1102 p. 10–13'},
{t:'typ',k:'e',n:3,q:'En kvinna kliver en sommarkväll ner i en gammal eka med lågt värde och en liten utombordsmotor, som ligger olåst vid en brygga. På impuls startar hon motorn, kör omkring 100 meter längs stranden och förtöjer ekan på samma plats igen. Inget skadas och ingen annan finns på vattnet. Vilket brott är utgångspunkten?',a:[
 [rtf,'En motorbåt är ett motordrivet fortskaffningsmedel. Brukandet var mycket kort, det var en impuls, värdet var lågt och inget skadades, vilket enligt HD talar för ringa brott.'],
 [ef,'Det hade gällt en roddbåt utan motor. En båt med motor omfattas av 8 kap. 7 § (NJA 2024 s. 542).'],
 [tf,'Omständigheterna är så lindriga att ringa brott är utgångspunkten.'],
 [st,'Hon hade inte uppsåt att tillägna sig båten.']],s:'BrB 8:7 första stycket; NJA 2021 s. 1102 p. 10–13; NJA 2024 s. 542'},
{t:'typ',k:'e',n:2,q:'En man ser en äldre fyrhjuling med lågt värde stå olåst på en gårdsplan. På impuls kör han den omkring 50 meter fram och tillbaka på gårdsplanen och ställer den där den stod. Inget skadas. Vilket brott är utgångspunkten?',a:[
 [rtf,'Mycket kort brukande, impuls, lågt värde och inga skador eller risker: det är de omständigheter som enligt HD talar för ringa brott.'],
 [tf,'Omständigheterna är så lindriga att ringa brott är utgångspunkten.'],
 [st,'Han hade inte uppsåt att tillägna sig fyrhjulingen.'],
 [ob,'Olovligt brukande kräver att han redan hade fyrhjulingen i sin besittning.']],s:'BrB 8:7 första stycket; NJA 2021 s. 1102 p. 10–13'},
{t:'grans',n:3,q:'Vilka omständigheter har betydelse för om ett tillgrepp av fortskaffningsmedel är ringa?',a:[
 ['Hur kortvarigt brukandet var, skador och risk för skador, syftet och graden av förslagenhet samt fordonets värde','En helhetsbedömning ska göras. Utrymmet för ringa brott är större vid impulshandlingar än vid planerade gärningar, och ett värdefullare fordon kan bara undantagsvis ge ringa brott.'],
 ['I första hand fordonets värde, på samma sätt som värdegränsen vid ringa stöld','Värdet är bara en av flera omständigheter som vägs samman.'],
 ['Om fordonet lämnas tillbaka oskadat till ägaren inom ett dygn','Någon sådan regel finns inte. Flera omständigheter vägs samman, bland annat hur kortvarigt brukandet var och vilka skador som uppstod.'],
 ['Gärningspersonens ålder och om han eller hon har körkort','Det rör inte gärningens svårhet. Det som vägs in är bland annat brukandets längd, skador, syfte och fordonets värde.']],s:'NJA 2021 s. 1102 p. 9–13'}
]);

add('v03-grovt-tillgrepp-av-fortskaffningsmedel',[
{t:'typ',k:'f',n:2,q:'En man går fram till en bil som står vid ett rödljus, riktar en pistol mot föraren och säger åt henne att kliva ur. Han kör sedan bilen till en annan stadsdel och lämnar den där. Han tänkte aldrig behålla den. Vilket brott är utgångspunkten?',a:[
 [gtf,'Att tvinga till sig ett fordon genom att hota föraren med vapen träffas enligt förarbetena av flera av omständigheterna i 8 kap. 7 § andra stycket: gärningen innefattar hot om brottslig gärning och är av särskilt farlig eller hänsynslös art.'],
 [ran,'Rån i stöldfallet kräver uppsåt att tillägna sig det som tas. Den som bara vill bruka bilen begår inte rån (NJA 1992 s. 26).'],
 [tf,'Vapenhotet gör att grovt brott är utgångspunkten.'],
 [st,'Han hade inte uppsåt att tillägna sig bilen.']],s:'BrB 8:7 andra stycket; prop. 2016/17:131 s. 92; NJA 1992 s. 26'},
{t:'typ',k:'f',n:2,q:'En man sliter upp dörren till en bil som just har parkerat, slår föraren flera gånger i ansiktet, drar ut honom och kör i väg med bilen. Efter en timme ställer han den på en parkeringsplats. Han tänkte aldrig behålla bilen. Vilket brott är utgångspunkten?',a:[
 [gtf,'Att tvinga till sig ett fordon genom att misshandla föraren träffas enligt förarbetena av flera av omständigheterna i 8 kap. 7 § andra stycket. Gärningen innefattar våld.'],
 [ran,'Rån i stöldfallet kräver uppsåt att tillägna sig det som tas. Han ville bara bruka bilen.'],
 [tf,'Våldet mot föraren gör att grovt brott är utgångspunkten.'],
 [st,'Han hade inte uppsåt att tillägna sig bilen.']],s:'BrB 8:7 andra stycket; prop. 2016/17:131 s. 92'},
{t:'typ',k:'f',n:3,q:'Två personer tar en hjullastare från en byggarbetsplats på natten, kör den till ett köpcentrum och backar med den rakt genom entrén till en guldsmedsbutik. De lämnar hjullastaren kvar i den förstörda entrén. Hur ska själva tagandet av hjullastaren bedömas som utgångspunkt?',a:[
 [gtf,'Enligt förarbetena lär ett tillgrepp av en entreprenadmaskin för att använda den som murbräcka vid ett inbrott vara av både särskilt farlig och hänsynslös art och, när maskinen verkligen används så, innebära synnerligen kännbar skada.'],
 [tf,'Syftet med tagandet och den skada som uppstod gör att grovt brott är utgångspunkten.'],
 [st,'De lämnade kvar maskinen och hade inte uppsåt att tillägna sig den.'],
 [ef,'En hjullastare är ett motordrivet fortskaffningsmedel, och då gäller 8 kap. 7 §.']],s:'BrB 8:7 andra stycket; prop. 2016/17:131 s. 92 f.'},
{t:'typ',k:'f',n:3,q:'En man tar en bil som han ser är ombyggd med handreglage och rullstolslyft. Ägaren är rullstolsburen och beroende av bilen. Mannen kör omkring med den i flera dagar och lämnar den sedan krockskadad. Vilket brott är utgångspunkten?',a:[
 [gtf,'Enligt förarbetena innebär tillgrepp av en bil som har specialanpassats för någon med funktionshinder i regel synnerligen kännbar skada, eftersom en sådan bil varken lätt eller snabbt kan ersättas. Ett sådant tillgrepp kan också vara av särskilt hänsynslös art.'],
 [tf,'Att bilen är specialanpassad för ägaren gör att grovt brott är utgångspunkten.'],
 [st,'Han lämnade bilen och hade inte uppsåt att tillägna sig den.'],
 [sk,'Krockskadorna är inte det centrala. Han tog och brukade bilen.']],s:'BrB 8:7 andra stycket; prop. 2016/17:131 s. 93'},
{t:'typ',k:'e',n:2,q:'En man stoppar en mopedist på en cykelbana, håller fram en kniv och säger åt honom att kliva av. Mannen kör sedan mopeden till andra sidan staden och ställer den där. Han tänkte aldrig behålla den. Vilket brott är utgångspunkten?',a:[
 [gtf,'Gärningen innefattar hot om brottslig gärning, vilket särskilt ska beaktas enligt 8 kap. 7 § andra stycket. Förarbetena nämner just den som tvingar till sig ett fordon genom att hota föraren med vapen.'],
 [ran,'Rån i stöldfallet kräver uppsåt att tillägna sig det som tas.'],
 [rtf,'Mopedens låga värde hjälper inte när den tas med knivhot.'],
 [tf,'Knivhotet gör att grovt brott är utgångspunkten.']],s:'BrB 8:7 andra stycket; prop. 2016/17:131 s. 92'},
{t:'typ',k:'e',n:2,q:'Två män hoppar ombord på en motorbåt i en gästhamn, slår ägaren i ansiktet med knytnävarna, kastar honom över bord och kör ut med båten. Några timmar senare lämnar de den vid en annan brygga. De tänkte aldrig behålla den. Vilket brott är utgångspunkten?',a:[
 [gtf,'Gärningen innefattar våld mot ägaren, vilket särskilt ska beaktas enligt 8 kap. 7 § andra stycket.'],
 [ran,'Rån i stöldfallet kräver uppsåt att tillägna sig det som tas. De ville bara bruka båten.'],
 [tf,'Våldet mot ägaren gör att grovt brott är utgångspunkten.'],
 [ef,'En motorbåt är ett motordrivet fortskaffningsmedel, och då gäller 8 kap. 7 §.']],s:'BrB 8:7 andra stycket; prop. 2016/17:131 s. 92'}
]);

add('v03-egenmaktigt-forfarande',[
{t:'typ',k:'p',n:2,q:'Två personer kedjar fast sig vid en skogsmaskin i ett avverkningsområde så att skogsbolaget inte kan använda den. Vilket brott?',a:[
 [ef,'HD dömde för egenmäktigt förfarande. De hindrade bolaget att använda maskinen och rubbade därmed olovligen bolagets besittning. Nöd förelåg inte.'],
 [sk,'Maskinen skadades inte. Det var besittningen som rubbades.'],
 [sj,'De hävdade ingen egen rätt till maskinen eller skogen.'],
 ['Inget brott, de handlade i nöd','HD prövade invändningen och fann att det inte förelåg någon nödsituation.']],s:'NJA 2000 s. 302'},
{t:'typ',k:'p',n:3,q:'En taxiförare ställer sin bil i en taxifil vid en järnvägsstation som tre andra taxibolag hyr, trots skyltar och trots att en polis just har sagt åt honom att inte göra det. Vilket brott?',a:[
 [ef,'Hovrätten dömde för egenmäktigt förfarande. Genom att ställa upp bilen rubbade han de tre bolagens besittning till marken. Att bara köra igenom området hade inte varit straffbart.'],
 ['Olaga intrång','Hovrätten dömde för egenmäktigt förfarande. Det var bolagens besittning till den hyrda marken som rubbades.'],
 [sj,'Han hade ingen egen rätt till filen som han försökte ta sig.'],
 ['Inget brott, bara en parkeringsfråga','Marken var upplåten till andra, och han rubbade deras besittning trots tillsägelse.']],s:'RH 2004:24'},
{t:'typ',k:'p',n:2,q:'Ett tjugotal personer sätter sig i dubbla led över transportvägen till en plats där provborrningar pågår på någon annans mark. De vägrar flytta sig när ett arbetsfordon ska fram. Vilket brott?',a:[
 [ef,'HD dömde för egenmäktigt förfarande: de gjorde olovligen intrång i någon annans besittning till fast egendom. Nöd godtogs inte.'],
 ['Olaga tvång','Ingen tvingades genom våld eller hot om brottslig gärning. De hindrade arbetet genom att sitta i vägen.'],
 [sk,'Ingenting skadades.'],
 ['Inget brott, de demonstrerade','Rätten att demonstrera ger ingen rätt att spärra någon annans arbetsplats. HD dömde för egenmäktigt förfarande.']],s:'NJA 1982 s. 621 (Rädda Voxnadalen)'},
{t:'typ',k:'e',n:1,q:'En man tar en kollegas nyckelknippa från hennes skrivbord och gömmer den i två dagar för att jäklas. Sedan lägger han tillbaka den. Vilket brott?',a:[
 [ef,'Han tar olovligen något utan uppsåt att tillägna sig det. Det är ett tillgrepp i annat fall än som anges i kapitlet.'],
 [st,'Stöld kräver uppsåt att tillägna sig det som tas. Han tänkte lämna tillbaka nycklarna.'],
 [sj,'Han har ingen rätt som han försöker ta sig.'],
 [ob,'Olovligt brukande kräver att han redan hade nycklarna i sin besittning. Han tog dem.']],s:'BrB 8:8 första stycket första meningen'},
{t:'grans',n:3,q:'En man som företräder ägaren till ett fiskevatten tar fiskespö och rulle från en person som fiskar där utan lov. Fiskelagen ger rätt att ta redskap i beslag, men han tänker inte anmäla saken till polis eller åklagare. Hur ska tagandet bedömas?',a:[
 ['Egenmäktigt förfarande','Den som inte tänker anmäla beslaget gör inget beslag enligt fiskelagen utan tar sakerna olovligen.'],
 ['Ett lagligt beslag','Ett beslag förutsätter avsikt att följa reglerna om beslag, bland annat att anmäla det.'],
 [st,'Åtalet och domen gällde egenmäktigt förfarande.'],
 ['Inget brott, eftersom fiskaren själv bröt mot lagen','Att fiskaren fiskade olovligt ger ingen rätt att ta hans saker utanför reglerna om beslag.']],s:'RH 2000:67'}
]);

add('v03-grovt-egenmaktigt-forfarande',[
{t:'typ',k:'p',n:3,q:'En berusad kvinna tror felaktigt att en annan kvinna vid en uttagsautomat har tagit hennes pengar. Hon sliter sedlarna, 1 900 kr, ur den andra kvinnans hand, tar ett hårt grepp om hennes axel och hals och vrider om hennes fingrar. Vilket brott?',a:[
 [gef,'Hovrätten dömde för grovt egenmäktigt förfarande. Eftersom hon trodde att pengarna var hennes hade hon inte uppsåt att tillägna sig någon annans egendom, men tagandet var olovligt. Våldet gjorde brottet grovt.'],
 [ran,'Rån i stöldfallet kräver stöld, och stöld kräver uppsåt att tillägna sig någon annans egendom. Det saknades.'],
 [ef,'Våldet var inte obetydligt, och det gjorde brottet grovt.'],
 ['Stöld och misshandel','Utan tillägnelseuppsåt är det inte stöld. Våldet gick enligt hovrätten upp i det grova egenmäktiga förfarandet.']],s:'RH 2000:52; BrB 8:8 andra stycket'},
{t:'typ',k:'f',n:3,q:'Under en pågående skilsmässa är makarna oense om vem som ska ha bilen, som hustrun har haft hand om sedan separationen. Mannen, som anser att bilen är hans, kommer till hennes bostad, knuffar omkull henne, vrider bilnyckeln ur hennes hand och kör i väg med bilen. Vilket brott är utgångspunkten?',a:[
 [gef,'Förarbetena nämner just den som med våld rubbar en annan persons besittning vid en tvist om äganderätt i samband med bodelning som exempel på grovt egenmäktigt förfarande.'],
 [sj,'Självtäkt har ingen grov grad. När någon med våld rubbar besittningen är grovt egenmäktigt förfarande utgångspunkten enligt förarbetena.'],
 [ef,'Våldet gör att grovt brott är utgångspunkten.'],
 [st,'Han anser att bilen är hans. Utan uppsåt att tillägna sig någon annans egendom är det inte stöld.']],s:'BrB 8:8 andra stycket; prop. 2016/17:131 s. 94'},
{t:'typ',k:'f',n:3,q:'En man har lämnat sin klocka som pant för ett lån hos en bekant. Innan lånet är betalt går han hem till den bekante, trycker upp honom mot väggen och tar tillbaka klockan. Vilket brott är utgångspunkten?',a:[
 [gef,'Förarbetena nämner den som med våld försöker ta tillbaka ett pantsatt föremål som exempel på grovt egenmäktigt förfarande.'],
 [sj,'Utan våld hade det varit självtäkt. Våldet gör att grovt egenmäktigt förfarande är utgångspunkten.'],
 [ran,'Klockan är hans egen. Rån i stöldfallet kräver att man tar något som tillhör någon annan.'],
 [st,'Man kan inte stjäla sin egen sak.']],s:'BrB 8:8 andra stycket; prop. 2016/17:131 s. 94'},
{t:'typ',k:'f',n:2,q:'En hyresvärd anser att hyresgästen ska flytta. Han går in i lägenheten, tar tag i hyresgästen, släpar ut honom i trapphuset och byter lås. Vilket brott är utgångspunkten?',a:[
 [gef,'Förarbetena nämner en hyresvärd som med våld avhyser en hyresgäst från bostaden som exempel på grovt egenmäktigt förfarande.'],
 [sj,'Att byta lås utan våld för att själv ta sig rätt är självtäkt. Våldet gör att grovt egenmäktigt förfarande är utgångspunkten.'],
 [ef,'Våldet gör att grovt brott är utgångspunkten.'],
 [sk,'Ingenting förstörs. Det är hyresgästens besittning till lägenheten som rubbas.']],s:'BrB 8:8 andra stycket; prop. 2016/17:131 s. 94'},
{t:'typ',k:'f',n:3,q:'För att stoppa arbetet på en byggarbetsplats tar en man i hemlighet bort en liten sprint, värd några kronor, ur lyftanordningen på en byggkran. Arbetarna under kranen riskerar att skadas allvarligt om kranen används. Vilket brott är utgångspunkten?',a:[
 [gef,'Förarbetena nämner den som för att hindra en verksamhet tar bort en ekonomiskt obetydlig del från en maskin, så att andra riskerar allvarlig skada, som exempel på en gärning av särskilt farlig eller hänsynslös art.'],
 [rs,'Han tar sprinten för att stoppa arbetet, inte för att göra den till sin.'],
 [ef,'Faran för andra gör att grovt brott är utgångspunkten.'],
 [sj,'Han har ingen rätt som han försöker ta sig.']],s:'BrB 8:8 andra stycket; prop. 2016/17:131 s. 94'},
{t:'typ',k:'f',n:3,q:'En man som är i konflikt med en granne lyfter en natt bort grindarna och stängselsektionerna runt grannens hästhage intill en trafikerad landsväg och lägger dem i ett dike. Hästarna kan ta sig ut på vägen. Vilket brott är utgångspunkten?',a:[
 [gef,'Förarbetena nämner den som genom att ta bort ett stängsel eller en annan avspärrning kan vålla svår skada på person eller egendom som exempel på en gärning av särskilt farlig eller hänsynslös art.'],
 [ef,'Faran för människor och djur gör att grovt brott är utgångspunkten.'],
 [st,'Han tar inte stängslet för att behålla det.'],
 [sk,'Stängslet förstörs inte. Det som gör gärningen allvarlig är faran när avspärrningen är borta.']],s:'BrB 8:8 andra stycket; prop. 2016/17:131 s. 94'}
]);

add('v03-sjalvtakt',[
{t:'typ',k:'e',n:2,q:'En kvinna har lånat ut sin borrmaskin till en granne över en helg. Grannen lämnar trots flera påminnelser inte tillbaka den. Hon bryter upp hänglåset till grannens förråd och tar tillbaka borrmaskinen. Vilket brott?',a:[
 [sj,'Borrmaskinen är hennes, men grannen hade den i sin besittning. Den som bryter ett lås och tar tillbaka sin sak på egen hand, i stället för att begära hjälp av myndigheterna, tar sig själv rätt.'],
 [st,'Man kan inte stjäla sin egen sak.'],
 [ef,'Syftet att själv ta sig rätt gör gärningen till självtäkt.'],
 [ib,'Ett förråd är inte en bostad, och hon tar inte någon annans egendom.']],s:'BrB 8:8–9'},
{t:'typ',k:'e',n:2,q:'En man har lånat ut sin utombordsmotor till en bekant över sommaren. När sommaren är slut vägrar den bekante att lämna tillbaka den. Mannen går in i den bekantes olåsta båthus, lyfter av motorn från den bekantes båt och tar hem den. Vilket brott?',a:[
 [sj,'Lånetiden var slut och mannen hade rätt att få tillbaka motorn, men den bekante hade den i sin besittning. Den som då tar saken på egen hand, i stället för att vända sig till Kronofogden, tar sig själv rätt.'],
 [st,'Man kan inte stjäla sin egen sak.'],
 [ef,'Åtgärden är i sig en sådan som avses i 8 §, men syftet att själv ta sig rätt gör den till självtäkt, som har en lindrigare straffskala.'],
 ['Inget brott, det är hans motor','Äganderätten ger ingen rätt att på egen hand rubba någon annans besittning.']],s:'BrB 8:8–9; jfr NJA 1991 s. 117'},
{t:'typ',k:'e',n:2,q:'En maskinuthyrare har hyrt ut en minigrävare. Hyrestiden har gått ut, men kunden lämnar inte tillbaka grävaren trots krav. Uthyraren åker till kundens tomt, lastar grävaren på en trailer och tar hem den utan att kunden vet om det. Vilket brott?',a:[
 [sj,'Kunden hade grävaren i sin besittning. Uthyraren hade rätt att få tillbaka den men tog sig den rätten själv i stället för att vända sig till Kronofogden.'],
 [tf,'Grävaren är uthyrarens egen. Tillgrepp av fortskaffningsmedel gäller fordon som tillhör någon annan.'],
 [st,'Man kan inte stjäla sin egen sak.'],
 ['Inget brott, det är uthyrarens grävare','Äganderätten ger ingen rätt att på egen hand rubba någon annans besittning.']],s:'BrB 8:8–9'}
]);

add('v03-olovlig-energiavledning',[
{t:'typ',k:'e',n:2,q:'En husbilsägare kopplar under en vecka in sin husbil på elskåpet till en byggarbetsplats som är stängd över helgerna, utan att fråga byggföretaget. Vilket brott?',a:[
 [en,'Han avleder olovligen elektrisk kraft från byggföretagets anläggning.'],
 [st,'För olovlig avledning av el finns en egen bestämmelse.'],
 [ef,'Egenmäktigt förfarande gäller bara i annat fall än som anges i kapitlet.'],
 [be,'Ingen förmås till någon handling genom vilseledande.']],s:'BrB 8:10 första stycket'},
{t:'typ',k:'e',n:2,q:'En hyresgäst drar en kabel från ett uttag i fastighetens tvättstuga in till sin lägenhet och driver sina element med fastighetsägarens el. Vilket brott?',a:[
 [en,'Han avleder olovligen elektrisk kraft från fastighetsägarens anläggning.'],
 [st,'För olovlig avledning av el finns en egen bestämmelse.'],
 [ob,'Olovligt brukande gäller saker som man har i sin besittning. Här avleds el.'],
 [sk,'Ingenting skadas.']],s:'BrB 8:10 första stycket'},
{t:'typ',k:'e',n:2,q:'Ett företag kopplar utan avtal in sin serverhall på kommunens fjärrkylenät och kyler lokalen med det. Vilket brott?',a:[
 [en,'Bestämmelsen gäller också den som olovligen avleder värmeenergi till ett rörledningssystem för kylning.'],
 ['Inget brott, bestämmelsen gäller bara el och fjärrvärme','Också olovlig användning av fjärrkyla omfattas.'],
 [st,'För olovlig avledning av energi finns en egen bestämmelse.'],
 [be,'Ingen förmås till någon handling genom vilseledande.']],s:'BrB 8:10 första stycket andra meningen'},
{t:'typ',k:'e',n:1,q:'En man laddar varje natt sin elbil i ett uttag på en främmande villas fasad, utan att fråga dem som bor där. Vilket brott?',a:[
 [en,'Han avleder olovligen elektrisk kraft från villaägarnas anläggning.'],
 [st,'För olovlig avledning av el finns en egen bestämmelse.'],
 [ef,'Egenmäktigt förfarande gäller bara i annat fall än som anges i kapitlet.'],
 [hf,'Hemfridsbrott gäller den som tränger in eller stannar kvar där någon bor. Frågan här gäller elen.']],s:'BrB 8:10 första stycket'},
{t:'grans',n:3,q:'En elabonnent gör ingrepp i sina elmätare så att de registrerar mindre el än han förbrukar. Gärningen kunde också ses som stöld eller bedrägeri. Vilken bestämmelse ska tillämpas?',a:[
 ['Bestämmelsen om olovlig avledning av el i 8 kap. 10 §','HD ansåg att bestämmelsen är avsedd att omfatta också gärningar som i och för sig kunde bedömas som stöld eller bedrägeri. Sedan 2017 talar ett ingrepp i mätaren dessutom i regel för att brottet är grovt.'],
 ['Bedrägeri, eftersom elbolaget vilseleds','HD valde bestämmelsen om avledning av el, bland annat för att slippa gränsdragningsproblem.'],
 ['Stöld, eftersom el har ett värde','HD valde den särskilda bestämmelsen.'],
 ['Skadegörelse','Ingreppet i mätaren var ett medel för att avleda el utan att betala.']],s:'NJA 1984 s. 512; prop. 2016/17:131 s. 95'}
]);

add('v03-grov-olovlig-energiavledning',[
{t:'typ',k:'f',n:2,q:'En villaägare bryter plomberingen på sin elmätare och sätter in en bygel så att mätaren bara registrerar en bråkdel av förbrukningen. Så fortsätter det i två år. Vilket brott är utgångspunkten?',a:[
 [gen,'Att ta bort eller manipulera mätutrustningen i samband med avledningen bör enligt förarbetena i regel innebära att gärningen är av särskilt farlig art, på grund av förslagenheten.'],
 [en,'Ingreppet i mätaren gör att grovt brott är utgångspunkten.'],
 [be,'Bestämmelsen i 8 kap. 10 § omfattar också gärningar som kunde ses som bedrägeri (NJA 1984 s. 512).'],
 [sk,'Ingreppet i mätaren är ett medel för att avleda el.']],s:'BrB 8:10 andra stycket; prop. 2016/17:131 s. 95'},
{t:'typ',k:'f',n:2,q:'En restaurangägare monterar bort elmätaren i restaurangens elcentral och kopplar ihop ledningarna direkt, så att ingen förbrukning registreras. Vilket brott är utgångspunkten?',a:[
 [gen,'Att ta bort mätutrustningen i samband med avledningen bör enligt förarbetena i regel innebära att gärningen är av särskilt farlig art.'],
 [en,'Att mätaren tas bort gör att grovt brott är utgångspunkten.'],
 [st,'För olovlig avledning av el finns en egen bestämmelse.'],
 [ef,'Egenmäktigt förfarande gäller bara i annat fall än som anges i kapitlet.']],s:'BrB 8:10 andra stycket; prop. 2016/17:131 s. 95'},
{t:'typ',k:'f',n:3,q:'En man fäster en stark magnet på sin elmätare så att mätverket bromsas och bara en del av förbrukningen registreras. Vilket brott är utgångspunkten?',a:[
 [gen,'Han manipulerar mätutrustningen, vilket enligt förarbetena i regel innebär att gärningen är av särskilt farlig art.'],
 [en,'Manipulationen av mätaren gör att grovt brott är utgångspunkten.'],
 [be,'Bestämmelsen i 8 kap. 10 § omfattar också gärningar som kunde ses som bedrägeri.'],
 [sk,'Mätaren förstörs inte. Den manipuleras för att el ska kunna avledas utan betalning.']],s:'BrB 8:10 andra stycket; prop. 2016/17:131 s. 95'},
{t:'typ',k:'f',n:3,q:'En fastighetsägare kopplar ur givarna till värmemätaren i fjärrvärmecentralen i sitt hyreshus, så att huset värms utan att förbrukningen mäts. Så fortsätter det i flera år. Vilket brott är utgångspunkten?',a:[
 [gen,'Bestämmelsen gäller också fjärrvärme, och att manipulera mätutrustningen innebär enligt förarbetena i regel att gärningen är av särskilt farlig art.'],
 [en,'Manipulationen av mätaren gör att grovt brott är utgångspunkten.'],
 ['Inget brott, bestämmelsen gäller bara el','Också värmeenergi ur ett rörledningssystem för uppvärmning omfattas.'],
 [st,'För olovlig avledning av energi finns en egen bestämmelse.']],s:'BrB 8:10; prop. 2016/17:131 s. 95'},
{t:'typ',k:'f',n:3,q:'En lokalhyresgäst kopplar om ledningarna i fastighetens elcentral så att elen till hans verkstad mäts på grannföretagets abonnemang. Grannföretaget, ett enmansföretag, får under ett år betala för en omfattande elförbrukning som inte är dess egen. Vilket brott är utgångspunkten?',a:[
 [gen,'Förarbetena nämner en lokalhyresgäst som kopplar om elledningarna, så att någon annan drabbas av kostnader för omfattande elförbrukning, som exempel på synnerligen kännbar skada.'],
 [en,'Den kännbara skadan för grannföretaget gör att grovt brott är utgångspunkten.'],
 [be,'Bestämmelsen i 8 kap. 10 § omfattar också gärningar som kunde ses som bedrägeri.'],
 [ef,'Egenmäktigt förfarande gäller bara i annat fall än som anges i kapitlet.']],s:'BrB 8:10 andra stycket; prop. 2016/17:131 s. 95'},
{t:'typ',k:'e',n:2,q:'Ett företag som driver stora växthus kopplar in sig på elnätet utan avtal och förbrukar under tre år el för omkring två miljoner kronor utan att betala. Vilket brott är utgångspunkten?',a:[
 [gen,'Gärningen avser betydande värde, vilket särskilt ska beaktas. Betydande värde bedöms som vid andra centrala förmögenhetsbrott, och två miljoner kronor ligger långt över den nivån.'],
 [en,'Värdet gör att grovt brott är utgångspunkten.'],
 [gs,'För olovlig avledning av el finns en egen bestämmelse med en egen grov grad.'],
 [be,'Bestämmelsen i 8 kap. 10 § omfattar också gärningar som kunde ses som bedrägeri.']],s:'BrB 8:10 andra stycket; jfr prop. 2016/17:131 s. 93 f.'}
]);

add('knivbrott',[
{t:'typ',k:'p',n:2,q:'En man har ett omkring 45 centimeter långt bollträ nedstucket mellan dörren och förarsätet i sin bil, som står på en allmän gata. Han säger att han har det för att kunna försvara sig och känna sig trygg. Vilket brott?',a:[
 [kn,'HD dömde för brott mot knivlagen. Ett bollträ av basebolltyp är ägnat att användas som vapen vid brott mot liv eller hälsa, förbudet gäller i fordon på allmän plats, och att ha det för sitt försvar är inte ett befogat innehav. Fallet var inte ringa.'],
 ['Inget brott, ett bollträ är ingen kniv','Lagen gäller också andra föremål som är ägnade att användas som vapen vid brott mot liv eller hälsa.'],
 ['Inget brott, ringa fall','Han var beredd att använda bollträet som tillhygge, och då var fallet inte ringa.'],
 [vb,'Vapenbrott gäller skjutvapen och annat som vapenlagen omfattar.']],s:'NJA 2011 s. 556 (Bollträet)'},
{t:'typ',k:'p',n:3,q:'En man väntar vid en busshållplats. Nedstucken i byxlinningen har han en slidkniv med elva centimeters blad, lätt att komma åt. Han är tydligt narkotikapåverkad och har narkotika på sig. Hur ska brottet mot knivlagen bedömas?',a:[
 ['Uppsåtligt brott av normalgraden','Omständigheterna var i förhållandevis hög grad försvårande, men brottet var av normalgraden. Straffvärdet låg på fängelsenivå.'],
 ['Grovt brott','För grovt brott krävs att omständigheterna är i hög grad försvårande. HD stannade vid normalgraden.'],
 ['Oaktsamt brott','Han visste att han bar kniven.'],
 ['Inget brott, ringa fall','Innehavet var uppsåtligt, obefogat och försvårat av flera omständigheter.']],s:'NJA 2026 s. 117 IV p. 24–25 och I p. 20 (Knivinnehavet I–IV)'},
{t:'typ',k:'f',n:2,q:'Ett sällskap har picknick i en stadspark. En av dem har med sig en stor överlevnadskniv för att skära bröd och ost. Vilket brott?',a:[
 [kn,'En picknick på allmän plats kan motivera matknivar och förskärare men enligt förarbetena inte större överlevnadsknivar eller stiletter, som är mer ägnade att användas som vapen än ändamålet kräver.'],
 ['Inget brott, innehavet är befogat','Ändamålet motiverar en matkniv, inte en kniv av det här slaget.'],
 [vb,'Vapenbrott gäller skjutvapen och annat som vapenlagen omfattar.'],
 ['Inget brott, eftersom han bara använder den till mat','Knivens art vägs in. Den måste stå i rimlig proportion till ändamålet.']],s:'Knivlagen 1 §; prop. 1987/88:98 s. 16, återgiven i NJA 2016 s. 30 p. 23'},
{t:'typ',k:'f',n:2,q:'En snickare går på fritiden på en utomhuskonsert med sin arbetskniv i bältet. Han arbetar inte på konserten och har kniven med sig för att han tycker att den är bra att ha. Vilket brott?',a:[
 [kn,'En hantverkare får bära sin arbetskniv i yrkesutövningen, men enligt förarbetena får en arbetskniv inte tas med till en tillställning eller sammankomst om innehavet inte är ett led i arbetet.'],
 ['Inget brott, hantverkare får alltid bära sin arbetskniv','Undantaget gäller innehav som hör ihop med arbetet, till exempel på väg till och från jobbet.'],
 ['Inget brott, ringa fall','Han tog medvetet med sig kniven till en tillställning utan godtagbar anledning.'],
 [vb,'Vapenbrott gäller skjutvapen och annat som vapenlagen omfattar.']],s:'Knivlagen 1 §; prop. 1987/88:98 s. 16 och prop. 1989/90:129 s. 21, återgivna i NJA 2016 s. 30 p. 21'},
{t:'typ',k:'p',n:3,q:'En kvinna har hjälpt en vän att laga mat och haft med sig en egen matlagningskniv med nio centimeters blad. Sent på kvällen går hon hemåt med kniven hopfälld längst ner i handväskan. På vägen försöker hon avstyra ett bråk mellan främlingar, och polisen hittar kniven. Har hon begått brott mot knivlagen?',a:[
 ['Nej, innehavet är befogat','HD frikände. Knivar måste kunna tas med till och från aktiviteter där det är naturligt att använda kniv, och kniven förvarades så att risken för våld var liten. Att hon ingrep i ett bråk var inget hon hade planerat.'],
 ['Ja, uppsåtligt brott','Innehavet hörde naturligt ihop med matlagningen hos vännen.'],
 ['Ja, men oaktsamt','Hon visste att hon hade kniven. Frågan var om innehavet var befogat, och det var det.'],
 ['Nej, det är ett ringa fall','Ringa fall prövas först när innehavet inte är befogat. Här var det befogat.']],s:'NJA 2016 s. 30 (Kniven i handväskan)'}
]);

add('grovt-knivbrott',[
{t:'typ',k:'p',n:3,q:'En gymnasieelev grips under en lektion. I bältet har han en kniv monterad så att den kan dras nedåt, och i fickan en mindre kniv. Båda är dolda. I hans skåp ligger ett metallrör. Dagen innan var han i bråk med andra ungdomar, och därefter sökte han på ord som ”mord” på sin telefon. Hur ska innehavet bedömas?',a:[
 [gkn,'HD dömde för grovt brott mot knivlagen: flera föremål, en särskild risk för att knivarna skulle komma till användning och en skola under skoltid, som är en särskilt skyddsvärd plats. Avgörandet är från 2020, innan minimistraffet för grovt brott höjdes till sex månader.'],
 [kn,'Det var underrätternas bedömning, men HD ändrade den.'],
 ['Förberedelse till grov misshandel','Han frikändes från det åtalet i tingsrätten. HD prövade rubriceringen enligt knivlagen.'],
 ['Inget brott, ringa fall','Innehavet var uppsåtligt och försvårat av flera omständigheter.']],s:'NJA 2020 s. 778 (Knivinnehavet i skolan) p. 18–20'},
{t:'grans',n:3,q:'Vad krävs för att ett brott mot knivlagen ska bedömas som grovt, nu när minimistraffet är fängelse i sex månader?',a:[
 ['Att omständigheterna är i hög grad försvårande','Så kan det vara om flera omständigheter talar för en påtaglig risk att kniven kommer till användning vid brott mot liv eller hälsa, eller om en enskild omständighet talar för det med särskild styrka.'],
 ['Att någon av punkterna i 4 § tredje stycket finns','Det räcker inte alltid. En samlad bedömning ska göras, och i två av HD:s mål räckte flera försvårande omständigheter inte.'],
 ['Att kniven har använts','Brottet gäller innehavet. Användning krävs inte.'],
 ['Att innehavaren tidigare är dömd','Tidigare våld kan vägas in men är inget krav.']],s:'NJA 2026 s. 117 I p. 13 och 20 (Knivinnehavet I–IV)'}
]);

// Brott med färre än sex typexempel, och varför. Testet kräver sex för alla andra.
const farre={'grovt-knivbrott':'Bara NJA 2020 s. 778 visar säkert var gränsen för grovt brott går. I NJA 2026 s. 117 II och IV räckte flera försvårande omständigheter inte. Fler typexempel vore egna gissningar.'};


/* ===== Brottsbalken 3 kap. Brott mot liv och hälsa (2.9) =====
 * Lagtexten läst hos lagen.nu 2026-12-30 (6, 7 och 9 §§ i lydelse enligt SFS 2026:1318). Enligt prop. 2025/26:218 s. 186 f. är 2026 års
 * ändringar inte avsedda att påverka gränserna mellan graderna. Gränsen mellan misshandel av normalgraden och grov misshandel
 * bygger på praxis från 2018 och framåt, eftersom minimistraffet höjdes 2017, eller på fall som klart träffas av lagtexten. */
const mord='@v03-mord',drap='@v03-drap',bdr='@v03-barnadrap',mh='@misshandel',rmh='@ringa-misshandel',gmh='@grov-misshandel',sgm='@synnerligen-grov-misshandel',
 vd='@v03-vallande-till-annans-dod',gvd='@v03-grovt-vallande-till-annans-dod',vk='@v03-vallande-till-kroppsskada-eller-sjukdom',gvk='@v03-grovt-vallande-till-kroppsskada-eller-sjukdom',
 ffa='@v03-framkallande-av-fara-for-annan',amb='@v04-arbetsmiljobrott';
const ny=(id,qs)=>{sets[id]=(sets[id]||[]).concat(qs);};

ny('v03-mord',[
{t:'typ',k:'p',n:2,q:'En man går till angrepp mot sin hustru med kniv. Hon får mer än 30 stick- och skärsår över nästan hela kroppen och försöker värja sig så gott hon kan. Hon dör av skadorna. Förloppet är inte helt kortvarigt. Mannen handlar i hastigt mod, och hans psykiska särdrag har sannolikt haft betydelse. Hur ska gärningen bedömas?',a:[
 [mord,'HD dömde för mord. Hustrun var skyddslös och närstående och utsattes för dödsångest och svåra lidanden. Att mannen handlade i hastigt mod räckte inte för att brottet skulle anses mindre grovt.'],
 [drap,'Hastigt mod och psykiska särdrag talade för dråp, men det räckte enligt HD inte mot hennes skyddslöshet, lidandet och att hon var närstående.'],
 [sgm,'Mannen hade uppsåt att döda. Då är det inte ett misshandelsbrott.'],
 ['Grov misshandel och vållande till annans död','Den rubriceringen används när uppsåtet inte omfattar döden. Här var det uppsåtligt dödande.']],s:'NJA 1989 s. 97'},
{t:'typ',k:'p',n:2,q:'En man tar struptag på sin sambo och håller kvar greppet tills hon dör. Det tar några minuter. Hon försöker gripa om hans armar men kan inte göra mycket motstånd, eftersom han ligger över henne. Han handlar i svartsjuka och i hastigt mod. Hur ska gärningen bedömas?',a:[
 [mord,'HD dömde för mord. Sambon var i en utsatt och skyddslös situation och närstående till mannen. Övriga omständigheter gjorde inte brottet mindre grovt.'],
 [drap,'Varken det hastiga modet eller svartsjukan räckte för att brottet skulle anses mindre grovt.'],
 [gmh,'Han dödade henne uppsåtligen. Då är det inte ett misshandelsbrott.'],
 [vd,'Vållande till annans död gäller oaktsamhet. Här var dödandet uppsåtligt.']],s:'NJA 1994 s. 310'},
{t:'typ',k:'p',n:3,q:'En man lever under stark press på grund av problem i äktenskapet. Han är utmattad och ur balans och befinner sig enligt den rättspsykiatriska utredningen i en djup kris. En dag hugger han hastigt och utan planering sin hustru till döds med kniv. Hon har inte provocerat honom och är helt skyddslös. Hur ska gärningen bedömas?',a:[
 [mord,'HD dömde för mord. Mot det som talade i mildrande riktning stod att han handlade utan provokation, att hustrun var helt skyddslös och att hon var närstående. De mildrande omständigheterna hade inte den styrka som krävs för dråp.'],
 [drap,'Pressen, krisen och det hastiga förloppet talade för dråp, men HD fann att det inte räckte.'],
 [sgm,'Han hade uppsåt att döda.'],
 [bdr,'Barnadråp gäller bara en kvinna som dödar sitt barn i samband med födelsen.']],s:'NJA 2002 s. 116'},
{t:'typ',k:'p',n:3,q:'En man utsätter sin sambo för omfattande trubbigt våld mot i stort sett hela kroppen och huvudet under en beaktansvärd tid. Hon dör av skadorna tillsammans med andra bidragande orsaker. Mannen insåg risken för att hon skulle dö och var likgiltig inför att det skedde. Hur ska gärningen bedömas?',a:[
 [mord,'HD dömde för mord. Det räcker att våldet har varit en bidragande orsak till döden, och likgiltighetsuppsåt är uppsåt. Det var ingen impulshandling med hastigt förlopp, så brottet var inte mindre grovt.'],
 [sgm,'Så dömde hovrätten, men HD ändrade. När uppsåtet omfattar döden är det mord eller dråp.'],
 [drap,'Våldet var brutalt och utdraget, och han hade slagit henne tidigare. Brottet var inte mindre grovt.'],
 [gvd,'Vållande gäller oaktsamhet. HD fann att mannen hade likgiltighetsuppsåt till döden.']],s:'NJA 2024 s. 36'},
{t:'typ',k:'p',n:2,q:'Efter ett bråk går en man fram till en bil där en annan man sitter och skjuter medvetet tre skott med ett avsågat jaktgevär på nära håll in i bilen. Mannen i bilen är helt försvarslös och dör. Beslutet att skjuta fattades först vid bilen. Hur ska gärningen bedömas?',a:[
 [mord,'Hovrätten dömde för mord. Tre medvetna skott på nära håll visar uppsåt att döda, och han visade särskild råhet mot en försvarslös person. Att uppsåtet uppkom sent gjorde inte brottet mindre grovt.'],
 [drap,'Att beslutet fattades i stunden räckte inte. Brottet var inte mindre grovt.'],
 [vd,'Skotten avlossades medvetet på nära håll. Det var inget vådaskott.'],
 [gmh,'Den som medvetet skjuter tre skott på nära håll mot en människa har uppsåt till att personen dör.']],s:'RH 2000:37'},
{t:'typ',k:'e',n:1,q:'En man bestämmer sig för att hans tidigare affärspartner ska dö. Under flera veckor kartlägger han partnerns vanor. En kväll väntar han utanför partnerns garage och skjuter honom i huvudet på nära håll. Partnern dör. Vilket brott?',a:[
 [mord,'Han berövar en annan människa livet med avsikt. Det är mord, och inget gör brottet mindre grovt: gärningen var planerad och riktad mot en intet ont anande person.'],
 [drap,'Dråp förutsätter att brottet är mindre grovt, till exempel efter en allvarlig provokation. En planerad avrättning är motsatsen.'],
 [gvd,'Vållande gäller oaktsamhet. Här var dödandet avsiktligt.'],
 [sgm,'Uppsåtet gällde att döda, inte att skada.']],s:'BrB 3:1–2'},
{t:'typ',k:'e',n:1,q:'En kvinna vill komma åt sin makes livförsäkring. Under en månad blandar hon gift i hans mat i ökande doser. Han dör. Vilket brott?',a:[
 [mord,'Hon berövar honom livet med avsikt och efter planering, för egen vinning. Det är mord.'],
 [drap,'Inget gör brottet mindre grovt. Det var planerat och utfördes för pengar.'],
 [vd,'Hon ville att han skulle dö. Det är inte oaktsamhet.'],
 [sgm,'Uppsåtet gällde döden, inte bara skada eller sjukdom.']],s:'BrB 3:1–2'},
{t:'grans',n:2,q:'En svårt sjuk kvinna vill dö. Hennes mor lägger på hennes begäran fram en dödlig dos tabletter och dryck. Dottern sväljer själv tabletterna av fri vilja och dör. Hur ska moderns ansvar bedömas?',a:[
 ['Inget brott','Det var medhjälp till självmord, som inte är straffbart. Modern hade bara gjort det möjligt för dottern att själv vidta de åtgärder som ledde till döden. Gärningen var så osjälvständig i förhållande till dotterns eget handlande att modern inte hade berövat henne livet.'],
 ['Dråp','Åtalet för dråp ogillades. Modern hade inte själv berövat dottern livet.'],
 ['Mord','Det var dottern som själv tog tabletterna av fri vilja.'],
 ['Vållande till annans död','Hovrätten bedömde gärningen som medhjälp till självmord, som inte är straffbelagd.']],s:'RH 1996:69'},
{t:'vem',n:3,q:'En man ger en annan i uppdrag att döda en viss person. Utföraren tar fel på person och skjuter ihjäl någon annan. Vad kan uppdragsgivaren dömas för?',a:[
 ['Anstiftan av mord på den som faktiskt dödades','Förväxlingen fritar inte uppdragsgivaren. Han döms för anstiftan av mord på det faktiska offret, men inte dessutom för anstiftan av försök till mord på den han ville få dödad.'],
 ['Bara stämpling till mord, eftersom fel person dog','Ett mord har begåtts till följd av uppdraget. Då är det anstiftan av mord.'],
 ['Ingenting, eftersom han inte ville att den personen skulle dö','Förväxlingen saknar betydelse för uppdragsgivarens ansvar.'],
 ['Anstiftan av mord på offret och anstiftan av försök till mord på den tilltänkte','HD frikände från anstiftan av försök till mord på den tilltänkte.']],s:'NJA 2022 s. 675'},
{t:'stadie',n:3,q:'En man lägger ut meddelandet ”Söker klivare bra betalt” i flera chattgrupper som är inriktade på kriminalitet. Han har konkreta planer på att få en viss person dödad, men ingen utförare hör av sig. Hur ska gärningen bedömas?',a:[
 ['Stämpling till mord','Den som söker anstifta någon annan att utföra ett mord begår stämpling. Det gäller också när meddelandet riktas till en krets oidentifierade personer. Faran för att ett mord skulle ske var mer än ringa.'],
 ['Inget brott, eftersom ingen åtog sig uppdraget','Stämpling kräver inte att någon tackar ja.'],
 ['Försök till mord','Försök kräver att utförandet av brottet har påbörjats.'],
 ['Förberedelse till mord','Förberedelse gäller betalning eller befattning med hjälpmedel. Att söka efter en utförare är stämpling.']],s:'NJA 2026 s. 57; BrB 3:11 och 23:2'},
{t:'stadie',n:1,q:'Vilka förstadier och sidoformer är straffbara vid mord?',a:[
 ['Försök, förberedelse, stämpling och underlåtenhet att avslöja eller förhindra brottet','3 kap. 11 § nämner alla fyra för mord och dråp.'],
 ['Försök och förberedelse, men inte stämpling','Också stämpling och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Också underlåtenhet att avslöja eller förhindra brottet är straffbar.'],
 ['Bara försök, eftersom övriga förstadier inte är straffbara vid det här brottet','Försök, förberedelse och stämpling är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.']],s:'BrB 3:11'},
{t:'ovrigt',n:2,q:'Vilken av de här omständigheterna nämns INTE i 3 kap. 1 § som skäl för livstids fängelse?',a:[
 ['Att offret var närstående till gärningspersonen','Det nämns inte i paragrafen. I praxis om gränsen mot dråp har det däremot haft betydelse att offret var närstående och skyddslöst.'],
 ['Att gärningen föregåtts av noggrann planering','Det nämns i paragrafen.'],
 ['Att gärningen syftat till att främja eller dölja annan brottslighet','Det nämns i paragrafen.'],
 ['Att gärningen inneburit svårt lidande för offret','Det nämns i paragrafen.']],s:'BrB 3:1'}
]);

ny('v03-drap',[
{t:'typ',k:'p',n:2,q:'Två vänner har tillbringat natten tillsammans och är påverkade av sprit och narkotika. De börjar gräla på gatan. Den ene grips av besinningslöst raseri och hugger den andre flera gånger med kraft i hjärttrakten. Allt går mycket fort. Vännen dör. Hur ska gärningen bedömas?',a:[
 [drap,'HD dömde för dråp. Dödandet var uppsåtligt, men det skedde i besinningslöst raseri under mycket kort tid och präglades inte av grymhet. När omständigheterna är ovissa ska det lindrigare alternativet väljas.'],
 [mord,'Antalet hugg talade för mord, men förloppet var mycket kort och utan grymhet.'],
 [gmh,'Kraftiga hugg i hjärttrakten visar att uppsåtet omfattade döden.'],
 [gvd,'Dödandet var uppsåtligt.']],s:'NJA 1987 s. 33'},
{t:'typ',k:'p',n:3,q:'En starkt berusad 19-åring gör sällskap med en äldre man en natt. Mannen tar ett kraftigt grepp om 19-åringens huvud, drar ner honom mot sitt mellangärde och uppmanar honom till en sexuell handling. 19-åringen hamnar i okontrollerat ursinne och dödar mannen med ett mycket stort antal knivhugg på ett par minuter. Hur ska gärningen bedömas?',a:[
 [drap,'HD dömde för dråp. 19-åringen hade utsatts för en förhållandevis allvarlig provokation, och hela dödandet skedde i stark affekt under helt kort tid.'],
 [mord,'Det stora antalet hugg gav anledning till viss tvekan, men provokationen, affekten och det korta förloppet gjorde brottet mindre grovt.'],
 ['Inget brott, det var nödvärn','Knivhuggen gick långt utöver vad som kunde vara försvarligt.'],
 [sgm,'Dödandet var uppsåtligt.']],s:'NJA 1995 s. 464'},
{t:'typ',k:'p',n:3,q:'En man fruktar angrepp från kriminella och har olagligt skaffat en pistol för att försvara sig. En natt bryter någon upp hans ytterdörr. Rädd och stressad skjuter han mot den okände genom dörren. Det är polisen som gör en inbrytning, och ingen träffas. Hur ska gärningen bedömas?',a:[
 ['Försök till dråp','HD dömde för försök till dråp. Han trodde sig vara angripen, men att skjuta med ett livsfarligt vapen mot en okänd angripare var uppenbart oförsvarligt. Situationen var förutsebar för honom, så han kunde inte heller gå fri för att han svårligen kunde besinna sig.'],
 ['Försök till mord','Omständigheterna, bland annat att han trodde sig vara angripen, gjorde att HD bedömde brottet som försök till dråp.'],
 ['Inget brott, det var nödvärn','Skottet var uppenbart oförsvarligt.'],
 [ffa,'Han sköt uppsåtligen mot en människa. Framkallande av fara gäller grov oaktsamhet.']],s:'NJA 2003 s. 670'},
{t:'ovrigt',n:1,q:'Vad skiljer dråp från mord enligt lagtexten?',a:[
 ['Dråp är ett uppsåtligt dödande som är mindre grovt med hänsyn till det som föranlett gärningen eller annars','Mord är huvudregeln. Dråp gäller när brottet är att anse som mindre grovt.'],
 ['Dråp begås av grov oaktsamhet, mord kräver uppsåt','Båda brotten kräver uppsåt. Dödande av oaktsamhet är vållande till annans död.'],
 ['Dråp är ett oplanerat dödande, mord ett planerat','Planering är inte gränsen i lagtexten. Dråp är mindre grovt med hänsyn till det som föranlett gärningen eller annars.'],
 ['Dråp kräver bara likgiltighetsuppsåt, mord kräver avsikt att döda','Uppsåtsformen avgör inte. Också mord kan begås med likgiltighetsuppsåt.']],s:'BrB 3:1–2; NJA 2002 s. 116'},
{t:'stadie',n:2,q:'Är stämpling till dråp straffbar?',a:[
 ['Ja','3 kap. 11 § straffbelägger försök, förberedelse och stämpling till dråp samt underlåtenhet att avslöja eller förhindra brottet.'],
 ['Nej, bara försök','Också förberedelse och stämpling är straffbara.'],
 ['Nej, bara vid mord','Bestämmelsen gäller både mord och dråp.'],
 ['Bara om brottet fullbordas','Stämpling är ett förstadium och förutsätter inte fullbordan.']],s:'BrB 3:11'}
]);

ny('v03-barnadrap',[
{t:'typ',k:'p',n:2,q:'En kvinna har hållit sin graviditet hemlig för alla. Hon föder barnet ensam i sin bostad och berövar det livet i mycket nära anslutning till förlossningen, innan efterbörden har kommit. Hon ringer efter hjälp först när hon själv håller på att förblöda. Hur ska gärningen bedömas?',a:[
 [bdr,'Hovrätten dömde för barnadråp. Barnet dödades vid födelsen, och kvinnan var dessutom i svårt trångmål efter att ensam ha fött barnet utan att någon visste om graviditeten.'],
 [mord,'Åtalet gällde mord, men gärningen föll under den särskilda bestämmelsen om barnadråp.'],
 [drap,'För en kvinna som dödar sitt barn vid födelsen finns den särskilda bestämmelsen i 3 kap. 3 §.'],
 [vd,'Hon dödade barnet uppsåtligen.']],s:'RH 2004:63'},
{t:'typ',k:'e',n:2,q:'En 17-årig flicka föder i hemlighet ett barn på en toalett. Direkt efter födseln, upprörd och i panik, håller hon för barnets näsa och mun tills det dör. Vilket brott?',a:[
 [bdr,'En kvinna som dödar sitt barn vid födelsen döms för barnadråp.'],
 [mord,'Den särskilda bestämmelsen om barnadråp gäller när modern dödar barnet vid födelsen.'],
 [vd,'Hon handlade uppsåtligen.'],
 [gmh,'Uppsåtet omfattade att barnet dog.']],s:'BrB 3:3; jfr RH 2004:63'},
{t:'grans',n:2,q:'En man berövar sitt nyfödda barn livet strax efter förlossningen. Kan han dömas för barnadråp?',a:[
 ['Nej, bestämmelsen gäller bara en kvinna som dödar sitt eget barn','Fadern döms för mord eller dråp.'],
 ['Ja, bestämmelsen gäller båda föräldrarna till ett nyfött barn','Bestämmelsen gäller bara en kvinna som dödar sitt eget barn.'],
 ['Ja, om han var i upprivet sinnestillstånd på grund av förlossningen','Bestämmelsen gäller bara en kvinna som dödar sitt eget barn.'],
 ['Ja, om han handlade tillsammans med barnets mor','Också då gäller bestämmelsen bara kvinnan. Mannens gärning bedöms enligt 1 eller 2 §.']],s:'BrB 3:3'},
{t:'grans',n:2,q:'En kvinna berövar sitt treåriga barn livet under en depression som inte har något samband med någon förlossning. Kan det vara barnadråp?',a:[
 ['Nej, dödandet måste ske vid födelsen eller ha samband med nedkomsten','Barnadråp förutsätter att dödandet sker vid födelsen eller medan kvinnan på grund av nedkomsten är i upprivet sinnestillstånd eller svårt trångmål. Utan samband med nedkomsten gäller de vanliga bestämmelserna om mord och dråp.'],
 ['Ja, eftersom det är mamman som dödar sitt eget barn','Det räcker inte. Sambandet med nedkomsten krävs.'],
 ['Ja, eftersom barnet ännu inte har fyllt sju år','Någon sådan åldersgräns finns inte.'],
 ['Ja, eftersom depressionen satte henne i upprivet sinnestillstånd','Sinnestillståndet ska bero på nedkomsten.']],s:'BrB 3:3'},
{t:'ovrigt',n:2,q:'Vad menas med ”vid födelsen” i bestämmelsen om barnadråp?',a:[
 ['Tiden från att förlossningsarbetet börjar till dess att barnet är framfött','Därutöver gäller bestämmelsen tiden efteråt, så länge kvinnan på grund av nedkomsten är i upprivet sinnestillstånd eller svårt trångmål.'],
 ['Tiden från födseln till dess att barnet har lämnat förlossningsavdelningen','Med vid födelsen menas tiden från att förlossningsarbetet börjar till dess att barnet är framfött.'],
 ['Barnets första levnadsdygn, räknat från det att barnet är framfött','Med vid födelsen menas tiden från att förlossningsarbetet börjar till dess att barnet är framfött.'],
 ['Barnets första levnadsår, så länge mamman själv vårdar barnet','Med vid födelsen menas tiden från att förlossningsarbetet börjar till dess att barnet är framfött.']],s:'RH 2004:63; BrB 3:3'},
{t:'stadie',n:3,q:'Vilka förstadier till barnadråp är straffbara?',a:[
 ['Försök och förberedelse','3 kap. 11 § nämner barnadråp bland brotten där försök och förberedelse är straffbara, men inte bland dem där stämpling är det.'],
 ['Försök, förberedelse och stämpling','Stämpling gäller mord, dråp, grov misshandel och synnerligen grov misshandel.'],
 ['Bara försök','Också förberedelse är straffbar.'],
 ['Inga','Försök och förberedelse är straffbara.']],s:'BrB 3:11'}
]);

ny('misshandel',[
{t:'typ',k:'p',n:1,q:'I samband med att ett barn ska lämnas över uppstår tumult. En man tar struptag på en annan man och trycker upp honom mot en vägg. Den andre får svårt att andas men inga skador. Hur ska gärningen bedömas?',a:[
 [mh,'HD dömde för misshandel av normalgraden. Andnöd är ett sådant fysiskt lidande som räknas som smärta i misshandelsbestämmelsen, och gärningen låg med marginal över gränsen för ringa brott.'],
 [rmh,'Ett struptag med andnöd ligger enligt HD med marginal över det ringa brottet.'],
 ['Ofredande','När gärningen orsakar smärta, och dit räknas andnöd, är det misshandel.'],
 [gmh,'Inget i fallet nådde upp till livsfara, svår skada eller särskild hänsynslöshet.']],s:'NJA 2025 s. 1408'},
{t:'typ',k:'p',n:2,q:'En elev vägrar följa lärarens tillsägelser och fäller grovt stötande kommentarer. När läraren har rest honom från stolen slår han henne avsiktligt med öppen hand över tinningen, mitt under lektionen och inför klassen. Hon får övergående smärta. Hur ska gärningen bedömas?',a:[
 [mh,'Hovrätten dömde för misshandel av normalgraden. Smärtan var övergående, men slaget riktades mot en lärare under lektion inför klassen och försvårade allvarligt hennes arbete.'],
 [rmh,'Skadan talade för ringa brott, men omständigheterna gjorde att brottet inte var ringa.'],
 ['Ofredande','Slaget orsakade smärta. Då är det misshandel.'],
 ['Inget brott, läraren tog först tag i honom','Att läraren reste honom från stolen gav honom ingen rätt att slå.']],s:'RH 2007:75'},
{t:'typ',k:'p',n:2,q:'Under en ishockeymatch i kvalet till högsta serien ger en spelare en motståndare en kraftig stöt med klubban i dubbelhandsfattning mot nacken. Stöten har inget direkt samband med spelet, är förbjuden enligt reglerna och kommer helt oväntat. Motståndaren får ont. Hur ska gärningen bedömas?',a:[
 [mh,'HD dömde för misshandel. Den som deltar i idrott samtycker till visst våld, men en kraftig stöt mot ett oskyddat område utan samband med spelet ligger utanför det som samtycke och social adekvans tillåter.'],
 ['Inget brott, idrottsutövare har samtyckt till våld i spelet','Samtycket täcker inte en sådan gärning vid sidan av spelet.'],
 [vk,'Stöten var uppsåtlig.'],
 [gmh,'Gärningen bedömdes som misshandel av normalgraden.']],s:'NJA 2018 s. 591'},
{t:'typ',k:'p',n:3,q:'En man tar ett kraftigt struptag på sin sambo och hugger henne flera gånger i armen och benet med en liten, tunn fruktkniv med tio centimeters blad. Angreppet är oprovocerat och skrämmande. Skadorna blir inte särskilt allvarliga, och hans mamma och syster kommer genast till hennes hjälp. Hur ska gärningen bedömas?',a:[
 [mh,'HD dömde för misshandel av normalgraden. Mannen hade visat hänsynslöshet, men inte en hänsynslöshet som gick klart utöver vad som ligger i att tillfoga skadorna. Det var en allvarlig misshandel men inte grov.'],
 [gmh,'Så dömde tingsrätten och hovrätten, men HD ändrade. Kniven var liten, skadorna begränsade och hon fick genast hjälp.'],
 ['Försök till dråp','Uppsåt att döda var inte aktuellt i målet.'],
 [rmh,'Struptag och knivhugg är långt från ett ringa brott.']],s:'NJA 2023 s. 560 (Fruktkniven)'},
{t:'typ',k:'e',n:1,q:'Som ett ”skämt” häller en man i hemlighet ett starkt sömnmedel i en kollegas kaffe. Kollegan somnar djupt vid skrivbordet och går inte att väcka på flera timmar. Vilket brott?',a:[
 [mh,'Den som försätter någon i vanmakt eller något annat sådant tillstånd döms för misshandel, även om ingen skada eller smärta uppstår.'],
 ['Ofredande','När någon försätts i vanmakt är det misshandel enligt 3 kap. 5 §.'],
 [ffa,'Här har en effekt inträffat, och den orsakades uppsåtligen.'],
 ['Inget brott, kollegan fick ingen skada','Vanmakt räcker. Skada eller smärta krävs inte.']],s:'BrB 3:5'},
{t:'typ',k:'e',n:1,q:'En man ger sin granne flera knytnävsslag i ansiktet och på överkroppen under ett gräl om en parkeringsplats. Grannen får näsblod, en svullen läpp och blåmärken som sitter i en vecka. Vilket brott?',a:[
 [mh,'Flera knytnävsslag som ger kroppsskada och smärta är misshandel av normalgraden.'],
 [rmh,'Flera slag i ansiktet med skador som sitter i en vecka är inte ett ringa brott.'],
 [gmh,'Inget tyder på livsfara, svår kroppsskada eller särskild hänsynslöshet eller råhet.'],
 ['Ofredande','Gärningen orsakade kroppsskada och smärta.']],s:'BrB 3:5'},
{t:'grans',n:2,q:'En man ger en annan en kraftig knuff med båda händerna. Den knuffade faller och bryter underarmen. Mannen tänkte inte på risken för en sådan skada, och inget tydde på att den knuffade var särskilt lättskadad. Hur ska gärningen bedömas?',a:[
 ['Ofredande och vållande till kroppsskada','Knuffen var uppsåtlig och i sig ett ofredande. Armbrottet täcktes inte av uppsåt, eftersom mannen inte ens var medvetet oaktsam i förhållande till skadan. Skadan orsakades av oaktsamhet.'],
 ['Misshandel','Uppsåtet måste omfatta skadan eller smärtan. Likgiltighetsuppsåt kräver minst insikt om risken.'],
 ['Grov misshandel','Skadan täcktes inte av uppsåt.'],
 ['Inget brott','Knuffen var ett ofredande och skadan vållades av oaktsamhet.']],s:'NJA 2005 s. 732'},
{t:'ovrigt',n:2,q:'Två skolpojkar ger sig frivilligt in i ett slagsmål där båda är lika aktiva. Vad gäller om ansvar för misshandel i en sådan situation?',a:[
 ['Så länge följderna stannar vid smärta och ringare övergående skador kan ansvar inte komma i fråga, på grund av samtycke','Den som ger sig in i ett sådant bråk är inställd på att i någon utsträckning tillfogas smärta och mindre skador som blåmärken.'],
 ['Båda döms för misshandel, eftersom samtycke saknar betydelse när någon använder våld','Samtycke kan utesluta ansvar så länge följderna stannar vid smärta och ringare övergående skador.'],
 ['Ingen kan dömas, hur allvarliga skadorna än blir, eftersom båda deltog frivilligt','Samtycket täcker bara smärta och ringare övergående skador.'],
 ['Bara den som utdelade det första slaget kan dömas för misshandel','Det avgörande är samtycket och hur allvarliga följderna blir, inte vem som slog först.']],s:'NJA 1993 s. 553'},
{t:'ovrigt',n:2,q:'Kan misshandel begås genom att någon låter bli att handla?',a:[
 ['Ja, om personen har en garantställning, till exempel ansvar för ett barns omvårdnad','HD har slagit fast det i ett fall där ett barn med en smärtsam brännskada inte fick vård. Den åtalade sambon friades, eftersom han inte hade en sådan ställning i förhållande till barnet.'],
 ['Nej, misshandel kräver alltid en aktiv handling mot den andres kropp','Underlåtenhet kan räcka när det finns en garantställning.'],
 ['Ja, var och en som ser någon lida är skyldig att ingripa','Någon allmän skyldighet att ingripa finns inte. Det krävs en garantställning.'],
 ['Ja, men bara den som arbetar inom vård eller omsorg','Garantställning kan finnas också för till exempel föräldrar.']],s:'NJA 2013 s. 588'},
{t:'stadie',n:2,q:'Vilka förstadier till misshandel av normalgraden är straffbara?',a:[
 ['Försök och förberedelse','3 kap. 11 § gäller försök och förberedelse till misshandel som inte är ringa. Stämpling är straffbar först vid grov misshandel.'],
 ['Försök, förberedelse och stämpling','Stämpling gäller grov och synnerligen grov misshandel.'],
 ['Inga','Försök och förberedelse är straffbara när brottet inte är ringa.'],
 ['Bara förberedelse','Också försök är straffbart.']],s:'BrB 3:11'}
]);

ny('ringa-misshandel',[
{t:'typ',k:'p',n:2,q:'En förälder blir arg när den åttaåriga dottern bråkar med sin lillebror och ger henne ett slag över benen med ett skärp. Slaget ger kortvarig och lindrig smärta. Inget tyder på att det är en uppfostringsmetod som används återkommande. Hur ska gärningen bedömas?',a:[
 [rmh,'HD dömde för ringa misshandel. Det var försvårande att slaget riktades mot ett litet barn i hemmet och gavs med ett skärp, men det var ett enstaka slag med kortvarig och lindrig smärta. Antalet dagsböter sattes högt.'],
 [mh,'Tingsrätten dömde så, men HD fann vid en samlad bedömning att brottet var ringa.'],
 ['Inget brott, föräldrar får tillrättavisa sina barn','All kroppslig bestraffning av barn är förbjuden, och slaget var misshandel.'],
 ['Ofredande','Slaget orsakade smärta.']],s:'NJA 2017 s. 1129'},
{t:'typ',k:'p',n:2,q:'På en fest där alla är mer eller mindre alkoholpåverkade häller någon en läskedryck över en man. Mannen svarar med ett knytnävsslag i ansiktet. Den som träffas får ett tre centimeter långt sår som sys och en svullnad. Skadan bedöms som lindrig. Hur ska slaget bedömas?',a:[
 [rmh,'HD dömde för ringa misshandel med hänsyn till den lindriga skadan och omständigheterna i övrigt.'],
 [mh,'HD fann att straffvärdet inte var högre än att brottet kunde bedömas som ringa.'],
 ['Inget brott, det var nödvärn','Att få läsk hälld över sig ger inte rätt att slå.'],
 [vk,'Slaget var uppsåtligt.']],s:'NJA 1996 s. 782'},
{t:'typ',k:'e',n:1,q:'Under ett gräl på en parkering ger en man en bekant en örfil med öppen hand. Det svider en kort stund men ger ingen skada. Inget mer händer. Vilket brott är utgångspunkten?',a:[
 [rmh,'Ett enstaka slag med öppen hand mellan vuxna, som bara ger kortvarig smärta och ingen skada, är utgångsvis ett ringa brott.'],
 [mh,'Våldet och följderna är så begränsade att ringa brott är utgångspunkten.'],
 ['Inget brott','Slaget orsakade smärta. Då är det misshandel, om än ringa.'],
 [gmh,'Inget i gärningen är i närheten av ett grovt brott.']],s:'BrB 3:5; jfr NJA 2017 s. 1129 p. 11'},
{t:'ovrigt',n:2,q:'Vad avgör om en misshandel är ringa?',a:[
 ['En samlad bedömning av alla omständigheter, där skadan och smärtan är utgångspunkten','Också vem våldet riktas mot, var det sker och om tillhyggen används vägs in.'],
 ['I första hand om misshandeln lämnade en synlig skada','Skadan och smärtan är utgångspunkten, men alla omständigheter vägs in. En synlig skada krävs inte.'],
 ['I första hand hur många slag eller sparkar som utdelades','Antalet avgör inte ensamt. En samlad bedömning görs med skadan och smärtan som utgångspunkt.'],
 ['Om målsäganden själv anser att händelsen var bagatellartad','Målsägandens uppfattning avgör inte rubriceringen.']],s:'NJA 2017 s. 1129; RH 2007:75'},
{t:'stadie',n:1,q:'Är försök till ringa misshandel straffbart?',a:[
 ['Nej','3 kap. 11 § gäller bara försök och förberedelse till misshandel som inte är ringa.'],
 ['Ja','Försök är straffbart bara när misshandeln inte är ringa.'],
 ['Ja, om tillhygge används','Lagen gör inget sådant undantag. Däremot kan ett tillhygge göra att brottet inte är ringa.'],
 ['Ja, mot barn','Lagen gör inget sådant undantag.']],s:'BrB 3:11'}
]);

ny('grov-misshandel',[
{t:'typ',k:'p',n:2,q:'Två personer går till en kvinnas lägenhet. När hon står innanför ytterdörren kastar de in en smällare genom brevinkastet. Den exploderar. Yttersta delen av hennes tumme slits sönder, och hon får frakturer, senskador och nedsatt hörsel. Angreppet är helt oprovocerat. Hur ska gärningen bedömas?',a:[
 [gmh,'HD dömde för grov misshandel. Skadorna var betydande, även om de inte var svåra i lagens mening, och de visade hänsynslöshet och råhet genom ett oprovocerat angrepp i hennes hem med likgiltighet för vad som skulle drabba henne.'],
 [mh,'Betydande skador tillsammans med hänsynslösheten gjorde brottet grovt.'],
 [sgm,'Omständigheterna var inte så starkt försvårande.'],
 [vk,'De kastade in smällaren med uppsåt.']],s:'NJA 2018 s. 574 (Brevinkastet)'},
{t:'typ',k:'p',n:2,q:'En man sätter sig grensle över en kvinna och tar strupgrepp på henne tills hon hamnar i ett livshotande tillstånd. Sedan släpper han. Det går inte att bevisa att han hade uppsåt att döda henne. Hur ska gärningen bedömas?',a:[
 [gmh,'HD dömde för grov misshandel. Uppsåt att döda var inte styrkt, men gärningen var livsfarlig.'],
 ['Försök till mord','Uppsåt att döda kunde inte styrkas.'],
 [mh,'En livsfarlig gärning är grov misshandel.'],
 [ffa,'Strupgreppet var uppsåtligt och orsakade ett livshotande tillstånd.']],s:'NJA 1998 s. 86; BrB 3:6'},
{t:'typ',k:'p',n:3,q:'En 15-åring hugger en annan person tre gånger med kniv. Åtminstone det tredje hugget innebär typiskt sett en avsevärd risk för att den huggne dör, men han överlever. Det går inte att visa att 15-åringen var likgiltig inför att offret kunde dö. Hur ska gärningen bedömas?',a:[
 [gmh,'HD dömde för grov misshandel. Hos en 15-åring kunde risken inte utan vidare tas till intäkt för likgiltighet inför döden, så uppsåt att döda var inte styrkt.'],
 ['Försök till dråp','Uppsåt till döden kunde inte styrkas hos 15-åringen.'],
 [mh,'Livsfarliga knivhugg gör misshandeln grov.'],
 [gvk,'Knivhuggen var uppsåtliga.']],s:'NJA 2004 s. 479'},
{t:'typ',k:'p',n:3,q:'Två män sparkar omkull en man. När han ligger på marken ger de honom ett stort antal kraftiga sparkar mot kropp och huvud. De går därifrån en kort stund, kommer tillbaka och fortsätter sparka. Han får brott på ansiktsskelettet och revbensbrott med blod i lungsäcken. Skadorna på bröstkorgen är livshotande. Hur ska gärningen bedömas?',a:[
 [gmh,'HD dömde för grov misshandel. Omständigheterna var inte så försvårande att misshandeln var synnerligen grov.'],
 [sgm,'Så dömde tingsrätten, men hovrätten och HD stannade vid grov misshandel.'],
 [mh,'Livshotande skador efter sparkar mot huvudet på en liggande person är grov misshandel.'],
 ['Försök till mord','Åtalet gällde misshandel.']],s:'NJA 2011 s. 89'},
{t:'typ',k:'p',n:2,q:'En vuxen i hemmet utsätter vid flera tillfällen under några veckor ett litet barn för trubbigt våld mot kroppen och kraftiga överböjningar av lederna. Barnet utsätts med all sannolikhet för stort lidande men får inga bestående men. Hur ska de allvarligaste gärningarna bedömas?',a:[
 [gmh,'Hovrätten dömde för grov misshandel. Synnerligen grov misshandel är förbehållen de allra allvarligaste fallen, och barnet fick inga bestående men.'],
 [sgm,'Hovrätten stannade vid grov misshandel.'],
 [mh,'Våld av det slaget mot ett litet, skyddslöst barn är grov misshandel.'],
 [rmh,'Upprepat våld mot ett litet barn är aldrig ringa.']],s:'RH 2014:63'},
{t:'typ',k:'e',n:1,q:'En man slår en annan i huvudet med ett järnrör. Den slagne får skallfraktur och en livshotande hjärnblödning men överlever. Uppsåt att döda kan inte styrkas. Vilket brott är utgångspunkten?',a:[
 [gmh,'Gärningen var livsfarlig och orsakade en svår kroppsskada. Det är de omständigheter som särskilt ska beaktas för grov misshandel.'],
 [mh,'Livsfara och svår kroppsskada gör misshandeln grov.'],
 ['Försök till dråp','Enligt frågan omfattade uppsåtet inte döden.'],
 [gvk,'Slaget var uppsåtligt.']],s:'BrB 3:6 första stycket'},
{t:'ovrigt',n:3,q:'Vad krävs för att ”särskild hänsynslöshet eller råhet” ska göra en misshandel grov?',a:[
 ['Att hänsynslösheten eller råheten går klart utöver vad som ligger i att tillfoga den aktuella skadan','Som exempel har HD nämnt våld i särskilt integritetskränkande former, gemensamt våld mot en ensam person och våld mot den som är skyddslös.'],
 ['Att ett vapen eller tillhygge har använts vid misshandeln','Det kan göra brottet grovt på annan grund. Särskild hänsynslöshet eller råhet kräver att den går klart utöver vad som ligger i att tillfoga skadan.'],
 ['Att skadan har blivit bestående eller livshotande','Det rör skadans svårhet, som är en annan omständighet i bestämmelsen.'],
 ['Att gärningen var planerad och inte begicks i hastigt mod','Planering avgör inte ensam. Hänsynslösheten eller råheten ska gå klart utöver vad som ligger i att tillfoga skadan.']],s:'NJA 2023 s. 560 p. 14–15; NJA 2018 s. 574 p. 22'},
{t:'stadie',n:2,q:'Vilket förstadium är straffbart vid grov misshandel men inte vid misshandel av normalgraden?',a:[
 ['Stämpling','Stämpling och underlåtenhet att avslöja eller förhindra brottet gäller grov och synnerligen grov misshandel. Försök och förberedelse gäller också normalgraden.'],
 ['Försök','Försök är straffbart också vid normalgraden.'],
 ['Förberedelse','Förberedelse är straffbar också vid normalgraden.'],
 ['Inget, förstadierna är desamma','Stämpling tillkommer vid grov misshandel.']],s:'BrB 3:11'}
]);

ny('synnerligen-grov-misshandel',[
{t:'typ',k:'p',n:2,q:'En man går oprovocerat till angrepp mot en fysiskt mycket svagare kvinna i hennes hem. Under flera timmar tar han strypgrepp tills det svartnar för henne, slår henne med tillhyggen, häller kokhett vatten på hennes underliv och slår ett hyllplan mot henne när hon ligger försvarslös, så att benet bryts. Han frågar varför hon aldrig dör. Hur ska gärningen bedömas?',a:[
 [sgm,'HD dömde för synnerligen grov misshandel. Gärningen orsakade synnerligt lidande, med mycket svåra smärtor och stark dödsångest under lång tid, och mannen visade synnerlig hänsynslöshet. Det krävdes inte att skadorna var bestående.'],
 [gmh,'Så dömde tingsrätten och hovrätten, men HD ändrade.'],
 ['Försök till mord','Uppsåt att döda var inte föremål för prövning i HD.'],
 [mh,'Våldet var av allra allvarligaste slag.']],s:'NJA 2020 s. 564 (Den utdragna misshandeln)'},
{t:'typ',k:'p',n:2,q:'En man vill bestraffa en person som inte längre vill vara med i hans mc-gruppering. I en källare skjuter han honom med pistol genom låret och underbenet, vilket ger omfattande medicinska komplikationer. Hur ska gärningen bedömas?',a:[
 [sgm,'Hovrätten dömde för synnerligen grov misshandel. Gärningen var en bestraffning, präglades av hänsynslöshet och utfördes så att skytten saknade kontroll över vilken skada den skulle ge.'],
 [gmh,'Hovrätten fann omständigheterna så försvårande att misshandeln var synnerligen grov.'],
 ['Försök till mord','Hovrätten dömde för synnerligen grov misshandel.'],
 [gvk,'Skotten avlossades uppsåtligen.']],s:'RH 2012:24'},
{t:'typ',k:'f',n:2,q:'En man kastar avsiktligt frätande syra i ansiktet på sin tidigare partner för att förstöra hennes syn. Hon blir blind för resten av livet. Vilket brott är utgångspunkten?',a:[
 [sgm,'Att kroppsskadan är bestående ska särskilt beaktas. Förlust av synen är förarbetenas eget exempel på en bestående svår kroppsskada, och skadan täcks här av uppsåt.'],
 [gmh,'En uppsåtligt tillfogad livsvarig svår skada för brottet till den synnerligen grova graden.'],
 [mh,'Skadan är av allra allvarligaste slag.'],
 [gvk,'Gärningen var uppsåtlig.']],s:'BrB 3:6 andra stycket; prop. 2009/10:147 s. 38'},
{t:'typ',k:'f',n:3,q:'Tre personer håller en man fången i en lägenhet i ett dygn. För att få honom att berätta var pengar finns bränner de honom med cigaretter, slår honom med kablar och bryter hans fingrar ett i taget. Han har kraftiga smärtor hela tiden och tror att han ska dö. Vilket brott är utgångspunkten när det gäller våldet?',a:[
 [sgm,'Gärningen har orsakat synnerligt lidande: kraftig och långvarig smärta vid tortyrliknande våld under ett utdraget förlopp, med stark dödsångest. Dessutom misshandlar flera personer en ensam.'],
 [gmh,'Tortyrliknande våld under lång tid är det förarbetena pekar ut som synnerligen grovt.'],
 [mh,'Våldet är av allra allvarligaste slag.'],
 ['Försök till mord','Uppsåt att döda framgår inte.']],s:'BrB 3:6 andra stycket; prop. 2009/10:147 s. 38; jfr NJA 2020 s. 564'},
{t:'typ',k:'f',n:3,q:'En man stampar upprepade gånger med full kraft på huvudet på en medvetslös man som ligger på marken. Han förstår att stampen kan ge skador för livet. Uppsåt att döda kan inte styrkas. Den liggande mannen får en bestående hjärnskada och behöver vård dygnet runt resten av livet. Vilket brott är utgångspunkten?',a:[
 [sgm,'Kroppsskadan är bestående, och bestående hjärnskada är ett av förarbetenas exempel. Skadan täcks av uppsåt, och våldet riktades mot en person som inte kunde försvara sig.'],
 [gmh,'En uppsåtligt tillfogad bestående hjärnskada hör till den synnerligen grova graden.'],
 [gvk,'Våldet var uppsåtligt.'],
 [mh,'Skadan är av allra allvarligaste slag.']],s:'BrB 3:6 andra stycket; prop. 2009/10:147 s. 38'},
{t:'ovrigt',n:3,q:'Vad menas med att kroppsskadan är ”bestående” i 3 kap. 6 § andra stycket?',a:[
 ['Att skadan bedöms vara livsvarig, till exempel förlust av synen, kvarstående förlamning eller bestående hjärnskada','Omständigheten ska dessutom täckas av gärningspersonens uppsåt.'],
 ['Att skadan har krävt sjukhusvård och en längre tids sjukskrivning','Bestående betyder att skadan bedöms vara livsvarig.'],
 ['Att skadan finns kvar när åtalet prövas av domstolen','Bestående betyder att skadan bedöms vara livsvarig.'],
 ['Att skadan lämnar synliga ärr, oavsett hur allvarliga de är','Bestående betyder att skadan bedöms vara livsvarig, och den ska dessutom vara svår.']],s:'Prop. 2009/10:147 s. 38'},
{t:'grans',n:3,q:'En man ger en kvinna slag mot öronen, sparkar och stampar på henne, slår henne med ett bälte och ger henne kort därefter ett knivhugg. Hennes son är alldeles intill henne, vilket gör det svårt för henne att värja sig. Hur ska gärningen bedömas?',a:[
 ['Grov misshandel, inte synnerligen grov','Mannen visade hänsynslöshet och råhet utöver vad som ligger i skadorna, men den var inte så kvalificerad att misshandeln var synnerligen grov.'],
 ['Synnerligen grov misshandel','Hovrätten stannade vid grov misshandel.'],
 ['Misshandel av normalgraden','Skadorna och hänsynslösheten gjorde brottet grovt.'],
 ['Försök till dråp','Hovrätten dömde för grov misshandel.']],s:'RH 2014:66'}
]);

ny('v03-vallande-till-annans-dod',[
{t:'typ',k:'p',n:2,q:'En man säljer via en webbplats särskilt farliga och svårdoserade preparat som är avsedda för missbruk. Flera köpare tar frivilligt preparaten och dör. Mannen har inte velat att någon ska dö. Hur ska hans ansvar för dödsfallen bedömas?',a:[
 [vd,'HD dömde för vållande till annans död. Försäljningen var ett otillåtet risktagande, och att köparna själva tog preparaten fritog inte säljaren från ansvar.'],
 ['Inget brott, köparna tog preparaten frivilligt','Köparnas eget handlande bröt inte säljarens ansvar när preparaten var särskilt farliga och svårdoserade.'],
 [drap,'Dråp kräver uppsåt till döden.'],
 [ffa,'Här inträffade dödsfall. Då gäller 3 kap. 7 §.']],s:'NJA 2020 s. 397'},
{t:'typ',k:'p',n:2,q:'En sjuksköterska ska bereda ett dropp till ett tre månader gammalt barn. Av misstag blandar hon lösningen tio gånger starkare än ordinerat, och barnet dör av förgiftning. Arbetssituationen är inte pressad, och hon har möjlighet att kontrollera beräkningen. Sjukhusets rutiner har allvarliga brister. Hur ska gärningen bedömas?',a:[
 [vd,'HD dömde för vållande till annans död. Att droppet skulle ges till ett spädbarn krävde särskild noggrannhet, och bristerna i sjukhusets rutiner begränsade inte hennes eget ansvar att kontrollera beredningen.'],
 ['Inget brott, felet låg i sjukhusets rutiner','Rutinbristerna tog inte bort hennes eget ansvar.'],
 [gvd,'Åtalet och domen gällde brott av normalgraden.'],
 [amb,'Arbetsmiljöbrott gäller den som åsidosätter skyldigheter enligt arbetsmiljölagen till skydd för arbetstagare.']],s:'NJA 2006 s. 228'},
{t:'typ',k:'p',n:2,q:'En man har åtagit sig att sköta snöskottningen på taken till fastigheter vid ett av stadens mest trafikerade gångstråk. Han vet att snö och is kan samlas på ett visst ställe på taket men tar inte bort den och spärrar inte av gångbanan. Ett isblock faller ner och dödar en gångtrafikant. Hur ska gärningen bedömas?',a:[
 [vd,'HD dömde för vållande till annans död. Den som har tagit på sig ansvaret måste röja taket eller åtminstone spärra av gångbanan. Underlåtenheten var straffbar oaktsamhet, och brottet var inte ringa.'],
 ['Inget brott, det var en olyckshändelse','Han hade åtagit sig ansvaret och kände till risken.'],
 [ffa,'En människa dog. Då gäller 3 kap. 7 §.'],
 [gvd,'HD dömde för brott av normalgraden.']],s:'NJA 2005 s. 372'},
{t:'typ',k:'p',n:3,q:'En bilförare är mycket trött men fortsätter köra. Han somnar vid ratten och kör på två personer. Den ena dör och den andra skadas mycket allvarligt. Han är nykter och har inte kört fortare än tillåtet. Hur ska ansvaret för dödsfallet bedömas?',a:[
 [vd,'Hovrätten dömde för vållande till annans död av normalgraden. Oaktsamheten var allvarlig, men den innefattade inte ett medvetet risktagande av allvarligt slag, så brottet var inte grovt.'],
 [gvd,'Tingsrätten dömde för grovt brott, men hovrätten ändrade.'],
 ['Inget brott, han somnade','Han borde inte ha fortsatt köra när han var så trött.'],
 [drap,'Det fanns inget uppsåt.']],s:'RH 2002:13'},
{t:'typ',k:'e',n:1,q:'En förälder badar sin ettåring i badkaret. Föräldern lämnar barnet ensamt i vattnet i ett par minuter för att svara i telefon i ett annat rum. Barnet drunknar. Vilket brott?',a:[
 [vd,'Föräldern orsakar barnets död av oaktsamhet. Att lämna en ettåring ensam i ett badkar är ett tydligt avsteg från den aktsamhet som krävs av den som ansvarar för barnet.'],
 ['Inget brott, det var en olycka','Den som har ansvaret för ett litet barn får inte lämna det ensamt i vatten.'],
 [drap,'Det fanns inget uppsåt.'],
 [ffa,'Barnet dog. Då gäller 3 kap. 7 §.']],s:'BrB 3:7'},
{t:'grans',n:2,q:'Vad skiljer vållande till annans död från dråp?',a:[
 ['Vållande begås av oaktsamhet, dråp kräver uppsåt till att någon dör','Uppsåt kan vara avsikt, insikt eller likgiltighet inför att döden inträffar.'],
 ['Vållande kräver grov oaktsamhet, dråp vanlig oaktsamhet','Dråp kräver uppsåt. Vållande till annans död begås av oaktsamhet.'],
 ['Vållande gäller dödsfall i trafik och arbetsliv, dråp övriga dödsfall','Gränsen går vid uppsåtet, inte vid var dödsfallet inträffar.'],
 ['Vållande gäller när offret självt har bidragit till dödsfallet','Offrets medverkan avgör inte. Gränsen går vid uppsåtet.']],s:'BrB 3:2 och 3:7'},
{t:'ovrigt',n:3,q:'Flera orsaker har samverkat till ett dödsfall. Vad krävs för att den tilltalades handlande ska anses ha orsakat döden?',a:[
 ['Att handlandet har varit en bidragande orsak','Det krävs inte att handlandet var den enda orsaken eller huvudorsaken.'],
 ['Att handlandet var den enda orsaken','Det krävs inte.'],
 ['Att handlandet var huvudorsaken','Det krävs inte.'],
 ['Att döden inträffade omedelbart','Tidsförloppet avgör inte orsakssambandet.']],s:'NJA 2024 s. 36'},
{t:'stadie',n:1,q:'Är försök till vållande till annans död straffbart?',a:[
 ['Nej','3 kap. 11 § nämner inte brottet, och ett oaktsamhetsbrott kan inte försökas.'],
 ['Ja','Brottet finns inte med i 3 kap. 11 §.'],
 ['Ja, om brottet hade varit grovt','Inte heller då.'],
 ['Ja, i trafiken','Någon sådan regel finns inte.']],s:'BrB 3:11'}
]);

ny('v03-grovt-vallande-till-annans-dod',[
{t:'typ',k:'p',n:2,q:'En man blir irriterad på ett nästan nyfött barn som inte vill äta och skakar henne kraftigt upp och ner utan att stödja hennes nacke. Barnet dör av hjärnskadorna. Uppsåt till att hon skulle dö kan inte visas, inte heller i form av likgiltighet. Hur ska ansvaret för dödsfallet bedömas?',a:[
 [gvd,'HD dömde för vållande till annans död, grovt brott. Att behandla ett nästan nyfött barn så var så oförsvarligt att brottet var grovt.'],
 [vd,'Våldet mot ett spädbarn var så oförsvarligt att brottet var grovt.'],
 [mord,'Uppsåt att döda fanns inte.'],
 [bdr,'Barnadråp gäller bara modern och förutsätter uppsåtligt dödande.']],s:'NJA 1992 s. 85'},
{t:'typ',k:'e',n:1,q:'En kraftigt berusad man kör bil genom ett bostadsområde, tappar kontrollen och kör ihjäl en fotgängare på trottoaren. Vilket brott är utgångspunkten för dödsfallet?',a:[
 [gvd,'Att gärningspersonen var påverkad av alkohol när det krävdes särskild uppmärksamhet eller skicklighet ska särskilt beaktas för grovt brott.'],
 [vd,'Alkoholpåverkan vid bilkörning är just en av de omständigheter som talar för grovt brott.'],
 [drap,'Uppsåt att döda framgår inte.'],
 [ffa,'En människa dog.']],s:'BrB 3:7 andra stycket 2'},
{t:'typ',k:'e',n:2,q:'En man kör i 140 km/h på en gata i tätort med 40 km/h, förbi en skola när barnen slutar för dagen, och fortsätter mot rött ljus. Han kör på ett barn på övergångsstället. Barnet dör. Vilket brott är utgångspunkten för dödsfallet?',a:[
 [gvd,'Körningen innefattade ett medvetet risktagande av allvarligt slag, vilket särskilt ska beaktas för grovt brott.'],
 [vd,'Ett så medvetet och allvarligt risktagande gör brottet grovt.'],
 [mord,'Uppsåt att döda framgår inte.'],
 [ffa,'Ett barn dog. Då gäller 3 kap. 7 §.']],s:'BrB 3:7 andra stycket 1'},
{t:'ovrigt',n:3,q:'År 2026 höjdes minimistraffet för grovt vållande till annans död från ett till två års fängelse. Var höjningen avsedd att flytta gränsen mellan brott av normalgraden och grovt brott?',a:[
 ['Nej, den skulle höja straffnivån för de gärningar som redan bedöms som grova','Det sägs uttryckligen i förarbetena.'],
 ['Ja, gränsen höjdes så att färre gärningar ska bedömas som grova','Gränsen var inte avsedd att påverkas.'],
 ['Ja, gränsen sänktes så att fler gärningar ska bedömas som grova','Gränsen var inte avsedd att påverkas.'],
 ['Förarbetena tar inte ställning till hur gränsen påverkas','Frågan besvaras i författningskommentaren.']],s:'Prop. 2025/26:218 s. 187'}
]);

ny('v03-vallande-till-kroppsskada-eller-sjukdom',[
{t:'typ',k:'p',n:2,q:'En kvinna har tillsyn över två stora hundar, varav den ena är en tung och kraftfull amerikansk bulldogg som är ”valpig och hoppig”. Hon går till tvättstugan utan att låsa ytterdörren. Hundarna får upp dörren, och bulldoggen går till angrepp mot en granne i trapphuset, som får en fraktur i handen och rivskador på armen. Hur ska gärningen bedömas?',a:[
 [vk,'HD dömde för vållande till kroppsskada. Den som har tillsyn över en hund har garantställning och ett högt aktsamhetskrav, och risken för att hundarna skulle ta sig ut var överhängande.'],
 ['Inget brott, hunden agerade på egen hand','Den som har tillsynen svarar för oaktsam underlåtenhet.'],
 [mh,'Hon hade inte uppsåt att skada någon.'],
 [ffa,'En skada inträffade. Då gäller 3 kap. 8 §.']],s:'NJA 2021 s. 1197'},
{t:'typ',k:'p',n:2,q:'En man ger en annan en kraftig knuff med båda händerna. Den knuffade faller och bryter underarmen. Mannen tänkte inte på att knuffen kunde ge en sådan skada. Hur ska ansvaret för armbrottet bedömas?',a:[
 [vk,'HD dömde för vållande till kroppsskada, och för ofredande genom själva knuffen. Skadan täcktes inte av uppsåt men orsakades av oaktsamhet.'],
 [mh,'För misshandel krävs att uppsåtet omfattar skadan eller smärtan.'],
 [gmh,'Skadan täcktes inte av uppsåt.'],
 ['Inget ansvar för skadan','Skadan vållades av oaktsamhet.']],s:'NJA 2005 s. 732'},
{t:'typ',k:'e',n:1,q:'En cyklist ser inte att trafikljuset har slagit om och kör mot rött över ett övergångsställe. Han kör på en fotgängare, som bryter lårbenet. Vilket brott?',a:[
 [vk,'Han orsakar av oaktsamhet en kroppsskada som inte är ringa.'],
 [mh,'Han hade inte uppsåt att skada.'],
 ['Inget brott, det var en olycka','Att köra mot rött utan uppsikt är oaktsamt.'],
 [ffa,'En skada inträffade. Då gäller 3 kap. 8 §.']],s:'BrB 3:8'},
{t:'typ',k:'e',n:1,q:'En man fäller ett stort träd på sin tomt intill en gångväg utan att spärra av eller se sig för. Trädet faller över gångvägen och träffar en joggare, som bryter nyckelbenet. Vilket brott?',a:[
 [vk,'Han orsakar av oaktsamhet en kroppsskada som inte är ringa.'],
 ['Inget brott, det skedde på hans egen tomt','Var han stod saknar betydelse. Han orsakade skadan genom oaktsamhet.'],
 [mh,'Han hade inte uppsåt att skada.'],
 [ffa,'En skada inträffade.']],s:'BrB 3:8'},
{t:'typ',k:'e',n:2,q:'En kvinna ställer en tung blomlåda löst på balkongräcket på fjärde våningen, trots att en granne har varnat henne för att den kan blåsa ner. Vid nästa blåst faller lådan och träffar en person på gården, som får hjärnskakning och ett sår som måste sys. Vilket brott?',a:[
 [vk,'Hon orsakar av oaktsamhet en kroppsskada som inte är ringa. Hon var dessutom varnad.'],
 ['Inget brott, det var vinden','Hon hade ställt lådan löst trots varningen.'],
 [mh,'Hon hade inte uppsåt att skada.'],
 [ffa,'En skada inträffade.']],s:'BrB 3:8'},
{t:'grans',n:2,q:'En bilist kör oaktsamt omkull en cyklist. Cyklisten får ett svullet knä, skrubbsår och några blåmärken, och behöver ingen vård. Kan bilisten dömas för vållande till kroppsskada?',a:[
 ['Nej, eftersom kroppsskadan är ringa','Brottet förutsätter en kroppsskada eller sjukdom som inte är ringa. I NJA 2020 s. 540 frikändes bilisten. Flera småskador var inte heller sammantagna mer än ringa.'],
 ['Ja, eftersom cyklisten fick flera skador','Flera småskador var enligt HD inte heller sammantagna mer än ringa, och då är gärningen inte brottslig enligt 3 kap. 8 §.'],
 ['Ja, eftersom oaktsamhet i trafiken alltid räcker','Oaktsamheten räcker inte ensam. Det krävs också en kroppsskada som inte är ringa.'],
 ['Nej, eftersom brottet kräver uppsåt','Vållande till kroppsskada är ett oaktsamhetsbrott. Skälet är i stället att skadan är ringa.']],s:'NJA 2020 s. 540'},
{t:'atal',n:2,q:'En vuxen person skadas genom någon annans oaktsamhet. Brottet är vållande till kroppsskada av normalgraden. Vad krävs för att åklagaren ska få väcka åtal?',a:[
 ['Att målsäganden anger brottet till åtal och att åtal är påkallat ur allmän synpunkt','Båda villkoren gäller när brottet inte är grovt. Angivelse krävs inte om brottet riktar sig mot någon under arton år.'],
 ['Inget särskilt, brottet hör under allmänt åtal utan inskränkning','För brott som inte är grovt gäller en särskild åtalsregel.'],
 ['Bara att målsäganden anger brottet','Åtal ska dessutom vara påkallat ur allmän synpunkt.'],
 ['Målsäganden måste själv väcka åtal','Åklagaren väcker åtal när villkoren är uppfyllda.']],s:'BrB 3:12'},
{t:'atal',n:3,q:'Ett tolvårigt barn skadas genom en vuxens oaktsamhet. Brottet är vållande till kroppsskada av normalgraden. Krävs angivelse från målsäganden för åtal?',a:[
 ['Nej, men åtal ska vara påkallat ur allmän synpunkt','Kravet på angivelse gäller inte när brottet riktar sig mot någon som inte har fyllt arton år.'],
 ['Ja, av vårdnadshavaren','Angivelse krävs inte när målsäganden är under arton år.'],
 ['Ja, av barnet självt','Angivelse krävs inte när målsäganden är under arton år.'],
 ['Nej, och åklagaren ska alltid väcka åtal','Åtal ska fortfarande vara påkallat ur allmän synpunkt.']],s:'BrB 3:12'}
]);

ny('v03-grovt-vallande-till-kroppsskada-eller-sjukdom',[
{t:'typ',k:'p',n:2,q:'En man tar med sig en laddad pistol till en välbesökt restaurang och riktar den mot två bröder. Sedan går ett skott av genom hans oaktsamhet och träffar den ene i handen. Skadan är ganska lindrig. Hur ska ansvaret för skottskadan bedömas?',a:[
 [gvk,'HD dömde för vållande till kroppsskada, grovt brott. Skadan orsakades av ett livsfarligt vapen som han tagit med till en plats med många människor och först riktat mot bröderna.'],
 [vk,'Trots den lindriga skadan gjorde omständigheterna brottet grovt.'],
 [gmh,'Skottet avlossades av oaktsamhet.'],
 [ffa,'En skada inträffade.']],s:'NJA 1994 s. 500'},
{t:'typ',k:'e',n:1,q:'En kraftigt berusad man kör bil, missar en kurva och kör på en cyklist, som får flera frakturer och ligger på sjukhus i veckor. Vilket brott är utgångspunkten för skadorna?',a:[
 [gvk,'Att gärningspersonen var påverkad av alkohol när det krävdes särskild uppmärksamhet eller skicklighet ska särskilt beaktas för grovt brott.'],
 [vk,'Alkoholpåverkan vid bilkörning talar för grovt brott.'],
 [gmh,'Uppsåt att skada framgår inte.'],
 [ffa,'En skada inträffade.']],s:'BrB 3:8 andra stycket 2'},
{t:'typ',k:'e',n:2,q:'En man kör i 130 km/h på en gata med 30 km/h utanför en förskola vid hämtningstid och kör på en förälder, som får svåra benskador. Vilket brott är utgångspunkten för skadorna?',a:[
 [gvk,'Körningen innefattade ett medvetet risktagande av allvarligt slag.'],
 [vk,'Ett så medvetet och allvarligt risktagande gör brottet grovt.'],
 [gmh,'Uppsåt att skada framgår inte.'],
 [ffa,'En skada inträffade.']],s:'BrB 3:8 andra stycket 1'},
{t:'atal',n:2,q:'Gäller kravet på angivelse från målsäganden när vållande till kroppsskada är grovt?',a:[
 ['Nej, åtalsregeln i 3 kap. 12 § gäller bara när brottet inte är grovt','Grovt brott hör under allmänt åtal utan inskränkning.'],
 ['Ja, angivelse krävs vid alla grader av brottet','Åtalsregeln i 3 kap. 12 § gäller bara när brottet inte är grovt.'],
 ['Ja, om målsäganden har fyllt arton år','Åtalsregeln i 3 kap. 12 § gäller bara när brottet inte är grovt.'],
 ['Nej, angivelse krävs aldrig vid vållande till kroppsskada','Vid brott som inte är grovt gäller åtalsregeln i 3 kap. 12 §.']],s:'BrB 3:12'}
]);

ny('v03-framkallande-av-fara-for-annan',[
{t:'typ',k:'p',n:2,q:'En man som vet att han bär på hiv har under flera år oskyddade samlag med ett stort antal personer utan att berätta om smittan. Ingen smittas. Uppsåt att smitta kan inte styrkas. Vilket brott?',a:[
 [ffa,'HD dömde för framkallande av fara för annan. Han utsatte av grov oaktsamhet sina partner för fara för allvarlig sjukdom. För försök till grov misshandel hade krävts uppsåt, minst likgiltighet inför att smittan överfördes.'],
 ['Försök till grov misshandel','Uppsåt till smittoöverföring kunde inte styrkas.'],
 [vk,'Ingen smittades.'],
 ['Inget brott, ingen smittades','Brottet kräver bara fara, inte skada.']],s:'NJA 2004 s. 176'},
{t:'typ',k:'e',n:1,q:'En byggnadsarbetare kastar en tegelsten från en byggnadsställning på femte våningen ner mot en trottoar där människor går, utan att titta efter. Stenen slår ner en halv meter från en fotgängare. Ingen skadas. Vilket brott?',a:[
 [ffa,'Han utsätter av grov oaktsamhet en annan människa för livsfara. Brottet kräver inte att någon skadas.'],
 ['Inget brott, ingen skadades','Brottet kräver fara, inte skada.'],
 [vk,'Ingen skadades. Vållande till kroppsskada kräver en skada.'],
 ['Försök till misshandel','Uppsåt att träffa någon framgår inte.']],s:'BrB 3:9'},
{t:'grans',n:2,q:'En man med hiv har oskyddade samlag utan att berätta om smittan. Han har en välinställd behandling, och virusnivåerna i blodet ligger under det mätbara. Ingen smittas. Kan han dömas för framkallande av fara för annan?',a:[
 ['Nej, eftersom det inte finns någon konkret fara för smitta','Med en välinställd behandling var de objektiva förutsättningarna för brottet inte uppfyllda, och HD ogillade åtalet.'],
 ['Ja, eftersom han inte berättade om smittan','Att han teg räcker inte. Utan konkret fara är brottet inte begånget.'],
 ['Ja, eftersom hiv är en allvarlig sjukdom','Sjukdomen är allvarlig, men brottet kräver dessutom en konkret fara för att den överförs. Den saknades.'],
 ['Nej, eftersom ingen blev smittad','Brottet kräver inte att någon smittas. Det avgörande var att konkret fara saknades.']],s:'NJA 2018 s. 369'},
{t:'grans',n:3,q:'En man lägger ut brädor med uppstickande spikar på sin tomt för att försvåra för polisen, och sätter upp en varningsskylt. Polisen kommer i dagsljus och ingen trampar på spikarna. Kan han dömas för framkallande av fara för annan?',a:[
 ['Nej, sannolikheten för svår kroppsskada är så låg att risken inte är beaktansvärd','Brottet kräver livsfara eller fara för svår kroppsskada eller allvarlig sjukdom. HD fann att faran var konkret men ogillade åtalet eftersom risken för just svår kroppsskada var så låg.'],
 ['Ja, eftersom någon kunde ha trampat på en spik','Det fanns en konkret fara för skada, men risken för just svår kroppsskada var för låg.'],
 ['Nej, eftersom ingen skadades','Skada krävs inte. Det avgörande var hur låg risken för svår kroppsskada var.'],
 ['Ja, eftersom syftet var att försvåra för polisen','Syftet avgör inte. Brottet kräver fara för liv, svår kroppsskada eller allvarlig sjukdom.']],s:'NJA 2008 s. 1060'},
{t:'ovrigt',n:1,q:'Vilken grad av oaktsamhet krävs för framkallande av fara för annan?',a:[
 ['Grov oaktsamhet','Vanlig oaktsamhet räcker inte för det här brottet, till skillnad från vållande till annans död och vållande till kroppsskada.'],
 ['Vanlig oaktsamhet','Paragrafen kräver grov oaktsamhet.'],
 ['Avsikt','Brottet är ett oaktsamhetsbrott.'],
 ['Ingen, brottet är strikt','Grov oaktsamhet krävs.']],s:'BrB 3:9'},
{t:'ovrigt',n:2,q:'Vilken fara ska någon ha utsatts för vid framkallande av fara för annan?',a:[
 ['Livsfara eller fara för svår kroppsskada eller allvarlig sjukdom','Fara för lindrigare skador räcker inte.'],
 ['Fara för kroppsskada eller sjukdom av vilken svårhetsgrad som helst','Faran ska avse liv, svår kroppsskada eller allvarlig sjukdom.'],
 ['Livsfara, eftersom fara för kroppsskada eller sjukdom inte räcker','Också fara för svår kroppsskada eller allvarlig sjukdom räcker.'],
 ['Fara för liv, hälsa eller omfattande förstörelse av egendom','Fara för egendom omfattas inte. Faran ska avse liv, svår kroppsskada eller allvarlig sjukdom.']],s:'BrB 3:9'}
]);

ny('v04-arbetsmiljobrott',[
{t:'typ',k:'p',n:2,q:'Vid lossning av last från ett fartyg dör en stuveriarbetare i en olycka. Bolagets verkställande direktör, som ansvarar för arbetsmiljön, har låtit bli att vidta de åtgärder som behövdes för att förebygga olycksfall. Hur ska hans ansvar bedömas?',a:[
 [amb,'HD dömde för arbetsmiljöbrott. Han hade av oaktsamhet åsidosatt det som ålåg honom enligt arbetsmiljölagen och därigenom vållat arbetarens död. Brottet var inte ringa.'],
 [vd,'När dödsfallet orsakas genom att någon åsidosätter sina skyldigheter enligt arbetsmiljölagen heter brottet arbetsmiljöbrott.'],
 ['Inget brott, bara bolaget kan ansvara','Den som har arbetsmiljöansvaret kan dömas personligen. Bolaget kan därutöver åläggas företagsbot.'],
 [ffa,'En människa dog.']],s:'NJA 2007 s. 369'},
{t:'typ',k:'e',n:1,q:'En byggföretagare låter en anställd lägga tak på åtta meters höjd utan fallskydd, trots att föreskrifterna kräver det och den anställde har bett om det. Den anställde faller och dör. Vilket brott?',a:[
 [amb,'Han har åsidosatt det som ålåg honom enligt arbetsmiljölagen till förebyggande av olycksfall och därigenom av oaktsamhet orsakat den anställdes död.'],
 [vd,'När gärningen består i att arbetsmiljölagens skyldigheter åsidosätts döms för arbetsmiljöbrott.'],
 [drap,'Uppsåt att döda framgår inte.'],
 ['Inget brott, den anställde tog själv risken','Arbetsgivaren ansvarar för att skyddsåtgärderna finns.']],s:'BrB 3:10 och 3:7'},
{t:'typ',k:'e',n:2,q:'En verkstadsägare kopplar bort skyddsanordningen på en press för att arbetet ska gå fortare och låter en anställd köra maskinen så. Den anställde får handen i pressen och förlorar tre fingrar. Vilket brott?',a:[
 [amb,'Han har åsidosatt sina skyldigheter enligt arbetsmiljölagen och därigenom orsakat den anställde en kroppsskada som inte är ringa.'],
 [vk,'När skadan orsakas genom att arbetsmiljölagens skyldigheter åsidosätts döms för arbetsmiljöbrott.'],
 [mh,'Uppsåt att skada framgår inte.'],
 ['Inget brott','Arbetsgivaren ansvarar för att skyddsanordningarna används.']],s:'BrB 3:10 och 3:8'},
{t:'grans',n:3,q:'En värnpliktig drunknar i ett vattenhinder under en militär övning. Övningsledaren har gjort en felbedömning och inte vidtagit tillräckliga säkerhetsåtgärder. Säkerhetsbestämmelserna var svårtolkade. Kan övningsledaren dömas för arbetsmiljöbrott?',a:[
 ['Nej, oaktsamheten är inte av det klandervärda slag som krävs','Inte varje felbedömning är straffbar oaktsamhet, och HD ogillade åtalet. Utan ett brott enligt 3 kap. 7–9 §§ finns inget arbetsmiljöbrott.'],
 ['Ja, eftersom säkerhetsåtgärderna var otillräckliga och någon dog','Det räcker inte. Oaktsamheten måste vara så klandervärd att den är straffbar, och det var den inte.'],
 ['Ja, eftersom den som leder en övning har strikt ansvar för olyckor','Något strikt straffansvar finns inte. Det krävs straffbar oaktsamhet.'],
 ['Nej, eftersom arbetsmiljölagen inte gäller värnpliktiga','Det var inte skälet. Oaktsamheten var inte tillräckligt klandervärd.']],s:'NJA 2004 s. 34'},
{t:'ovrigt',n:1,q:'Vilka brott kan vara arbetsmiljöbrott när de begås genom att någon åsidosätter sina skyldigheter enligt arbetsmiljölagen?',a:[
 ['Vållande till annans död, vållande till kroppsskada eller sjukdom och framkallande av fara för annan','3 kap. 10 § hänvisar till 7–9 §§, och straffet bestäms enligt de paragraferna.'],
 ['Bara vållande till annans död, eftersom det krävs att någon har dött','Också vållande till kroppsskada eller sjukdom och framkallande av fara för annan omfattas.'],
 ['Misshandel, grov misshandel och vållande till annans död','Uppsåtliga brott som misshandel hör inte dit. Det gäller brotten i 3 kap. 7–9 §§.'],
 ['Vållande till annans död och vållande till kroppsskada, men inte framkallande av fara','Också framkallande av fara för annan omfattas.']],s:'BrB 3:10'},
{t:'ovrigt',n:2,q:'Måste någon ha skadats för att det ska kunna vara arbetsmiljöbrott?',a:[
 ['Nej, det räcker att någon av grov oaktsamhet har utsatts för livsfara eller fara för svår kroppsskada eller allvarlig sjukdom','3 kap. 10 § omfattar också framkallande av fara för annan enligt 9 §.'],
 ['Ja, någon måste ha dött eller fått en skada som inte är ringa','Det räcker att någon av grov oaktsamhet har utsatts för livsfara eller fara för svår kroppsskada eller allvarlig sjukdom.'],
 ['Ja, någon måste åtminstone ha fått en lindrig kroppsskada','Det räcker att någon av grov oaktsamhet har utsatts för livsfara eller fara för svår kroppsskada eller allvarlig sjukdom.'],
 ['Nej, varje brist i arbetsmiljön är arbetsmiljöbrott, oavsett om fara har uppstått','Det krävs ett brott enligt 3 kap. 7–9 §§, till exempel att någon av grov oaktsamhet utsätts för allvarlig fara.']],s:'BrB 3:10 och 3:9'}
]);

farre['v03-drap']='Dråp förutsätter en samlad bedömning av om dödandet är mindre grovt. Bara de avgöranden där HD har gjort den bedömningen används som typexempel, egna exempel skulle bli gissningar.';
farre['v03-barnadrap']='Brottet är mycket ovanligt och det finns ett läst avgörande (RH 2004:63). Fler exempel skulle bara upprepa samma situation.';
farre['ringa-misshandel']='Gränsen mot misshandel av normalgraden avgörs av en samlad bedömning. Bara två avgöranden och ett eget exempel visar gränsen säkert.';
farre['synnerligen-grov-misshandel']='Bara två lästa avgöranden och förarbetenas tre exempel visar säkert var gränsen mot grov misshandel går.';
farre['v03-vallande-till-annans-dod']='Fyra lästa avgöranden och ett eget exempel. Fler egna exempel riskerar att hamna i gränslandet mot grovt brott eller mot ingen straffbar oaktsamhet.';
farre['v03-grovt-vallande-till-annans-dod']='Ett läst avgörande och två exempel som följer direkt av lagtextens uppräkning.';
farre['v03-vallande-till-kroppsskada-eller-sjukdom']='Två lästa avgöranden och tre egna exempel med tydlig oaktsamhet och en skada som klart inte är ringa.';
farre['v03-grovt-vallande-till-kroppsskada-eller-sjukdom']='Ett läst avgörande och två exempel som följer direkt av lagtextens uppräkning.';
farre['v03-framkallande-av-fara-for-annan']='Kravet på grov oaktsamhet och konkret fara gör egna exempel osäkra. Ett avgörande och ett tydligt eget exempel används.';
farre['v04-arbetsmiljobrott']='Ett läst avgörande och två egna exempel där skyldigheten enligt arbetsmiljölagen och orsakssambandet är uttryckliga.';

/* ===== 12 kap. Skadegörelsebrott (2.9) =====
 * Den ringa formen hette åverkan fram till 2017 och heter nu ringa skadegörelse. Åverkan är i dag bara tagande av naturprodukter (12 kap. 2 a §).
 * Grov skadegörelse fick minimistraff 2017 och det höjdes 2026. Äldre hovrättspraxis om gränsen mot grovt brott används därför inte som typexempel. */
const skg='@skadegorelse',rskg='@ringa-skadegorelse',gskg='@grov-skadegorelse',avk='@v03-averkan',tov='@v03-tagande-av-olovlig-vag';

ny('skadegorelse',[
{t:'typ',k:'p',n:2,q:'En man sparkar sönder glasrutan i entrédörren till ett hyreshus för att komma in. Rutan kostar några hundra kronor att byta, och porten står sedan öppen för obehöriga tills den är lagad. Hur ska gärningen bedömas?',a:[
 [skg,'HD dömde för brott av normalgraden. Skadan var inte obetydlig, och den gav fastighetsägaren en olägenhet utöver kostnaden. Vid skadegörelse väger övriga omständigheter ofta tyngre än värdet.'],
 [rskg,'HD fann att brottet inte var ringa (då kallat åverkan), trots att värdet låg under gränsen mellan snatteri och stöld.'],
 ['Olaga intrång','Frågan gällde den sönderslagna rutan.'],
 ['Inget brott, skadan var för liten','Också små skador är brottsliga.']],s:'NJA 1988 s. 351'},
{t:'typ',k:'p',n:2,q:'En man fäller utan lov tre uppvuxna tallar på grannens villatomt och skadar en fjärde så att den måste tas ner. Träden värderas till drygt 30 000 kronor. Hur ska gärningen bedömas?',a:[
 [skg,'HD dömde för brott av normalgraden. Ett värde strax över 30 000 kronor är inte en sak av stor ekonomisk betydelse, och inget annat talade för grovt brott.'],
 [gskg,'Värdet var inte stort nog, och inga andra försvårande omständigheter fanns.'],
 [avk,'Åverkan gäller ringa tagande av naturprodukter i skog och mark, inte fällning av träd på en villatomt till det här värdet.'],
 ['@stold','Han förstörde träden. Han tog dem inte för att tillägna sig dem.']],s:'NJA 2015 s. 199'},
{t:'typ',k:'p',n:3,q:'Ett fyrtiotal renar har kommit in på en markägares åkrar och gör skada där. Han har vänt sig till renägarna och polisen utan resultat. För att mota bort flocken skjuter han en av renarna. Han kan få ersättning för skadorna på åkern enligt särskilda regler. Hur ska gärningen bedömas?',a:[
 [skg,'HD fann att dödandet var till men för renägaren och inte försvarligt som nödhandling, eftersom han kunde få ersättning för skadorna. Påföljden eftergavs dock.'],
 ['Inget brott, han handlade i nöd','HD fann att det inte var försvarligt att döda renen.'],
 ['Inget brott, han handlade i nödvärn','Renar på åkern är inte ett sådant angrepp som ger nödvärnsrätt.'],
 ['@stold','Han tog inte renen.']],s:'NJA 1981 s. 907'},
{t:'typ',k:'e',n:1,q:'En man blir arg på sin granne och repar med en nyckel lacken längs hela sidan på grannens bil. Omlackeringen kostar 18 000 kronor. Vilket brott?',a:[
 [skg,'Han skadar annans egendom till men för ägarens rätt. Skadan är varken obetydlig eller så stor att brottet är grovt.'],
 [rskg,'En skada för 18 000 kronor är inte obetydlig.'],
 [gskg,'Inget av det som särskilt talar för grovt brott finns här.'],
 ['@v03-egenmaktigt-forfarande','Han skadade bilen. Han rubbade inte besittningen.']],s:'BrB 12:1'},
{t:'typ',k:'e',n:1,q:'En ung man sprejmålar en stor målning över hela långsidan på ett nyputsat flerfamiljshus. Saneringen kostar 25 000 kronor. Vilket brott?',a:[
 [skg,'Klotter skadar egendomen. Skadan är inte obetydlig.'],
 [rskg,'En sanering för 25 000 kronor är inte en obetydlig skada.'],
 ['Inget brott, färgen går att ta bort','Egendomen är skadad även om den går att återställa.'],
 [tov,'Det brottet gäller färd över mark.']],s:'BrB 12:1'},
{t:'typ',k:'e',n:2,q:'En kvinna häller i ilska ut ett glas rödvin över sin väns bärbara dator, som slutar fungera. Datorn var värd 14 000 kronor. Vilket brott?',a:[
 [skg,'Hon förstör annans egendom med uppsåt. Värdet gör att skadan inte är obetydlig.'],
 [rskg,'Skadan är inte obetydlig.'],
 ['@v15-olovligt-brkande','Hon använde inte datorn. Hon förstörde den.'],
 ['Inget brott','Uppsåtlig förstörelse av annans egendom är brottslig.']],s:'BrB 12:1'},
{t:'grans',n:3,q:'En man skjuter en katt som han tror är övergiven eller förvildad. Katten har en ägare. Det kan inte visas att han misstänkte att katten tillhörde någon. Kan han dömas för skadegörelse?',a:[
 ['Nej, uppsåtet måste omfatta att katten tillhör någon annan','Den som inte ens misstänker att egendomen har en ägare har inte uppsåt till att gärningen är till men för någon annans rätt. HD ogillade åtalet.'],
 ['Ja, eftersom katten faktiskt hade en ägare','Det räcker inte. Uppsåtet måste täcka att någon annans rätt träds för när.'],
 ['Ja, men bara för ringa skadegörelse','Utan uppsåt till att någon annans rätt berörs finns inget brott av någon grad.'],
 ['Nej, eftersom djur inte är egendom','Djur är egendom i bestämmelsens mening. Det som saknades var uppsåt.']],s:'NJA 2001 s. 115'},
{t:'grans',n:3,q:'En jakthund tar sig in i en inhägnad och jagar ägarens två dvärggetter. Ägaren försöker först fånga hunden och skrämma bort den. När det inte går skjuter han hunden. Kan ägaren till getterna dömas för skadegörelse?',a:[
 ['Nej, det var försvarligt att skjuta hunden i nödsituationen','Han hade först prövat lindrigare sätt att avvärja angreppet, och HD ogillade åtalet.'],
 ['Ja, eftersom en hund är värd mer än två getter','HD fann handlingen försvarlig i den nödsituation som hade uppstått.'],
 ['Ja, men bara för ringa skadegörelse','När gärningen är försvarlig på grund av nöd är den fri från ansvar helt.'],
 ['Nej, eftersom hunden befann sig på hans mark','Det avgörande var nödsituationen, inte var hunden befann sig.']],s:'NJA 1988 s. 495'},
{t:'ovrigt',n:2,q:'Sex eller sju ungdomar i ett gäng bestämmer sig hemma hos en av dem för att tillsammans gå till en föreningslokal där en rivaliserande grupp brukar hålla till. Alla är införstådda med att det kan bli bråk. Lokalen visar sig vara tom. En i gänget tar upp en sten och krossar en ruta. Genast tar de andra också stenar och fortsätter att krossa rutor, utan att de har talat om det i förväg. Sammanlagt krossas tolv rutor. Adam, som inte kastade den första stenen, krossar själv tre av dem. Vad svarar Adam för?',a:[
 ['Alla tolv rutorna, eftersom gänget handlade gemensamt och i samförstånd','I RH 1996:82 dömde hovrätten för hela skadan. Ingen planering krävdes: alla var införstådda med att det kunde bli bråk, och sammanhållningen var så stark att de andra genast gjorde likadant när en började kasta. Tingsrätten hade stannat vid de tre rutorna.'],
 ['Bara de tre rutor han själv krossade, eftersom inget var avtalat i förväg','Samförstånd kräver ingen överenskommelse i förväg. Hovrätten fann att det uppstod när alla genast följde efter, och Adam svarade för helheten.'],
 ['Tre rutor som gärningsman och de övriga nio som medhjälpare','Den som själv deltar i utförandet gemensamt och i samförstånd med andra är gärningsman till hela skadan.'],
 ['Ingenting, eftersom de andra i gänget inte är identifierade','Det hindrade inte ansvar. Det räckte att det var utrett att rutorna krossades av den grupp han tillhörde.']],s:'RH 1996:82'},
{t:'ovrigt',n:2,q:'Två kamrater tar med en kamera för att filma ”något roligt”. Den ene krossar fönsterrutor på två platser medan den andre filmar. Hur ska den som filmade bedömas?',a:[
 ['Medhjälp, eftersom han genom att filma styrkte den andre i uppsåtet','Psykiskt främjande räcker för medhjälp. Det krävs inte att brottet annars inte hade begåtts.'],
 ['Inget ansvar, eftersom han inte krossade något','Den som främjar gärningen med råd eller dåd kan dömas för medhjälp.'],
 ['Gärningsman, eftersom han var på platsen','Han dömdes som medhjälpare.'],
 ['Skyddande av brottsling','Det brottet gäller hjälp efter brottet.']],s:'RH 2005:56'},
{t:'ovrigt',n:3,q:'En man står passiv och låter motvilligt en bekant ta ett föremål ur hans ryggsäck. Han inser att den bekante ska krossa en butiksruta med det. Hur ska hans ansvar bedömas?',a:[
 ['Inget ansvar: han främjar brottet, men fallet är ringa','Enligt 23 kap. 5 § ska det inte dömas till ansvar i ringa fall av medverkan. I RH 2021:20 fann hovrätten att han främjade brottet men att medverkan var så obetydlig att åtalet ogillades.'],
 ['Medhjälp till skadegörelse','Han främjade visserligen brottet, men medverkan var så obetydlig att fallet var ringa.'],
 ['Inget ansvar, eftersom den som är passiv aldrig främjar ett brott','Hovrätten fann att han främjade brottet. Skälet till att han inte dömdes var att fallet var ringa.'],
 ['Skadegörelse som gärningsman, eftersom föremålet var hans','Han krossade inte rutan och deltog inte i utförandet.']],s:'RH 2021:20'},
{t:'stadie',n:2,q:'Vilka förstadier till skadegörelse av normalgraden är straffbara?',a:[
 ['Bara försök','Förberedelse och underlåtenhet att avslöja eller förhindra brottet är straffbara bara vid grov skadegörelse.'],
 ['Försök och förberedelse','Förberedelse är straffbar bara vid grovt brott.'],
 ['Inga','Försök är straffbart.'],
 ['Försök, förberedelse och stämpling','Stämpling är inte straffbar för något skadegörelsebrott.']],s:'BrB 12:5'}
]);

ny('ringa-skadegorelse',[
{t:'typ',k:'e',n:1,q:'En berusad man sparkar på väg hem omkull en papperskorg av plast på en busshållplats så att den spricker. En ny kostar 300 kronor. Vilket brott?',a:[
 [rskg,'Skadan är obetydlig, och inget annat gör gärningen allvarligare.'],
 [skg,'Skadan är obetydlig och omständigheterna okomplicerade. Då är brottet ringa.'],
 [avk,'Åverkan gäller tagande av naturprodukter i skog och mark.'],
 ['Inget brott','Också en obetydlig skada är brottslig.']],s:'BrB 12:2'},
{t:'typ',k:'e',n:1,q:'En elev ristar in sina initialer med en passare i en gammal skolbänk av trä. Skadan värderas till 200 kronor. Vilket brott?',a:[
 [rskg,'Skadan är obetydlig, och inget annat gör gärningen allvarligare.'],
 [skg,'En så bagatellartad skada är ringa brott.'],
 ['Inget brott','Också en obetydlig skada är brottslig.'],
 [gskg,'Inget talar för grovt brott.']],s:'BrB 12:2'},
{t:'typ',k:'e',n:2,q:'En man bryter i förbifarten av torkarbladet på vindrutetorkaren på en parkerad bil utan särskild anledning. Ett nytt torkarblad kostar 250 kronor och ägaren byter det själv på en minut. Vilket brott?',a:[
 [rskg,'Skadan är obetydlig och gärningen oöverlagd. Då kan värdet vara avgörande.'],
 [skg,'En obetydlig skada utan försvårande omständigheter är ringa brott.'],
 ['@v03-tillgrepp-av-fortskaffningsmedel','Han tog inte bilen.'],
 ['Inget brott','Också en obetydlig skada är brottslig.']],s:'BrB 12:2'},
{t:'grans',n:2,q:'Vad avgör om en skadegörelse är ringa?',a:[
 ['Skadans obetydlighet och övriga omständigheter, där värdegränsen för ringa stöld bara ger viss ledning','Vid helt okomplicerade, oöverlagda fall med enbart ekonomisk skada kan värdegränsen för ringa stöld ge ledning, men oftast avgör övriga omständigheter. Skadegörelse kan vara mer kännbar för den drabbade än ett tillgrepp, och värdegränsen ska därför inte användas schablonmässigt.'],
 ['Skadans värde, med samma fasta gräns som gäller för ringa stöld','Värdegränsen för ringa stöld kan ge ledning i okomplicerade fall, men oftast avgör övriga omständigheter.'],
 ['Om gärningen var planerad, oavsett hur stor skadan blev','Skadans obetydlighet och övriga omständigheter vägs samman.'],
 ['Om målsäganden begär ersättning för skadan eller inte','Det påverkar inte rubriceringen.']],s:'NJA 1988 s. 351'},
{t:'atal',n:2,q:'När får åklagaren väcka åtal för ringa skadegörelse som bara kränker en enskild persons rätt?',a:[
 ['Bara om åtal av särskilda skäl är motiverat från allmän synpunkt','Samma regel gäller åverkan och tagande av olovlig väg.'],
 ['Utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','Här gäller en särskild åtalsregel: åtal får väckas bara om det av särskilda skäl är motiverat från allmän synpunkt.'],
 ['Om målsäganden anger brottet till åtal eller om åtal är påkallat från allmän synpunkt','Angivelse räcker inte här. Åtal får väckas bara om det av särskilda skäl är motiverat från allmän synpunkt.'],
 ['Aldrig, eftersom bara målsäganden själv får väcka åtal för brottet','Åklagaren får väcka åtal om det av särskilda skäl är motiverat från allmän synpunkt.']],s:'BrB 12:6'},
{t:'stadie',n:1,q:'Är försök till ringa skadegörelse straffbart?',a:[
 ['Nej','12 kap. 5 § nämner försök till skadegörelse och grov skadegörelse, inte den ringa formen.'],
 ['Ja','Den ringa formen nämns inte i 12 kap. 5 §.'],
 ['Ja, om skadan hade blivit synlig','Någon sådan regel finns inte.'],
 ['Ja, om gärningen sker på allmän plats','Någon sådan regel finns inte.']],s:'BrB 12:5'}
]);

ny('grov-skadegorelse',[
{t:'typ',k:'f',n:2,q:'En man kapar nattetid signalkablarna längs en järnväg för att stoppa tågtrafiken. Trafiken står stilla i ett dygn. Gärningen är inte sådan att den utgör sabotage. Hur ska den normalt bedömas?',a:[
 [gskg,'Skadegörelse som drabbar allmänheten genom skador på till exempel järnvägsspår, signalsystem, telefonledningar och vägbanor ska normalt bedömas som grov.'],
 [skg,'Förarbetena pekar ut just skador på signalsystem som normalt grova.'],
 [rskg,'Skadan är inte obetydlig.'],
 [tov,'Det brottet gäller färd över mark.']],s:'Prop. 2016/17:131 s. 55'},
{t:'typ',k:'e',n:1,q:'En besökare på ett museum skär med en kniv sönder en världsberömd oljemålning från 1600-talet. Vilket brott är utgångspunkten?',a:[
 [gskg,'Skadan drabbar en sak av stor kulturell betydelse, vilket särskilt ska beaktas för grovt brott.'],
 [skg,'Sakens stora kulturella betydelse talar för grovt brott.'],
 ['@grov-stold','Han tog inte målningen.'],
 [rskg,'Skadan är inte obetydlig.']],s:'BrB 12:3'},
{t:'typ',k:'e',n:2,q:'En uppsagd anställd häller med avsikt slipmedel i oljesystemet på företagets tryckpress, som är värd tolv miljoner kronor. Maskinen blir totalförstörd. Vilket brott är utgångspunkten?',a:[
 [gskg,'Skadan drabbar en sak av stor ekonomisk betydelse, vilket särskilt ska beaktas för grovt brott.'],
 [skg,'Det mycket höga värdet talar för grovt brott.'],
 ['@v15-olovligt-brkande','Han förstörde maskinen.'],
 ['Sabotage','Sabotage gäller egendom av avsevärd betydelse för rikets försvar, folkförsörjning, rättsskipning, förvaltning eller allmän ordning och säkerhet.']],s:'BrB 12:3'},
{t:'ovrigt',m:1,n:2,q:'Vilka av följande omständigheter ska enligt lagtexten särskilt beaktas vid bedömningen av om en skadegörelse är grov?',a:[
 ['Gärningen har medfört betydande fara för någons liv eller hälsa','Det är den första omständigheten i 12 kap. 3 § andra stycket.',1],
 ['Skadan har drabbat en sak av stor kulturell betydelse','Sak av stor kulturell eller ekonomisk betydelse nämns i 12 kap. 3 § andra stycket.',1],
 ['Skadan har drabbat en sak av stor ekonomisk betydelse','Sak av stor kulturell eller ekonomisk betydelse nämns i 12 kap. 3 § andra stycket.',1],
 ['Skadan är på annat sätt synnerligen kännbar','Lagtexten nämner att skadan ”annars är synnerligen kännbar”. Det tar sikte på hur hårt skadan drabbar den enskilde.',1],
 ['Gärningen har varit av särskilt hänsynslös art','Det är den sista omständigheten i 12 kap. 3 § andra stycket.',1],
 ['Gärningen har ingått i en brottslighet som utövats systematiskt','Det är en omständighet som räknas upp vid bland annat grovt bedrägeri, men den står inte i 12 kap. 3 §. Den kan ändå vägas in i helhetsbedömningen.',0],
 ['Gärningen har begåtts efter intrång i någons bostad','Intrång i bostad är avgörande för inbrottsstöld i 8 kap. Det står inte i 12 kap. 3 §.',0],
 ['Motivet har varit att kränka någon på grund av till exempel hudfärg eller trosbekännelse','Ett sådant motiv är en försvårande omständighet vid bedömningen av straffvärdet enligt 29 kap. 2 §. Det avgör inte rubriceringen enligt 12 kap. 3 §.',0]],s:'BrB 12:3'},
{t:'grans',n:3,q:'Någon orsakar avsevärd skada på annans egendom genom en brand, men utan sådan fara för andra människor eller för omfattande förstörelse som krävs för mordbrand. Vilket brott kan det i stället bli?',a:[
 [gskg,'Skada genom brand eller explosion utan den fara som krävs för mordbrand eller allmänfarlig ödeläggelse kan föranleda ansvar för grov skadegörelse.'],
 ['Mordbrand','Mordbrand kräver fara för annans liv eller hälsa eller för omfattande förstörelse av annans egendom.'],
 [rskg,'Skadan är avsevärd.'],
 ['Inget brott','Uppsåtlig förstörelse av annans egendom är brottslig.']],s:'Prop. 2016/17:131 s. 55'},
{t:'ovrigt',n:3,q:'År 2026 höjdes minimistraffet för grov skadegörelse från sex månader till ett år. Var höjningen avsedd att flytta gränsen mot skadegörelse av normalgraden?',a:[
 ['Nej, den skulle höja straffnivån för gärningar som redan bedöms som grova','Det sägs uttryckligen i författningskommentaren.'],
 ['Ja, gränsen höjdes så att färre gärningar ska bedömas som grova','Gränsen var inte avsedd att påverkas.'],
 ['Ja, gränsen sänktes så att fler gärningar ska bedömas som grova','Gränsen var inte avsedd att påverkas.'],
 ['Förarbetena tar inte ställning till hur gränsen påverkas','Frågan besvaras i författningskommentaren.']],s:'Prop. 2025/26:218, författningskommentaren till 12 kap. 3 §'},
{t:'stadie',n:2,q:'Vilka förstadier till grov skadegörelse är straffbara?',a:[
 ['Försök, förberedelse och underlåtenhet att avslöja eller förhindra brottet','Stämpling nämns inte i 12 kap. 5 §.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Det är tvärtom: stämpling är inte straffbar, men underlåtenhet att avslöja eller förhindra brottet är det.'],
 ['Bara försök, eftersom förberedelse inte är straffbar vid brott mot egendom','Också förberedelse och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Inga, eftersom förstadier till skadegörelse inte är straffbara','Vid grov skadegörelse är försök, förberedelse och underlåtenhet att avslöja eller förhindra brottet straffbara. Också försök till skadegörelse av normalgraden är straffbart.']],s:'BrB 12:5'}
]);

ny('v03-averkan',[
{t:'typ',k:'e',n:1,q:'En man bryter utan lov ett fång björkris från växande träd i en annans skog för att göra en kvast. Vilket brott?',a:[
 [avk,'Den som från växande träd tar ris, grenar, näver, bark eller liknande döms för åverkan när brottet är ringa.'],
 ['@ringa-stold','För det som tas från växande träd i skog och mark finns den särskilda bestämmelsen om åverkan.'],
 [rskg,'Ringa skadegörelse gäller skada på egendom. Här har lagen en särskild bestämmelse om tagande av naturprodukter.'],
 ['Inget brott, det omfattas av allemansrätten','Allemansrätten ger inte rätt att ta ris och grenar från växande träd.']],s:'BrB 12:2 a'},
{t:'typ',k:'e',n:1,q:'En kvinna sågar strax före jul ner en liten gran i en främmande markägares skog och tar med den hem som julgran. Granen har ett obetydligt värde. Vilket brott?',a:[
 [avk,'Den som i skog eller mark olovligen tar ett växande träd döms för åverkan när brottet med hänsyn till värdet och övriga omständigheter är ringa.'],
 ['@ringa-stold','För växande träd i skog och mark gäller den särskilda bestämmelsen om åverkan när brottet är ringa.'],
 ['@stold','Värdet är obetydligt. Först om brottet inte är ringa kan stöld komma i fråga.'],
 ['Inget brott','Allemansrätten ger inte rätt att ta växande träd.']],s:'BrB 12:2 a'},
{t:'typ',k:'e',n:2,q:'En man fyller utan lov två hinkar med grus ur en grusås i en annans skog för att laga sin uppfart. Vilket brott?',a:[
 [avk,'Den som i skog eller mark olovligen tar sten, grus, torv eller annat som inte är bearbetat döms för åverkan när brottet är ringa.'],
 ['@ringa-stold','För obearbetat grus i skog och mark gäller bestämmelsen om åverkan när brottet är ringa.'],
 [tov,'Han tog grus. Brottet gäller inte hur han färdades.'],
 ['Inget brott','Allemansrätten ger inte rätt att ta grus.']],s:'BrB 12:2 a'},
{t:'grans',n:2,q:'Vad händer med rubriceringen om någon olovligen tar växande träd i en annans skog till ett värde som gör att brottet inte är ringa?',a:[
 ['Då kan gärningen i stället bedömas som stöld','Åverkan gäller bara när brottet med hänsyn till det tillgripnas värde och övriga omständigheter är ringa.'],
 ['Det är åverkan oavsett värde','Bestämmelsen förutsätter att brottet är ringa.'],
 ['Det blir alltid grov skadegörelse','Tagande för egen räkning bedöms som tillgrepp.'],
 ['Det blir tagande av olovlig väg','Det brottet gäller färd över mark.']],s:'BrB 12:2 a och 8:1'},
{t:'straff',n:1,q:'Vilket straff kan följa på åverkan?',a:[
 ['Böter','Fängelse finns inte i straffskalan.'],
 ['Böter eller fängelse i högst sex månader','Det är straffskalan för ringa skadegörelse.'],
 ['Fängelse i högst ett år','Bara böter kan följa.'],
 ['Fängelse i högst två år','Det är straffskalan för skadegörelse.']],s:'BrB 12:2 a'}
]);

ny('v03-tagande-av-olovlig-vag',[
{t:'typ',k:'e',n:1,q:'En bilist vill slippa en kö och kör utan lov tvärs över en bondes nysådda åker. Vilket brott?',a:[
 [tov,'Han färdas olovligen på annat än väg över mark som kan skadas av det.'],
 [rskg,'För själva färden över mark som kan skadas finns en egen bestämmelse.'],
 ['Olaga intrång','Olaga intrång gäller kontor, fabriker, byggnader, fartyg och liknande, inte en åker.'],
 ['Inget brott, det omfattas av allemansrätten','Allemansrätten ger inte rätt att färdas över mark som kan skadas.']],s:'BrB 12:4'},
{t:'typ',k:'e',n:1,q:'En ryttare rider utan lov tvärs över en bondes växande vall, trots skyltar om att det inte är tillåtet. Marken är mjuk och kan trampas sönder, men den här gången syns ingen skada. Vilket brott?',a:[
 [tov,'Den som olovligen och på annat än väg färdas över mark som kan skadas av det begår brottet. Det krävs inte att någon skada uppstår.'],
 [rskg,'Ingen skada har uppstått. Bestämmelsen om färden gäller ändå.'],
 ['Inget brott, det omfattas av allemansrätten','Allemansrätten ger inte rätt att färdas över mark som kan skadas.'],
 [avk,'Ryttaren tog ingenting.']],s:'BrB 12:4'},
{t:'typ',k:'e',n:2,q:'En motocrossförare kör utan lov rakt igenom en nyplanterad granplantering. Vilket brott?',a:[
 [tov,'Han färdas olovligen på annat än väg över en plantering.'],
 [avk,'Han tog ingenting ur skogen.'],
 ['Olaga intrång','Olaga intrång gäller byggnader, inhägnade områden av visst slag och liknande, inte en plantering.'],
 ['Inget brott','Färd över plantering utan lov är brottslig.']],s:'BrB 12:4'},
{t:'grans',n:2,q:'En vandrare går till fots genom en annans skog, långt från hus och tomt, på mark som inte tar skada av det. Vilket brott?',a:[
 ['Inget brott','Bestämmelsen gäller tomt, plantering och annan mark som kan skadas. Att gå över mark som inte tar skada är tillåtet enligt allemansrätten.'],
 [tov,'Marken är varken tomt, plantering eller mark som kan skadas av färden.'],
 ['Olaga intrång','En skog är inte ett sådant utrymme som skyddas av den bestämmelsen.'],
 [avk,'Vandraren tar ingenting.']],s:'BrB 12:4'},
{t:'atal',n:2,q:'När får åklagaren väcka åtal för tagande av olovlig väg som bara kränker en enskild markägares rätt?',a:[
 ['Bara om åtal av särskilda skäl är motiverat från allmän synpunkt','Samma regel gäller ringa skadegörelse och åverkan.'],
 ['Utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','Här gäller en särskild åtalsregel: åtal får väckas bara om det av särskilda skäl är motiverat från allmän synpunkt.'],
 ['Om målsäganden anger brottet till åtal eller om åtal är påkallat från allmän synpunkt','Angivelse räcker inte här. Åtal får väckas bara om det av särskilda skäl är motiverat från allmän synpunkt.'],
 ['Aldrig, eftersom bara målsäganden själv får väcka åtal för brottet','Åklagaren får väcka åtal om det av särskilda skäl är motiverat från allmän synpunkt.']],s:'BrB 12:6'}
]);

farre['ringa-skadegorelse']='Det enda lästa avgörandet om gränsen (NJA 1988 s. 351) slutade i brott av normalgraden. Tre egna exempel med obetydlig skada och okomplicerade omständigheter används.';
farre['grov-skadegorelse']='Minimistraff infördes 2017 och höjdes 2026. Äldre hovrättspraxis används inte för gränsen, bara förarbetenas exempel och två exempel direkt ur lagtexten.';
farre['v03-averkan']='Ingen läst praxis om den nya bestämmelsen från 2017. Tre egna exempel som följer av lagtextens uppräkning.';
farre['v03-tagande-av-olovlig-vag']='Ingen läst praxis. Tre egna exempel som följer av lagtexten.';

/* ===== 17 kap. Brott mot allmän verksamhet (2.9) =====
 * 17 kap. 1–5 §§ skrevs om 2025 (prop. 2024/25:141): hot om brottslig gärning i stället för hot om våld, ingen ringa form,
 * angrepp mot tjänsteman i stället för förgripelse, nytt brott förolämpning mot tjänsteman, höjda straffskalor.
 * Äldre praxis används bara där den gäller rekvisit som inte har ändrats. Gränsen mot grovt brott beläggs inte med praxis från före 2025. */
const vht='@vald-hot-tjansteman',gvht='@grovt-vald-hot-tjansteman',amt='@v05-angrepp-mot-tjansteman',gamt='@v05-grovt-angrepp-mot-tjansteman',fmt='@forolampning-tjansteman',vmo='@valdsamt-motstand',
 oir='@v03-overgrepp-i-rattssak',goir='@v03-grovt-overgrepp-i-rattssak',sab='@v03-skyddande-av-brottsling',gsab='@v04-grovt-skyddande-av-brottsling',rym='@v04-rymning',grym='@v04-grov-rymning',
 ffl='@v03-framjande-av-flykt',gffl='@v04-grovt-framjande-av-rymning-eller-flykt',hif='@v15-cover-hindrande-av-forrattning',omb='@v15-cover-overtradelse-av-myndighets-bud',
 fas='@v03-foregivande-av-allman-stallning',gfas='@v21-foregivande-av-allman-stallning-grovt',ovr='@v05-otillborligt-verkande-vid-rostning',govr='@v05-grovt-otillborligt-verkande-vid-rostning',tofr='@v06-tagande-av-otillborlig-forman-vid-rostning',brh='@v06-brott-mot-rosthemlighet';

ny('vald-hot-tjansteman',[
{t:'typ',k:'e',n:1,q:'En polis ska omhänderta en berusad man på ett torg. Mannen slår polisen med knuten näve i ansiktet så att läppen spricker. Vilket brott?',a:[
 [vht,'Han angriper med våld en tjänsteman vid myndighetsutövningen. Slaget ger smärta och skada och är alltså våld på person.'],
 [vmo,'Våldsamt motstånd gäller bara när gärningen inte är våld eller hot mot tjänsteman. Ett knytnävsslag som ger smärta är våld på person.'],
 [mh,'När våldet riktas mot en tjänsteman vid myndighetsutövningen tillämpas 17 kap. 1 §.'],
 [amt,'Angrepp mot tjänsteman gäller i andra fall än våld eller hot.']],s:'BrB 17:1'},
{t:'typ',k:'e',n:1,q:'En man får avslag på sin ansökan hos Försäkringskassan. Han ringer handläggaren och säger: ”Ändrar du inte beslutet vet jag var du bor, och då bränner jag ner ditt hus.” Handläggaren blir rädd. Vilket brott?',a:[
 [vht,'Han uttalar ett allvarligt menat besked om en brottslig gärning mot tjänstemannen för att tvinga fram en åtgärd vid myndighetsutövningen. Sedan 2025 räcker hot om brottslig gärning, det behöver inte gälla våld på person.'],
 [amt,'Angrepp mot tjänsteman gäller i andra fall än dem som avses i 1 §. Det här faller under 1 §.'],
 ['@v03-olaga-tvang','När gärningen riktas mot en tjänsteman för att tvinga fram en åtgärd vid myndighetsutövningen tillämpas 17 kap. 1 §.'],
 [fmt,'Uttalandet är inte ett nedsättande omdöme utan ett besked om att ett brott ska begås.']],s:'BrB 17:1; prop. 2024/25:141 s. 110'},
{t:'typ',k:'p',n:2,q:'En passagerare åker taxi utan att betala resan på 68 kronor. När föraren försöker få betalt sparkar passageraren honom på benet och i bröstet och slår honom med knytnäven i ansiktet. Föraren blir öm och svullen. Hur ska våldet bedömas?',a:[
 [vht,'HD dömde för våld mot tjänsteman. Taxiförare har enligt särskild föreskrift samma skydd som är förenat med myndighetsutövning (17 kap. 5 §).'],
 [mh,'Taxiförare har ett särskilt föreskrivet skydd, och då tillämpas 17 kap.'],
 [vmo,'Det var våld på person, inte bara motvärn.'],
 ['Inget särskilt brott utöver den obetalda resan','Våldet bedömdes för sig som våld mot tjänsteman.']],s:'NJA 2001 s. 859'},
{t:'typ',k:'e',n:2,q:'En kvinna dömdes för tre år sedan av en domare som nu har gått i pension. Hon söker upp den pensionerade domaren utanför hans bostad och ger honom en örfil ”för domen”. Vilket brott?',a:[
 [vht,'Bestämmelsen gäller också den som med våld angriper en tjänsteman som tidigare har utövat myndighet, för vad han eller hon har gjort vid myndighetsutövningen.'],
 [mh,'Angreppet är en hämnd för myndighetsutövning, och då tillämpas 17 kap. 1 § även mot en tidigare tjänsteman.'],
 [oir,'Övergrepp i rättssak skyddar den som har anmält, fört talan eller avgett utsaga, inte domaren.'],
 [amt,'Angrepp mot tjänsteman gäller i andra fall än våld eller hot.']],s:'BrB 17:1'},
{t:'typ',k:'e',n:2,q:'En sjuksköterska på en akutmottagning ber en anhörig att lämna behandlingsrummet. Den anhörige knuffar henne hårt i bröstet så att hon faller och slår sig. Vilket brott?',a:[
 [vht,'Bestämmelserna i 1 och 2 §§ gäller också angrepp på utövare av viss samhällsnyttig funktion i tjänsteutövningen, bland annat hälso- och sjukvårdspersonal.'],
 [mh,'Hälso- och sjukvårdspersonal i tjänsteutövningen skyddas av 17 kap. 1 § genom 5 §.'],
 [vmo,'Skyddet för samhällsnyttiga funktioner omfattar bara 1 och 2 §§, och här är det våld på person.'],
 [fmt,'Hon utsattes för våld.']],s:'BrB 17:1 och 17:5'},
{t:'typ',k:'e',n:2,q:'En ordningsvakt som tjänstgör på en krog avvisar med stöd av sitt förordnande en gäst därifrån. Gästen blir arg över det, vänder sig om och sparkar vakten hårt på smalbenet så att vakten får ont och ett stort blåmärke. Vilket brott?',a:[
 [vht,'Ordningsvakter har enligt särskild föreskrift samma skydd som är förenat med myndighetsutövning. Sparken ger smärta och är våld på person.'],
 [mh,'Ordningsvakten är skyddad enligt 17 kap. 5 §, och då tillämpas 17 kap. 1 §.'],
 [vmo,'En spark som ger smärta är våld på person, och då går 1 § före.'],
 [amt,'Angrepp mot tjänsteman gäller i andra fall än våld eller hot.']],s:'BrB 17:1 och 17:5'},
{t:'grans',n:2,q:'En man sparkar en polis på benet vid ett ingripande. Polisens byxor har skydd, och sparken ger bara ett mindre kroppsligt obehag och ingen smärta. Kan han dömas för våld mot tjänsteman?',a:[
 ['Nej, sparken är inte våld på person','Våld mot tjänsteman kräver misshandel eller betvingande av kroppens rörelsefrihet. Utan smärta var det inte misshandel, och HD ogillade åtalet. Motvärnet kan i stället vara våldsamt motstånd.'],
 ['Ja, eftersom varje spark mot en polis är våld mot tjänsteman','Det krävs våld på person, alltså misshandel eller betvingande av kroppens rörelsefrihet.'],
 ['Ja, eftersom polisen utövade myndighet','Myndighetsutövningen fanns, men det krävs också våld på person.'],
 ['Nej, eftersom polisen bar skyddsutrustning','Utrustningen avgör inte i sig. Avgörande var att sparken varken orsakade smärta eller betvingade polisens rörelsefrihet.']],s:'NJA 2015 s. 668'},
{t:'grans',n:3,q:'En artist ger ut en raplåt med titeln ”Då ska hon skjutas”, som syftar på en namngiven polis som har agerat mot hans spelningar. Texten är mångtydig, anspelar på en födelsedagsvisa och hör till en genre med hård ton. Kan artisten dömas för hot mot tjänsteman?',a:[
 ['Nej, låten måste inte i sitt sammanhang ses som ett allvarligt menat hot','Yttrandefriheten ska beaktas, och uttrycken kunde ses som metaforer och retoriska överdrifter. HD frikände honom. Två justitieråd ville döma.'],
 ['Ja, eftersom titeln enligt ordalagen är ett hot','Ordalagen avgör inte ensamma. HD bedömde låten i dess sammanhang och frikände honom.'],
 ['Ja, eftersom polisen pekas ut med namn','Att polisen pekas ut räcker inte när uttrycken kan ses som metaforer och retoriska överdrifter.'],
 ['Nej, eftersom polisen inte utövade myndighet','Kopplingen till myndighetsutövningen fanns. Det som saknades var ett allvarligt menat hot.']],s:'NJA 2021 s. 215'},
{t:'grans',n:2,q:'En parkeringsvakt anställd av ett privat bolag skriver ut en kontrollavgift på privat mark. Bilägaren angriper vakten på ett sätt som uppfyller rekvisiten för ofredande. Är vakten skyddad av bestämmelserna i 17 kap., och hur ska gärningen bedömas?',a:[
 ['Nej, vakten utövar inte myndighet, och gärningen är ofredande','Kontrollavgift på privat mark är privaträttslig. Skyddet i 17 kap. förutsätter myndighetsutövning eller en särskild föreskrift. Så bedömde HD saken i NJA 2016 s. 880.'],
 ['Ja, gärningen är angrepp mot tjänsteman','Vakten utövar inte myndighet när han skriver ut en kontrollavgift på privat mark.'],
 ['Ja, gärningen är våld mot tjänsteman','Vakten utövar inte myndighet, och skyddet i 17 kap. gäller därför inte.'],
 ['Nej, och gärningen är därför inget brott alls','Skyddet i 17 kap. gäller inte, men gärningen är ofredande enligt 4 kap. 7 §.']],s:'NJA 2016 s. 880'},
{t:'ovrigt',n:2,q:'En man skriver till sin dotters mamma att han ”kommer skjuta varenda en av dom snart” och att han inte skojar. Han syftar på två socialsekreterare som handlägger ett ärende om dottern. Han förstår att mamman kommer att föra meddelandena vidare till de två, och det gör hon. Han är upprörd när han skriver och ångrar sig efteråt. Kan han dömas för hot mot tjänsteman?',a:[
 ['Ja, han förstod att meddelandena skulle föras vidare till de hotade','Ett hot behöver inte framföras direkt till den hotade. Så dömde hovrätten i RH 2025:30. Att han var upprörd och senare ångrade sig saknade betydelse.'],
 ['Nej, eftersom hotet inte framfördes direkt till dem','Det räcker att han förstod att det skulle nå de hotade.'],
 ['Nej, eftersom han var upprörd och ångrade sig','Det avgörande är vad han förstod när han skickade meddelandena, inte om han tänkte fullfölja hotet eller ångrade sig.'],
 ['Nej, eftersom socialsekreterare inte skyddas av bestämmelsen','De handlade i myndighetsutövning och skyddas av 17 kap. 1 §.']],s:'RH 2025:30'},
{t:'ovrigt',n:2,q:'Vad är nytt i 17 kap. 1 § sedan 2025 när det gäller hot?',a:[
 ['Hot om brottslig gärning omfattas, inte som tidigare bara hot om våld','Också förtäckta hot och hot som rör tjänstemannens anhöriga eller egendom omfattas, om hotet riktas mot tjänstemannen. Hot om en otillbörlig gärning som inte är brottslig faller under 2 §.'],
 ['Bara hot som förstärks med vapen omfattas numera','Bestämmelsen utvidgades: hot om brottslig gärning omfattas, inte bara hot om våld.'],
 ['Hot har flyttats till bestämmelsen om angrepp mot tjänsteman','Hot finns kvar i 1 § och omfattar numera hot om brottslig gärning.'],
 ['Hot omfattas bara om de framförs direkt till tjänstemannen','Någon sådan begränsning infördes inte. Nytt är att hot om brottslig gärning omfattas.']],s:'Prop. 2024/25:141 s. 110'},
{t:'stadie',n:2,q:'Vilka förstadier till våld eller hot mot tjänsteman är straffbara?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 17 kap. 16 §.'],
 ['Bara försök','Också förberedelse och stämpling är straffbara.'],
 ['Inga','Tre förstadier är straffbara.'],
 ['Bara vid grovt brott','Också normalgraden omfattas.']],s:'BrB 17:16'}
]);

ny('grovt-vald-hot-tjansteman',[
{t:'typ',k:'e',n:1,q:'Vid en trafikkontroll drar föraren en kniv och hugger polisen i magen. Polisen får livshotande skador. Vilket brott är utgångspunkten för angreppet på polisen som tjänsteman?',a:[
 [gvht,'Gärningen har innefattat våld av allvarligt slag, vilket särskilt ska beaktas för grovt brott.'],
 [vht,'Ett knivhugg med livshotande skador är våld av allvarligt slag.'],
 [vmo,'Det är våld på person av allvarligt slag.'],
 [gamt,'Angrepp mot tjänsteman gäller i andra fall än våld eller hot.']],s:'BrB 17:1 andra stycket 1'},
{t:'typ',k:'e',n:2,q:'En kronofogde ska hämta utmätt egendom. Gäldenären riktar en pistol mot kronofogdens huvud på en meters håll och säger: ”Går du in här så dör du.” Vilket brott är utgångspunkten?',a:[
 [gvht,'Hotet har påtagligt förstärkts med hjälp av vapen, vilket särskilt ska beaktas för grovt brott.'],
 [vht,'Ett vapen som riktas mot tjänstemannen på nära håll gör hotet akut, och det talar för grovt brott.'],
 [amt,'Det är ett hot om brottslig gärning och faller under 1 §.'],
 [hif,'Det brottet gäller den som bara vägrar en förrättningsman tillträde.']],s:'BrB 17:1 andra stycket 2'},
{t:'ovrigt',n:3,q:'En man skickar upprepade sms och röstmeddelanden till en socialtjänsthandläggare om att han ska skära halsen av henne, och en bild där han riktar en pistol mot kameran. Hon vet att han har ett våldskapital. Ingen av lagens kvalifikationsgrunder är direkt tillämplig. Hur ska brottet bedömas?',a:[
 ['Som grovt, efter en helhetsbedömning','Omständigheterna var samlat lika försvårande som i de fall kvalifikationsgrunderna anger, trots att hoten framfördes på distans. Uppräkningen i lagen är inte uttömmande.'],
 ['Som brott av normalgraden, eftersom ingen kvalifikationsgrund var uppfylld','HD gjorde en helhetsbedömning och fann brottet grovt.'],
 ['Som grovt, eftersom bilden innebar att hotet påtagligt förstärktes med vapen','HD fann att just den grunden inte var tillämplig när hotet framfördes på distans.'],
 ['Som angrepp mot tjänsteman','Det var hot om våld och föll under 1 §.']],s:'NJA 2025 s. 992'},
{t:'ovrigt',n:3,q:'Vad krävs för att en bild på ett vapen ska innebära att ett hot ”påtagligt har förstärkts med hjälp av vapen”?',a:[
 ['Att vapnet gör att hotet framstår som särskilt akut eller överhängande, eftersom det närmast omedelbart kan verkställas','En bild som skickas på distans uppfyller normalt inte det.'],
 ['Att vapnet syns tydligt på bilden och går att känna igen','Det avgörande är att vapnet gör att hotet framstår som särskilt akut eller överhängande.'],
 ['Att vapnet är skarpladdat när bilden tas','Det avgörande är att vapnet gör att hotet framstår som särskilt akut eller överhängande.'],
 ['Att den som hotar har licens för vapnet eller äger det','Det avgörande är att vapnet gör att hotet framstår som särskilt akut eller överhängande.']],s:'NJA 2025 s. 992'}
]);

ny('v05-angrepp-mot-tjansteman',[
{t:'typ',k:'f',n:2,q:'En man är missnöjd med ett beslut av en handläggare på kommunen. För att hämnas filmar han henne, lägger ut filmen på internet tillsammans med hennes hemadress och kränkande kommentarer, och hon mår mycket dåligt av det. Vilket brott?',a:[
 [amt,'En otillbörlig gärning som görs för att hämnas en åtgärd vid myndighetsutövningen och som medför lidande, skada eller annan olägenhet för tjänstemannen är angrepp mot tjänsteman. Förarbetena nämner just det här exemplet.'],
 [vht,'Det förekommer varken våld eller besked om en brottslig gärning.'],
 [fmt,'Förolämpning mot tjänsteman gäller nedsättande uttalanden riktade mot tjänstemannen. Här sprids uppgifter till andra.'],
 ['Inget brott','Gärningen är otillbörlig, hämnas myndighetsutövning och medför lidande.']],s:'Prop. 2024/25:141 s. 113'},
{t:'typ',k:'f',n:2,q:'En man har fått sitt körkort återkallat. Under flera veckor krypkör han sakta fram och tillbaka utanför handläggarens privata bostad för att visa sitt missnöje. Handläggaren och familjen blir oroliga och vågar inte gå ut. Vilket brott?',a:[
 [amt,'Att markera närvaro i tjänstemannens privata sfär för att hämnas ett beslut är en otillbörlig gärning som medför olägenhet. Förarbetena nämner krypkörning utanför bostaden som exempel.'],
 [vht,'Han har inte använt våld eller uttalat något om en brottslig gärning.'],
 [fmt,'Han har inte riktat något nedsättande uttalande mot handläggaren.'],
 ['Inget brott','Gärningen är otillbörlig och medför olägenhet.']],s:'Prop. 2024/25:141 s. 113'},
{t:'typ',k:'e',n:2,q:'En polis har gripit en man. Mannens bror vill hämnas och sticker hål på alla fyra däcken på polisens privata bil utanför hennes hem. Vilket brott tillämpas för angreppet på henne som tjänsteman?',a:[
 [amt,'Han angriper tjänstemannen genom en brottslig gärning för att hämnas en åtgärd vid myndighetsutövningen. Då krävs inte att gärningen dessutom medför lidande eller olägenhet.'],
 [vht,'Gärningen är varken våld på person eller ett besked om kommande brott.'],
 [vmo,'Han hindrar inte något pågående ingripande.'],
 [oir,'Övergrepp i rättssak skyddar den som har anmält, fört talan eller avgett utsaga.']],s:'BrB 17:2'},
{t:'typ',k:'e',n:3,q:'En man är arg på en åklagare som har väckt åtal mot honom. För att hämnas ger han åklagarens tonårige son en örfil på väg hem från skolan. Vilket brott tillämpas för angreppet på åklagaren som tjänsteman?',a:[
 [amt,'Bestämmelsen omfattar brottsliga gärningar mot tjänstemannens närstående som görs för att hämnas en åtgärd vid myndighetsutövningen. Våld mot en närstående faller under 2 §, inte 1 §. Dessutom döms särskilt för brottet mot sonen.'],
 [vht,'1 § gäller våld mot tjänstemannen själv. Våld mot en närstående faller under 2 §.'],
 [oir,'Åklagaren har inte avgett någon utsaga.'],
 ['Bara brottet mot sonen','Också angreppet på åklagaren som tjänsteman är straffbart.']],s:'BrB 17:2; prop. 2024/25:141 s. 112–113'},
{t:'grans',n:2,q:'Vad skiljer angrepp mot tjänsteman från våld eller hot mot tjänsteman?',a:[
 ['Angrepp mot tjänsteman gäller andra gärningar än våld och hot om brottslig gärning mot tjänstemannen','Dit hör andra brott, brott mot närstående och otillbörliga gärningar som medför lidande, skada eller olägenhet. Bestämmelsen i 2 § är subsidiär till 1 och 3 §§.'],
 ['Angrepp mot tjänsteman gäller bara hot som framförs skriftligen eller på nätet','Gränsen går vid gärningens art: angrepp gäller andra gärningar än våld och hot om brottslig gärning mot tjänstemannen.'],
 ['Angrepp mot tjänsteman gäller bara gärningar mot poliser och ordningsvakter','Gränsen går vid gärningens art, inte vid vilken tjänsteman som utsätts.'],
 ['Angrepp mot tjänsteman kräver att tjänstemannen har fått en kroppsskada','Någon skada krävs inte. Gränsen går vid gärningens art.']],s:'BrB 17:1 och 17:2'},
{t:'ovrigt',n:2,q:'Brottet i 17 kap. 2 § hette tidigare något annat. Vad?',a:[
 ['Förgripelse mot tjänsteman','Namnet ändrades 2025 till angrepp mot tjänsteman, och maximistraffet höjdes från sex månader till två år.'],
 ['Våldsamt motstånd','Det är ett eget brott i 4 §.'],
 ['Missfirmelse mot tjänsteman','Det brottet finns inte längre.'],
 ['Tjänstefel','Det är ett brott av tjänstemannen själv.']],s:'Prop. 2024/25:141 s. 112'},
{t:'stadie',n:3,q:'Är försök till angrepp mot tjänsteman av normalgraden straffbart?',a:[
 ['Ja, sedan 2025 är försök, förberedelse och stämpling straffbara också vid brott av normalgraden','Det framgår av 17 kap. 16 §.'],
 ['Nej, förstadier är straffbara bara vid grovt angrepp mot tjänsteman','Sedan 2025 är försök, förberedelse och stämpling straffbara också vid brott av normalgraden.'],
 ['Ja, men bara försök och inte förberedelse eller stämpling','Sedan 2025 är försök, förberedelse och stämpling straffbara också vid brott av normalgraden.'],
 ['Nej, brottet måste vara fullbordat, oavsett vilken grad det har','Sedan 2025 är försök, förberedelse och stämpling straffbara också vid brott av normalgraden.']],s:'BrB 17:16; prop. 2024/25:141 s. 117'}
]);

ny('v05-grovt-angrepp-mot-tjansteman',[
{t:'typ',k:'e',n:2,q:'En domare har dömt en gängmedlem. För att hämnas söker två män upp domarens make i parets hem, sparkar honom upprepade gånger i huvudet och bryter hans käke. Vilket brott är utgångspunkten för angreppet på domaren som tjänsteman?',a:[
 [gamt,'Gärningen har innefattat våld av allvarligt slag mot tjänstemannens närstående, vilket särskilt ska beaktas för grovt brott.'],
 [amt,'Våld av allvarligt slag mot en närstående talar för grovt brott.'],
 [gvht,'1 § gäller våld mot tjänstemannen själv.'],
 [goir,'Domaren har inte avgett någon utsaga.']],s:'BrB 17:2 tredje stycket 1'},
{t:'typ',k:'e',n:2,q:'En tulltjänsteman har beslagtagit ett parti varor. För att hämnas bryter ägaren sig in i tulltjänstemannens bostad och slår sönder inredningen för 400 000 kronor. Vilket brott är utgångspunkten för angreppet på tulltjänstemannen?',a:[
 [gamt,'Gärningen har avsett betydande värde och inneburit synnerligen kännbar skada, och den har skett efter inbrott i bostaden. Det ska särskilt beaktas för grovt brott.'],
 [amt,'Värdet och intrånget i bostaden talar för grovt brott.'],
 [vht,'Det är varken våld på person eller ett besked om kommande brott.'],
 [omb,'Det brottet gäller egendom som är föremål för utmätning, beslag och liknande.']],s:'BrB 17:2 tredje stycket 3; prop. 2024/25:141 s. 114'},
{t:'ovrigt',n:2,q:'När är ett värde ”betydande” vid grovt angrepp mot tjänsteman?',a:[
 ['Värdet bör typiskt sett överstiga ett prisbasbelopp för att ensamt ha betydelse','Också affektionsvärde, skada på husdjur och att gärningen sker efter inbrott i bostaden kan beaktas.'],
 ['Värdet ska överstiga fem prisbasbelopp för att ha betydelse','Värdet bör typiskt sett överstiga ett prisbasbelopp för att ensamt ha betydelse.'],
 ['Värdet saknar betydelse för om brottet är grovt','Värdet bör typiskt sett överstiga ett prisbasbelopp för att ensamt ha betydelse.'],
 ['Värdet ska överstiga gränsen för ringa stöld','Värdet bör typiskt sett överstiga ett prisbasbelopp för att ensamt ha betydelse.']],s:'Prop. 2024/25:141 s. 114'},
{t:'straff',n:2,q:'Vilken straffskala har grovt angrepp mot tjänsteman?',a:[
 ['Fängelse i lägst sex månader och högst sex år','Straffskalan skärptes 2025 från fängelse i högst fyra år.'],
 ['Fängelse i högst fyra år','Det var straffskalan före 2025.'],
 ['Fängelse i lägst ett år och sex månader och högst åtta år','Det är straffskalan för grovt våld eller hot mot tjänsteman.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för brott av normalgraden.']],s:'BrB 17:2'}
]);

ny('forolampning-tjansteman',[
{t:'typ',k:'f',n:2,q:'En polis kontrollerar en bilförare. Föraren riktar flera gånger grovt nedsättande ord om polisens hudfärg och ursprung mot honom, utan att det har något samband med smärta eller ett handgemäng. Vilket brott?',a:[
 [fmt,'Kränkande uttalanden som anspelar på någons etniska ursprung i samband med ett ingripande är ett exempel i förarbetena. De träffar tjänstemannen på ett personligt plan och är ägnade att kränka självkänslan eller värdigheten.'],
 [vht,'Han har inte använt våld eller uttalat något om en brottslig gärning.'],
 [amt,'Angrepp mot tjänsteman gäller i andra fall än dem som avses i 1 och 3 §§.'],
 ['Inget brott, poliser får tåla det','En viss tolerans krävs, men inte mot opåkallade angrepp på ett personligt plan.']],s:'Prop. 2024/25:141 s. 115'},
{t:'typ',k:'e',n:2,q:'En kvinna får nej på en ansökan hos Migrationsverket. Vid mötet spottar hon på golvet framför handläggaren och kallar henne under flera minuter upprepat för grovt nedsättande könsord, lugnt och med avsikt att såra. Vilket brott?',a:[
 [fmt,'Hon riktar nedsättande uttalanden och förödmjukande beteende mot en tjänsteman vid myndighetsutövningen, och det är ägnat att kränka självkänslan eller värdigheten.'],
 [vht,'Det förekommer varken våld eller besked om en brottslig gärning.'],
 [amt,'Bestämmelsen i 2 § är subsidiär till 3 §.'],
 ['Förolämpning enligt 5 kap. 3 §','När gärningen riktas mot en tjänsteman vid myndighetsutövningen tillämpas den särskilda bestämmelsen i 17 kap. 3 §.']],s:'BrB 17:3'},
{t:'grans',n:2,q:'Två poliser bryter upp en mans armar på ryggen för att sätta på handfängsel. I handgemänget kallar han dem ”grisar” och ”svin”. Kan han dömas för förolämpning mot tjänsteman?',a:[
 ['Nej, orden är mer uttryck för ilska och smärta än för att skymfa','HD ogillade ett åtal för förolämpning i en sådan situation. Förarbetena till 17 kap. 3 § hänvisar till avgörandet: enstaka uttalanden i affekt bör inte vara brott.'],
 ['Ja, eftersom orden är skällsord','Orden kan vara förolämpande, men inte i den här situationen.'],
 ['Ja, eftersom de riktas mot poliser i tjänst','Det räcker inte. Enstaka uttalanden i affekt bör enligt förarbetena inte vara brott.'],
 ['Nej, eftersom poliser inte kan förolämpas','Poliser kan förolämpas. Situationen avgjorde.']],s:'NJA 2004 s. 331'},
{t:'grans',n:2,q:'Vilken utgångspunkt gäller för vad poliser i tjänst ska tåla av den som blir föremål för ett ingripande?',a:[
 ['En viss tolerans mot att personen uttrycker sina känslor i mindre väl valda ordalag, men det finns en gräns','I målet hade den gränsen överskridits, och mannen dömdes för förolämpning.'],
 ['Poliser i tjänst ska tåla allt som sägs av den som blir föremål för ett ingripande','Det finns en gräns.'],
 ['Poliser ska inte behöva tåla några nedsättande ord alls','En viss tolerans förutsätts.'],
 ['Bara uttalanden som görs inför andra personer kan vara brott','Något sådant krav finns inte. Utgångspunkten är en viss tolerans, men det finns en gräns.']],s:'NJA 1994 s. 557'},
{t:'atal',n:2,q:'Vilken åtalsregel gäller för förolämpning mot tjänsteman?',a:[
 ['Allmänt åtal utan särskild åtalsprövning och utan krav på angivelse','Det skiljer brottet från förolämpning enligt 5 kap. 3 §, som i regel bara får åtalas av målsäganden.'],
 ['Åklagaren får väcka åtal bara om tjänstemannen anger brottet till åtal','För förolämpning mot tjänsteman gäller allmänt åtal utan krav på angivelse.'],
 ['Bara tjänstemannen själv får väcka åtal, på samma sätt som vid förolämpning enligt 5 kap.','Brottet i 17 kap. hör under allmänt åtal, till skillnad från förolämpning enligt 5 kap.'],
 ['Åklagaren får väcka åtal bara om det är påkallat från allmän synpunkt','Någon särskild åtalsprövning gäller inte.']],s:'Prop. 2024/25:141 s. 115'},
{t:'vem',n:3,q:'En elev kallar sin lärare grovt nedsättande saker under en lektion. Kan eleven dömas för förolämpning mot tjänsteman på den grunden att läraren är utbildningspersonal?',a:[
 ['Nej, skyddet för utövare av samhällsnyttiga funktioner gäller bara 1 och 2 §§','Förolämpning mot tjänsteman i 3 § omfattas inte av 5 § andra stycket. Förolämpning enligt 5 kap. kan komma i fråga.'],
 ['Ja, utbildningspersonal har samma skydd som poliser i hela 17 kap.','Skyddet för samhällsnyttiga funktioner omfattar inte 3 §.'],
 ['Ja, om det sker inför klassen under en lektion','Det avgör inte saken.'],
 ['Nej, lärare har inget skydd alls enligt 17 kap.','De skyddas av 1 och 2 §§.']],s:'BrB 17:5'}
]);

ny('valdsamt-motstand',[
{t:'typ',k:'p',n:1,q:'En butikskontrollant, som är väktare, griper en man som just har tagit varor utan att betala. Mannen sliter sig loss ur hennes grepp och springer. Hur ska gärningen bedömas?',a:[
 [vmo,'Att slita sig loss är att sätta sig till motvärn. Väktaren utförde bevakningstjänst och hade därför skydd enligt 17 kap. 5 § och lagen om bevakningsföretag.'],
 [vht,'Han angrep henne inte med våld på person. Han satte sig till motvärn.'],
 ['Inget brott, en butikskontrollant utövar inte myndighet','Väktare har enligt särskild föreskrift samma skydd.'],
 [rym,'Han var inte intagen, häktad eller tagen i förvar.']],s:'RH 2019:1'},
{t:'typ',k:'p',n:2,q:'Poliser ska kroppsbesiktiga en 15-åring som är skäligen misstänkt för ringa narkotikabrott. Han sparkar med benen, stretar med armarna och kränger med kroppen. Besiktningen görs i ett trapphus, vilket var fel eftersom den borde ha skett i ett avskilt rum. Hur ska hans ansvar bedömas?',a:[
 [vmo,'HD dömde för våldsamt motstånd. Det fanns laglig grund för kroppsbesiktningen, och felet i hur den genomfördes gjorde inte motståndet straffritt.'],
 ['Inget brott, eftersom polisen gjorde fel','Felet medförde inte frihet från ansvar.'],
 [vht,'Det var motvärn, inte ett angrepp med våld på person.'],
 [amt,'Våldsamt motstånd är den bestämmelse som träffar motvärn.']],s:'NJA 2025 s. 1321'},
{t:'typ',k:'e',n:1,q:'En polis ska föra en omhändertagen man till polisbilen. Mannen spjärnar emot med fötterna, håller sig fast i ett räcke och vrider sig ur greppet, utan att slå eller sparka mot polisen. Vilket brott?',a:[
 [vmo,'Han sätter sig till motvärn för att hindra tjänstemannen vid myndighetsutövningen, utan att angripa med våld på person.'],
 [vht,'Han angriper inte polisen med våld. Han gör motstånd.'],
 ['Inget brott','Att med kroppskraft sätta sig till motvärn är straffbart.'],
 [fmt,'Han har inte sagt något nedsättande.']],s:'BrB 17:4'},
{t:'typ',k:'e',n:2,q:'En ordningsvakt ska avlägsna en man från en tunnelbanestation. Mannen låser armarna runt en stolpe och spjärnar emot med benen mot golvet så att vakten inte får loss honom. Vilket brott?',a:[
 [vmo,'Han försöker med våld hindra den som har skydd enligt 17 kap. 5 §. Ordningsvakter omfattas av 1–4 §§.'],
 [vht,'Han angriper inte vakten. Han gör motstånd.'],
 ['Inget brott, en ordningsvakt är inte polis','Ordningsvakter har samma skydd enligt särskild föreskrift.'],
 [amt,'Motvärn träffas av 4 §.']],s:'BrB 17:4 och 17:5'},
{t:'grans',n:2,q:'En person som ska gripas lägger sig ner på marken, gör sig tung och vägrar röra sig, utan att spjärna emot eller använda kroppskraft mot poliserna. Vilket brott?',a:[
 ['Inget brott enligt 17 kap. 4 §','Våldsamt motstånd kräver att någon sätter sig till motvärn eller annars med våld försöker hindra tjänstemannen. Ren passivitet räcker inte.'],
 [vmo,'Passivitet är inte motvärn eller våld.'],
 [vht,'Inget våld förekommer.'],
 [amt,'Passivitet är inte en brottslig eller otillbörlig gärning mot tjänstemannen.']],s:'BrB 17:4'},
{t:'vem',n:3,q:'En patient spjärnar emot och vrider sig för att hindra en sjuksköterska från att ge en spruta, utan att slå. Kan patienten dömas för våldsamt motstånd på den grunden att sjuksköterskan är hälso- och sjukvårdspersonal?',a:[
 ['Nej, skyddet för utövare av samhällsnyttiga funktioner gäller bara 1 och 2 §§','Våldsamt motstånd i 4 § omfattas inte av 5 § andra stycket.'],
 ['Ja, hälso- och sjukvårdspersonal har samma skydd som poliser i hela 17 kap.','Skyddet omfattar bara våld eller hot och angrepp mot tjänsteman.'],
 ['Ja, om det sker på ett sjukhus under pågående vård','Platsen avgör inte.'],
 ['Nej, vårdpersonal har inget skydd alls enligt 17 kap.','De skyddas av 1 och 2 §§.']],s:'BrB 17:5'},
{t:'stadie',n:1,q:'Är försök till våldsamt motstånd straffbart?',a:[
 ['Nej','17 kap. 16 § nämner inte våldsamt motstånd.'],
 ['Ja','Brottet finns inte med i 17 kap. 16 §.'],
 ['Ja, om tjänstemannen är polis','Någon sådan regel finns inte.'],
 ['Bara förberedelse','Inget förstadium är straffbart.']],s:'BrB 17:16'}
]);

farre['grovt-vald-hot-tjansteman']='Minimistraffet höjdes 2025. Äldre praxis om gränsen (NJA 2024 s. 513) används inte som typexempel, bara två exempel direkt ur lagtexten.';
farre['v05-angrepp-mot-tjansteman']='Bestämmelsen skrevs om 2025 och saknar praxis. Två exempel ur förarbetena och två som följer av lagtexten.';
farre['v05-grovt-angrepp-mot-tjansteman']='Kvalifikationsgrunderna infördes 2025 och saknar praxis. Två exempel direkt ur lagtexten.';
farre['forolampning-tjansteman']='Brottet infördes 2025 och saknar praxis. Ett exempel ur förarbetena och ett eget med upprepade, opåkallade uttalanden.';
farre['valdsamt-motstand']='Två lästa avgöranden och två egna exempel med tydligt motvärn utan angrepp på person.';

ny('v03-overgrepp-i-rattssak',[
{t:'typ',k:'p',n:2,q:'En man är misstänkt för att ha slagit sin dotter. Dottern har i polisförhör också berättat om hans alkoholvanor. Han säger till henne att han ska använda våld mot henne om hon inte tar tillbaka uppgifterna om alkoholvanorna, som saknar betydelse för utredningen. Hur ska gärningen bedömas?',a:[
 [oir,'HD dömde för övergrepp i rättssak. Bestämmelsen skyddar alla uppgifter i en utsaga, inte bara dem som har betydelse för utredningen.'],
 ['Inget brott, uppgifterna saknade betydelse för utredningen','HD fann att bestämmelsen skyddar samtliga uppgifter i utsagan.'],
 ['@v03-olaga-tvang','När syftet är att få någon att ändra en utsaga hos en myndighet tillämpas 17 kap. 10 §.'],
 [vht,'Dottern är inte tjänsteman.']],s:'NJA 2017 s. 966'},
{t:'typ',k:'p',n:2,q:'En kvinna har blivit slagen av sin sambo och lämnat uppgifter till polisen, som har gripit honom. Samma dag får hon ett sms från sambons vän, som är fastighetsskötare i huset: han ska personligen se till att hon står utan bostad om hon ”sätter dit” sambon. Hur ska gärningen bedömas?',a:[
 [oir,'HD dömde för övergrepp i rättssak. Beskedet gällde en gärning som medför olägenhet, och det skickades för att hon hade lämnat uppgifter till polisen. Brottet bedömdes som mindre allvarligt, eftersom det var ett enstaka sms på impuls.'],
 ['Inget brott, det gällde varken våld eller något brottsligt','Också hot om en gärning som medför lidande, skada eller olägenhet omfattas när det gäller den som har avgett utsaga.'],
 [goir,'Brottet bedömdes tvärtom som mindre allvarligt.'],
 ['@ofredande','När angreppet görs för att någon har avgett utsaga hos en myndighet tillämpas 17 kap. 10 §.']],s:'HD:s dom den 16 december 2026 i mål B 8708-24'},
{t:'typ',k:'e',n:1,q:'En man ska vittna i en rättegång om en knivskärning. Dagen före ställer sig den åtalades bror i vägen för honom, tar ett grepp om hans jacka och säger: ”Vittnar du i morgon slår jag sönder dig.” Vilket brott?',a:[
 [oir,'Han angriper vittnet med våld och hot om våld för att hindra honom från att avlägga vittnesmål.'],
 ['@v03-olaga-tvang','När syftet är att hindra ett vittnesmål tillämpas den särskilda bestämmelsen i 17 kap. 10 §.'],
 [sab,'Skyddande av brottsling gäller den som döljer gärningsmannen eller undanröjer bevis, inte den som angriper ett vittne.'],
 [vht,'Vittnet är inte tjänsteman.']],s:'BrB 17:10'},
{t:'typ',k:'e',n:1,q:'En kvinna har anmält sin granne för att ha slagit henne. När grannen får veta det söker han upp henne och ger henne ett knytnävsslag i ansiktet ”för anmälan”. Vilket brott tillämpas utöver det för själva slaget?',a:[
 [oir,'Han angriper henne med våld för att hon har gjort en anmälan. Bestämmelsen gäller både hämnd för en åtgärd och försök att hindra den.'],
 ['Inget ytterligare brott','Angreppet på grund av anmälan är ett eget brott.'],
 [amt,'Kvinnan är inte tjänsteman.'],
 [sab,'Han döljer ingen och undanröjer inga bevis.']],s:'BrB 17:10'},
{t:'typ',k:'e',n:2,q:'En målsägande ska höras i tingsrätten nästa vecka. Den åtalades vän skickar ett meddelande till henne: ”Säger du ett ord i rätten lägger jag ut dina nakenbilder till hela din släkt.” Vilket brott?',a:[
 [oir,'Han angriper henne med hot om en gärning som medför lidande, för att hindra henne från att avge en utsaga vid förhör. Det räcker enligt andra meningen i bestämmelsen.'],
 ['@v03-olaga-tvang','När syftet är att hindra en utsaga inför domstol tillämpas 17 kap. 10 §.'],
 ['Inget brott, det gällde inte våld','Också hot om annan gärning som medför lidande, skada eller olägenhet omfattas.'],
 ['@v03-utpressning','Han kräver ingen ekonomisk fördel.']],s:'BrB 17:10'},
{t:'typ',k:'e',n:2,q:'En butiksägare har vittnat mot en man som dömts för att med kniv ha tvingat till sig dagskassan. När mannen har avtjänat straffet går han in i butiken, välter omkull hyllorna och slår sönder kassan ”för vittnesmålet”. Vilket brott tillämpas utöver det för förstörelsen?',a:[
 [oir,'Han angriper butiksägaren med en gärning som medför skada, för att butiksägaren har avlagt vittnesmål.'],
 ['Inget ytterligare brott','Hämnd för ett vittnesmål är ett eget brott.'],
 [amt,'Butiksägaren är inte tjänsteman.'],
 [omb,'Det brottet gäller egendom som är föremål för utmätning, beslag och liknande.']],s:'BrB 17:10'},
{t:'grans',n:3,q:'En man presenterar sig för en borgenär som representant för en känd organisation och erbjuder sig att betala en skuld om en utsaga i en rättegång tas tillbaka. Han uttalar inget hot och anspelar inte på våld. Kan han dömas för övergrepp i rättssak?',a:[
 ['Nej, agerandet innefattar inget angrepp eller hot om angrepp','Ett erbjudande om betalning är inte ett angrepp i bestämmelsens mening, och HD frikände honom.'],
 ['Ja, eftersom han försöker påverka en utsaga','Det räcker inte. Det krävs ett angrepp med våld, hot eller annan gärning som medför lidande, skada eller olägenhet.'],
 ['Ja, eftersom han hänvisar till en känd organisation','HD fann att agerandet inte innefattade något hot när han varken uttalade hot eller anspelade på våld.'],
 ['Ja, men bara för försök','Utan ett angrepp eller hot om angrepp finns inte heller något försök. Han frikändes helt i den delen.']],s:'NJA 2012 s. 614'},
{t:'grans',n:3,q:'En åtalad kallar ett vittne för ”hora” och ”hund” på grund av vittnesmålet, utan hot. Kan han dömas för övergrepp i rättssak?',a:[
 ['Nej, en förolämpning är inte en sådan gärning som medför lidande, skada eller olägenhet','Hovrätten ogillade åtalet i RH 2021:4. Gärningen var bara förolämpning, som målsäganden själv får åtala.'],
 ['Ja, eftersom orden uttalas på grund av vittnesmålet','Sambandet med vittnesmålet fanns, men det krävs också ett angrepp av det slag som lagen anger.'],
 ['Ja, eftersom varje kränkning av ett vittne omfattas','Bestämmelsen kräver våld, hot eller annan gärning som medför lidande, skada eller olägenhet.'],
 ['Nej, eftersom orden uttalades efter vittnesmålet','Också hämnd i efterhand omfattas. Skälet var att en förolämpning inte räcker.']],s:'RH 2021:4'},
{t:'ovrigt',n:3,q:'En man angriper samma kvinna med våld och tvång vid flera tillfällen med en eller ett par veckors mellanrum under tre månader, varje gång för att få henne att ta tillbaka uppgifter i en våldtäktsdom. Hur ska antalet brott bedömas?',a:[
 ['Varje gärning var ett särskilt brott','Mellan gärningarna fanns klara tidsmässiga uppehåll, och de ingick inte i en från början sammanhållen brottsplan.'],
 ['Allt var ett enda brott, eftersom syftet var detsamma','Samma syfte räckte inte.'],
 ['Allt var ett enda grovt brott','HD dömde för flera brott av normalgraden i stället för ett grovt.'],
 ['Bara den allvarligaste gärningen var brott','Var och en uppfyllde rekvisiten.']],s:'NJA 2019 s. 747'},
{t:'grans',n:2,q:'När kan övergrepp i rättssak bedömas som mindre allvarligt?',a:[
 ['Bara i begränsade undantagsfall, för de minst straffvärda fallen','Utgångspunkten är i de flesta fall brott av normalgraden. Särskild hänsyn tas till förbrottets straffvärde och hotets allvar.'],
 ['Så snart varken våld eller hot om våld har förekommit','Det räcker inte. Brottet är mindre allvarligt bara i begränsade undantagsfall.'],
 ['När den som utsattes ändå står fast vid sin utsaga','Det avgör inte. Brottet är mindre allvarligt bara i begränsade undantagsfall.'],
 ['När gärningen begås först efter att domen har fått laga kraft','Också hämnd i efterhand omfattas fullt ut. Brottet är mindre allvarligt bara i begränsade undantagsfall.']],s:'HD:s dom den 16 december 2026 i mål B 8708-24'},
{t:'stadie',n:2,q:'Vilka förstadier till övergrepp i rättssak är straffbara?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 17 kap. 16 §.'],
 ['Bara försök','Också förberedelse och stämpling.'],
 ['Inga','Tre förstadier är straffbara.'],
 ['Bara vid grovt brott','Också normalgraden omfattas.']],s:'BrB 17:16'}
]);

ny('v03-grovt-overgrepp-i-rattssak',[
{t:'typ',k:'e',n:1,q:'Ett vittne ska höras i ett mål om grovt narkotikabrott. Två män för in vittnet i en bil, trycker en pistol mot hans tinning och säger att han skjuts om han vittnar. Vilket brott är utgångspunkten?',a:[
 [goir,'Hotet har påtagligt förstärkts med hjälp av vapen, vilket särskilt ska beaktas för grovt brott.'],
 [oir,'Ett vapen mot tinningen talar för grovt brott.'],
 [gvht,'Vittnet är inte tjänsteman.'],
 [sab,'De angriper ett vittne. De döljer ingen.']],s:'BrB 17:10 tredje stycket 3'},
{t:'typ',k:'e',n:2,q:'En kvinna har vittnat mot en man som dömts för att ha slagit en annan man svårt. För att hämnas sparkar mannens vänner henne upprepade gånger i huvudet när hon ligger ner. Hon får skallfraktur. Vilket brott är utgångspunkten för angreppet på grund av vittnesmålet?',a:[
 [goir,'Gärningen har innefattat våld av allvarligt slag, vilket särskilt ska beaktas för grovt brott.'],
 [oir,'Våld av allvarligt slag talar för grovt brott.'],
 [gamt,'Kvinnan är inte tjänsteman.'],
 ['Inget särskilt brott utöver våldet','Angreppet på grund av vittnesmålet är ett eget brott.']],s:'BrB 17:10 tredje stycket 2'},
{t:'typ',k:'e',n:3,q:'Inför en rättegång mot ledaren för ett kriminellt nätverk söker en man upp det enda vittnet och säger: ”Du vet vilka vi är och vad vi har gjort med andra som har pratat.” Vittnet känner till nätverkets våld. Vilket brott är utgångspunkten?',a:[
 [goir,'Hotet har påtagligt förstärkts genom anspelning på ett våldskapital, vilket särskilt ska beaktas för grovt brott.'],
 [oir,'Anspelningen på våldskapitalet talar för grovt brott.'],
 ['Inget brott, inget uttryckligt våld nämndes','Också förtäckta hot omfattas.'],
 [gvht,'Vittnet är inte tjänsteman.']],s:'BrB 17:10 tredje stycket 3'},
{t:'straff',n:2,q:'Vilken straffskala har grovt övergrepp i rättssak?',a:[
 ['Fängelse i lägst två och högst åtta år','Brott av normalgraden har fängelse i lägst sex månader och högst fyra år.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det är straffskalan för normalgraden.'],
 ['Fängelse i högst ett år','Det är straffskalan för mindre allvarligt brott.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt skyddande av brottsling.']],s:'BrB 17:10'}
]);

ny('v03-skyddande-av-brottsling',[
{t:'typ',k:'e',n:1,q:'En man har just knivskurit en annan på en fest. Hans vän, som såg allt, gömmer honom i sin källare i en vecka och säger till polisen att han inte vet var mannen är. Vilket brott?',a:[
 [sab,'Han döljer den som har begått brott och motverkar att han lagförs.'],
 [ffl,'Det brottet gäller den som hjälper en frihetsberövad att komma lös.'],
 ['Medhjälp till knivskärningen','Hjälpen gavs efter brottet. Medhjälp kräver att man främjar själva gärningen.'],
 [oir,'Han angriper ingen som har anmält eller vittnat.']],s:'BrB 17:11'},
{t:'typ',k:'e',n:1,q:'En kvinna vet att hennes kollega har kört på en cyklist och smitit. Hon hjälper honom att tvätta bort blodet från bilen och byta den spruckna strålkastaren innan polisen hinner dit. Vilket brott?',a:[
 [sab,'Hon undanröjer bevis och motverkar att brottet upptäcks.'],
 ['Inget brott, hon var inte med vid olyckan','Att undanröja bevis efteråt är ett eget brott.'],
 ['Medhjälp till brottet','Hjälpen gavs efter brottet.'],
 [omb,'Bilen var inte beslagtagen.']],s:'BrB 17:11'},
{t:'typ',k:'e',n:2,q:'En man har med pistol tvingat till sig kassan i en butik. En bekant, som vet vad som har hänt, kör honom samma kväll till färjan och betalar biljetten så att han kan lämna landet. Vilket brott?',a:[
 [sab,'Han hjälper den som har begått brott att komma undan.'],
 [ffl,'Rånaren var inte frihetsberövad.'],
 ['Medhjälp till brottet i butiken','Hjälpen gavs efter att brottet var avslutat.'],
 ['@v03-haleri','Han tar ingen befattning med bytet.']],s:'BrB 17:11'},
{t:'grans',n:2,q:'En kvinna uppger i polisförhör, som inte hålls under ed, att hon var tillsammans med en misstänkt vid tiden för brottet. Uppgiften är falsk och syftar till att ge honom alibi. Hur ska gärningen bedömas?',a:[
 ['Inget brott','Skyddande av brottsling gäller åtgärder som gör att polisen inte får tag på gärningsmannen eller att bevis undanröjs. Falska uppgifter som bara påverkar bevisläget är straffbara först om de lämnas under ed. HD fann att gärningen inte var brottslig.'],
 ['@v03-skyddande-av-brottsling','En falsk uppgift i förhör som bara påverkar bevisläget är inte skyddande av brottsling.'],
 ['Mened','Förhöret hölls inte under ed.'],
 ['@v04-grovt-skyddande-av-brottsling','Gärningen var inte brottslig alls.']],s:'NJA 2019 s. 294'},
{t:'grans',n:3,q:'En far och en bror följer med i bilen när sonen flyr mot utlandet efter ett mycket allvarligt brott. De är inte drivande och förstör inga bevis. De står honom mycket nära. Hur ska faderns och broderns ansvar bedömas?',a:[
 ['Inget ansvar, eftersom gärningarna är ringa','Med hänsyn till det nära släktskapet och att de inte hade vidtagit några aktiva eller avancerade åtgärder var gärningarna straffria enligt 17 kap. 11 § femte stycket. HD frikände dem.'],
 ['@v03-skyddande-av-brottsling','Närvaron föll in under bestämmelsen, men gärningarna var ringa och därmed straffria.'],
 ['@v04-grovt-skyddande-av-brottsling','Gärningarna var ringa, och HD frikände dem.'],
 ['Inget ansvar, eftersom närstående aldrig kan dömas','Någon allmän ansvarsfrihet för närstående finns inte. Närvaron föll in under bestämmelsen, men gärningarna var ringa.']],s:'NJA 2015 s. 31'},
{t:'grans',n:3,q:'En man tar emot förseglade paket åt en bekant. Efteråt får han veta att de innehåller narkotika. Han vägrar förvara dem, uppmanar förgäves den bekante att hämta dem och lämnar fyra dagar senare paketen till polisen. Hur ska hans ansvar bedömas?',a:[
 ['Inget ansvar, eftersom han har rätt till ett skäligt rådrum','Han hade oförskyllt hamnat i en svår situation, och dröjsmålet på fyra dagar ledde inte till ansvar. HD frikände honom.'],
 ['@v03-skyddande-av-brottsling','Han hade rätt till ett skäligt rådrum, och HD frikände honom.'],
 ['Narkotikabrott','Han visste inte vad paketen innehöll när han tog emot dem, och han hade rätt till ett skäligt rådrum.'],
 ['@v03-haleri','Paketen var inte åtkomna genom brott på det sätt häleri kräver, och HD frikände honom.']],s:'NJA 2003 s. 361'},
{t:'vem',n:2,q:'En kvinna hjälper en man att gömma sig. Hon inser inte att han har begått brott, men hon hade skälig anledning att anta det. Vad gäller?',a:[
 ['Hon kan dömas till böter','Den som inte insåg men hade skälig anledning att anta att den andre var brottslig döms till böter.'],
 ['Hon kan inte dömas, eftersom uppsåt saknas','Bestämmelsen har en oaktsamhetsvariant.'],
 ['Hon döms som om hon hade haft uppsåt','Straffet är då bara böter.'],
 ['Hon döms för medhjälp','Hjälpen gavs efter brottet.']],s:'BrB 17:11 fjärde stycket'},
{t:'stadie',n:2,q:'Vilka förstadier till skyddande av brottsling är straffbara?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 17 kap. 16 §.'],
 ['Bara försök','Också förberedelse och stämpling.'],
 ['Inga','Tre förstadier är straffbara.'],
 ['Bara vid grovt brott','Också normalgraden omfattas.']],s:'BrB 17:16'}
]);

ny('v04-grovt-skyddande-av-brottsling',[
{t:'typ',k:'p',n:2,q:'Två personer får veta att en bekant har dödat en man. De diskuterar i flera timmar hur de ska hjälpa honom och hjälper sedan till att skaffa undan liket. Hur ska gärningen bedömas?',a:[
 [gsab,'Hovrätten dömde för grovt brott. De visste att en människa hade bragts om livet och hjälpte efter överläggning till att undanröja det viktigaste beviset.'],
 [sab,'Hovrätten ändrade rubriceringen till grovt brott.'],
 ['Medhjälp till mord','Hjälpen gavs efter att brottet var avslutat.'],
 ['Brott mot griftefrid','De dömdes för att ha motverkat att brottet upptäcktes.']],s:'RH 1999:49'},
{t:'typ',k:'e',n:2,q:'Efter en dödsskjutning i en gängkonflikt bränner en man flyktbilen på ett uppdrag som han får först efter skjutningen, förstör vapnet och ordnar en lägenhet utomlands åt skytten, som därför inte kan gripas på flera år. Vilket brott är utgångspunkten?',a:[
 [gsab,'Det har uppkommit betydande men för det allmänna, eftersom utredningen av ett mycket allvarligt brott har försvårats kraftigt, och gärningen har varit av särskilt farlig art.'],
 [sab,'Omfattningen och följderna talar för grovt brott.'],
 ['Medhjälp till mord','Hjälpen gavs efter brottet.'],
 [gffl,'Skytten var inte frihetsberövad.']],s:'BrB 17:11 tredje stycket'}
]);

ny('v04-rymning',[
{t:'typ',k:'e',n:1,q:'En man som avtjänar ett fängelsestraff klättrar en natt över anstaltens stängsel och försvinner. Vilket brott?',a:[
 [rym,'Den som är intagen i kriminalvårdsanstalt och rymmer därifrån döms för rymning. Brottet infördes 2026.'],
 ['Inget brott, att rymma är inte straffbart','Sedan 2026 är rymning ett brott.'],
 [ffl,'Det brottet gäller den som hjälper någon annan.'],
 [vmo,'Han gjorde inget motstånd mot någon tjänsteman.']],s:'BrB 17:12'},
{t:'typ',k:'e',n:1,q:'En häktad man förs till sjukhus för en undersökning. När kriminalvårdarna tittar bort springer han ut genom en sidodörr och försvinner. Vilket brott?',a:[
 [rym,'Den som är häktad och rymmer från någon under vars uppsikt han står på grund av frihetsberövandet döms för rymning.'],
 ['Inget brott, han var inte i häktet','Bestämmelsen gäller också rymning från den som har uppsikt över den frihetsberövade.'],
 [vmo,'Han använde inget våld och gjorde inget motvärn.'],
 [omb,'Det brottet gäller egendom, försegling och liknande.']],s:'BrB 17:12'},
{t:'typ',k:'e',n:2,q:'En man är tagen i förvar enligt utlänningslagen i väntan på utvisning. Han bryter upp ett fönster på förvaret och tar sig ut. Vilket brott?',a:[
 [rym,'Också den som är tagen i förvar enligt utlänningslagen och rymmer från förvaret omfattas.'],
 ['Inget brott, förvar är inte ett straff','Bestämmelsen räknar upp förvar enligt utlänningslagen.'],
 [ffl,'Han hjälpte ingen annan.'],
 ['@olaga-intrang','Han tog sig ut, inte in.']],s:'BrB 17:12'},
{t:'grans',n:2,q:'En man är gripen av polis på gatan, men ännu inte häktad, och springer från poliserna. Omfattas han av bestämmelsen om rymning?',a:[
 ['Nej, bestämmelsen gäller bara vissa uppräknade frihetsberövanden, och gripande hör inte dit','Bestämmelsen gäller den som är intagen i anstalt eller ungdomshem, intagen i häkte eller arrest i väntan på förpassning dit, häktad eller tagen i förvar enligt utlänningslagstiftningen. En gripen som inte är häktad finns inte med i uppräkningen.'],
 ['Ja, alla som är frihetsberövade av en myndighet omfattas','Uppräkningen är begränsad.'],
 ['Ja, eftersom han är misstänkt för brott och har gripits','Det avgör inte.'],
 ['Nej, eftersom rymning kräver att våld eller hot används','Våld krävs inte. Skälet är att den som bara är gripen inte finns med i uppräkningen.']],s:'BrB 17:12'},
{t:'stadie',n:2,q:'Är försök till rymning straffbart?',a:[
 ['Ja','Försök till rymning och grov rymning är straffbart enligt 17 kap. 16 §.'],
 ['Nej','Försök är straffbart.'],
 ['Bara vid grov rymning','Också normalgraden omfattas.'],
 ['Bara förberedelse','Det är försök som är straffbart.']],s:'BrB 17:16'}
]);

ny('v04-grov-rymning',[
{t:'typ',k:'e',n:2,q:'En intagen har under flera månader planerat sin flykt med hjälp utifrån. En natt spränger medhjälpare anstaltens yttergrind, och han hämtas av en väntande bil med bytta registreringsskyltar. Vilket brott är utgångspunkten för den intagne?',a:[
 [grym,'Gärningen har föregåtts av noggrann planering och varit organiserad, och den har varit av särskilt farlig art.'],
 [rym,'Planeringen, organisationen och sprängningen talar för grovt brott.'],
 [gffl,'Det brottet gäller dem som hjälper honom.'],
 [vht,'Han angrep ingen tjänsteman.']],s:'BrB 17:12 andra stycket'}
]);

ny('v03-framjande-av-flykt',[
{t:'typ',k:'p',n:2,q:'En kvinna besöker sin häktade fästman och tar med en pistol till häktet för att han med den ska kunna ta sig ut. Hon släpps in i byggnaden men ska kroppsvisiteras, och pistolen når honom aldrig. Hur ska gärningen bedömas?',a:[
 ['Försök till främjande av flykt','Försökspunkten var nådd, och det var inte uteslutet att brottet kunde fullbordas. Att hon var förlovad med honom gjorde inte gärningen straffri.'],
 ['Inget brott, hon kom aldrig in med vapnet','Försök är straffbart.'],
 [sab,'Han var frihetsberövad, och då gäller bestämmelsen om att hjälpa någon att komma lös.'],
 [rym,'Det brottet begås av den frihetsberövade själv.']],s:'NJA 1990 s. 354'},
{t:'typ',k:'e',n:1,q:'En man lämnar under ett besök på en anstalt över en bågfil till en intagen vän, som sågar av gallret och tar sig ut. Vilket brott begår besökaren?',a:[
 [ffl,'Han hjälper den som är intagen att komma lös.'],
 [rym,'Det brottet begås av den intagne själv.'],
 [sab,'När den som hjälps är frihetsberövad gäller den särskilda bestämmelsen i 12 a §.'],
 [omb,'Det brottet gäller egendom, försegling och liknande.']],s:'BrB 17:12 a'},
{t:'typ',k:'e',n:2,q:'En intagen har avvikit från en anstalt. En bekant, som vet om det, låter honom mot betalning bo gömd i sin sommarstuga i två månader. Vilket brott?',a:[
 [ffl,'Den som efter att en frihetsberövad har avvikit främjar flykten genom att dölja honom döms för främjande av rymning eller flykt. Om gärningen är ringa är den inte brott.'],
 [rym,'Det brottet begås av den som själv rymmer.'],
 ['Inget brott, den bekante hjälpte inte till med själva rymningen','Också den som döljer den som har avvikit omfattas.'],
 [oir,'Ingen som har anmält eller vittnat angrips.']],s:'BrB 17:12 a'},
{t:'stadie',n:2,q:'Vilka förstadier till främjande av rymning eller flykt är straffbara?',a:[
 ['Försök och förberedelse','Stämpling nämns inte för det här brottet i 17 kap. 16 §.'],
 ['Försök, förberedelse och stämpling','Stämpling är inte straffbar för det här brottet.'],
 ['Bara försök','Också förberedelse.'],
 ['Inga','Två förstadier är straffbara.']],s:'BrB 17:16'}
]);

ny('v04-grovt-framjande-av-rymning-eller-flykt',[
{t:'typ',k:'e',n:2,q:'En grupp planerar i veckor att frita en dömd man under en sjukhustransport. De tvingar med två bilar transporten av vägen och tar med sig mannen. Vilket brott är utgångspunkten för fritagningen som sådan?',a:[
 [gffl,'Gärningen har föregåtts av noggrann planering och varit organiserad, och den har varit av särskilt hänsynslös och farlig art.'],
 [ffl,'Planeringen, organisationen och farligheten talar för grovt brott.'],
 [grym,'Det brottet begås av den frihetsberövade själv.'],
 [gsab,'Mannen var frihetsberövad, och då gäller bestämmelsen om fritagning.']],s:'BrB 17:12 a andra stycket'},
{t:'straff',n:2,q:'Vilken straffskala har grovt främjande av rymning eller flykt?',a:[
 ['Fängelse i lägst sex månader och högst fyra år','Brott av normalgraden har böter eller fängelse i högst ett år.'],
 ['Böter eller fängelse i högst ett år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt skyddande av brottsling.'],
 ['Fängelse i lägst två och högst åtta år','Det är straffskalan för grovt övergrepp i rättssak.']],s:'BrB 17:12 a'}
]);

ny('v15-cover-overtradelse-av-myndighets-bud',[
{t:'typ',k:'e',n:1,q:'Kronofogden har utmätt en mans bil och låtit den stå kvar hos honom. Mannen säljer bilen till en granne. Vilket brott enligt 17 kap.?',a:[
 [omb,'Han förfogar olovligen över egendom som är föremål för utmätning.'],
 [hif,'Det brottet gäller den som vägrar en förrättningsman tillträde.'],
 ['Inget brott, bilen var fortfarande hans','Utmätningen innebär ett förbud mot att förfoga över egendomen.'],
 [amt,'Han angriper inte kronofogden.']],s:'BrB 17:13 första stycket'},
{t:'typ',k:'e',n:1,q:'Polisen har förseglat dörren till en lägenhet där ett brott har begåtts. En granne bryter förseglingen och öppnar dörren för att titta in men går aldrig in. Vilket brott?',a:[
 [omb,'Han skadar en myndighets försegling och öppnar olovligen det som myndigheten har tillslutit.'],
 ['@hemfridsbrott','Han går aldrig in. Det straffbara är att han bryter myndighetens försegling.'],
 [sab,'Det framgår inte att han undanröjer bevis för att hjälpa någon.'],
 [hif,'Det brottet gäller den som vägrar en förrättningsman tillträde.']],s:'BrB 17:13 första stycket'},
{t:'typ',k:'e',n:2,q:'Polisen har tagit en dator i beslag men lämnat den kvar hos ägaren med förbud att röra den. Ägaren raderar hårddisken. Vilket brott enligt 17 kap. 13 §?',a:[
 [omb,'Han förfogar olovligen över och skadar egendom som är föremål för beslag.'],
 [hif,'Det brottet gäller den som vägrar en förrättningsman tillträde.'],
 ['Inget brott, datorn var hans','Beslaget innebär ett förbud mot att förfoga över egendomen.'],
 [vmo,'Han gör inget motvärn mot någon tjänsteman.']],s:'BrB 17:13 första stycket'},
{t:'straff',n:1,q:'Vilket straff kan följa på överträdelse av myndighets bud?',a:[
 ['Böter eller fängelse i högst ett år','Hindrande av förrättning i samma paragraf har bara böter.'],
 ['Böter','Det är straffet för hindrande av förrättning.'],
 ['Fängelse i högst två år','Maximistraffet är ett år.'],
 ['Böter eller fängelse i högst sex månader','Maximistraffet är ett år.']],s:'BrB 17:13'}
]);

ny('v15-cover-hindrande-av-forrattning',[
{t:'typ',k:'e',n:1,q:'En kronofogde kommer till en gäldenärs bostad för en utmätningsförrättning och har rätt att komma in. Gäldenären ställer sig i dörren, låser och vägrar släppa in honom, utan våld. Vilket brott?',a:[
 [hif,'Den som vägrar ett inträde som en förrättningsman har rätt att kräva döms för hindrande av förrättning.'],
 [vmo,'Han använder inget våld och sätter sig inte till motvärn.'],
 [omb,'Det brottet gäller förfogande över utmätt egendom, brutna förseglingar och liknande.'],
 ['Inget brott','Vägran är straffbar när förrättningsmannen har rätt att komma in.']],s:'BrB 17:13 andra stycket'},
{t:'typ',k:'e',n:2,q:'En inspektör har enligt lag rätt att få tillträde till en restaurangs kök för tillsyn. Ägaren vägrar öppna dörren till köket och säger att inspektören får komma en annan dag. Han använder inget våld. Vilket brott?',a:[
 [hif,'Han vägrar ett inträde som förrättningsmannen har rätt att kräva.'],
 [vmo,'Våldsamt motstånd kräver motvärn eller våld.'],
 [amt,'Han angriper inte inspektören.'],
 [omb,'Inget är utmätt, beslagtaget eller förseglat.']],s:'BrB 17:13 andra stycket'},
{t:'grans',n:2,q:'Vad skiljer hindrande av förrättning från våldsamt motstånd?',a:[
 ['Hindrande av förrättning är att vägra förrättningsmannen inträde. Våldsamt motstånd kräver motvärn eller annat våld','Den som bara låser dörren begår inte våldsamt motstånd.'],
 ['Hindrande av förrättning kräver våld, våldsamt motstånd bara passivitet','Det är tvärtom: hindrande av förrättning är att vägra inträde, och våldsamt motstånd kräver motvärn eller annat våld.'],
 ['Våldsamt motstånd gäller bara poliser, hindrande av förrättning övriga tjänstemän','Gränsen går vid gärningen, inte vid vem som utsätts.'],
 ['Hindrande av förrättning är den grova formen av våldsamt motstånd','Det är två olika brott. Hindrande av förrättning är att vägra förrättningsmannen inträde.']],s:'BrB 17:4 och 17:13'}
]);

ny('v03-foregivande-av-allman-stallning',[
{t:'typ',k:'e',n:1,q:'En man stoppar en bilist på en landsväg, visar upp en hemgjord bricka, säger att han är polis och kräver att få se körkortet. Han är inte polis. Vilket brott?',a:[
 [fas,'Han ger sig obehörigen ut för att utöva myndighet.'],
 ['@bedrageri','Han förmår inte bilisten till någon disposition som innebär ekonomisk skada.'],
 ['@v03-olaga-tvang','Han använder varken våld eller hot.'],
 ['Inget brott','Att obehörigen ge sig ut för att utöva myndighet är straffbart.']],s:'BrB 17:15'},
{t:'typ',k:'e',n:1,q:'En man köper en komplett polisuniform med tjänstetecken på nätet och går omkring i den på stan, så att människor tror att han är polis. Vilket brott?',a:[
 [fas,'Den som obehörigen bär uniform eller tjänstetecken som ger sken av att han tillhör en kår i det allmännas tjänst döms för brottet.'],
 ['Inget brott, han utövade ingen myndighet','Också att obehörigen bära uniformen omfattas.'],
 ['@bedrageri','Ingen förmögenhetsöverföring sker.'],
 [amt,'Han angriper ingen tjänsteman.']],s:'BrB 17:15'},
{t:'typ',k:'e',n:2,q:'En kvinna ringer på hos en granne, säger att hon kommer från kronofogden och ska ”inventera” lägenheten inför en utmätning. Hon arbetar inte där och vill bara se sig om. Vilket brott?',a:[
 [fas,'Hon ger sig obehörigen ut för att utöva myndighet.'],
 ['@hemfridsbrott','Hon släpps in. Det som är brottsligt är att hon utger sig för att utöva myndighet.'],
 ['@bedrageri','Ingen förmögenhetsöverföring sker.'],
 [hif,'Det brottet begås mot en verklig förrättningsman.']],s:'BrB 17:15'},
{t:'grans',n:2,q:'En skådespelare bär polisuniform under en filminspelning på en gata, med tillstånd och tydligt som en del av inspelningen. Begår han föregivande av allmän ställning?',a:[
 ['Nej, bärandet är inte obehörigt','Brottet kräver att någon obehörigen bär uniformen eller ger sig ut för att utöva myndighet.'],
 ['Ja, alla som bär polisuniform utan att vara poliser begår brottet','Det krävs att det sker obehörigen.'],
 ['Ja, om någon tror att han är polis','Det avgörande är att bärandet inte är obehörigt.'],
 ['Ja, men det är ringa','Någon ringa form finns inte, och gärningen är inte brottslig.']],s:'BrB 17:15'}
]);

ny('v21-foregivande-av-allman-stallning-grovt',[
{t:'typ',k:'e',n:2,q:'En man som inte är polis klär sig i polisuniform och stoppar vid upprepade tillfällen ensamma bilister nattetid, ”kroppsvisiterar” dem och ”beslagtar” deras telefoner. Flera av dem vågar därefter inte stanna för riktiga poliser. Vilket brott är utgångspunkten för att han uppträder som polis?',a:[
 [gfas,'Brottet har medfört betydande men för enskilda och för det allmänna, vilket gör det grovt.'],
 [fas,'Det betydande men som har uppkommit gör brottet grovt.'],
 [vht,'Han är inte utsatt för något. Han utger sig för att vara tjänsteman.'],
 [amt,'Han angriper ingen tjänsteman.']],s:'BrB 17:15 andra stycket'},
{t:'ovrigt',n:1,q:'När är föregivande av allmän ställning grovt?',a:[
 ['När brottet med hänsyn till att det har medfört betydande men för det allmänna eller för någon enskild eller annars är att anse som grovt','Då är straffet fängelse i högst två år.'],
 ['När gärningsmannen har använt en äkta uniform eller legitimation','Lagen pekar på om brottet har medfört betydande men för det allmänna eller för någon enskild.'],
 ['När gärningen har begåtts nattetid eller i någons bostad','Lagen pekar på om brottet har medfört betydande men för det allmänna eller för någon enskild.'],
 ['När gärningsmannen tidigare har dömts för samma brott','Återfall rör påföljden. Lagen pekar på om brottet har medfört betydande men.']],s:'BrB 17:15 andra stycket'}
]);

ny('v05-otillborligt-verkande-vid-rostning',[
{t:'typ',k:'e',n:1,q:'En man står på valdagen inne i vallokalen, tar valsedlar ur händerna på väljare och byter ut dem mot ett annat partis utan att de märker det. Vilket brott?',a:[
 [ovr,'Han söker förvanska omröstningens utgång och inverkar otillbörligen på omröstningen.'],
 [brh,'Han försöker inte ta reda på hur någon röstar.'],
 [tofr,'Det brottet begås av den som tar emot en förmån för att rösta på visst sätt.'],
 ['@bedrageri','Ingen förmögenhetsöverföring sker.']],s:'BrB 17:8'},
{t:'typ',k:'p',n:2,q:'Två personer medverkar vid ett allmänt val som bud och vittnen vid budröstning åt flera väljare, fast förutsättningarna för budröstning enligt vallagen inte är uppfyllda. Med den information de hade måste de ha insett att det inte var tillåtet. Hur ska gärningen bedömas?',a:[
 [ovr,'Hovrätten dömde för otillbörligt verkande vid röstning. Genom att medverka i det lagstridiga förfarandet hade de sökt otillbörligen inverka på omröstningen.'],
 [brh,'Det brottet gäller den som obehörigen försöker få veta hur någon har röstat.'],
 [tofr,'De tog inte emot någon förmån.'],
 ['Inget brott','Att otillbörligen inverka på omröstningen är straffbart.']],s:'RH 2005:51'},
{t:'typ',k:'e',n:2,q:'En man betalar 500 kronor var till ett antal väljare för att de ska rösta på ett visst parti i kommunalvalet. Vilket brott begår den som betalar?',a:[
 [ovr,'Den som köper röster inverkar otillbörligen på omröstningen.'],
 [tofr,'Det brottet begås av dem som tar emot pengarna.'],
 ['Givande av muta','Väljarna är inte arbetstagare eller uppdragstagare i förhållande till någon huvudman.'],
 [brh,'Han försöker inte ta reda på hur någon röstar.']],s:'BrB 17:8'}
]);

ny('v05-grovt-otillborligt-verkande-vid-rostning',[
{t:'typ',k:'e',n:2,q:'Tre män ställer sig utanför en vallokal och säger till väljare från ett visst område att de blir nedslagna om de går in och röstar. Flera vänder om. Vilket brott är utgångspunkten?',a:[
 [govr,'Brottet har förövats med hot om våld, vilket särskilt ska beaktas för grovt brott.'],
 [ovr,'Hot om våld talar för grovt brott.'],
 [oir,'Väljarna har inte anmält, fört talan eller avgett utsaga.'],
 [brh,'De försöker inte ta reda på hur någon röstar.']],s:'BrB 17:8 andra stycket'},
{t:'typ',k:'e',n:2,q:'En ordförande i en valnämnd använder sin ställning för att i hemlighet lägga undan ett stort antal avgivna röster så att de inte räknas. Vilket brott är utgångspunkten?',a:[
 [govr,'Brottet har innefattat missbruk av tjänsteställning, vilket särskilt ska beaktas för grovt brott.'],
 [ovr,'Missbruk av tjänsteställning talar för grovt brott.'],
 [brh,'Han försöker inte ta reda på hur någon röstar.'],
 [omb,'Det brottet gäller utmätt egendom, förseglingar och liknande.']],s:'BrB 17:8 andra stycket'}
]);

ny('v06-tagande-av-otillborlig-forman-vid-rostning',[
{t:'typ',k:'e',n:1,q:'En väljare tar emot 500 kronor av en kampanjarbetare mot löfte att rösta på ett visst parti i riksdagsvalet. Vilket brott begår väljaren?',a:[
 [tofr,'Den som tar emot en otillbörlig förmån för att i allmänt ärende rösta på visst sätt begår brottet.'],
 [ovr,'Det brottet begås av den som betalar.'],
 ['Tagande av muta','Väljaren är inte arbetstagare eller uppdragstagare. Bestämmelsen gäller när det inte är tagande av muta.'],
 ['Inget brott','Att ta emot betalning för sin röst är straffbart.']],s:'BrB 17:8 tredje stycket'},
{t:'typ',k:'e',n:2,q:'En väljare säger till en kandidat i ett kommunalval: ”Ge mig 2 000 kronor så låter jag bli att rösta.” Kandidaten säger nej. Vilket brott begår väljaren?',a:[
 [tofr,'Redan den som begär en otillbörlig förmån för att inte rösta begår brottet.'],
 ['Inget brott, inga pengar betalades','Det räcker att begära förmånen.'],
 ['@v03-utpressning','Han använder inget tvång.'],
 [ovr,'Det brottet gäller den som påverkar omröstningen.']],s:'BrB 17:8 tredje stycket'}
]);

ny('v06-brott-mot-rosthemlighet',[
{t:'typ',k:'e',n:1,q:'En man gömmer en mobilkamera bakom valskärmen i en vallokal för att få veta vilka valsedlar hans grannar väljer. Vilket brott?',a:[
 [brh,'Han söker obehörigen skaffa sig kännedom om det som ska hållas hemligt om utövningen av rösträtt.'],
 [ovr,'Han försöker inte påverka omröstningen.'],
 ['@v03-krankande-fotografering','Det särskilda med gärningen är att han försöker ta reda på hur andra röstar.'],
 ['Inget brott','Valhemligheten är straffrättsligt skyddad.']],s:'BrB 17:9'},
{t:'typ',k:'e',n:2,q:'En valförrättare öppnar i hemlighet ett igenklistrat valkuvert för att se hur en känd person har röstat och klistrar sedan igen det. Vilket brott?',a:[
 [brh,'Hon söker obehörigen skaffa sig kännedom om hur någon har röstat.'],
 [ovr,'Hon ändrar inte rösten och påverkar inte omröstningen.'],
 ['@v03-brytande-av-post-eller-telehemlighet','Valkuvertet är inte en försändelse som ett befordringsföretag förmedlar.'],
 [omb,'Kuvertet är inte förseglat av en myndighet på det sätt som den bestämmelsen avser.']],s:'BrB 17:9'},
{t:'grans',n:2,q:'Krävs det att gärningsmannen faktiskt får veta hur någon har röstat för att brott mot rösthemlighet ska vara fullbordat?',a:[
 ['Nej, det räcker att han obehörigen söker skaffa sig kännedom om det','Lagtexten straffbelägger redan försöket att ta reda på det.'],
 ['Ja, han måste faktiskt ha fått veta hur personen röstade','Brottet är fullbordat redan när någon obehörigen söker skaffa sig kännedom om det.'],
 ['Ja, och han måste dessutom ha fört uppgiften vidare','Brottet är fullbordat redan när någon obehörigen söker skaffa sig kännedom om det.'],
 ['Nej, men försöket måste ha skett inne i vallokalen','Något sådant krav finns inte. Det räcker att han obehörigen söker skaffa sig kännedom om det.']],s:'BrB 17:9'}
]);

farre['v03-grovt-overgrepp-i-rattssak']='Kvalifikationsgrunderna och straffskalan är från 2022. Inget läst avgörande dömer för grovt brott efter det, så tre exempel direkt ur lagtexten används.';
farre['v03-skyddande-av-brottsling']='De lästa avgörandena slutar alla i frikännande och används som gränsfrågor. Tre egna exempel som följer av lagtextens uppräkning.';
farre['v04-grovt-skyddande-av-brottsling']='Ett läst avgörande och ett exempel ur lagtexten.';
farre['v04-rymning']='Brottet infördes 2026 och saknar praxis. Tre exempel direkt ur lagtextens uppräkning används.';
farre['v04-grov-rymning']='Brottet infördes 2026 och saknar praxis. Ett exempel ur lagtexten.';
farre['v03-framjande-av-flykt']='Ett läst avgörande och två exempel ur lagtexten.';
farre['v04-grovt-framjande-av-rymning-eller-flykt']='Den grova graden infördes 2026 och saknar praxis. Ett exempel ur lagtexten.';
farre['v15-cover-overtradelse-av-myndighets-bud']='Ingen läst praxis om brottsrubriceringen. Tre exempel direkt ur lagtextens uppräkning.';
farre['v15-cover-hindrande-av-forrattning']='Ingen läst praxis. Två exempel ur lagtexten.';
farre['v03-foregivande-av-allman-stallning']='Ingen läst praxis. Tre exempel ur lagtexten.';
farre['v21-foregivande-av-allman-stallning-grovt']='Ingen läst praxis. Ett exempel ur lagtexten.';
farre['v05-otillborligt-verkande-vid-rostning']='Ovanligt brott utan läst vägledande praxis. Tre exempel ur lagtexten.';
farre['v05-grovt-otillborligt-verkande-vid-rostning']='Ovanligt brott. Två exempel direkt ur lagtextens kvalifikationsgrunder.';
farre['v06-tagande-av-otillborlig-forman-vid-rostning']='Ovanligt brott. Två exempel ur lagtexten.';
farre['v06-brott-mot-rosthemlighet']='Ovanligt brott. Två exempel ur lagtexten.';

// ---------- Brottsbalken 4 kap. (del 1: 1–2 §§) ----------
const K4={mro:'@v03-manniskorov',mrom:'@v21-manniskorov-mindre-grovt',mha:'@v03-manniskohandel',mham:'@v21-manniskohandel-mindre-grovt',mex:'@v03-manniskoexploatering',gmex:'@v04-grov-manniskoexploatering',ofb:'@v03-olaga-frihetsberovande',ofbm:'@v15-olaga-frihetsberovande-mindre-grovt',bfb:'@v05-barnfridsbrott',gbfb:'@v05-grovt-barnfridsbrott',rbfb:'@v05-ringa-barnfridsbrott',gfk:'@v03-grov-fridskrankning',gkfk:'@v03-grov-kvinnofridskrankning',ofo:'@v03-olaga-forfoljelse',akt:'@v15-family-aktenskapstvang',bab:'@v15-family-barnaktenskapsbrott',arb:'@v15-family-aktenskapsresebrott',arbb:'@v15-family-aktenskapsresebrott-mot-barn',hed:'@v15-hedersfortryck',otv:'@v03-olaga-tvang',gotv:'@v03-grovt-olaga-tvang',osk:'@v15-oskuldskontroll',isk:'@v15-intygande-av-sexuell-oskuld',oho:'@v03-olaga-hot',goho:'@v03-grovt-olaga-hot',kfo:'@v03-krankande-fotografering',oid:'@v03-olovlig-identitetsanvandning',oii:'@v03-olaga-integritetsintrang',goii:'@v03-grovt-olaga-integritetsintrang',hfb:'@hemfridsbrott',ghfb:'@grovt-hemfridsbrott',oin:'@olaga-intrang',goin:'@grovt-olaga-intrang',usj:'@v15-uppmaning-till-sjalvmord',ousj:'@v15-oaktsam-uppmaning-till-sjalvmord',psv:'@psykiskt-vald',ofr:'@ofredande',bpt:'@v03-brytande-av-post-eller-telehemlighet',oav:'@v03-olovlig-avlyssning',f9b:'@v15-brb4-9b',dai:'@v03-dataintrang',gdai:'@v03-grovt-dataintrang',iif:'@v03-intrang-i-forvar'};

ny('v03-manniskorov',[
{t:'typ',k:'e',n:1,q:'Tre män drar in en företagares åttaåriga dotter i en skåpbil utanför skolan, kör henne till en stuga och låser in henne. Samma kväll ringer de pappan och kräver två miljoner kronor för att släppa henne. Vilket brott utgör bortförandet?',a:[
 [K4.mro,'De bemäktigar sig barnet, för bort det och spärrar in det med uppsåt att öva utpressning. Det är människorov enligt 4 kap. 1 §.'],
 [K4.ofb,'Olaga frihetsberövande gäller ”i annat fall” än människorov. Här finns bemäktigandet och uppsåtet att öva utpressning.'],
 [K4.mha,'Människohandel kräver ett syfte att exploatera personen, till exempel för sexuella ändamål eller tvångsarbete.'],
 [K4.otv,'Olaga tvång täcker inte att någon förs bort och spärras in i syfte att pressa någon på pengar.']],s:'BrB 4:1'},
{t:'typ',k:'p',n:2,q:'En man sätter sig i baksätet på en bil. Föraren säger att mannens kusin är skyldig honom pengar. Mannen får flera hårda slag i ansiktet, hans mobil tas ifrån honom och han körs till en åker där han sparkas mot huvudet och magen. Med en handduk över huvudet förs han sedan till en lägenhet. Efter omkring åtta timmar lyckas han fly. Syftet var att skada honom och pressa honom på pengar. Hur ska gärningen bedömas?',a:[
 ['Människorov enligt första stycket och dessutom grov misshandel','HD fann att brottet inte var mindre grovt. Frihetsberövandet var inte helt kortvarigt, våldet var kraftigt och behandlingen var förnedrande och ägnad att få honom att frukta för sitt liv. Den grova misshandeln dömdes det särskilt för.'],
 ['Människorov, mindre grovt brott','HD uttalade att ett människorov bara i undantagsfall är mindre grovt. Här talade våldet, tiden och den förnedrande behandlingen emot det.'],
 ['Olaga frihetsberövande och grov misshandel','Gärningsmännen hade bemäktigat sig honom med uppsåt att skada honom och pressa honom på pengar. Då är det människorov.'],
 ['Enbart människorov, våldet ingår i det brottet','HD dömde särskilt för den grova misshandeln, som inte konsumerades av människorovet.']],s:'NJA 2019 s. 553'},
{t:'typ',k:'e',n:2,q:'En man väntar utanför sin före detta flickväns arbete, trycker in henne i bagageutrymmet på sin bil och kör henne till ett ödehus. Han har med sig rep och en hammare och har i förväg skrivit till en vän att han ska ”krossa hennes knän så att hon aldrig går igen”. Polisen hittar dem innan han har hunnit göra något mer. Vilket brott?',a:[
 [K4.mro,'Han har bemäktigat sig henne och fört bort henne med uppsåt att skada henne till liv eller hälsa. Brottet är fullbordat redan genom bortförandet med det uppsåtet.'],
 [K4.ofb,'Uppsåtet att skada henne till hälsan fanns redan när han bemäktigade sig henne. Då är det människorov.'],
 ['Försök till människorov','Skadan behöver inte ha inträffat. Det räcker att bortförandet sker med uppsåt att skada.'],
 [K4.otv,'Hon tvingas inte bara att tåla något, hon förs bort och berövas friheten med uppsåt att skadas.']],s:'BrB 4:1'},
{t:'grans',n:2,q:'Vad är det som skiljer människorov från olaga frihetsberövande?',a:[
 ['Gärningsmannen bemäktigar sig offret och har uppsåt att skada offret till liv eller hälsa, tvinga offret till tjänst eller öva utpressning','Det är de särskilda rekvisiten i 4 kap. 1 §. Olaga frihetsberövande gäller övriga fall.'],
 ['Att frihetsberövandet varar längre än ett dygn','Tiden avgör inte. Vid människorov bemäktigar sig gärningsmannen offret med uppsåt att skada, tvinga till tjänst eller öva utpressning.'],
 ['Att offret förs bort från platsen i stället för att spärras in','Också ett bortförande kan vara olaga frihetsberövande. Det avgörande är uppsåtet att skada offret, tvinga offret till tjänst eller öva utpressning.'],
 ['Att gärningen begås av flera personer tillsammans','Antalet gärningsmän avgör inte. Det avgörande är uppsåtet att skada offret, tvinga offret till tjänst eller öva utpressning.']],s:'BrB 4:1 och 4:2'},
{t:'grans',n:3,q:'Två personer tar med sig en man i en bil och håller kvar honom. Med slag och besked om att han annars grävs ned i skogen får de honom att försöka bära ut datorer ur en butik åt dem utan att betala. Åklagaren påstod uppsåt att ”tvinga till tjänst”. Hur ska gärningen bedömas?',a:[
 ['Olaga frihetsberövande och olaga tvång','Hovrätten fann att det inte var att tvinga någon till tjänst i den mening som avses i 4 kap. 1 §. Människorov tar sikte på de allra allvarligaste frihetsberövandena.'],
 ['Människorov','Hovrätten ansåg att uppsåtet inte motsvarade vad lagen menar med att tvinga någon till tjänst.'],
 ['Människohandel','Det var inte åtalat som människohandel, och hovrätten dömde för olaga frihetsberövande och olaga tvång.'],
 ['Enbart olaga tvång','Mannen hade också förts bort och hållits kvar, vilket bedömdes som olaga frihetsberövande.']],s:'RH 2014:38'},
{t:'straff',n:1,q:'Vilken straffskala har människorov av normalgraden?',a:[
 ['Fängelse på viss tid, lägst fyra och högst arton år, eller på livstid','Det framgår av 4 kap. 1 § första stycket.'],
 ['Fängelse i lägst ett och högst tio år','Det är straffskalan för olaga frihetsberövande.'],
 ['Fängelse i lägst två och högst tio år','Det är straffskalan för människohandel.'],
 ['Fängelse i högst sex år','Det är straffskalan för människorov som är mindre grovt.']],s:'BrB 4:1'},
{t:'stadie',n:2,q:'Vilka förstadier och liknande gärningar är straffbara vid människorov?',a:[
 ['Försök, förberedelse, stämpling och underlåtenhet att avslöja eller förhindra brottet','Det framgår av 4 kap. 10 §.'],
 ['Försök och förberedelse, men inte stämpling','Också stämpling och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Också underlåtenhet att avslöja eller förhindra brottet är straffbar.'],
 ['Bara försök, eftersom övriga förstadier inte är straffbara vid det här brottet','Försök, förberedelse och stämpling är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.']],s:'BrB 4:10'}]);
farre['v03-manniskorov']='Tre typexempel: ett läst HD-avgörande och två egna där bemäktigandet och det särskilda uppsåtet anges uttryckligen. Övriga lästa avgöranden används som gränsfrågor.';

ny('v21-manniskorov-mindre-grovt',[
{t:'grans',n:2,q:'Hur ska man se på möjligheten att bedöma ett människorov som mindre grovt?',a:[
 ['Utgångspunkten är första stycket, och brottet är mindre grovt bara i undantagsfall','Det uttalade HD i NJA 2019 s. 553 med hänvisning till förarbetena.'],
 ['De flesta människorov är mindre grova','Det är tvärtom. Mindre grovt brott är ett undantag.'],
 ['Brottet är mindre grovt så snart offret släpps inom ett dygn','Tiden är en av flera omständigheter. Åtta timmar med kraftigt våld räckte inte i NJA 2019 s. 553.'],
 ['Brottet är mindre grovt när ingen lösensumma har betalats','Det avgör inte graden. Brottet är fullbordat redan genom bortförandet med det särskilda uppsåtet.']],s:'NJA 2019 s. 553'},
{t:'grans',n:3,q:'Vilka omständigheter har betydelse för om ett människorov är mindre grovt?',a:[
 ['Syftet med gärningen, graden av organisation och planering, hur bemäktigandet genomfördes, frihetsberövandets längd och det lidande offret utsattes för','HD angav dessa omständigheter i NJA 2019 s. 553. Vapen, kraftigt våld och organiserad form talar för första stycket.'],
 ['I första hand hur länge frihetsberövandet varade','Flera omständigheter vägs samman, bland annat syftet, planeringen, hur bemäktigandet gick till, tiden och offrets lidande.'],
 ['Om gärningsmannen är tidigare ostraffad och har erkänt','Det rör påföljden, inte hur allvarlig gärningen är.'],
 ['Hur stor lösensumma som krävdes för att släppa offret','Det kan vägas in som en del av syftet, men flera omständigheter avgör tillsammans.']],s:'NJA 2019 s. 553'},
{t:'straff',n:1,q:'Vilken straffskala gäller för människorov som är mindre grovt?',a:[
 ['Fängelse i högst sex år','Det framgår av 4 kap. 1 § andra stycket.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för olaga frihetsberövande som är mindre grovt.'],
 ['Fängelse i lägst fyra och högst arton år, eller på livstid','Det är straffskalan enligt första stycket.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det är straffskalan för människohandel som är mindre grov.']],s:'BrB 4:1'},
{t:'ovrigt',n:2,q:'Är ”människorov, mindre grovt brott” ett eget brott med egen brottsbeteckning?',a:[
 ['Nej, brottet heter människorov, men en lindrigare straffskala gäller enligt andra stycket','Andra stycket anger bara en annan straffskala för det mindre grova fallet.'],
 ['Ja, det heter ringa människorov och har en egen straffskala','Någon sådan brottsbeteckning finns inte. Brottet heter människorov.'],
 ['Ja, gärningen ska då rubriceras som olaga frihetsberövande','Rubriceringen är fortfarande människorov, med en lindrigare straffskala.'],
 ['Nej, och samma straffskala gäller oavsett hur allvarligt brottet är','För mindre grova brott gäller en lindrigare straffskala enligt andra stycket.']],s:'BrB 4:1'}]);
farre['v21-manniskorov-mindre-grovt']='Mindre grovt människorov är enligt HD ett undantagsfall och saknar läst avgörande från högsta instans där det döms ut. Gränsen övas med gränsfrågor i stället för typexempel.';

ny('v03-manniskohandel',[
{t:'typ',k:'e',n:1,q:'En man lovar en 22-årig kvinna i ett annat land ett arbete som servitris i Sverige och betalar hennes resa. När hon kommer fram tar han hennes pass, säger att hon är skyldig honom 80 000 kronor för resan och kör henne till en lägenhet där hon ska ta emot sexköpare tills skulden är betald. Hon känner ingen i Sverige och har inga pengar. Vilket brott har han begått redan genom att rekrytera och ta emot henne?',a:[
 [K4.mha,'Han har genom vilseledande rekryterat, transporterat och tagit emot henne i syfte att hon ska exploateras för sexuella ändamål.'],
 ['@v03-koppleri','Koppleri gäller den som främjar eller utnyttjar att någon har tillfälliga sexuella förbindelser mot ersättning. Här har han dessutom med otillbörliga medel rekryterat henne i exploateringssyfte, och det är människohandel.'],
 [K4.mex,'Människoexploatering gäller tvångsarbete, arbete under uppenbart orimliga villkor och tiggeri, och bara när det inte är människohandel.'],
 [K4.mro,'Hon har inte förts bort eller spärrats in med det uppsåt som krävs för människorov.']],s:'BrB 4:1 a'},
{t:'typ',k:'p',n:2,q:'Två män i 20-årsåldern tar med sig två 16-åriga pojkar från Rumänien till Sverige. Här låter de pojkarna, som saknar pengar och inte kan språket, ta varor i butiker åt dem utan att betala. Hur ska männens gärning bedömas?',a:[
 [K4.mha,'Hovrätten dömde för människohandel. Männen hade tagit kontroll över de minderåriga i syfte att utnyttja dem i brottslig verksamhet i en situation som innebar nödläge för pojkarna.'],
 [K4.mex,'Brottet människoexploatering fanns inte då, och det gäller bara när gärningen inte är människohandel.'],
 [K4.ofb,'Pojkarna var inte inspärrade. Det avgörande var att de transporterades i syfte att exploateras.'],
 ['Inget brott mot pojkarna, bara delaktighet i deras egna brott','Hovrätten dömde männen för människohandel med pojkarna som brottsoffer.']],s:'RH 2010:34'},
{t:'typ',k:'e',n:2,q:'En kvinna tar emot en 15-årig flicka som har skickats till Sverige och inhyser henne hos sig. Avsikten är att flickan ska ta emot sexköpare i lägenheten. Flickan har inte blivit lurad eller pressad utan har själv gått med på upplägget. Kvinnan vet hur gammal flickan är. Vilket brott?',a:[
 [K4.mha,'När offret är under arton år krävs inget otillbörligt medel. Det räcker att hon tar emot och inhyser flickan i syfte att hon ska exploateras för sexuella ändamål.'],
 ['Inget brott enligt 4 kap., flickan gick själv med på det','Vid personer under arton år döms för människohandel även om inget otillbörligt medel har använts. Samtycket saknar betydelse.'],
 [K4.mex,'Människoexploatering omfattar inte exploatering för sexuella ändamål.'],
 [K4.ofb,'Flickan berövas inte friheten. Brottet ligger i att hon tas emot i exploateringssyfte.']],s:'BrB 4:1 a'},
{t:'grans',n:2,q:'Måste exploateringen ha kommit till stånd för att människohandeln ska vara fullbordad?',a:[
 ['Nej, det räcker att handelsåtgärden vidtas i syfte att personen ska exploateras','Lagtexten kräver att åtgärden vidtas ”i syfte att” personen ska exploateras.'],
 ['Ja, offret måste ha utnyttjats minst en gång','Lagen kräver bara ett syfte att exploatera, inte att det har förverkligats.'],
 ['Ja, och gärningsmannen måste ha tjänat pengar','Vinning är inget rekvisit i 4 kap. 1 a §.'],
 ['Nej, men offret måste ha förts över en landsgräns','Människohandel kräver inte att någon gräns passeras.']],s:'BrB 4:1 a'},
{t:'grans',n:3,q:'Vilka handlingar, så kallade handelsåtgärder, anges i bestämmelsen om människohandel?',a:[
 ['Rekryterar, transporterar, överför, inhyser eller tar emot en person','Det är de fem handelsåtgärderna i 4 kap. 1 a §.'],
 ['Köper, säljer eller byter en person','Lagtexten talar om att rekrytera, transportera, överföra, inhysa eller ta emot.'],
 ['För bort eller spärrar in en person','Det är handlingarna vid människorov.'],
 ['Anställer en person utan arbetstillstånd','Det är inte en handelsåtgärd enligt 4 kap. 1 a §.']],s:'BrB 4:1 a'},
{t:'vem',n:3,q:'En man tar emot en 17-åring i syfte att hon ska exploateras för sexuella ändamål. Han trodde att hon var 19 år men hade skälig anledning att anta att hon inte hade fyllt arton. Kan han dömas enligt regeln om offer under arton år?',a:[
 ['Ja, det räcker att han var oaktsam i fråga om att hon inte hade fyllt arton år','Det framgår av 4 kap. 1 a § andra stycket.'],
 ['Nej, det krävs uppsåt till åldern','För åldern räcker oaktsamhet enligt andra stycket.'],
 ['Nej, regeln gäller bara barn under femton år','Gränsen är arton år.'],
 ['Ja, ansvaret är strikt och gäller oavsett vad han kunde förstå','Det krävs åtminstone oaktsamhet i fråga om åldern.']],s:'BrB 4:1 a'},
{t:'straff',n:1,q:'Vilken straffskala har människohandel av normalgraden?',a:[
 ['Fängelse i lägst två och högst tio år','Det framgår av 4 kap. 1 a § första stycket.'],
 ['Fängelse i lägst fyra och högst arton år, eller på livstid','Det är straffskalan för människorov.'],
 ['Fängelse i högst fyra år','Det är straffskalan för människoexploatering.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det är straffskalan för mindre grovt brott.']],s:'BrB 4:1 a'}]);
farre['v03-manniskohandel']='Ett läst hovrättsavgörande och två egna exempel där varje rekvisit anges uttryckligen. Praxis från högsta instans om rubriceringen saknas bland de lästa avgörandena.';

ny('v21-manniskohandel-mindre-grovt',[
{t:'straff',n:1,q:'Vilken straffskala gäller för människohandel som är mindre grov?',a:[
 ['Fängelse i lägst sex månader och högst fyra år','Det framgår av 4 kap. 1 a § tredje stycket.'],
 ['Böter eller fängelse i högst två år','Böter finns inte i straffskalan för människohandel.'],
 ['Fängelse i högst sex år','Det är straffskalan för människorov som är mindre grovt.'],
 ['Fängelse i lägst två och högst tio år','Det är straffskalan för människohandel enligt första stycket.']],s:'BrB 4:1 a'},
{t:'ovrigt',n:2,q:'Gäller den lindrigare straffskalan för mindre grov människohandel också när offret är under arton år?',a:[
 ['Ja, tredje stycket gäller brott enligt både första och andra stycket','Lagtexten anger ”ett brott som avses i första eller andra stycket”.'],
 ['Nej, brott mot barn kan aldrig vara mindre grova','Tredje stycket omfattar uttryckligen också andra stycket.'],
 ['Nej, då gäller i stället straffskalan för människorov','Människorov är ett annat brott med egna rekvisit.'],
 ['Ja, och då kan också böter dömas ut','Straffminimum är fängelse i sex månader.']],s:'BrB 4:1 a'},
{t:'stadie',n:2,q:'Är försök, förberedelse och stämpling till människohandel straffbart?',a:[
 ['Ja, och också underlåtenhet att avslöja eller förhindra brottet','Det framgår av 4 kap. 10 §.'],
 ['Bara försök och förberedelse, inte stämpling','Alla tre förstadierna är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.'],
 ['Ja, men bara när brottet inte är mindre grovt','Någon sådan begränsning finns inte i 4 kap. 10 §.'],
 ['Nej, bara det fullbordade brottet är straffbart','Försök, förberedelse och stämpling är straffbara enligt 4 kap. 10 §.']],s:'BrB 4:10'}]);
farre['v21-manniskohandel-mindre-grovt']='Inget läst avgörande dömer för mindre grov människohandel, och var gränsen går är en bedömning. Därför finns inga typexempel, bara frågor om straffskalan och reglerna.';

ny('v03-manniskoexploatering',[
{t:'typ',k:'f',n:1,q:'En man ordnar resan till Sverige för fyra fattiga personer och säger sedan att de är skyldiga honom för resan. Han placerar ut dem utanför butiker varje morgon, övervakar dem och tar varje kväll hand om alla pengar de har fått i sina muggar. Vilket brott?',a:[
 [K4.mex,'Han utnyttjar deras beroendeställning och svåra situation och exploaterar dem i tiggeri. Förarbetena nämner den som organiserar eller övervakar någon annans tiggeri och skuldförhållanden som exempel.'],
 [K4.mha,'Människohandel kräver att personernas alternativ allvarligt begränsas och ett syfte med en handelsåtgärd. Frågan beskriver själva exploateringen i tiggeri, som träffas av 4 kap. 1 b §.'],
 ['@v03-ocker','Ocker gäller den som vid avtal utnyttjar någons trångmål för att bereda sig en förmån som står i uppenbart missförhållande till vederlaget.'],
 ['Inget brott, att tigga är tillåtet','Att tigga är inte brottsligt, men att exploatera andra i tiggeri är det.']],s:'prop. 2017/18:123 s. 59–60, BrB 4:1 b'},
{t:'typ',k:'f',n:2,q:'En restaurangägare har tre anställda som vistas i Sverige utan tillstånd. De arbetar fjorton timmar om dagen, sju dagar i veckan. När de vill sluta säger han att han anmäler dem till Migrationsverket och håller inne deras lön om de inte fortsätter. De arbetar kvar. Vilket brott?',a:[
 [K4.mex,'Han utnyttjar deras svåra situation och exploaterar dem i tvångsarbete. Förarbetena nämner besked om anmälan till myndighet och om utebliven lön som exempel på vad som gör ett arbete till tvångsarbete.'],
 [K4.otv,'Olaga tvång genom att ange någon för brott kan ligga nära, men när personer exploateras i tvångsarbete tillämpas den särskilda bestämmelsen i 4 kap. 1 b §.'],
 [K4.ofb,'De anställda är inte inspärrade eller på annat sätt berövade friheten.'],
 ['Inget brott enligt brottsbalken, bara brott mot arbetstidslagen','Att exploatera någon i tvångsarbete genom att utnyttja en svår situation är människoexploatering.']],s:'prop. 2017/18:123 s. 60, BrB 4:1 b'},
{t:'grans',n:2,q:'Vilka tre former av exploatering omfattas av brottet människoexploatering?',a:[
 ['Tvångsarbete, arbete under uppenbart orimliga villkor och tiggeri','Det är de tre formerna i 4 kap. 1 b §.'],
 ['Sexuella ändamål, organhandel och krigstjänst','De hör till människohandel i 4 kap. 1 a §.'],
 ['Tiggeri, brottslig verksamhet och sexuella ändamål','Bara tiggeri finns med i 4 kap. 1 b §.'],
 ['Alla slags arbete med lägre lön än kollektivavtal','Villkoren ska vara uppenbart orimliga, vilket är ett högt krav.']],s:'BrB 4:1 b'},
{t:'grans',n:3,q:'På vilket sätt är kravet på otillbörligt medel lägre vid människoexploatering än vid människohandel?',a:[
 ['Det krävs inte att offrets alternativ allvarligt begränsas','Enligt förarbetena behöver offret inte ha saknat något annat verkligt eller godtagbart alternativ.'],
 ['Det krävs inget otillbörligt medel alls mot vuxna','Mot vuxna krävs olaga tvång, vilseledande eller utnyttjande av beroendeställning, skyddslöshet eller svår situation.'],
 ['Det räcker med oaktsamhet i alla delar','Oaktsamhet räcker bara i fråga om att offret är under arton år.'],
 ['Det finns ingen skillnad','Vid människohandel ska utnyttjandet av utsatt belägenhet allvarligt begränsa personens alternativ.']],s:'prop. 2017/18:123 s. 59'},
{t:'straff',n:1,q:'Vilken straffskala har människoexploatering av normalgraden?',a:[
 ['Fängelse i högst fyra år','Det framgår av 4 kap. 1 b § första stycket.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.'],
 ['Fängelse i lägst två och högst tio år','Det är straffskalan för grov människoexploatering.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det är straffskalan för mindre grov människohandel.']],s:'BrB 4:1 b'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid människoexploatering av normalgraden?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 4 kap. 10 § andra meningen.'],
 ['Försök, förberedelse, stämpling och underlåtenhet att avslöja eller förhindra brottet','Underlåtenhet att avslöja eller förhindra brottet gäller den grova graden.'],
 ['Bara försök','Också förberedelse och stämpling är straffbart.'],
 ['Inga','Förstadierna är straffbara enligt 4 kap. 10 §.']],s:'BrB 4:10'}]);
farre['v03-manniskoexploatering']='Brottet infördes 2018 och saknar läst vägledande praxis. Två exempel som bygger på förarbetenas egna exempel används.';

ny('v04-grov-manniskoexploatering',[
{t:'straff',n:1,q:'Vilken straffskala har grov människoexploatering?',a:[
 ['Fängelse i lägst två och högst tio år','Det framgår av 4 kap. 1 b § tredje stycket.'],
 ['Fängelse i högst fyra år','Det är straffskalan för brott av normalgraden.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för till exempel grovt olaga tvång.'],
 ['Fängelse i lägst fyra och högst arton år','Det är straffskalan för människorov.']],s:'BrB 4:1 b'},
{t:'stadie',n:3,q:'Vad gäller för den som får veta att en grov människoexploatering pågår men inte gör något?',a:[
 ['Underlåtenhet att avslöja eller förhindra brottet kan vara straffbar','Grov människoexploatering finns med i första meningen i 4 kap. 10 §.'],
 ['Det är aldrig straffbart att vara passiv','För grov människoexploatering är underlåtenhet att avslöja eller förhindra brottet straffbar enligt 4 kap. 10 § och 23 kap.'],
 ['Det är straffbart bara för myndighetspersoner','Någon sådan begränsning finns inte i 4 kap. 10 §.'],
 ['Det bedöms alltid som medhjälp','Underlåtenhet att avslöja eller förhindra brott är en egen ansvarsform i 23 kap.']],s:'BrB 4:10'}]);
farre['v04-grov-manniskoexploatering']='Ingen läst praxis om den grova graden, och gränsen är en helhetsbedömning. Därför finns inga typexempel, bara frågor om kvalifikationsgrunderna och reglerna.';

ny('v03-olaga-frihetsberovande',[
{t:'typ',k:'e',n:1,q:'En man låser in sin före detta sambo i ett källarförråd och låter henne sitta där i två dygn innan en granne hör henne ropa. Han har inte krävt något av henne och har inte haft någon tanke på att skada henne kroppsligt. Vilket brott?',a:[
 [K4.ofb,'Han spärrar in henne och berövar henne friheten. Det särskilda uppsåt som krävs för människorov saknas.'],
 [K4.mro,'Människorov kräver uppsåt att skada till liv eller hälsa, tvinga till tjänst eller öva utpressning. Något sådant uppsåt fanns inte.'],
 [K4.otv,'Hon tvingas inte bara att göra eller tåla något. Hon är inspärrad i två dygn, och det är ett frihetsberövande.'],
 [K4.ofr,'Ofredande gäller lindrigare fridsstörningar. Att spärra in någon är ett frihetsberövande.']],s:'BrB 4:2'},
{t:'typ',k:'p',n:2,q:'En man tar med sig en nioårig flicka till sin bostad och håller henne kvar där i omkring arton timmar trots att hon är mycket rädd och vill hem. Det går inte att visa att han redan när han tog med sig flickan hade uppsåt att skada henne. Hur ska gärningen bedömas?',a:[
 [K4.ofb,'Hovrätten dömde för olaga frihetsberövande. För människorov krävs att uppsåtet att skada fanns redan vid bemäktigandet. Senare uppkomna tankar räcker inte.'],
 [K4.mro,'Det gick inte att visa att uppsåtet att skada fanns redan när han bemäktigade sig flickan.'],
 ['Olaga frihetsberövande, mindre grovt brott','Hovrätten fann att brottet inte var mindre allvarligt. Det gällde ett barn och pågick i närmare ett dygn.'],
 ['@v05-egenmaktighet-med-barn','Egenmäktighet med barn gäller den som skiljer ett barn från vårdnadshavaren. Här var flickan dessutom berövad friheten, och det bedömdes som olaga frihetsberövande.']],s:'RH 2013:49'},
{t:'typ',k:'p',n:3,q:'Ett barn skolkar och följer frivilligt med en vuxen kvinna till hennes bostad långt från skolan. Barnet kan i praktiken inte ta sig hem själv. När pappan och polisen ringer och söker barnet säger kvinnan inte att barnet är hos henne, och hon ber barnet hålla sig borta från fönstren. Barnet är kvar i ett par timmar. Hur ska gärningen bedömas?',a:[
 ['Olaga frihetsberövande, mindre grovt brott','Hovrätten fann att barnet var berövat friheten trots att det följde med frivilligt. Brottet var mindre grovt eftersom det varade ett par timmar och barnet inte utsattes för något obehag.'],
 ['Inget brott, barnet följde med frivilligt','Hovrätten fann att kvinnan gjorde det omöjligt för barnet att ta sig hem och att hon var likgiltig inför att barnet var berövat friheten.'],
 ['Olaga frihetsberövande enligt första stycket','Hovrätten bedömde brottet som mindre grovt med hänsyn till den korta tiden och att barnet inte utsattes för obehag.'],
 [K4.mro,'Det fanns inget uppsåt att skada barnet, tvinga det till tjänst eller öva utpressning.']],s:'RH 2026:11'},
{t:'grans',n:2,q:'En man vrider om låsvredet på dörren till sitt kontorsrum och ställer sig bredvid dörren för att få en besökare att uppge sitt namn. Dörren kan lätt öppnas inifrån, och det hela varar fem till tio sekunder. Hur ska gärningen bedömas?',a:[
 ['Inget olaga frihetsberövande','Hindret var inte väsentligt och varade en mycket kort stund. Det var inte ett frihetsberövande i lagens mening.'],
 ['Olaga frihetsberövande, mindre grovt brott','Hovrätten fann att det inte alls var fråga om ett frihetsberövande.'],
 ['Olaga frihetsberövande enligt första stycket','Hovrätten ogillade åtalet.'],
 ['Olaga tvång','Hovrätten dömde inte för något brott. Åtalet avsåg olaga frihetsberövande och ogillades.']],s:'RH 2003:31'},
{t:'grans',n:3,q:'En person som passar tre syskon låser in det äldsta barnet i ett sovrum en kort stund, eftersom barnet är oregerligt och hon behöver kunna ge småsyskonen mat. Hon säger att hon öppnar när de har ätit. Hur ska gärningen bedömas?',a:[
 ['Straffri enligt läran om social adekvans','Hovrätten fann att det under de förhållandena var tolerabelt från samhällelig synpunkt att under en kort stund låsa in barnet.'],
 ['Olaga frihetsberövande, mindre grovt brott','Hovrätten ogillade åtalet.'],
 ['Olaga frihetsberövande enligt första stycket','Hovrätten ogillade åtalet med hänvisning till social adekvans.'],
 ['Straffri på grund av nödvärn','Hovrätten grundade inte friandet på nödvärn utan på läran om social adekvans.']],s:'RH 2023:15'},
{t:'vem',n:3,q:'En anställd på ett kommunalt vård- och omsorgsboende ställer en fåtölj utanför en orolig boendes dörr och sitter där så att hon inte kan komma ut ur sitt rum under en inte obetydlig tid. Han tror att åtgärden ligger inom ramen för vad han får göra. Kan han dömas för olaga frihetsberövande?',a:[
 ['Nej, det är ett otillåtet frihetsberövande, men han saknar uppsåt','HD fann att gärningen objektivt var ett frihetsberövande som inte var tillåtet enligt oskrivna regler om social adekvans. Den anställde frikändes eftersom han trodde att åtgärden låg inom ramen för vad han fick göra.'],
 ['Nej, vårdpersonal kan inte begå olaga frihetsberövande','Bestämmelsen gäller alla. HD fann att åtgärden objektivt var ett otillåtet frihetsberövande.'],
 ['Ja, eftersom hon inte kunde lämna sitt rum','Objektivt var det ett otillåtet frihetsberövande, men HD frikände honom på grund av bristande uppsåt.'],
 ['Nej, eftersom en fåtölj inte är något lås','Att stänga in någon i ett rum på det sättet är enligt HD ett frihetsberövande. Skälet till frikännandet var bristande uppsåt.']],s:'NJA 2018 s. 1051'},
{t:'straff',n:1,q:'Vilken straffskala har olaga frihetsberövande av normalgraden?',a:[
 ['Fängelse i lägst ett och högst tio år','Det framgår av 4 kap. 2 § första stycket.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för mindre grovt brott.'],
 ['Fängelse i lägst fyra och högst arton år','Det är straffskalan för människorov.'],
 ['Fängelse i högst fyra år','Straffskalan är fängelse i lägst ett och högst tio år.']],s:'BrB 4:2'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid olaga frihetsberövande?',a:[
 ['Försök, förberedelse och stämpling, och dessutom underlåtenhet att avslöja eller förhindra brottet','Det framgår av 4 kap. 10 § första meningen.'],
 ['Försök och förberedelse, men inte stämpling','Också stämpling och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Också underlåtenhet att avslöja eller förhindra brottet är straffbar.'],
 ['Bara försök, eftersom övriga förstadier inte är straffbara vid det här brottet','Försök, förberedelse och stämpling är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.']],s:'BrB 4:10'}]);
farre['v03-olaga-frihetsberovande']='Tre typexempel, varav två ur lästa hovrättsavgöranden. Övriga lästa avgöranden slutar i frikännande och används som gränsfrågor.';

ny('v15-olaga-frihetsberovande-mindre-grovt',[
{t:'grans',n:2,q:'Vad har främst betydelse för om ett olaga frihetsberövande är mindre grovt?',a:[
 ['Frihetsberövandets längd, och därutöver det lidande eller obehag offret fått utstå och arten av intrånget','Hovrätten angav längden som det främsta och nämnde också lidandet och arten av intrång.'],
 ['Om gärningsmannen har ångrat sig','Ånger nämndes inte som grund för rubriceringen.'],
 ['Om offret var över eller under arton år','Att offret var ett barn beaktades, men brottet bedömdes ändå som mindre grovt.'],
 ['Om gärningen skedde i en bostad eller utomhus','Platsen var inte avgörande.']],s:'RH 2026:11'},
{t:'straff',n:1,q:'Vilken straffskala gäller för olaga frihetsberövande som är mindre grovt?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 2 § andra stycket.'],
 ['Fängelse i högst sex år','Det är straffskalan för människorov som är mindre grovt.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Fängelse i lägst ett och högst tio år','Det är straffskalan enligt första stycket.']],s:'BrB 4:2'},
{t:'ovrigt',n:2,q:'Är ”olaga frihetsberövande, mindre grovt brott” ett eget brott med egen brottsbeteckning?',a:[
 ['Nej, brottet heter olaga frihetsberövande, men en lindrigare straffskala gäller enligt andra stycket','Andra stycket anger bara en annan straffskala för det mindre grova fallet.'],
 ['Ja, det heter ringa olaga frihetsberövande och har en egen straffskala','Någon sådan brottsbeteckning finns inte. Brottet heter olaga frihetsberövande.'],
 ['Ja, gärningen ska då rubriceras som olaga tvång','Rubriceringen är fortfarande olaga frihetsberövande, med en lindrigare straffskala.'],
 ['Nej, och samma straffskala gäller oavsett hur allvarligt brottet är','För mindre grova brott gäller en lindrigare straffskala enligt andra stycket.']],s:'BrB 4:2'}]);
farre['v15-olaga-frihetsberovande-mindre-grovt']='Det lästa avgörandet om mindre grovt brott (RH 2026:11) används som typexempel under olaga frihetsberövande. Gränsen är i övrigt en bedömning och övas med gränsfrågor.';

// ---------- Brottsbalken 4 kap. (del 2: 3–4 g §§) ----------
ny('v05-barnfridsbrott',[
{t:'typ',k:'f',n:1,q:'En man slår sin sambo med knuten hand i ansiktet så att hon börjar blöda ur näsan. Hon står med parets fem månader gamla dotter i famnen när slaget träffar. Han ser att hon håller dottern, som är vaken och börjar skrika. Vilket brott begår han mot dottern?',a:[
 [K4.bfb,'Slaget är en brottslig gärning som räknas upp i 4 kap. 3 §, och den bevittnas av ett barn som är närstående till båda. Enligt förarbetena anses ett spädbarn i mammans famn ha bevittnat gärningen.'],
 ['Inget brott mot dottern, hon är för liten för att förstå','Enligt förarbetena krävs inte att barnet förstår eller kan berätta om vad det har upplevt.'],
 [K4.gbfb,'Grovt brott förutsätter i första hand att den bevittnade gärningen var av mycket allvarlig art eller att gärningsmannen visade särskild hänsynslöshet.'],
 [K4.rbfb,'Enligt förarbetena bör bevittnande av ett slag av det här slaget, som inte är ringa, i regel bedömas som barnfridsbrott av normalgraden.']],s:'prop. 2020/21:170 s. 45–46, BrB 4:3'},
{t:'typ',k:'p',n:2,q:'En man skriker högt åt sin fru att det kommer att gå mycket illa för henne om hon inte gör som han vill. Parets son är i bostaden. Han ser inte föräldrarna men hör pappan skrika och förstår att mamman är i fara. Pappan vet att barnen är hemma. Hur ska gärningen mot sonen bedömas?',a:[
 [K4.bfb,'Hovrätten fann att sonen hade uppfattat tillräckligt av de straffbara momenten för att ha bevittnat brottet. Pappan var likgiltig inför att barnen hörde, vilket räcker som uppsåt.'],
 ['Inget brott mot sonen, han såg ingenting','Att bevittna är att se eller höra gärningen. Det räckte att sonen hörde.'],
 ['Inget brott mot sonen, pappan ville inte att han skulle höra','Likgiltighetsuppsåt räcker. Pappan insåg risken och var likgiltig inför den.'],
 [K4.gbfb,'Hovrätten dömde för barnfridsbrott av normalgraden.']],s:'RH 2023:37'},
{t:'typ',k:'f',n:2,q:'En man ringer sin före detta fru. Hon har högtalaren på, och parets tioårige son sitter bredvid. Mannen hör sonens röst men fortsätter och säger att han ska komma och skära halsen av henne. Sonen hör allt. Vilket brott begår mannen mot sonen?',a:[
 [K4.bfb,'Sonen har hört gärningen begås. Enligt förarbetena omfattas också att barnet hör hur något sådant framförs över telefon.'],
 ['Inget brott mot sonen, de var inte på samma plats','Barnet behöver enligt förarbetena inte vara på samma plats som gärningsmannen.'],
 [K4.oho,'Det brottet begås mot mamman. Mot sonen är det barnfridsbrott att han får bevittna det.'],
 [K4.ofr,'Mot sonen är det barnfridsbrott, eftersom han är närstående till båda och bevittnar gärningen.']],s:'prop. 2020/21:170 s. 45, BrB 4:3'},
{t:'grans',n:2,q:'Ett barn kommer hem från skolan och ser att mamman har ett blåmärke och gråter. Pappan slog henne en timme tidigare när barnet inte var hemma. Har barnet bevittnat gärningen i lagens mening?',a:[
 ['Nej, det räcker inte att barnet bara ser följderna','Enligt förarbetena ska barnet ha sett eller hört gärningen begås.'],
 ['Ja, barnet har sett skadan','Att se följderna av gärningen är enligt förarbetena inte att bevittna den.'],
 ['Ja, om barnet förstår vad som har hänt','Barnets förståelse i efterhand ersätter inte kravet på att ha sett eller hört gärningen.'],
 ['Nej, eftersom barnet måste ha sett hela händelseförloppet','Hela förloppet behöver inte ha bevittnats, men något av de straffbara momenten.']],s:'prop. 2020/21:170 s. 45'},
{t:'vem',n:2,q:'En okänd man slår ett barns pappa i ansiktet på en parkering medan barnet ser på. Är det barnfridsbrott?',a:[
 ['Nej, barnet måste vara närstående eller tidigare närstående till både gärningsmannen och den som utsätts','Det framgår av 4 kap. 3 §. Barnet är inte närstående till den okände mannen.'],
 ['Ja, det räcker att barnet är närstående till den som blir slagen','Barnet ska vara närstående till båda.'],
 ['Ja, alla brott som barn ser är barnfridsbrott','Brottet gäller bara vissa uppräknade gärningar mellan personer som barnet är närstående till.'],
 ['Nej, barnfridsbrott gäller bara i bostäder','Platsen saknar betydelse.']],s:'BrB 4:3'},
{t:'grans',n:3,q:'En pappa kallar vid ett enstaka tillfälle mamman för grova skällsord inför deras barn. Kan det vara barnfridsbrott?',a:[
 ['Nej, förolämpning hör inte till de brott som räknas upp i 4 kap. 3 §','Uppräkningen är uttömmande och omfattar bland annat vissa brott i 3, 4, 6 och 12 kap.'],
 ['Ja, alla brott mot en förälder som barnet bevittnar omfattas','Uppräkningen i 4 kap. 3 § är uttömmande.'],
 ['Ja, eftersom förolämpning är ett brott enligt 5 kap.','Brotten i 5 kap. finns inte med i uppräkningen.'],
 ['Nej, eftersom bara våldsbrott enligt 3 kap. omfattas','Också till exempel hemfridsbrott, ofredande, psykiskt våld och skadegörelse omfattas.']],s:'BrB 4:3'},
{t:'straff',n:1,q:'Vilken straffskala har barnfridsbrott av normalgraden?',a:[
 ['Fängelse i högst två år','Det framgår av 4 kap. 3 § första stycket.'],
 ['Böter eller fängelse i högst sex månader','Det är straffskalan för ringa barnfridsbrott.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt barnfridsbrott.'],
 ['Böter eller fängelse i högst ett år','Böter ingår inte i straffskalan för normalgraden.']],s:'BrB 4:3'}]);
farre['v05-barnfridsbrott']='Fyra typexempel: två lästa avgöranden och två exempel direkt ur förarbetena. Fler tydliga fall utan bedömningsinslag finns inte bland de lästa källorna.';

ny('v05-grovt-barnfridsbrott',[
{t:'typ',k:'f',n:2,q:'En man hugger sin fru flera gånger i magen med en kökskniv så att hon får livshotande skador. Parets sexåriga dotter står i köket och ser allt, och han ser att hon står där. Hur ska gärningen mot dottern rubriceras?',a:[
 [K4.gbfb,'Enligt förarbetena finns det regelmässigt skäl att bedöma brottet som grovt när barnet får bevittna att en förälder utsätts för mycket allvarligt våld.'],
 [K4.bfb,'Den bevittnade gärningen var av mycket allvarlig art, vilket särskilt ska beaktas och enligt förarbetena regelmässigt gör brottet grovt.'],
 [K4.rbfb,'Ringa brott kan komma i fråga när grundbrottet är lindrigt, inte vid livshotande knivvåld.'],
 ['Inget särskilt brott mot dottern, det ingår i brottet mot mamman','Barnfridsbrottet är ett eget brott mot barnet.']],s:'prop. 2020/21:170 s. 47, BrB 4:3'},
{t:'typ',k:'f',n:3,q:'En man ställer sin åttaårige son framför sig och säger: ”Nu ska du se vad som händer när du skvallrar.” Sedan slår han pojkens mamma upprepade gånger med ett bälte medan han håller kvar pojken så att han måste se på. Hur ska barnfridsbrottet mot sonen rubriceras?',a:[
 [K4.gbfb,'Förarbetena anger som exempel på särskild hänsynslöshet att den bevittnade gärningen begås i syfte att straffa eller förnedra barnet.'],
 [K4.bfb,'Att gärningen begås just för att straffa barnet är enligt förarbetena ett exempel på särskild hänsynslöshet, som särskilt ska beaktas.'],
 [K4.rbfb,'Gärningen är inte lindrig, och den begås för att straffa barnet.'],
 [K4.otv,'Att barnet hålls kvar kan vara ett eget brott, men frågan gäller bevittnandet, som är barnfridsbrott.']],s:'prop. 2020/21:170 s. 47, BrB 4:3'},
{t:'straff',n:1,q:'Vilken straffskala har grovt barnfridsbrott?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 4 kap. 3 § andra stycket i dess nuvarande lydelse.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst nio månader och högst fyra år','Det var straffskalan när brottet infördes 2021. Den har därefter skärpts.'],
 ['Fängelse i lägst två och högst tio år','Straffskalan är ett till sex år.']],s:'BrB 4:3'}]);
farre['v05-grovt-barnfridsbrott']='Exempel direkt ur förarbetenas uttalanden om grovt brott och det enda lästa HD-avgörandet (NJA 2025 s. 326). Fler tydliga fall utan bedömningsinslag finns inte bland de lästa källorna.';

ny('v05-ringa-barnfridsbrott',[
{t:'grans',n:2,q:'Vad är en utgångspunkt för bedömningen av om ett barnfridsbrott är ringa?',a:[
 ['Straffskalan för det brott som barnet har bevittnat','Enligt förarbetena kan brottet många gånger vara ringa om barnet har bevittnat till exempel ett mindre allvarligt ofredande eller ett hemfridsbrott som inte är grovt.'],
 ['Barnets ålder','Åldern anges inte som utgångspunkt för gränsen mot ringa brott.'],
 ['Om barnet har vittnat i målet','Det saknar betydelse för rubriceringen.'],
 ['Om föräldrarna har försonats','Det saknar betydelse för rubriceringen.']],s:'prop. 2020/21:170 s. 46'},
{t:'grans',n:3,q:'Ett barn ser sin pappa ge mamman ett slag som är misshandel av normalgraden. Hur bör barnfridsbrottet i regel bedömas?',a:[
 ['Som barnfridsbrott av normalgraden','Förarbetena anger att bevittnande av en misshandel av normalgraden i regel bör bedömas som barnfridsbrott av normalgraden.'],
 ['Som ringa barnfridsbrott','Ringa brott kan enligt förarbetena många gånger föreligga vid till exempel ett mindre allvarligt ofredande, men i regel inte vid misshandel av normalgraden.'],
 ['Som grovt barnfridsbrott','Grovt brott förutsätter i första hand en gärning av mycket allvarlig art eller särskild hänsynslöshet.'],
 ['Inte som något brott','Misshandel finns bland de gärningar som räknas upp i 4 kap. 3 §.']],s:'prop. 2020/21:170 s. 46'},
{t:'straff',n:1,q:'Vilken straffskala har ringa barnfridsbrott?',a:[
 ['Böter eller fängelse i högst sex månader','Det framgår av 4 kap. 3 § första stycket andra meningen.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst sex månader.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är sex månader.']],s:'BrB 4:3'}]);
farre['v05-ringa-barnfridsbrott']='Förarbetena säger att brottet ”många gånger” kan vara ringa i vissa fall, vilket inte ger ett säkert typexempel. Ingen läst praxis. Gränsen övas med gränsfrågor.';

ny('v03-grov-fridskrankning',[
{t:'typ',k:'p',n:2,q:'En kvinna och en man är ett par i omkring tre månader. De har var sin bostad men sover hos varandra i stort sett varje natt från början, delar delvis ekonomi och mat, och han har nyckel till hennes lägenhet. Under förhållandet begår hon upprepade brottsliga gärningar mot honom som kränker hans integritet och är ägnade att allvarligt skada hans självkänsla. Hur ska gärningarna bedömas?',a:[
 [K4.gfk,'HD fann att de var närstående trots att förhållandet var kort och de inte var sambor, eftersom relationen var så intensiv och sammanflätad. Hon dömdes för grov fridskränkning.'],
 ['Varje gärning för sig, eftersom de inte var sambor','HD fann att de var närstående i lagens mening.'],
 [K4.gkfk,'Det brottet kan bara begås av en man mot en kvinna som han är eller har varit gift eller sambo med.'],
 [K4.ofo,'När gärningarna begås mot en närstående och är ägnade att allvarligt skada självkänslan döms för grov fridskränkning.']],s:'NJA 2025 s. 295'},
{t:'typ',k:'p',n:2,q:'En man och en kvinna är ett par i ungefär ett och ett halvt år utan att bo ihop. Från det att förhållandet har varat i mer än ett halvår slår han henne och säger att han ska skada henne vid upprepade tillfällen. Hur ska gärningarna bedömas?',a:[
 [K4.gfk,'HD fann att begreppet närstående i första stycket omfattar en kvinna som mannen har levt med i en fast parrelation utan att vara sambo. Han dömdes för grov fridskränkning.'],
 [K4.gkfk,'Det brottet kräver att de är eller har varit gifta eller sambor. Det var de inte.'],
 ['Varje gärning för sig, eftersom andra stycket uttömmande reglerar man mot kvinna','HD avvisade den tolkningen. Första stycket kan tillämpas på en fast parrelation utan samboende.'],
 [K4.ofo,'Vid en närstående och gärningar som är ägnade att allvarligt skada självkänslan döms för grov fridskränkning.']],s:'NJA 2004 s. 97'},
{t:'typ',k:'e',n:1,q:'En 30-årig man bor hos sin mamma. Under ett halvår ger han henne slag i ansiktet vid fem tillfällen, säger flera gånger att han ska döda henne och slår sönder hennes möbler vid två tillfällen. Hon vågar till slut knappt gå ut ur sitt rum. Vilket brott?',a:[
 [K4.gfk,'Han begår upprepade brottsliga gärningar enligt 3, 4 och 12 kap. mot en närstående. Var och en är ett led i en upprepad kränkning, och de är ägnade att allvarligt skada hennes självkänsla.'],
 [K4.gkfk,'Det brottet gäller en man mot en kvinna som han är eller har varit gift eller sambo med, inte en son mot sin mamma.'],
 [K4.hed,'Hedersförtryck kräver att ett motiv har varit att bevara eller återupprätta heder.'],
 [K4.psv,'Psykiskt våld gäller kränkningar som beskyllningar, otillbörliga hot och övervakning. Här är gärningarna brott i sig och begås mot en närstående, och då döms för grov fridskränkning.']],s:'BrB 4:4 a'},
{t:'grans',n:3,q:'En man slår en kvinna vid fyra tillfällen under ett parförhållande som varar knappt tre månader. Den första gärningen sker några veckor efter att de träffades. Inget särskilt har kommit fram om hur de levde tillsammans. Hur ska gärningarna bedömas?',a:[
 ['Fyra enskilda fall av misshandel','De var inte närstående. Hovrätten fann att relationen var för kortvarig och att inget i övrigt visade att de var närstående.'],
 ['@v03-grov-fridskrankning','Hovrätten fann att de inte var närstående i lagens mening.'],
 ['@v03-grov-kvinnofridskrankning','De var varken gifta eller sambor, och hovrätten fann att de inte heller var närstående.'],
 ['@v03-olaga-forfoljelse','Åtalet gällde fridskränkningsbrott, och hovrätten dömde för de enskilda gärningarna.']],s:'RH 2016:29'},
{t:'grans',n:3,q:'En man slår sin sambo med ett bälte och begår flera andra övergrepp mot henne, men allt sker under två dagar och utlöses av samma sak. Är kränkningen upprepad på det sätt som grov fridskränkning kräver?',a:[
 ['Nej, allt sker under två dagar av samma orsak och har inte den omfattning som krävs','I RH 2008:7 fann hovrätten att övergreppen inte var av sådan omfattning och karaktär att kränkningen kunde anses upprepad. Han dömdes för de enskilda brotten.'],
 ['Ja, eftersom det är mer än en gärning','Antalet räcker inte ensamt. Hovrätten vägde in att allt skedde under två dagar av samma orsak.'],
 ['Ja, eftersom gärningarna riktas mot en närstående','Närståenderelationen är ett eget rekvisit. Därutöver krävs att kränkningen är upprepad.'],
 ['Ja, eftersom han använde ett bälte','Tillhygget påverkar hur allvarlig misshandeln är, inte om kränkningen är upprepad.']],s:'RH 2008:7'},
{t:'grans',n:2,q:'Vilka brott kan sedan den 1 juli 2026 ingå i en grov fridskränkning?',a:[
 ['Brottsliga gärningar enligt 3–6 eller 12 kap. brottsbalken eller 24 § lagen om kontaktförbud, och straffbara förstadier till dem','Det framgår av 4 kap. 4 a § i dess nuvarande lydelse. Hela 5 kap. omfattas numera.'],
 ['Bara misshandel och andra brott enligt 3 kap. brottsbalken','Kretsen är vidare: brott enligt 3–6 eller 12 kap. eller 24 § lagen om kontaktförbud, och straffbara förstadier till dem.'],
 ['Alla brott i brottsbalken som riktas mot en närstående','Kretsen är begränsad till brott enligt 3–6 eller 12 kap. eller 24 § lagen om kontaktförbud, och straffbara förstadier till dem.'],
 ['Brott enligt 3, 4 och 6 kap., men inte ärekränkning eller skadegörelse','Också brott enligt 5 och 12 kap. kan ingå.']],s:'BrB 4:4 a'},
{t:'straff',n:1,q:'Vilken straffskala har grov fridskränkning?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 4 kap. 4 a §.'],
 ['Fängelse i högst fyra år','Det är straffskalan för olaga förföljelse.'],
 ['Fängelse i lägst sex månader och högst sex år','Minimistraffet är ett år.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.']],s:'BrB 4:4 a'}]);
farre['v03-grov-fridskrankning']='Tre typexempel, varav två ur lästa HD-avgöranden. Övriga lästa avgöranden används som gränsfrågor, eftersom de handlar om var gränsen går.';

ny('v03-grov-kvinnofridskrankning',[
{t:'typ',k:'p',n:2,q:'En man ger sin fru slag vid tre tillfällen under loppet av drygt ett år. Varje gärning är för sig av relativt lindrigt slag, men han har några år tidigare slagit henne allvarligare, och de tre gärningarna begås inför parets barn. Hur ska gärningarna bedömas?',a:[
 [K4.gkfk,'HD fann att gärningarna var en upprepad kränkning och att de, sedda i ljuset av de tidigare allvarligare gärningarna och att de begicks inför barnen, var ägnade att allvarligt skada hennes självkänsla.'],
 ['Tre enskilda fall av misshandel, eftersom det gick för lång tid mellan dem','HD fann att det tidsmässiga avståndet inte var så stort att kränkningen inte var upprepad.'],
 [K4.gfk,'När en man begår gärningarna mot en kvinna som han är gift med döms i stället för grov kvinnofridskränkning.'],
 ['Tre enskilda fall av misshandel, eftersom varje gärning var lindrig','HD gjorde en sammantagen bedömning av kvinnans hela situation.']],s:'NJA 2024 s. 632'},
{t:'typ',k:'p',n:3,q:'En man begår ett flertal övergrepp mot sin fru under en sammanhängande tid. Bara övergreppen en viss dag är av allvarligare slag. Hon är nyinflyttad till Sverige, kan inte svenska, är ensam hemma med små barn och saknar socialt nätverk, och han begränsar hennes kontakter med omvärlden. Hur ska gärningarna bedömas?',a:[
 [K4.gkfk,'HD fann att övergreppen var så många att kränkningen klart var upprepad och att de, med hänsyn till hela hennes situation, var ägnade att allvarligt skada hennes självkänsla.'],
 ['Enskilda brott, eftersom de flesta övergreppen var lindriga','Antalet övergrepp översteg klart vad som krävs, och hennes hela situation skulle beaktas.'],
 [K4.gfk,'De var gifta, och gärningsmannen var en man och offret en kvinna. Då döms för grov kvinnofridskränkning.'],
 [K4.ofb,'Att han begränsade hennes kontakter bedömdes inte som ett frihetsberövande utan vägdes in i fridskränkningsbrottet.']],s:'NJA 2003 s. 144'},
{t:'typ',k:'e',n:1,q:'En man och en kvinna är sambor. Under åtta månader slår han henne vid sex tillfällen, tar struptag på henne vid två tillfällen och säger flera gånger att han ska döda henne om hon lämnar honom. Hon slutar träffa sina vänner och vågar inte säga emot. Vilket brott?',a:[
 [K4.gkfk,'En man begår upprepade brottsliga gärningar mot en kvinna som han bor tillsammans med under äktenskapsliknande förhållanden, och gärningarna är ägnade att allvarligt skada hennes självkänsla.'],
 [K4.gfk,'När gärningarna begås av en man mot en kvinna som han är eller har varit gift eller sambo med döms i stället för grov kvinnofridskränkning.'],
 [K4.ofo,'Olaga förföljelse kräver inte närstående och har lägre straff. Här är rekvisiten för grov kvinnofridskränkning uppfyllda.'],
 [K4.psv,'Gärningarna är våld och besked om att döda, alltså brott i sig, och begås mot en sambo. Då döms för grov kvinnofridskränkning.']],s:'BrB 4:4 a'},
{t:'vem',n:1,q:'Vem kan dömas för grov kvinnofridskränkning?',a:[
 ['En man som begår gärningarna mot en kvinna som han är eller har varit gift med eller bor eller har bott tillsammans med under äktenskapsliknande förhållanden','Det framgår av 4 kap. 4 a § andra stycket.'],
 ['Var och en som begår gärningarna mot en kvinna som är närstående','Brottet kan bara begås av en man mot en kvinna som han är eller har varit gift eller sambo med.'],
 ['En man som begår gärningarna mot en kvinnlig släkting, till exempel en syster','Då är brottet grov fridskränkning. Grov kvinnofridskränkning kräver att de är eller har varit gifta eller sambor.'],
 ['En man eller en kvinna som begår gärningarna mot sin nuvarande eller tidigare partner','Brottet kan bara begås av en man mot en kvinna. I övriga fall är brottet grov fridskränkning.']],s:'BrB 4:4 a'},
{t:'grans',n:2,q:'Hur många gärningar krävs för att kränkningen ska anses upprepad vid grov kvinnofridskränkning?',a:[
 ['Det beror på gärningarnas karaktär: ju allvarligare gärningar, desto färre krävs','Det har HD uttalat med hänvisning till förarbetena, bland annat i NJA 2003 s. 144.'],
 ['Minst tre gärningar, oavsett hur allvarliga de är','Någon fast gräns finns inte. Ju allvarligare gärningar, desto färre krävs.'],
 ['Minst fem gärningar under högst ett år','Någon fast gräns finns inte. Ju allvarligare gärningar, desto färre krävs.'],
 ['Två gärningar räcker alltid, eftersom det då är mer än en','Antalet räcker inte ensamt. Ju allvarligare gärningar, desto färre krävs.']],s:'NJA 2003 s. 144'},
{t:'straff',n:1,q:'Vilken straffskala har grov kvinnofridskränkning?',a:[
 ['Fängelse i lägst ett och högst sex år, samma som för grov fridskränkning','Andra stycket hänvisar till samma straff.'],
 ['Fängelse i lägst två och högst åtta år','Straffskalan är densamma som för grov fridskränkning, ett till sex år.'],
 ['Fängelse i högst fyra år','Det är straffskalan för olaga förföljelse.'],
 ['Fängelse i lägst nio månader och högst sex år','Det var den tidigare straffskalan. Minimistraffet är numera ett år.']],s:'BrB 4:4 a'}]);
farre['v03-grov-kvinnofridskrankning']='Tre typexempel, varav två ur lästa HD-avgöranden. Fler säkra fall utan bedömningsinslag finns inte bland de lästa källorna.';

ny('v03-olaga-forfoljelse',[
{t:'typ',k:'p',n:2,q:'En man har kontaktförbud mot en kvinna. Under drygt en månad uppehåller han sig i stort sett dagligen i närheten av hennes bostad och den lokal där hon arbetar, i strid mot förbudet. Han har tidigare dömts för liknande gärningar mot henne. Varje enskild överträdelse är förhållandevis lindrig. Hur ska gärningarna bedömas?',a:[
 [K4.ofo,'HD fann att var och en av gärningarna var ett led i en upprepad kränkning av kvinnans integritet och dömde för olaga förföljelse.'],
 ['Enbart flera fall av överträdelse av kontaktförbud','När gärningarna är led i en upprepad kränkning av integriteten döms i stället för olaga förföljelse.'],
 [K4.gfk,'Det brottet kräver bland annat att gärningarna är ägnade att allvarligt skada självkänslan och att personerna är närstående. HD dömde för olaga förföljelse.'],
 [K4.ofr,'Ofredande kan ingå i en olaga förföljelse, men här dömdes för det samlade brottet.']],s:'NJA 2013 s. 1227'},
{t:'typ',k:'e',n:1,q:'En man har blivit avvisad av en kollega som han aldrig har haft något förhållande med. Under fyra månader skickar han hundratals sms till henne på nätterna, ställer sig flera gånger i hennes trädgård och tittar in genom fönstren, repar hennes bil och lägger vid två tillfällen ut nakenbilder på henne i en öppen grupp på nätet. Vilket brott?',a:[
 [K4.ofo,'Han förföljer henne genom gärningar som räknas upp i 4 kap. 4 b §, bland annat ofredande, hemfridsbrott, skadegörelse och olaga integritetsintrång, och var och en är ett led i en upprepad kränkning av hennes integritet.'],
 [K4.gfk,'De är inte och har aldrig varit närstående.'],
 [K4.gkfk,'De har aldrig varit gifta eller sambor.'],
 [K4.psv,'Gärningarna är brott i sig som räknas upp i 4 kap. 4 b §, och de bildar tillsammans en olaga förföljelse.']],s:'BrB 4:4 b'},
{t:'grans',n:2,q:'Vilken skillnad finns mellan olaga förföljelse och grov fridskränkning när det gäller vem brottet kan riktas mot?',a:[
 ['Olaga förföljelse kräver inte att personerna är eller har varit närstående','4 kap. 4 b § gäller den som förföljer ”en person”. Grov fridskränkning kräver en närstående eller tidigare närstående.'],
 ['Olaga förföljelse kan bara begås mot en tidigare partner','Något sådant krav finns inte.'],
 ['Det finns ingen skillnad','Grov fridskränkning kräver närstående, olaga förföljelse gör det inte.'],
 ['Olaga förföljelse kan bara begås mot offentliga personer','Brottet kan begås mot vem som helst.']],s:'BrB 4:4 b'},
{t:'grans',n:3,q:'Krävs det för olaga förföljelse att gärningarna är ägnade att allvarligt skada personens självkänsla?',a:[
 ['Nej, det räcker att var och en av gärningarna har utgjort led i en upprepad kränkning av personens integritet','Kravet på självkänslan finns i 4 a § men inte i 4 b §.'],
 ['Ja, på samma sätt som vid grov fridskränkning','Det kravet finns inte i 4 kap. 4 b §.'],
 ['Ja, och skadan måste dessutom vara styrkt med läkarintyg','Något sådant krav finns inte.'],
 ['Nej, det räcker med en enda gärning om den är allvarlig','Kränkningen ska vara upprepad. Var och en av gärningarna ska ha utgjort led i en upprepad kränkning av personens integritet.']],s:'BrB 4:4 b'},
{t:'straff',n:1,q:'Vilken straffskala har olaga förföljelse?',a:[
 ['Fängelse i högst fyra år','Det framgår av 4 kap. 4 b §.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grov fridskränkning.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.'],
 ['Böter eller fängelse i högst ett år','Det är straffskalan för till exempel ofredande.']],s:'BrB 4:4 b'}]);
farre['v03-olaga-forfoljelse']='Ett läst HD-avgörande och ett eget exempel där flera uppräknade brott tydligt upprepas mot samma person.';

ny('v15-family-aktenskapstvang',[
{t:'typ',k:'e',n:1,q:'En pappa säger till sin 20-åriga dotter att han kommer att döda henne om hon inte gifter sig med en släkting som familjen har valt. Av rädsla skriver hon under vid en vigsel hos en svensk myndighet, och äktenskapet är giltigt. Vilket brott begår pappan?',a:[
 [K4.akt,'Han förmår henne genom olaga tvång att ingå ett äktenskap som är giltigt. Det är äktenskapstvång enligt 4 kap. 4 c §.'],
 [K4.otv,'När tvånget leder till att någon ingår äktenskap tillämpas den särskilda bestämmelsen om äktenskapstvång.'],
 [K4.bab,'Barnäktenskapsbrott gäller när den som gifts bort är under arton år.'],
 [K4.oho,'Hon tvingas dessutom att ingå äktenskap, och då är det äktenskapstvång.']],s:'BrB 4:4 c'},
{t:'typ',k:'e',n:2,q:'En 19-årig kvinna får av sina föräldrar veta att hon blir slagen om hon inte ”gifter sig” med en man vid en religiös ceremoni. Ceremonin saknar rättslig verkan, men inom gruppen betraktas de därefter som makar med skyldigheter mot varandra, och gruppens regler bestämmer hur förbindelsen kan upplösas. Hon går med på ceremonin av rädsla. Vilket brott?',a:[
 [K4.akt,'Bestämmelsen gäller också den som förmår någon att ingå en äktenskapsliknande förbindelse enligt regler som gäller inom en grupp, om parterna betraktas som makar och reglerna omfattar upplösning.'],
 ['Inget brott, ceremonin är inte juridiskt giltig','Andra stycket i 4 kap. 4 c § omfattar just äktenskapsliknande förbindelser som inte är giltiga äktenskap.'],
 [K4.otv,'När tvånget gäller att ingå en sådan förbindelse tillämpas bestämmelsen om äktenskapstvång.'],
 [K4.hed,'Hedersförtryck kräver upprepade brottsliga gärningar med hedersmotiv. Här är det en gärning som träffas av äktenskapstvång.']],s:'BrB 4:4 c'},
{t:'grans',n:2,q:'Vilka medel anges i bestämmelsen om äktenskapstvång?',a:[
 ['Olaga tvång, utnyttjande av utsatt belägenhet eller vilseledande om att ett äktenskap ingås eller om förutsättningarna för dess upplösning','Det framgår av 4 kap. 4 c § första stycket.'],
 ['Bara våld eller hot om våld mot personen eller en närstående','Också utnyttjande av utsatt belägenhet och vilseledande omfattas.'],
 ['Varje slags påtryckning, till exempel ihärdig övertalning från släkten','Bestämmelsen kräver olaga tvång, utnyttjande av utsatt belägenhet eller vilseledande.'],
 ['Olaga tvång eller betalning av ersättning till personens familj','Betalning är inget medel i bestämmelsen. Den anger olaga tvång, utnyttjande av utsatt belägenhet och vilseledande.']],s:'BrB 4:4 c'},
{t:'straff',n:1,q:'Vilken straffskala har äktenskapstvång?',a:[
 ['Fängelse i lägst sex månader och högst sex år','Det framgår av 4 kap. 4 c § i dess nuvarande lydelse.'],
 ['Fängelse i högst fyra år','Det var den tidigare straffskalan och är i dag straffskalan för äktenskapsresebrott.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för olaga tvång.'],
 ['Fängelse i lägst ett och högst sex år','Minimistraffet är sex månader.']],s:'BrB 4:4 c'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid äktenskapstvång?',a:[
 ['Försök, förberedelse och stämpling, och dessutom underlåtenhet att avslöja eller förhindra brottet','Det framgår av 4 kap. 10 § första meningen.'],
 ['Försök och förberedelse, men inte stämpling','Också stämpling och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Också underlåtenhet att avslöja eller förhindra brottet är straffbar.'],
 ['Bara försök, eftersom övriga förstadier inte är straffbara vid det här brottet','Försök, förberedelse och stämpling är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.']],s:'BrB 4:10'}]);
farre['v15-family-aktenskapstvang']='Ingen läst praxis. Två egna exempel där tvånget och förbindelsen anges uttryckligen enligt lagtexten.';

ny('v15-family-barnaktenskapsbrott',[
{t:'typ',k:'e',n:1,q:'Två föräldrar ordnar en religiös vigselceremoni mellan sin 16-åriga dotter och en 24-årig man. Dottern vill själv, och ingen har pressat eller lurat henne. Inom gruppen betraktas de efter ceremonin som makar med skyldigheter mot varandra, och gruppens regler bestämmer hur förbindelsen kan upplösas. Vilket brott begår föräldrarna?',a:[
 [K4.bab,'Den som förmår eller tillåter en person under arton år att ingå ett äktenskap eller en sådan äktenskapsliknande förbindelse döms för barnäktenskapsbrott, även utan tvång.'],
 ['Inget brott, dottern ville själv','Vid personer under arton år krävs inget tvång eller vilseledande. Det räcker att föräldrarna förmår eller tillåter det.'],
 [K4.akt,'Äktenskapstvång förutsätter olaga tvång, utnyttjande av utsatt belägenhet eller vilseledande. När personen är under arton år döms för barnäktenskapsbrott.'],
 [K4.arbb,'Det brottet gäller resor till en annan stat i syfte att barnet ska giftas bort där.']],s:'BrB 4:4 c'},
{t:'typ',k:'e',n:2,q:'En farbror säger till sin 17-åriga brorsdotter att han kommer att slå henne sönder och samman om hon inte gifter sig med hans affärsbekant. Hon ingår av rädsla ett äktenskap som är giltigt i det land där det ingås. Vilket brott begår farbrodern?',a:[
 [K4.bab,'En gärning som annars vore äktenskapstvång döms som barnäktenskapsbrott när den begås mot en person som inte har fyllt arton år.'],
 [K4.akt,'När gärningen begås mot en person under arton år är brottsbeteckningen barnäktenskapsbrott.'],
 [K4.otv,'När tvånget gäller att ingå äktenskap tillämpas 4 kap. 4 c §.'],
 [K4.mha,'Människohandel kräver en handelsåtgärd i syfte att personen ska exploateras. Bestämmelsen i 4 c § gäller ”i annat fall”.']],s:'BrB 4:4 c'},
{t:'vem',n:3,q:'En man låter sin dotter ingå äktenskap utomlands. Han trodde att hon hade fyllt arton år men borde ha förstått att hon var sjutton. Kan han dömas för barnäktenskapsbrott?',a:[
 ['Ja, det räcker att han var oaktsam i fråga om att hon inte hade fyllt arton år','Det framgår av 4 kap. 4 c § tredje stycket sista meningen.'],
 ['Nej, det krävs uppsåt till åldern','För åldern räcker oaktsamhet.'],
 ['Nej, brottet gäller bara barn under femton år','Gränsen är arton år.'],
 ['Ja, ansvaret är strikt oavsett vad han kunde förstå','Det krävs åtminstone oaktsamhet i fråga om åldern.']],s:'BrB 4:4 c'},
{t:'straff',n:1,q:'Vilken straffskala har barnäktenskapsbrott?',a:[
 ['Fängelse i lägst sex månader och högst sex år','Det framgår av 4 kap. 4 c § tredje stycket i dess nuvarande lydelse.'],
 ['Fängelse i högst fyra år','Det var den tidigare straffskalan.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.'],
 ['Fängelse i lägst två och högst tio år','Straffskalan är sex månader till sex år.']],s:'BrB 4:4 c'}]);
farre['v15-family-barnaktenskapsbrott']='Ingen läst praxis. Två egna exempel som följer direkt av lagtextens två led.';

ny('v15-family-aktenskapsresebrott',[
{t:'typ',k:'e',n:2,q:'En mamma säger till sin 21-åriga dotter att mormor är döende och att de måste resa till släkten utomlands. Det är inte sant. Avsikten är att dottern där ska tvingas att gifta sig. Dottern, som bor i Sverige, följer med på resan. Vilket brott har mamman begått när de har rest?',a:[
 [K4.arb,'Hon har genom vilseledande förmått dottern att resa till en annan stat än den där hon bor, i syfte att dottern där ska utsättas för äktenskapstvång.'],
 [K4.akt,'Något äktenskap har ännu inte ingåtts. Resan i det syftet är ett eget brott.'],
 ['Inget brott förrän ett äktenskap har ingåtts','Äktenskapsresebrottet är fullbordat genom att personen förmås att resa i det syftet.'],
 [K4.mha,'Bestämmelsen gäller ”i annat fall” än människohandel, och syftet här är ett tvångsäktenskap, inte exploatering.']],s:'BrB 4:4 d'},
{t:'grans',n:2,q:'Vad är det som ska ha hänt för att äktenskapsresebrottet ska vara fullbordat?',a:[
 ['Personen ska ha förmåtts att resa till en annan stat än den där han eller hon bor, i syfte att utsättas för äktenskapstvång där','Det framgår av 4 kap. 4 d §. Något äktenskap behöver inte ha ingåtts.'],
 ['Ett äktenskap eller en äktenskapsliknande förbindelse ska ha ingåtts utomlands','Det krävs inte. Det räcker att personen har förmåtts att resa till en annan stat i det syftet.'],
 ['Resan ska ha bokats och betalats, även om den aldrig blir av','Det räcker inte. Personen ska ha förmåtts att resa till en annan stat.'],
 ['Personen ska ha hållits kvar utomlands mot sin vilja','Det krävs inte. Det räcker att personen har förmåtts att resa till en annan stat i det syftet.']],s:'BrB 4:4 d'},
{t:'straff',n:1,q:'Vilken straffskala har äktenskapsresebrott?',a:[
 ['Fängelse i högst fyra år','Det framgår av 4 kap. 4 d § första stycket.'],
 ['Fängelse i lägst sex månader och högst sex år','Det är straffskalan för äktenskapstvång.'],
 ['Fängelse i högst två år','Det var den tidigare straffskalan för det som då hette vilseledande till äktenskapsresa.'],
 ['Böter eller fängelse i högst ett år','Böter ingår inte i straffskalan.']],s:'BrB 4:4 d'},
{t:'stadie',n:2,q:'Är försök till äktenskapsresebrott straffbart?',a:[
 ['Ja, försök är straffbart, men inte förberedelse eller stämpling','4 kap. 10 § nämner bara försök för äktenskapsresebrott.'],
 ['Ja, och också förberedelse och stämpling','Bara försök är straffbart.'],
 ['Nej, bara det fullbordade brottet är straffbart','Försök är straffbart.'],
 ['Ja, men bara när offret är under arton år','Någon sådan begränsning finns inte. Försök är straffbart.']],s:'BrB 4:10'}]);
farre['v15-family-aktenskapsresebrott']='Ingen läst praxis. Ett eget exempel som följer lagtextens rekvisit.';

ny('v15-family-aktenskapsresebrott-mot-barn',[
{t:'typ',k:'e',n:2,q:'Två föräldrar som bor i Sverige låter sin 15-åriga dotter resa med en släkting till ett annat land. De vet att syftet med resan är att hon där ska giftas bort. Ingen har lurat eller pressat dottern. Vilket brott begår föräldrarna?',a:[
 [K4.arbb,'Den som förmår eller tillåter en person under arton år att resa till en annan stat i syfte att barnet där ska utsättas för barnäktenskapsbrott döms för äktenskapsresebrott mot barn.'],
 ['Inget brott, ingen har lurat eller pressat henne','När barnet är under arton år räcker det att föräldrarna tillåter resan i det syftet.'],
 [K4.bab,'Något äktenskap har ännu inte ingåtts. Resan i det syftet är ett eget brott.'],
 [K4.arb,'När gärningen gäller en person under arton år är brottsbeteckningen äktenskapsresebrott mot barn.']],s:'BrB 4:4 d'},
{t:'vem',n:3,q:'Räcker oaktsamhet i fråga om barnets ålder för ansvar för äktenskapsresebrott mot barn?',a:[
 ['Ja, det räcker att gärningsmannen var oaktsam i fråga om åldern','Det framgår av 4 kap. 4 d § andra stycket sista meningen.'],
 ['Nej, det krävs uppsåt till att personen är under arton år','För åldern räcker oaktsamhet.'],
 ['Nej, åldern behöver varken täckas av uppsåt eller oaktsamhet','Åldern är ett rekvisit, och det räcker med oaktsamhet i fråga om att personen inte hade fyllt arton år.'],
 ['Ja, men bara om barnet är under femton år','Gränsen är arton år.']],s:'BrB 4:4 d'},
{t:'straff',n:1,q:'Vilken straffskala har äktenskapsresebrott mot barn?',a:[
 ['Fängelse i högst fyra år','Det framgår av 4 kap. 4 d § andra stycket.'],
 ['Fängelse i lägst sex månader och högst sex år','Det är straffskalan för barnäktenskapsbrott.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.'],
 ['Fängelse i lägst ett och högst sex år','Straffskalan är fängelse i högst fyra år.']],s:'BrB 4:4 d'}]);
farre['v15-family-aktenskapsresebrott-mot-barn']='Ingen läst praxis. Ett eget exempel som följer lagtextens rekvisit.';

ny('v15-hedersfortryck',[
{t:'typ',k:'e',n:1,q:'En 17-årig flicka har börjat träffa en pojke. Under ett år slår hennes pappa och bror henne vid fyra tillfällen, låser in henne i hennes rum över en helg och säger flera gånger att de ska döda henne. Varje gång säger de att hon drar skam över familjen och att familjens anseende måste återställas. Vilket brott?',a:[
 [K4.hed,'De begår upprepade brottsliga gärningar enligt 3 och 4 kap. mot henne, ett motiv är att återupprätta familjens heder, och gärningarna är ägnade att allvarligt skada hennes självkänsla.'],
 [K4.gfk,'Rekvisiten för grov fridskränkning kan också vara uppfyllda, men enligt förarbetena bör hedersförtryck ha företräde eftersom det är mer specialiserat.'],
 [K4.gkfk,'Det brottet gäller en man mot hans nuvarande eller tidigare hustru eller sambo.'],
 [K4.ofo,'Olaga förföljelse har lägre straff och kräver inget hedersmotiv. Här är rekvisiten för hedersförtryck uppfyllda.']],s:'BrB 4:4 e'},
{t:'vem',n:2,q:'Måste gärningsmannen och offret vara närstående för att det ska vara hedersförtryck?',a:[
 ['Nej, bestämmelsen gäller gärningar mot ”en person”','Något närståendeförhållande krävs inte. Det skiljer hedersförtryck från grov fridskränkning. Också till exempel avlägsna släktingar eller andra i gruppen kan dömas.'],
 ['Ja, på samma sätt som vid grov fridskränkning','Något krav på närstående finns inte i 4 kap. 4 e §.'],
 ['Ja, de måste bo eller ha bott tillsammans','Något sådant krav finns inte.'],
 ['Ja, de måste tillhöra samma familj eller släkt','Något närståendeförhållande krävs inte. Bestämmelsen gäller gärningar mot ”en person”.']],s:'BrB 4:4 e'},
{t:'grans',n:2,q:'Vilket motiv krävs för hedersförtryck?',a:[
 ['Att ett motiv har varit att bevara eller återupprätta en persons eller familjs, släkts eller annan liknande grupps heder','Det framgår av 4 kap. 4 e §. Det räcker att det är ett av motiven.'],
 ['Att det enda eller helt dominerande motivet har varit att bevara heder','Det räcker att ett motiv har varit att bevara eller återupprätta heder.'],
 ['Att motivet har varit att följa religiösa eller kulturella regler','Motivet ska avse en persons, familjs, släkts eller annan liknande grupps heder.'],
 ['Inget särskilt motiv, bara att gärningarna har upprepats mot samma person','Hedersmotivet är ett rekvisit i bestämmelsen.']],s:'BrB 4:4 e'},
{t:'grans',n:3,q:'Hur förhåller sig hedersförtryck till grov fridskränkning när rekvisiten för båda är uppfyllda?',a:[
 ['Hedersförtryck bör ha företräde eftersom det är mer specialiserat','Det uttalas i förarbetena, även om bedömningen ytterst görs av domstolen i det enskilda fallet.'],
 ['Grov fridskränkning bör ha företräde eftersom det är det äldre brottet','Hedersförtryck bör ha företräde eftersom det är mer specialiserat.'],
 ['Det döms för båda brotten i konkurrens','Hedersförtryck bör ha företräde eftersom det är mer specialiserat.'],
 ['Åklagaren väljer fritt vilket av brotten som åtalas','Hedersförtryck bör ha företräde eftersom det är mer specialiserat.']],s:'prop. 2021/22:138 s. 40'},
{t:'straff',n:1,q:'Vilken straffskala har hedersförtryck?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 4 kap. 4 e §.'],
 ['Fängelse i högst fyra år','Det är straffskalan för olaga förföljelse.'],
 ['Fängelse i lägst två och högst åtta år','Straffskalan är ett till sex år.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.']],s:'BrB 4:4 e'}]);
farre['v15-hedersfortryck']='Brottet infördes 2022 och saknar läst praxis. Ett eget exempel där hedersmotivet och de upprepade brotten anges uttryckligen.';

ny('v03-olaga-tvang',[
{t:'typ',k:'p',n:2,q:'En grupp poliser i en polisbuss tar utan laglig grund med sig en man från Stockholms centrum, håller honom kvar i bussen med våld och kör honom till Skeppsholmen, där han släpps av. Hur ska gärningen för föraren och för en polis som satt med utan att ingripa bedömas?',a:[
 [K4.otv,'HD dömde båda för olaga tvång. Också den som inte var förman var skyldig att ingripa mot en uppenbart lagstridig åtgärd och blev annars medansvarig.'],
 ['Bara befälet kunde dömas','HD fann att var och en i gruppen har ett visst ansvar för vad som händer och dömde också den som inte hade befälsställning.'],
 ['Inget brott, poliser får förflytta personer','Det fanns ingen laglig grund för åtgärden.'],
 [K4.mro,'Det fanns inget uppsåt att skada mannen, tvinga honom till tjänst eller öva utpressning.']],s:'NJA 1987 s. 655'},
{t:'typ',k:'e',n:1,q:'En man har filmat sin granne med mobilen. Grannen tar tag i hans arm och vrider den bakåt tills mannen raderar filmen. Vilket brott begår grannen?',a:[
 [K4.otv,'Han tvingar med våld mannen att göra något, nämligen att radera filmen.'],
 [K4.ofr,'Ofredande gäller att antasta eller störa. Här används våld för att tvinga fram en viss handling.'],
 ['@v03-sjalvtakt','Självtäkt gäller den som olovligen tar tillbaka egendom eller rubbar någons besittning för att själv ta sig rätt.'],
 [K4.oho,'Han uttalar inget om framtida brott. Han använder våld för att tvinga fram en handling.']],s:'BrB 4:4'},
{t:'typ',k:'e',n:1,q:'En kvinna filmar en man med sin mobil när han sparkar på en cykel. Mannen går fram till henne och säger att han slår sönder hennes ansikte om hon inte genast raderar filmen. Hon raderar den av rädsla, och han går därifrån. Vilket brott?',a:[
 [K4.otv,'Han tvingar henne genom att uttala att han ska begå en brottslig gärning mot henne att göra något, nämligen radera filmen.'],
 [K4.oho,'Uttalandet användes för att tvinga fram en handling, och hon gjorde som han sa. Då är det olaga tvång.'],
 [K4.ofb,'Hon fördes inte bort och spärrades inte in. Hon tvingades till en viss handling.'],
 [K4.ofr,'Ofredande täcker inte att någon tvingas att göra något genom ett besked om våld.']],s:'BrB 4:4'},
{t:'grans',n:2,q:'Vad skiljer olaga tvång från olaga hot?',a:[
 ['Vid olaga tvång ska hotet eller våldet ha lett till att den utsatte gör, tål eller underlåter något','Olaga hot kräver ingen sådan effekt. Där räcker det att hotet är ägnat att framkalla allvarlig rädsla.'],
 ['Olaga tvång kräver våld, olaga hot bara ord','Också hot kan vara medlet vid olaga tvång. Skillnaden är att den utsatte tvingas göra, tåla eller underlåta något.'],
 ['Olaga hot kräver att den hotade faktiskt blir skadad, olaga tvång gör det inte','Olaga hot kräver ingen skada. Skillnaden är att den utsatte vid olaga tvång tvingas göra, tåla eller underlåta något.'],
 ['Olaga tvång är den grova formen av olaga hot','Det är två olika brott. Vid olaga tvång tvingas den utsatte göra, tåla eller underlåta något.']],s:'BrB 4:4 och 4:5'},
{t:'grans',n:3,q:'En person tvingar någon att göra något genom att säga att han annars anmäler honom för ett brott. När är det olaga tvång?',a:[
 ['När tvånget är otillbörligt','Det framgår av 4 kap. 4 § första stycket andra meningen, som också gäller besked om att lämna menligt meddelande om någon.'],
 ['Alltid','Det krävs att tvånget är otillbörligt.'],
 ['Aldrig, det är tillåtet att anmäla brott','Att använda en anmälan som påtryckning kan vara olaga tvång när det är otillbörligt.'],
 ['Bara om anmälan är falsk','Lagtexten kräver inte att anmälan är falsk, utan att tvånget är otillbörligt.']],s:'BrB 4:4'},
{t:'grans',n:3,q:'En man säger till en bilförare att han sparkar honom om han inte lämnar bilen. Föraren kliver ur, och mannen kör i väg med bilen för att använda den en stund, utan tanke på att behålla den. De två hade umgåtts före händelsen. Hur ska gärningen bedömas?',a:[
 ['Olaga tvång och tillgrepp av fortskaffningsmedel','Inget av brotten var grovt. Hovrätten fann att tvånget var av förhållandevis mindre allvarlig karaktär.'],
 ['@ran','Hovrätten dömde inte för rån. Tvånget var av förhållandevis mindre allvarlig karaktär, och det som togs var ett fordon som brukades.'],
 ['@v03-grovt-olaga-tvang','Hovrätten fann att tvånget inte var grovt.'],
 ['Enbart olaga hot','Föraren tvingades lämna bilen, och fordonet togs. Hovrätten dömde för olaga tvång och tillgrepp av fortskaffningsmedel.']],s:'RH 1999:4'},
{t:'atal',n:3,q:'När gäller särskilda åtalsregler för olaga tvång?',a:[
 ['När tvånget utövas genom hot att åtala eller ange någon för brott eller att lämna menligt meddelande om någon','Då får åklagare väcka åtal bara om målsäganden anger brottet eller om åtal är påkallat från allmän synpunkt.'],
 ['När den utsatte är närstående till gärningsmannen','Åtalsregeln gäller när tvånget utövas genom hot att åtala eller ange någon för brott eller att lämna menligt meddelande om någon.'],
 ['När tvånget inte har lett till någon ekonomisk skada','Åtalsregeln gäller när tvånget utövas genom hot att åtala eller ange någon för brott eller att lämna menligt meddelande om någon.'],
 ['När den utsatte har fyllt arton år och inte själv anmäler brottet','Åtalsregeln gäller när tvånget utövas genom hot att åtala eller ange någon för brott eller att lämna menligt meddelande om någon.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har olaga tvång av normalgraden?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 4 § första stycket.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt olaga tvång.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är två år.'],
 ['Fängelse i högst fyra år','Böter ingår i straffskalan, och maximum är två år.']],s:'BrB 4:4'}]);
farre['v03-olaga-tvang']='Tre typexempel: ett läst HD-avgörande och två egna där tvånget och effekten anges uttryckligen. Övriga lästa avgöranden används som gränsfrågor.';

ny('v03-grovt-olaga-tvang',[
{t:'typ',k:'e',n:2,q:'Två maskerade män tränger in hos en man på natten. En av dem trycker en laddad pistol mot hans tinning och säger att han blir skjuten om han inte klär av sig och går ut naken på gatan, vilket han gör. Hur ska gärningen mot mannen rubriceras?',a:[
 [K4.gotv,'Han tvingas att göra något genom ett hot som påtagligt har förstärkts med hjälp av vapen, och gärningen är hänsynslös. Det är omständigheter som särskilt ska beaktas enligt 4 kap. 4 § andra stycket.'],
 [K4.otv,'Hotet förstärktes påtagligt med en laddad pistol mot huvudet, vilket särskilt ska beaktas och här gör brottet grovt.'],
 [K4.goho,'Mannen tvingades dessutom att göra något. Då är det olaga tvång.'],
 ['@ran','Inget togs från mannen. Rån kräver att någon stjäl eller tvingar fram en förmögenhetsöverföring.']],s:'BrB 4:4'},
{t:'straff',n:1,q:'Vilken straffskala har grovt olaga tvång?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 4 kap. 4 § andra stycket.'],
 ['Fängelse i lägst sex månader och högst sex år','Det var den tidigare straffskalan. Minimistraffet är numera ett år.'],
 ['Fängelse i lägst ett och högst fyra år','Det är straffskalan för grovt olaga hot.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för normalgraden.']],s:'BrB 4:4'},
{t:'stadie',n:2,q:'Är försök till olaga tvång straffbart?',a:[
 ['Bara när brottet skulle vara grovt, och då också förberedelse och stämpling','4 kap. 10 § nämner grovt olaga tvång men inte olaga tvång av normalgraden.'],
 ['Ja, vid alla grader av brottet, men förberedelse och stämpling är aldrig straffbara','Försök är straffbart bara när brottet skulle vara grovt, och då är också förberedelse och stämpling straffbara.'],
 ['Nej, varken vid brott av normalgraden eller vid grovt brott','Försök är straffbart när brottet skulle vara grovt, och då är också förberedelse och stämpling straffbara.'],
 ['Bara när brottet skulle vara grovt, och då bara försök','Vid grovt brott är också förberedelse och stämpling straffbara.']],s:'BrB 4:10'}]);
farre['v03-grovt-olaga-tvang']='Kvalifikationsgrunderna och minimistraffet är från 2023. Äldre praxis om gränsen används inte som typexempel. Ett eget exempel direkt på lagtextens kvalifikationsgrund.';

ny('v15-oskuldskontroll',[
{t:'typ',k:'f',n:1,q:'En läkare på en privat klinik undersöker en 19-årig kvinnas underliv. Det är hennes föräldrar som har bokat tiden, och läkarens avsikt är att bedöma om hon har haft samlag. Kvinnan har själv gått med på undersökningen. Vilket brott begår läkaren?',a:[
 [K4.osk,'Han undersöker någon annans kvinnliga könsorgan i syfte att bedöma om personen har haft vaginalt samlag. Enligt förarbetena saknar samtycke betydelse.'],
 ['Inget brott, hon samtyckte','Förarbetena anger uttryckligen att det saknar betydelse om den undersökta har samtyckt.'],
 [K4.isk,'Det brottet gäller den som intygar något om saken. Själva undersökningen är oskuldskontroll.'],
 ['@v03-sexuellt-ofredande','Undersökningen görs inte i sexuellt syfte utan för att bedöma om hon har haft samlag, och det är särskilt straffbelagt som oskuldskontroll.']],s:'prop. 2024/25:189 s. 65–66, BrB 4:4 f'},
{t:'typ',k:'f',n:2,q:'En kvinna ber sin 18-åriga systerdotter att lägga sig på en säng och börjar inspektera hennes könsorgan för att bedöma om det syns att hon har haft samlag. Systerdottern reser sig och går innan kvinnan har hunnit bilda sig någon uppfattning. Vilket brott?',a:[
 [K4.osk,'Brottet är enligt förarbetena fullbordat när undersökningen påbörjas i det syftet. Någon bedömning behöver inte ha hunnit göras.'],
 ['Försök till oskuldskontroll','Brottet är fullbordat redan när undersökningen påbörjas.'],
 ['Inget brott, kvinnan är inte läkare','Bestämmelsen gäller alla, inte bara vårdpersonal.'],
 [K4.isk,'Hon har inte intygat något. Hon har påbörjat en undersökning.']],s:'prop. 2024/25:189 s. 66, BrB 4:4 f'},
{t:'grans',n:2,q:'En gynekolog undersöker en ung kvinna som är orolig för om hennes underliv ser normalt ut. Är det oskuldskontroll?',a:[
 ['Nej, undersökningen görs inte i syfte att bedöma om hon har haft samlag','Förarbetena nämner gynekologiska undersökningar vid allmän oro för underlivets anatomi som exempel på det som faller utanför.'],
 ['Ja, alla undersökningar av unga kvinnors underliv omfattas','Det avgörande är syftet med undersökningen.'],
 ['Ja, om hon är under tjugo år','Någon åldersgräns finns inte. Syftet avgör.'],
 ['Nej, eftersom läkare aldrig kan begå brottet','Också läkare kan dömas om syftet är att bedöma om någon har haft samlag.']],s:'prop. 2024/25:189 s. 66'},
{t:'vem',n:3,q:'Vilket uppsåt krävs i fråga om syftet med undersökningen vid oskuldskontroll?',a:[
 ['Avsikt: gärningspersonens avsikt ska ha varit att bedöma om personen har haft eller framstår som att ha haft samlag','Förarbetena anger att insiktsuppsåt eller likgiltighetsuppsåt inte räcker i den delen.'],
 ['Likgiltighetsuppsåt: det räcker att gärningspersonen är likgiltig inför syftet','Det krävs avsikt att bedöma om personen har haft eller framstår som att ha haft samlag.'],
 ['Grov oaktsamhet: det räcker att gärningspersonen borde ha förstått syftet','Det krävs avsikt att bedöma om personen har haft eller framstår som att ha haft samlag.'],
 ['Inget särskilt uppsåt, eftersom undersökningen i sig är straffbar','Det krävs avsikt att bedöma om personen har haft eller framstår som att ha haft samlag.']],s:'prop. 2024/25:189 s. 66'},
{t:'straff',n:1,q:'Vilken straffskala har oskuldskontroll?',a:[
 ['Fängelse i högst ett år','Det framgår av 4 kap. 4 f §. Om gärningen är ringa utgör den inte brott.'],
 ['Böter eller fängelse i högst sex månader','Det är straffskalan för intygande av sexuell oskuld.'],
 ['Böter','Böter ingår inte i straffskalan.'],
 ['Fängelse i högst två år','Straffmaximum är ett år.']],s:'BrB 4:4 f'}]);
farre['v15-oskuldskontroll']='Brottet infördes den 1 december 2025 och saknar praxis. Två exempel direkt ur förarbetena.';

ny('v15-intygande-av-sexuell-oskuld',[
{t:'typ',k:'f',n:1,q:'En läkare skriver ett intyg till en ung kvinnas familj där det står att hon har ”intakt mödomshinna” och att hon därför inte har haft samlag. Kvinnan har själv bett om intyget. Vilket brott begår läkaren?',a:[
 [K4.isk,'Han intygar skriftligen, med hänvisning till könsorganets beskaffenhet, att någon annan inte har haft vaginalt samlag. Samtycke saknar enligt förarbetena betydelse.'],
 [K4.osk,'Det brottet gäller själva undersökningen. Att utfärda intyget är ett eget brott.'],
 ['Inget brott, hon bad själv om intyget','Förarbetena anger att samtycke saknar betydelse.'],
 ['@v03-brott-mot-tystnadsplikt','Hon har själv bett om att intyget lämnas ut. Det straffbara är själva intygandet.']],s:'prop. 2024/25:189 s. 67–68, BrB 4:4 g'},
{t:'grans',n:2,q:'En kvinna säger till en bekant familj: ”Jag vet att er dotter aldrig har haft samlag.” Hon hänvisar inte på något sätt till en undersökning eller till hur flickans könsorgan ser ut. Är det intygande av sexuell oskuld?',a:[
 ['Nej, uttalandet måste ha en koppling till könsorganets utseende eller tillstånd','Förarbetena anger att det faller utanför att bara uttala att någon har haft eller inte haft samlag.'],
 ['Ja, alla uttalanden om någons sexuella erfarenhet omfattas','Lagtexten kräver en hänvisning till det kvinnliga könsorganets beskaffenhet.'],
 ['Ja, om uttalandet är muntligt','Muntliga intyganden omfattas, men bara om de hänvisar till könsorganets beskaffenhet.'],
 ['Nej, eftersom bara läkare kan begå brottet','Bestämmelsen gäller alla.']],s:'prop. 2024/25:189 s. 68'},
{t:'grans',n:3,q:'Någon skickar vidare ett intyg om en kvinnas sexuella oskuld som en läkare har skrivit, utan att själv gå i god för innehållet. Har den personen intygat något i lagens mening?',a:[
 ['Nej, att bara vidarebefordra en uppgift från någon annan är inte att intyga','Enligt förarbetena krävs att avsändaren bestyrker eller ställer sig bakom uppgiften.'],
 ['Ja, alla som sprider intyget döms','Förarbetena anger att vidarebefordran inte är ett intygande.'],
 ['Ja, om mottagaren är en familjemedlem','Mottagaren saknar betydelse för vad som är ett intygande.'],
 ['Nej, eftersom bara skriftliga intyg omfattas','Också muntliga intyganden omfattas. Skälet är i stället att vidarebefordran inte är att intyga.']],s:'prop. 2024/25:189 s. 67'},
{t:'straff',n:1,q:'Vilken straffskala har intygande av sexuell oskuld?',a:[
 ['Böter eller fängelse i högst sex månader','Det framgår av 4 kap. 4 g §. Om gärningen är ringa utgör den inte brott.'],
 ['Fängelse i högst ett år','Det är straffskalan för oskuldskontroll.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst sex månader.'],
 ['Böter eller fängelse i högst två år','Straffmaximum är sex månader.']],s:'BrB 4:4 g'}]);
farre['v15-intygande-av-sexuell-oskuld']='Brottet infördes den 1 december 2025 och saknar praxis. Ett exempel direkt ur förarbetena.';

// ---------- Brottsbalken 4 kap. (del 3: 5–9 c §§) ----------
ny('v03-olaga-hot',[
{t:'typ',k:'p',n:2,q:'En 16-åring lägger ut en text i sociala medier där det står att det ska ske en skjutning på en namngiven gymnasieskola en viss dag i samma vecka. Texten riktar sig mot ”alla” på skolan, omkring 2 500 elever och anställda, och den sprids snabbt bland dem. Hur ska gärningen bedömas?',a:[
 [K4.oho,'HD fann att kretsen var avgränsad och bestod av enskilda personer, och att meddelandet var ägnat att framkalla allvarlig rädsla hos dem. Han dömdes för olaga hot.'],
 ['Inget olaga hot, eftersom meddelandet inte riktades mot någon bestämd person','HD fann att alla på en viss skola är en avgränsad krets av enskilda personer, inte en anonym allmänhet.'],
 [K4.goho,'HD dömde för brott av normalgraden.'],
 ['@v03-uppvigling','Han uppmanade inte andra att begå brott. Meddelandet var riktat mot dem som fanns på skolan.']],s:'NJA 2020 s. 510'},
{t:'typ',k:'p',n:2,q:'En man uttalar att han ska skada en person och går samtidigt mot honom med en påslagen vinkelslip som han håller i ansiktshöjd. Han gör inget utfall med verktyget, avståndet är hela tiden flera meter och den andre kan dra sig undan. Hur ska gärningen bedömas?',a:[
 [K4.oho,'HD dömde för olaga hot av normalgraden. Vinkelslipen var visserligen att se som ett vapen, men situationen var inte så akut eller överhängande att hotet påtagligt hade förstärkts med hjälp av vapen, och brottet var inte heller annars grovt.'],
 [K4.goho,'HD fann att kvalifikationsgrunden om vapen inte var uppfylld och att brottet inte heller vid en helhetsbedömning var grovt.'],
 ['Inget brott, eftersom den utsatte hade erfarenhet som polis och inte blev rädd','HD uttalade att den utsattes vana vid sådana situationer inte påverkar bedömningen av om uttalandet var ägnat att framkalla allvarlig rädsla.'],
 ['Försök till grov misshandel','Åtalet gällde uttalandet och agerandet med vinkelslipen, och HD dömde för olaga hot.']],s:'NJA 2024 s. 335'},
{t:'typ',k:'p',n:3,q:'Under ett gräl säger en kvinna till en annan kvinnas pappa att hon har fyra personer som kan göra illa dottern när hon går på gatan. De två är ensamma i rummet. Pappan berättar det för dottern, som blir rädd. Hur ska gärningen bedömas?',a:[
 [K4.oho,'HD dömde för olaga hot. Det fanns typiskt sett en beaktansvärd risk för att uttalandet skulle föras vidare, det kom också till den andra kvinnans kännedom, och den som uttalade det var likgiltig inför det.'],
 ['Inget brott, uttalandet gjordes inte direkt till den som avsågs','HD fann att ansvar kan komma i fråga när uttalandet vidareförmedlas genom någon annan.'],
 ['Inget brott, eftersom det krävs avsikt att uttalandet ska nå fram','HD fann att likgiltighetsuppsåt räcker.'],
 [K4.ofr,'Uttalandet gällde en brottslig gärning och var ägnat att framkalla allvarlig rädsla. Då är det olaga hot.']],s:'NJA 2025 s. 530'},
{t:'typ',k:'e',n:1,q:'En man skickar ett sms till sin före detta sambo: ”Jag vet var du bor nu. Nästa gång vi ses slår jag ihjäl dig.” Han gör aldrig något mer. Vilket brott?',a:[
 [K4.oho,'Han uttalar att han ska begå en brottslig gärning på ett sätt som är ägnat att framkalla allvarlig rädsla för hennes säkerhet.'],
 ['Försök till mord','Han har inte påbörjat något utförande. Meddelandet i sig är olaga hot.'],
 [K4.ofr,'Ofredande gäller lindrigare fridsstörningar. Ett besked om att slå ihjäl någon är olaga hot.'],
 [K4.otv,'Han kräver inte att hon ska göra, tåla eller underlåta något.']],s:'BrB 4:5'},
{t:'grans',n:2,q:'En person ringer in ett meddelande om att något ska hända på skolorna i en stad. Åklagaren påstår att det riktats mot elever och personal på skolor i staden. Kan personen dömas för olaga hot?',a:[
 ['Nej, hotet riktas mot en obestämd krets och inte mot enskilda personer','Hovrätten ogillade åtalet för olaga hot. Personen dömdes i stället för falskt larm.'],
 ['Ja, för olaga hot mot var och en av eleverna','Hovrätten fann att kretsen var obestämd.'],
 ['Ja, för grovt olaga hot eftersom många berörs','Åtalet för olaga hot ogillades, eftersom hotet inte riktades mot enskilda personer.'],
 ['Nej, och gärningen är inte heller något annat brott','Olaga hot var det inte, men personen dömdes för falskt larm.']],s:'RH 2017:18'},
{t:'grans',n:3,q:'En rejält berusad man fäller till sin fru yttranden som enligt ordalagen är dödshot. Sådana yttranden har varit vanliga mellan dem utan att vara allvarligt menade, och hon är vid tillfället skyddad av andra personer och av en låst dörr. Hur ska gärningen bedömas?',a:[
 ['Inget brott','Yttrandena var inte ägnade att framkalla allvarlig fruktan. Hovrätten bedömde situationen i sin helhet och ogillade åtalet. En ledamot var skiljaktig.'],
 ['@v03-olaga-hot','Hovrättens majoritet fann att yttrandena under de omständigheterna inte var ägnade att framkalla allvarlig fruktan.'],
 ['@v03-grovt-olaga-hot','Yttrandena var inte ens ägnade att framkalla allvarlig fruktan, och åtalet ogillades.'],
 ['@ofredande','Åtalet gällde olaga hot och ogillades. Hovrätten dömde inte för något annat brott.']],s:'RH 2002:6'},
{t:'grans',n:2,q:'Måste den som hotas faktiskt ha blivit rädd för att det ska vara olaga hot?',a:[
 ['Nej, det räcker att hotet är ägnat att framkalla allvarlig rädsla','Lagtexten använder uttrycket ”ägnat att”. I NJA 2024 s. 335 saknade det betydelse att den utsatte hade lättare än andra att hantera situationen.'],
 ['Ja, verklig rädsla måste bevisas','Lagtexten kräver bara att hotet är ägnat att framkalla allvarlig rädsla.'],
 ['Ja, och rädslan måste ha lett till sjukskrivning','Något sådant krav finns inte.'],
 ['Nej, och hotet behöver inte ens ha kommit till den hotades kännedom','Hotet måste ha kommit till den hotades kännedom, se NJA 2025 s. 530.']],s:'NJA 2024 s. 335'},
{t:'ovrigt',n:3,q:'En man slår en kvinna och håller under samma händelse en kniv mot henne och säger att han ska döda henne. Kan han dömas för båda gärningarna?',a:[
 ['Ja, för både misshandel och olaga hot','I NJA 2008 s. 1010 dömde HD för båda brotten i brottskonkurrens. Hotet konsumerades inte av misshandeln.'],
 ['Nej, bara för misshandel, eftersom hotet ingår i den','HD dömde för båda brotten.'],
 ['Nej, bara för olaga hot, eftersom misshandeln ingår i det','HD dömde för båda brotten.'],
 ['Ja, men bara om gärningarna sker vid olika tillfällen','I HD:s fall skedde de vid samma tillfälle.']],s:'NJA 2008 s. 1010'},
{t:'straff',n:1,q:'Vilken straffskala har olaga hot av normalgraden?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 5 § första stycket.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är två år.'],
 ['Fängelse i lägst ett och högst fyra år','Det är straffskalan för grovt olaga hot.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.']],s:'BrB 4:5'}]);
farre['v03-olaga-hot']='Fyra typexempel, varav tre ur lästa HD-avgöranden. Övriga lästa avgöranden slutar i frikännande och används som gränsfrågor.';

ny('v03-grovt-olaga-hot',[
{t:'typ',k:'e',n:2,q:'En man ringer på hos sin granne. När grannen öppnar riktar mannen en laddad pistol mot hans ansikte på en halv meters avstånd och säger: ”Nästa gång du klagar skjuter jag dig.” Hur ska gärningen rubriceras?',a:[
 [K4.goho,'Hotet har påtagligt förstärkts med hjälp av vapen i en akut situation. Det ska särskilt beaktas enligt 4 kap. 5 § andra stycket.'],
 [K4.oho,'Ett laddat skjutvapen riktat mot ansiktet på nära håll förstärker hotet påtagligt, vilket särskilt ska beaktas och här gör brottet grovt.'],
 [K4.otv,'Uttalandet gäller framtiden och tvingar inte grannen att göra något i stunden.'],
 ['Försök till mord','Han har inte påbörjat något dödande. Han uttalar vad som ska hända nästa gång.']],s:'BrB 4:5'},
{t:'grans',n:3,q:'När är ett hot ”påtagligt förstärkt med hjälp av vapen”?',a:[
 ['När vapnet används så att hotet framstår som akut eller överhängande','I NJA 2024 s. 335 räckte det inte att gå mot den utsatte med en påslagen vinkelslip utan att göra något utfall.'],
 ['Så snart gärningsmannen har ett vapen på sig','Vapnet ska påtagligt förstärka hotet.'],
 ['Bara när vapnet är ett skjutvapen','Också andra föremål kan räknas som vapen, till exempel en vinkelslip.'],
 ['Bara när vapnet faktiskt har använts mot kroppen','Det krävs inte, men hotet ska framstå som akut eller överhängande.']],s:'NJA 2024 s. 335'},
{t:'straff',n:1,q:'Vilken straffskala har grovt olaga hot?',a:[
 ['Fängelse i lägst ett och högst fyra år','Det framgår av 4 kap. 5 § andra stycket.'],
 ['Fängelse i lägst nio månader och högst fyra år','Det var den tidigare straffskalan. Minimistraffet är numera ett år.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt olaga tvång.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för normalgraden.']],s:'BrB 4:5'},
{t:'stadie',n:2,q:'Är försök till olaga hot straffbart?',a:[
 ['Bara när brottet skulle vara grovt, och då också förberedelse och stämpling','4 kap. 10 § nämner grovt olaga hot men inte olaga hot av normalgraden.'],
 ['Ja, vid alla grader av brottet, men förberedelse och stämpling är aldrig straffbara','Försök är straffbart bara när brottet skulle vara grovt, och då är också förberedelse och stämpling straffbara.'],
 ['Nej, varken vid brott av normalgraden eller vid grovt brott','Försök är straffbart när brottet skulle vara grovt, och då är också förberedelse och stämpling straffbara.'],
 ['Bara när brottet skulle vara grovt, och då bara försök','Vid grovt brott är också förberedelse och stämpling straffbara.']],s:'BrB 4:10'}]);
farre['v03-grovt-olaga-hot']='Kvalifikationsgrunderna och minimistraffet är från 2023. Det enda lästa HD-avgörandet efter reformen stannade vid normalgraden och används som gränsfråga. Ett eget exempel direkt på lagtextens kvalifikationsgrund.';

ny('v03-krankande-fotografering',[
{t:'typ',k:'p',n:2,q:'En man och en kvinna har kontakt med varandra via webbkamera. Kvinnan sitter i sin bostad. Utan att säga något startar mannen inspelningsfunktionen på sin dator och spelar in henne. Hon vet inte om att hon spelas in. Hur ska gärningen bedömas?',a:[
 [K4.kfo,'HD fann att bildupptagningen skedde i hemlighet, eftersom hon var omedveten om inspelningen, och att den uppenbart inte var försvarlig.'],
 ['Inget brott, hon visste ju att kameran var på','Det avgörande var att hon inte visste att bilderna spelades in.'],
 [K4.oii,'Det brottet gäller spridning av bilder. Här gällde frågan själva inspelningen.'],
 [K4.oav,'Olovlig avlyssning gäller upptagning av ljud, och inte samtal som man själv deltar i.']],s:'NJA 2018 s. 844'},
{t:'typ',k:'p',n:3,q:'En pappa som inte har någon kontakt med sin dotter fotograferar henne när hon är inomhus i sin bostad. Varken dottern eller hennes vårdnadshavare vet om det eller har gått med på det. Han vill ha en bild av henne och visa sin mamma och syster hur stor hon har blivit. Hur ska gärningen bedömas?',a:[
 [K4.kfo,'HD dömde för kränkande fotografering. Hans intresse av att få en bild gjorde inte gärningen försvarlig. Två justitieråd var skiljaktiga och ville ogilla åtalet.'],
 ['Inget brott, gärningen var försvarlig','HD:s majoritet fann att gärningen inte var försvarlig.'],
 [K4.ofr,'HD dömde för kränkande fotografering, som är den särskilda bestämmelsen om hemlig bildupptagning i bostad.'],
 [K4.hfb,'Åtalet gällde fotograferingen, inte att han hade trängt in i bostaden.']],s:'NJA 2022 s. 1034'},
{t:'typ',k:'e',n:1,q:'En anställd på ett gym sätter upp en liten dold kamera i damernas omklädningsrum och filmar kvinnor som byter om. Ingen av dem vet om det. Vilket brott?',a:[
 [K4.kfo,'Han tar olovligen och i hemlighet upp bild med tekniskt hjälpmedel av personer som befinner sig i ett omklädningsrum.'],
 ['@v03-sexuellt-ofredande','Den särskilda bestämmelsen om hemlig bildupptagning i omklädningsrum är kränkande fotografering.'],
 [K4.oav,'Olovlig avlyssning gäller ljud. Här tas bild upp.'],
 [K4.oin,'Han är anställd och får vistas i lokalerna. Brottet ligger i den hemliga filmningen.']],s:'BrB 4:6 a'},
{t:'grans',n:2,q:'En man fotograferar i hemlighet en kvinna som solar på en allmän badstrand. Är det kränkande fotografering?',a:[
 ['Nej, en badstrand är inte en sådan plats som bestämmelsen skyddar','Bestämmelsen gäller bara den som befinner sig inomhus i en bostad eller på en toalett, i ett omklädningsrum eller ett annat liknande utrymme. Platsen är ett rekvisit i 4 kap. 6 a §. En allmän strand omfattas inte.'],
 ['Ja, all fotografering i hemlighet av en annan person är straffbar','Brottet är begränsat till vissa platser.'],
 ['Ja, eftersom hon är lättklädd och inte har gått med på det','Klädseln avgör inte. Platsen är ett rekvisit.'],
 ['Nej, eftersom fotografering utomhus aldrig kan vara något brott','Fotografering utomhus kan vara andra brott, till exempel ofredande. Kränkande fotografering gäller bara de platser som lagen räknar upp.']],s:'BrB 4:6 a'},
{t:'vem',n:3,q:'Gäller bestämmelsen om kränkande fotografering den som tar upp bild som ett led i en myndighets verksamhet?',a:[
 ['Nej, första stycket gäller inte då','Det framgår av 4 kap. 6 a § tredje stycket.'],
 ['Ja, utan undantag','Tredje stycket undantar bildupptagning som ett led i en myndighets verksamhet.'],
 ['Ja, men straffet är lindrigare','Bestämmelsen gäller inte alls i de fallen.'],
 ['Nej, men bara om domstol har gett tillstånd i förväg','Undantaget i tredje stycket är inte knutet till ett domstolsbeslut.']],s:'BrB 4:6 a'},
{t:'atal',n:2,q:'När får åklagare väcka åtal för kränkande fotografering?',a:[
 ['Om målsäganden anger brottet till åtal eller om åtal är påkallat från allmän synpunkt','Det framgår av 4 kap. 11 §.'],
 ['Bara om målsäganden anger brottet till åtal och åtal dessutom är påkallat från allmän synpunkt','Villkoren är alternativa. Det räcker med ett av dem.'],
 ['Bara om åtal av särskilda skäl är påkallat från allmän synpunkt, oavsett om brottet har angetts','Det räcker att målsäganden anger brottet till åtal eller att åtal är påkallat från allmän synpunkt.'],
 ['Utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','För det här brottet gäller en särskild åtalsregel: angivelse eller att åtal är påkallat från allmän synpunkt.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har kränkande fotografering?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 6 a §.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är två år.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Fängelse i högst fyra år','Böter ingår i straffskalan, och maximum är två år.']],s:'BrB 4:6 a'}]);
farre['v03-krankande-fotografering']='Tre typexempel, varav två ur lästa HD-avgöranden. Fler lästa avgöranden med fällande dom finns inte.';

ny('v03-olovlig-identitetsanvandning',[
{t:'typ',k:'e',n:1,q:'En kvinna beställer kläder för 15 000 kronor på kredit i en nätbutik och uppger sin systers namn och personnummer. Systern vet ingenting om det. Hon får fakturor och inkassokrav och måste lägga ned mycket tid på att bestrida dem. Vilket brott begår kvinnan mot systern?',a:[
 [K4.oid,'Hon använder olovligen systerns identitetsuppgifter, utger sig för att vara henne och ger därigenom upphov till skada eller olägenhet för systern.'],
 [K4.dai,'Hon bereder sig inte olovligen tillgång till uppgifter. Hon utger sig för att vara någon annan.'],
 [K4.ofr,'Den särskilda bestämmelsen om att utge sig för att vara någon annan med dennes identitetsuppgifter är olovlig identitetsanvändning.'],
 ['Inget brott mot systern, bara mot nätbutiken','Mot butiken kan det vara ett annat brott, men mot systern är det olovlig identitetsanvändning.']],s:'BrB 4:6 b'},
{t:'typ',k:'e',n:2,q:'En man skapar en profil på en kontaktsajt med sin grannes namn, fotografi och telefonnummer och skriver i grannens namn att han söker sexuella kontakter. Grannen, som inte har gått med på något, får under flera veckor samtal och meddelanden från okända. Vilket brott?',a:[
 [K4.oid,'Han använder olovligen grannens identitetsuppgifter, utger sig för att vara honom och ger därigenom upphov till olägenhet för honom.'],
 [K4.oii,'Det brottet gäller spridning av vissa integritetskänsliga bilder eller uppgifter. Här ligger brottet i att han utger sig för att vara grannen.'],
 [K4.dai,'Han har inte berett sig tillgång till grannens uppgifter i något system.'],
 ['Inget brott, uppgifterna är inte hemliga','Uppgifterna behöver inte vara hemliga. Det avgörande är att han olovligen utger sig för att vara grannen och orsakar olägenhet.']],s:'BrB 4:6 b'},
{t:'grans',n:2,q:'En person utger sig på nätet för att vara ”Kim Andersson”, en påhittad person som inte finns. Är det olovlig identitetsanvändning?',a:[
 ['Nej, brottet kräver att man använder en annan persons identitetsuppgifter','En påhittad identitet tillhör ingen annan person, och ingen drabbas av skada eller olägenhet på det sätt lagen kräver.'],
 ['Ja, alla falska namn omfattas','Brottet gäller en annan persons identitetsuppgifter.'],
 ['Ja, om det sker på internet','Tekniken avgör inte. Det krävs en verklig annan persons uppgifter.'],
 ['Nej, eftersom brottet bara gäller personnummer','Också andra identitetsuppgifter, som namn, omfattas, men de ska tillhöra en annan person.']],s:'BrB 4:6 b'},
{t:'grans',n:3,q:'Vad måste användningen av någon annans identitetsuppgifter ha lett till för att olovlig identitetsanvändning ska vara fullbordad?',a:[
 ['Skada eller olägenhet för den vars uppgifter har använts','Det är ett rekvisit i 4 kap. 6 b §.'],
 ['Ekonomisk vinning för gärningsmannen','Vinning är inget rekvisit.'],
 ['Att en myndighet har vilseletts','Något sådant krav finns inte.'],
 ['Ingenting, det räcker att uppgifterna har använts','Lagtexten kräver att användningen ger upphov till skada eller olägenhet.']],s:'BrB 4:6 b'},
{t:'atal',n:2,q:'När får åklagare väcka åtal för olovlig identitetsanvändning?',a:[
 ['Om målsäganden anger brottet till åtal eller om åtal är påkallat från allmän synpunkt','Det framgår av 4 kap. 11 §.'],
 ['Bara om målsäganden anger brottet till åtal och åtal dessutom är påkallat från allmän synpunkt','Villkoren är alternativa. Det räcker med ett av dem.'],
 ['Bara om åtal av särskilda skäl är påkallat från allmän synpunkt, oavsett om brottet har angetts','Det räcker att målsäganden anger brottet till åtal eller att åtal är påkallat från allmän synpunkt.'],
 ['Utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','För det här brottet gäller en särskild åtalsregel: angivelse eller att åtal är påkallat från allmän synpunkt.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har olovlig identitetsanvändning?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 6 b §.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst två år.'],
 ['Fängelse i högst fyra år','Böter ingår i straffskalan, och maximum är två år.']],s:'BrB 4:6 b'}]);
farre['v03-olovlig-identitetsanvandning']='Ingen läst praxis om rubriceringen. Två egna exempel där varje rekvisit anges uttryckligen.';

ny('v03-olaga-integritetsintrang',[
{t:'typ',k:'p',n:2,q:'En person lägger ut en bild för sina omkring 500 följare på Instagram. Bilden visar en 17-åring som hänger över en toalettstol efter att ha kräkts, påtagligt berusad. 17-åringen går lätt att känna igen på bilden och har inte gått med på det. Hur ska gärningen bedömas?',a:[
 [K4.oii,'HD fann att bilden visade någon i en mycket utsatt situation, att den hade spritts och att spridningen var ägnad att medföra allvarlig skada. Personen dömdes för olaga integritetsintrång.'],
 ['@v03-fortal','HD dömde för olaga integritetsintrång, som gäller spridning av bild på någon i en mycket utsatt situation.'],
 [K4.kfo,'Det brottet gäller själva bildupptagningen på vissa platser. Här gällde frågan spridningen.'],
 ['Inget brott, 500 följare är inte spridning','HD fann att bilden hade spritts i lagens mening.']],s:'NJA 2020 s. 273'},
{t:'typ',k:'e',n:1,q:'När ett förhållande tar slut skickar mannen en film till fem av kvinnans arbetskamrater. Filmen visar hur han och kvinnan har samlag. Hon har inte gått med på det. Vilket brott?',a:[
 [K4.oii,'Han gör intrång i hennes privatliv genom att sprida bild på hennes sexualliv och nakna kropp, och spridningen är ägnad att medföra allvarlig skada för henne.'],
 [K4.kfo,'Det brottet gäller hemlig bildupptagning. Här ligger brottet i att filmen sprids.'],
 [K4.ofr,'Spridning av bilder på någons sexualliv träffas av den särskilda bestämmelsen om olaga integritetsintrång.'],
 ['@v03-sexuellt-ofredande','Det straffbara här är spridningen av filmen, som är olaga integritetsintrång.']],s:'BrB 4:6 c'},
{t:'typ',k:'e',n:2,q:'En sjuksköterska fotograferar en bekants journal, där det framgår att den bekante har en hivinfektion, och lägger ut bilden med namn i en Facebookgrupp för ortens invånare med 3 000 medlemmar. Vilket brott begår hon genom att lägga ut bilden?',a:[
 [K4.oii,'Hon sprider en uppgift om någons hälsotillstånd, och spridningen är ägnad att medföra allvarlig skada för den som uppgiften rör.'],
 [K4.oid,'Hon utger sig inte för att vara den bekante.'],
 [K4.iif,'Hon har inte brutit sig in i något tillslutet förvar. Brottet ligger i spridningen.'],
 [K4.ofr,'Spridning av uppgifter om någons hälsotillstånd träffas av den särskilda bestämmelsen om olaga integritetsintrång.']],s:'BrB 4:6 c'},
{t:'grans',n:2,q:'En man visar en nakenbild på sin före detta flickvän för en enda vän och ingen annan. Har han ”spridit” bilden i lagens mening?',a:[
 ['Nej, att sprida innebär att göra bilden tillgänglig för fler än ett fåtal personer','Så beskrivs spridningsrekvisitet i förarbetena.'],
 ['Ja, det räcker att en enda person får se bilden','Spridning kräver fler än ett fåtal personer.'],
 ['Ja, om vännen är man','Mottagarens kön saknar betydelse.'],
 ['Nej, eftersom spridning bara kan ske på internet','Tekniken saknar betydelse. Det avgörande är hur många som får del av bilden.']],s:'prop. 2016/17:222 s. 95'},
{t:'grans',n:3,q:'En man har lagt ut integritetskränkande bilder på en kvinna på nätet. Frågan gäller nu bara att han därefter har låtit bli att ta bort dem. Kan han dömas för olaga integritetsintrång för den underlåtenheten?',a:[
 ['Nej, det straffbara är spridningen, inte att bilderna får ligga kvar','HD fann att underlåtenhet att ta bort bilder inte är straffbar som olaga integritetsintrång och att brottet inte är perdurerande. Själva publiceringen bedömdes i målet som grovt förtal.'],
 ['Ja, eftersom brottet pågår så länge bilderna ligger kvar','HD fann att olaga integritetsintrång inte är ett perdurerande brott.'],
 ['Ja, och brottet blir grovt om bilderna ligger kvar länge','Han frikändes i den del som gällde underlåtenheten.'],
 ['Nej, eftersom bilder på nätet aldrig omfattas','Spridning på nätet omfattas. Det som inte är straffbart är att låta bli att ta bort bilderna.']],s:'NJA 2020 s. 917'},
{t:'atal',n:2,q:'När får åklagare väcka åtal för olaga integritetsintrång?',a:[
 ['Om målsäganden anger brottet till åtal eller om åtal är påkallat från allmän synpunkt','Det framgår av 4 kap. 11 §.'],
 ['Bara om målsäganden anger brottet till åtal och åtal dessutom är påkallat från allmän synpunkt','Villkoren är alternativa. Det räcker med ett av dem.'],
 ['Bara om åtal av särskilda skäl är påkallat från allmän synpunkt, oavsett om brottet har angetts','Det räcker att målsäganden anger brottet till åtal eller att åtal är påkallat från allmän synpunkt.'],
 ['Utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','För det här brottet gäller en särskild åtalsregel: angivelse eller att åtal är påkallat från allmän synpunkt.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har olaga integritetsintrång av normalgraden?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 6 c §.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är två år.'],
 ['Fängelse i lägst sex månader och högst sex år','Det är straffskalan för grovt brott.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst två år.']],s:'BrB 4:6 c'}]);
farre['v03-olaga-integritetsintrang']='Tre typexempel: ett läst HD-avgörande och två egna där bildens eller uppgiftens slag och spridningen anges uttryckligen.';

ny('v03-grovt-olaga-integritetsintrang',[
{t:'typ',k:'e',n:2,q:'En man laddar upp en film där hans före detta flickvän har samlag på flera stora porrsajter, tillsammans med hennes fullständiga namn, adress och arbetsplats. Filmen visas hundratusentals gånger och går inte att få bort. Hur ska gärningen rubriceras?',a:[
 [K4.goii,'Bildens innehåll och sättet för och omfattningen av spridningen gör att den är ägnad att medföra mycket allvarlig skada, vilket särskilt ska beaktas enligt 4 kap. 6 d §.'],
 [K4.oii,'Innehållet, namnuppgifterna och den mycket stora spridningen är just det som särskilt ska beaktas vid bedömningen av om brottet är grovt.'],
 [K4.kfo,'Det brottet gäller hemlig bildupptagning. Här ligger brottet i spridningen.'],
 [K4.ofo,'Olaga förföljelse kräver flera brottsliga gärningar som var och en kränker hennes integritet. Här är det en spridning, och den har en egen bestämmelse.']],s:'BrB 4:6 d'},
{t:'straff',n:1,q:'Vilken straffskala har grovt olaga integritetsintrång?',a:[
 ['Fängelse i lägst sex månader och högst sex år','Det framgår av 4 kap. 6 d § i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det var den tidigare straffskalan. Maximistraffet är numera sex år.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst ett och högst sex år','Minimistraffet är sex månader.']],s:'BrB 4:6 d'}]);
farre['v03-grovt-olaga-integritetsintrang']='Ingen läst praxis om den grova graden. Ett eget exempel där både innehållet och spridningens omfattning är extrema.';

ny('hemfridsbrott',[
{t:'typ',k:'e',n:1,q:'En kvinna har gjort slut med sin pojkvän, som inte bor hos henne. Han kommer på besök, och när hon ber honom gå vägrar han. Han sätter sig i hennes soffa och stannar kvar i två timmar trots att hon gång på gång säger åt honom att lämna lägenheten. Vilket brott?',a:[
 [K4.hfb,'Han stannar olovligen kvar i någon annans bostad. Det är hemfridsbrott enligt 4 kap. 6 § första stycket.'],
 [K4.oin,'Olaga intrång gäller andra platser än bostäder, till exempel kontor, butiker och trapphus.'],
 [K4.ofr,'Att olovligen stanna kvar i någons bostad träffas av den särskilda bestämmelsen om hemfridsbrott.'],
 ['Inget brott, hon släppte själv in honom','Brottet omfattar också den som stannar kvar olovligen efter att ha blivit insläppt.']],s:'BrB 4:6'},
{t:'typ',k:'e',n:1,q:'En okänd man går en natt in genom en olåst altandörr till en villa och ställer sig i hallen. Familjen vaknar och han går därifrån utan att ha tagit eller förstört något. Vilket brott?',a:[
 [K4.hfb,'Han tränger olovligen in i någon annans bostad. Det krävs inte att dörren var låst eller att han tog något.'],
 ['Inget brott, dörren var olåst','Att tränga in olovligen kräver inte att något lås forceras.'],
 [K4.ghfb,'Ingen av de omständigheter som särskilt ska beaktas finns här. Det var inget inbrott, inget våld och ingen skada.'],
 [K4.oin,'En villa är en bostad, och då är brottet hemfridsbrott.']],s:'BrB 4:6'},
{t:'typ',k:'f',n:2,q:'En man får tag i ett nyckelkort och går olovligen in i ett hotellrum där en gäst bor under en veckas semester. Gästen kommer tillbaka och hittar honom där. Vilket brott?',a:[
 [K4.hfb,'Enligt förarbetena omfattar uttrycket ”annat liknande boende” också tillfälliga bostäder som hotellrum.'],
 [K4.oin,'Hotellrummet är gästens tillfälliga bostad, och då är brottet hemfridsbrott.'],
 ['Inget brott mot gästen, bara mot hotellet','Hemfridsskyddet gäller den som bor i rummet, oberoende av vem som äger det.'],
 [K4.iif,'Intrång i förvar gäller brev och sådant som förvaras förseglat, under lås eller annars tillslutet, inte bostäder.']],s:'prop. 2021/22:194 s. 40, BrB 4:6'},
{t:'typ',k:'e',n:2,q:'En man kliver över staketet till en villatomt, ställer sig i trädgården tätt intill huset och står kvar där en lång stund. När ägaren kommer ut och säger åt honom att gå vägrar han. Vilket brott?',a:[
 [K4.hfb,'Hemfridsbrott omfattar också den som olovligen tränger in eller stannar kvar i en trädgård som tillhör bostaden.'],
 [K4.oin,'Trädgården tillhör bostaden och omfattas därför av hemfridsbrottet.'],
 ['Inget brott, han var aldrig inne i huset','Sedan 2022 anges uttryckligen att trädgård, gårdsplan och liknande plats som tillhör bostaden omfattas.'],
 ['@v03-tagande-av-olovlig-vag','Det brottet gäller den som tar väg över tomt eller plantering som kan skadas. Här stannar han kvar vid huset trots tillsägelse.']],s:'BrB 4:6'},
{t:'grans',n:2,q:'En person går genom en villaträdgård fram till ytterdörren för att ringa på. Är det hemfridsbrott?',a:[
 ['Nej, sådant som inte i egentlig mening är klandervärt är inte straffbart','Förarbetena nämner just att gå genom en trädgård för att ringa på dörren som exempel.'],
 ['Ja, varje steg in på en tomt utan lov är straffbart','Förarbetena undantar gärningar som allmänt inte uppfattas som klandervärda.'],
 ['Ja, om det sker sent på kvällen eller på natten','Någon sådan tidsgräns finns inte.'],
 ['Nej, eftersom trädgårdar inte omfattas av hemfridsbrott','Trädgårdar som tillhör bostaden omfattas, men inte ett sådant normalt beteende.']],s:'prop. 2021/22:194 s. 40'},
{t:'grans',n:2,q:'En obehörig person tränger sig in i trapphuset i ett flerfamiljshus och vägrar gå därifrån. Vilket brott är det?',a:[
 ['Olaga intrång','Trappuppgångar och andra gemensamma utrymmen i flerfamiljshus hör dit. Förarbetena räknar upp trappuppgångar bland de platser som skyddas av bestämmelsen om olaga intrång.'],
 ['Hemfridsbrott','Trapphuset är inte någons bostad. Det hör enligt förarbetena till det område som skyddas av olaga intrång.'],
 ['Inget brott, trapphus är allmän plats','Ett trapphus är inte allmän plats, och intrång där kan vara olaga intrång.'],
 ['Ofredande','Den särskilda bestämmelsen om intrång i byggnader är olaga intrång.']],s:'prop. 2021/22:194 s. 41'},
{t:'vem',n:3,q:'Makar har en gemensam villa. Kvinnan har av domstol fått rätt att bo kvar, och mannen har besöksförbud. Han tar sig ändå in i villan och uppehåller sig där. Kan han dömas för hemfridsbrott i den tidigare gemensamma bostaden?',a:[
 ['Ja, hon har hemfridsskydd också mot honom','Så dömde hovrätten i RH 2009:33. När den ena maken har tillerkänts rätten att bo kvar har hon hemfridsskydd också mot den andra maken.'],
 ['Nej, hemfridsbrott kan inte begås i en bostad man själv äger','Hemfridsskyddet gäller i princip oberoende av äganderätten.'],
 ['Nej, makar kan inte begå hemfridsbrott mot varandra','Det gäller så länge bostaden är gemensam, men inte när den ena har fått rätten att bo kvar.'],
 ['Ja, men bara om han bryter sig in','Det räcker att han olovligen tränger in eller stannar kvar.']],s:'RH 2009:33'},
{t:'atal',n:2,q:'När får åklagare väcka åtal för hemfridsbrott av normalgraden?',a:[
 ['Om målsäganden anger brottet till åtal eller om åtal är påkallat från allmän synpunkt','Det framgår av 4 kap. 11 §.'],
 ['Bara om målsäganden anger brottet till åtal och åtal dessutom är påkallat från allmän synpunkt','Villkoren är alternativa. Det räcker med ett av dem.'],
 ['Bara om åtal av särskilda skäl är påkallat från allmän synpunkt, oavsett om brottet har angetts','Det räcker att målsäganden anger brottet till åtal eller att åtal är påkallat från allmän synpunkt.'],
 ['Utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','För det här brottet gäller en särskild åtalsregel: angivelse eller att åtal är påkallat från allmän synpunkt.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har hemfridsbrott av normalgraden?',a:[
 ['Böter eller fängelse i högst ett år','Det framgår av 4 kap. 6 § första stycket. Fängelse infördes i straffskalan 2022.'],
 ['Böter','Det var straffskalan före 2022.'],
 ['Böter eller fängelse i högst två år','Straffmaximum är ett år.'],
 ['Fängelse i lägst sex månader och högst tre år','Det är straffskalan för grovt hemfridsbrott.']],s:'BrB 4:6'}]);
farre['hemfridsbrott']='Fyra typexempel: ett ur förarbetena och tre egna som följer lagtextens led. De lästa avgörandena gäller mest den grova graden enligt äldre rätt.';

ny('grovt-hemfridsbrott',[
{t:'typ',k:'e',n:2,q:'En man krossar mitt i natten ett fönster till sin före detta frus lägenhet och klättrar in. Han sparkar sönder möbler, knuffar omkull henne och säger att han ska döda henne. Hur ska det rubriceras att han tar sig in i bostaden på det sättet?',a:[
 [K4.ghfb,'Gärningen har skett genom inbrott och har innefattat våld, hot om brottslig gärning och skada på egendom. Det är omständigheter som särskilt ska beaktas enligt 4 kap. 6 § tredje stycket.'],
 [K4.hfb,'Inbrott, våld, hot om brottslig gärning och skada på egendom ska särskilt beaktas, och här finns alla.'],
 [K4.goin,'En lägenhet är en bostad, och då är brottet hemfridsbrott.'],
 ['@inbrottsstold','Han tar ingenting. Det är intrånget i bostaden som ska rubriceras.']],s:'BrB 4:6'},
{t:'grans',n:3,q:'Vad menas med inbrott i bestämmelsen om grovt hemfridsbrott och grovt olaga intrång?',a:[
 ['Att någon tar sig in i någon annans låsta utrymme, till exempel genom att krossa ett fönster eller dyrka upp ett lås','Det krävs enligt förarbetena inte att gärningspersonen tar något på platsen.'],
 ['Att någon tar sig in i ett utrymme och tillgriper något där','Inbrott avser sättet att ta sig in: i någon annans låsta utrymme, till exempel genom att krossa ett fönster eller dyrka upp ett lås.'],
 ['Att någon går in genom en olåst dörr utan att ha lov till det','Inbrott avser sättet att ta sig in: i någon annans låsta utrymme, till exempel genom att krossa ett fönster eller dyrka upp ett lås.'],
 ['Att någon stannar kvar i ett utrymme efter att ha blivit tillsagd att gå','Inbrott avser sättet att ta sig in: i någon annans låsta utrymme, till exempel genom att krossa ett fönster eller dyrka upp ett lås.']],s:'prop. 2021/22:194 s. 41–42'},
{t:'straff',n:1,q:'Vilken straffskala har grovt hemfridsbrott?',a:[
 ['Fängelse i lägst sex månader och högst tre år','Det framgår av 4 kap. 6 § tredje stycket.'],
 ['Böter eller fängelse i högst ett år','Det är straffskalan för normalgraden.'],
 ['Fängelse i högst två år','Det var straffskalan före 2022.'],
 ['Fängelse i lägst ett och högst fyra år','Straffskalan är sex månader till tre år.']],s:'BrB 4:6'},
{t:'stadie',n:2,q:'Är försök till hemfridsbrott straffbart?',a:[
 ['Bara när brottet skulle vara grovt, och då också förberedelse och stämpling','4 kap. 10 § nämner grovt hemfridsbrott men inte normalgraden.'],
 ['Ja, vid alla grader av brottet, men förberedelse och stämpling är aldrig straffbara','Försök är straffbart bara när brottet skulle vara grovt, och då är också förberedelse och stämpling straffbara.'],
 ['Nej, varken vid brott av normalgraden eller vid grovt brott','Försök är straffbart när brottet skulle vara grovt, och då är också förberedelse och stämpling straffbara.'],
 ['Bara när brottet skulle vara grovt, och då bara försök','Vid grovt brott är också förberedelse och stämpling straffbara.']],s:'BrB 4:10'}]);
farre['grovt-hemfridsbrott']='Kvalifikationsgrunderna och straffskalan är från 2022. Äldre praxis om gränsen används inte. Ett eget exempel där samtliga uppräknade omständigheter finns.';

ny('olaga-intrang',[
{t:'typ',k:'p',n:2,q:'En man deltar i en demonstration inne i en bilbutik. Personalen beslutar att stänga butiken i förtid, och polisen meddelar demonstranterna det och uppmanar dem att gå. Mannen stannar kvar i butiken i tio till femton minuter efter det. Hur ska gärningen bedömas?',a:[
 [K4.oin,'HD fann att butiken omfattades av bestämmelsen sedan den hade stängts och att han obehörigen stannade kvar. Demonstrationsfriheten ledde inte till någon annan bedömning.'],
 ['Inget brott, eftersom butiker är öppna för allmänheten','Sedan butiken hade stängts var den inte längre öppen för allmänheten.'],
 ['Inget brott, eftersom demonstrationsfriheten går före','HD fann att det finns ett visst utrymme för sådana hänsyn men att kvarstannandet här var obehörigt.'],
 [K4.hfb,'En butik är inte en bostad.']],s:'NJA 2023 s. 1057'},
{t:'typ',k:'p',n:3,q:'En man tar sig in i en stängd restaurang genom att passera två låsta dörrar. För att komma förbi den andra skruvar han loss ett låsvred, som han sedan skruvar tillbaka. Han är där en kort stund, förstör ingenting och stör ingen. Hur ska gärningen bedömas?',a:[
 [K4.oin,'HD fann att intrånget hade skett genom inbrott men att brottet vid en helhetsbedömning var av normalgraden. Det var kortvarigt, orsakade ingen skada och innebar ingen allvarlig integritetskränkning.'],
 [K4.goin,'Inbrott ska särskilt beaktas, men HD fann vid en helhetsbedömning att brottet inte var grovt.'],
 ['Försök till stöld','Åtalet gällde intrånget, och HD dömde för olaga intrång.'],
 [K4.hfb,'En restaurang är inte en bostad.']],s:'NJA 2025 s. 3'},
{t:'typ',k:'e',n:1,q:'En man gömmer sig på en toalett i ett varuhus strax före stängning. När personalen har låst och gått hem går han ut i varuhuset och sover där över natten utan att ta eller förstöra något. Vilket brott?',a:[
 [K4.oin,'Han stannar obehörigen kvar i en byggnad som inte är en bostad.'],
 [K4.hfb,'Ett varuhus är inte en bostad eller ett liknande boende.'],
 ['@v03-egenmaktigt-forfarande','Det brottet gäller den som olovligen tar och brukar eller annars rubbar någon annans besittning till en sak. Att stanna kvar i en byggnad är olaga intrång.'],
 ['Inget brott, han tog ingenting','Olaga intrång kräver inte att något tas.']],s:'BrB 4:6'},
{t:'typ',k:'f',n:2,q:'Fem personer går in på gårdsplanen mellan ladugården och maskinhallen på en bondgård. Gårdsplanen är inte inhägnad och saknar skyltar, men den är tydligt avskild från vägen. Bostadshuset ligger för sig på andra sidan vägen. Bonden säger åt dem att gå, men de stannar kvar i en timme. Vilket brott?',a:[
 [K4.oin,'Bestämmelsen omfattar gårdsplaner. Enligt förarbetena behöver ytan inte vara inhägnad eller skyltad om det på annat sätt går att se att det inte är en allmän plats, vilket oftast gäller gårdsplaner vid lantbruk.'],
 ['Inget brott, det fanns varken staket eller skylt','Förarbetena anger att inhägnad eller skyltning inte krävs.'],
 [K4.hfb,'Gårdsplanen ligger vid ekonomibyggnader, inte vid bostaden.'],
 ['@v03-tagande-av-olovlig-vag','De tar inte väg över marken utan stannar kvar på gårdsplanen trots tillsägelse.']],s:'prop. 2021/22:194 s. 41, BrB 4:6'},
{t:'grans',n:2,q:'Vad innebär kravet i bestämmelsen om olaga intrång på att intrånget eller kvarstannandet ska ha skett ”obehörigen”?',a:[
 ['Att förfaranden som har skett med samtycke, har stöd i lag eller sedvana eller efter en intresseavvägning inte bör vara straffbara faller utanför','Så beskrivs rekvisitet i förarbetena. Intrångets karaktär och varaktighet och personens agerande kan ha betydelse.'],
 ['Att gärningsmannen ska ha brutit ett lås eller tagit sig förbi en spärr','Obehörigen betyder att förfaranden med samtycke, med stöd i lag eller sedvana eller som efter en intresseavvägning inte bör vara straffbara faller utanför.'],
 ['Att gärningsmannen ska ha haft ett brottsligt syfte med att gå in','Obehörigen betyder att förfaranden med samtycke, med stöd i lag eller sedvana eller som efter en intresseavvägning inte bör vara straffbara faller utanför.'],
 ['Att platsen ska vara skyltad med förbud mot tillträde','Obehörigen betyder att förfaranden med samtycke, med stöd i lag eller sedvana eller som efter en intresseavvägning inte bör vara straffbara faller utanför.']],s:'prop. 2021/22:194 s. 41'},
{t:'atal',n:2,q:'När får åklagare väcka åtal för olaga intrång av normalgraden?',a:[
 ['Om målsäganden anger brottet till åtal eller om åtal är påkallat från allmän synpunkt','Det framgår av 4 kap. 11 §.'],
 ['Bara om målsäganden anger brottet till åtal och åtal dessutom är påkallat från allmän synpunkt','Villkoren är alternativa. Det räcker med ett av dem.'],
 ['Bara om åtal av särskilda skäl är påkallat från allmän synpunkt, oavsett om brottet har angetts','Det räcker att målsäganden anger brottet till åtal eller att åtal är påkallat från allmän synpunkt.'],
 ['Utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','För det här brottet gäller en särskild åtalsregel: angivelse eller att åtal är påkallat från allmän synpunkt.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har olaga intrång av normalgraden?',a:[
 ['Böter eller fängelse i högst ett år','Det framgår av 4 kap. 6 § andra stycket.'],
 ['Böter','Det var straffskalan före 2022.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är ett år.'],
 ['Fängelse i lägst sex månader och högst tre år','Det är straffskalan för grovt olaga intrång.']],s:'BrB 4:6'}]);
farre['olaga-intrang']='Fyra typexempel: två lästa HD-avgöranden, ett ur förarbetena och ett eget. Fler lästa avgöranden enligt nu gällande lydelse finns inte.';

ny('grovt-olaga-intrang',[
{t:'typ',k:'f',n:2,q:'En grupp maskerade personer bryter en natt upp dörren till en djuruppfödares stallbyggnad med en kofot. De släpper ut djuren och slår sönder burar och utfodringsanläggning för att stoppa verksamheten. Hur ska det rubriceras att de tar sig in i byggnaden på det sättet?',a:[
 [K4.goin,'Gärningen har skett genom inbrott och innefattat skada på egendom. Förarbetena nämner dessutom intrång i syfte att förhindra en pågående verksamhet, till exempel djuruppfödning, genom sabotage som exempel på särskilt farlig art.'],
 [K4.oin,'Inbrott, skada på egendom och syftet att sabotera verksamheten ska särskilt beaktas, och här finns alla.'],
 [K4.ghfb,'En stallbyggnad är inte en bostad.'],
 ['Enbart skadegörelse','Skadorna kan vara ett eget brott, men frågan gäller intrånget, som är grovt olaga intrång.']],s:'prop. 2021/22:194 s. 42, BrB 4:6'},
{t:'grans',n:3,q:'Är ett olaga intrång alltid grovt när det har skett genom inbrott?',a:[
 ['Nej, inbrott ska särskilt beaktas, men frågan avgörs genom en helhetsbedömning','I NJA 2025 s. 3 bedömdes ett kortvarigt intrång genom inbrott i en restaurang, utan skador eller störningar, som brott av normalgraden.'],
 ['Ja, inbrott gör alltid brottet grovt','Inbrott ska särskilt beaktas, men frågan avgörs genom en helhetsbedömning.'],
 ['Nej, inbrott saknar betydelse för graden och påverkar bara straffvärdet','Inbrott ska särskilt beaktas, men frågan avgörs genom en helhetsbedömning.'],
 ['Ja, om något också har skadats eller tagits vid intrånget','Inbrott ska särskilt beaktas, men frågan avgörs genom en helhetsbedömning.']],s:'NJA 2025 s. 3'},
{t:'straff',n:1,q:'Vilken straffskala har grovt olaga intrång?',a:[
 ['Fängelse i lägst sex månader och högst tre år','Det framgår av 4 kap. 6 § tredje stycket.'],
 ['Böter eller fängelse i högst ett år','Det är straffskalan för normalgraden.'],
 ['Fängelse i högst två år','Det var straffskalan före 2022.'],
 ['Fängelse i lägst ett och högst sex år','Straffskalan är sex månader till tre år.']],s:'BrB 4:6'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid grovt olaga intrång?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 4 kap. 10 §.'],
 ['Bara försök','Också förberedelse och stämpling är straffbart.'],
 ['Inga','Förstadierna till det grova brottet är straffbara.'],
 ['Försök, förberedelse, stämpling och underlåtenhet att avslöja brottet','Underlåtenhet att avslöja eller förhindra brottet gäller inte här.']],s:'BrB 4:10'}]);
farre['grovt-olaga-intrang']='Kvalifikationsgrunderna är från 2022. Det lästa HD-avgörandet efter reformen stannade vid normalgraden och används som gränsfråga. Ett exempel ur förarbetena.';

ny('v15-uppmaning-till-sjalvmord',[
{t:'typ',k:'f',n:1,q:'En 17-åring som mår mycket dåligt psykiskt står på fel sida om ett broräcke. En bekant som vet hur hon mår ställer sig nedanför och ropar: ”Hoppa då, ingen kommer att sakna dig.” Vilket brott begår den bekante?',a:[
 [K4.usj,'Förarbetena nämner just en uppmaning till någon som står på en bro om att hoppa. Ordet självmord behöver inte uttalas. Att hon är ung och mår psykiskt dåligt gör att gärningen är ägnad att medföra en inte obetydlig fara.'],
 ['Inget brott, ordet självmord uttalades inte','Enligt förarbetena räcker det att det framgår av omständigheterna vad som åsyftas.'],
 [K4.ofr,'Den särskilda bestämmelsen om uppmaning till självmord tillämpas.'],
 [K4.oho,'Han uttalar inte att han själv ska begå något brott mot henne.']],s:'prop. 2020/21:74 s. 29, BrB 4:7 a'},
{t:'typ',k:'f',n:2,q:'En kvinna har i en chatt skrivit att hon är deprimerad och inte vill leva längre. En man som har läst det skickar henne en utförlig steg-för-steg-beskrivning av en viss metod att ta sitt liv och skriver att hon ”vet vad hon ska göra”. Han förstår att hon menar allvar. Vilket brott?',a:[
 [K4.usj,'Att ge utförliga instruktioner om en specifik metod, till exempel en så kallad självmordsmanual, är enligt förarbetena att på annat liknande sätt utöva psykisk påverkan. Hennes psykiska ohälsa gör gärningen farlig.'],
 ['Inget brott, han uppmanade henne inte uttryckligen','Bestämmelsen omfattar också den som på annat liknande sätt utövar psykisk påverkan.'],
 [K4.ousj,'Han kände till hennes psykiska ohälsa. Då är det uppsåtligt brott.'],
 ['Medhjälp till självmord','Självmord är inte ett brott, och därför finns ingen medhjälp. Bestämmelsen i 4 kap. 7 a § är ett eget brott.']],s:'prop. 2020/21:74 s. 29, BrB 4:7 a'},
{t:'grans',n:2,q:'Någon uppmanar en annan person att skära sig i armarna, utan att det handlar om att ta sitt liv. Omfattas det av bestämmelsen om uppmaning till självmord?',a:[
 ['Nej, bara självmord och självmordsförsök omfattas','Det anges uttryckligen i förarbetena.'],
 ['Ja, allt självskadebeteende omfattas av bestämmelsen','Bestämmelsen är begränsad till handlingar som typiskt sett räknas till självmord eller självmordsförsök.'],
 ['Ja, om den som uppmanas är under arton år','Någon sådan regel finns inte.'],
 ['Nej, eftersom bara skriftliga uppmaningar omfattas','Både muntliga och skriftliga uppmaningar omfattas.']],s:'prop. 2020/21:74 s. 29'},
{t:'grans',n:2,q:'Måste den som uppmanas ha försökt ta sitt liv för att uppmaning till självmord ska vara ett fullbordat brott?',a:[
 ['Nej, det räcker att gärningen är ägnad att medföra en inte obetydlig fara för självmord','Åklagaren behöver enligt förarbetena inte bevisa att det i det enskilda fallet uppstod en sådan fara.'],
 ['Ja, mottagaren måste åtminstone ha försökt ta sitt liv','Lagtexten kräver bara att gärningen är ägnad att medföra fara.'],
 ['Ja, och försöket måste ha lett till sjukhusvård','Något sådant krav finns inte.'],
 ['Nej, och det saknar betydelse hur mottagaren mår','Mottagarens situation och hälsotillstånd är enligt förarbetena avgörande för bedömningen av faran.']],s:'prop. 2020/21:74 s. 29–30'},
{t:'grans',n:3,q:'När ska det enligt tredje stycket inte dömas till ansvar för uppmaning till självmord?',a:[
 ['När gärningen med hänsyn till omständigheterna är mindre allvarlig','Förarbetena nämner en närstående i en desperat situation under stor press som exempel. Regeln ska tillämpas restriktivt.'],
 ['När den som uppmanades är vuxen och själv har tagit upp frågan','Undantaget gäller när gärningen med hänsyn till omständigheterna är mindre allvarlig.'],
 ['När uppmaningen har framförts skriftligen och inte muntligen','Undantaget gäller när gärningen med hänsyn till omständigheterna är mindre allvarlig.'],
 ['När gärningsmannen efteråt tar tillbaka uppmaningen','Undantaget gäller när gärningen med hänsyn till omständigheterna är mindre allvarlig.']],s:'BrB 4:7 a'},
{t:'straff',n:1,q:'Vilken straffskala har uppmaning till självmord?',a:[
 ['Fängelse i högst två år','Det framgår av 4 kap. 7 a § första stycket.'],
 ['Böter eller fängelse i högst sex månader','Det är straffskalan för det oaktsamma brottet.'],
 ['Böter eller fängelse i högst ett år','Böter ingår inte i straffskalan för det uppsåtliga brottet.'],
 ['Fängelse i högst fyra år','Straffmaximum är två år.']],s:'BrB 4:7 a'}]);
farre['v15-uppmaning-till-sjalvmord']='Brottet infördes 2021 och saknar läst praxis. Två exempel direkt ur förarbetena.';

ny('v15-oaktsam-uppmaning-till-sjalvmord',[
{t:'typ',k:'e',n:2,q:'I en gruppchatt skriver en man till en annan deltagare: ”Gå och ta livet av dig.” Mottagaren har strax dessförinnan i samma chatt skrivit flera inlägg om att han är djupt deprimerad och har tankar på att dö. Mannen såg att mottagaren hade skrivit flera inlägg om hur han mådde men brydde sig inte om att läsa dem innan han skrev. Vilket brott?',a:[
 [K4.ousj,'Han uppmanar uppsåtligen men saknar uppsåt till de omständigheter som gör uppmaningen farlig. Han är oaktsam i fråga om dem, och då döms enligt andra stycket.'],
 [K4.usj,'Det uppsåtliga brottet kräver uppsåt till de omständigheter som gör gärningen farlig, till exempel mottagarens psykiska ohälsa.'],
 ['Inget brott, han kände inte till hur mottagaren mådde','Oaktsamhet i fråga om de omständigheterna räcker för ansvar enligt andra stycket.'],
 [K4.oho,'Han uttalar inte att han själv ska begå något brott mot mottagaren.']],s:'BrB 4:7 a'},
{t:'grans',n:2,q:'Vad är det gärningsmannen ska ha varit oaktsam i fråga om vid oaktsam uppmaning till självmord?',a:[
 ['De omständigheter som innebär att gärningen är ägnad att medföra en inte obetydlig fara för självmord','Det framgår av 4 kap. 7 a § andra stycket. Själva uppmaningen ska fortfarande vara uppsåtlig.'],
 ['Själva uppmaningen, som kan ha uttalats av misstag eller på skämt','Uppmaningen ska vara uppsåtlig. Oaktsamheten gäller de omständigheter som gör den farlig.'],
 ['Mottagarens ålder och om han eller hon är under arton år','Åldern kan ha betydelse för faran men är inte det oaktsamheten särskilt avser.'],
 ['Risken för att någon annan än mottagaren uppfattar uppmaningen','Det saknar betydelse.']],s:'BrB 4:7 a'},
{t:'straff',n:1,q:'Vilken straffskala har oaktsam uppmaning till självmord?',a:[
 ['Böter eller fängelse i högst sex månader','Det framgår av 4 kap. 7 a § andra stycket.'],
 ['Fängelse i högst två år','Det är straffskalan för det uppsåtliga brottet.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst sex månader.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är sex månader.']],s:'BrB 4:7 a'}]);
farre['v15-oaktsam-uppmaning-till-sjalvmord']='Brottet infördes 2021 och saknar läst praxis. Ett eget exempel där oaktsamheten anges uttryckligen.';

ny('psykiskt-vald',[
{t:'typ',k:'f',n:2,q:'Under ett års tid säger en man nästan dagligen till sin flickvän att hon är värdelös och ful. Han kräver att få gå igenom hennes mobil varje kväll, har lagt in en spårningsapp i den och bestämmer vilka hon får träffa. Hon rättar sig efter honom och slutar träffa sina vänner. Inget av detta är var för sig våld eller ett besked om brott mot henne. Vilket brott utgör hans samlade beteende?',a:[
 [K4.psv,'Han utsätter henne upprepat för kränkningar i form av nedsättande uttalanden, otillbörligt hot, otillbörligt tvång och otillbörlig övervakning, som sammantagna är ägnade att allvarligt skada hennes självkänsla. Förarbetena nämner just sådana exempel.'],
 [K4.gkfk,'Fridskränkningsbrotten kräver att varje gärning är ett brott i sig. Psykiskt våld omfattar också kränkningar som inte är brott var för sig.'],
 [K4.ofo,'Olaga förföljelse förutsätter att de enskilda gärningarna är brott som räknas upp i 4 kap. 4 b §.'],
 ['Inget brott, eftersom ingen enskild handling är straffbar','Sedan den 1 juli 2026 är upprepade kränkningar av det här slaget straffbara som psykiskt våld.']],s:'prop. 2025/26:138 s. 81–84, BrB 4:7 b'},
{t:'grans',n:2,q:'Ett par grälar. Vid två tillfällen under ett år säger den ena i affekt något nedsättande till den andra. Är det psykiskt våld?',a:[
 ['Nej, enstaka nedsättande uttalanden i affekt omfattas inte','Enligt förarbetena krävs gärningar som tillsammans når en viss allvarlighetsgrad, och som utgångspunkt fler kränkningar än vid fridskränkningsbrotten.'],
 ['Ja, två tillfällen räcker för att det ska vara upprepat','Enligt förarbetena kan ett fåtal kränkningar med långa uppehåll sällan anses upprepade.'],
 ['Ja, om de är gifta eller sambor','Något sådant krav eller undantag finns inte.'],
 ['Nej, eftersom psykiskt våld förutsätter fysiskt våld','Brottet gäller just kränkningar som inte är fysiskt våld.']],s:'prop. 2025/26:138 s. 83'},
{t:'vem',n:2,q:'Måste gärningsmannen och den utsatte vara närstående för att det ska vara psykiskt våld?',a:[
 ['Nej, bestämmelsen gäller den som utsätter ”en annan person” för kränkningarna','Lagtexten i 4 kap. 7 b § ställer inget krav på närstående.'],
 ['Ja, de måste vara eller ha varit gifta eller sambor','Något sådant krav finns inte i lagtexten.'],
 ['Ja, de måste vara släkt','Något sådant krav finns inte i lagtexten.'],
 ['Ja, de måste bo tillsammans','Något sådant krav finns inte i lagtexten.']],s:'BrB 4:7 b'},
{t:'grans',n:3,q:'En förälder bestämmer vilka tider en 13-åring ska vara hemma och kontrollerar vilka appar barnet använder. Är det otillbörligt tvång eller otillbörlig övervakning?',a:[
 ['Nej, det ligger inom föräldrarnas tillsynsansvar och är inte otillbörligt','Enligt förarbetena omfattas bara verkligt klandervärda beteenden som klart ligger utanför det godtagbara.'],
 ['Ja, all övervakning av en annan person är otillbörlig','Förarbetena undantar bland annat det som ryms i föräldrars tillsynsansvar.'],
 ['Ja, om barnet protesterar mot kontrollen','Barnets protester gör inte normal tillsyn otillbörlig.'],
 ['Nej, eftersom barn inte kan utsättas för psykiskt våld','Barn kan utsättas för brottet. Skälet är i stället att normal tillsyn inte är otillbörlig.']],s:'prop. 2025/26:138 s. 83'},
{t:'grans',n:3,q:'Vad krävs enligt andra stycket för att otillbörlig övervakning ensam ska vara psykiskt våld?',a:[
 ['Att övervakningen är varaktig och att gärningen har varit ägnad att allvarligt skada personens självkänsla','Det framgår av 4 kap. 7 b § andra stycket.'],
 ['Att övervakningen sker med teknisk utrustning, till exempel kamera eller spårsändare','Övervakningen ska vara varaktig, och gärningen ska ha varit ägnad att allvarligt skada personens självkänsla.'],
 ['Att övervakningen har pågått utan avbrott i minst ett år','Övervakningen ska vara varaktig, och gärningen ska ha varit ägnad att allvarligt skada personens självkänsla.'],
 ['Att den som övervakas inte känner till övervakningen','Övervakningen ska vara varaktig, och gärningen ska ha varit ägnad att allvarligt skada personens självkänsla.']],s:'BrB 4:7 b'},
{t:'straff',n:1,q:'Vilken straffskala har psykiskt våld?',a:[
 ['Fängelse i högst fyra år','Det framgår av 4 kap. 7 b §.'],
 ['Böter eller fängelse i högst ett år','Det är straffskalan för ofredande.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grov fridskränkning.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.']],s:'BrB 4:7 b'}]);
farre['psykiskt-vald']='Brottet infördes den 1 juli 2026 och saknar praxis. Ett exempel som bygger på förarbetenas egna exempel. Gränserna övas med gränsfrågor.';

ny('ofredande',[
{t:'typ',k:'p',n:2,q:'En man och en kvinna har två söner tillsammans och tvistar om vårdnaden. Han skickar ett mejl till henne med rubriken ”well du fick som du ville”. Mejlet innehåller bara en bild av honom med en snara om halsen som är fäst i en takbjälke. Hur ska gärningen bedömas?',a:[
 [K4.ofr,'HD fann att mejlet i sitt sammanhang var ett sådant hänsynslöst agerande som kan vara ofredande och dömde honom för det.'],
 [K4.oho,'Han uttalade inte att han skulle begå något brott mot henne. Det gällde hans eget liv.'],
 [K4.usj,'Han uppmanade inte henne att ta sitt liv.'],
 ['Inget brott, ett enstaka mejl kan inte vara straffbart','HD fann att också ett enstaka mejl av det här slaget kan vara ett hänsynslöst agerande.']],s:'NJA 2022 s. 667'},
{t:'typ',k:'p',n:2,q:'En man fäster utan sin före detta frus vetskap en gps-sändare på hennes bil för att kunna se var hon befinner sig. Sändaren sitter där i drygt en vecka innan hon hittar den. Hur ska gärningen bedömas?',a:[
 [K4.ofr,'Hovrätten fastställde tingsrättens dom för ofredande.'],
 [K4.dai,'Han beredde sig inte tillgång till uppgifter i hennes system. Han satte en egen sändare på hennes bil.'],
 [K4.kfo,'Ingen bild togs upp.'],
 ['Inget brott, hon märkte ingenting medan det pågick','Hovrätten dömde för ofredande.']],s:'RH 2026:1'},
{t:'typ',k:'e',n:1,q:'Under två veckor ringer en man en kvinna som han har träffat en gång omkring fyrtio gånger varje natt. När hon svarar lägger han på. Hon har sagt åt honom att sluta. Vilket brott?',a:[
 [K4.ofr,'Han utsätter henne för störande kontakter, och gärningen är ägnad att kränka hennes frid på ett kännbart sätt.'],
 [K4.oho,'Han uttalar ingenting om att begå brott.'],
 [K4.hfb,'Han tränger inte in i hennes bostad.'],
 [K4.gfk,'De är inte närstående, och det är ett och samma slags gärning under en kort tid.']],s:'BrB 4:7'},
{t:'typ',k:'e',n:1,q:'En man går fram till en kvinna som han inte känner på en perrong, tar tag i hennes jacka, rycker av henne mössan och håller sitt ansikte några centimeter från hennes medan han följer efter henne när hon försöker gå undan. Hon får ingen skada och känner ingen smärta. Vilket brott?',a:[
 [K4.ofr,'Han antastar henne fysiskt, och gärningen är ägnad att kränka hennes frid på ett kännbart sätt.'],
 ['@misshandel','Hon tillfogas varken kroppsskada, sjukdom eller smärta.'],
 [K4.otv,'Han tvingar henne inte att göra, tåla eller underlåta något på det sätt som avses där.'],
 ['@v03-sexuellt-ofredande','Ingenting i agerandet har sexuell innebörd.']],s:'BrB 4:7'},
{t:'grans',n:2,q:'Vilka tre slags ageranden anges i bestämmelsen om ofredande?',a:[
 ['Att fysiskt antasta någon, att utsätta någon för störande kontakter och annat hänsynslöst agerande','Det framgår av 4 kap. 7 §. Gärningen ska dessutom vara ägnad att kränka den utsattes frid på ett kännbart sätt.'],
 ['Att hota någon, att förfölja någon och annat skrämmande agerande','Lagtexten anger att fysiskt antasta någon, att utsätta någon för störande kontakter och annat hänsynslöst agerande.'],
 ['Att förolämpa någon, att sprida uppgifter om någon och annat kränkande agerande','Lagtexten anger att fysiskt antasta någon, att utsätta någon för störande kontakter och annat hänsynslöst agerande.'],
 ['Att övervaka någon, att tvinga någon och annat kontrollerande agerande','Lagtexten anger att fysiskt antasta någon, att utsätta någon för störande kontakter och annat hänsynslöst agerande.']],s:'BrB 4:7'},
{t:'atal',n:2,q:'När gäller särskilda åtalsregler för ofredande?',a:[
 ['När ofredandet inte har förövats på allmän plats','Då får åklagare väcka åtal bara om målsäganden anger brottet eller om åtal är påkallat från allmän synpunkt.'],
 ['Alltid','Ofredande på allmän plats hör under allmänt åtal utan inskränkning.'],
 ['Aldrig','4 kap. 11 § begränsar åtalsrätten för ofredande som inte har förövats på allmän plats.'],
 ['När ofredandet har förövats på allmän plats','Det är tvärtom.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har ofredande?',a:[
 ['Böter eller fängelse i högst ett år','Det framgår av 4 kap. 7 §.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst ett år.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är ett år.'],
 ['Böter eller fängelse i högst två år','Straffmaximum är ett år.']],s:'BrB 4:7'}]);
farre['ofredande']='Fyra typexempel: två lästa avgöranden och två egna. Äldre avgöranden om att spotta på polismän används inte, eftersom 17 kap. ändrades 2025.';

ny('v03-brytande-av-post-eller-telehemlighet',[
{t:'typ',k:'e',n:1,q:'En brevbärare är nyfiken på ett brev som han ska dela ut. Han ångar upp kuvertet i bilen, läser brevet, klistrar igen det och delar ut det. Vilket brott?',a:[
 [K4.bpt,'Han bereder sig olovligen tillgång till ett meddelande som ett postbefordringsföretag förmedlar som postförsändelse.'],
 [K4.iif,'Intrång i förvar gäller ”utan att fall är för handen som i 8 § sägs”. Här är brevet under postbefordran, och då tillämpas 8 §.'],
 [K4.dai,'Det gäller ett fysiskt brev, inte uppgifter för automatiserad behandling.'],
 ['@v03-brott-mot-tystnadsplikt','Han röjer ingenting. Brottet ligger i att han olovligen läser brevet.']],s:'BrB 4:8'},
{t:'typ',k:'e',n:2,q:'En tekniker hos en teleoperatör går utan något arbetsskäl in i operatörens system och läser en bekants sms medan de förmedlas genom nätet. Vilket brott?',a:[
 [K4.bpt,'Han bereder sig olovligen tillgång till meddelanden som förmedlas i ett elektroniskt kommunikationsnät.'],
 [K4.oav,'Olovlig avlyssning gäller ”i annat fall än som sägs i 8 §” och avser tal, samtal och förhandlingar.'],
 [K4.iif,'Meddelandena är under förmedling i ett elektroniskt kommunikationsnät, och då tillämpas 8 §.'],
 [K4.kfo,'Ingen bild tas upp.']],s:'BrB 4:8'},
{t:'grans',n:2,q:'Ett brev har delats ut och ligger i mottagarens brevlåda. En granne tar brevet, öppnar det och läser. Vilket brott är det?',a:[
 ['Intrång i förvar','Brevet förmedlas inte längre av postföretaget när det ligger i mottagarens brevlåda. Brytande av posthemlighet gäller meddelanden under befordran. Därefter gäller 4 kap. 9 § om den som olovligen bryter brev.'],
 ['Brytande av post- eller telehemlighet','Brevet är redan utdelat och förmedlas inte längre.'],
 ['Dataintrång','Det gäller ett fysiskt brev.'],
 ['Inget brott','Att olovligen bryta någon annans brev är intrång i förvar.']],s:'BrB 4:8 och 4:9'},
{t:'straff',n:1,q:'Vilken straffskala har brytande av post- eller telehemlighet?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 8 §.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst två år.'],
 ['Fängelse i högst fyra år','Böter ingår i straffskalan, och maximum är två år.']],s:'BrB 4:8'}]);
farre['v03-brytande-av-post-eller-telehemlighet']='Ingen läst praxis om rubriceringen. Två egna exempel som följer lagtextens två led.';

ny('v03-intrang-i-forvar',[
{t:'typ',k:'p',n:2,q:'En föreståndare på ett ungdomshem öppnar en försändelse från en svensk domstol till en av de intagna. Försändelsen har kommit med posten till hemmet, men den intagne har ännu inte fått den. Hur bedömdes gärningen?',a:[
 [K4.iif,'Tingsrätten dömde för intrång i förvar, och hovrätten fastställde domen.'],
 [K4.bpt,'Försändelsen hade redan kommit fram till hemmet och förmedlades inte längre av postföretaget.'],
 ['@v03-tjanstefel','Domstolarna dömde för intrång i förvar.'],
 ['Inget brott, föreståndare får öppna de intagnas post','Domstolarna fann att hon olovligen hade öppnat försändelsen.']],s:'RH 2016:14'},
{t:'typ',k:'e',n:1,q:'En man misstänker att hans sambo döljer något. När hon är på jobbet bryter han upp hennes låsta skrivbordslåda med en skruvmejsel och läser hennes dagbok. Vilket brott?',a:[
 [K4.iif,'Han bereder sig olovligen tillgång till något som förvaras under lås.'],
 [K4.hfb,'Han bor själv i bostaden. Brottet gäller den låsta lådan.'],
 [K4.dai,'Dagboken är inte uppgifter för automatiserad behandling.'],
 ['Inget brott, sambor har inga hemligheter för varandra','Också en sambo kan begå intrång i förvar genom att bryta upp den andras låsta förvar.']],s:'BrB 4:9'},
{t:'typ',k:'e',n:1,q:'En kvinna tar ett igenklistrat brev som är adresserat till hennes granne ur grannens brevlåda, sprättar upp det, läser det och lägger tillbaka det. Vilket brott?',a:[
 [K4.iif,'Hon bryter olovligen ett brev. Brevet är redan utdelat, så 8 § om posthemlighet gäller inte.'],
 [K4.bpt,'Brevet förmedlas inte längre av postföretaget.'],
 ['@stold','Hon lägger tillbaka brevet och har inget uppsåt att tillägna sig det.'],
 [K4.ofr,'Den särskilda bestämmelsen om att olovligen bryta brev är intrång i förvar.']],s:'BrB 4:9'},
{t:'atal',n:2,q:'När får åklagare väcka åtal för intrång i förvar?',a:[
 ['Om målsäganden anger brottet till åtal eller om åtal är påkallat från allmän synpunkt','Det framgår av 4 kap. 11 §.'],
 ['Bara om målsäganden anger brottet till åtal och åtal dessutom är påkallat från allmän synpunkt','Villkoren är alternativa. Det räcker med ett av dem.'],
 ['Bara om åtal av särskilda skäl är påkallat från allmän synpunkt, oavsett om brottet har angetts','Det räcker att målsäganden anger brottet till åtal eller att åtal är påkallat från allmän synpunkt.'],
 ['Utan särskilda förutsättningar, eftersom brottet hör under allmänt åtal','För det här brottet gäller en särskild åtalsregel: angivelse eller att åtal är påkallat från allmän synpunkt.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har intrång i förvar?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 9 §.'],
 ['Böter','Också fängelse i högst två år ingår.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Fängelse i högst ett år','Böter ingår i straffskalan, och maximum är två år.']],s:'BrB 4:9'}]);
farre['v03-intrang-i-forvar']='Tre typexempel: ett läst hovrättsavgörande och två egna som följer lagtextens led.';

ny('v03-olovlig-avlyssning',[
{t:'typ',k:'e',n:1,q:'En man gömmer en inspelande mobiltelefon under sängen i sin före detta frus sovrum. Under en vecka spelar den in hennes samtal med sin nya partner. Mannen är själv aldrig i rummet. Vilket brott?',a:[
 [K4.oav,'Han tar olovligen och i hemlighet upp samtal mellan andra med ett tekniskt hjälpmedel för återgivning av ljud.'],
 [K4.kfo,'Det brottet gäller bild. Här tas ljud upp.'],
 [K4.bpt,'Samtalen förs i rummet och förmedlas inte i ett elektroniskt kommunikationsnät.'],
 [K4.ofr,'Den särskilda bestämmelsen om hemlig upptagning av andras samtal är olovlig avlyssning.']],s:'BrB 4:9 a'},
{t:'grans',n:2,q:'En kvinna spelar i hemlighet in ett samtal som hon själv deltar i. Är det olovlig avlyssning?',a:[
 ['Nej, bestämmelsen gäller samtal mellan andra som man själv inte deltar i','Det framgår av 4 kap. 9 a §.'],
 ['Ja, alla dolda inspelningar är straffbara','Den som själv deltar i samtalet omfattas inte.'],
 ['Ja, om motparten inte har gått med på det','Samtycke krävs inte när man själv deltar.'],
 ['Nej, eftersom bara myndigheter kan begå brottet','Bestämmelsen gäller alla.']],s:'BrB 4:9 a'},
{t:'atal',n:3,q:'När gäller särskilda åtalsregler för olovlig avlyssning?',a:[
 ['När avlyssningen inte har förövats på allmän plats','Då får åklagare väcka åtal bara om målsäganden anger brottet eller om åtal är påkallat från allmän synpunkt.'],
 ['Alltid','Olovlig avlyssning på allmän plats hör under allmänt åtal utan inskränkning.'],
 ['Aldrig','4 kap. 11 § begränsar åtalsrätten för avlyssning som inte har förövats på allmän plats.'],
 ['När avlyssningen har förövats på allmän plats','Det är tvärtom.']],s:'BrB 4:11'},
{t:'straff',n:1,q:'Vilken straffskala har olovlig avlyssning?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 9 a §.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst två år.'],
 ['Fängelse i högst fyra år','Böter ingår i straffskalan, och maximum är två år.']],s:'BrB 4:9 a'}]);
farre['v03-olovlig-avlyssning']='Ingen läst praxis om rubriceringen. Ett eget exempel som följer lagtextens rekvisit.';

ny('v15-brb4-9b',[
{t:'typ',k:'e',n:2,q:'En man skruvar fast en dold kamera i taket i ett omklädningsrum för att i hemlighet filma dem som byter om. En städare hittar kameran innan den har spelat in något. Vilket brott?',a:[
 [K4.f9b,'Han har anbringat ett tekniskt hjälpmedel med uppsåt att utföra brott enligt 6 a §, och något fullbordat brott har inte begåtts. Då döms för förberedelse enligt 4 kap. 9 b §.'],
 [K4.kfo,'Ingen bild har tagits upp, så brottet är inte fullbordat.'],
 ['Inget brott, kameran spelade aldrig in något','Redan att anbringa hjälpmedlet med det uppsåtet är straffbart enligt 4 kap. 9 b §.'],
 [K4.oav,'Kameran var avsedd att ta upp bild, och inget har tagits upp.']],s:'BrB 4:9 b'},
{t:'typ',k:'e',n:2,q:'En man tejpar fast en påslagen ljudinspelare under bordet i ett sammanträdesrum där ett annat företags styrelse ska ha ett slutet möte nästa dag. Han vill i hemlighet spela in vad som sägs. Inspelaren upptäcks och tas bort före mötet. Vilket brott?',a:[
 [K4.f9b,'Han har anbringat ett tekniskt hjälpmedel med uppsåt att utföra olovlig avlyssning enligt 9 a §, och något fullbordat brott har inte begåtts.'],
 [K4.oav,'Ingenting har avlyssnats eller tagits upp, så brottet är inte fullbordat.'],
 [K4.oin,'Frågan gäller inspelaren, inte hur han kom in i rummet.'],
 ['Inget brott förrän mötet har börjat','Redan att anbringa hjälpmedlet med det uppsåtet är straffbart.']],s:'BrB 4:9 b'},
{t:'grans',n:2,q:'Vad gäller enligt 4 kap. 9 b § om gärningsmannen också har hunnit fullborda brottet?',a:[
 ['Då döms för det fullbordade brottet och inte för förberedelse','Bestämmelsen gäller bara ”om han eller hon inte gjort sig skyldig till fullbordat brott”.'],
 ['Då döms för både förberedelse och fullbordat brott','Förberedelseansvaret är subsidiärt.'],
 ['Då döms bara för förberedelse','Det fullbordade brottet har företräde.'],
 ['Då är gärningen straffri','Det fullbordade brottet är straffbart.']],s:'BrB 4:9 b'},
{t:'straff',n:1,q:'Vilken straffskala gäller för förberedelse enligt 4 kap. 9 b §?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 9 b §.'],
 ['Böter','Också fängelse i högst två år ingår.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Fängelse i högst ett år','Böter ingår i straffskalan, och maximum är två år.']],s:'BrB 4:9 b'}]);
farre['v15-brb4-9b']='Ingen läst praxis. Två egna exempel som följer lagtextens rekvisit.';

ny('v03-dataintrang',[
{t:'typ',k:'p',n:1,q:'En polis gör sökningar på sig själv i polisens it-system. Sökningarna behövs inte för någon arbetsuppgift. Hur ska gärningen bedömas?',a:[
 [K4.dai,'HD dömde för dataintrång. En sökning är tillåten bara om den är nödvändig för en arbetsuppgift. Annars sker den olovligen.'],
 ['Inget brott, han sökte bara på sig själv','HD fann att också sökningar på den egna personen sker olovligen när de inte behövs i tjänsten.'],
 ['@v03-tjanstefel','HD dömde för dataintrång.'],
 ['@v03-brott-mot-tystnadsplikt','Han röjde ingenting. Brottet ligger i att han olovligen beredde sig tillgång till uppgifterna.']],s:'NJA 2014 s. 221'},
{t:'typ',k:'p',n:2,q:'En polis har behörighet att söka i polisens register. Han gör minst sju sökningar på en privatperson trots att det inte behövs för hans arbetsuppgifter. Han säger att sökningarna inte gav honom några uppgifter. Hur ska gärningen bedömas?',a:[
 [K4.dai,'Hovrätten dömde för dataintrång. Sökningarna skedde olovligen, och påståendet att de inte gav någon information godtogs inte utan stöd av andra omständigheter.'],
 ['Inget brott, han hade behörighet till registren','Behörigheten gäller bara sökningar som behövs i tjänsten.'],
 ['Försök till dataintrång','Hovrätten dömde för fullbordat brott.'],
 ['@v03-tjanstefel','Hovrätten dömde för dataintrång.']],s:'RH 2000:90'},
{t:'typ',k:'e',n:1,q:'En man gissar lösenordet till sin före detta flickväns e-postkonto, loggar in och läser igenom hennes mejl från det senaste året. Vilket brott?',a:[
 [K4.dai,'Han bereder sig olovligen tillgång till uppgifter som är avsedda för automatiserad behandling.'],
 [K4.bpt,'Mejlen är redan mottagna och lagrade på kontot. De förmedlas inte längre i nätet.'],
 [K4.iif,'Intrång i förvar gäller brev och sådant som förvaras förseglat eller under lås. För uppgifter i datorsystem tillämpas bestämmelsen om dataintrång.'],
 [K4.oid,'Han utger sig inte för att vara henne på ett sätt som orsakar henne skada. Han läser hennes mejl.']],s:'BrB 4:9 c'},
{t:'typ',k:'e',n:2,q:'En sjuksköterska öppnar av nyfikenhet sin grannes patientjournal i sjukhusets journalsystem. Hon deltar inte i vården av grannen och har inget arbetsskäl. Vilket brott?',a:[
 [K4.dai,'Hon bereder sig olovligen tillgång till uppgifter som är avsedda för automatiserad behandling. Behörighet till systemet ger inte rätt att läsa journaler utan arbetsskäl.'],
 ['@v03-brott-mot-tystnadsplikt','Hon har inte röjt något för någon annan. Brottet ligger i att hon olovligen läser journalen.'],
 ['Inget brott, hon har behörighet till journalsystemet','Behörigheten gäller bara det som behövs i arbetet, jämför NJA 2014 s. 221.'],
 [K4.oii,'Hon sprider ingenting.']],s:'BrB 4:9 c'},
{t:'stadie',n:3,q:'När är försök och förberedelse till dataintrång straffbart?',a:[
 ['När brottet, om det hade fullbordats, inte skulle ha varit att anse som ringa','Det framgår av 4 kap. 10 §. För grovt dataintrång gäller detsamma utan den begränsningen.'],
 ['Alltid, oavsett hur allvarligt det fullbordade brottet hade varit','Förstadier till gärningar som hade varit ringa är undantagna.'],
 ['Bara när brottet, om det hade fullbordats, skulle ha varit grovt','Det räcker att brottet inte skulle ha varit att anse som ringa.'],
 ['Aldrig, eftersom dataintrång är fullbordat redan genom intrånget','Försök och förberedelse är straffbara om brottet inte skulle ha varit ringa.']],s:'BrB 4:10'},
{t:'straff',n:1,q:'Vilken straffskala har dataintrång av normalgraden?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 4 kap. 9 c § första stycket.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Fängelse i lägst ett och högst åtta år','Det är straffskalan för grovt dataintrång.'],
 ['Böter','Också fängelse i högst två år ingår.']],s:'BrB 4:9 c'}]);
farre['v03-dataintrang']='Fyra typexempel: två lästa avgöranden och två egna. Fler lästa avgöranden med fällande dom om rubriceringen finns inte.';

ny('v03-grovt-dataintrang',[
{t:'typ',k:'e',n:2,q:'En man tar sig in i ett regionsjukhus datasystem och krypterar samtliga patientjournaler och system för läkemedel. Under en vecka måste operationer ställas in och patienter flyttas till andra sjukhus. Han kräver betalning för att låsa upp uppgifterna. Hur ska det enligt 4 kap. rubriceras att han tar sig in i systemet och krypterar uppgifterna?',a:[
 [K4.gdai,'Gärningen har orsakat allvarlig skada, avsett ett stort antal uppgifter och varit av särskilt farlig art. Det är de omständigheter som särskilt ska beaktas enligt 4 kap. 9 c § andra stycket.'],
 [K4.dai,'Allvarlig skada, ett stort antal uppgifter och särskild farlighet ska särskilt beaktas, och här finns alla.'],
 ['@v03-sabotage','Frågan gäller intrånget i systemet, som är grovt dataintrång.'],
 ['Enbart utpressning','Kravet på betalning kan vara ett eget brott, men intrånget och krypteringen är grovt dataintrång.']],s:'BrB 4:9 c'},
{t:'straff',n:1,q:'Vilken straffskala har grovt dataintrång?',a:[
 ['Fängelse i lägst ett och högst åtta år','Det framgår av 4 kap. 9 c § andra stycket i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst sex år','Det var den tidigare straffskalan. Den har skärpts.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst två och högst tio år','Straffskalan är ett till åtta år.']],s:'BrB 4:9 c'}]);
farre['v03-grovt-dataintrang']='Ingen läst praxis om den grova graden, och straffskalan ändrades 2026. Ett eget exempel där samtliga uppräknade omständigheter finns.';


// ---------- Brottsbalken 9 kap. ----------
const K9={bed:'@bedrageri',rbed:'@ringa-bedrageri',gbed:'@grovt-bedrageri',gfb:'@v04-grovt-fordringsbedrageri',obb:'@v05-olovlig-befattning-med-betalningsverktyg',gobb:'@v05-grov-olovlig-befattning-med-betalningsverktyg',fkp:'@v04-foretagskapning',utp:'@v03-utpressning',gutp:'@v03-grov-utpressning',rutp:'@v04-ringa-utpressning',ock:'@v03-ocker',gock:'@v04-grovt-ocker',hal:'@v03-haleri',ghal:'@v03-grovt-haleri',hfs:'@v03-haleriforseelse',uhl:'@v04-utforselhaleri',guhl:'@v04-grovt-utforselhaleri',orf:'@v05-oredligt-forfarande',svi:'@v05-svindleri',gsvi:'@v05-grovt-svindleri',rsvi:'@v05-ringa-svindleri',okp:'@v05-ockerpantning'};

ny('bedrageri',[
{t:'typ',k:'p',n:2,q:'En bostadsrätt säljs genom budgivning. Säljarnas dotter lägger flera bud utan att ha någon avsikt att köpa, bara för att driva upp priset. Köparna betalar till slut 3 260 000 kronor. Det högsta verkliga budet från någon annan var 3 000 000 kronor. Hur ska dotterns gärning bedömas?',a:[
 [K9.bed,'HD fann att de falska buden var ett vilseledande som satte den ordnade budgivningen ur spel. Det innebar skada för köparna och vinning för säljarna.'],
 ['Inget brott, eftersom det inte går att visa vad priset annars hade blivit','HD fann att frågan om bostadsrättens marknadsvärde saknar betydelse. Att den ordnade budgivningen sattes ur spel var i sig en ekonomisk skada för köparna.'],
 [K9.orf,'Oredligt förfarande gäller när vinning saknas. Här innebar gärningen vinning för säljarna.'],
 [K9.svi,'Svindleri gäller vilseledande uppgifter som sprids bland allmänheten för att påverka priset. Här vilseleddes bestämda köpare i en enskild affär.']],s:'NJA 2016 s. 39'},
{t:'typ',k:'p',n:2,q:'Banken har av misstag fört in ett för högt saldo i en kunds bankbok. Kunden vet om felet. Han går till banken, visar upp bankboken och tar ut 20 000 kronor mer än han har på kontot. Hur ska gärningen bedömas?',a:[
 [K9.bed,'HD dömde för bedrägeri. Genom att visa upp bankboken vid uttaget vilseledde han banken om sitt tillgodohavande.'],
 ['Inget brott, felet var bankens','Han utnyttjade felet genom att aktivt visa upp bankboken för att få ut pengarna.'],
 ['@v03-olovligt-forfogande','Han hade inte pengarna i sin besittning. Han fick banken att betala ut dem genom vilseledande.'],
 [K9.rbed,'HD dömde för bedrägeri av normalgraden.']],s:'NJA 1993 s. 274'},
{t:'typ',k:'e',n:1,q:'En man annonserar ut en mobiltelefon som han inte har. En köpare swishar 4 000 kronor i förskott. Mannen blockerar köparen och skickar aldrig något, vilket var hans plan från början. Vilket brott?',a:[
 [K9.bed,'Han förmår genom vilseledande köparen att betala, vilket innebär vinning för honom och skada för köparen.'],
 ['@stold','Han tar inte pengarna. Köparen lämnar dem själv ifrån sig på grund av vilseledandet.'],
 [K9.orf,'Oredligt förfarande gäller ”i annat fall” och kräver ingen vinning. Här finns både vinning och skada.'],
 ['@v03-olovligt-forfogande','Det brottet gäller den som har något i sin besittning med skyldighet mot någon annan. Här lurades pengarna till honom från början.']],s:'BrB 9:1'},
{t:'typ',k:'e',n:1,q:'En kvinna beställer möbler för 45 000 kronor mot faktura. Redan när hon beställer har hon bestämt sig för att aldrig betala, och hon vet att hon saknar pengar. Möblerna levereras, och hon betalar inte. Vilket brott?',a:[
 [K9.bed,'Hon vilseleder säljaren om sin vilja och förmåga att betala och förmår säljaren att leverera, vilket innebär vinning för henne och skada för säljaren.'],
 ['Inget brott, det är bara en obetald skuld','Att inte betala en skuld är inget brott, men att beställa utan att från början ha vilja och förmåga att betala är ett vilseledande.'],
 ['@stold','Möblerna lämnas frivilligt till henne på grund av vilseledandet.'],
 [K9.ock,'Ocker gäller den som utnyttjar någons trångmål, oförstånd, lättsinne eller beroendeställning.']],s:'BrB 9:1'},
{t:'typ',k:'e',n:2,q:'En it-tekniker som inte arbetar med löner går in i arbetsgivarens lönesystem och ändrar sin egen månadslön så att systemet automatiskt betalar ut 5 000 kronor för mycket till honom varje månad. Ingen människa granskar utbetalningarna. Vilket förmögenhetsbrott?',a:[
 [K9.bed,'Enligt andra stycket döms för bedrägeri också den som olovligen påverkar resultatet av en automatisk informationsbehandling så att det innebär vinning för honom och skada för någon annan.'],
 ['Inget bedrägeri, eftersom ingen människa blev vilseledd','Andra stycket kräver inte att någon människa vilseleds.'],
 ['@stold','Pengarna betalas ut av systemet. Han tar dem inte ur någons besittning.'],
 [K9.obb,'Han använder inget betalningsverktyg. Han ändrar en uppgift i lönesystemet.']],s:'BrB 9:1'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid bedrägeri av normalgraden?',a:[
 ['Försök och förberedelse','Det framgår av 9 kap. 11 §. Stämpling är straffbar bara vid grovt bedrägeri.'],
 ['Försök, förberedelse och stämpling','Stämpling nämns bara för grovt bedrägeri.'],
 ['Bara försök','Också förberedelse är straffbar.'],
 ['Inga','Försök och förberedelse är straffbart enligt 9 kap. 11 §.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har bedrägeri av normalgraden?',a:[
 ['Fängelse i högst två år','Det framgår av 9 kap. 1 §.'],
 ['Böter eller fängelse i högst sex månader','Det är straffskalan för ringa bedrägeri.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt bedrägeri.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan för normalgraden.']],s:'BrB 9:1'}]);
farre['bedrageri']='Fem typexempel: två lästa HD-avgöranden och tre egna där vilseledandet, vinningen och skadan anges uttryckligen. Äldre avgöranden om kontokort utan täckning används inte, eftersom betalningstekniken är en annan i dag.';

ny('ringa-bedrageri',[
{t:'typ',k:'p',n:2,q:'En man knyter ett snöre runt ett tiokronorsmynt, stoppar myntet i en parkeringsautomat, får ut en parkeringsbiljett och drar sedan upp myntet igen. Hur ska gärningen bedömas?',a:[
 [K9.rbed,'Hovrätten bedömde gärningen som det som då hette bedrägligt beteende och i dag heter ringa bedrägeri. Skadan var obetydlig, och förfarandet var inte så förslaget att brottet skulle bedömas som bedrägeri av normalgraden.'],
 [K9.bed,'Hovrätten fann att brottet var ringa med hänsyn till skadans omfattning och övriga omständigheter.'],
 ['@stold','Han fick ut biljetten genom att påverka automaten, och hovrätten bedömde gärningen enligt 9 kap.'],
 ['Inget brott, det var bara tio kronor','Också små belopp omfattas. Gärningen var ett ringa brott.']],s:'RH 1996:160'},
{t:'typ',k:'e',n:1,q:'En man äter en trerättersmiddag för 650 kronor på en restaurang. När notan kommer går han på toaletten och smiter sedan ut genom bakdörren. Han har inte sagt något osant till personalen. Vilket brott?',a:[
 [K9.rbed,'Enligt 9 kap. 2 § andra stycket döms den som utan att göra rätt för sig tillgodogör sig förtäring som tillhandahålls under förutsättning av kontant betalning, oavsett om han vilseleder någon eller inte.'],
 ['Inget brott, han vilseledde ingen','Andra stycket gäller oavsett om någon vilseleds eller inte.'],
 ['@ringa-stold','Maten serverades frivilligt till honom. Den särskilda regeln om att inte göra rätt för sig finns i 9 kap. 2 §.'],
 [K9.bed,'Värdet är ringa, och då tillämpas 9 kap. 2 § andra stycket.']],s:'BrB 9:2'},
{t:'typ',k:'e',n:1,q:'En kvinna åker taxi hem från krogen. Resan kostar 300 kronor. När bilen stannar öppnar hon dörren och springer därifrån utan att betala. Vilket brott?',a:[
 [K9.rbed,'Hon tillgodogör sig transport som tillhandahålls under förutsättning av kontant betalning utan att göra rätt för sig.'],
 ['@v03-egenmaktigt-forfarande','Hon tar ingen sak och rubbar ingen besittning. Den särskilda regeln finns i 9 kap. 2 § andra stycket.'],
 [K9.orf,'Oredligt förfarande kräver vilseledande och gäller ”i annat fall”. Här finns en särskild regel.'],
 ['Inget brott, bara en civilrättslig skuld','Att tillgodogöra sig transport utan att göra rätt för sig är straffbart enligt 9 kap. 2 § andra stycket.']],s:'BrB 9:2'},
{t:'grans',n:2,q:'När gäller andra stycket i 9 kap. 2 § inte, trots att någon har låtit bli att göra rätt för sig?',a:[
 ['När gärningen avser ett värde som inte är ringa och i övrigt är sådan som avses i 1 §','Då döms i stället för bedrägeri.'],
 ['När gärningen sker på en restaurang eller ett hotell','Andra stycket gäller inte när gärningen avser ett värde som inte är ringa och i övrigt är sådan som avses i 1 §.'],
 ['När ingen människa har blivit vilseledd, till exempel vid en automat','Andra stycket gäller inte när gärningen avser ett värde som inte är ringa och i övrigt är sådan som avses i 1 §.'],
 ['När personen har haft för avsikt att betala vid ett senare tillfälle','Andra stycket gäller inte när gärningen avser ett värde som inte är ringa och i övrigt är sådan som avses i 1 §.']],s:'BrB 9:2'},
{t:'atal',n:3,q:'Vad gäller för åtal för ringa bedrägeri enligt 9 kap. 2 § andra stycket, till exempel att smita från en restaurangnota?',a:[
 ['Åklagare får väcka åtal bara om åtal är motiverat från allmän synpunkt','Det framgår av 9 kap. 12 § andra stycket.'],
 ['Åklagare får väcka åtal utan särskilda förutsättningar','Åtal får väckas bara om det är motiverat från allmän synpunkt.'],
 ['Åklagare får väcka åtal bara om målsäganden anger brottet','Angivelse är inte villkoret. Åtal får väckas om det är motiverat från allmän synpunkt.'],
 ['Bara målsäganden får väcka åtal, eftersom brottet är ringa','Åklagare får väcka åtal om det är motiverat från allmän synpunkt.']],s:'BrB 9:12'},
{t:'stadie',n:2,q:'Är försök till ringa bedrägeri straffbart?',a:[
 ['Nej, 9 kap. 11 § nämner bara bedrägeri och grovt bedrägeri','Ringa bedrägeri finns inte med i uppräkningen.'],
 ['Ja, alltid','Ringa bedrägeri nämns inte i 9 kap. 11 §.'],
 ['Ja, om värdet överstiger 500 kronor','Någon sådan regel finns inte.'],
 ['Ja, men bara förberedelse','Varken försök eller förberedelse till ringa bedrägeri är straffbart.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har ringa bedrägeri?',a:[
 ['Böter eller fängelse i högst sex månader','Det framgår av 9 kap. 2 §.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst sex månader.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är sex månader.']],s:'BrB 9:2'}]);
farre['ringa-bedrageri']='Tre typexempel: ett läst hovrättsavgörande och två egna som följer lagtextens uppräkning i andra stycket.';

ny('grovt-bedrageri',[
{t:'typ',k:'p',n:2,q:'En man ansöker om bostadslån hos en bank. Han lämnar oriktiga uppgifter om sin lön och anställning och bifogar falska handlingar som styrker dem. Banken beviljar lånet och betalar ut det. Han betalar därefter ränta och amortering enligt villkoren, och banken har pant i bostadsrätten. Hur ska gärningen bedömas?',a:[
 [K9.gbed,'HD dömde för grovt bedrägeri medelst brukande av falsk urkund. Skada uppkom redan genom att lånet var mer riskfyllt än banken hade anledning att räkna med, och brottet var grovt särskilt eftersom falska handlingar hade använts.'],
 ['Inget brott, eftersom banken inte har förlorat några pengar','HD fann att skadan ligger i den ökade risken för förlust. Att lånet sköts och att det finns pant saknar betydelse.'],
 [K9.bed,'HD bedömde brottet som grovt, särskilt med hänsyn till att falska handlingar hade använts.'],
 ['Enbart brukande av falsk urkund','HD dömde för grovt bedrägeri medelst brukande av falsk urkund.']],s:'NJA 2024 s. 763'},
{t:'typ',k:'e',n:2,q:'En grupp ringer under ett halvår upp hundratals personer över 80 år, utger sig för att arbeta på deras bank och får dem att logga in med bank-id ”för att stoppa en misstänkt överföring”. Gruppen arbetar med manus och fördelade roller och tömmer på det sättet ett femtiotal konton på sammanlagt sex miljoner kronor. Hur ska gärningarna rubriceras?',a:[
 [K9.gbed,'Gärningarna har ingått i en brottslighet som utövats i organiserad form och systematiskt, har avsett betydande värde och har på ett hänsynslöst sätt utnyttjat offrens utsatta ställning. Det är omständigheter som särskilt ska beaktas enligt 9 kap. 3 §.'],
 [K9.bed,'Organiserad och systematisk brottslighet, betydande värde och hänsynslöst utnyttjande av utsatta offer ska särskilt beaktas, och här finns alla.'],
 [K9.gfb,'Det brottet gäller betalningsuppmaningar som riktas till en vidare krets. Här vilseleds varje person i ett samtal till en överföring.'],
 [K9.gutp,'Offren tvingas inte. De vilseleds.']],s:'BrB 9:3'},
{t:'grans',n:3,q:'Minimistraffet för grovt bedrägeri höjdes 2026 från sex månader till ett år. Var det avsett att flytta gränsen mellan bedrägeri och grovt bedrägeri?',a:[
 ['Nej, höjningen är inte avsedd att påverka gränsdragningen utan att höja straffnivån för de gärningar som är grova','Det uttalas i författningskommentaren.'],
 ['Ja, gränsen höjdes så att färre gärningar ska bedömas som grova','Förarbetena säger att gränsdragningen inte ska påverkas.'],
 ['Ja, gränsen sänktes så att fler gärningar ska bedömas som grova','Förarbetena säger att gränsdragningen inte ska påverkas.'],
 ['Förarbetena tar inte ställning till hur gränsen påverkas','Frågan behandlas uttryckligen i författningskommentaren.']],s:'prop. 2025/26:218 s. 191'},
{t:'atal',n:3,q:'Gäller inskränkningen i åklagarens åtalsrätt vid brott mot närstående enligt 8 kap. 13 § också för grovt bedrägeri?',a:[
 ['Nej, grovt bedrägeri och grov utpressning är undantagna','Det framgår av 9 kap. 12 § första stycket.'],
 ['Ja, för alla brott i 9 kap.','Grovt bedrägeri och grov utpressning är undantagna.'],
 ['Ja, men bara mellan makar','Undantaget för grovt bedrägeri gäller generellt.'],
 ['Nej, inskränkningen gäller inget brott i 9 kap.','Den gäller övriga brott i kapitlet.']],s:'BrB 9:12'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid grovt bedrägeri?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 9 kap. 11 §.'],
 ['Bara försök och förberedelse','Stämpling till grovt bedrägeri är också straffbar.'],
 ['Bara försök','Också förberedelse och stämpling är straffbart.'],
 ['Inga','Alla tre förstadierna är straffbara.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har grovt bedrägeri?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 9 kap. 3 § i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst sex år','Det var straffskalan före den 1 augusti 2026.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst två och högst åtta år','Det är straffskalan för grov utpressning.']],s:'BrB 9:3'}]);
farre['grovt-bedrageri']='Två typexempel: ett läst HD-avgörande och ett eget där flera kvalifikationsgrunder finns samtidigt. Gränsen i övrigt är en helhetsbedömning.';

ny('v04-grovt-fordringsbedrageri',[
{t:'typ',k:'f',n:2,q:'En man skickar fakturor på 1 900 kronor vardera till 3 000 småföretag för en ”katalogtjänst” som inget av dem har beställt. Fakturorna är utformade så att mottagarna ska tro att de har en skuld. Posten stoppar hela utskicket på grund av fel porto, så ingen faktura kommer fram. Vilket brott?',a:[
 [K9.gfb,'Han har till en vidare krets riktat betalningsuppmaningar i syfte att vilseleda, och förfarandet avser betydande värde. Enligt förarbetena är brottet fullbordat när uppmaningarna har avsänts, även om de stoppas på vägen.'],
 ['Försök till grovt fordringsbedrägeri','Brottet är enligt förarbetena fullbordat även om uppmaningarna inte når mottagarna.'],
 ['Försök till bedrägeri mot vart och ett av företagen','Den särskilda bestämmelsen i 9 kap. 3 a § gör att varje mottagare inte behöver utredas för sig.'],
 [K9.svi,'Svindleri gäller vilseledande uppgifter för att påverka priset på egendom, inte bluffakturor.']],s:'prop. 2016/17:131 s. 97, BrB 9:3 a'},
{t:'grans',n:2,q:'En person skickar tre mycket stora bluffakturor till tre olika företag. Är det grovt fordringsbedrägeri?',a:[
 ['Nej, ett fåtal betalningsuppmaningar är inte riktade till en vidare krets','Det gäller även om beloppet är mycket stort. Enligt förarbetena kan i stället bedrägeri, grovt bedrägeri eller försök till sådana brott komma i fråga.'],
 ['Ja, eftersom beloppet sammanlagt är betydande','Kravet på en vidare krets är inte uppfyllt.'],
 ['Ja, alla bluffakturor till företag omfattas','Uppmaningarna ska ha riktats till ett större antal mottagare.'],
 ['Nej, eftersom företag inte kan vara brottsoffer','Företag kan vara mottagare. Skälet är att kretsen är för liten.']],s:'prop. 2016/17:131 s. 97'},
{t:'grans',n:3,q:'Måste någon ha betalat för att grovt fordringsbedrägeri ska vara fullbordat?',a:[
 ['Nej, det räcker att uppmaningarna har riktats till en vidare krets och avser betydande värde','Lagtexten kräver bara ett syfte att vilseleda till en handling som innebär vinning och skada.'],
 ['Ja, minst en mottagare måste ha betalat','Någon betalning krävs inte.'],
 ['Ja, betalningarna måste uppgå till betydande värde','Det är förfarandet som ska avse betydande värde, inte de faktiska betalningarna.'],
 ['Nej, men minst en mottagare måste ha läst uppmaningen','Uppmaningarna behöver enligt förarbetena inte ens ha nått mottagarna.']],s:'BrB 9:3 a'},
{t:'stadie',n:3,q:'Vilket förstadium till grovt fordringsbedrägeri är straffbart enligt 9 kap. 11 §?',a:[
 ['Förberedelse','Det framgår av sista meningen i 9 kap. 11 § första stycket i dess nuvarande lydelse.'],
 ['Försök, förberedelse och stämpling','Bara förberedelse nämns för grovt fordringsbedrägeri.'],
 ['Bara stämpling','Det är förberedelse som nämns.'],
 ['Inget','Förberedelse är straffbar.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har grovt fordringsbedrägeri?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 9 kap. 3 a § i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst sex år','Det var straffskalan före den 1 augusti 2026.'],
 ['Fängelse i högst två år','Brottet finns bara i grov form, med ett till sex års fängelse.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.']],s:'BrB 9:3 a'}]);
farre['v04-grovt-fordringsbedrageri']='Brottet infördes 2017 och saknar läst praxis. Ett exempel som bygger på förarbetenas egna uttalanden.';

ny('v05-olovlig-befattning-med-betalningsverktyg',[
{t:'typ',k:'f',n:2,q:'En man ringer upp en kvinna, säger att han arbetar på hennes bank och får henne att legitimera sig med bank-id två gånger. På det sättet kopplar han sin egen Swish-app till hennes bankkonto. Han har ännu inte fört över några pengar. Vilket brott har han begått genom detta?',a:[
 [K9.obb,'Han har olovligen införskaffat ett betalningsverktyg. Förarbetena använder just detta exempel och anger att brottet är fullbordat när appen har kopplats till kontot. Skada eller vinning krävs inte.'],
 ['Inget fullbordat brott, eftersom inga pengar har förts över','Punkten 1 kräver varken skada eller vinning.'],
 [K9.fkp,'Företagskapning gäller juridiska personers identitetsuppgifter.'],
 ['@v03-olovlig-identitetsanvandning','Han har skaffat sig ett verktyg för att föra över pengar, och det träffas av 9 kap. 3 c §.']],s:'prop. 2020/21:73 s. 32, BrB 9:3 c'},
{t:'typ',k:'f',n:2,q:'En man har kommit över andras kortuppgifter. Han präglar och kodar egna plastkort med uppgifterna för att kunna handla med dem i butiker. Polisen hittar korten innan något av dem har använts. Vilket brott?',a:[
 [K9.obb,'Han har för bedräglig användning framställt falska betalningsverktyg. Förarbetena nämner just att tillverka ett kontokort med olovligen åtkomna kortuppgifter.'],
 ['Inget brott förrän korten har använts','Framställningen för bedräglig användning är straffbar i sig enligt punkten 2.'],
 ['@v03-urkundsforfalskning','Den särskilda bestämmelsen om falska betalningsverktyg finns i 9 kap. 3 c §.'],
 [K9.hal,'Häleri gäller befattning med sådant som har frånhänts någon genom brott. Här framställer han själv falska kort.']],s:'prop. 2020/21:73 s. 32, BrB 9:3 c'},
{t:'grans',n:2,q:'Vad menas med betalningsverktyg i 9 kap. 3 c §?',a:[
 ['Skyddade verktyg, handlingar eller uppgifter som ger möjlighet att överföra pengar eller ett penningvärde','Det är legaldefinitionen i andra stycket. Både fysiska kort och till exempel Swish omfattas.'],
 ['Bara fysiska kontokort och de koder som hör till dem','Begreppet är vidare: skyddade verktyg, handlingar eller uppgifter som ger möjlighet att överföra pengar eller ett penningvärde.'],
 ['Sedlar, mynt och andra kontanta betalningsmedel','Kontanter är inte betalningsverktyg i bestämmelsens mening.'],
 ['Alla handlingar som har ett ekonomiskt värde, till exempel skuldebrev och kvitton','Det ska vara skyddade verktyg, handlingar eller uppgifter som ger möjlighet att överföra pengar eller ett penningvärde.']],s:'BrB 9:3 c'},
{t:'grans',n:3,q:'När ska det inte dömas enligt 9 kap. 3 c § trots att rekvisiten är uppfyllda?',a:[
 ['När gärningen är belagd med samma eller strängare straff enligt någon annan bestämmelse i brottsbalken','Det framgår av sista stycket. Bestämmelsen är alltså subsidiär till exempelvis stöld och bedrägeri.'],
 ['När betalningsverktyget aldrig har använts för någon betalning','Bestämmelsen är subsidiär: den gäller inte när gärningen är belagd med samma eller strängare straff enligt någon annan bestämmelse i brottsbalken.'],
 ['När gärningsmannen inte har fått någon vinning av befattningen','Bestämmelsen är subsidiär: den gäller inte när gärningen är belagd med samma eller strängare straff enligt någon annan bestämmelse i brottsbalken.'],
 ['När verktyget tillhör en närstående till gärningsmannen','Bestämmelsen är subsidiär: den gäller inte när gärningen är belagd med samma eller strängare straff enligt någon annan bestämmelse i brottsbalken.']],s:'BrB 9:3 c'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid olovlig befattning med betalningsverktyg?',a:[
 ['Försök och förberedelse','Det framgår av 9 kap. 11 §.'],
 ['Försök, förberedelse och stämpling','Stämpling nämns inte för det här brottet.'],
 ['Bara försök','Också förberedelse är straffbar.'],
 ['Inga','Försök och förberedelse är straffbart.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har olovlig befattning med betalningsverktyg av normalgraden?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 9 kap. 3 c § första stycket.'],
 ['Fängelse i högst två år','Också böter ingår i straffskalan.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt brott.']],s:'BrB 9:3 c'}]);
farre['v05-olovlig-befattning-med-betalningsverktyg']='Brottet infördes 2021 och saknar läst praxis om rubriceringen. Två exempel direkt ur förarbetena. Egna exempel undviks eftersom bestämmelsen är subsidiär.';

ny('v05-grov-olovlig-befattning-med-betalningsverktyg',[
{t:'grans',n:3,q:'På vilket sätt skiljer sig värdepunkten vid grov olovlig befattning med betalningsverktyg från den vid grovt bedrägeri?',a:[
 ['Det räcker att gärningen har ”kunnat medföra” synnerligen kännbar skada','Vid grovt bedrägeri ska gärningen ha ”inneburit” synnerligen kännbar skada. Här krävs ingen inträffad skada.'],
 ['Värdet saknar betydelse för om brottet är grovt','Betydande värde är en av punkterna.'],
 ['Skadan måste faktiskt ha uppgått till betydande värde','Det räcker att gärningen har kunnat medföra synnerligen kännbar skada.'],
 ['Det finns ingen skillnad mellan bestämmelserna','Lagtexterna är olika formulerade i den delen.']],s:'BrB 9:3 c och 9:3'},
{t:'straff',n:1,q:'Vilken straffskala har grov olovlig befattning med betalningsverktyg?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 9 kap. 3 c § tredje stycket i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst sex år','Det var straffskalan före den 1 augusti 2026.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst två och högst åtta år','Straffskalan är ett till sex år.']],s:'BrB 9:3 c'}]);
farre['v05-grov-olovlig-befattning-med-betalningsverktyg']='Ingen läst praxis om den grova graden, och gränsen är en helhetsbedömning. Därför finns inga typexempel, bara frågor om kvalifikationsgrunderna.';

ny('v04-foretagskapning',[
{t:'typ',k:'f',n:2,q:'En man skickar in en anmälan till Bolagsverket om att han har valts till ny styrelseledamot i ett aktiebolag som han inte har något med att göra. Avsikten är att som registrerad företrädare kunna tömma bolagets konton. Bolaget får lägga tid och pengar på att få registreringen rättad. Vilket brott har han begått redan genom anmälan?',a:[
 [K9.fkp,'Han använder i vinningssyfte olovligen en juridisk persons identitetsuppgifter genom att utge sig för att företräda den, och det ger upphov till olägenhet för bolaget. Förarbetena beskriver detta som ett typfall.'],
 ['@v03-olovlig-identitetsanvandning','Det brottet skyddar fysiska personers identitetsuppgifter. För juridiska personer gäller företagskapning.'],
 [K9.bed,'Ingen förmögenhetsöverföring har skett ännu. Företagskapning kräver bara vinningssyfte, inte att vinning har uppkommit.'],
 ['Inget brott förrän pengar har tagits','Det räcker att förmögenhetsöverföringen är avsedd.']],s:'prop. 2024/25:8 s. 87, BrB 9:3 d'},
{t:'grans',n:2,q:'På vilka två sätt skiljer sig företagskapning från olovlig identitetsanvändning?',a:[
 ['Företagskapning gäller juridiska personers identitetsuppgifter och kräver ett syfte att bereda sig eller någon annan vinning','Olovlig identitetsanvändning gäller fysiska personer och kräver inget vinningssyfte.'],
 ['Företagskapning gäller bara aktiebolag och kräver att bolaget lider ekonomisk skada','Skillnaderna är att företagskapning gäller juridiska personers identitetsuppgifter och kräver vinningssyfte.'],
 ['Företagskapning kan bara begås av den som är eller har varit anställd i företaget','Skillnaderna är att företagskapning gäller juridiska personers identitetsuppgifter och kräver vinningssyfte.'],
 ['Företagskapning gäller fysiska personers uppgifter men kräver att de används i näringsverksamhet','Företagskapning gäller juridiska personers identitetsuppgifter och kräver vinningssyfte.']],s:'prop. 2024/25:8 s. 87'},
{t:'grans',n:3,q:'Måste gärningsmannen visa upp en förfalskad fullmakt eller liknande för att ha ”utgett sig för att företräda” en juridisk person?',a:[
 ['Nej, det kan räcka med ett påstående, uttryckligt eller underförstått','Enligt förarbetena krävs ingen handling som ger sken av behörighet.'],
 ['Ja, en falsk handling krävs alltid','Förarbetena anger att ett påstående kan räcka.'],
 ['Ja, och den måste vara registrerad hos Bolagsverket','Något sådant krav finns inte.'],
 ['Nej, men han måste ha varit anställd tidigare','Något sådant krav finns inte.']],s:'prop. 2024/25:8 s. 87'},
{t:'straff',n:1,q:'Vilken straffskala har företagskapning?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 9 kap. 3 d §.'],
 ['Fängelse i högst två år','Också böter ingår i straffskalan.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Fängelse i lägst sex månader och högst sex år','Straffskalan är böter eller fängelse i högst två år.']],s:'BrB 9:3 d'}]);
farre['v04-foretagskapning']='Brottet infördes den 1 januari 2025 och saknar praxis. Ett exempel som förarbetena beskriver som typfall.';

ny('v03-utpressning',[
{t:'typ',k:'p',n:2,q:'En man vill ha betalt av en affärsbekant och ger en okänd person i uppdrag att ordna det. Den okände tar sig maskerad in i den bekantes bostad, riktar vapen och kniv mot honom och kräver att han betalar. Två dagar senare, efter att ha talat med sin fru, med en polis och med uppdragsgivaren, betalar den bekante 17 500 kronor av rädsla. Hur ska gärningen bedömas?',a:[
 [K9.utp,'HD fann att faran inte var omedelbart överhängande i förhållande till betalningen, som skedde två dagar senare. Det var därför inte trängande fara som vid rån, och gärningen bedömdes som utpressning av normalgraden.'],
 ['@ran','HD fann att det inte var trängande fara, eftersom betalningen skedde två dagar efter den akuta situationen.'],
 [K9.gutp,'HD fann att varken skadan eller tvånget, om än allvarligt, gjorde brottet grovt enligt då gällande rätt.'],
 ['@v03-olaga-tvang','Tvånget ledde till en betalning som innebar vinning och skada. Då är det utpressning.']],s:'NJA 1997 s. 507'},
{t:'typ',k:'e',n:1,q:'En man går in på en restaurang och säger till ägaren: ”Du betalar 50 000 kronor till oss senast fredag. Annars brinner det här.” Ägaren är skyldig honom ingenting. På fredagen lämnar ägaren över pengarna av rädsla. Vilket brott?',a:[
 [K9.utp,'Han förmår genom olaga tvång, här ett besked om brottslig gärning, ägaren till en betalning som innebär vinning för honom och skada för ägaren.'],
 ['@ran','Rån kräver våld eller trängande fara. Här gällde beskedet något som skulle hända senare, och betalningen skedde flera dagar efteråt.'],
 ['@v03-olaga-tvang','När tvånget leder till en förmögenhetsöverföring med vinning och skada är det utpressning.'],
 [K9.bed,'Ägaren blev inte vilseledd. Han blev tvingad.']],s:'BrB 9:4'},
{t:'typ',k:'e',n:1,q:'En man har fått nakenbilder av en kvinna. Han skriver till henne: ”Swisha 10 000 kronor i dag, annars lägger jag ut bilderna på nätet med ditt namn.” Hon betalar. Vilket brott?',a:[
 [K9.utp,'Att sprida bilderna vore ett brott mot henne. Han förmår henne genom olaga tvång till en betalning som innebär vinning för honom och skada för henne.'],
 ['@v03-olaga-integritetsintrang','Han har inte spridit bilderna. Han har använt dem för att tvinga fram en betalning.'],
 ['@v03-olaga-tvang','När tvånget leder till en förmögenhetsöverföring med vinning och skada är det utpressning.'],
 [K9.ock,'Ocker gäller avtal där någons trångmål utnyttjas, inte tvång.']],s:'BrB 9:4'},
{t:'typ',k:'p',n:3,q:'En medlem i en mc-klubb som är allmänt känd för våld kommer oanmäld hem till en privatperson, klädd i en jacka med klubbens emblem, och kräver 500 000 kronor inom en månad. Han har ingen rätt till pengarna. Vid det besöket säger han inget om vad som annars händer. Två månader senare kommer han tillbaka, och ännu senare uttalas också muntliga hotelser. Någon betalning sker aldrig. Hur ska redan de första besöken bedömas?',a:[
 ['Försök till utpressning','Hovrätten fann att klädseln och de oanmälda besöken förmedlade ett sådant besked om brottslig gärning som kan vara olaga tvång, och att det fanns fara för att brottet skulle fullbordas.'],
 ['Inget brott vid de första besöken, eftersom inget uttryckligt uttalades då','Hovrätten fann att budskapet förmedlades redan genom klädseln och de oanmälda besöken i hemmet.'],
 [K9.utp,'Ingen betalning skedde, så brottet fullbordades inte.'],
 ['@ofredande','Syftet var att tvinga fram en betalning som han inte hade rätt till, och det bedömdes som försök till utpressning.']],s:'RH 2004:70'},
{t:'grans',n:2,q:'Vad skiljer utpressning från rån när någon tvingas betala?',a:[
 ['Vid rån används våld på person eller hot som innebär eller framstår som trängande fara, alltså omedelbart överhängande','Utpressning gäller annat olaga tvång och är subsidiär till rån enligt 9 kap. 4 §.'],
 ['Vid rån tas egendomen genast, vid utpressning sker betalningen alltid senare','Gränsen går vid tvånget: vid rån används våld på person eller hot som innebär eller framstår som trängande fara.'],
 ['Vid utpressning används hot, vid rån alltid fysiskt våld','Också hot kan vara råntvång, om det innebär eller framstår som trängande fara.'],
 ['Vid rån krävs vapen eller tillhygge, vid utpressning inte','Vapen krävs inte för rån. Gränsen går vid om tvånget innebär eller framstår som trängande fara.']],s:'BrB 9:4 och 8:5'},
{t:'grans',n:3,q:'Två män försöker med tvång få en företagare att betala en ”svart lön” som en av dem anser sig ha rätt till. De inser att företagaren inte har någon rättslig skyldighet att betala. Hur ska gärningen bedömas?',a:[
 ['Försök till utpressning','En betalning skulle ha inneburit vinning för dem och skada för företagaren. Att det fanns en överenskommelse om svart lön ändrade inte den bedömningen.'],
 ['Försök till självtäkt, eftersom de bara krävde sin rätt','Hovrätten fann att de saknade ett rättsligt anspråk mot den som krävdes.'],
 ['Inget brott','Hovrätten dömde för försök till utpressning.'],
 ['Olaga tvång','Tvånget syftade till en betalning med vinning och skada, och det bedömdes som försök till utpressning.']],s:'RH 2018:44'},
{t:'stadie',n:3,q:'Vad gäller särskilt för försök till utpressning?',a:[
 ['Reglerna om frivilligt tillbakaträdande i 23 kap. 3 § gäller inte','Det framgår av 9 kap. 11 § första stycket andra meningen.'],
 ['Försök är inte straffbart','Försök och förberedelse till utpressning är straffbart.'],
 ['Försök straffas alltid lika som fullbordat brott','Någon sådan regel finns inte.'],
 ['Försök är straffbart bara vid grovt brott','Försök är straffbart också vid normalgraden och ringa brott.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har utpressning av normalgraden?',a:[
 ['Fängelse i högst tre år','Det framgår av 9 kap. 4 § första stycket. Maximistraffet höjdes 2023.'],
 ['Fängelse i högst två år','Det var straffskalan före 2023.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan för normalgraden.'],
 ['Fängelse i lägst två och högst åtta år','Det är straffskalan för grov utpressning.']],s:'BrB 9:4'}]);
farre['v03-utpressning']='Fyra typexempel: två lästa avgöranden och två egna där tvånget och betalningen anges uttryckligen.';

ny('v04-ringa-utpressning',[
{t:'grans',n:2,q:'När infördes ringa utpressning som egen brottsbeteckning, och vad innebär den?',a:[
 ['2023, och den gäller utpressning som är ringa','Sedan 2023 anger 9 kap. 4 § första stycket att den som begår ett ringa brott döms för ringa utpressning.'],
 ['1965, och den gäller utpressning utan vapen','Beteckningen infördes 2023 och är inte knuten till vapen.'],
 ['2023, och den gäller utpressning mot närstående','Den gäller brott som är ringa, oavsett vem det riktas mot.'],
 ['Den finns inte','Ringa utpressning finns i 9 kap. 4 § första stycket.']],s:'BrB 9:4'},
{t:'stadie',n:3,q:'Är försök till ringa utpressning straffbart?',a:[
 ['Ja, försök och förberedelse till ringa utpressning är straffbart','9 kap. 11 § nämner uttryckligen ringa utpressning, till skillnad från ringa bedrägeri.'],
 ['Nej, ringa brott har aldrig straffbara förstadier','Ringa utpressning nämns uttryckligen i 9 kap. 11 §.'],
 ['Bara stämpling','Stämpling är straffbar bara vid grov utpressning.'],
 ['Bara om beloppet överstiger 1 000 kronor','Någon sådan gräns finns inte.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har ringa utpressning?',a:[
 ['Böter eller fängelse i högst sex månader','Det framgår av 9 kap. 4 § första stycket andra meningen.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst sex månader.'],
 ['Fängelse i högst tre år','Det är straffskalan för normalgraden.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är sex månader.']],s:'BrB 9:4'}]);
farre['v04-ringa-utpressning']='Beteckningen är från 2023. Ingen läst praxis och inga exempel i de lästa förarbetena, så ett säkert typexempel går inte att ge.';

ny('v03-grov-utpressning',[
{t:'typ',k:'e',n:2,q:'Två män söker upp en företagare på hans kontor. En av dem trycker en laddad pistol mot hans panna och säger att hans barn kommer att dö om han inte har fört över 200 000 kronor till dem inom en vecka. Fem dagar senare för han över pengarna. Hur ska gärningen rubriceras?',a:[
 [K9.gutp,'Tvånget har påtagligt förstärkts med hjälp av vapen och varit av allvarligt slag. Det ska särskilt beaktas enligt 9 kap. 4 § andra stycket.'],
 [K9.utp,'Ett laddat skjutvapen mot huvudet och besked om att barnen ska dö är just det som särskilt ska beaktas och gör brottet grovt.'],
 ['@ran','Betalningen skedde fem dagar senare. Faran var då inte omedelbart överhängande i förhållande till betalningen, jämför NJA 1997 s. 507.'],
 ['@v03-grovt-olaga-tvang','Tvånget ledde till en betalning med vinning och skada. Då är det utpressning.']],s:'BrB 9:4'},
{t:'grans',n:3,q:'Minimistraffet för grov utpressning höjdes 2023 till två år. Var det avsett att flytta gränsen mot utpressning av normalgraden?',a:[
 ['Nej, höjningen är inte avsedd att påverka gränsdragningen utan att generellt höja straffnivån för grova brott','Det uttalas i författningskommentaren.'],
 ['Ja, gränsen höjdes så att färre gärningar ska bedömas som grova','Förarbetena säger att gränsdragningen inte ska påverkas.'],
 ['Ja, gränsen sänktes så att fler gärningar ska bedömas som grova','Förarbetena säger att gränsdragningen inte ska påverkas.'],
 ['Förarbetena tar inte ställning till hur gränsen påverkas','Frågan behandlas uttryckligen.']],s:'prop. 2022/23:53 s. 142'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid grov utpressning?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 9 kap. 11 §.'],
 ['Bara försök och förberedelse','Stämpling till grov utpressning är också straffbar.'],
 ['Bara försök','Också förberedelse och stämpling är straffbart.'],
 ['Inga','Alla tre förstadierna är straffbara.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har grov utpressning?',a:[
 ['Fängelse i lägst två och högst åtta år','Det framgår av 9 kap. 4 § andra stycket.'],
 ['Fängelse i lägst ett och högst sex år','Det var den tidigare straffskalan.'],
 ['Fängelse i högst tre år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst fyra och högst tio år','Straffskalan är två till åtta år.']],s:'BrB 9:4'}]);
farre['v03-grov-utpressning']='Kvalifikationsgrunderna och straffskalan är från 2023. Ingen läst praxis efter reformen. Ett eget exempel direkt på lagtextens kvalifikationsgrund.';

ny('v03-ocker',[
{t:'typ',k:'p',n:2,q:'Ett finansbolag lämnar krediter utan säkerhet till privatpersoner. Räntorna och avgifterna är mycket höga, också med hänsyn till kreditrisken och bolagets egna upplåningskostnader, och kostnaderna ligger klart över vad andra finansbolag tog för liknande krediter. Hur ska gärningen för bolagets företrädare bedömas?',a:[
 [K9.ock,'HD fann att räntorna och övriga förmåner stod i uppenbart missförhållande till motprestationerna och dömde för ocker enligt regeln om kreditgivning i näringsverksamhet.'],
 ['Inget brott, det råder avtalsfrihet','Vid kreditgivning i näringsverksamhet är det straffbart att bereda sig ränta som står i uppenbart missförhållande till motprestationen.'],
 [K9.bed,'Låntagarna var inte vilseledda om villkoren.'],
 [K9.okp,'Ockerpantning gäller den som tar emot en falsk eller oriktig handling som påtryckningsmedel.']],s:'NJA 1995 s. 430'},
{t:'typ',k:'e',n:1,q:'En kvinna behöver omedelbart 10 000 kronor för att inte bli vräkt samma dag. En bekant som vet det går med på att låna ut pengarna i en vecka, men bara om hon skriver över sin bil, värd 150 000 kronor, på honom. Hon ser ingen annan utväg och skriver på. Vilket brott begår den bekante?',a:[
 [K9.ock,'Han utnyttjar vid ett avtal hennes trångmål till att bereda sig en förmån som står i uppenbart missförhållande till motprestationen.'],
 [K9.utp,'Han tvingar henne inte genom våld eller besked om brott. Han utnyttjar hennes nödläge.'],
 [K9.bed,'Hon är inte vilseledd. Hon förstår villkoren men ser ingen annan utväg.'],
 ['Inget brott, hon skrev själv på','Att utnyttja någons trångmål på det sättet är straffbart som ocker.']],s:'BrB 9:5'},
{t:'grans',n:2,q:'En kvinna med en sjukdom som sätter ned omdömet ger aktier och en fastighet i gåva till sin syster, som sköter hennes omsorg och ekonomi. Det finns ingen utredning om att systern förmådde eller påverkade henne att ge gåvorna. Kan systern dömas för ocker för de gåvorna?',a:[
 ['Nej, utan utredning om att mottagaren har förmått eller påverkat givaren kan gåvorna inte föranleda ansvar för ocker','Ocker förutsätter att någon utnyttjar den andres oförstånd eller liknande, inte bara tar emot något.'],
 ['Ja, det räcker att givaren har nedsatt omdöme och att gåvorna är stora','HD krävde att mottagaren hade förmått eller påverkat givaren.'],
 ['Ja, eftersom systern sköter hennes ekonomi och därmed har en förtroendeställning','Det räcker inte för ocker. Utan utredning om att mottagaren har förmått eller påverkat givaren kan gåvorna inte föranleda ansvar.'],
 ['Nej, eftersom gåvor aldrig kan vara ocker','Ocker kan avse förmåner utan motprestation, men ett utnyttjande krävs.']],s:'NJA 2013 s. 1130'},
{t:'grans',n:2,q:'Vilka fyra svagheter hos motparten anges i bestämmelsen om ocker?',a:[
 ['Trångmål, oförstånd, lättsinne eller beroendeställning','Det framgår av 9 kap. 5 § första stycket.'],
 ['Ålder, sjukdom, fattigdom eller ensamhet','Lagtexten anger trångmål, oförstånd, lättsinne eller beroendeställning.'],
 ['Villfarelse, rädsla, okunnighet eller brådska','Villfarelse hör till bedrägeri och rädsla till utpressning.'],
 ['Skuld, missbruk, spelberoende eller arbetslöshet','De kan innebära trångmål men är inte lagens rekvisit.']],s:'BrB 9:5'},
{t:'straff',n:1,q:'Vilken straffskala har ocker av normalgraden?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 9 kap. 5 § första stycket.'],
 ['Fängelse i högst två år','Också böter ingår i straffskalan.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt ocker.']],s:'BrB 9:5'}]);
farre['v03-ocker']='Två typexempel: ett läst HD-avgörande och ett eget med extremt missförhållande. Övriga lästa avgöranden slutar i frikännande och används som gränsfrågor.';

ny('v04-grovt-ocker',[
{t:'stadie',n:3,q:'Vilka förstadier är straffbara vid ocker och grovt ocker?',a:[
 ['Försök och förberedelse','Det framgår av 9 kap. 11 §. Stämpling nämns inte för ocker.'],
 ['Försök, förberedelse och stämpling','Stämpling nämns inte för ocker eller grovt ocker.'],
 ['Inga','Försök och förberedelse är straffbart.'],
 ['Bara stämpling','Det är försök och förberedelse som nämns.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har grovt ocker?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 9 kap. 5 § tredje stycket i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det var den tidigare straffskalan.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst två och högst åtta år','Straffskalan är ett till sex år.']],s:'BrB 9:5'}]);
farre['v04-grovt-ocker']='Ingen läst praxis där grovt ocker döms ut enligt nu gällande lydelse, och gränsen är en helhetsbedömning. Därför finns inga typexempel.';

ny('v03-haleri',[
{t:'typ',k:'e',n:1,q:'En man köper en nästan ny elcykel, värd 30 000 kronor, för 2 000 kronor av en bekant. Den bekante berättar att han samma natt har brutit upp ett cykelförråd och tagit den där. Mannen ställer cykeln i sitt garage. Vilket brott begår mannen?',a:[
 [K9.hal,'Han tar på ett sätt som är ägnat att försvåra ett återställande befattning med något som han vet är frånhänt annan genom brott.'],
 [K9.hfs,'Han vet att cykeln kommer från ett brott och betalar en bråkdel av värdet. Det är inte ett ringa fall eller bara oaktsamhet.'],
 ['Medhjälp till det brott som den bekante begick','Det brottet var redan avslutat. Den som därefter tar befattning med godset döms för häleri.'],
 ['@v03-olovligt-forfogande','Det brottet gäller den som har något i sin besittning med skyldighet mot ägaren. Här tar han emot tjuvgods.']],s:'BrB 9:6'},
{t:'typ',k:'e',n:2,q:'En kvinna vet att hennes sambo har kommit över 400 000 kronor genom att lura äldre personer. Hon låter honom ge henne en utlandsresa för 30 000 kronor, betald med pengarna, utan att hon ger något i gengäld. Själv har hon inte deltagit i hans brott. Vilket brott begår hon?',a:[
 [K9.hal,'Hon bereder sig otillbörlig vinning av någon annans brottsliga förvärv. Det är häleri enligt 9 kap. 6 § första stycket 2.'],
 ['Medhjälp till sambons brott','Hon har inte främjat hans brott. Hon har i efterhand dragit nytta av utbytet.'],
 ['Inget brott, hon har inte själv lurat någon','Att bereda sig otillbörlig vinning av annans brottsliga förvärv är häleri.'],
 [K9.hfs,'Hon vet var pengarna kommer ifrån, och 30 000 kronor är inget ringa värde.']],s:'BrB 9:6'},
{t:'typ',k:'e',n:2,q:'En guldhandlare köper i sin butik flera gånger i veckan in smycken av samma unga män. De kan aldrig visa kvitton, smyckena är ofta graverade med andras namn, och han betalar långt under guldvärdet. Han frågar aldrig var de kommer ifrån. Det kan inte visas att han visste att smyckena kom från brott. Vilket brott?',a:[
 [K9.hal,'Den som i näringsverksamhet förvärvar något som skäligen kan antas vara frånhänt annan genom brott döms för häleri enligt 9 kap. 6 § andra stycket, även utan visad insikt.'],
 [K9.hfs,'Häleriförseelse enligt 7 § andra stycket 1 gäller ”i annat fall” än i näringsverksamhet. Här sker förvärven i hans näringsverksamhet.'],
 ['Inget brott, eftersom det inte kan visas att han visste','I näringsverksamhet räcker det att godset skäligen kan antas vara frånhänt annan genom brott.'],
 [K9.ock,'Han utnyttjar inte säljarnas trångmål i lagens mening. Brottet ligger i att han köper gods som skäligen kan antas komma från brott.']],s:'BrB 9:6'},
{t:'grans',n:3,q:'En man hittar en övergiven cykel och förstår att någon har tagit den från ägaren och lämnat den. Han tar hand om den och säger att han tänkte lämna den till polisen, vilket inte kan motbevisas. Hur ska gärningen bedömas?',a:[
 ['Inget brott: cykeln är hittegods som han får ta hand om','Hovrätten ogillade åtalet. Det var inte heller visat att han hade dröjt oskäligt med att anmäla fyndet.'],
 ['@v03-haleri','Cykeln var hittegods, och han fick ta hand om den enligt reglerna om hittegods.'],
 ['@v03-haleriforseelse','Cykeln var hittegods, och hovrätten ogillade åtalet.'],
 ['Fyndförseelse','Hovrätten fann inte visat att han hade dröjt oskäligt med att anmäla fyndet.']],s:'RH 1995:80'},
{t:'grans',n:2,q:'Vilka tre former av häleri anges i 9 kap. 6 § första stycket?',a:[
 ['Att ta befattning med något som är frånhänt annan genom brott, att bereda sig otillbörlig vinning av annans brottsliga förvärv och att hävda en genom brott tillkommen fordran','Det är punkterna 1–3 i första stycket.'],
 ['Att tillgripa något, att gömma det åt någon annan och att sälja det vidare','De tre formerna är befattning med något som är frånhänt annan genom brott, otillbörlig vinning av annans brottsliga förvärv och att hävda en genom brott tillkommen fordran.'],
 ['Att köpa, att ta emot i pant och att låna något som kommer från brott','De tre formerna är befattning med något som är frånhänt annan genom brott, otillbörlig vinning av annans brottsliga förvärv och att hävda en genom brott tillkommen fordran.'],
 ['Att dölja pengar från brott, att föra ut gods ur landet och att ta emot gåvor','De tre formerna är befattning med något som är frånhänt annan genom brott, otillbörlig vinning av annans brottsliga förvärv och att hävda en genom brott tillkommen fordran.']],s:'BrB 9:6'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid häleri?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 9 kap. 11 §.'],
 ['Bara försök','Också förberedelse och stämpling är straffbart.'],
 ['Försök och förberedelse men inte stämpling','Stämpling till häleri är straffbar.'],
 ['Inga','Alla tre förstadierna är straffbara.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har häleri av normalgraden?',a:[
 ['Fängelse i högst två år','Det framgår av 9 kap. 6 § första stycket.'],
 ['Böter eller fängelse i högst sex månader','Det är straffskalan för häleriförseelse.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan för normalgraden.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt häleri.']],s:'BrB 9:6'}]);
farre['v03-haleri']='Fyra typexempel: ett läst HD-avgörande och tre egna som följer var sin punkt i lagtexten. Övriga lästa avgöranden slutar i frikännande.';

ny('v03-grovt-haleri',[
{t:'typ',k:'p',n:2,q:'Mycket värdefulla tavlor har stulits från ett museum. Två män tar hand om tavlorna för att åt någon annan lämna tillbaka dem till ägaren mot en lösensumma. De har haft viss kontakt med polisen men kan inte ha trott att polisen gick med på att de tog hand om tavlorna. Hur ska gärningen bedömas?',a:[
 ['@v03-grovt-haleri','HD fann att befattning med tavlorna i syfte att mot lösensumma återföra dem till ägaren var häleri och att brotten var grova. Tavlorna hade ett mycket högt värde. En ledamot var skiljaktig.'],
 ['Inget brott, eftersom tavlorna skulle lämnas tillbaka','Att ta befattning med stulet gods för att mot betalning återföra det till ägaren är häleri.'],
 ['@v03-utpressning','Frågan gäller befattningen med tavlorna, som är häleri.'],
 ['@v03-haleriforseelse','Männen visste att tavlorna var stulna, och värdet var mycket högt. HD bedömde brotten som grova.']],s:'NJA 1992 s. 37'},
{t:'straff',n:1,q:'Vilken straffskala har grovt häleri?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 9 kap. 6 § tredje stycket i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst sex år','Det var straffskalan före den 1 augusti 2026.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst två och högst åtta år','Straffskalan är ett till sex år.']],s:'BrB 9:6'}]);
farre['v03-grovt-haleri']='Minimistraffet höjdes 2026. Det lästa HD-avgörandet om grovt häleri är från 1992 och används bara som en fråga om utgången, inte som typexempel för gränsen.';

ny('v03-haleriforseelse',[
{t:'typ',k:'e',n:1,q:'En privatperson blir en natt stoppad på gatan av en okänd man som har en ryggsäck full med nya mobiltelefoner utan kartonger och laddare. Mannen vill ha 500 kronor för en telefon som kostar 12 000 kronor i butik. Privatpersonen köper en och tar med den hem. Uppsåt till att telefonen kom från ett brott kan inte styrkas, men han hade skälig anledning att anta det. Vilket brott?',a:[
 [K9.hfs,'Han förvärvar, utan att det sker i näringsverksamhet, något som skäligen kan antas vara frånhänt annan genom brott. Det är häleriförseelse enligt 9 kap. 7 § andra stycket 1.'],
 [K9.hal,'Häleri enligt 6 § första stycket kräver insikt om brottet, och andra stycket gäller näringsverksamhet eller vanemässig verksamhet.'],
 ['Inget brott, eftersom han inte visste något','Det räcker att godset skäligen kan antas vara frånhänt annan genom brott.'],
 ['@v03-olovligt-forfogande','Det brottet gäller den som har något i sin besittning med skyldighet mot ägaren.']],s:'BrB 9:7'},
{t:'typ',k:'e',n:2,q:'En man går med på att förvara tre förseglade lådor i sitt garage åt en bekant som han vet lever på brott. Den bekante säger att de måste bort ”innan polisen kommer” och betalar honom 3 000 kronor. Mannen tittar aldrig i lådorna, som innehåller verktyg som har tagits från en byggfirma. Uppsåt till att de kom från ett brott kan inte styrkas, men han hade skälig anledning att anta det. Vilket brott?',a:[
 [K9.hfs,'Han har tagit sådan befattning som avses i 6 § första stycket utan att inse men med skälig anledning att anta att brott förelåg. Det är häleriförseelse enligt 9 kap. 7 § andra stycket 2.'],
 [K9.hal,'Häleri enligt 6 § första stycket kräver uppsåt i fråga om att godset kommer från brott.'],
 ['Inget brott, han tittade aldrig i lådorna','Det räcker att han hade skälig anledning att anta att brott förelåg.'],
 ['@v03-skyddande-av-brottsling','Det brottet gäller den som döljer en gärningsman eller undanröjer bevis. Här förvarar han godset.']],s:'BrB 9:7'},
{t:'grans',n:2,q:'I vilka fall döms för häleriförseelse?',a:[
 ['När ett häleri eller utförselhäleri är ringa, och i de tre fall av oaktsamhet eller privata förvärv som räknas upp i 9 kap. 7 § andra stycket','Det framgår av 9 kap. 7 §.'],
 ['När värdet på godset understiger gränsen för ringa stöld, oavsett omständigheterna','Häleriförseelse gäller ringa häleri eller utförselhäleri och de fall av oaktsamhet eller privata förvärv som räknas upp i 9 kap. 7 § andra stycket.'],
 ['När gärningsmannen har lämnat tillbaka godset innan åtal väcks','Häleriförseelse gäller ringa häleri eller utförselhäleri och de fall av oaktsamhet eller privata förvärv som räknas upp i 9 kap. 7 § andra stycket.'],
 ['När godset har förvärvats av en närstående till den som begick det första brottet','Häleriförseelse gäller ringa häleri eller utförselhäleri och de fall av oaktsamhet eller privata förvärv som räknas upp i 9 kap. 7 § andra stycket.']],s:'BrB 9:7'},
{t:'stadie',n:2,q:'Är försök till häleriförseelse straffbart?',a:[
 ['Nej, häleriförseelse nämns inte i 9 kap. 11 §','Bara häleri, grovt häleri, utförselhäleri och grovt utförselhäleri nämns.'],
 ['Ja, försök och förberedelse','Häleriförseelse finns inte med i uppräkningen.'],
 ['Ja, men bara stämpling','Häleriförseelse finns inte med i uppräkningen.'],
 ['Ja, om värdet är högt','Någon sådan regel finns inte.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har häleriförseelse?',a:[
 ['Böter eller fängelse i högst sex månader','Det framgår av 9 kap. 7 §.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst sex månader.'],
 ['Fängelse i högst två år','Det är straffskalan för häleri.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är sex månader.']],s:'BrB 9:7'}]);
farre['v03-haleriforseelse']='De lästa HD-avgörandena om häleriförseelse slutar i frikännande. Två egna exempel som följer var sin punkt i lagtexten.';

ny('v04-utforselhaleri',[
{t:'typ',k:'f',n:1,q:'En man står med en skåpbil i kön till en färja som ska avgå till ett annat land. I bilen finns åtta båtmotorer och ett tjugotal bildelar utan kvitton eller andra papper. Han kan inte förklara var de kommer ifrån. Det går inte att utreda från vilka brott sakerna kommer. Vilket brott?',a:[
 [K9.uhl,'Han tar befattning med något som skäligen kan antas vara frånhänt annan genom brott, i syfte att föra det ut ur landet. Förarbetena anger att syftet i allmänhet är enkelt att konstatera när någon påträffas med sådant gods i kön till en avgående färja.'],
 ['Inget brott, eftersom inget förbrott kan styrkas','Enligt förarbetena behöver något förbrott inte styrkas. Det räcker att godset skäligen kan antas vara frånhänt annan genom brott.'],
 [K9.hfs,'När syftet är att föra godset ut ur landet tillämpas den särskilda bestämmelsen om utförselhäleri.'],
 ['@v09-smuggling','Det straffbara är befattningen med gods som skäligen kan antas komma från brott i syfte att föra ut det.']],s:'prop. 2024/25:129 s. 97, BrB 9:6 a'},
{t:'grans',n:2,q:'Vad är det som skiljer utförselhäleri från övriga häleribrott?',a:[
 ['Att befattningen sker i syfte att föra egendomen ut ur landet','Det anges i 9 kap. 6 a § och i förarbetena.'],
 ['Att godset måste ha ett visst värde','Något värdekrav finns inte för normalgraden.'],
 ['Att gärningsmannen måste vara utländsk medborgare','Något sådant krav finns inte.'],
 ['Att godset redan måste ha lämnat landet','Det räcker med syftet att föra ut det.']],s:'BrB 9:6 a'},
{t:'grans',n:3,q:'Måste åklagaren visa att den som döms för utförselhäleri visste att godset kom från brott?',a:[
 ['Nej, det räcker att godset skäligen kan antas vara frånhänt annan genom brott','Det framgår av 9 kap. 6 a §. Faktorer som godsets art, mängd, utseende och pris kan beaktas.'],
 ['Ja, full insikt krävs','Lagtexten kräver bara att godset skäligen kan antas komma från brott.'],
 ['Ja, och det bestämda förbrottet måste vara lagfört','Något förbrott behöver enligt förarbetena inte styrkas.'],
 ['Nej, ansvaret är strikt oavsett omständigheterna','Det krävs att omständigheterna är sådana att godset skäligen kan antas komma från brott.']],s:'BrB 9:6 a'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid utförselhäleri?',a:[
 ['Försök, förberedelse och stämpling','Det framgår av 9 kap. 11 §.'],
 ['Bara försök','Också förberedelse och stämpling är straffbart.'],
 ['Inga','Alla tre förstadierna är straffbara.'],
 ['Försök och förberedelse men inte stämpling','Stämpling till utförselhäleri är straffbar.']],s:'BrB 9:11'},
{t:'straff',n:1,q:'Vilken straffskala har utförselhäleri av normalgraden?',a:[
 ['Fängelse i högst två år','Det framgår av 9 kap. 6 a § första stycket.'],
 ['Böter eller fängelse i högst sex månader','Det är straffskalan för häleriförseelse.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt utförselhäleri.']],s:'BrB 9:6 a'}]);
farre['v04-utforselhaleri']='Brottet infördes den 1 september 2025 och saknar praxis. Ett exempel direkt ur förarbetena.';

ny('v04-grovt-utforselhaleri',[
{t:'straff',n:1,q:'Vilken straffskala har grovt utförselhäleri?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 9 kap. 6 a § andra stycket i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst sex år','Det var straffskalan när brottet infördes 2025. Minimistraffet höjdes 2026.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst två och högst åtta år','Straffskalan är ett till sex år.']],s:'BrB 9:6 a'},
{t:'ovrigt',n:3,q:'Vad heter brottet om ett utförselhäleri är ringa?',a:[
 ['Häleriförseelse','9 kap. 7 § gäller ringa brott enligt både 6 § och 6 a §.'],
 ['Ringa utförselhäleri','Någon sådan brottsbeteckning finns inte.'],
 ['Utförselförseelse','Någon sådan brottsbeteckning finns inte.'],
 ['Det finns ingen ringa grad','Ringa fall döms som häleriförseelse.']],s:'BrB 9:7'}]);
farre['v04-grovt-utforselhaleri']='Brottet infördes 2025 och saknar praxis. Gränsen mot grovt brott är en helhetsbedömning, så inga typexempel ges.';

ny('v05-oredligt-forfarande',[
{t:'typ',k:'e',n:2,q:'En man vill jäklas med en granne som han är osams med. Han ringer en pizzeria, uppger grannens namn och adress och beställer trettio pizzor för leverans. Pizzerian bakar och kör ut pizzorna, som ingen vill ha eller betala. Mannen själv får ingenting ut av det. Vilket brott begår han mot pizzerian?',a:[
 [K9.orf,'Han förmår genom vilseledande pizzerian till en handling som skadar den. Någon vinning finns inte, och då är det oredligt förfarande enligt 9 kap. 8 §.'],
 [K9.bed,'Bedrägeri kräver att gärningen innebär vinning för gärningsmannen. Här finns bara skada.'],
 ['@skadegorelse','Ingen egendom förstörs eller skadas i lagens mening. Pizzerian vilseleds till en förlust.'],
 ['@ofredande','Mot pizzerian är det ett vilseledande som orsakar ekonomisk skada, och det träffas av 9 kap. 8 §.']],s:'BrB 9:8'},
{t:'grans',n:2,q:'Vad är den avgörande skillnaden mellan oredligt förfarande och bedrägeri?',a:[
 ['Oredligt förfarande kräver inte att gärningen innebär vinning för gärningsmannen','Det räcker med vilseledande som leder till skada. Bestämmelsen gäller ”i annat fall” än de tidigare i kapitlet.'],
 ['Oredligt förfarande kräver inget vilseledande','Vilseledande krävs i båda fallen.'],
 ['Oredligt förfarande kräver ingen skada','Skada för den vilseledde eller någon i vars ställe han är krävs.'],
 ['Oredligt förfarande gäller bara företag','Någon sådan begränsning finns inte.']],s:'BrB 9:8'},
{t:'straff',n:1,q:'Vilken straffskala har oredligt förfarande?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 9 kap. 8 §.'],
 ['Fängelse i högst två år','Också böter ingår i straffskalan.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst två år.']],s:'BrB 9:8'},
{t:'stadie',n:3,q:'Är försök till oredligt förfarande straffbart?',a:[
 ['Nej, oredligt förfarande nämns inte i 9 kap. 11 §','Brottet finns inte med i uppräkningen.'],
 ['Ja, försök och förberedelse','Oredligt förfarande finns inte med i uppräkningen.'],
 ['Ja, men bara försök','Oredligt förfarande finns inte med i uppräkningen.'],
 ['Ja, om skadan är stor','Någon sådan regel finns inte.']],s:'BrB 9:11'}]);
farre['v05-oredligt-forfarande']='Ingen läst praxis om rubriceringen. Ett eget exempel där vilseledandet och skadan finns men vinning uttryckligen saknas.';

ny('v05-svindleri',[
{t:'typ',k:'e',n:2,q:'En man vill köpa tomter billigt i ett område. Han sprider i sociala medier och på anslagstavlor påhittade uppgifter om att marken i området är förgiftad av ett gammalt utsläpp, för att priserna ska falla. Vilket brott?',a:[
 [K9.svi,'Han sprider bland allmänheten en vilseledande uppgift för att påverka priset på egendom. Det är svindleri enligt 9 kap. 9 § första stycket.'],
 [K9.bed,'Han vilseleder inte en bestämd person till en disposition. Han sprider uppgiften bland allmänheten för att påverka priset.'],
 ['@v03-fortal','Uppgiften gäller mark, inte en person.'],
 [K9.orf,'Den särskilda bestämmelsen om att sprida vilseledande uppgifter för att påverka priset är svindleri.']],s:'BrB 9:9'},
{t:'typ',k:'e',n:2,q:'Vd:n för ett onoterat bolag som söker nya delägare lägger ut en presentation med resultatsiffror på bolagets webbplats. Han vet att intäkterna i den är tre gånger högre än de verkliga. Syftet är att bolaget ska se lönsamt ut för dem som överväger att satsa pengar. Vilket brott?',a:[
 [K9.svi,'Den som på grund av sin ställning bör ha särskild kännedom om ett företag och uppsåtligen sprider en vilseledande uppgift som är ägnad att påverka bedömningen av företaget ekonomiskt och därigenom medföra skada döms för svindleri enligt andra stycket.'],
 ['@v03-bokforingsbrott','Frågan gäller spridningen av de vilseledande uppgifterna bland allmänheten, som är svindleri.'],
 [K9.gfb,'Han riktar inga betalningsuppmaningar till någon.'],
 [K9.fkp,'Han är bolagets behörige företrädare.']],s:'BrB 9:9'},
{t:'grans',n:2,q:'Vilken grad av skuld räcker för svindleri enligt andra stycket, om vilseledande uppgifter om ett företag?',a:[
 ['Uppsåt eller grov oaktsamhet','Det framgår av 9 kap. 9 § andra stycket.'],
 ['Bara uppsåt','Också grov oaktsamhet räcker enligt andra stycket.'],
 ['Varje oaktsamhet','Det krävs åtminstone grov oaktsamhet.'],
 ['Ingen skuld krävs','Uppsåt eller grov oaktsamhet krävs.']],s:'BrB 9:9'},
{t:'straff',n:1,q:'Vilken straffskala har svindleri av normalgraden?',a:[
 ['Fängelse i högst två år','Det framgår av 9 kap. 9 § första stycket.'],
 ['Böter eller fängelse i högst sex månader','Det är straffskalan för ringa brott.'],
 ['Böter eller fängelse i högst två år','Böter ingår bara i straffskalan för ringa brott.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt svindleri.']],s:'BrB 9:9'}]);
farre['v05-svindleri']='Ingen läst praxis med fällande dom. Två egna exempel som följer var sitt stycke i lagtexten. Exempel med noterade aktier undviks, eftersom marknadsmissbrukslagstiftningen då gäller.';

ny('v05-ringa-svindleri',[
{t:'straff',n:1,q:'Vilken straffskala gäller när ett svindleri är ringa?',a:[
 ['Böter eller fängelse i högst sex månader','Det framgår av 9 kap. 9 § första stycket.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst sex månader.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är sex månader.']],s:'BrB 9:9'},
{t:'stadie',n:2,q:'Är försök till svindleri straffbart?',a:[
 ['Nej, svindleri nämns inte i 9 kap. 11 §','Varken försök, förberedelse eller stämpling till svindleri är straffbart.'],
 ['Ja, försök och förberedelse','Svindleri finns inte med i uppräkningen.'],
 ['Ja, men bara vid grovt brott','Inte heller grovt svindleri nämns i 9 kap. 11 §.'],
 ['Ja, men bara stämpling','Svindleri finns inte med i uppräkningen.']],s:'BrB 9:11'}]);
farre['v05-ringa-svindleri']='Ingen läst praxis och inga uttalanden om var gränsen mot ringa brott går. Därför finns inga typexempel.';

ny('v05-grovt-svindleri',[
{t:'straff',n:1,q:'Vilken straffskala har grovt svindleri?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 9 kap. 9 § tredje stycket i dess nuvarande lydelse.'],
 ['Fängelse i lägst sex månader och högst sex år','Det var straffskalan före den 1 augusti 2026.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst två och högst åtta år','Straffskalan är ett till sex år.']],s:'BrB 9:9'}]);
farre['v05-grovt-svindleri']='Ingen läst praxis med fällande dom för grovt svindleri, och gränsen är en helhetsbedömning. Därför finns inga typexempel.';

ny('v05-ockerpantning',[
{t:'typ',k:'e',n:2,q:'En långivare lånar ut 20 000 kronor. Som villkor kräver han att låntagaren skriver under ett skuldebrev på 200 000 kronor som båda vet är upprättat för skens skull. Långivaren tar emot det för att kunna pressa låntagaren med det om betalningen dröjer. Vilket brott begår långivaren?',a:[
 [K9.okp,'Han tar emot en handling som är upprättad för skens skull för att använda den som påtryckningsmedel vid krav. Det är ockerpantning enligt 9 kap. 10 §.'],
 [K9.ock,'Ocker gäller en förmån som står i uppenbart missförhållande till motprestationen. Här ligger brottet i att ta emot skenhandlingen som påtryckningsmedel.'],
 [K9.utp,'Han har ännu inte tvingat fram någon betalning.'],
 ['@v03-urkundsforfalskning','Skuldebrevet är äkta i den meningen att låntagaren själv har skrivit under. Det är dess innehåll som är för skens skull.']],s:'BrB 9:10'},
{t:'grans',n:2,q:'Vilka slags handlingar anges i bestämmelsen om ockerpantning?',a:[
 ['Handling som är falsk, upprättad för skens skull eller annars oriktig, eller check utan täckning','Det framgår av 9 kap. 10 §.'],
 ['Falska sedlar eller mynt som lämnas som betalning','Bestämmelsen gäller handling som är falsk, upprättad för skens skull eller annars oriktig, eller check utan täckning.'],
 ['Pantbrev eller andra säkerheter med för högt angivet värde','Bestämmelsen gäller handling som är falsk, upprättad för skens skull eller annars oriktig, eller check utan täckning.'],
 ['Äkta skuldebrev som har tvingats fram genom hot','Bestämmelsen gäller handling som är falsk, upprättad för skens skull eller annars oriktig, eller check utan täckning.']],s:'BrB 9:10'},
{t:'straff',n:1,q:'Vilken straffskala har ockerpantning?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 9 kap. 10 §.'],
 ['Fängelse i högst två år','Också böter ingår i straffskalan.'],
 ['Böter eller fängelse i högst sex månader','Straffmaximum är två år.'],
 ['Penningböter','Straffskalan är böter eller fängelse i högst två år.']],s:'BrB 9:10'}]);
farre['v05-ockerpantning']='Ovanligt brott utan läst praxis. Ett eget exempel som följer lagtextens rekvisit.';

// ---------- Brottsbalken 6 kap. ----------
const K6={vt:'@v03-valdtakt',vtm:'@v21-valdtakt-mindre-grovt',gvt:'@v03-grov-valdtakt',ovt:'@v03-oaktsam-valdtakt',so:'@v03-sexuellt-overgrepp',som:'@v21-sexuellt-overgrepp-mindre-grovt',gso:'@v03-grovt-sexuellt-overgrepp',oso:'@v03-oaktsamt-sexuellt-overgrepp',vtb:'@v03-valdtakt-mot-barn',gvtb:'@v03-grov-valdtakt-mot-barn',sub:'@v03-sexuellt-utnyttjande-av-barn',sob:'@v03-sexuellt-overgrepp-mot-barn',sobm:'@v21-sexuellt-overgrepp-mot-barn-mindre-grovt',gsob:'@v04-grovt-sexuellt-overgrepp-mot-barn',sav:'@v15-family-samlag-med-avkomling',ssy:'@v15-family-samlag-med-syskon',pos:'@v03-utnyttjande-av-barn-for-sexuell-posering',gpos:'@v04-grovt-utnyttjande-av-barn-for-sexuell-posering',bkop:'@v04-utnyttjande-av-barn-genom-kop-av-sexuell-handling',bkopm:'@v21-utnyttjande-av-barn-kop-mindre-grovt',sof:'@v03-sexuellt-ofredande',gsof:'@v04-grovt-sexuellt-ofredande',sofb:'@v04-sexuellt-ofredande-mot-barn',gsofb:'@v04-grovt-sexuellt-ofredande-mot-barn',kon:'@v04-kontakt-for-att-traffa-ett-barn-i-sexuellt-syfte',kop:'@v03-kop-av-sexuell-tjanst',kpl:'@v03-koppleri',gkpl:'@v03-grovt-koppleri'};

ny('v03-valdtakt',[
{t:'typ',k:'p',n:2,q:'En man misstänker att hans sambo har varit otrogen. Mot hennes uttryckliga vilja, och med våld, håller han fast henne och för in två fingrar i hennes underliv och ”gräver runt” för att kontrollera saken. Det hela går fort. Hur ska gärningen bedömas?',a:[
 [K6.vt,'HD fann att handlingen var en sexuell handling jämförlig med samlag, även om syftet var kontroll. Eftersom den utfördes med våld mot hennes uttryckliga vilja och var förödmjukande var brottet inte mindre grovt.'],
 [K6.vtm,'HD fann att våldet, hennes uttryckliga nej och det förödmjukande syftet gjorde att den lindrigare straffskalan inte skulle tillämpas.'],
 [K6.so,'Att föra in fingrar i underlivet är enligt HD jämförligt med samlag, och då är brottet våldtäkt.'],
 ['@misshandel','HD fann att handlingen var sexuell i lagens mening, oavsett att syftet var att kontrollera henne.']],s:'NJA 2013 s. 548'},
{t:'typ',k:'e',n:1,q:'Efter en fest somnar en kvinna i en soffa. En man som också var på festen drar av henne byxorna och genomför ett vaginalt samlag med henne medan hon sover. Hon vaknar först när han är klar. Vilket brott?',a:[
 [K6.vt,'Han genomför ett samlag med en person som inte deltar frivilligt. Den som utnyttjas när hon sover kan enligt 6 kap. 1 § första stycket 2 aldrig anses delta frivilligt.'],
 [K6.ovt,'Han vet att hon sover. Då är det uppsåt och inte oaktsamhet i fråga om att hon inte deltar frivilligt.'],
 [K6.so,'Samlag omfattas av 1 §. Sexuellt övergrepp gäller andra sexuella handlingar än de som avses där.'],
 [K6.sof,'Sexuellt ofredande gäller bara i andra fall än de som avses tidigare i kapitlet.']],s:'BrB 6:1'},
{t:'typ',k:'e',n:1,q:'En man följer efter en kvinna som går hem genom en park. Han ger henne en örfil, trycker ned henne på marken, håller fast hennes armar och genomför ett vaginalt samlag med henne medan hon skriker och försöker ta sig loss. Han har inget tillhygge och är ensam. Vilket brott?',a:[
 [K6.vt,'Han genomför ett samlag med en person som inte deltar frivilligt. Deltagandet är en följd av misshandel och annat våld, och då kan det aldrig anses frivilligt.'],
 [K6.gvt,'För grovt brott ska särskilt beaktas våld eller hot av särskilt allvarlig art, flera gärningsmän eller särskild hänsynslöshet eller råhet. Uppgifterna här visar inget av det utöver det våld som en sådan gärning typiskt innefattar.'],
 [K6.vtm,'Ett överfall med slag och fasthållning är inte ett sådant undantagsfall som den lindrigare straffskalan är till för.'],
 ['@misshandel','Våldet är medlet för att genomföra samlaget. Gärningen bedöms enligt 6 kap. 1 §.']],s:'BrB 6:1'},
{t:'typ',k:'e',n:1,q:'En kvinna följer med en man hem. När han börjar klä av henne säger hon tydligt ”nej, jag vill inte” och börjar gråta. Han svarar ”kom igen nu” och genomför ett vaginalt samlag medan hon ligger stel och gråter. Han använder inget våld och säger inget som skrämmer henne. Vilket brott?',a:[
 [K6.vt,'Han genomför ett samlag med en person som inte deltar frivilligt. Sedan 2018 krävs varken våld eller hot. Hon har uttryckligen sagt nej, och han vet det.'],
 ['Inget brott, eftersom han inte använde våld eller tvång','Sedan 2018 är det avgörande om deltagandet är frivilligt, inte om våld eller tvång har använts.'],
 [K6.ovt,'Hon har sagt nej och gråter. Han vet alltså att hon inte deltar frivilligt, och då är det uppsåt.'],
 [K6.so,'Samlag omfattas av 1 §, inte av 2 §.']],s:'BrB 6:1'},
{t:'typ',k:'e',n:2,q:'En kvinna har druckit så mycket att hon inte kan stå upp eller prata sammanhängande. En man som ser det bär in henne i ett sovrum, lägger henne på sängen och genomför ett analt samlag med henne. Hon förmår varken säga något eller göra motstånd. Vilket brott?',a:[
 [K6.vt,'Han utnyttjar otillbörligt att hon på grund av berusning befinner sig i en särskilt utsatt situation. Då kan hon enligt 6 kap. 1 § första stycket 2 aldrig anses delta frivilligt.'],
 ['Inget brott, eftersom hon inte sa nej','Den som på grund av berusning är i en särskilt utsatt situation och utnyttjas kan aldrig anses delta frivilligt.'],
 [K6.ovt,'Han ser hennes tillstånd och utnyttjar det. Det är uppsåt.'],
 [K6.so,'Analt samlag omfattas uttryckligen av 1 §.']],s:'BrB 6:1'},
{t:'typ',k:'f',n:3,q:'En man har fått nakenbilder av en vuxen kvinna. Han skriver till henne att han lägger ut bilderna med hennes namn på nätet om hon inte filmar när hon för in ett föremål i sitt underliv och skickar filmen till honom. Av rädsla gör hon det samma kväll, ensam hemma, och skickar filmen. Han ser den först efteråt. Vilket brott?',a:[
 [K6.vt,'Sedan 2022 döms också den som förmår en person som inte deltar frivilligt att företa en sexuell handling som är jämförlig med samlag. Enligt förarbetena gäller det just när gärningsmannen varken deltar fysiskt eller i realtid. Hennes deltagande är en följd av hot om brottslig gärning och är därför aldrig frivilligt.'],
 ['Inget sexualbrott, eftersom han inte var med när handlingen utfördes','Så var rättsläget före 2022, se NJA 2018 s. 1103. Lagen ändrades för att täcka just dessa fall.'],
 [K6.sof,'Sexuellt ofredande gäller bara i andra fall än de som avses tidigare i kapitlet. Här är handlingen jämförlig med samlag.'],
 ['@v03-olaga-integritetsintrang','Han har inte spridit bilderna. Han har använt dem för att förmå henne till en sexuell handling.']],s:'prop. 2021/22:231 s. 84–85, BrB 6:1'},
{t:'grans',n:2,q:'I vilka tre situationer kan en person enligt lagtexten aldrig anses delta frivilligt?',a:[
 ['Vid våld eller vissa hot, vid otillbörligt utnyttjande av en särskilt utsatt situation och vid allvarligt missbruk av en beroendeställning','Det är punkterna 1–3 i 6 kap. 1 § första stycket.'],
 ['När personen är under arton år, är berusad eller är gift med någon annan','Ålder under arton år och äktenskap nämns inte. Berusning räknas bara om den innebär en särskilt utsatt situation som utnyttjas otillbörligt.'],
 ['När personen har sagt nej, har somnat eller har ångrat sig efteråt','Ånger i efterhand gör inte deltagandet ofrivilligt.'],
 ['När personen inte uttryckligen har sagt ja, är tyst eller är passiv','Frivillighet kan komma till uttryck genom ord, handling eller på annat sätt. De tre punkterna gäller andra situationer.']],s:'BrB 6:1'},
{t:'grans',n:3,q:'Krävs det penetration för att det ska vara fråga om ett vaginalt, analt eller oralt samlag i lagens mening?',a:[
 ['Nej, det räcker med beröring, till exempel att med tungan vidröra en kvinnas underliv','Det anges i förarbetena till 2022 års ändring av samlagsbegreppet.'],
 ['Ja, någon form av inträngande krävs alltid','Det räcker med beröring, till exempel att med tungan vidröra en kvinnas underliv.'],
 ['Ja, utom vid oralt samlag, där beröring räcker','Det räcker med beröring också vid vaginalt och analt samlag.'],
 ['Nej, men bara om våld eller hot har förekommit','Det har inget samband med våld eller hot. Beröring räcker.']],s:'prop. 2021/22:231 s. 84'},
{t:'stadie',n:2,q:'Vilka förstadier och liknande gärningar är straffbara vid våldtäkt?',a:[
 ['Försök, förberedelse och stämpling samt underlåtenhet att avslöja eller förhindra brottet','Det framgår av 6 kap. 15 §.'],
 ['Försök och förberedelse, men inte stämpling','Också stämpling och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Också underlåtenhet att avslöja eller förhindra brottet är straffbar.'],
 ['Bara försök, eftersom övriga förstadier inte är straffbara vid det här brottet','Försök, förberedelse och stämpling är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har våldtäkt av normalgraden?',a:[
 ['Fängelse i lägst tre och högst sex år','Det framgår av 6 kap. 1 § första stycket.'],
 ['Fängelse i lägst två och högst sex år','Det var den tidigare straffskalan. Minimistraffet är numera tre år.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det är straffskalan för mindre grovt brott.'],
 ['Fängelse i lägst fem och högst tolv år','Det är straffskalan för grov våldtäkt.']],s:'BrB 6:1'}]);

ny('v21-valdtakt-mindre-grovt',[
{t:'typ',k:'p',n:3,q:'Fem vänner sover över i samma säng, alla med kläderna på. Två av dem har aldrig flörtat med varandra. Under natten för den ene in sina fingrar i den andras underliv och för hennes hand mot sin penis. Det pågår i några sekunder. Han slutar genast när hon visar att hon inte vill. Inget våld och inga förödmjukande inslag förekommer. Hur ska gärningen bedömas?',a:[
 [K6.vtm,'HD fann att handlingen var jämförlig med samlag och alltså våldtäkt, men att brottet var mindre grovt: inget våld eller hot, inga förnedrande inslag, ett kortvarigt förlopp och han avbröt så fort hon visade att det var oönskat.'],
 [K6.vt,'HD bedömde brottet som mindre grovt med hänsyn till det kortvariga förloppet och att han avbröt genast.'],
 [K6.so,'Att föra in fingrar i underlivet är enligt HD jämförligt med samlag. Då är det våldtäkt, låt vara mindre grovt brott.'],
 [K6.sof,'Handlingen är en sexuell handling jämförlig med samlag och bedöms enligt 1 §.']],s:'NJA 2025 s. 818'},
{t:'typ',k:'p',n:3,q:'En kvinna går med på att ha sex med sin man. Under tiden för han upp två fingrar i hennes underliv, inte som en del av det sexuella utan för att känna efter om hon har en annan mans sperma i sig. Han förstår att hon inte vill bli kontrollerad på det sättet men gör det ändå. Hon reagerar omedelbart. Hur ska just den handlingen bedömas?',a:[
 [K6.vtm,'HD fann att kontrollen tydligt skilde sig från det hon frivilligt deltog i och på ett grundläggande sätt förändrade situationen. Den handlingen var därför inte frivillig. Brottet bedömdes som våldtäkt, mindre grovt brott.'],
 ['Inget brott, eftersom hon deltog frivilligt i det sexuella umgänget','HD fann att frivilligt deltagande i vissa sexuella handlingar inte gör andra, tydligt avvikande handlingar vid samma tillfälle frivilliga.'],
 [K6.so,'Att föra in fingrar i underlivet är jämförligt med samlag, och då tillämpas 1 §.'],
 [K6.ovt,'Det var klarlagt att han förstod att hon inte ville bli utsatt för kontrollen.']],s:'NJA 2024 s. 106'},
{t:'typ',k:'p',n:3,q:'En man arbetar på ett boende för en kvinna med intellektuell funktionsnedsättning, motsvarande en mental ålder på 9–12 år. Han är i praktiken den enda som arbetar med henne. Under lång tid har han vaginala och orala samlag med henne på boendet. Det är inte visat annat än att det skedde inom ramen för en kärleksrelation. Hur ska gärningarna bedömas?',a:[
 [K6.vtm,'HD fann att han otillbörligt utnyttjade att hon på grund av funktionsnedsättningen och omständigheterna befann sig i en särskilt utsatt situation. Det var våldtäkt, och brotten bedömdes som mindre grova. Två justitieråd var skiljaktiga.'],
 ['Inget brott, eftersom det var en kärleksrelation','HD fann att hon inte hade samma möjlighet som andra att sätta gränser och att han otillbörligt utnyttjade det.'],
 [K6.gvt,'HD bedömde brotten som mindre grova.'],
 [K6.so,'Vaginala och orala samlag omfattas av 1 §.']],s:'NJA 2025 s. 575'},
{t:'grans',m:1,n:3,q:'Vilka av följande omständigheter talar för att en våldtäkt är mindre grov?',a:[
 ['Att varken våld eller hot har förekommit','Det är en av de omständigheter HD lyfter fram i NJA 2025 s. 818.',1],
 ['Att det inte har funnits förödmjukande eller förnedrande inslag utöver handlingen i sig','Det är en av de omständigheter HD lyfter fram i NJA 2025 s. 818.',1],
 ['Att förloppet har varit kortvarigt','Det är en av de omständigheter HD lyfter fram i NJA 2025 s. 818.',1],
 ['Att gärningsmannen har avbrutit så snart den andra visade att det var oönskat','Det är en av de omständigheter HD lyfter fram i NJA 2025 s. 818.',1],
 ['Att parterna är gifta eller sambor','En nära relation gör inte en våldtäkt mindre grov.',0],
 ['Att gärningsmannen var berusad','Självförvållat rus påverkar inte bedömningen av brottets svårhet.',0],
 ['Att målsäganden inte anmälde händelsen genast','När en anmälan görs säger inget om hur allvarlig gärningen var.',0]],s:'NJA 2025 s. 818; NJA 2013 s. 548'},
{t:'straff',n:1,q:'Vilken straffskala gäller för våldtäkt som är mindre grovt brott?',a:[
 ['Fängelse i lägst sex månader och högst fyra år','Det framgår av 6 kap. 1 § andra stycket.'],
 ['Fängelse i högst fyra år','Sedan 2022 finns ett minimistraff på sex månader.'],
 ['Fängelse i lägst tre och högst sex år','Det är straffskalan för normalgraden.'],
 ['Böter eller fängelse i högst två år','Straffskalan är fängelse i sex månader till fyra år.']],s:'BrB 6:1'}]);
farre['v21-valdtakt-mindre-grovt']='Tre typexempel, alla lästa HD-avgöranden. Egna exempel ges inte, eftersom gränsen mot normalgraden är en helhetsbedömning.';

ny('v03-grov-valdtakt',[
{t:'typ',k:'p',n:2,q:'En kvinna sover över hos en bekant. Hon väcks av att han håller i hennes hår och riktar en omkring 15 centimeter lång kniv med spetsen mot hennes hals. Han säger att han hugger henne om hon inte gör som han vill. Under ungefär en halvtimme tvingar han henne till samlag och oralsex, med kniven nära hennes kropp nästan hela tiden. Något annat våld förekommer inte. Hur ska gärningen bedömas?',a:[
 [K6.gvt,'HD fann att knivhotet var av särskilt allvarligt slag och att det, tillsammans med att övergreppet inte var kortvarigt och innefattade flera sexuella inslag, gjorde brottet grovt.'],
 [K6.vt,'Hovrätten bedömde det så, men HD ändrade: knivhotet tillsammans med varaktigheten och de flera sexuella inslagen gjorde brottet grovt.'],
 [K6.vtm,'Ett knivhot under en halvtimme är långt ifrån ett mindre grovt brott.'],
 ['@v03-grovt-olaga-tvang','Tvånget var medlet för att genomföra samlagen. Gärningen bedöms enligt 6 kap. 1 §.']],s:'NJA 2022 s. 75'},
{t:'typ',k:'p',n:2,q:'En kvinna sitter i en bil med två män. Hon är så påverkad av alkohol och narkotika att hon är sömndrucken och tidvis handlingsförlamad. Båda männen utför sexuella handlingar med henne i bilen. Sedan genomför den ene ett samlag med henne medan den andre står utanför. Därefter lyfter de tillsammans över henne till baksätet, där den andre genomför ett samlag. Hur ska gärningen för den förste mannen bedömas?',a:[
 [K6.gvt,'HD fann att fler än en hade förgripit sig på henne, delvis gemensamt och delvis var för sig men i en följd och i varandras omedelbara närhet. Med hänsyn till det och omständigheterna i övrigt var våldtäkten grov.'],
 [K6.vt,'Hovrätten bedömde det så, men HD ändrade till grov våldtäkt eftersom fler än en hade förgripit sig på henne.'],
 ['Två skilda brott av normalgraden, ett för varje man','HD såg det som att fler än en förgrep sig på henne, vilket särskilt ska beaktas vid bedömningen av om brottet är grovt.'],
 [K6.gso,'Samlag omfattas av 1 §, inte av 2 §.']],s:'NJA 2016 s. 819'},
{t:'grans',n:3,q:'Kan den som själv bara har genomfört ett av flera övergrepp dömas för grov våldtäkt på grund av att fler än en har förgripit sig på offret?',a:[
 ['Ja, om hans uppsåt omfattar att det var flera som förgrep sig på offret','Det uttalade HD med hänvisning till förarbetena. Det krävs inte heller att alla kan dömas som gärningsmän.'],
 ['Nej, han måste själv ha genomfört alla övergreppen','Det räcker att fler än en har förgripit sig på offret och att hans uppsåt omfattar det.'],
 ['Ja, oavsett vad han kände till','Hans uppsåt måste omfatta att det var flera som förgrep sig på offret.'],
 ['Nej, då döms alla för medhjälp','Den som har genomfört samlaget döms som gärningsman.']],s:'NJA 2016 s. 819'},
{t:'straff',n:1,q:'Vilken straffskala har grov våldtäkt?',a:[
 ['Fängelse i lägst fem och högst tolv år','Det framgår av 6 kap. 1 § tredje stycket. Maximistraffet höjdes 2026 från tio till tolv år.'],
 ['Fängelse i lägst fem och högst tio år','Det var straffskalan före 2026 års höjning av maximistraffet.'],
 ['Fängelse i lägst fyra och högst tio år','Det var en ännu äldre straffskala.'],
 ['Fängelse i lägst tre och högst sex år','Det är straffskalan för normalgraden.']],s:'BrB 6:1, prop. 2025/26:218 s. 88'}]);
farre['v03-grov-valdtakt']='Två typexempel, båda lästa HD-avgöranden. Gränsen är en helhetsbedömning, så egna exempel ges inte.';

ny('v03-oaktsam-valdtakt',[
{t:'typ',k:'p',n:3,q:'En man får sova över hos en kvinna. Hon har i förväg skickat ett meddelande till honom om att hon inte vill ha sex. De lägger sig i samma säng. Han börjar röra vid henne, för in fingrar i hennes underliv och genomför ett samlag. Hon är passiv hela tiden, och han är osäker på om hon sover. Han inser att det finns en risk att hon inte vill, men fortsätter. Det går inte att bevisa att han var likgiltig inför att hon inte deltog frivilligt. Hur ska gärningen bedömas?',a:[
 [K6.ovt,'HD fann att uppsåt inte var visat men att han hade insett risken för att hon inte deltog frivilligt och ändå genomfört handlingarna. Han var medvetet oaktsam, vilket i regel är grov oaktsamhet.'],
 [K6.vt,'HD ogillade åtalet för våldtäkt eftersom det fanns kvarstående tvivel om han var likgiltig inför att hon inte deltog frivilligt.'],
 ['Inget brott, eftersom hon inte sa nej under tiden','Passivitet är inte ett uttryck för frivillighet. Han insåg risken och tog den.'],
 [K6.oso,'Samlag och fingrar i underlivet är handlingar som avses i 1 §, och då är det oaktsamma brottet oaktsam våldtäkt.']],s:'NJA 2019 s. 668'},
{t:'grans',n:3,q:'En man och en kvinna har en sexuell relation. En natt har de först sex som hon deltar frivilligt i. När han då tar ett grepp om hennes hals visar hon att hon inte vill, och han slutar genast. Senare samma natt deltar hon inte frivilligt i oralsex och samlag, men hon är passiv och säger inte ifrån. Det är inte utrett att han misstänkte att hon inte ville. Kan han dömas för oaktsam våldtäkt?',a:[
 ['Nej, oaktsamheten är i vart fall inte grov','Det fanns inte tydligt stöd för att han borde ha förstått, och den oaktsamhet som möjligen fanns var inte så påfallande klandervärd att den var grov. HD frikände honom och uttalade att omedveten oaktsamhet kan räcka, men bara om den är grov.'],
 ['Ja, eftersom all oaktsamhet räcker','Lagen kräver grov oaktsamhet.'],
 ['Ja, eftersom hon faktiskt inte deltog frivilligt','Det räcker inte. Han måste ha varit grovt oaktsam i fråga om att hon inte deltog frivilligt.'],
 ['Nej, eftersom omedveten oaktsamhet aldrig kan räcka','Omedveten oaktsamhet kan räcka om den är grov. Här var den inte det.']],s:'NJA 2022 s. 237'},
{t:'grans',n:2,q:'Vad är det gärningsmannen ska ha varit grovt oaktsam om för att dömas för oaktsam våldtäkt?',a:[
 ['Omständigheten att den andra personen inte deltar frivilligt','Det framgår av 6 kap. 1 a §. Själva den sexuella handlingen ska vara uppsåtlig.'],
 ['Att en sexuell handling över huvud taget äger rum','Den sexuella handlingen ska vara uppsåtlig. Oaktsamheten gäller frivilligheten.'],
 ['Den andra personens ålder','Oaktsamhet om ålder regleras i 6 kap. 13 §.'],
 ['Risken för graviditet eller smitta','Oaktsamheten gäller att den andra inte deltar frivilligt.']],s:'BrB 6:1 a'},
{t:'grans',n:3,q:'När ska det inte dömas till ansvar för oaktsam våldtäkt, trots att gärningsmannen har varit grovt oaktsam?',a:[
 ['När gärningen med hänsyn till omständigheterna är mindre allvarlig','Det framgår av 6 kap. 1 a § andra stycket. Enligt HD bör ansvar normalt inte komma i fråga om gärningen vid uppsåt hade bedömts som mindre grovt brott.'],
 ['När parterna är gifta eller sambor och tidigare har haft frivilligt sex','Undantaget gäller när gärningen med hänsyn till omständigheterna är mindre allvarlig.'],
 ['När gärningsmannen är under 21 år och tidigare ostraffad','Undantaget gäller när gärningen med hänsyn till omständigheterna är mindre allvarlig.'],
 ['Aldrig, eftersom grov oaktsamhet alltid leder till ansvar','Undantaget gäller när gärningen med hänsyn till omständigheterna är mindre allvarlig.']],s:'BrB 6:1 a, NJA 2019 s. 668'},
{t:'stadie',n:3,q:'Är försök till oaktsam våldtäkt straffbart?',a:[
 ['Nej, oaktsam våldtäkt nämns inte i 6 kap. 15 §','Bara de uppsåtliga brotten räknas upp där.'],
 ['Ja, på samma sätt som vid våldtäkt','Oaktsam våldtäkt finns inte med i uppräkningen.'],
 ['Ja, men bara förberedelse','Oaktsam våldtäkt finns inte med i uppräkningen.'],
 ['Ja, om gärningen är grov','Någon grov grad av oaktsam våldtäkt finns inte.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har oaktsam våldtäkt?',a:[
 ['Fängelse i högst fyra år','Det framgår av 6 kap. 1 a §.'],
 ['Fängelse i lägst tre och högst sex år','Det är straffskalan för våldtäkt.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte, och straffmaximum är fyra år.'],
 ['Fängelse i lägst sex månader och högst fyra år','Något särskilt minimistraff anges inte.']],s:'BrB 6:1 a'}]);
farre['v03-oaktsam-valdtakt']='Ett typexempel ur HD:s första avgörande om brottet. Bedömningen av grov oaktsamhet är så beroende av det enskilda fallet att egna exempel inte ges.';

ny('v03-sexuellt-overgrepp',[
{t:'typ',k:'p',n:3,q:'En kvinna ligger nästan naken och sover eller är medvetslös. En man placerar sin penis alldeles intill hennes mun, utan att den rör vid henne. Hur ska gärningen bedömas?',a:[
 [K6.so,'HD fann att agerandet, trots att ingen fysisk beröring skedde, hade en påtaglig sexuell prägel och tydligt var ägnat att kränka hennes sexuella integritet. Det var en sexuell handling enligt 6 kap. 2 §.'],
 [K6.sof,'HD fann att det var en sexuell handling i lagens mening, och då tillämpas 2 § före bestämmelsen om sexuellt ofredande.'],
 [K6.vt,'Åtalet och domen gällde en annan sexuell handling än samlag eller därmed jämförlig handling. Någon beröring skedde inte.'],
 ['Inget brott, eftersom han aldrig rörde vid henne','HD fann att en sexuell handling inte alltid kräver fysisk beröring.']],s:'NJA 2024 s. 194'},
{t:'typ',k:'e',n:2,q:'På en fest har en kvinna somnat på en säng. En man lägger sig bredvid henne, för in handen innanför hennes trosor och smeker hennes könsorgan under ett par minuter utan att föra in fingrarna. Hon vaknar och knuffar bort honom. Vilket brott?',a:[
 [K6.so,'Han genomför en annan sexuell handling än samlag eller därmed jämförlig handling med en person som inte deltar frivilligt. Den som utnyttjas när hon sover kan aldrig anses delta frivilligt.'],
 [K6.sof,'En varaktig beröring av könsorganet är en sexuell handling. Sexuellt ofredande gäller bara i andra fall än de som avses tidigare i kapitlet.'],
 [K6.vt,'Uppgifterna anger att fingrarna inte fördes in. HD har i NJA 2008 s. 1096 II bedömt en beröring av könsorganet utan penetration som inte jämförlig med samlag.'],
 ['@ofredande','Handlingen är sexuell och bedöms enligt 6 kap.']],s:'BrB 6:2'},
{t:'grans',n:2,q:'Vad skiljer sexuellt övergrepp från våldtäkt?',a:[
 ['Sexuellt övergrepp gäller andra sexuella handlingar än samlag och handlingar som är jämförliga med samlag','Kravet på att den andra inte deltar frivilligt är detsamma.'],
 ['Vid sexuellt övergrepp krävs inte att deltagandet är ofrivilligt','Kravet på ofrivillighet är detsamma i 1 § och 2 §.'],
 ['Sexuellt övergrepp gäller gärningar mot barn, våldtäkt gärningar mot vuxna','Gränsen går vid den sexuella handlingens art, inte vid offrets ålder.'],
 ['Sexuellt övergrepp kräver våld eller hot, våldtäkt bara att deltagandet är ofrivilligt','Inget av brotten kräver våld eller hot. Gränsen går vid den sexuella handlingens art.']],s:'BrB 6:2'},
{t:'stadie',n:2,q:'Är försök till sexuellt övergrepp straffbart?',a:[
 ['Ja, försök är straffbart, men inte förberedelse eller stämpling','Det framgår av 6 kap. 15 §.'],
 ['Ja, och även förberedelse och stämpling','Bara försök är straffbart.'],
 ['Nej, bara det fullbordade brottet är straffbart','Försök är straffbart.'],
 ['Ja, men bara när brottet skulle vara grovt','Försök är straffbart också vid brott av normalgraden.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har sexuellt övergrepp av normalgraden?',a:[
 ['Fängelse i lägst sex månader och högst två år','Det framgår av 6 kap. 2 § första stycket.'],
 ['Fängelse i högst två år','Sedan 2022 finns ett minimistraff på sex månader.'],
 ['Fängelse i högst ett år','Det är straffskalan för mindre grovt brott.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt brott.']],s:'BrB 6:2'}]);
farre['v03-sexuellt-overgrepp']='Två typexempel: ett läst HD-avgörande och ett eget. Gränsen mot våldtäkt (jämförligt med samlag) och mot sexuellt ofredande avgörs i det enskilda fallet.';

ny('v21-sexuellt-overgrepp-mindre-grovt',[
{t:'straff',n:1,q:'Vilken straffskala gäller för sexuellt övergrepp som är mindre grovt brott?',a:[
 ['Fängelse i högst ett år','Det framgår av 6 kap. 2 § andra stycket.'],
 ['Böter eller fängelse i högst ett år','Böter ingår inte i straffskalan.'],
 ['Fängelse i lägst sex månader och högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i högst sex månader','Straffmaximum är ett år.']],s:'BrB 6:2'},
{t:'ovrigt',n:2,q:'Är ”sexuellt övergrepp, mindre grovt brott” en egen brottsbeteckning i lagtexten?',a:[
 ['Nej, lagen anger bara en lindrigare straffskala för sexuellt övergrepp om brottet är mindre grovt','Brottsbeteckningen är sexuellt övergrepp. I domslut anges ofta tillägget mindre grovt brott.'],
 ['Ja, ett mindre grovt sexuellt övergrepp ska rubriceras som sexuellt ofredande','Rubriceringen är fortfarande sexuellt övergrepp, med en lindrigare straffskala.'],
 ['Ja, det heter ringa sexuellt övergrepp och har en egen straffskala','Någon sådan brottsbeteckning finns inte.'],
 ['Ja, det heter sexuellt tvång, som är beteckningen för mindre grova fall','Sexuellt tvång var den tidigare beteckningen på brottet i 2 §, inte en beteckning för mindre grova fall.']],s:'BrB 6:2'}]);
farre['v21-sexuellt-overgrepp-mindre-grovt']='Ingen läst praxis om var gränsen mot normalgraden går efter 2022 års ändringar. Därför finns inga typexempel.';

ny('v03-grovt-sexuellt-overgrepp',[
{t:'straff',n:1,q:'Vilken straffskala har grovt sexuellt övergrepp?',a:[
 ['Fängelse i lägst ett och högst sex år','Det framgår av 6 kap. 2 § tredje stycket.'],
 ['Fängelse i lägst sex månader och högst sex år','Minimistraffet är ett år.'],
 ['Fängelse i lägst fem och högst tolv år','Det är straffskalan för grov våldtäkt.'],
 ['Fängelse i lägst sex månader och högst två år','Det är straffskalan för normalgraden.']],s:'BrB 6:2'}]);
farre['v03-grovt-sexuellt-overgrepp']='Ingen läst praxis där grovt sexuellt övergrepp döms ut enligt nu gällande lydelse. Gränsen är en helhetsbedömning.';

ny('v03-oaktsamt-sexuellt-overgrepp',[
{t:'grans',n:2,q:'Vad skiljer oaktsamt sexuellt övergrepp från sexuellt övergrepp?',a:[
 ['Gärningsmannen har inte uppsåt till men är grovt oaktsam beträffande att den andra personen inte deltar frivilligt','Det framgår av 6 kap. 3 §.'],
 ['Den sexuella handlingen har skett av misstag, utan avsikt att röra vid den andre','Den sexuella handlingen ska vara uppsåtlig. Oaktsamheten gäller frivilligheten.'],
 ['Gärningsmannen har varit oaktsam i fråga om den andra personens ålder','Oaktsamhet om ålder regleras i 6 kap. 13 §.'],
 ['Gärningsmannen har varit oaktsam, men oaktsamheten behöver inte vara grov','Lagen kräver grov oaktsamhet.']],s:'BrB 6:3'},
{t:'grans',n:3,q:'Finns det något undantag från ansvar för oaktsamt sexuellt övergrepp?',a:[
 ['Ja, om gärningen med hänsyn till omständigheterna är mindre allvarlig ska det inte dömas till ansvar','Det framgår av 6 kap. 3 § andra stycket.'],
 ['Nej, grov oaktsamhet leder alltid till ansvar','Om gärningen med hänsyn till omständigheterna är mindre allvarlig ska det inte dömas till ansvar.'],
 ['Ja, om parterna är gifta eller sambor','Undantaget gäller gärningar som med hänsyn till omständigheterna är mindre allvarliga, inte en viss relation.'],
 ['Ja, om gärningsmannen genast avbryter och ber om ursäkt','Undantaget gäller gärningar som med hänsyn till omständigheterna är mindre allvarliga.']],s:'BrB 6:3'},
{t:'straff',n:1,q:'Vilken straffskala har oaktsamt sexuellt övergrepp?',a:[
 ['Fängelse i högst fyra år','Det framgår av 6 kap. 3 §.'],
 ['Fängelse i lägst sex månader och högst två år','Det är straffskalan för det uppsåtliga brottet.'],
 ['Böter eller fängelse i högst ett år','Straffskalan är fängelse i högst fyra år.'],
 ['Fängelse i högst ett år','Straffmaximum är fyra år.']],s:'BrB 6:3'}]);
farre['v03-oaktsamt-sexuellt-overgrepp']='Ingen läst praxis om brottet. Bedömningen av grov oaktsamhet är beroende av det enskilda fallet.';

ny('v03-valdtakt-mot-barn',[
{t:'typ',k:'p',n:3,q:'En vuxen man har länge sökt kontakt med en elvaårig flicka på nätet. I en videochatt, där han ser henne i realtid, instruerar han henne att posera naken och att föra upp en penna och sedan en ficklampa i sitt underliv, medan han spelar in. Han är inte på samma plats som hon. Hur ska gärningen i den del som gäller att hon förde in föremålen bedömas?',a:[
 [K6.vtb,'HD fann att han genom att i realtid instruera och titta hade genomfört den sexuella handlingen med henne, och att den med hänsyn till kränkningens allvar var jämförlig med samlag: hon var elva år, penetrerade sig själv med föremål, instruktionerna var förödmjukande och han dokumenterade det.'],
 [K6.sob,'HD fann att handlingen var jämförlig med samlag, och då är brottet våldtäkt mot barn.'],
 [K6.pos,'Han dömdes också för det, men den del där hon förde in föremål i underlivet var en sexuell handling jämförlig med samlag.'],
 ['Inget brott enligt 4–6 §§, eftersom han inte var på samma plats','HD fann att den som instruerar och ser på i realtid genomför handlingen med barnet.']],s:'NJA 2021 s. 827'},
{t:'typ',k:'p',n:3,q:'En ung man förmår en flicka till bland annat ett samlag genom att lova betalning. Hon är under femton år. Han vet inte hur gammal hon är, men det fanns tydliga varningssignaler om hennes ålder som han inte kontrollerade. Hur ska gärningen bedömas?',a:[
 [K6.vtb,'HD fann att han var oaktsam om att hon inte hade fyllt femton år, vilket räcker enligt 6 kap. 13 §. Eftersom han hade förmått henne genom att lova betalning kunde brottet inte anses mindre grovt.'],
 [K6.sub,'HD fann att brottet inte kunde anses mindre grovt när barnet hade förmåtts genom löfte om betalning.'],
 [K6.bkop,'Barnet var under femton år. Då tillämpas 4 §, som går före 9 §.'],
 ['Inget brott enligt 4 §, eftersom han inte visste hennes ålder','Enligt 6 kap. 13 § räcker det att gärningsmannen har varit oaktsam om åldern.']],s:'NJA 2022 s. 826'},
{t:'typ',k:'e',n:1,q:'En 25-årig man har ett vaginalt samlag med en 13-årig flicka. Hon säger själv att hon ville, och han har varken övertalat eller tvingat henne. Han vet hur gammal hon är. Vilket brott?',a:[
 [K6.vtb,'Den som genomför ett samlag med ett barn under femton år döms för våldtäkt mot barn. Det krävs inte att barnet deltar ofrivilligt.'],
 ['Inget brott, eftersom hon deltog frivilligt','Ett barn under femton år kan inte samtycka till samlag med rättslig verkan. Frivillighet är inget rekvisit i 4 §.'],
 [K6.vt,'Mot barn under femton år tillämpas den särskilda bestämmelsen i 4 §.'],
 [K6.sub,'Det lindrigare brottet gäller bara om gärningen är mindre grov. Med tolv års åldersskillnad och ett barn på tretton år finns inget som talar för det.']],s:'BrB 6:4'},
{t:'typ',k:'e',n:2,q:'En man bor sedan tio år ihop med sin sambo och hennes dotter, som han har uppfostrat som sin egen. När dottern är 16 år har han ett vaginalt samlag med henne. Hon gör inget motstånd. Vilket brott?',a:[
 [K6.vtb,'Bestämmelsen gäller också mot ett barn som har fyllt femton men inte arton år och som står under gärningsmannens fostran. Det framgår av 6 kap. 4 § andra stycket 1 b.'],
 ['Inget brott, eftersom hon har fyllt femton år','För barn mellan femton och arton år som står under gärningsmannens fostran gäller 4 § andra stycket.'],
 [K6.sav,'Hon är inte hans avkomling, och det brottet gäller bara i andra fall än de som avses tidigare i kapitlet.'],
 [K6.vt,'Våldtäkt kräver att personen inte deltar frivilligt. Här gäller den särskilda bestämmelsen om barn under gärningsmannens fostran.']],s:'BrB 6:4'},
{t:'typ',k:'e',n:1,q:'En 30-årig fotbollstränare tar med en 14-årig spelare till omklädningsrummet efter träningen och låter henne utföra oralsex på honom. Han vet hur gammal hon är. Vilket brott?',a:[
 [K6.vtb,'Han genomför ett oralt samlag med ett barn under femton år.'],
 [K6.sob,'Oralt samlag omfattas av 4 §. Sexuellt övergrepp mot barn gäller andra sexuella handlingar.'],
 [K6.sofb,'Det brottet gäller bara i andra fall än de som avses tidigare i kapitlet.'],
 [K6.sub,'Det lindrigare brottet gäller bara om gärningen är mindre grov. En vuxen tränare och en 14-årig spelare är inte ett sådant fall.']],s:'BrB 6:4'},
{t:'typ',k:'f',n:3,q:'En vuxen man utger sig i en chatt för att vara en jämnårig pojke och får en tolvårig flicka att lova att göra som han ber. På hans uppmaning filmar hon senare samma kväll, ensam i sitt rum, när hon för in fingrar i sitt underliv, och skickar filmen till honom. Han ser den först dagen efter. Vilket brott?',a:[
 [K6.vtb,'Sedan 2022 döms också den som på ett otillbörligt sätt förmår barnet att företa en sådan handling. Enligt förarbetena gäller det just när gärningsmannen inte deltar i realtid, och att utge sig för att vara jämnårig nämns som exempel på otillbörlig påverkan.'],
 ['Inget brott enligt 4 §, eftersom han inte deltog när handlingen utfördes','Så var rättsläget före 2022, se NJA 2018 s. 1103. Lagen ändrades för att täcka just dessa fall.'],
 [K6.sofb,'Det brottet gäller bara i andra fall än de som avses tidigare i kapitlet. Handlingen här är jämförlig med samlag.'],
 [K6.kon,'Han har inte bara föreslagit en träff. Han har förmått barnet till en sexuell handling.']],s:'prop. 2021/22:231 s. 87, BrB 6:4'},
{t:'grans',n:2,q:'Måste åklagaren vid våldtäkt mot barn visa att gärningsmannen visste att barnet var under femton år?',a:[
 ['Nej, det räcker att han var oaktsam i fråga om barnets ålder','Det framgår av 6 kap. 13 §. Sedan 2018 räcker också omedveten oaktsamhet, se NJA 2022 s. 826.'],
 ['Ja, uppsåt till barnets ålder krävs alltid','6 kap. 13 § gör att oaktsamhet räcker i fråga om åldern.'],
 ['Nej, ansvaret är strikt och gäller oavsett vad han kunde förstå','Det krävs åtminstone oaktsamhet om åldern.'],
 ['Ja, om barnet självt har ljugit om sin ålder','Då prövas om gärningsmannen ändå var oaktsam, till exempel för att han bortsåg från varningssignaler.']],s:'BrB 6:13'},
{t:'stadie',n:2,q:'Vilka förstadier och liknande gärningar är straffbara vid våldtäkt mot barn?',a:[
 ['Försök, förberedelse och stämpling samt underlåtenhet att avslöja eller förhindra brottet','Det framgår av 6 kap. 15 §.'],
 ['Försök och förberedelse, men inte stämpling','Också stämpling och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Också underlåtenhet att avslöja eller förhindra brottet är straffbar.'],
 ['Bara försök, eftersom övriga förstadier inte är straffbara vid det här brottet','Försök, förberedelse och stämpling är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har våldtäkt mot barn av normalgraden?',a:[
 ['Fängelse i lägst tre och högst sex år','Det framgår av 6 kap. 4 § första stycket.'],
 ['Fängelse i lägst två och högst sex år','Det var den tidigare straffskalan. Minimistraffet är numera tre år.'],
 ['Fängelse i högst fyra år','Det är straffskalan för sexuellt utnyttjande av barn.'],
 ['Fängelse i lägst fem och högst tolv år','Det är straffskalan för grov våldtäkt mot barn.']],s:'BrB 6:4'}]);

ny('v03-grov-valdtakt-mot-barn',[
{t:'grans',n:3,q:'Vid grov våldtäkt mot en vuxen krävs våld eller hot av ”särskilt allvarlig art”. Vad gäller i motsvarande punkt vid grov våldtäkt mot barn?',a:[
 ['Det räcker att gärningsmannen har använt våld eller hot om brottslig gärning','Lagtexten i 4 § tredje stycket ställer inte kravet att våldet eller hotet ska vara av särskilt allvarlig art.'],
 ['Samma krav på särskilt allvarlig art','Lagtexterna skiljer sig åt på den punkten.'],
 ['Våld och hot saknar betydelse när offret är ett barn','Våld eller hot om brottslig gärning ska särskilt beaktas.'],
 ['Det krävs att vapen har använts','Vapen nämns inte i lagtexten.']],s:'BrB 6:4 och 6:1'},
{t:'straff',n:1,q:'Vilken straffskala har grov våldtäkt mot barn?',a:[
 ['Fängelse i lägst fem och högst tolv år','Det framgår av 6 kap. 4 § tredje stycket. Maximistraffet höjdes 2026 från tio till tolv år.'],
 ['Fängelse i lägst fem och högst tio år','Det var straffskalan före 2026 års höjning av maximistraffet.'],
 ['Fängelse i lägst tre och högst sex år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst sex och högst arton år','Straffskalan är fem till tolv år.']],s:'BrB 6:4, prop. 2025/26:218 s. 88'}]);
farre['v03-grov-valdtakt-mot-barn']='Gränsen är en helhetsbedömning, och inget läst HD-avgörande prövar den enligt nu gällande lydelse. Därför finns inga typexempel.';

ny('v03-sexuellt-utnyttjande-av-barn',[
{t:'grans',n:2,q:'När döms för sexuellt utnyttjande av barn i stället för våldtäkt mot barn?',a:[
 ['När brottet enligt 4 § med hänsyn till omständigheterna är mindre grovt','Det framgår av 6 kap. 5 §.'],
 ['När barnet har fyllt femton men inte arton år','Åldersgränserna är desamma som i 4 §.'],
 ['När handlingen inte är jämförlig med samlag','Då tillämpas 6 §, sexuellt övergrepp mot barn.'],
 ['När gärningsmannen inte kände till barnets ålder','Oaktsamhet om ålder regleras i 13 § och leder inte i sig till det lindrigare brottet.']],s:'BrB 6:5'},
{t:'grans',n:3,q:'En ung man förmår en flicka under femton år till samlag genom att lova betalning. Kan gärningen bedömas som det lindrigare brottet sexuellt utnyttjande av barn?',a:[
 ['Nej, löftet om betalning gör att brottet inte kan anses mindre grovt','Det gällde enligt HD även när gärningsmannen bara var omedvetet oaktsam om åldern.'],
 ['Ja, om han inte kände till hennes ålder','HD fann att det inte fanns utrymme för det ens vid omedveten oaktsamhet om åldern.'],
 ['Ja, om det var hon som tog initiativet','Ersättningen gjorde att brottet inte kunde anses mindre grovt.'],
 ['Ja, eftersom inget våld eller tvång användes','Avsaknad av våld gör inte brottet mindre grovt.']],s:'NJA 2022 s. 826'},
{t:'grans',n:3,q:'En pojke på 17 år och en månad och en flicka på 14 år och sju månader är kamrater sedan länge och har ett samlag som båda vill. Ingen påtryckning förekommer. Hur ska pojkens ansvar bedömas?',a:[
 ['Inget ansvar, eftersom det är uppenbart att samlaget inte innebar något övergrepp mot henne','Gärningen föll under 5 §, men HD tillämpade ansvarsfrihetsregeln i 6 kap. 14 §. Regeln kan tillämpas också vid en kamratlig relation. Ett kärleksförhållande krävs inte.'],
 ['@v03-valdtakt-mot-barn','HD tillämpade ansvarsfrihetsregeln i 14 §.'],
 ['@v03-sexuellt-utnyttjande-av-barn','Gärningen föll under 5 §, men ansvarsfrihetsregeln i 14 § tillämpades.'],
 ['Inget ansvar, eftersom den som är under arton år inte kan dömas för brottet','Skälet var den ringa skillnaden i ålder och utveckling och omständigheterna i övrigt, inte hans ålder i sig.']],s:'NJA 2007 s. 201'},
{t:'stadie',n:2,q:'Är försök till sexuellt utnyttjande av barn straffbart?',a:[
 ['Ja, försök är straffbart','Brottet räknas upp i 6 kap. 15 § första stycket.'],
 ['Nej','Brottet räknas upp i 6 kap. 15 § första stycket.'],
 ['Ja, och även stämpling','Stämpling gäller bara de brott som räknas upp i andra stycket.'],
 ['Bara om barnet är under tolv år','Någon sådan gräns finns inte.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har sexuellt utnyttjande av barn?',a:[
 ['Fängelse i högst fyra år','Det framgår av 6 kap. 5 §.'],
 ['Fängelse i lägst tre och högst sex år','Det är straffskalan för våldtäkt mot barn.'],
 ['Fängelse i högst två år','Straffmaximum är fyra år.'],
 ['Böter eller fängelse i högst ett år','Böter ingår inte, och straffmaximum är fyra år.']],s:'BrB 6:5'}]);
farre['v03-sexuellt-utnyttjande-av-barn']='Brottet är den mindre grova graden av våldtäkt mot barn och tillämpas restriktivt. Gränsen avgörs i det enskilda fallet, så bara gränsfrågor ur praxis ges.';

ny('v03-sexuellt-overgrepp-mot-barn',[
{t:'typ',k:'p',n:2,q:'En praktikant på en förskola för in handen mellan skinkorna på en fyraårig pojke och vidrör hans analöppning och könsorgan. Beröringen är kortvarig och ger pojken övergående smärta men ingen skada. Hur ska gärningen bedömas?',a:[
 [K6.sob,'HD fann att handlingen inte var jämförlig med samlag och därför inte våldtäkt mot barn. Den var inte heller grov, trots pojkens ålder och praktikantens tillsynsansvar.'],
 [K6.vtb,'HD fann att handlingen med hänsyn till kränkningens art inte var jämförlig med samlag.'],
 [K6.gsob,'HD fann att varken tillvägagångssättet eller pojkens ålder räckte för att brottet skulle vara grovt enligt den lydelse som då gällde.'],
 [K6.sofb,'Det var en sexuell handling, och då tillämpas 6 § före bestämmelsen om sexuellt ofredande.']],s:'NJA 2006 s. 221'},
{t:'typ',k:'p',n:3,q:'En vuxen man har videosamtal med en flicka under femton år. Han får henne att smeka sina bröst och onanera inför kameran medan han ser på och själv onanerar. De är aldrig i samma rum. Omfattas det av bestämmelsen om sexuellt övergrepp mot barn?',a:[
 ['Ja, att få barnet att utföra handlingen på sig själv inför honom räcker','Det är att genomföra en sexuell handling med barnet. HD fann att det gäller även om gärningsmannen inte själv utför handlingen och inte är på samma plats.'],
 ['Nej, han måste själv röra vid barnet','HD fann att beröring från gärningsmannen inte krävs.'],
 ['Nej, det är bara utnyttjande av barn för sexuell posering','Att förmå barnet att smeka sig och onanera är en sexuell handling och inte bara posering.'],
 ['Nej, en sådan tolkning strider mot legalitetsprincipen','HD fann att tillämpningen inte strider mot legalitetsprincipen.']],s:'NJA 2015 s. 501'},
{t:'typ',k:'e',n:2,q:'En 40-årig man tar en tolvårig flickas hand, lägger den om sin penis och får henne att onanera åt honom under några minuter. Vilket brott?',a:[
 [K6.sob,'Han genomför med ett barn under femton år en annan sexuell handling än samlag eller därmed jämförlig handling. Att onanera åt någon är enligt NJA 2008 s. 482 II i de flesta fall inte jämförligt med samlag.'],
 [K6.sofb,'En varaktig beröring av könsorganet är en sexuell handling, och då tillämpas 6 § före 10 §.'],
 [K6.pos,'Posering gäller att barnet visar upp sig. Här utförs en sexuell handling med barnet.'],
 [K6.sobm,'En vuxen man som får en tolvåring att onanera åt honom i flera minuter är inte ett mindre grovt fall.']],s:'BrB 6:6'},
{t:'stadie',n:2,q:'Är försök till sexuellt övergrepp mot barn straffbart?',a:[
 ['Ja, försök är straffbart','Brottet räknas upp i 6 kap. 15 § första stycket.'],
 ['Nej','Brottet räknas upp i 6 kap. 15 § första stycket.'],
 ['Ja, och även förberedelse och stämpling','Förberedelse och stämpling gäller bara de brott som räknas upp i andra stycket.'],
 ['Bara vid grovt brott','Försök är straffbart också vid normalgraden.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har sexuellt övergrepp mot barn av normalgraden?',a:[
 ['Fängelse i lägst sex månader och högst två år','Det framgår av 6 kap. 6 § första stycket.'],
 ['Fängelse i högst två år','Sedan 2022 finns ett minimistraff på sex månader.'],
 ['Fängelse i högst ett år','Det är straffskalan för mindre grovt brott.'],
 ['Fängelse i lägst ett år och sex månader och högst sex år','Det är straffskalan för grovt brott.']],s:'BrB 6:6'}]);
farre['v03-sexuellt-overgrepp-mot-barn']='Tre typexempel: två lästa HD-avgöranden och ett eget. NJA 2008 s. 1096 II används inte, eftersom samlagsbegreppet ändrades 2022.';

ny('v21-sexuellt-overgrepp-mot-barn-mindre-grovt',[
{t:'grans',n:3,q:'Kan ansvarsfrihetsregeln i 6 kap. 14 § tillämpas på ett sexuellt övergrepp mot barn?',a:[
 ['Ja, men bara på ett mindre grovt brott mot ett barn under femton år','Regeln gäller en gärning enligt 6 § andra stycket. Det krävs också att det är uppenbart att gärningen inte har inneburit något övergrepp mot barnet.'],
 ['Ja, på alla grader av sexuellt övergrepp mot barn','Regeln gäller bara det mindre grova brottet enligt 6 § andra stycket.'],
 ['Nej, regeln gäller bara sexuellt utnyttjande av barn','Regeln kan tillämpas också på en gärning enligt 6 § andra stycket mot ett barn under femton år.'],
 ['Ja, om barnets vårdnadshavare har samtyckt','Föräldrarnas samtycke saknar betydelse.']],s:'BrB 6:14'},
{t:'straff',n:1,q:'Vilken straffskala gäller för sexuellt övergrepp mot barn som är mindre grovt brott?',a:[
 ['Fängelse i högst ett år','Det framgår av 6 kap. 6 § andra stycket.'],
 ['Böter eller fängelse i högst ett år','Böter ingår inte i straffskalan.'],
 ['Fängelse i lägst sex månader och högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i högst sex månader','Straffmaximum är ett år.']],s:'BrB 6:6'}]);
farre['v21-sexuellt-overgrepp-mot-barn-mindre-grovt']='Ingen läst praxis om gränsen mot normalgraden enligt nu gällande lydelse. Därför finns inga typexempel.';

ny('v04-grovt-sexuellt-overgrepp-mot-barn',[
{t:'straff',n:1,q:'Vilken straffskala har grovt sexuellt övergrepp mot barn?',a:[
 ['Fängelse i lägst ett år och sex månader och högst sex år','Det framgår av 6 kap. 6 § tredje stycket.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt sexuellt övergrepp mot vuxna. Mot barn är minimistraffet ett år och sex månader.'],
 ['Fängelse i lägst sex månader och högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst fem och högst tolv år','Det är straffskalan för grov våldtäkt mot barn.']],s:'BrB 6:6'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid grovt sexuellt övergrepp mot barn?',a:[
 ['Bara försök','Brottet räknas upp i 6 kap. 15 § första stycket men inte i andra stycket.'],
 ['Försök, förberedelse och stämpling','Förberedelse och stämpling gäller bara de brott som räknas upp i andra stycket.'],
 ['Inga','Försök är straffbart.'],
 ['Bara stämpling','Det är försök som är straffbart.']],s:'BrB 6:15'}]);
farre['v04-grovt-sexuellt-overgrepp-mot-barn']='Kvalifikationsgrunderna har ändrats sedan de lästa HD-avgörandena, och gränsen är en helhetsbedömning. Därför finns inga typexempel.';

ny('v15-family-samlag-med-avkomling',[
{t:'typ',k:'e',n:2,q:'En 50-årig man och hans 25-åriga biologiska dotter har vid flera tillfällen vaginala samlag. Båda deltar helt frivilligt, och ingen av dem har påverkat den andra otillbörligt. Vilket brott begår mannen?',a:[
 [K6.sav,'Den som har vaginalt samlag med sitt eget barn döms för samlag med avkomling, när gärningen inte är straffbar enligt någon tidigare bestämmelse i kapitlet.'],
 ['Inget brott, eftersom båda är vuxna och deltar frivilligt','Samlag med eget barn är straffbart även när båda är vuxna och deltar frivilligt.'],
 [K6.vt,'Våldtäkt kräver att personen inte deltar frivilligt. Här deltar båda frivilligt.'],
 [K6.vtb,'Dottern är 25 år. Bestämmelsen om avkomlingar mellan femton och arton år gäller inte.']],s:'BrB 6:7'},
{t:'grans',n:2,q:'Vilken sexuell handling omfattas av bestämmelsen om samlag med avkomling?',a:[
 ['Bara vaginalt samlag','Lagtexten i 6 kap. 7 § anger uttryckligen vaginalt samlag.'],
 ['Alla sexuella handlingar','Bara vaginalt samlag omfattas.'],
 ['Vaginalt, analt och oralt samlag','Bara vaginalt samlag omfattas av 7 §.'],
 ['Samlag och jämförliga handlingar','Bara vaginalt samlag omfattas.']],s:'BrB 6:7'},
{t:'vem',n:3,q:'En kvinna har förmåtts till ett samlag med sin far genom olaga tvång. Kan hon dömas för brott enligt 6 kap. 7 §?',a:[
 ['Nej, den som har tvingats till gärningen omfattas inte av bestämmelsen','Bestämmelsen gäller inte den som har förmåtts till gärningen genom olaga tvång eller på annat otillbörligt sätt. Det framgår av 6 kap. 7 § tredje stycket.'],
 ['Ja, båda döms alltid för brottet','Tredje stycket undantar den som har förmåtts genom tvång eller på annat otillbörligt sätt.'],
 ['Ja, men straffet sätts ned på grund av tvånget','Hon ska inte dömas alls.'],
 ['Nej, bara föräldern kan dömas enligt bestämmelsen','Bestämmelsen gäller den som har samlag med eget barn eller dess avkomling. Undantaget i tredje stycket är skälet här.']],s:'BrB 6:7'},
{t:'straff',n:1,q:'Vilken straffskala har samlag med avkomling?',a:[
 ['Fängelse i högst två år','Det framgår av 6 kap. 7 § första stycket.'],
 ['Fängelse i högst ett år','Det är straffskalan för samlag med syskon.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte i straffskalan.'],
 ['Fängelse i lägst sex månader och högst fyra år','Straffskalan är fängelse i högst två år.']],s:'BrB 6:7'}]);
farre['v15-family-samlag-med-avkomling']='Ovanligt brott. Ett eget exempel som följer lagtextens rekvisit. Det lästa HD-avgörandet gäller bara påföljden.';

ny('v15-family-samlag-med-syskon',[
{t:'typ',k:'e',n:2,q:'En 30-årig man och hans 28-åriga syster, som har samma mor och far, har ett vaginalt samlag som båda deltar frivilligt i. Vilket brott?',a:[
 [K6.ssy,'Den som har vaginalt samlag med sitt helsyskon döms för samlag med syskon.'],
 [K6.sav,'Det brottet gäller samlag med eget barn eller dess avkomling.'],
 ['Inget brott, eftersom båda är vuxna och deltar frivilligt','Samlag mellan helsyskon är straffbart även när båda är vuxna och deltar frivilligt.'],
 [K6.vt,'Våldtäkt kräver att personen inte deltar frivilligt.']],s:'BrB 6:7'},
{t:'grans',n:2,q:'Två vuxna halvsyskon, med samma mor men olika fäder, har ett frivilligt vaginalt samlag. Är det samlag med syskon?',a:[
 ['Nej, bestämmelsen gäller bara helsyskon','Lagtexten i 6 kap. 7 § andra stycket anger helsyskon.'],
 ['Ja, alla syskon omfattas','Bara helsyskon omfattas.'],
 ['Ja, om de har vuxit upp tillsammans','Uppväxten avgör inte. Lagtexten anger helsyskon.'],
 ['Ja, men straffet är lägre','Gärningen omfattas inte alls av bestämmelsen.']],s:'BrB 6:7'},
{t:'straff',n:1,q:'Vilken straffskala har samlag med syskon?',a:[
 ['Fängelse i högst ett år','Det framgår av 6 kap. 7 § andra stycket.'],
 ['Fängelse i högst två år','Det är straffskalan för samlag med avkomling.'],
 ['Böter eller fängelse i högst ett år','Böter ingår inte i straffskalan.'],
 ['Böter','Straffskalan är fängelse i högst ett år.']],s:'BrB 6:7'}]);
farre['v15-family-samlag-med-syskon']='Ovanligt brott utan läst praxis. Ett eget exempel som följer lagtextens rekvisit.';

ny('v03-utnyttjande-av-barn-for-sexuell-posering',[
{t:'typ',k:'e',n:1,q:'En vuxen man chattar med en trettonårig flicka och får henne att i ett videosamtal klä av sig naken och visa upp sitt underliv för kameran. Hon rör inte vid sig själv, och han ger inga andra instruktioner. Vilket brott i 6 kap.?',a:[
 [K6.pos,'Han främjar att ett barn under femton år utför sexuell posering.'],
 [K6.sob,'Enbart posering, utan att barnet utför någon sexuell handling på sig själv, faller normalt utanför begreppet sexuell handling.'],
 [K6.vtb,'Ingen handling jämförlig med samlag har förekommit.'],
 [K6.kon,'Han har inte föreslagit någon träff.']],s:'BrB 6:8'},
{t:'typ',k:'f',n:3,q:'En man är barnvakt åt en tioårig flicka. När hon sover drar han av henne täcket och nattlinnet, särar på hennes ben så att underlivet exponeras och står och tittar. Han rör inte vid hennes könsorgan. Flickan vaknar aldrig. Vilket brott i 6 kap.?',a:[
 [K6.pos,'Sedan 2022 döms också den som försätter barnet i en situation som innebär sexuell posering. Enligt förarbetena omfattas just fall där barnet är passivt, till exempel på grund av sömn.'],
 ['Inget brott enligt 8 §, eftersom barnet inte själv poserade','Sedan 2022 omfattas också den som försätter ett passivt barn i en sådan situation.'],
 [K6.sob,'Uppgifterna anger ingen beröring av könsorganet eller annan sexuell handling med barnet.'],
 [K6.sofb,'Det brottet gäller bara i andra fall än de som avses tidigare i kapitlet.']],s:'prop. 2021/22:231 s. 89–90, BrB 6:8'},
{t:'grans',n:2,q:'När är det straffbart enligt 6 kap. 8 § att främja att en sextonåring utför sexuell posering?',a:[
 ['När poseringen är ägnad att skada barnets hälsa eller utveckling','Det framgår av 6 kap. 8 § andra stycket och gäller barn som har fyllt femton men inte arton år.'],
 ['Alltid, eftersom alla under arton år skyddas på samma sätt','För barn som har fyllt femton men inte arton år krävs att poseringen är ägnad att skada barnets hälsa eller utveckling.'],
 ['Aldrig, eftersom åldersgränsen för sexuellt självbestämmande är femton år','För barn som har fyllt femton men inte arton år är det straffbart när poseringen är ägnad att skada barnets hälsa eller utveckling.'],
 ['Bara om ersättning har utlovats eller betalats','Ersättning krävs inte. Det avgörande är om poseringen är ägnad att skada barnets hälsa eller utveckling.']],s:'BrB 6:8'},
{t:'straff',n:1,q:'Vilken straffskala har utnyttjande av barn för sexuell posering av normalgraden?',a:[
 ['Fängelse i högst två år','Det framgår av 6 kap. 8 § första stycket. Böter togs bort ur straffskalan 2022.'],
 ['Böter eller fängelse i högst två år','Det var straffskalan före 2022.'],
 ['Fängelse i lägst sex månader och högst sex år','Det är straffskalan för grovt brott.'],
 ['Fängelse i högst ett år','Straffmaximum är två år.']],s:'BrB 6:8'}]);
farre['v03-utnyttjande-av-barn-for-sexuell-posering']='Två typexempel: ett eget och ett som bygger på förarbetena till 2022 års utvidgning. Gränsen mot sexuell handling avgörs i det enskilda fallet.';

ny('v04-grovt-utnyttjande-av-barn-for-sexuell-posering',[
{t:'stadie',n:3,q:'Vilka förstadier och liknande gärningar är straffbara vid grovt utnyttjande av barn för sexuell posering?',a:[
 ['Försök, förberedelse och stämpling samt underlåtenhet att avslöja eller förhindra brottet','Brottet räknas upp i båda styckena i 6 kap. 15 §.'],
 ['Försök och förberedelse, men inte stämpling','Också stämpling och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Också underlåtenhet att avslöja eller förhindra brottet är straffbar.'],
 ['Bara försök, eftersom övriga förstadier inte är straffbara vid det här brottet','Försök, förberedelse och stämpling är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har grovt utnyttjande av barn för sexuell posering?',a:[
 ['Fängelse i lägst sex månader och högst sex år','Det framgår av 6 kap. 8 § tredje stycket.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst ett och högst sex år','Minimistraffet är sex månader.'],
 ['Fängelse i lägst två och högst tio år','Det är straffskalan för grovt koppleri.']],s:'BrB 6:8'}]);
farre['v04-grovt-utnyttjande-av-barn-for-sexuell-posering']='Ingen läst praxis om gränsen mot grovt brott. Gränsen är en helhetsbedömning.';

ny('v04-utnyttjande-av-barn-genom-kop-av-sexuell-handling',[
{t:'typ',k:'e',n:1,q:'En 45-årig man får kontakt med en 16-årig flicka på nätet och erbjuder henne 2 000 kronor för ett samlag. De träffas, han betalar och samlaget genomförs. Han vet hur gammal hon är. Hon står inte i något beroendeförhållande till honom, hon tvingas inte, och ingenting tyder på att han utnyttjar någon särskild sårbarhet hos henne. Vilket brott?',a:[
 [K6.bkop,'Han förmår ett barn som inte har fyllt arton år att mot ersättning företa en sexuell handling.'],
 [K6.kop,'Det brottet gäller bara i andra fall än de som avses tidigare i kapitlet. När den som säljer är under arton år tillämpas 9 §.'],
 [K6.vtb,'Hon har fyllt femton år, och uppgifterna anger inget av de särskilda förhållanden som avses i 4 § andra stycket.'],
 ['Inget brott, eftersom hon har fyllt femton år','Att förmå någon under arton år till en sexuell handling mot ersättning är straffbart enligt 9 §.']],s:'BrB 6:9'},
{t:'grans',n:3,q:'En man frågar upprepade gånger och närgånget en flicka under arton år på gatan om han får köpa sex av henne, trots att hon tydligt har sagt nej. Åklagaren åtalar bara för sexuellt ofredande. Vad ska han dömas för?',a:[
 ['Sexuellt ofredande, eftersom handlandet har en klar sexuell inriktning och han framhärdar trots hennes nej','Så dömde HD i NJA 2016 s. 129. HD prövade bara det åtalade brottet. Hovrätten hade ansett att gärningen var ett försök till köp av sexuell handling av barn, som inte var åtalat.'],
 ['Försök till utnyttjande av barn genom köp av sexuell handling, eftersom han erbjuder betalning','Det brottet var inte åtalat, och HD dömde för sexuellt ofredande.'],
 ['Ingenting, eftersom en fråga inte kan vara ett sexuellt ofredande','Tingsrätten och hovrätten frikände, men HD dömde för sexuellt ofredande.'],
 ['Ofredande enligt 4 kap. 7 §, eftersom han inte rör vid henne','Också ord kan vara sexuellt ofredande. HD dömde enligt 6 kap. 10 §.']],s:'NJA 2016 s. 129'},
{t:'grans',n:2,q:'Utnyttjande av barn genom köp av sexuell handling: spelar det någon roll om det är någon annan än den som utför den sexuella handlingen med barnet som har betalat ersättningen?',a:[
 ['Nej, det saknar betydelse vem som har utlovat eller gett ersättningen','Det framgår av 6 kap. 9 § tredje stycket.'],
 ['Ja, då är gärningen fri från ansvar','Tredje stycket gör att det saknar betydelse vem som betalar.'],
 ['Ja, då döms bara den som har betalat','Den som förmår barnet till handlingen döms, även om någon annan betalar.'],
 ['Ja, då är gärningen koppleri i stället','Koppleri gäller den som främjar eller ekonomiskt utnyttjar att andra säljer sexuella handlingar.']],s:'BrB 6:9'},
{t:'stadie',n:2,q:'Är försök till utnyttjande av barn genom köp av sexuell handling straffbart?',a:[
 ['Ja, försök är straffbart','Brottet räknas upp i 6 kap. 15 § första stycket.'],
 ['Nej','Brottet räknas upp i 6 kap. 15 § första stycket.'],
 ['Ja, och även stämpling','Stämpling gäller bara de brott som räknas upp i andra stycket.'],
 ['Bara om barnet är under femton år','Bestämmelsen gäller barn under arton år.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har utnyttjande av barn genom köp av sexuell handling av normalgraden?',a:[
 ['Fängelse i lägst sex månader och högst fyra år','Det framgår av 6 kap. 9 § första stycket.'],
 ['Fängelse i högst fyra år','Det finns ett minimistraff på sex månader.'],
 ['Fängelse i högst ett år','Det är straffskalan för mindre grovt brott och för köp av sexuell handling av vuxna.'],
 ['Böter eller fängelse i högst två år','Straffskalan är fängelse i sex månader till fyra år.']],s:'BrB 6:9'}]);
farre['v04-utnyttjande-av-barn-genom-kop-av-sexuell-handling']='Ett eget typexempel som följer lagtextens rekvisit. De lästa HD-avgörandena gäller påföljd och ett angränsande brott.';

ny('v21-utnyttjande-av-barn-kop-mindre-grovt',[
{t:'grans',n:3,q:'När kan ett köp av sexuell handling av barn vara mindre grovt?',a:[
 ['I undantagsfall där offret är nära arton år, åldersskillnaden är liten och omständigheterna även i övrigt klart avviker från det normala','Förarbetena betonar att den lindrigare straffskalan är till för undantagsfall.'],
 ['När barnet har fyllt femton år och själv har tagit initiativet','Förarbetena pekar på undantagsfall där offret är nära arton år och åldersskillnaden är liten. Barnets initiativ räcker inte.'],
 ['När ersättningen är låg och det rör sig om ett enda tillfälle','Ersättningens storlek gör inte brottet mindre grovt. Förarbetena pekar på undantagsfall där offret är nära arton år och åldersskillnaden är liten.'],
 ['När köparen inte tidigare är dömd och genast erkänner','Det är inte omständigheter som rör gärningen. Förarbetena pekar på undantagsfall där offret är nära arton år och åldersskillnaden är liten.']],s:'prop. 2021/22:231 s. 90'},
{t:'straff',n:1,q:'Vilken straffskala gäller för utnyttjande av barn genom köp av sexuell handling som är mindre grovt brott?',a:[
 ['Fängelse i högst ett år','Det framgår av 6 kap. 9 § andra stycket.'],
 ['Böter eller fängelse i högst ett år','Böter ingår inte i straffskalan.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det är straffskalan för normalgraden.'],
 ['Fängelse i högst sex månader','Straffmaximum är ett år.']],s:'BrB 6:9'}]);
farre['v21-utnyttjande-av-barn-kop-mindre-grovt']='Den lindrigare straffskalan är till för undantagsfall enligt förarbetena, och ingen läst praxis drar gränsen. Därför finns inga typexempel.';

ny('v03-sexuellt-ofredande',[
{t:'typ',k:'p',n:2,q:'I en rulltrappa i tunnelbanan för en man in sin mobiltelefon under kjolen på kvinnan framför och fotograferar hennes underliv. Han rör inte vid henne, och hon märker ingenting förrän efteråt. Hur ska gärningen bedömas?',a:[
 [K6.sof,'HD fann att handlandet hade en tydlig sexuell inriktning och var ett så tydligt intrång i hennes rätt att bestämma över sin kropp att det skulle jämställas med beröring. Det var ett sexuellt ofredande trots att hon inte märkte det när det skedde.'],
 ['Inget brott, eftersom hon inte märkte något','HD fann att ansvar kan komma i fråga även när den angripna inte uppfattar gärningen medan den pågår.'],
 [K6.so,'Åtalet och domen gällde sexuellt ofredande. Någon sexuell handling i den mening som avses i 2 § var det inte fråga om.'],
 ['@ofredande','Handlandet hade en tydlig sexuell inriktning, och då tillämpas 6 kap. 10 §.']],s:'NJA 2017 s. 393'},
{t:'typ',k:'p',n:2,q:'En man går fram till en sextonårig flicka på en allmän plats och frågar om han får betala för sex. Hon säger tydligt nej. Han fortsätter ändå, upprepar frågan flera gånger och är närgången för att få henne att ändra sig. Hur ska gärningen bedömas?',a:[
 [K6.sof,'HD fann att handlandet hade en klar sexuell inriktning och att han, genom att upprepat och närgånget framhärda trots hennes nej, ofredade henne på ett sätt som var ägnat att kränka hennes sexuella integritet.'],
 ['Inget brott, det är tillåtet att fråga','Tingsrätten och hovrätten frikände, men HD fann att det upprepade och närgångna framhärdandet efter hennes nej var straffbart.'],
 ['@ofredande','Handlandet hade en klar sexuell inriktning, och då tillämpas 6 kap. 10 §.'],
 [K6.kop,'Någon sexuell handling mot ersättning kom aldrig till stånd, och HD dömde för sexuellt ofredande.']],s:'NJA 2016 s. 129'},
{t:'typ',k:'e',n:1,q:'En man ställer sig vid en joggingslinga, och när två vuxna kvinnor springer förbi drar han ned byxorna, visar sitt könsorgan och onanerar medan han ser på dem. Kvinnorna blir rädda och äcklade. Vilket brott?',a:[
 [K6.sof,'Han blottar sig för andra på ett sätt som är ägnat att väcka obehag. Det är sexuellt ofredande enligt 6 kap. 10 § andra stycket.'],
 ['@v03-forargelsevackande-beteende','Blottning som är ägnad att väcka obehag är särskilt reglerad i 6 kap. 10 §.'],
 [K6.so,'Han utför ingen sexuell handling med kvinnorna.'],
 [K6.sofb,'Kvinnorna är vuxna. Brottet mot barn gäller barn under femton år.']],s:'BrB 6:10'},
{t:'typ',k:'e',n:1,q:'På en fullsatt buss ställer sig en man bakom en vuxen kvinna och tar hastigt med handen på hennes ena bröst utanpå tröjan. Hon vrider sig undan. Vilket brott?',a:[
 [K6.sof,'Han ofredar genom sitt handlande en person på ett sätt som är ägnat att kränka hennes sexuella integritet. Att ta på en kvinnas bröst har en tydlig sexuell prägel.'],
 ['@ofredande','Handlandet har en tydlig sexuell prägel, och då tillämpas 6 kap. 10 §.'],
 [K6.so,'En kortvarig beröring av brösten utanpå kläderna är normalt inte en sådan sexuell handling som avses i 2 §.'],
 ['Inget brott, det var bara en kort beröring','Också en kort beröring med tydlig sexuell prägel är straffbar.']],s:'BrB 6:10'},
{t:'grans',n:2,q:'En man smeker en kvinna på underbenet utanpå kläderna och säger att han tycker det är mysigt att hon är där. Hon upplever det som ett obehagligt närmande. Hur ska gärningen bedömas?',a:[
 ['Inget brott','Att smeka någon på underbenet utanpå kläderna har typiskt sett inte en tydlig sexuell inriktning eller prägel. HD frikände mannen och fann att det inte heller var ett ofredande enligt 4 kap. 7 §, eftersom fridskränkningen inte var tillräckligt kännbar.'],
 ['@v03-sexuellt-ofredande','Beröringen hade enligt HD inte en tydlig sexuell inriktning eller prägel.'],
 ['@ofredande','HD fann att beröringarna inte var en så kännbar fridskränkning som ofredande kräver.'],
 ['@v03-sexuellt-overgrepp','Det var ingen sexuell handling, och HD frikände honom helt.']],s:'NJA 2018 s. 443'},
{t:'grans',n:2,q:'Efter en middag lägger en man kortvarigt handen på låret på en kvinna som sitter bredvid med korslagda ben och jeans. Han tar bort handen så snart hon visar att hon inte vill. Hur ska gärningen bedömas?',a:[
 ['Inget brott','Agerandet var olämpligt och ovälkommet men hade inte en så tydlig sexuell inriktning eller prägel att det var straffbart. HD frikände mannen och fann att det inte heller var ett ofredande, eftersom beteendet inte var hänsynslöst.'],
 ['@v03-sexuellt-ofredande','Agerandet hade enligt HD inte en så tydlig sexuell inriktning eller prägel att det var straffbart.'],
 ['@ofredande','HD fann att beteendet inte var så hänsynslöst som ofredande kräver.'],
 ['@v03-sexuellt-overgrepp','Det var ingen sexuell handling, och HD frikände honom helt.']],s:'NJA 2018 s. 1091'},
{t:'grans',n:3,q:'En högstadielärare säger under en lektion spontant till en femtonårig elev att hon ”får stora bröst” när hon spänner ett tyngdlyftarbälte över tröjan. Kan läraren dömas för sexuellt ofredande?',a:[
 ['Nej, uttalandet är olämpligt men har inte en tillräckligt tydlig sexuell inriktning eller prägel','HD frikände läraren och uttalade att en kommentar om någons bröst många gånger kan vara straffbar, men att det beror på omständigheterna.'],
 ['Ja, eftersom varje kommentar om någons bröst är straffbar','HD fann att enbart det förhållandet inte räcker.'],
 ['Ja, eftersom eleven är ett barn och han är hennes lärare','HD frikände läraren. Uttalandet hade inte en så tydlig sexuell inriktning eller prägel som krävs.'],
 ['Nej, eftersom sexuellt ofredande kräver beröring','Också ord kan vara sexuellt ofredande. HD uttalade att en kommentar om någons bröst många gånger kan vara straffbar.']],s:'NJA 2024 s. 564'},
{t:'stadie',n:2,q:'Är försök till sexuellt ofredande straffbart?',a:[
 ['Nej, sexuellt ofredande nämns inte i 6 kap. 15 §','Brottet finns inte med i uppräkningen.'],
 ['Ja','Sexuellt ofredande finns inte med i uppräkningen i 6 kap. 15 §.'],
 ['Ja, men bara mot barn','Inte heller sexuellt ofredande mot barn nämns i 6 kap. 15 §.'],
 ['Ja, men bara vid grovt brott','Inte heller de grova brotten nämns i 6 kap. 15 §.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har sexuellt ofredande av normalgraden?',a:[
 ['Böter eller fängelse i högst två år','Det framgår av 6 kap. 10 § andra stycket.'],
 ['Fängelse i högst två år','Det är straffskalan för sexuellt ofredande mot barn. Mot den som har fyllt femton år ingår böter.'],
 ['Böter eller fängelse i högst ett år','Straffmaximum är två år.'],
 ['Fängelse i lägst sex månader och högst tre år','Det är straffskalan för grovt brott.']],s:'BrB 6:10'}]);
farre['v03-sexuellt-ofredande']='Fyra typexempel: två lästa HD-avgöranden och två egna. Tre friande HD-avgöranden används som gränsfrågor.';

ny('v04-grovt-sexuellt-ofredande',[
{t:'typ',k:'f',n:2,q:'På en festival omringar fem män en vuxen kvinna i publiken. De håller sig tätt intill henne och turas om att ta på hennes bröst och skinkor utanpå kläderna medan hon försöker ta sig ut ur ringen. Hur ska gärningen som utgångspunkt rubriceras?',a:[
 [K6.gsof,'Att fler än en har förgripit sig på offret ska särskilt beaktas. Förarbetena anger att situationer där flera gärningsmän i grupp handgripligen antastar någon som utgångspunkt bör kunna bedömas som grovt brott.'],
 [K6.sof,'Flera gärningsmän som i grupp handgripligen antastar någon bör enligt förarbetena som utgångspunkt bedömas som grovt brott.'],
 [K6.gso,'Beröring av bröst och skinkor utanpå kläderna är normalt inte en sådan sexuell handling som avses i 2 §.'],
 ['@ofredande','Handlandet har en tydlig sexuell prägel och bedöms enligt 6 kap. 10 §.']],s:'prop. 2021/22:231 s. 92, BrB 6:10'},
{t:'grans',n:3,q:'Tre män ropar vid ett enstaka tillfälle sexuella kommentarer efter en kvinna på gatan. Bör det bedömas som grovt sexuellt ofredande för att de var flera?',a:[
 ['Nej, tillfälliga rent verbala yttranden bör i allmänhet inte bedömas som grovt brott','Det gäller även om gärningsmännen är flera. Förarbetena anger att bedömningen måste göras med hänsyn till vad slags handlande det rör sig om.'],
 ['Ja, brottet är grovt så snart gärningsmännen är fler än en','Förarbetena undantar i allmänhet tillfälliga rent verbala yttranden.'],
 ['Ja, om gärningsmännen är fler än två','Antalet avgör inte ensamt.'],
 ['Nej, eftersom ord aldrig kan vara sexuellt ofredande','Yttranden med tydlig sexuell inriktning kan vara straffbara. Frågan här gäller graden.']],s:'prop. 2021/22:231 s. 92'},
{t:'straff',n:1,q:'Vilken straffskala har grovt sexuellt ofredande?',a:[
 ['Fängelse i lägst sex månader och högst tre år','Det framgår av 6 kap. 10 § tredje stycket.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst ett och högst sex år','Det är straffskalan för grovt sexuellt övergrepp.'],
 ['Fängelse i lägst sex månader och högst fyra år','Straffmaximum är tre år.']],s:'BrB 6:10'}]);
farre['v04-grovt-sexuellt-ofredande']='Brottsbeteckningen infördes 2022 och saknar läst praxis. Ett exempel som bygger direkt på förarbetenas utgångspunkt.';

ny('v04-sexuellt-ofredande-mot-barn',[
{t:'typ',k:'e',n:1,q:'En vuxen man sätter sig bredvid en elvaårig flicka i en simhall och stryker hastigt med handen över hennes bröst utanpå baddräkten. Han vet att hon är ett barn. Vilket brott?',a:[
 [K6.sofb,'Den som sexuellt berör ett barn under femton år döms för sexuellt ofredande mot barn, när gärningen inte är straffbar enligt någon tidigare bestämmelse i kapitlet.'],
 [K6.sof,'När barnet är under femton år gäller den särskilda brottsbeteckningen sexuellt ofredande mot barn, med fängelse i straffskalan.'],
 [K6.sob,'En kortvarig beröring av brösten utanpå baddräkten är normalt inte en sådan sexuell handling som avses i 6 §.'],
 ['@ofredande','Beröringen är sexuell och bedöms enligt 6 kap. 10 §.']],s:'BrB 6:10'},
{t:'typ',k:'e',n:1,q:'En man står utanför en skolgård på rasten. När två tioåriga elever ser åt hans håll drar han ned byxorna och visar sitt könsorgan för dem. Barnen blir rädda och springer till en lärare. Vilket brott?',a:[
 [K6.sofb,'Han blottar sig på ett sätt som är ägnat att väcka obehag, och gärningen riktas mot barn under femton år. Då döms för sexuellt ofredande mot barn enligt 6 kap. 10 § första stycket andra meningen.'],
 [K6.sof,'När gärningen enligt andra stycket begås mot ett barn under femton år heter brottet sexuellt ofredande mot barn.'],
 [K6.pos,'Det är mannen som visar upp sig. Barnen poserar inte.'],
 ['@v03-forargelsevackande-beteende','Blottning som är ägnad att väcka obehag är särskilt reglerad i 6 kap. 10 §.']],s:'BrB 6:10'},
{t:'grans',n:2,q:'En vuxen blottar sig för en sextonåring på ett sätt som är ägnat att väcka obehag. Vilken brottsbeteckning gäller?',a:[
 ['Sexuellt ofredande, eftersom sexuellt ofredande mot barn bara gäller barn under femton år','Sextonåringens ålder kan ändå ha betydelse för om brottet är grovt.'],
 ['Sexuellt ofredande mot barn, eftersom alla under arton år är barn','Den brottsbeteckningen gäller bara mot barn under femton år.'],
 ['Sexuellt övergrepp mot barn','Blottning är normalt inte en sexuell handling i den mening som avses i 6 §.'],
 ['Inget brott','Blottning som är ägnad att väcka obehag är straffbar oavsett den utsattes ålder.']],s:'BrB 6:10'},
{t:'grans',n:3,q:'Gäller äldre praxis om vad som är sexuellt ofredande också för brottet sexuellt ofredande mot barn, som fick sin egen beteckning 2022?',a:[
 ['Ja, tidigare praxis om det straffbara området är alltjämt vägledande','De straffbara gärningarna är desamma som tidigare. Det anges i förarbetena till 2022 års ändring.'],
 ['Nej, äldre praxis är överspelad genom lagändringen','Förarbetena anger att tidigare praxis alltjämt är vägledande.'],
 ['Bara praxis från Högsta domstolen, inte från hovrätterna','Tidigare praxis om det straffbara området är alltjämt vägledande, eftersom de straffbara gärningarna är desamma.'],
 ['Nej, eftersom brottet numera har en egen straffskala','Tidigare praxis om det straffbara området är alltjämt vägledande, eftersom de straffbara gärningarna är desamma.']],s:'prop. 2021/22:231 s. 91'},
{t:'straff',n:1,q:'Vilken straffskala har sexuellt ofredande mot barn av normalgraden?',a:[
 ['Fängelse i högst två år','Det framgår av 6 kap. 10 § första stycket. Böter ingår inte.'],
 ['Böter eller fängelse i högst två år','Det är straffskalan för sexuellt ofredande mot den som har fyllt femton år.'],
 ['Fängelse i lägst sex månader och högst tre år','Det är straffskalan för grovt brott.'],
 ['Fängelse i lägst sex månader och högst två år','Något särskilt minimistraff anges inte.']],s:'BrB 6:10'}]);
farre['v04-sexuellt-ofredande-mot-barn']='Två egna typexempel som följer lagtextens två led. Brottsbeteckningen är från 2022, och ingen praxis om den är läst.';

ny('v04-grovt-sexuellt-ofredande-mot-barn',[
{t:'grans',n:2,q:'Vilken betydelse har offrets ålder för om ett sexuellt ofredande mot barn är grovt?',a:[
 ['Låg ålder kan innebära särskild hänsynslöshet, och vid sexuella beröringar väger åldern tyngre ju yngre offret är','Det anges i författningskommentaren till 6 kap. 10 §. Låg ålder kan ha betydelse även när offret har fyllt femton men inte arton år.'],
 ['Åldern saknar betydelse, eftersom den redan har beaktats genom att brottet riktas mot barn','Förarbetena anger att låg ålder kan innebära särskild hänsynslöshet.'],
 ['Ett brott mot ett barn under femton år är alltid grovt','Någon sådan regel finns inte. Åldern vägs in i en samlad bedömning.'],
 ['Åldern får betydelse bara när barnet är under tolv år','Någon sådan gräns finns inte. Åldern väger tyngre ju yngre offret är.']],s:'prop. 2021/22:231 s. 92'},
{t:'straff',n:1,q:'Vilken straffskala har grovt sexuellt ofredande mot barn?',a:[
 ['Fängelse i lägst sex månader och högst tre år','Det framgår av 6 kap. 10 § tredje stycket.'],
 ['Fängelse i högst två år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst ett år och sex månader och högst sex år','Det är straffskalan för grovt sexuellt övergrepp mot barn.'],
 ['Fängelse i lägst ett och högst sex år','Straffskalan är sex månader till tre år.']],s:'BrB 6:10'},
{t:'stadie',n:2,q:'Är försök till grovt sexuellt ofredande mot barn straffbart?',a:[
 ['Nej, brottet nämns inte i 6 kap. 15 §','Inget av brotten i 10 § finns med i uppräkningen.'],
 ['Ja','Brottet finns inte med i uppräkningen i 6 kap. 15 §.'],
 ['Ja, och även förberedelse','Brottet finns inte med i uppräkningen.'],
 ['Ja, men bara stämpling','Brottet finns inte med i uppräkningen.']],s:'BrB 6:15'}]);
farre['v04-grovt-sexuellt-ofredande-mot-barn']='Brottsbeteckningen infördes 2022 och saknar läst praxis. Gränsen är en helhetsbedömning.';

ny('v04-kontakt-for-att-traffa-ett-barn-i-sexuellt-syfte',[
{t:'typ',k:'e',n:2,q:'En 35-årig man chattar med en flicka som han vet är tretton år. I syfte att ha samlag med henne föreslår han att de ska ses på ett hotell på lördag. Hon svarar inte, och någon träff blir aldrig av. Vilket brott har han begått?',a:[
 [K6.kon,'Den som i syfte att begå vissa sexualbrott mot ett barn under femton år föreslår en träff döms för detta brott. Det räcker med förslaget. Träffen behöver inte bli av.'],
 ['Försök till våldtäkt mot barn','Att föreslå en träff är inte att påbörja utförandet av ett samlag. Den särskilda bestämmelsen i 10 a § träffar just förslaget.'],
 ['Inget brott, eftersom de aldrig träffades','Brottet är fullbordat redan när han föreslår träffen i det syftet.'],
 [K6.sofb,'Det avgörande här är förslaget om en träff i syfte att begå ett sexualbrott, som regleras särskilt i 10 a §.']],s:'BrB 6:10 a'},
{t:'grans',n:2,q:'Vilken ålder ska barnet ha för att bestämmelsen om kontakt för att träffa ett barn i sexuellt syfte ska gälla?',a:[
 ['Under femton år','Det framgår av 6 kap. 10 a §.'],
 ['Under arton år','Bestämmelsen gäller barn under femton år.'],
 ['Under tolv år','Bestämmelsen gäller barn under femton år.'],
 ['Under sexton år','Bestämmelsen gäller barn under femton år.']],s:'BrB 6:10 a'},
{t:'grans',n:3,q:'En femtonårig pojke föreslår en träff med sin fjortonåriga flickvän för att de ska ha sex, i en relation som är helt ömsesidig. När ska han enligt lagen inte dömas?',a:[
 ['När träffen syftade till en sådan gärning som, om den hade fullbordats, uppenbarligen inte skulle ha inneburit något övergrepp mot barnet','Det framgår av ansvarsfrihetsregeln i 6 kap. 14 § andra stycket.'],
 ['Aldrig, eftersom ansvarsfrihet inte finns för det här brottet','14 § andra stycket gäller just 10 a §.'],
 ['Alltid när båda är under arton år och relationen är ömsesidig','Det krävs en bedömning enligt 14 §.'],
 ['När barnets vårdnadshavare har godkänt att de träffas','Föräldrarnas inställning är inte avgörande.']],s:'BrB 6:14'},
{t:'straff',n:1,q:'Vilken straffskala har kontakt för att träffa ett barn i sexuellt syfte?',a:[
 ['Fängelse i högst två år','Det framgår av 6 kap. 10 a §. Böter togs bort ur straffskalan 2026.'],
 ['Böter eller fängelse i högst två år','Det var straffskalan före 2026.'],
 ['Böter eller fängelse i högst ett år','Det var en ännu äldre straffskala.'],
 ['Fängelse i lägst sex månader och högst två år','Något särskilt minimistraff anges inte.']],s:'BrB 6:10 a, prop. 2025/26:218 s. 88'}]);
farre['v04-kontakt-for-att-traffa-ett-barn-i-sexuellt-syfte']='Ingen läst praxis om brottet. Ett eget exempel där syftet och förslaget anges uttryckligen.';

ny('v03-kop-av-sexuell-tjanst',[
{t:'typ',k:'e',n:1,q:'En man svarar på en annons och kommer överens med en vuxen kvinna om att betala 1 500 kronor för ett samlag. De träffas i en lägenhet, han betalar och samlaget genomförs. Hon är inte tvingad av någon. Vilket brott begår mannen?',a:[
 [K6.kop,'Han förmår en person att mot ersättning företa en sexuell handling i huvudsakligt syfte att själv delta i den.'],
 ['Inget brott, eftersom båda är vuxna och överens','Att köpa en sexuell handling är straffbart även när den som säljer deltar frivilligt. Att sälja är inte straffbart.'],
 [K6.kpl,'Koppleri gäller den som främjar eller ekonomiskt utnyttjar att andra säljer sexuella handlingar, inte köparen.'],
 [K6.bkop,'Det brottet gäller när den som säljer är under arton år.']],s:'BrB 6:11'},
{t:'typ',k:'f',n:3,q:'En man kontaktar en vuxen kvinna på en webbplats och betalar henne 800 kronor för en privat direktsänd föreställning. Han bestämmer vad hon ska göra, och hon onanerar framför kameran enligt hans instruktioner. De träffas aldrig. Vilket brott sedan den 1 juli 2025?',a:[
 [K6.kop,'Sedan 2025 omfattas också sexuella handlingar utan fysisk kontakt som förevisas köparen. Enligt förarbetena är kravet på orsakssamband uppfyllt när köparen beställer eller styr innehållet, också under en liveshow.'],
 ['Inget brott, eftersom de aldrig träffades','Så var det före den 1 juli 2025. Nu omfattas också handlingar som förevisas köparen på distans.'],
 [K6.kpl,'Han är köpare. Koppleri gäller den som främjar eller ekonomiskt utnyttjar andras försäljning.'],
 [K6.sof,'Hon deltar frivilligt mot ersättning. Det straffbara är köpet.']],s:'prop. 2024/25:124 s. 60, BrB 6:11'},
{t:'grans',n:3,q:'En man betalar för en prenumeration på ett konto där en person löpande lägger ut förinspelat pornografiskt material. Han påverkar inte innehållet. Är det köp av sexuell handling?',a:[
 ['Nej, det faller i allmänhet utanför när köparen inte påverkar innehållet','Det gäller att köpa en förinspelad film eller betala för att följa ett konto. Det krävs enligt förarbetena att köparen har förmått personen att i det enskilda fallet utföra en sexuell handling mot ersättning.'],
 ['Ja, all betalning för pornografiskt material omfattas','Förarbetena undantar köp där köparen inte påverkar innehållet.'],
 ['Ja, om den som medverkar i materialet har fyllt arton år','Åldern avgör inte den frågan.'],
 ['Ja, men bara om materialet laddas ned och sparas','Nedladdning är inte avgörande.']],s:'prop. 2024/25:124 s. 60'},
{t:'grans',n:3,q:'En man betalar en person för att skriva sexuella textmeddelanden till honom i en chatt. Inga bilder eller filmer förekommer. Omfattas det av köp av sexuell handling?',a:[
 ['Nej, förmedling enbart via ljud eller text omfattas inte','Med ”förevisas” avses enligt förarbetena att handlingen görs tillgänglig visuellt.'],
 ['Ja, all sexuell kontakt mot betalning omfattas','Förarbetena undantar förmedling enbart via ljud eller text.'],
 ['Ja, om det sker i realtid','Realtid är inte avgörande. Handlingen ska förevisas visuellt.'],
 ['Ja, om betalningen sker i förskott','Betalningssättet är inte avgörande.']],s:'prop. 2024/25:124 s. 60'},
{t:'ovrigt',n:2,q:'Vad heter brottet i 6 kap. 11 § sedan den 1 juli 2025?',a:[
 ['Köp av sexuell handling','Brottsbeteckningen ändrades från köp av sexuell tjänst när bestämmelsen utvidgades till handlingar på distans.'],
 ['Köp av sexuell tjänst','Det var beteckningen före den 1 juli 2025.'],
 ['Sexköp','Det är ett vardagligt uttryck, inte lagens brottsbeteckning.'],
 ['Utnyttjande av person genom köp av sexuell handling','Någon sådan beteckning finns inte. Den liknande beteckningen i 9 § gäller barn.']],s:'BrB 6:11'},
{t:'stadie',n:2,q:'Är försök till köp av sexuell handling straffbart?',a:[
 ['Ja, försök är straffbart','Brottet räknas upp i 6 kap. 15 § första stycket.'],
 ['Nej','Brottet räknas upp i 6 kap. 15 § första stycket.'],
 ['Ja, och även förberedelse','Förberedelse nämns inte för det här brottet.'],
 ['Bara om köparen har betalat i förskott','Någon sådan regel finns inte.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har köp av sexuell handling?',a:[
 ['Fängelse i högst ett år','Det framgår av 6 kap. 11 §. Böter togs bort ur straffskalan 2022.'],
 ['Böter eller fängelse i högst ett år','Det var straffskalan före 2022.'],
 ['Böter eller fängelse i högst sex månader','Det var en ännu äldre straffskala.'],
 ['Fängelse i lägst sex månader och högst fyra år','Det är straffskalan för köp av sexuell handling av barn.']],s:'BrB 6:11'}]);
farre['v03-kop-av-sexuell-tjanst']='Två typexempel: ett eget grundfall och ett som bygger på förarbetena till 2025 års utvidgning. Bestämmelsen är ny i sin nuvarande lydelse och saknar läst praxis.';

ny('v03-koppleri',[
{t:'typ',k:'e',n:1,q:'En man hyr en lägenhet och låter tre vuxna kvinnor ta emot sexköpare där. Han lägger ut annonserna, bokar kunderna och tar hälften av det kvinnorna får betalt. Kvinnorna har själva valt att komma och är inte tvingade. Verksamheten pågår i två veckor. Vilket brott?',a:[
 [K6.kpl,'Han främjar och utnyttjar ekonomiskt på ett otillbörligt sätt att personer förmås att mot ersättning företa sexuella handlingar.'],
 [K6.kop,'Han köper inga sexuella handlingar själv. Han främjar och tjänar på andras.'],
 ['@v03-manniskohandel','Människohandel kräver otillbörliga medel som tvång eller vilseledande och ett syfte att exploatera. Uppgifterna anger att kvinnorna inte är tvingade.'],
 ['Inget brott, eftersom kvinnorna deltar frivilligt','Koppleri kräver inte att de som säljer är tvingade.']],s:'BrB 6:12'},
{t:'typ',k:'e',n:2,q:'En hyresvärd får veta att en lägenhet han hyr ut används nästan enbart för att ta emot sexköpare. Han låter hyresförhållandet fortsätta som förut och gör ingenting för att få det att upphöra. Verksamheten fortsätter i flera månader. Vilket brott?',a:[
 [K6.kpl,'Den som har upplåtit en lägenhet, får veta att den till väsentlig del används för sexuella handlingar mot ersättning och inte gör vad som skäligen kan begäras för att få upplåtelsen att upphöra anses ha främjat verksamheten, om den fortsätter.'],
 ['Inget brott, eftersom han inte själv har gjort något','Enligt 6 kap. 12 § andra stycket anses hyresvärden i den situationen ha främjat verksamheten.'],
 [K6.kop,'Han köper inga sexuella handlingar.'],
 ['Medhjälp till köp av sexuell handling','Lagen anger uttryckligen att han ska dömas för koppleri enligt första stycket.']],s:'BrB 6:12'},
{t:'grans',n:3,q:'Kan koppleri sedan den 1 juli 2025 avse sexuella handlingar som inte utförs fysiskt med köparen?',a:[
 ['Ja, också sexuella handlingar som förevisas köparen omfattas','Det kan till exempel ske i form av foton eller film. Koppleribestämmelsen hänvisar till handlingar på det sätt som avses i 9 eller 11 §, och 11 § utvidgades 2025.'],
 ['Nej, koppleri kräver fysisk kontakt mellan säljare och köpare','Sedan 2025 omfattas också handlingar som förevisas köparen.'],
 ['Ja, men bara om de inblandade är under arton år','Någon sådan begränsning finns inte.'],
 ['Ja, men bara vid grovt koppleri','Utvidgningen gäller också normalgraden.']],s:'prop. 2024/25:124 s. 61'},
{t:'stadie',n:2,q:'Vilka förstadier är straffbara vid koppleri av normalgraden?',a:[
 ['Försök och förberedelse','Det framgår av 6 kap. 15 §. Stämpling gäller bara grovt koppleri.'],
 ['Bara försök','Också förberedelse till koppleri är straffbar.'],
 ['Försök, förberedelse och stämpling','Stämpling är straffbar bara vid grovt koppleri.'],
 ['Inga','Försök och förberedelse är straffbart.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har koppleri av normalgraden?',a:[
 ['Fängelse i högst fyra år','Det framgår av 6 kap. 12 § första stycket.'],
 ['Böter eller fängelse i högst två år','Böter ingår inte, och straffmaximum är fyra år.'],
 ['Fängelse i lägst två och högst tio år','Det är straffskalan för grovt koppleri.'],
 ['Fängelse i högst ett år','Det är straffskalan för köp av sexuell handling.']],s:'BrB 6:12'}]);
farre['v03-koppleri']='Två egna typexempel som följer var sitt stycke i lagtexten. De lästa HD-avgörandena gäller graden och påföljden.';

ny('v03-grovt-koppleri',[
{t:'grans',n:3,q:'Några kvinnor hade frivilligt och utan påtryckning rest till Sverige för att sälja sex, och de tilltalade främjade det. Antalet kontakter med sexköpare var inte påtagligt högt. Någon högre grad av organisation eller planerad yrkesmässighet var inte visad. Är koppleriet grovt?',a:[
 ['Nej, verksamheten är inte av större omfattning och innebär inget hänsynslöst utnyttjande','I NJA 2004 s. 646 fann HD att brotten inte var grova. Åklagaren hade inte heller visat den planering och organisation som annars hade kunnat göra brottet grovt.'],
 ['Ja, eftersom kvinnorna har rest hit från utlandet','Någon sådan regel finns inte. Omfattningen, vinningen och utnyttjandet avgör.'],
 ['Ja, eftersom flera personer främjar verksamheten','Att flera var inblandade räckte inte för att brottet skulle vara grovt.'],
 ['Nej, eftersom kvinnorna deltog frivilligt','Frivilligheten talar mot ett hänsynslöst utnyttjande men avgör inte ensam. Också verksamhetens omfattning och vinningen ska bedömas.']],s:'NJA 2004 s. 646'},
{t:'stadie',n:2,q:'Vilka förstadier och liknande gärningar är straffbara vid grovt koppleri?',a:[
 ['Försök, förberedelse och stämpling samt underlåtenhet att avslöja eller förhindra brottet','Det framgår av 6 kap. 15 §.'],
 ['Försök och förberedelse, men inte stämpling','Också stämpling och underlåtenhet att avslöja eller förhindra brottet är straffbara.'],
 ['Försök, förberedelse och stämpling, men inte underlåtenhet att avslöja eller förhindra brottet','Också underlåtenhet att avslöja eller förhindra brottet är straffbar.'],
 ['Bara försök, eftersom övriga förstadier inte är straffbara vid det här brottet','Försök, förberedelse och stämpling är straffbara, och dessutom underlåtenhet att avslöja eller förhindra brottet.']],s:'BrB 6:15'},
{t:'straff',n:1,q:'Vilken straffskala har grovt koppleri?',a:[
 ['Fängelse i lägst två och högst tio år','Det framgår av 6 kap. 12 § tredje stycket.'],
 ['Fängelse i lägst två och högst åtta år','Straffmaximum är tio år.'],
 ['Fängelse i högst fyra år','Det är straffskalan för normalgraden.'],
 ['Fängelse i lägst fem och högst tolv år','Det är straffskalan för grov våldtäkt.']],s:'BrB 6:12'}]);
farre['v03-grovt-koppleri']='Det lästa HD-avgörandet slutar i att brottet inte var grovt, och gränsen beror på vad som visas i det enskilda fallet. Därför finns inga typexempel.';

// ---------- Fler typexempel, 4 kap. del 1 (4:1–4:5). Egna exempel där varje rekvisit står uttryckligen i frågan. ----------
const te=(n,q,c,cw,d,s)=>({t:'typ',k:'e',n,q:q+' Vilket brott?',a:[[c,cw],...d],s});
ny('v03-manniskorov',[
te(2,'Två män tvingar in en 19-årig man i en bil, kör honom till en lada och låser in honom där. De har bestämt att han ska hållas kvar i en vecka och under den tiden packa varor åt dem utan betalning, och han tvingas börja samma kväll.',K4.mro,'De bemäktigade sig honom, förde bort honom och spärrade in honom med uppsåt att tvinga honom till tjänst. Det är människorov enligt 4 kap. 1 §.',[
 [K4.ofb,'Olaga frihetsberövande gäller bara i andra fall än de som avses i 1 §. Uppsåtet att tvinga honom till tjänst gör gärningen till människorov.'],
 [K4.otv,'Han tvingades visserligen arbeta, men han fördes också bort och spärrades in i det syftet, och då är det människorov.'],
 [K4.mha,'Människohandel gäller enligt 1 a § bara i andra fall än de som avses i 1 §.']],'BrB 4:1'),
te(2,'En man lurar ut en 25-årig bekant till en skogsväg, binder honom, lägger honom i en skåpbil och kör honom till ett garage där han låser in honom. Han har bestämt sig för att där skada honom svårt under natten, och han säger det till honom.',K4.mro,'Han bemäktigade sig den bekante, förde bort honom och spärrade in honom med uppsåt att skada honom till liv eller hälsa.',[
 [K4.ofb,'Uppsåtet att skada honom till liv eller hälsa gör att 1 § är tillämplig, och då tillämpas inte 2 §.'],
 [K4.oho,'Han gjorde mer än att hota. Han förde bort och spärrade in den bekante i syfte att skada honom.'],
 ['@misshandel','Frågan gäller bortförandet och inspärrningen. Någon skada har ännu inte tillfogats.']],'BrB 4:1'),
te(1,'En kvinna och hennes bror övermannar en äldre man, låser in honom i en källare och skickar ett meddelande till hans son: 200 000 kronor inom två dygn, annars får han aldrig se sin far igen.',K4.mro,'De bemäktigade sig mannen och spärrade in honom med uppsåt att öva utpressning. Det räcker att uppsåtet finns, pengarna behöver inte ha betalats.',[
 ['@v03-utpressning','Utpressning är syftet med inspärrningen. Den som spärrar in någon med det uppsåtet döms för människorov.'],
 [K4.ofb,'Olaga frihetsberövande gäller i andra fall än de som avses i 1 §. Här fanns uppsåt att öva utpressning.'],
 [K4.otv,'Olaga tvång täcker inte att någon spärras in i syfte att pressa en anhörig på pengar.']],'BrB 4:1')]);
ny('v03-manniskohandel',[
te(2,'En man rekryterar tre män i ett annat land med löfte om välbetalt byggarbete i Sverige. Löftet är osant. Han kör dem hit i syfte att de ska arbeta utan lön på hans byggen, inkvarterade i en barack och med beskedet att de får stryk om de vägrar, och så blir det också.',K4.mha,'Han rekryterade och transporterade männen genom vilseledande i syfte att de skulle exploateras för tvångsarbete.',[
 [K4.mex,'Människoexploatering gäller bara i andra fall än de som avses i 1 a §. Här rekryterades och transporterades männen i syfte att exploateras.'],
 ['@bedrageri','Vilseledandet var medlet. Syftet var att exploatera männen för tvångsarbete, och det är människohandel.'],
 [K4.ofb,'Inlåsningen är en del av exploateringen. Rekryteringen och transporten i det syftet gör gärningen till människohandel.']],'BrB 4:1 a'),
te(3,'En man tar emot en skuldsatt 30-åring som har förts till Sverige. Han tar hans pass och säger att hans familj kommer att skadas om han inte går med på det som väntar. Syftet är att en njure ska opereras ut ur honom och säljas.',K4.mha,'Han tog emot personen genom olaga tvång i syfte att han skulle exploateras för avlägsnande av organ.',[
 [K4.mro,'Han fördes inte bort eller spärrades in på det sätt som 1 § kräver. Mottagandet genom tvång i syfte att ta ett organ är människohandel.'],
 [K4.otv,'Olaga tvång är här medlet. Mottagandet i syfte att exploatera honom för avlägsnande av organ gör det till människohandel.'],
 [K4.mex,'Människoexploatering gäller tvångsarbete, arbete under uppenbart orimliga villkor och tiggeri, inte avlägsnande av organ.']],'BrB 4:1 a'),
te(3,'En kvinna ordnar resan till Sverige för en 16-årig flicka och hämtar henne på flygplatsen. Syftet är att flickan ska säljas för sexuella tjänster. Ingen har tvingat eller lurat flickan, och hon vet vad som väntar.',K4.mha,'Mot den som inte har fyllt arton år krävs inget otillbörligt medel. Det räcker att hon transporterades och togs emot i syfte att exploateras för sexuella ändamål.',[
 ['Inget brott enligt 4 kap., eftersom flickan varken tvingades eller vilseleddes','Enligt 1 a § andra stycket döms för människohandel mot den som är under arton år även om inget otillbörligt medel har använts.'],
 [K4.mex,'Människoexploatering gäller arbete och tiggeri, och bara i andra fall än de som avses i 1 a §.'],
 [K4.mro,'Flickan bemäktigades inte och spärrades inte in.']],'BrB 4:1 a')]);
ny('v03-manniskoexploatering',[
te(2,'Fem personer har själva tagit sig till Sverige och söker arbete hos ägaren till en biltvätt. Han vet att de saknar pengar till hemresan och inte har någon annan försörjning, och han utnyttjar deras svåra situation: de får arbeta tolv timmar om dagen, sju dagar i veckan, för 15 kronor i timmen.',K4.mex,'Han exploaterade dem i arbete under uppenbart orimliga villkor genom att utnyttja deras svåra situation.',[
 [K4.mha,'Han rekryterade, transporterade eller tog inte emot dem i syfte att exploatera dem. De sökte själva upp honom.'],
 ['@v03-ocker','Ocker gäller avtal där någon bereder sig en förmån som står i uppenbart missförhållande till vederlaget. Exploatering i arbete under uppenbart orimliga villkor har en egen bestämmelse i 4 kap. 1 b §.'],
 [K4.otv,'Han använde varken våld eller hot. Medlet var att han utnyttjade deras svåra situation.']],'BrB 4:1 b'),
te(3,'En 16-åring arbetar i en livsmedelsbutik. Ägaren vet hur gammal han är och låter honom arbeta sextio timmar i veckan för 10 kronor i timmen. Inget tvång och inget vilseledande förekommer.',K4.mex,'Mot den som inte har fyllt arton år döms för människoexploatering även utan tvång, vilseledande eller utnyttjande. Arbetet skedde under uppenbart orimliga villkor.',[
 ['Inget brott enligt 4 kap., eftersom 16-åringen arbetade frivilligt','Enligt 1 b § andra stycket krävs inget otillbörligt medel när den som exploateras är under arton år.'],
 [K4.mha,'Ägaren rekryterade eller transporterade honom inte i syfte att exploatera honom i en situation som innebär nödläge.'],
 [K4.gmex,'Inget i frågan talar för större omfattning, betydande vinning eller ett särskilt hänsynslöst utnyttjande.']],'BrB 4:1 b')]);
ny('v03-olaga-frihetsberovande',[
te(1,'Två män säger till en man att han får stryk om han inte sätter sig i deras bil, tvingar på så sätt in honom och kör honom sju mil till en öde grusväg, där de släpper av honom mitt i natten. De vill skrämma honom och har inget annat syfte.',K4.ofb,'De förde bort honom mot hans vilja. Eftersom de inte hade uppsåt att skada honom, tvinga honom till tjänst eller öva utpressning är det olaga frihetsberövande och inte människorov.',[
 [K4.mro,'Människorov kräver uppsåt att skada till liv eller hälsa, tvinga till tjänst eller öva utpressning. Något sådant uppsåt fanns inte.'],
 [K4.otv,'Han tvingades visserligen in i bilen, men att föra bort någon är ett frihetsberövande enligt 2 §.'],
 [K4.oho,'Hotet var medlet. Bortförandet gör gärningen till olaga frihetsberövande.']],'BrB 4:2'),
te(1,'En man binder fast sin sambo vid ett element med buntband och lämnar henne så i ett dygn.',K4.ofb,'Den som på annat sätt än genom bortförande eller inspärrning berövar någon friheten döms också för olaga frihetsberövande.',[
 [K4.otv,'Hon tvingades inte att göra, tåla eller underlåta något visst. Hon berövades friheten, och det har en egen bestämmelse.'],
 [K4.ofr,'Att hålla någon fastbunden i ett dygn är ett frihetsberövande och inte bara ett hänsynslöst agerande.'],
 [K4.mro,'Inget uppsåt att skada henne till liv eller hälsa, tvinga henne till tjänst eller öva utpressning anges.']],'BrB 4:2'),
te(2,'En arbetsgivare låser varje kväll dörren till den källarlokal där två anställda sover, och öppnar först på morgonen. De har sagt att de vill kunna gå ut och saknar nyckel. Det pågår i tre veckor.',K4.ofb,'Han spärrade in dem mot deras vilja natt efter natt. Det är olaga frihetsberövande.',[
 [K4.mex,'Frågan gäller inlåsningen, inte arbetsvillkoren. Den som spärrar in någon döms för olaga frihetsberövande.'],
 [K4.oin,'Det är de anställda som har utsatts för något, inte arbetsgivarens lokal.'],
 ['Inget brott, eftersom de var anställda och sov där frivilligt','De ville kunna gå ut och hindrades från det. Att de var anställda ger ingen rätt att låsa in dem.']],'BrB 4:2')]);
ny('v05-barnfridsbrott',[
te(2,'Under ett gräl slår en kvinna sönder sin mans dator och tv med en hammare. Parets sjuåriga dotter står i rummet och ser allt, vilket kvinnan märker. Frågan gäller brottet mot dottern.',K4.bfb,'Skadegörelse hör till de brott som räknas upp i 4 kap. 3 §. Gärningen bevittnades av ett barn som är närstående till både gärningsmannen och den som brottet begicks mot.',[
 ['Bara skadegörelse','Hon döms också för skadegörelsen, men att dottern bevittnade den är ett eget brott mot barnet.'],
 [K4.ofr,'Det brott som barnet bevittnade var skadegörelse. Barnfridsbrottet gäller just att barnet fick se det.'],
 [K4.psv,'Psykiskt våld kräver upprepade kränkningar av vissa slag. Här bevittnade barnet ett uppräknat brott.']],'BrB 4:3'),
te(2,'En kvinna svingar en stekpanna mot sin sambos huvud för att skada honom, men han hinner undan. Deras gemensamma sexåring ser det, vilket kvinnan märker. Frågan gäller brottet mot barnet.',K4.bfb,'Också ett straffbart försök till ett uppräknat brott räcker. Försök till misshandel som inte är ringa är straffbart, och barnet bevittnade gärningen.',[
 ['Inget barnfridsbrott, eftersom ingen blev skadad','Enligt 4 kap. 3 § första stycket 5 omfattas också straffbart försök till de uppräknade brotten.'],
 [K4.gbfb,'Inget talar för att den bevittnade gärningen var av mycket allvarlig art eller att särskild hänsynslöshet visades.'],
 [K4.oho,'Hon hotade inte, hon försökte slå. Frågan gäller att barnet bevittnade försöket.']],'BrB 4:3; BrB 3:11')]);
ny('v03-olaga-tvang',[
te(1,'En hyresvärd säger till en hyresgäst att han kommer att slå honom sönder och samman om han inte flyttar ut samma dag. Hyresgästen blir rädd och flyttar.',K4.otv,'Han tvingade hyresgästen att göra något genom hot om brottslig gärning.',[
 [K4.oho,'Hotet användes för att tvinga fram en handling, och det lyckades. Då är det olaga tvång.'],
 ['@v03-egenmaktigt-forfarande','Hyresvärden rubbade inte besittningen själv. Han tvingade hyresgästen att flytta genom hot.'],
 [K4.ofr,'Ett hot om misshandel som tvingar fram en flytt är mer än ett hänsynslöst agerande.']],'BrB 4:4'),
te(1,'En man får skjuts av en bekant. Mitt på en landsväg säger han till föraren: ”Stanna och släpp av mig här, annars slår jag dig sönder och samman.” Föraren stannar av rädsla och släpper av honom.',K4.otv,'Han tvingade föraren att göra något genom att uttala att han skulle begå en brottslig gärning mot honom.',[
 ['@misshandel','Han använde inget våld. Det var beskedet om våld som tvingade fram handlingen.'],
 [K4.oho,'Beskedet användes för att tvinga fram en handling, och föraren gjorde som han sa. Då är det olaga tvång.'],
 [K4.ofb,'Föraren berövades inte friheten. Han tvingades till en viss handling.']],'BrB 4:4'),
te(3,'Två kollegor har sökt samma chefstjänst. Den ena säger till den andre att hon kommer att polisanmäla honom för ett skattebrott som hon känner till, om han inte drar tillbaka sin ansökan. Han drar tillbaka den.',K4.otv,'Också den som tvingar någon genom hot att ange honom för brott döms för olaga tvång, om tvånget är otillbörligt. Här hade hotet inget samband med det hon ville uppnå.',[
 ['Inget brott, eftersom det är lagligt att polisanmäla ett brott','Det är lagligt att anmäla, men att använda hotet om anmälan för att tvinga fram något som saknar samband med brottet är otillbörligt tvång.'],
 [K4.oho,'Olaga hot kräver hot om brottslig gärning. En polisanmälan är inte en brottslig gärning.'],
 ['@v03-utpressning','Utpressning kräver att tvånget leder till vinning för gärningsmannen och skada för den tvingade. Här gällde det en ansökan om en tjänst.']],'BrB 4:4')]);
ny('v03-grovt-olaga-tvang',[
te(2,'Tre män söker upp en man i hans bostad. En av dem riktar en pistol mot honom och säger: ”Du vet vilket nätverk vi tillhör och vad vi gör med folk.” De säger att han ska flytta från orten inom en vecka. Han flyttar.',K4.gotv,'Hotet förstärktes påtagligt med hjälp av vapen och genom anspelning på ett våldskapital. Det är omständigheter som särskilt ska beaktas enligt 4 kap. 4 § andra stycket.',[
 [K4.otv,'Vapnet och anspelningen på ett våldskapital är just de omständigheter som lagen pekar ut för grovt brott.'],
 [K4.goho,'Hotet användes för att tvinga honom att flytta, och det lyckades. Då är det tvång och inte bara hot.'],
 [K4.ghfb,'Frågan gäller tvånget. Inget sägs om att de trängde in olovligen.']],'BrB 4:4'),
te(2,'En man häller bensin över en annan man, håller upp en tändare och säger att han tänder på om den andre inte genast lämnar staden för gott. Den andre flyr och flyttar.',K4.gotv,'Hotet var av allvarligt slag och gärningen av särskilt hänsynslös och farlig art.',[
 [K4.otv,'Att hälla bensin över någon och hota att tända på är ett hot av allvarligt slag och en särskilt farlig gärning.'],
 [K4.goho,'Hotet användes för att tvinga fram att han lämnade staden. Då är det olaga tvång.'],
 ['@v03-framkallande-av-fara-for-annan','Frågan gäller tvånget. Han tvingades att flytta genom hotet.']],'BrB 4:4')]);
ny('v15-oskuldskontroll',[
te(2,'En man undersöker sin 20-åriga blivande frus underliv före bröllopet för att själv bedöma om hon har haft samlag med någon. Hon låter honom göra det, och undersökningen består i att han tittar.',K4.osk,'Den som undersöker någon annans kvinnliga könsorgan för att, för egen del, bedöma om personen har haft vaginalt samlag döms för oskuldskontroll.',[
 [K4.isk,'Han intygade inget. Han undersökte henne i syfte att bedöma saken.'],
 [K4.ofr,'Gärningen har en egen straffbestämmelse i 4 kap. 4 f §.'],
 ['Inget brott, eftersom bara vårdpersonal kan begå brottet','Bestämmelsen gäller var och en som gör en sådan undersökning, för egen eller annans del.']],'BrB 4:4 f')]);
ny('v15-intygande-av-sexuell-oskuld',[
te(3,'En släkting har tittat på en 19-årig kvinnas underliv. Hon säger sedan till kvinnans blivande svärföräldrar att det syns på underlivet att kvinnan aldrig har haft samlag.',K4.isk,'Också ett muntligt intygande räcker. Hon intygade med hänvisning till könsorganets beskaffenhet att kvinnan inte hade haft samlag.',[
 ['Inget brott, eftersom inget skriftligt intyg utfärdades','Bestämmelsen gäller den som skriftligen eller muntligen intygar saken.'],
 ['@v03-fortal','Förtal gäller uppgifter som är ägnade att utsätta någon för andras missaktning. Intygandet har en egen bestämmelse i 4 kap. 4 g §.'],
 [K4.oii,'Olaga integritetsintrång gäller spridning av vissa bilder och uppgifter. Här gäller frågan själva intygandet.']],'BrB 4:4 g')]);
ny('v03-grov-fridskrankning',[
te(2,'En kvinna har lämnat sin sambo, som också är kvinna. Under de tre följande månaderna skriver den tidigare sambon vid tio tillfällen i meddelanden att hon ska döda henne, slår sönder hennes cykel och brevlåda och tränger två gånger in i hennes lägenhet. Gärningarna bildar ett mönster av upprepade kränkningar som bryter ned hennes självkänsla.',K4.gfk,'Gärningarna är brott enligt 4 och 12 kap. mot en tidigare närstående, de var led i en upprepad kränkning och ägnade att allvarligt skada självkänslan.',[
 [K4.gkfk,'Grov kvinnofridskränkning kräver att gärningsmannen är en man. Här är gärningsmannen en kvinna.'],
 [K4.ofo,'Gärningarna riktades mot en tidigare närstående och var ägnade att allvarligt skada hennes självkänsla. Då är det grov fridskränkning.'],
 [K4.goho,'Varje hot är ett brott för sig, men tillsammans med de andra gärningarna bildar de ett fridskränkningsbrott.']],'BrB 4:4 a'),
te(1,'En pappa slår sin tolvårige son med ett bälte vid åtta tillfällen under ett år och säger varje gång att det blir värre nästa gång. Sonen går ständigt och väntar på nästa gång, och slagen och hoten bryter ned hans självkänsla.',K4.gfk,'Misshandeln och hoten riktades mot en närstående, var led i en upprepad kränkning och ägnade att allvarligt skada självkänslan.',[
 ['Bara misshandel vid åtta tillfällen','När gärningarna är led i en upprepad kränkning av en närstående och ägnade att allvarligt skada självkänslan döms för grov fridskränkning.'],
 [K4.bfb,'Barnfridsbrott gäller barn som bevittnar brott mellan närstående. Här var sonen själv den som utsattes.'],
 [K4.psv,'Gärningarna var misshandel och olaga hot, alltså brott enligt 3 och 4 kap. som grundar grov fridskränkning.']],'BrB 4:4 a')]);
ny('v03-grov-kvinnofridskrankning',[
te(2,'En man och en kvinna har varit gifta men är skilda sedan ett år. Under fem månader slår han henne vid fyra tillfällen, säger vid ett tiotal att han ska döda henne och bryter mot sitt kontaktförbud ett trettiotal gånger. Gärningarna bildar ett mönster av upprepade kränkningar som bryter ned hennes självkänsla.',K4.gkfk,'Bestämmelsen gäller också när mannen har varit gift med kvinnan. Misshandel, olaga hot och överträdelser av kontaktförbud är gärningar som räknas.',[
 [K4.gfk,'När en man begår gärningarna mot en kvinna som han har varit gift med ska han i stället dömas för grov kvinnofridskränkning.'],
 [K4.ofo,'Gärningarna riktades mot en tidigare närstående och var ägnade att allvarligt skada hennes självkänsla. Då går fridskränkningsbrottet före.'],
 ['Bara överträdelse av kontaktförbud','Överträdelserna är tillsammans med misshandeln och hoten led i en upprepad kränkning.']],'BrB 4:4 a'),
te(1,'En man och en kvinna är sambor sedan två år. Under ett halvår sparkar han henne och drar henne i håret vid sju tillfällen, slår sönder hennes telefon tre gånger och säger flera gånger att han ska döda henne. Gärningarna bildar ett mönster av upprepade kränkningar som bryter ned hennes självkänsla.',K4.gkfk,'En man begick brott enligt 3, 4 och 12 kap. mot en kvinna som han bor tillsammans med under äktenskapsliknande förhållanden, som led i en upprepad kränkning.',[
 [K4.gfk,'Eftersom gärningsmannen är en man och den utsatta en kvinna som han bor ihop med under äktenskapsliknande förhållanden döms i stället för grov kvinnofridskränkning.'],
 [K4.psv,'Gärningarna var misshandel, skadegörelse och olaga hot, och sådana brott grundar fridskränkningsbrottet.'],
 ['@grov-misshandel','Inget talar för att någon enskild misshandel var grov. Det är upprepningen som gör brottet.']],'BrB 4:4 a')]);
ny('v03-olaga-forfoljelse',[
te(1,'En man är arg på sin granne. Under två månader repar han grannens bil vid tre tillfällen, ringer honom ett femtiotal gånger nattetid och skriker över häcken vid fyra tillfällen att han ska slå ihjäl honom.',K4.ofo,'Skadegörelse, ofredande och olaga hot hör till de uppräknade brotten, och var och en av gärningarna var led i en upprepad kränkning av grannens integritet.',[
 [K4.gfk,'Grov fridskränkning kräver att den utsatte är närstående eller tidigare närstående. En granne är inte det.'],
 [K4.ofr,'Samtalen är ofredande var för sig, men tillsammans med hoten och skadegörelsen utgör de en förföljelse.'],
 [K4.psv,'Gärningarna var uppräknade brott som skadegörelse, ofredande och olaga hot, och då döms för olaga förföljelse.']],'BrB 4:4 b'),
te(2,'En kvinna har fått en fixering vid en programledare som hon aldrig har träffat. Under ett halvår skickar hon hundratals meddelanden trots att han har bett henne sluta, tar sig tre gånger in i hans trädgård och ställer sig vid hans fönster, och skriver i hans namn på nätet så att han får obehag av det.',K4.ofo,'Ofredande, hemfridsbrott och olovlig identitetsanvändning hör till de uppräknade brotten, och gärningarna var led i en upprepad kränkning av hans integritet.',[
 [K4.hfb,'Intrången i trädgården är hemfridsbrott var för sig, men gärningarna tillsammans utgör en förföljelse.'],
 [K4.gfk,'De två har aldrig varit närstående.'],
 [K4.oid,'Att hon utgav sig för att vara han är en av flera gärningar som tillsammans utgör förföljelsen.']],'BrB 4:4 b')]);
ny('v15-family-aktenskapstvang',[
te(3,'En man säger till en 23-årig kvinna att hon kan skilja sig när hon vill, redan nästa månad. Han vet att det är osant och att hon enligt lagen i det land där de gifter sig inte kan få skilsmässa utan hans samtycke. På grund av det han har sagt gifter hon sig med honom, och äktenskapet är giltigt där.',K4.akt,'Han förmådde henne att ingå ett giltigt äktenskap genom att vilseleda henne om förutsättningarna för äktenskapets upplösning.',[
 ['Inget brott, eftersom hon gifte sig frivilligt','Också vilseledande om förutsättningarna för att upplösa äktenskapet omfattas av 4 kap. 4 c §.'],
 ['@bedrageri','Bedrägeri kräver en förmögenhetsöverföring. Vilseledande som leder till ett äktenskap har en egen bestämmelse.'],
 [K4.bab,'Kvinnan har fyllt arton år.']],'BrB 4:4 c'),
te(2,'En 19-årig kvinna har just kommit till Sverige, kan inte språket, saknar pengar och bostad och är helt beroende av sin morbror. Han utnyttjar det och säger att hon får bo kvar bara om hon gifter sig med hans vän. Hon ser ingen annan utväg och ingår ett giltigt äktenskap.',K4.akt,'Han förmådde henne att ingå äktenskap genom att utnyttja hennes utsatta belägenhet.',[
 ['Inget brott, eftersom han varken hotade eller ljög','Utnyttjande av utsatt belägenhet är ett av de tre medel som anges i 4 kap. 4 c §.'],
 [K4.otv,'Han hotade inte med brottslig gärning. Medlet var att han utnyttjade hennes utsatta belägenhet.'],
 [K4.mha,'Äktenskapstvång gäller i andra fall än människohandel. Syftet var äktenskapet, inte att hon skulle exploateras.']],'BrB 4:4 c')]);
ny('v15-family-barnaktenskapsbrott',[
te(3,'En mamma vet att hennes 16-årige son ska gifta sig med en 18-årig kvinna vid en ceremoni i släktens hemland, där äktenskapet blir giltigt. Hon är vårdnadshavare och tillåter det. Sonen vill själv gifta sig.',K4.bab,'Den som tillåter en person under arton år att ingå ett giltigt äktenskap döms för barnäktenskapsbrott. Inget tvång krävs, och barnets egen vilja saknar betydelse.',[
 ['Inget brott, eftersom sonen själv ville gifta sig','För barnäktenskapsbrott döms också den som tillåter att ett barn ingår äktenskap, även utan tvång.'],
 [K4.akt,'Den som gifter sig är under arton år, och då är brottet barnäktenskapsbrott.'],
 [K4.arbb,'Frågan gäller att hon tillät själva äktenskapet, inte resan.']],'BrB 4:4 c'),
te(3,'En man övertalar en flicka att gifta sig med hans brorson vid en ceremoni utomlands, där äktenskapet blir giltigt. Han tror att hon är 18 år. Hon är 16. Han har inte kontrollerat hennes ålder, trots att hon ser mycket ung ut och släktingar har berättat att hon går i grundskolan.',K4.bab,'Han förmådde en person under arton år att ingå äktenskap. Det räcker att han var oaktsam om hennes ålder.',[
 ['Inget brott, eftersom han trodde att hon var 18 år','Bestämmelsen gäller också den som inte har uppsåt men är oaktsam om att personen inte har fyllt arton år.'],
 [K4.akt,'Äktenskapstvång kräver tvång, utnyttjande eller vilseledande. Här gäller det ett barn, och då räcker det att han förmådde henne.'],
 [K4.mha,'Syftet var ett äktenskap, inte att flickan skulle exploateras.']],'BrB 4:4 c')]);
ny('v15-family-aktenskapsresebrott',[
te(2,'En pappa säger till sin 19-årige son att han blir slagen om han inte följer med på en resa från Sverige, där familjen bor, till släktens hemland. Pappans syfte är att sonen där ska tvingas gifta sig med en kusin. Sonen följer med av rädsla, men något bröllop hinner aldrig bli av.',K4.arb,'Han förmådde sonen genom olaga tvång att resa till en annan stat i syfte att han där skulle utsättas för äktenskapstvång. Brottet är fullbordat genom resan.',[
 [K4.akt,'Något äktenskap ingicks aldrig. Resan i det syftet är ett eget brott.'],
 [K4.arbb,'Sonen har fyllt arton år.'],
 [K4.otv,'Tvånget användes för att få honom att resa i syfte att han skulle tvingas gifta sig, och det har en egen bestämmelse.']],'BrB 4:4 d')]);
ny('v15-family-aktenskapsresebrott-mot-barn',[
te(3,'En pappa övertalar sin 16-åriga dotter att följa med från Sverige, där de bor, till ett annat land över sommaren, och de reser dit. Han använder inget tvång och ljuger inte. Hon vet att syftet är att hon där ska gifta sig med en man som familjen har valt, och hon går med på att resa.',K4.arbb,'Den som förmår en person under arton år att resa till en annan stat i syfte att barnet ska ingå äktenskap där döms för äktenskapsresebrott mot barn, även utan tvång eller vilseledande.',[
 ['Inget brott, eftersom dottern gick med på att resa','När den som reser är under arton år krävs varken tvång, utnyttjande eller vilseledande.'],
 [K4.arb,'Äktenskapsresebrott gäller den som har fyllt arton år och kräver tvång, utnyttjande eller vilseledande.'],
 [K4.bab,'Något äktenskap har ännu inte ingåtts. Det är resan i det syftet som är brottet.']],'BrB 4:4 d')]);
ny('v15-hedersfortryck',[
te(2,'En 19-årig man har berättat för familjen att han är homosexuell. Under åtta månader säger hans två bröder tillsammans vid upprepade tillfällen att de ska döda honom, slår honom vid fem tillfällen och låser in honom i hans rum under flera helger. De säger varje gång att han har dragit skam över släkten och att familjens heder måste återupprättas. Gärningarna bryter ned hans självkänsla.',K4.hed,'Gärningarna var brott enligt 3 och 4 kap., ett motiv var att återupprätta familjens heder, och de var led i en upprepad kränkning som var ägnad att allvarligt skada självkänslan.',[
 [K4.gfk,'När ett motiv har varit att bevara eller återupprätta familjens heder finns den särskilda bestämmelsen om hedersförtryck.'],
 [K4.ofo,'Gärningarna var ägnade att allvarligt skada hans självkänsla och hade hedersmotiv. Då är det hedersförtryck.'],
 [K4.ofb,'Inlåsningarna är en av flera gärningar som tillsammans utgör hedersförtrycket.']],'BrB 4:4 e'),
te(2,'En 17-årig flicka har börjat klä sig på ett sätt som hennes farbror ogillar. Under ett halvår örfilar han henne vid sex tillfällen, klipper sönder hennes kläder flera gånger och säger att han ska skada henne svårt. Han säger att hon förstör släktens rykte och att han gör det för att rädda släktens heder. Gärningarna bryter ned hennes självkänsla.',K4.hed,'Misshandel, skadegörelse och olaga hot är brott enligt 3, 4 och 12 kap. Motivet var att bevara släktens heder, och gärningarna var led i en upprepad kränkning.',[
 ['Bara misshandel och skadegörelse','När gärningarna har hedersmotiv, är led i en upprepad kränkning och är ägnade att allvarligt skada självkänslan döms för hedersförtryck.'],
 [K4.psv,'Gärningarna var misshandel, skadegörelse och olaga hot, och sådana brott grundar hedersförtryck.'],
 [K4.bfb,'Flickan bevittnade inte brott mot någon annan. Hon var själv den som utsattes.']],'BrB 4:4 e')]);
ny('v03-olaga-hot',[
te(1,'En man säger lugnt och allvarligt till sin granne: ”I natt bränner jag ner ditt hus.” Grannen vet att mannen tidigare har dömts för att ha tänt eld på en byggnad.',K4.oho,'Också ett hot mot egendom omfattas. Hotet gällde en brottslig gärning och var ägnat att framkalla allvarlig rädsla för grannens säkerhet till person och egendom.',[
 [K4.otv,'Han försökte inte tvinga grannen till något. Han hotade.'],
 [K4.ofr,'Ett hot om att bränna ner någons hus är ett hot om brottslig gärning och bedöms som olaga hot.'],
 ['Inget brott, eftersom hotet gällde huset och inte grannen själv','Bestämmelsen omfattar rädsla för säkerhet till person, egendom, frihet eller frid.']],'BrB 4:5'),
te(1,'En kvinna skickar ett meddelande till en man som hon är i konflikt med: ”Jag vet vilken förskola din dotter går på. I morgon kommer hon inte hem, jag ska se till att hon försvinner.”',K4.oho,'Hotet behöver inte gälla den hotades egen säkerhet. Det räcker att det är ägnat att framkalla allvarlig rädsla för någon annans säkerhet.',[
 ['Inget olaga hot mot mannen, eftersom hotet gällde dottern','Bestämmelsen gäller allvarlig rädsla för egen eller annans säkerhet.'],
 [K4.otv,'Hon krävde inte att han skulle göra eller låta bli något.'],
 [K4.ofr,'Meddelandet innehöll ett hot om brottslig gärning mot hans barn, och det bedöms som olaga hot.']],'BrB 4:5')]);
ny('v03-grovt-olaga-hot',[
te(2,'Två män stoppar en man på en parkering. Den ene håller en kniv mot hans hals och säger att han ska dö i kväll. Den andre säger att de tillhör ett namngivet kriminellt nätverk som alltid avslutar det de har börjat.',K4.goho,'Hotet förstärktes påtagligt med hjälp av vapen och genom anspelning på ett våldskapital. Det är de omständigheter som särskilt ska beaktas enligt 4 kap. 5 § andra stycket.',[
 [K4.oho,'Kniven mot halsen och anspelningen på ett våldskapital är just de omständigheter som lagen pekar ut för grovt brott.'],
 [K4.gotv,'De tvingade honom inte att göra, tåla eller underlåta något. De hotade honom.'],
 ['@misshandel','Inget sägs om att han skadades eller tillfogades smärta.']],'BrB 4:5')]);
// ---------- Fler typexempel, 4 kap. del 2 (4:6–4:9 c) ----------
ny('hemfridsbrott',[
te(2,'En man öppnar en natt dörren till en husvagn på en campingplats, där en familj bor under sin semester, och går in medan de sover. Han tar ingenting och går när någon vaknar.',K4.hfb,'Hemfridsbrott gäller också annat liknande boende än en bostad. Han trängde olovligen in där familjen bodde.',[
 [K4.oin,'Olaga intrång gäller andra utrymmen än bostäder och liknande boenden. Familjen bodde i husvagnen.'],
 ['Försök till stöld','Inget talar för att han tänkte ta något.'],
 [K4.ofr,'Intrånget i någons boende har en egen bestämmelse i 4 kap. 6 § första stycket.']],'BrB 4:6'),
te(2,'En hyresvärd låser upp med huvudnyckeln och går in i en hyresgästs lägenhet för att se hur den sköts. Inget akut har hänt, och hyresgästen har sagt att han inte får gå in.',K4.hfb,'Lägenheten är hyresgästens bostad. Att hyresvärden äger huset ger honom ingen rätt att gå in mot hyresgästens vilja utan särskild anledning.',[
 ['Inget brott, eftersom hyresvärden äger huset','Hemfriden tillhör den som bor i bostaden. Ägaren får inte gå in olovligen.'],
 [K4.oin,'Olaga intrång gäller andra utrymmen än någon annans bostad.'],
 ['@v03-egenmaktigt-forfarande','Han rubbade ingen besittning. Han trängde in i någon annans bostad.']],'BrB 4:6')]);
ny('grovt-hemfridsbrott',[
te(2,'En man bryter upp ytterdörren till en lägenhet med en kofot och går in. När kvinnan som bor där kommer ut i hallen knuffar han omkull henne och säger att han ska döda henne. Han går sedan därifrån utan att ta något.',K4.ghfb,'Intrånget skedde genom inbrott och innefattade både våld och hot om brottslig gärning. Det är de omständigheter som särskilt ska beaktas enligt 4 kap. 6 § tredje stycket.',[
 [K4.hfb,'Inbrottet, våldet och hotet är just de omständigheter som lagen pekar ut för grovt brott.'],
 ['@ran','Han tog ingenting och försökte inte ta något.'],
 [K4.goin,'Lägenheten är någons bostad, och då är brottet hemfridsbrott och inte olaga intrång.']],'BrB 4:6'),
te(2,'Tre män sparkar en kväll in dörren till en familjs radhus, går runt i rummen, välter möbler och slår sönder tv:n medan familjen står kvar i köket. De tar ingenting.',K4.ghfb,'Intrånget skedde genom inbrott och innefattade skada på egendom. Det talar enligt lagtexten för grovt brott.',[
 [K4.hfb,'Att de bröt sig in och förstörde egendom är omständigheter som lagen särskilt pekar ut för grovt brott.'],
 ['Bara skadegörelse','De döms också för att olovligen ha trängt in i bostaden, och intrånget är grovt.'],
 [K4.goin,'Radhuset är familjens bostad.']],'BrB 4:6')]);
ny('olaga-intrang',[
te(1,'En man går en natt ombord på en motorbåt som ligger förtöjd i en hamn och som ingen bor i. Kajutan är olåst. Han går in och sover där till morgonen utan ägarens lov.',K4.oin,'Den som obehörigen tränger in i ett fartyg döms för olaga intrång.',[
 [K4.hfb,'Ingen bodde i båten. Hemfridsbrott gäller bostäder och liknande boenden.'],
 ['@v03-egenmaktigt-forfarande','Han tog inte båten i bruk och rubbade inte besittningen. Han trängde in i den.'],
 ['Inget brott, eftersom kajutan var olåst','Det krävs inte att något lås forceras. Det räcker att han gick in obehörigen.']],'BrB 4:6'),
te(1,'En tidigare anställd går en söndag in på sitt gamla kontor genom en dörr som har lämnats olåst och sitter där i flera timmar. Han har ingen rätt att vara där och tar ingenting.',K4.oin,'Han trängde obehörigen in i en byggnad som inte är någons bostad.',[
 [K4.hfb,'Ett kontor är inte en bostad eller ett liknande boende.'],
 [K4.dai,'Inget sägs om att han tog del av uppgifter i datorer. Frågan gäller att han gick in i lokalen.'],
 ['Inget brott, eftersom dörren var olåst','Att dörren var olåst gav honom ingen rätt att gå in när anställningen var slut.']],'BrB 4:6')]);
ny('grovt-olaga-intrang',[
te(2,'Fyra maskerade personer klipper en natt upp porten till ett företags lager med en bultsax och går in. De säger till nattvakten att han får stryk om han ringer någon, och slår sönder datorer och inredning. De tar ingenting.',K4.goin,'Intrånget skedde genom inbrott och innefattade hot om brottslig gärning och skada på egendom.',[
 [K4.oin,'Inbrottet, hotet och skadorna är de omständigheter som lagen särskilt pekar ut för grovt brott.'],
 [K4.ghfb,'Ett lager är inte någons bostad.'],
 ['Försök till stöld','Inget talar för att de tänkte ta något.']],'BrB 4:6')]);
ny('v03-krankande-fotografering',[
te(1,'En man håller sin mobiltelefon under skiljeväggen på en offentlig toalett och filmar personen i båset bredvid, som inte märker något.',K4.kfo,'Han tog olovligen och i hemlighet upp bild med ett tekniskt hjälpmedel av någon som befann sig på en toalett.',[
 [K4.ofr,'Den som filmas märkte ingenting. Hemlig filmning på en toalett har en egen bestämmelse.'],
 [K4.oii,'Olaga integritetsintrång gäller spridning. Här gäller frågan själva filmningen.'],
 ['@v03-sexuellt-ofredande','Brottet riktar sig mot den personliga integriteten genom själva bildupptagningen, och det har en egen bestämmelse i 4 kap. 6 a §.']],'BrB 4:6 a'),
te(2,'En man står på gatan en kväll och fotograferar i smyg, med teleobjektiv, en granne som rör sig i sitt vardagsrum. Grannen vet inte om det och har inte gått med på det.',K4.kfo,'Bestämmelsen gäller den som befinner sig inomhus i en bostad. Det spelar ingen roll att fotografen står utanför.',[
 ['Inget brott, eftersom fotografen stod på allmän plats','Det avgörande är var den som fotograferas befinner sig, inte var fotografen står.'],
 [K4.hfb,'Han trängde inte in i bostaden eller på tomten.'],
 [K4.ofr,'Grannen märkte ingenting. Hemlig fotografering av någon i hans bostad har en egen bestämmelse.']],'BrB 4:6 a'),
te(1,'En badvakt gömmer en liten kamera i duschrummet på ett badhus och filmar besökare som duschar. Ingen av dem vet om det.',K4.kfo,'Ett duschrum är ett sådant utrymme som liknar en toalett eller ett omklädningsrum. Han filmade i hemlighet och olovligen.',[
 [K4.f9b,'Förberedelsebrottet gäller bara den som har satt upp utrustningen utan att ha fullbordat brottet. Här filmade han.'],
 [K4.oii,'Inget sägs om att han spred filmerna.'],
 ['@v03-sexuellt-ofredande','Besökarna märkte ingenting. Den hemliga filmningen har en egen bestämmelse.']],'BrB 4:6 a')]);
ny('v03-olovlig-identitetsanvandning',[
te(2,'En man tecknar ett mobilabonnemang i sin brors namn och med hans personnummer utan att fråga. Räkningarna betalas inte, och brodern får en betalningsanmärkning. Frågan gäller brottet mot brodern.',K4.oid,'Han använde olovligen broderns identitetsuppgifter, utgav sig för att vara han och gav därigenom upphov till skada och olägenhet för honom.',[
 ['@v03-fortal','Han lämnade ingen nedsättande uppgift om brodern. Han utgav sig för att vara han.'],
 [K4.dai,'Han beredde sig inte tillgång till uppgifter i ett datasystem. Han använde broderns identitet.'],
 ['Inget brott mot brodern, bara mot teleoperatören','Operatören kan ha blivit lurad, men brodern har drabbats av skada genom att hans identitet användes, och det är ett eget brott.']],'BrB 4:6 b'),
te(2,'En man skickar ett mejl till en kollegas arbetsgivare från en adress som ser ut att vara kollegans, undertecknat med kollegans namn. I mejlet säger ”kollegan” upp sig. Kollegan får ägna flera veckor åt att reda ut saken och är nära att förlora anställningen.',K4.oid,'Han använde olovligen kollegans identitetsuppgifter för att utge sig för att vara han, och det ledde till olägenhet för kollegan.',[
 ['@v03-urkundsforfalskning','Frågan gäller brottet mot kollegan. Att utge sig för att vara någon annan så att den personen drabbas har en egen bestämmelse i 4 kap. 6 b §.'],
 [K4.ofr,'Det han gjorde var att utge sig för att vara kollegan, och det har en egen bestämmelse.'],
 ['@v03-fortal','Mejlet innehöll ingen nedsättande uppgift om kollegan.']],'BrB 4:6 b')]);
ny('v03-olaga-integritetsintrang',[
te(1,'En man filmar när en ung man blir slagen och sparkad på en skolgård. Han lägger ut filmen, där den slagne tydligt kan kännas igen, i ett öppet flöde med tusentals följare.',K4.oii,'Han spred en bild som visar att någon utsätts för ett brott som innefattar ett angrepp mot person, och spridningen var ägnad att medföra allvarlig skada för den utsatte.',[
 [K4.kfo,'Kränkande fotografering gäller hemlig bildupptagning inomhus i bostäder och liknande utrymmen. Här gäller frågan spridningen.'],
 ['@v03-fortal','Filmen lämnar ingen nedsättande uppgift om den slagne. Spridning av bild på ett brottsoffer har en egen bestämmelse.'],
 ['Medhjälp till misshandel','Inget sägs om att han främjade misshandeln. Frågan gäller att han spred filmen.']],'BrB 4:6 c'),
te(2,'En kvinna fotograferar en man som ligger medvetslös och svårt skadad efter en trafikolycka. Hon lägger ut bilden, där hans ansikte syns, i en lokal grupp på nätet med ett par hundra medlemmar.',K4.oii,'Hon spred en bild på någon som befinner sig i en mycket utsatt situation, och spridningen var ägnad att medföra allvarlig skada för honom.',[
 ['Inget brott, eftersom olyckan skedde på allmän plats','Bestämmelsen gäller spridningen av bilden, oavsett var den togs.'],
 [K4.kfo,'Kränkande fotografering gäller bara den som är inomhus i en bostad eller i ett liknande utrymme.'],
 [K4.ofr,'Spridning av en bild på någon i en mycket utsatt situation har en egen bestämmelse.']],'BrB 4:6 c'),
te(1,'En kvinna har i förtroende fått en nakenbild av en man. Efter ett gräl skickar hon bilden till hans tjugo kollegor i arbetsplatsens gruppchatt.',K4.oii,'Hon spred en bild på någons nakna kropp, och spridningen till hans kollegor var ägnad att medföra allvarlig skada för honom.',[
 [K4.kfo,'Bilden togs inte i hemlighet. Det är spridningen som är brottet.'],
 [K4.goii,'Inget talar för att spridningen var ägnad att medföra mycket allvarlig skada, vilket krävs för grovt brott.'],
 ['@v03-fortal','En nakenbild lämnar ingen uppgift om att mannen är brottslig eller klandervärd.']],'BrB 4:6 c')]);
ny('v03-grovt-olaga-integritetsintrang',[
te(2,'En man skickar under flera månader nakenbilder och en samlagsfilm på sin före detta fru, tillsammans med hennes namn, adress och arbetsplats, till hennes arbetsgivare och släkt och till hundratals personer på hennes bostadsort. Han lägger också upp materialet på öppna sajter.',K4.goii,'Både innehållet och den mycket omfattande spridningen gjorde gärningen ägnad att medföra mycket allvarlig skada.',[
 [K4.oii,'Innehållet och omfattningen av spridningen är de omständigheter som lagen pekar ut för grovt brott.'],
 [K4.ofo,'Frågan gäller spridningen av bilderna och filmen, som är ett grovt brott i sig.'],
 [K4.kfo,'Det brottet gäller hemlig bildupptagning. Här ligger brottet i spridningen.']],'BrB 4:6 d')]);
ny('ofredande',[
te(1,'En man bankar med avsikt i väggen och spelar hög musik mot sin grannes sovrum mellan klockan två och fyra, natt efter natt i två veckor, bara för att störa honom.',K4.ofr,'Han utsatte grannen för ett hänsynslöst agerande som var ägnat att kränka hans frid på ett kännbart sätt.',[
 [K4.hfb,'Han trängde inte in hos grannen.'],
 [K4.otv,'Han försökte inte tvinga grannen att göra eller låta bli något.'],
 [K4.psv,'Psykiskt våld gäller upprepade kränkningar i form av bland annat beskyllningar, nedsättande uttalanden, hot, tvång och övervakning. Störningar med ljud om nätterna är ofredande.']],'BrB 4:7'),
te(1,'En man följer tätt efter en kvinna som han inte känner genom halva staden i fyrtio minuter. Han stannar när hon stannar och ställer sig alldeles intill henne, trots att hon flera gånger ber honom gå därifrån.',K4.ofr,'Han utsatte henne för ett hänsynslöst agerande som var ägnat att kränka hennes frid på ett kännbart sätt.',[
 [K4.ofo,'Olaga förföljelse kräver flera brottsliga gärningar som är led i en upprepad kränkning. Här gäller det ett tillfälle.'],
 [K4.oho,'Han uttalade inget hot om brottslig gärning.'],
 [K4.ofb,'Hon hindrades inte från att röra sig. Han följde efter henne.']],'BrB 4:7')]);
ny('psykiskt-vald',[
te(3,'En tränare säger under en hel säsong, flera gånger i veckan och inför laget, till en 19-årig idrottare att hon är fet, lat och värdelös, och låter henne gång på gång stå ensam kvar och be laget om ursäkt för sin kropp. Uttalandena och förödmjukelserna är sammantagna ägnade att allvarligt skada hennes självkänsla.',K4.psv,'Han utsatte henne upprepat för nedsättande uttalanden och förödmjukande beteende som sammantaget var ägnade att allvarligt skada självkänslan. Brottet kräver inte att de två är närstående.',[
 [K4.gfk,'Grov fridskränkning kräver att den utsatta är närstående eller tidigare närstående.'],
 [K4.ofr,'När kränkningarna upprepas och sammantaget är ägnade att allvarligt skada självkänslan döms för psykiskt våld.'],
 ['@v03-forolampning','Varje uttalande kan vara en förolämpning, men de upprepade kränkningarna bedöms tillsammans som psykiskt våld.']],'BrB 4:7 b')]);
ny('v03-brytande-av-post-eller-telehemlighet',[
te(2,'En brevbärare har ställt sin postkärra utanför en port. En förbipasserande tar ett brev ur kärran, öppnar det och läser det.',K4.bpt,'Brevet var fortfarande under befordran hos postföretaget. Den som då olovligen bereder sig tillgång till det döms för brytande av post- eller telehemlighet.',[
 [K4.iif,'Intrång i förvar gäller bara när 8 § inte är tillämplig, till exempel när brevet redan har delats ut.'],
 ['@ringa-stold','Frågan gäller att han öppnade och läste ett brev som var under befordran.'],
 [K4.dai,'Ett brev på papper är inte en uppgift avsedd för automatiserad behandling.']],'BrB 4:8')]);
ny('v03-intrang-i-forvar',[
te(1,'En städare bryter upp en låst skrivbordslåda på ett kontor och läser igenom pärmarna som ligger där. Hon tar ingenting.',K4.iif,'Hon beredde sig olovligen tillgång till något som förvarades under lås.',[
 ['Försök till stöld','Hon tänkte inte ta något. Hon ville läsa innehållet.'],
 [K4.oin,'Hon hade rätt att vara i lokalen. Brottet är att hon bröt sig in i den låsta lådan.'],
 [K4.bpt,'Det gällde inte ett meddelande under befordran hos ett post- eller teleföretag.']],'BrB 4:9'),
te(2,'En man förvarar åt en bekant ett kuvert som är igenklistrat och försett med sigill. Av nyfikenhet bryter han sigillet, läser handlingen och lägger tillbaka den.',K4.iif,'Han beredde sig olovligen tillgång till något som förvarades förseglat. Att kuvertet fanns hos honom gav honom ingen rätt att öppna det.',[
 ['Inget brott, eftersom kuvertet hade anförtrotts honom','Han fick förvara kuvertet men inte öppna det. Att bryta förseglingen olovligen är intrång i förvar.'],
 [K4.bpt,'Kuvertet var inte under befordran hos ett postföretag.'],
 ['@v03-olovligt-forfogande','Han förfogade inte över handlingen så att ägaren berövades den. Han bröt förseglingen och läste.']],'BrB 4:9')]);
ny('v03-olovlig-avlyssning',[
te(1,'En kvinna lämnar sin mobiltelefon med ljudinspelningen igång under en stol i ett konferensrum och går ut. Hon vill veta vad ledningsgruppen säger på sitt stängda möte, som hon inte deltar i. Mötet spelas in.',K4.oav,'Hon tog i hemlighet och olovligen upp förhandlingar vid ett sammanträde som allmänheten inte hade tillträde till och som hon själv inte deltog i.',[
 [K4.f9b,'Förberedelsebrottet gäller bara när avlyssningen inte har fullbordats. Här spelades mötet in.'],
 [K4.bpt,'Det gällde inte ett meddelande som förmedlas av ett post- eller teleföretag.'],
 [K4.dai,'Hon beredde sig inte tillgång till uppgifter i ett datasystem.']],'BrB 4:9 a'),
te(2,'En man riktar från sin balkong en riktmikrofon mot grannens öppna fönster och lyssnar i hörlurar, utan att grannarna vet om det, på vad grannen och hans fru säger till varandra i sitt kök.',K4.oav,'Han avlyssnade i hemlighet, med ett tekniskt hjälpmedel för återgivning av ljud, ett samtal mellan andra som han inte deltog i.',[
 ['Inget brott, eftersom han inte spelade in något','Bestämmelsen gäller både den som avlyssnar och den som tar upp.'],
 [K4.hfb,'Han trängde inte in hos grannen.'],
 [K4.kfo,'Kränkande fotografering gäller bild, inte ljud.']],'BrB 4:9 a')]);
ny('v15-brb4-9b',[
te(3,'En man kopplar in en avlyssningsapparat på telefonledningen till grannens lägenhet i husets teleskåp för att kunna lyssna på grannens samtal. Apparaten upptäcks och tas bort innan något samtal har avlyssnats.',K4.f9b,'Han anbringade ett tekniskt hjälpmedel med uppsåt att bryta telehemlighet. Eftersom brottet inte fullbordades döms han för förberedelse enligt 4 kap. 9 b §.',[
 [K4.bpt,'Han hann inte bereda sig tillgång till något meddelande.'],
 [K4.oav,'Olovlig avlyssning gäller inte meddelanden som omfattas av 8 §, och han hann inte avlyssna något.'],
 ['Inget brott, eftersom ingenting avlyssnades','Redan att anbringa hjälpmedlet med sådant uppsåt är straffbart.']],'BrB 4:9 b')]);
ny('v03-dataintrang',[
te(1,'En uppsagd anställd loggar på sin sista arbetsdag in i företagets system och raderar utan lov hela kundregistret.',K4.dai,'Han utplånade olovligen uppgifter som är avsedda för automatiserad behandling. Att han hade behörighet att logga in gav honom ingen rätt att radera registret.',[
 ['@skadegorelse','Skadegörelse gäller egendom som förstörs eller skadas. Uppgifter i ett datasystem skyddas av bestämmelsen om dataintrång.'],
 ['Inget brott, eftersom han fortfarande var behörig att logga in','Det som ska vara olovligt är åtgärden. Han hade inget lov att radera registret.'],
 ['@v03-troloshet-mot-huvudman','Han hade ingen sådan förtroendeställning som det brottet kräver. Att olovligen utplåna uppgifter är dataintrång.']],'BrB 4:9 c'),
te(2,'En 17-åring riktar en överbelastningsattack mot en bilverkstads bokningssystem, så att varken kunder eller personal kan använda det på ett dygn. Han tar sig aldrig in i systemet.',K4.dai,'Också den som olovligen genom en annan liknande åtgärd allvarligt stör eller hindrar användningen av uppgifterna döms för dataintrång.',[
 ['Inget dataintrång, eftersom han aldrig tog sig in i systemet','Andra meningen i 4 kap. 9 c § gäller den som allvarligt stör eller hindrar användningen, även utan att ta sig in.'],
 ['@skadegorelse','Ingenting förstördes eller skadades fysiskt. Störningen av systemet omfattas av bestämmelsen om dataintrång.'],
 [K4.ofr,'Angreppet riktades mot ett datasystem och har en egen bestämmelse.']],'BrB 4:9 c')]);
ny('v03-grovt-dataintrang',[
te(2,'En man tar sig in i en banks system och kopierar personnummer, kontouppgifter och lösenord för 400 000 kunder. Han säljer sedan uppgifterna vidare.',K4.gdai,'Gärningen avsåg ett stort antal uppgifter och var av särskilt farlig art. Det är omständigheter som särskilt ska beaktas enligt 4 kap. 9 c § andra stycket.',[
 [K4.dai,'Det mycket stora antalet uppgifter är en av de omständigheter som lagen pekar ut för grovt brott.'],
 [K4.oid,'Inget sägs om att han själv utgav sig för att vara någon av kunderna.'],
 [K4.bpt,'Det gällde lagrade uppgifter, inte meddelanden under förmedling.']],'BrB 4:9 c')]);

// ---------- Fler typexempel, 6 kap. Egna exempel där varje rekvisit står uttryckligen i frågan. ----------
ny('v03-grov-valdtakt',[
te(2,'Tre män håller fast en kvinna på en toalett. Två av dem genomför i tur och ordning vaginala samlag med henne medan den tredje håller för hennes mun. Hon gråter och försöker komma loss.',K6.gvt,'Hon deltog inte frivilligt, och fler än en förgrep sig på henne eller deltog på annat sätt i övergreppet. Det ska enligt lagtexten särskilt beaktas vid bedömningen av om brottet är grovt.',[
 [K6.vt,'Att flera förgrep sig på henne och deltog i övergreppet är en omständighet som lagen pekar ut för grovt brott.'],
 [K6.gso,'Vaginala samlag är sådana handlingar som avses i 1 §, inte i 2 §.'],
 ['@v03-olaga-frihetsberovande','Fasthållandet var ett led i övergreppet.']],'BrB 6:1'),
te(2,'En man trycker en kniv mot en kvinnas hals och säger att han skär halsen av henne om hon skriker. Han slår henne flera gånger i ansiktet så att näsbenet bryts och genomför sedan vaginala och anala samlag med henne under en timme.',K6.gvt,'Han använde våld och hot av särskilt allvarlig art. Det ska enligt lagtexten särskilt beaktas vid bedömningen av om brottet är grovt.',[
 [K6.vt,'Kniven mot halsen, dödshotet och det svåra våldet är våld och hot av särskilt allvarlig art.'],
 ['@grov-misshandel','Våldet användes för att genomföra samlagen. Gärningen bedöms som ett sexualbrott.'],
 [K6.gso,'Vaginala och anala samlag är sådana handlingar som avses i 1 §.']],'BrB 6:1')]);
ny('v03-sexuellt-overgrepp',[
te(2,'Under en behandling för en massör in handen innanför en kunds trosor och smeker hennes könsorgan i någon minut utan att föra in något finger. Hon har inte på något sätt visat att hon vill det och stelnar till av rädsla.',K6.so,'Han genomförde en sexuell handling med en person som inte deltog frivilligt. Handlingen var inte jämförlig med samlag, och då är brottet sexuellt övergrepp.',[
 [K6.sof,'Att smeka någons könsorgan innanför kläderna är en sexuell handling och inte bara en beröring, och då tillämpas 2 §.'],
 [K6.vt,'Handlingen var med hänsyn till kränkningens allvar inte jämförlig med samlag.'],
 [K6.oso,'Kunden hade inte på något sätt visat att hon ville delta, och inget talar för att han trodde det.']],'BrB 6:2'),
te(2,'En man säger till en kvinna att han slår henne om hon inte tar på hans penis och onanerar åt honom. Hon gör det av rädsla.',K6.so,'Den som förmår en person som inte deltar frivilligt att företa en sexuell handling döms också. Deltagandet var en följd av hot om brottslig gärning, och handlingen var inte jämförlig med samlag.',[
 ['@v03-olaga-tvang','Tvånget gällde en sexuell handling, och då tillämpas 6 kap.'],
 [K6.sof,'Hon förmåddes att företa en sexuell handling. Det är mer än ett ofredande.'],
 [K6.vt,'Handlingen var med hänsyn till kränkningens allvar inte jämförlig med samlag.']],'BrB 6:2'),
te(3,'En man skriver till en kvinna att han skickar hennes nakenbilder till hennes arbetsgivare om hon inte klär av sig och onanerar framför kameran i ett videosamtal med honom. Hon gör det. De befinner sig på olika orter.',K6.so,'Deltagandet var en följd av hot om att lämna ett menligt meddelande, och då är det aldrig frivilligt. Han förmådde henne att företa en sexuell handling, och det krävs inte att de är på samma plats.',[
 ['Inget sexualbrott, eftersom han aldrig rörde henne','Bestämmelsen gäller också den som förmår någon att företa en sexuell handling, även på distans.'],
 ['@v03-olaga-tvang','Tvånget gällde en sexuell handling, och då tillämpas 6 kap. 2 §.'],
 ['@v03-olaga-integritetsintrang','Han spred inga bilder. Han använde hotet om spridning för att förmå henne till en sexuell handling.']],'BrB 6:2')]);
ny('v03-grovt-sexuellt-overgrepp',[
te(2,'Fyra män trycker upp en kvinna mot en vägg på en nattklubb. Medan två håller fast hennes armar turas alla fyra om att föra in händerna innanför hennes trosor och smeka hennes könsorgan utan att föra in något finger. Hon skriker och försöker komma loss.',K6.gso,'Fler än en förgrep sig på henne och deltog i övergreppet. Det ska enligt lagtexten särskilt beaktas vid bedömningen av om ett sexuellt övergrepp är grovt.',[
 [K6.so,'Att fyra personer förgrep sig på henne och deltog i övergreppet är en omständighet som lagen pekar ut för grovt brott.'],
 [K6.gsof,'Att smeka någons könsorgan innanför kläderna är en sexuell handling, och då tillämpas 2 § och inte 10 §.'],
 [K6.gvt,'Att med handen beröra någons könsorgan utan att föra in något har i praxis inte ansetts jämförligt med samlag (jfr NJA 2008 s. 482 II). Då tillämpas 2 § och inte 1 §.']],'BrB 6:2')]);
ny('v03-grov-valdtakt-mot-barn',[
te(2,'Två vuxna män genomför i tur och ordning vaginala samlag med en elvaårig flicka i en lägenhet. Den ene håller fast hennes armar medan den andre genomför samlaget.',K6.gvtb,'Fler än en förgrep sig på barnet, och våld användes. Båda omständigheterna ska enligt lagtexten särskilt beaktas vid bedömningen av om brottet är grovt.',[
 [K6.vtb,'Att två personer förgrep sig på barnet och att våld användes är omständigheter som lagen pekar ut för grovt brott.'],
 [K6.gvt,'När barnet är under femton år tillämpas bestämmelsen om våldtäkt mot barn.'],
 [K6.gsob,'Vaginala samlag är sådana handlingar som avses i 4 §.']],'BrB 6:4'),
te(2,'En man genomför under två år, vid ett stort antal tillfällen, vaginala och anala samlag med sin sambos dotter, från det att hon är fem år tills hon är sju. Han säger varje gång att han dödar hennes mamma om hon berättar.',K6.gvtb,'Barnets låga ålder, hoten om brottslig gärning och det upprepade utnyttjandet visar särskild hänsynslöshet och råhet.',[
 [K6.vtb,'Barnets mycket låga ålder och hoten är omständigheter som lagen pekar ut för grovt brott.'],
 ['@v03-grov-fridskrankning','Gärningarna är mycket allvarliga sexualbrott som bedöms för sig som grov våldtäkt mot barn.'],
 [K6.gsob,'Samlag är sådana handlingar som avses i 4 §.']],'BrB 6:4')]);
ny('v03-sexuellt-overgrepp-mot-barn',[
te(3,'En 40-årig man smeker sin 16-åriga styvdotters bröst och könsorgan innanför kläderna. Hon bor hos honom och står under hans fostran. Hon säger inte nej.',K6.sob,'Bestämmelsen gäller också barn som har fyllt femton men inte arton år och som står under gärningsmannens fostran. Handlingen var en annan sexuell handling än samlag.',[
 ['Inget brott, eftersom hon har fyllt femton år och inte sade nej','Mot ett barn under arton år som står under gärningsmannens fostran krävs inte att barnet är under femton år eller motsätter sig handlingen.'],
 [K6.sof,'Att smeka könsorgan innanför kläderna är en sexuell handling, och mot ett barn under gärningsmannens fostran tillämpas 6 §.'],
 [K6.vtb,'Handlingen var inte jämförlig med samlag.']],'BrB 6:6; BrB 6:4'),
te(1,'En 25-årig kvinna smeker en fjortonårig pojkes penis innanför byxorna. Hon vet hur gammal han är, och han har sagt att han vill.',K6.sob,'Mot ett barn under femton år saknar barnets vilja betydelse. Hon genomförde en annan sexuell handling än samlag.',[
 ['Inget brott, eftersom pojken ville','Ett barn under femton år kan inte samtycka till sexuella handlingar med en vuxen.'],
 [K6.sofb,'Att smeka ett barns könsorgan innanför kläderna är en sexuell handling, och då tillämpas 6 § och inte 10 §.'],
 [K6.so,'När barnet är under femton år tillämpas den särskilda bestämmelsen om barn.']],'BrB 6:6')]);
ny('v04-grovt-sexuellt-overgrepp-mot-barn',[
te(2,'En pappa och hans vän turas vid ett flertal tillfällen om att smeka pappans sexåriga dotters könsorgan innanför trosorna.',K6.gsob,'Gärningsmannen är närstående till barnet, fler än en förgrep sig på barnet och barnet var mycket ungt. Alla tre omständigheterna ska enligt lagtexten särskilt beaktas.',[
 [K6.sob,'Att pappan är närstående, att två personer förgrep sig på barnet och barnets låga ålder är omständigheter som lagen pekar ut för grovt brott.'],
 [K6.gsofb,'Att smeka ett barns könsorgan innanför kläderna är en sexuell handling, och då tillämpas 6 §.'],
 [K6.gvtb,'Handlingarna var inte jämförliga med samlag.']],'BrB 6:6')]);
ny('v15-family-samlag-med-avkomling',[
te(3,'En 60-årig man har ett vaginalt samlag med sin 22-åriga sondotter. Båda deltar helt frivilligt.',K6.sav,'Bestämmelsen gäller vaginalt samlag med eget barn eller dess avkomling, alltså också barnbarn.',[
 ['Inget brott, eftersom hon är hans barnbarn och inte hans barn','Lagtexten omfattar eget barn eller dess avkomling.'],
 [K6.ssy,'De är inte syskon.'],
 [K6.vt,'Båda deltog frivilligt.']],'BrB 6:7')]);
ny('v03-utnyttjande-av-barn-for-sexuell-posering',[
te(2,'En 35-årig man får en trettonårig flicka i grannskapet att posera naken i sexuellt utmanande ställningar medan han tittar på. Frågan gäller brottet enligt 6 kap.',K6.pos,'Han främjade och utnyttjade att ett barn under femton år medverkade i sexuell posering.',[
 [K6.sofb,'Sexuellt ofredande mot barn gäller bara i andra fall än de som avses tidigare i kapitlet. Posering har en egen bestämmelse i 8 §.'],
 [K6.sob,'Han genomförde ingen sexuell handling med barnet. Barnet poserade.'],
 [K6.bkop,'Barnet fick ingen ersättning för en sexuell handling.']],'BrB 6:8'),
te(3,'En man betalar för att se en direktsändning där en annan vuxen får en åttaårig pojke att stå naken och visa sitt könsorgan för kameran. Mannen tittar och skriver i chatten hur pojken ska stå.',K6.pos,'Också den som utnyttjar att barnet av någon annan försätts i en situation som innebär sexuell posering döms.',[
 ['Inget brott enligt 6 kap. för den som bara tittar','Bestämmelsen gäller också den som utnyttjar att någon annan försätter barnet i en situation som innebär sexuell posering.'],
 [K6.kop,'Köp av sexuell handling gäller bara i andra fall än de som avses tidigare i kapitlet.'],
 [K6.kon,'Han föreslog ingen träff med barnet.']],'BrB 6:8')]);
ny('v04-utnyttjande-av-barn-genom-kop-av-sexuell-handling',[
te(2,'En 30-årig man ger en 17-årig pojke ett par dyra skor mot att pojken låter honom utföra oralsex på honom. Mannen vet hur gammal pojken är. Ingenting tyder på att han utnyttjar någon särskild sårbarhet hos pojken.',K6.bkop,'Han förmådde ett barn under arton år att mot ersättning tåla en sexuell handling. Ersättningen behöver inte vara pengar.',[
 [K6.kop,'När den som förmås är under arton år tillämpas 9 § och inte 11 §.'],
 ['Inget brott, eftersom pojken har fyllt femton år och ingen betalning i pengar skedde','Bestämmelsen skyddar barn upp till arton år, och ersättningen kan vara annat än pengar.'],
 [K6.vtb,'Pojken har fyllt femton år, och inget av de särskilda förhållandena i 4 § andra stycket anges.']],'BrB 6:9'),
te(3,'En mans vän betalar 2 000 kronor till en 17-årig flicka för att hon ska ha samlag med mannen. Mannen vet om betalningen och flickans ålder och genomför samlaget. Ingenting tyder på att han utnyttjar någon särskild sårbarhet hos henne. Frågan gäller mannens brott.',K6.bkop,'Bestämmelsen gäller även om ersättningen har utlovats eller getts av någon annan.',[
 ['Inget brott för mannen, eftersom det var vännen som betalade','Enligt 9 § tredje stycket spelar det ingen roll att någon annan har gett ersättningen.'],
 [K6.kop,'Flickan är under arton år, och då tillämpas 9 §.'],
 [K6.kpl,'Mannen främjade eller utnyttjade inte ekonomiskt att hon hade sex mot ersättning. Han var den som genomförde den sexuella handlingen.']],'BrB 6:9')]);
ny('v03-sexuellt-ofredande',[
te(1,'En man ringer flera gånger till en vuxen kvinna som han inte känner och beskriver i detalj vilka sexuella handlingar han vill utföra med henne, trots att hon lägger på varje gång.',K6.sof,'Han ofredade henne genom ord på ett sätt som var ägnat att kränka hennes sexuella integritet.',[
 ['@ofredande','När kontakterna är ägnade att kränka den sexuella integriteten tillämpas 6 kap. 10 §.'],
 ['@v03-olaga-hot','Han hotade inte med någon brottslig gärning.'],
 ['@v03-forolampning','Uttalandena var ägnade att kränka hennes sexuella integritet, och det har en egen bestämmelse.']],'BrB 6:10'),
te(1,'En man skickar utan att ha blivit ombedd en bild på sin erigerade penis i ett meddelande till en vuxen kvinna som han inte känner.',K6.sof,'Han ofredade henne genom ett handlande som var ägnat att kränka hennes sexuella integritet.',[
 ['@v03-olaga-integritetsintrang','Bilden föreställer honom själv. Olaga integritetsintrång gäller spridning av bilder på någon annan.'],
 ['@ofredande','När handlandet är ägnat att kränka den sexuella integriteten tillämpas 6 kap. 10 §.'],
 ['Inget brott, eftersom han inte blottade sig på plats','Bestämmelsen gäller också den som annars genom ord eller handlande ofredar någon på ett sätt som är ägnat att kränka den sexuella integriteten.']],'BrB 6:10')]);
ny('v04-sexuellt-ofredande-mot-barn',[
te(1,'En vuxen man skriver i en chatt till en flicka som han vet är elva år och beskriver i detalj vilka sexuella handlingar han vill utföra med henne.',K6.sofb,'Den som genom ord ofredar ett barn under femton år på ett sätt som är ägnat att kränka barnets sexuella integritet döms för sexuellt ofredande mot barn.',[
 [K6.sof,'När den som ofredas är under femton år är brottet sexuellt ofredande mot barn.'],
 [K6.kon,'Han föreslog ingen träff.'],
 [K6.pos,'Han fick inte barnet att posera.']],'BrB 6:10'),
te(1,'En 50-årig man kysser en tolvårig flicka med tungan och smeker henne på insidan av låret utanpå byxorna.',K6.sofb,'Han berörde sexuellt ett barn under femton år.',[
 [K6.sob,'Beröringen utanpå kläderna var inte en sådan sexuell handling som avses i 6 §.'],
 ['@ofredande','Beröringen var sexuell och riktades mot ett barn under femton år, och då tillämpas 6 kap. 10 §.'],
 [K6.sof,'När barnet är under femton år är brottet sexuellt ofredande mot barn.']],'BrB 6:10'),
te(2,'En vuxen man får en tolvårig pojke att sitta kvar och titta på medan mannen onanerar framför honom.',K6.sofb,'Han ofredade ett barn under femton år genom ett handlande som var ägnat att kränka barnets sexuella integritet.',[
 [K6.sob,'Mannen genomförde ingen sexuell handling med barnet och förmådde inte barnet att företa någon.'],
 [K6.pos,'Det var mannen och inte barnet som visade upp sig.'],
 [K6.sof,'När barnet är under femton år är brottet sexuellt ofredande mot barn.']],'BrB 6:10')]);
ny('v04-grovt-sexuellt-ofredande-mot-barn',[
te(2,'Fyra vuxna män omringar en nioårig flicka i en simbassäng och turas om att hastigt ta på hennes bröst och stjärt utanpå baddräkten.',K6.gsofb,'Fler än en förgrep sig på barnet, och barnet var mycket ungt. Det ska enligt lagtexten särskilt beaktas vid bedömningen av om brottet är grovt.',[
 [K6.sofb,'Att fyra personer förgrep sig på barnet och barnets låga ålder är omständigheter som lagen pekar ut för grovt brott.'],
 [K6.gsob,'Beröringen utanpå baddräkten var inte en sådan sexuell handling som avses i 6 §.'],
 [K6.gsof,'När barnet är under femton år är brottet grovt sexuellt ofredande mot barn.']],'BrB 6:10')]);
ny('v04-kontakt-for-att-traffa-ett-barn-i-sexuellt-syfte',[
te(2,'En 28-årig man skriver till en flicka som han vet är fjorton år: ”Ska vi ses bakom idrottshallen på lördag?” Hans syfte är att få henne att klä av sig och posera sexuellt för honom där, men det skriver han inte. Hon svarar aldrig.',K6.kon,'Det räcker att han föreslog en träff i syfte att begå en gärning enligt 8 §. Barnet behöver inte ha svarat.',[
 ['Inget brott, eftersom hon aldrig svarade och ingen träff bestämdes','Redan den som föreslår en träff i sådant syfte döms.'],
 ['Försök till utnyttjande av barn för sexuell posering','Han hade inte påbörjat något sådant brott. Förslaget om en träff i det syftet har en egen bestämmelse.'],
 [K6.sofb,'Han skrev inget med sexuell innebörd. Det straffbara är förslaget om en träff i sexuellt syfte, som har en egen bestämmelse i 10 a §.']],'BrB 6:10 a'),
te(2,'En man kommer i en chatt överens med en tolvårig pojke om att de ska ses i en park på fredag. Mannens syfte är att där ta på pojkens könsorgan. Polisen griper mannen innan han har lämnat sin bostad.',K6.kon,'Han stämde träff med ett barn under femton år i syfte att begå en gärning enligt 6 §. Brottet är fullbordat när träffen är avtalad.',[
 ['Inget brott, eftersom han aldrig åkte till parken','Det krävs inte att han har vidtagit någon åtgärd för att träffen ska bli av. Det räcker att träff har stämts i sexuellt syfte.'],
 ['Försök till sexuellt övergrepp mot barn','Han hade inte påbörjat något övergrepp. Att stämma träff i det syftet har en egen bestämmelse.'],
 [K6.sofb,'Han har ännu inte berört eller ofredat barnet.']],'BrB 6:10 a')]);
ny('v03-kop-av-sexuell-tjanst',[
te(3,'Några vänner betalar 2 000 kronor till en vuxen kvinna för att hon ska ha samlag med deras kamrat på hans födelsedag. Kamraten vet om betalningen och genomför samlaget. Frågan gäller kamratens brott.',K6.kop,'Bestämmelsen gäller även om ersättningen har utlovats eller getts av någon annan.',[
 ['Inget brott för kamraten, eftersom han inte betalade själv','Enligt 11 § andra stycket spelar det ingen roll att någon annan har gett ersättningen.'],
 [K6.kpl,'Kamraten främjade eller utnyttjade inte ekonomiskt att kvinnan hade sex mot ersättning. Han var den som deltog i den sexuella handlingen.'],
 [K6.bkop,'Kvinnan är vuxen.']],'BrB 6:11'),
te(2,'En man ger en vuxen kvinna två gram kokain mot att hon utför oralsex på honom.',K6.kop,'Han förmådde henne att mot ersättning företa en sexuell handling. Ersättningen behöver inte vara pengar.',[
 ['Inget sexköp, eftersom inga pengar betalades','Ersättningen kan bestå av annat än pengar, till exempel narkotika.'],
 [K6.vt,'Inget talar för att hon inte deltog frivilligt.'],
 [K6.kpl,'Han deltog själv i den sexuella handlingen. Koppleri gäller den som främjar eller ekonomiskt utnyttjar andras sexköp.']],'BrB 6:11')]);
ny('v03-koppleri',[
te(2,'En man tar varje vecka hälften av det som hans vuxna flickvän tjänar på att ha samlag mot betalning. Han lever på pengarna och bidrar inte med något i gengäld.',K6.kpl,'Han utnyttjade på ett otillbörligt sätt ekonomiskt att en person hade sexuella handlingar mot ersättning.',[
 [K6.kop,'Han köpte inga sexuella handlingar själv. Han tjänade på att andra gjorde det.'],
 ['@v03-manniskohandel','Inget tvång, vilseledande eller utnyttjande av utsatt belägenhet anges.'],
 ['@v03-ocker','Brottet att ekonomiskt utnyttja någon annans sex mot ersättning har en egen bestämmelse i 6 kap. 12 §.']],'BrB 6:12'),
te(1,'En kvinna driver en webbplats där hon mot avgift publicerar annonser med priser och telefonnummer för vuxna som säljer sexuella tjänster, och hon bokar in köpare åt dem.',K6.kpl,'Hon främjade att personer mot ersättning företog sexuella handlingar.',[
 [K6.kop,'Hon köpte inga sexuella handlingar. Hon gjorde det lättare för andra att göra det.'],
 ['Inget brott, eftersom de som annonserade gjorde det frivilligt','Koppleri kräver inte tvång. Det räcker att verksamheten främjas.'],
 [K6.gkpl,'Inget i frågan talar för större omfattning, betydande vinning eller hänsynslöst utnyttjande.']],'BrB 6:12')]);
ny('v03-grovt-koppleri',[
te(2,'En man driver under tre år sex lägenheter där ett trettiotal vuxna kvinnor tar emot sexköpare. Han annonserar, bokar köpare och tar hälften av intäkterna, sammanlagt omkring tolv miljoner kronor.',K6.gkpl,'Verksamheten bedrevs i större omfattning och medförde betydande vinning. Det ska enligt lagtexten särskilt beaktas vid bedömningen av om brottet är grovt.',[
 [K6.kpl,'Den stora omfattningen och den betydande vinningen är omständigheter som lagen pekar ut för grovt brott.'],
 ['@v03-manniskohandel','Inget tvång, vilseledande eller utnyttjande av utsatt belägenhet anges.'],
 [K6.kop,'Han köpte inga sexuella handlingar själv.']],'BrB 6:12')]);

// ---------- Fler typexempel, 9 kap. Egna exempel där varje rekvisit står uttryckligen i frågan. ----------
ny('bedrageri',[
te(1,'En man har sålt sin cykel för 25 000 kronor. Han anmäler sedan till sitt försäkringsbolag att cykeln har försvunnit ur hans låsta förråd och får ut 22 000 kronor i ersättning.',K9.bed,'Han vilseledde försäkringsbolaget att betala ut ersättning, vilket innebar vinning för honom och skada för bolaget.',[
 [K9.orf,'Oredligt förfarande gäller bara när bedrägeri inte är tillämpligt, till exempel när vinning saknas. Här fick han ut pengar.'],
 ['@v03-osant-intygande','Frågan gäller att han lurade till sig pengar. Det är ett förmögenhetsbrott.'],
 [K9.gbed,'Inget talar för att brottet är grovt. Värdet är inte betydande och ingen falsk handling användes.']],'BrB 9:1'),
te(1,'På en dejtingsajt utger sig en kvinna för att vara läkare utomlands. Hon skriver till en man att hon behöver 60 000 kronor till en avgift för att kunna resa till honom och lovar att betala tillbaka. Inget av det är sant. Mannen för över pengarna.',K9.bed,'Hon vilseledde mannen att föra över pengar, vilket innebar vinning för henne och skada för honom.',[
 [K9.utp,'Hon använde inget tvång. Hon lurade honom.'],
 [K9.ock,'Ocker gäller den som vid ett avtal utnyttjar någons trångmål, oförstånd, lättsinne eller beroendeställning. Här förmåddes mannen att betala genom lögner.'],
 ['@v03-olovlig-identitetsanvandning','Hon använde inte en verklig persons identitetsuppgifter. Frågan gäller att hon lurade till sig pengar.']],'BrB 9:1')]);
ny('ringa-bedrageri',[
te(1,'En man åker tåg mellan två städer utan biljett och gömmer sig på toaletten när konduktören kommer. Biljetten kostar 180 kronor.',K9.rbed,'Den som utan att göra rätt för sig tillgodogör sig transport som tillhandahålls under förutsättning av kontant betalning döms för ringa bedrägeri, oavsett om någon vilseleds.',[
 ['Inget brott, bara en kontrollavgift','Gärningen är straffbar enligt 9 kap. 2 § andra stycket.'],
 [K9.bed,'Värdet är ringa, och då tillämpas 9 kap. 2 § andra stycket.'],
 ['@v03-egenmaktigt-forfarande','Att åka utan att betala har en egen bestämmelse i 9 kap. 2 § andra stycket.']],'BrB 9:2'),
te(1,'En kvinna smiter förbi biljettkontrollen i trängseln vid entrén till en konsert och ser hela konserten utan biljett. Biljetten kostar 450 kronor.',K9.rbed,'Hon tillgodogjorde sig tillträde till en föreställning utan att göra rätt för sig. Det är ringa bedrägeri oavsett om hon vilseledde någon.',[
 ['@olaga-intrang','Det hon gjorde var att se föreställningen utan att betala, och det har en egen bestämmelse.'],
 ['Inget brott, eftersom hon inte lurade någon','Enligt 9 kap. 2 § andra stycket krävs inget vilseledande.'],
 [K9.bed,'Värdet är ringa.']],'BrB 9:2'),
te(2,'En man flyttar i en butik prislappen från en vara för 99 kronor till en vara som kostar 400 kronor. Han går till kassan, där kassören tar betalt 99 kronor för den dyrare varan.',K9.rbed,'Han vilseledde kassören att lämna ut varan för ett för lågt pris. Skadan är liten, och brottet är därför ringa.',[
 ['@ringa-stold','Varan lämnades ut av kassören, som hade blivit vilseledd. Det är bedrägeri och inte ett olovligt tagande.'],
 [K9.bed,'Skadan är omkring 300 kronor, och då är brottet ringa.'],
 ['@v03-urkundsforfalskning','Frågan gäller att han lurade kassören. Att flytta en prislapp bedöms här som medlet för bedrägeriet.']],'BrB 9:2')]);
ny('grovt-bedrageri',[
te(2,'En man säljer en fastighet som han inte äger. Han visar köparen en förfalskad lagfartshandling och en förfalskad fullmakt och får 3,2 miljoner kronor inbetalda till sitt konto.',K9.gbed,'Han använde falska urkunder, och gärningen avsåg betydande värde. Båda omständigheterna ska enligt lagtexten särskilt beaktas.',[
 [K9.bed,'De falska urkunderna och det betydande värdet är omständigheter som lagen pekar ut för grovt brott.'],
 ['Bara urkundsförfalskning','Förfalskningen är ett brott för sig. Frågan gäller att han lurade till sig pengarna.'],
 [K9.gfb,'Han riktade inga betalningsuppmaningar till en vidare krets.']],'BrB 9:3'),
te(2,'Under ett år lägger en man ut omkring 400 annonser om varor som han inte har. 380 köpare betalar i förskott, sammanlagt 1,1 miljoner kronor, och får ingenting.',K9.gbed,'Gärningarna ingick i en brottslighet som utövades systematiskt och avsåg sammanlagt betydande värde.',[
 [K9.bed,'Att brottsligheten utövades systematiskt och avsåg betydande värde är omständigheter som lagen pekar ut för grovt brott.'],
 [K9.gfb,'Köparna svarade på annonser. Han skickade inga betalningsuppmaningar till en vidare krets.'],
 [K9.svi,'Svindleri gäller vilseledande uppgifter som sprids för att påverka priset på egendom.']],'BrB 9:3')]);
ny('v04-grovt-fordringsbedrageri',[
te(3,'En man skickar sms till 50 000 mobilnummer. I meddelandet står att mottagaren har en obetald avgift på 39 kronor för ett paket och ska betala via en länk. Något paket finns inte. Banken stänger hans konto innan någon hinner betala.',K9.gfb,'Han riktade betalningsuppmaningar till en vidare krets i syfte att vilseleda, och förfarandet avsåg sammanlagt betydande värde. Det krävs inte att någon har betalat.',[
 ['Försök till bedrägeri','Brottet är fullbordat redan när betalningsuppmaningarna har riktats till en vidare krets i vilseledande syfte.'],
 [K9.rbed,'Varje belopp är litet, men det är förfarandet som helhet som ska ha avsett betydande värde.'],
 [K9.obb,'Han använde inget betalningsverktyg. Han skickade betalningsuppmaningar.']],'BrB 9:3 a')]);
ny('v05-olovlig-befattning-med-betalningsverktyg',[
te(2,'En butiksanställd fotograferar i smyg en kunds kontokort i kassan, med kortnummer, giltighetstid och säkerhetskod, för att senare kunna handla med uppgifterna. Han grips innan han har använt dem.',K9.obb,'Han införskaffade olovligen ett betalningsverktyg. Med betalningsverktyg avses också skyddade uppgifter som gör det möjligt att överföra pengar.',[
 ['Försök till bedrägeri','Han hade inte börjat lura någon. Redan att olovligen införskaffa kortuppgifterna är ett fullbordat brott.'],
 ['@v03-dataintrang','Han tog sig inte in i något system. Han fotograferade kortet.'],
 ['Inget brott, eftersom han aldrig använde uppgifterna','Redan det olovliga införskaffandet är straffbart enligt 9 kap. 3 c § första stycket 1.']],'BrB 9:3 c'),
te(2,'En man tar emot tre falska kontokort av en bekant och förvarar dem hemma åt honom. Han vet att korten är falska och att de ska användas för uttag.',K9.obb,'Han tog befattning med falska betalningsverktyg.',[
 [K9.hal,'Korten är inte egendom som har frånhänts någon genom brott. De är falska betalningsverktyg.'],
 ['Inget brott, eftersom han inte tillverkade eller använde korten','Också den som på annat sätt tar befattning med ett falskt betalningsverktyg döms.'],
 [K9.bed,'Han har inte lurat någon. Han förvarade de falska korten.']],'BrB 9:3 c')]);
ny('v04-foretagskapning',[
te(2,'En man beställer varor för 300 000 kronor på kredit i ett känt byggföretags namn. Företaget är ett aktiebolag. Han uppger att han är företagets inköpschef och låter leverera varorna till sin egen adress. Byggföretaget får fakturorna och sedan kravbrev. Frågan gäller brottet mot byggföretaget.',K9.fkp,'Han använde olovligen en juridisk persons identitetsuppgifter genom att utge sig för att företräda den, i syfte att bereda sig vinning, och det gav upphov till olägenhet för företaget.',[
 ['@v03-olovlig-identitetsanvandning','Olovlig identitetsanvändning gäller en annan persons identitet. När det är en juridisk person tillämpas 9 kap. 3 d §.'],
 [K9.orf,'Att utge sig för att företräda en juridisk person i vinningssyfte har en egen bestämmelse.'],
 ['@v03-fortal','Han lämnade ingen nedsättande uppgift om företaget.']],'BrB 9:3 d')]);
ny('v03-utpressning',[
te(2,'En anställd säger till sin chef att han kommer att anmäla chefens svarta löner till Skatteverket och polisen om han inte får 100 000 kronor. Han har ingen fordran på chefen. Chefen betalar.',K9.utp,'Hot att ange någon för brott är olaga tvång när tvånget är otillbörligt. Här användes hotet för att få pengar som han inte hade rätt till, vilket innebar vinning för honom och skada för chefen.',[
 ['@v03-olaga-tvang','Tvånget ledde till vinning för honom och skada för chefen, och då är det utpressning.'],
 ['Inget brott, eftersom det är lagligt att anmäla brott','Det är lagligt att anmäla, men att kräva pengar för att låta bli är otillbörligt tvång.'],
 [K9.bed,'Han lurade inte chefen. Han tvingade honom.']],'BrB 9:4; BrB 4:4'),
te(1,'En man skickar ett meddelande till en bekant: ”Betala 20 000 kronor till mig inom en vecka, annars slår jag sönder din bil och ditt hus.” Den bekante är inte skyldig honom något men betalar av rädsla.',K9.utp,'Han förmådde den bekante genom hot om brottslig gärning att betala, vilket innebar vinning för honom och skada för den bekante.',[
 ['@v03-olaga-hot','Hotet användes för att tvinga fram en betalning, och det lyckades.'],
 ['@ran','Rån kräver våld mot person eller hot som innebär eller framstår som trängande fara. Här gällde hotet egendom och låg en vecka fram i tiden.'],
 ['@v03-olaga-tvang','Tvånget ledde till vinning och skada, och då är det utpressning.']],'BrB 9:4')]);
ny('v03-grov-utpressning',[
te(2,'Tre män i västar med ett kriminellt nätverks namn söker upp en företagare. De visar en film på hans barn utanför skolan och säger: ”Du vet vilka vi är. 500 000 kronor på fredag, annars händer det dem något.” Han betalar.',K9.gutp,'Hotet förstärktes påtagligt genom anspelning på ett våldskapital och var av allvarligt slag. Det ska enligt lagtexten särskilt beaktas.',[
 [K9.utp,'Anspelningen på ett våldskapital och hotet mot barnen är omständigheter som lagen pekar ut för grovt brott.'],
 ['@v03-grovt-olaga-hot','Hotet användes för att tvinga fram en betalning, och det lyckades.'],
 ['@v03-manniskorov','Barnen fördes aldrig bort.']],'BrB 9:4')]);
ny('v03-ocker',[
te(2,'En man besöker en 85-årig granne som har blivit glömsk och inte längre förstår vad saker är värda. Han vet det och köper en tavla av henne för 500 kronor. Tavlan är värd 15 000 kronor, vilket han också vet.',K9.ock,'Han utnyttjade vid ett avtal hennes oförstånd till att bereda sig en förmån som stod i uppenbart missförhållande till motprestationen.',[
 [K9.bed,'Han lämnade ingen osann uppgift. Han utnyttjade att hon inte förstod värdet.'],
 ['@stold','Hon lämnade själv ifrån sig tavlan genom ett avtal.'],
 [K9.orf,'När någons oförstånd utnyttjas vid ett avtal för en oskälig förmån tillämpas bestämmelsen om ocker.']],'BrB 9:5')]);
ny('v04-grovt-ocker',[
te(2,'En man vet att en 85-årig kvinna har en demenssjukdom och inte förstår vad hennes hus är värt. Han får henne att skriva under ett köpekontrakt där han köper huset, som är värt fyra miljoner kronor, för 100 000 kronor.',K9.gock,'Han utnyttjade hennes oförstånd, förmånen stod i uppenbart missförhållande till motprestationen, och gärningen avsåg betydande värde och var av särskilt hänsynslös art.',[
 [K9.ock,'Det betydande värdet och det hänsynslösa utnyttjandet är omständigheter som lagen pekar ut för grovt brott.'],
 [K9.gbed,'Han lämnade ingen osann uppgift. Han utnyttjade att hon inte förstod värdet.'],
 [K9.gutp,'Han använde inget tvång.']],'BrB 9:5')]);
ny('v03-haleri',[
te(3,'En man tar över ett skuldebrev på 200 000 kronor från en bekant. Han vet att den bekante har tvingat fram skuldebrevet genom att säga att gäldenärens familj annars skulle skadas. Mannen kräver sedan gäldenären på betalning.',K9.hal,'Den som genom krav hävdar en fordran som har kommit till genom brott döms för häleri enligt 9 kap. 6 § första stycket 3.',[
 [K9.utp,'Det var den bekante som tvingade fram skuldebrevet. Mannen hävdade fordran i efterhand.'],
 [K9.okp,'Ockerpantning gäller den som tar emot en falsk eller oriktig handling som påtryckningsmedel vid krav.'],
 ['Inget brott, eftersom han bara kräver in en skuld','Fordran har kommit till genom brott, och den som vet det och ändå kräver betalt döms för häleri.']],'BrB 9:6'),
te(1,'En man vet att en bekant natten innan har tagit en bil från en bilfirma utan lov för att behålla den. Han hjälper den bekante genom att byta registreringsskyltar på bilen och gömma den i sin lada, så att den bekante ska kunna sälja den senare. Frågan gäller hans befattning med bilen.',K9.hal,'Han tog befattning med något som var frånhänt annan genom brott, på ett sätt som var ägnat att försvåra ett återställande.',[
 [K9.hfs,'Han visste att bilen kom från ett brott, och värdet är inte ringa.'],
 ['Medhjälp till det brott som den bekante begick','Det brottet var redan avslutat. Den som i efterhand tar befattning med godset döms för häleri.'],
 ['@v03-skyddande-av-brottsling','Han gömde godset, inte gärningsmannen.']],'BrB 9:6'),
te(2,'En kvinna tar emot tre nya mobiltelefoner i obrutna kartonger av sin bror. Han berättar att han natten innan har brutit upp dörren till en elektronikbutik och tagit dem där. Hon lägger ut telefonerna till försäljning på nätet och säljer två av dem.',K9.hal,'Hon tar befattning med något som hon vet är frånhänt annan genom brott, på ett sätt som är ägnat att försvåra ett återställande. Det är häleri enligt 9 kap. 6 § första stycket 1.',[
 [K9.hfs,'Hon vet att telefonerna kommer från ett inbrott, och tre nya telefoner som säljs vidare är inget ringa fall.'],
 ['Medhjälp till det brott som brodern begick','Inbrottet var redan avslutat när hon fick telefonerna. Den som i efterhand tar befattning med godset döms för häleri.'],
 ['Inget brott, eftersom hon inte själv deltog i inbrottet','Också den som i efterhand tar befattning med stulet gods på ett sätt som försvårar ett återställande begår brott.']],'BrB 9:6')]);
ny('v03-grovt-haleri',[
te(2,'En man driver en verkstad. Under två år tar han emot ett sextiotal bilar som han vet har tagits från sina ägare genom brott, plockar isär dem och säljer delarna. Bilarna är tillsammans värda omkring 15 miljoner kronor.',K9.ghal,'Gärningen avsåg betydande värde och ingick som ett led i en brottslighet som utövades systematiskt.',[
 [K9.hal,'Det betydande värdet och att verksamheten utövades systematiskt är omständigheter som lagen pekar ut för grovt brott.'],
 [K9.guhl,'Inget sägs om att bilarna eller delarna skulle föras ut ur landet.'],
 [K9.hfs,'Han visste att bilarna kom från brott, och värdet är mycket stort.']],'BrB 9:6')]);
ny('v04-utforselhaleri',[
te(2,'En man lastar en container i en hamn med åtta cyklar och två utombordsmotorer. Han har köpt dem mycket billigt och utan kvitton av okända säljare på parkeringsplatser, och det kan skäligen antas att de kommer från brott. Han har bokat frakt av containern till ett annat land.',K9.uhl,'Han tog befattning med något som skäligen kan antas vara frånhänt annan genom brott, på ett sätt som var ägnat att försvåra ett återställande, i syfte att föra det ut ur landet.',[
 [K9.hfs,'När syftet är att föra godset ut ur landet tillämpas 6 a §, och inget talar för att brottet är ringa.'],
 ['@v09-smuggling','Frågan gäller befattningen med gods som kan antas komma från brott, inte tullbestämmelserna.'],
 ['Inget brott, eftersom det inte är bevisat att han visste att sakerna kom från brott','För utförselhäleri räcker det att godset skäligen kan antas vara frånhänt annan genom brott.']],'BrB 9:6 a')]);
ny('v03-haleriforseelse',[
te(1,'En man köper för 50 kronor en keps som är värd 300 kronor. Han vet att säljaren just har tagit den i en butik utan att betala.',K9.hfs,'Han tog befattning med något som var frånhänt annan genom brott. Värdet är så lågt att brottet är ringa, och då döms för häleriförseelse.',[
 [K9.hal,'Värdet är mycket lågt, och brottet är därför ringa.'],
 ['@ringa-stold','Det var säljaren som tog kepsen. Mannen köpte den efteråt.'],
 ['Inget brott, eftersom värdet är så lågt','Också ringa fall är straffbara, som häleriförseelse.']],'BrB 9:7')]);
ny('v05-oredligt-forfarande',[
te(2,'En man vill hämnas på en tidigare affärspartner. Han ringer och utger sig för att vara en stor kund som vill ha ett möte nästa dag i en stad 40 mil bort. Partnern reser dit, får betala resa och hotell och missar ett viktigt möte hemma. Mannen tjänar ingenting på det.',K9.orf,'Han förmådde partnern genom vilseledande till en handling som skadade honom. Eftersom gärningen inte innebar någon vinning för mannen är det oredligt förfarande och inte bedrägeri.',[
 [K9.bed,'Bedrägeri kräver att gärningen innebär vinning för gärningsmannen. Det gjorde den inte här.'],
 ['@ofredande','Partnern led ekonomisk skada genom ett vilseledande, och det har en egen bestämmelse i 9 kap. 8 §.'],
 ['@v03-olovlig-identitetsanvandning','Han använde inte en verklig persons identitetsuppgifter.']],'BrB 9:8')]);

// ---------- Fler typexempel, 3, 12 och 17 kap. Egna exempel där varje rekvisit står uttryckligen i frågan. ----------
const M={vm:'@valdsamt-motstand',vht:'@vald-hot-tjansteman',gvht:'@grovt-vald-hot-tjansteman',amt:'@v05-angrepp-mot-tjansteman',ftj:'@forolampning-tjansteman',skb:'@v03-skyddande-av-brottsling',rym:'@v04-rymning',fly:'@v03-framjande-av-flykt',omb:'@v15-cover-overtradelse-av-myndighets-bud',hif:'@v15-cover-hindrande-av-forrattning',fas:'@v03-foregivande-av-allman-stallning',
 skg:'@skadegorelse',rskg:'@ringa-skadegorelse',gskg:'@grov-skadegorelse',ave:'@v03-averkan',tov:'@v03-tagande-av-olovlig-vag',
 fff:'@v03-framkallande-av-fara-for-annan',vks:'@v03-vallande-till-kroppsskada-eller-sjukdom',vad:'@v03-vallande-till-annans-dod'};
ny('valdsamt-motstand',[
te(1,'Två poliser ska hämta en man till förhör och tar tag i hans armar. Han kastar sig ner på marken, sprattlar och sliter i armarna för att komma loss. Han slår eller sparkar inte mot poliserna.',M.vm,'Han satte sig till motvärn för att hindra poliserna i deras myndighetsutövning, utan att angripa dem.',[
 [M.vht,'Våld mot tjänsteman kräver att tjänstemannen angrips. Han försökte bara komma loss.'],
 [M.hif,'Hindrande av förrättning gäller den som vägrar en förrättningsman inträde.'],
 ['Inget brott, eftersom han inte angrep poliserna','Också den som sätter sig till motvärn utan att angripa tjänstemannen döms, för våldsamt motstånd.']],'BrB 17:4'),
te(1,'Två kriminalvårdare ska flytta en intagen till en annan cell. Han griper tag i sängramen med båda händerna, spjärnar emot och rycker sig gång på gång ur deras grepp, utan att slå mot dem.',M.vm,'Han försökte genom motvärn hindra kriminalvårdarna i deras myndighetsutövning.',[
 [M.vht,'Han angrep inte kriminalvårdarna. Han gjorde motstånd mot att bli flyttad.'],
 [M.rym,'Han försökte inte ta sig ut från anstalten.'],
 [M.omb,'Överträdelse av myndighets bud gäller egendom som är föremål för en myndighets åtgärd, anslag och förseglingar.']],'BrB 17:4')]);
ny('forolampning-tjansteman',[
te(1,'En kronofogde genomför en utmätning hemma hos en man. Under förrättningen kallar mannen honom gång på gång ”din feta parasit” och ”värdelösa snyltare”.',M.ftj,'Han riktade nedsättande uttalanden mot en tjänsteman vid hans myndighetsutövning, och uttalandena var ägnade att kränka tjänstemannens självkänsla eller värdighet.',[
 ['@v03-forolampning','När uttalandena riktas mot en tjänsteman vid myndighetsutövningen tillämpas den särskilda bestämmelsen i 17 kap. 3 §.'],
 [M.vht,'Han använde varken våld eller hot om brottslig gärning.'],
 [M.hif,'Han vägrade inte kronofogden inträde.']],'BrB 17:3'),
te(2,'En man har fått avslag på en ansökan om bygglov. Veckan därpå möter han handläggaren i en mataffär och skriker inför andra kunder att hon är en korrupt idiot som borde skämmas, på grund av beslutet.',M.ftj,'Bestämmelsen gäller också den som riktar nedsättande uttalanden mot en tjänsteman för att hämnas för en åtgärd vid myndighetsutövningen, även utanför tjänsten.',[
 ['@v03-forolampning','Uttalandena riktades mot tjänstemannen för att hämnas för ett beslut, och då tillämpas 17 kap. 3 §.'],
 [M.amt,'Angrepp mot tjänsteman gäller bara i andra fall än de som avses i 1 och 3 §§. Nedsättande uttalanden faller under 3 §.'],
 ['Inget brott enligt 17 kap., eftersom hon inte var i tjänst','Det räcker att angreppet sker för att hämnas för en åtgärd vid myndighetsutövningen.']],'BrB 17:3')]);
ny('grovt-vald-hot-tjansteman',[
te(2,'En polis ska gripa en man. Mannen riktar en laddad pistol mot polisens huvud och säger att han skjuter om polisen kommer närmare.',M.gvht,'Hotet förstärktes påtagligt med hjälp av vapen. Det ska enligt lagtexten särskilt beaktas vid bedömningen av om brottet är grovt.',[
 [M.vht,'Att hotet påtagligt förstärktes med ett laddat vapen riktat mot polisens huvud är en omständighet som lagen pekar ut för grovt brott.'],
 ['@v03-grovt-olaga-hot','När hotet riktas mot en tjänsteman vid myndighetsutövningen tillämpas 17 kap. 1 §.'],
 [M.vm,'Han gjorde inte bara motstånd. Han angrep polisen med ett hot.']],'BrB 17:1')]);
ny('v05-angrepp-mot-tjansteman',[
te(2,'En socialsekreterare har beslutat att omhänderta en mans barn. För att hämnas repar mannen lacken på en bil som tillhör socialsekreterarens make.',M.amt,'Han angrep tjänstemannens närstående genom en brottslig gärning för att hämnas för en åtgärd vid myndighetsutövningen.',[
 ['Bara skadegörelse','Skadegörelsen begicks mot tjänstemannens närstående för att hämnas för ett beslut, och då döms för angrepp mot tjänsteman.'],
 [M.vht,'Han använde inte våld eller hot om brottslig gärning mot tjänstemannen.'],
 ['@v03-overgrepp-i-rattssak','Övergrepp i rättssak gäller angrepp på grund av en anmälan, talan eller utsaga, inte på grund av en tjänstemans beslut.']],'BrB 17:2'),
te(3,'En man greps för tio år sedan av en polis som nu är pensionerad. För att hämnas gripandet krossar mannen alla fönster på den pensionerade polisens sommarstuga.',M.amt,'Bestämmelsen gäller också den som genom en brottslig gärning angriper en tjänsteman som tidigare har utövat myndighet, för vad han gjorde vid myndighetsutövningen.',[
 ['Bara skadegörelse, eftersom polisen har gått i pension','Enligt 17 kap. 2 § andra stycket skyddas också den som tidigare har utövat myndighet.'],
 [M.vht,'Han använde inte våld eller hot om brottslig gärning mot polisen.'],
 [M.ftj,'Han riktade inga uttalanden mot polisen. Han förstörde hans egendom.']],'BrB 17:2')]);
ny('v03-skyddande-av-brottsling',[
te(1,'En man får veta att en vän har slagit ner en person utanför en krog. Han tar vännens blodiga jacka och bränner den och raderar filmen från sin övervakningskamera, som visar händelsen.',M.skb,'Han undanröjde bevis och motverkade därigenom att brottet upptäcktes och att vännen lagfördes.',[
 ['Medhjälp till det brott som vännen begick','Brottet var redan avslutat. Den som i efterhand undanröjer bevis döms för skyddande av brottsling.'],
 ['@v03-overgrepp-i-rattssak','Han angrep ingen på grund av en anmälan eller ett vittnesmål.'],
 ['@skadegorelse','Jackan förstördes för att undanröja bevis, och det har en egen bestämmelse.']],'BrB 17:11'),
te(1,'En man vet att en vän just har ryckt en väska från en äldre kvinna och slagit omkull henne. Han kör vännen till flygplatsen och köper en biljett utomlands åt honom för att han ska slippa polisen.',M.skb,'Han hjälpte den som hade begått brott att komma undan.',[
 [M.fly,'Främjande av rymning eller flykt gäller den som är frihetsberövad. Vännen hade inte gripits.'],
 ['@v03-haleri','Han tog ingen befattning med väskan eller det som fanns i den.'],
 ['Medhjälp till det brott som vännen begick','Brottet var redan avslutat när han hjälpte till.']],'BrB 17:11'),
te(3,'En man låter en bekant bo i hans sommarstuga. Den bekante, som samma dag har knivskurit en annan man, har blod på kläderna, vill ”ligga lågt ett tag” och ber honom att inte berätta för någon var han är. Samma kväll visas en efterlysning med den bekantes bild i tv, och mannen ser den. Han tänker inte närmare på saken och låter den bekante bo kvar.',M.skb,'Den som döljer någon som har begått brott döms för skyddande av brottsling, till böter, också när han inte insåg men hade skälig anledning att anta att den andre var brottslig.',[
 ['Inget brott, eftersom han inte insåg att den bekante hade begått brott','Enligt 17 kap. 11 § fjärde stycket räcker det att han hade skälig anledning att anta det.'],
 [M.fly,'Den bekante var inte frihetsberövad och hade inte avvikit från något frihetsberövande.'],
 ['@v03-haleriforseelse','Han tog inte emot någon egendom.']],'BrB 17:11')]);
ny('v04-rymning',[
te(2,'En intagen får under bevakning av två kriminalvårdare lämna anstalten för att gå på en begravning. På kyrkogården springer han ifrån dem och håller sig undan i en vecka.',M.rym,'Han rymde från dem under vars uppsikt han stod med anledning av frihetsberövandet. Det krävs inte att han tar sig ut ur själva anstalten.',[
 ['Inget brott, eftersom han inte rymde från själva anstalten','Bestämmelsen gäller också den som rymmer från någon under vars uppsikt han står.'],
 [M.vm,'Han gjorde inget motstånd mot kriminalvårdarna. Han sprang ifrån dem.'],
 [M.fly,'Främjande av rymning eller flykt gäller den som hjälper någon annan.']],'BrB 17:12'),
te(2,'En 17-åring avtjänar sluten ungdomsvård på ett särskilt ungdomshem. En kväll klättrar han ut genom ett fönster och håller sig borta i tio dagar.',M.rym,'Bestämmelsen gäller också den som är intagen i ett särskilt ungdomshem för sluten ungdomsvård.',[
 ['Inget brott, eftersom bara vuxna intagna kan dömas','Den som är intagen i ett särskilt ungdomshem enligt lagen om verkställighet av sluten ungdomsvård omfattas uttryckligen.'],
 [M.omb,'Överträdelse av myndighets bud gäller egendom, anslag och förseglingar.'],
 ['@v04-grov-rymning','Inget talar för noggrann planering, organisation eller att gärningen var särskilt hänsynslös eller farlig.']],'BrB 17:12')]);
ny('v03-framjande-av-flykt',[
te(1,'En man har just gripits och sitter i baksätet på en polisbil. När poliserna tittar åt ett annat håll öppnar hans vän bildörren, så att den gripne kan springa därifrån.',M.fly,'Den gripne var med laga rätt berövad friheten, och vännen hjälpte honom att komma lös.',[
 [M.skb,'Den som hjälper en frihetsberövad person att komma lös döms enligt den särskilda bestämmelsen i 17 kap. 12 a §.'],
 [M.vm,'Vännen satte sig inte till motvärn mot poliserna.'],
 [M.rym,'Rymning är den frihetsberövades eget brott och gäller bara dem som räknas upp i 12 §. Frågan gäller vännen.']],'BrB 17:12 a'),
te(2,'En intagen har avvikit från en anstalt. En bekant som vet om det hämtar honom i sin bil och kör honom till en stuga i ett annat län, där han kan hålla sig undan.',M.fly,'Efter att en frihetsberövad person hade avvikit främjade den bekante hans flykt genom en åtgärd som liknar att dölja honom.',[
 [M.skb,'När den som får hjälp har avvikit från ett frihetsberövande tillämpas 17 kap. 12 a §.'],
 [M.rym,'Rymningen är den intagnes brott. Frågan gäller den bekante.'],
 ['Inget brott, eftersom rymningen redan var fullbordad','Andra punkten i 12 a § gäller just den som främjar flykten efter att personen har avvikit.']],'BrB 17:12 a')]);
ny('v15-cover-overtradelse-av-myndighets-bud',[
te(1,'Kronofogden har satt upp ett anslag på dörren till en lokal om att lokalen är förseglad. En man river ner anslaget och kastar det.',M.omb,'Den som tar bort en myndighets anslag döms för överträdelse av myndighets bud.',[
 [M.rskg,'Att ta bort en myndighets anslag har en egen bestämmelse i 17 kap. 13 §.'],
 [M.hif,'Han vägrade ingen förrättningsman inträde.'],
 [M.amt,'Han angrep ingen tjänsteman. Han tog bort ett anslag.']],'BrB 17:13'),
te(2,'En tingsrätt har beslutat om kvarstad på en mans båt, och han har fått veta att han inte får förfoga över den. Han seglar ändå båten till ett annat land och lämnar den där.',M.omb,'Han förfogade olovligen över egendom som var föremål för kvarstad.',[
 ['@v03-olovligt-forfogande','Båten var hans egen. Brottet är att han förfogade över den trots kvarstaden.'],
 [M.skb,'Han undanröjde inget bevis om ett brott. Han bröt mot kvarstaden.'],
 [M.hif,'Han vägrade ingen förrättningsman inträde.']],'BrB 17:13')]);
ny('v15-cover-hindrande-av-forrattning',[
te(1,'Två poliser kommer till en lägenhet med ett beslut om husrannsakan och visar det för mannen som bor där. Han låser dörren inifrån och vägrar öppna, så att en låssmed måste tillkallas. Han använder inget våld.',M.hif,'Han vägrade förrättningsmän inträde som de hade rätt att kräva.',[
 [M.vm,'Våldsamt motstånd kräver motvärn eller annat våld. Han vägrade bara att öppna.'],
 [M.skb,'Inget sägs om att han dolde någon eller undanröjde bevis.'],
 ['Inget brott, eftersom var och en bestämmer över sin bostad','Poliserna hade rätt att kräva inträde, och den som då vägrar döms för hindrande av förrättning.']],'BrB 17:13')]);
ny('v03-foregivande-av-allman-stallning',[
te(1,'En man ringer till en hyresvärd, säger att han är polis och arbetar med en utredning och begär att få ut uppgifter om en hyresgäst. Han är inte polis.',M.fas,'Han gav sig obehörigen ut för att utöva myndighet.',[
 ['@v03-olovlig-identitetsanvandning','Han utgav sig inte för att vara en viss person. Han gav sig ut för att utöva myndighet.'],
 ['@bedrageri','Inget sägs om vinning för honom och ekonomisk skada för hyresvärden.'],
 ['Inget brott, eftersom han inte bar uniform','Det räcker att någon obehörigen ger sig ut för att utöva myndighet.']],'BrB 17:15'),
te(3,'En man som inte arbetar vid något tågbolag tar på sig en tågvärds uniform med bolagets tjänstetecken och går omkring på en perrong, så att resenärerna tror att han tillhör tågpersonalen.',M.fas,'Bestämmelsen gäller också den som obehörigen bär uniform eller tjänstetecken som ger sken av att han tillhör en kår vars verksamhet avser allmän samfärdsel.',[
 ['Inget brott, eftersom tågpersonal inte utövar myndighet','Andra meningen i 17 kap. 15 § gäller också uniformer för kårer inom allmän samfärdsel.'],
 ['@v03-olovlig-identitetsanvandning','Han använde inte någon annan persons identitetsuppgifter.'],
 ['@v04-foretagskapning','Han utgav sig inte för att företräda bolaget i syfte att bereda sig vinning.']],'BrB 17:15')]);
ny('ringa-skadegorelse',[
te(1,'En ung man skriver sitt namn med tuschpenna på en parkbänk. Texten är liten och går att tvätta bort, vilket kostar kommunen ett par hundra kronor.',M.rskg,'Han skadade egendom till men för någon annans rätt. Skadan är obetydlig, och brottet är därför ringa.',[
 [M.skg,'Skadan är obetydlig, och inget annat talar för normalgraden.'],
 [M.ave,'Åverkan gäller den som tar till exempel träd, grus eller ris i skog och mark.'],
 ['Inget brott, eftersom texten går att tvätta bort','Också en skada som går att återställa är en skada. Att den är liten gör brottet ringa.']],'BrB 12:2'),
te(1,'En man sparkar i förbifarten av baklyktan på en cykel som står parkerad vid en station. En ny lykta kostar 150 kronor.',M.rskg,'Han skadade någon annans egendom, och skadan är obetydlig.',[
 [M.skg,'Skadan är så liten att brottet är ringa.'],
 ['@ringa-stold','Han tog ingenting. Han förstörde lyktan.'],
 ['@ofredande','Gärningen riktades mot egendom, inte mot en person.']],'BrB 12:2')]);
ny('v03-averkan',[
te(2,'En man hittar en liten björk som har blåst omkull i en annans skog. Utan att fråga markägaren sågar han upp den och tar med sig veden, som är värd omkring 200 kronor.',M.ave,'Den som i skog olovligen tar träd som har fällts av vinden döms för åverkan när värdet är ringa.',[
 ['Inget brott, eftersom trädet redan hade blåst omkull','Också vindfällda träd tillhör markägaren och omfattas uttryckligen av bestämmelsen.'],
 ['@ringa-stold','För obearbetade naturprodukter som tas i skog och mark finns den särskilda bestämmelsen om åverkan när brottet är ringa.'],
 [M.rskg,'Han tog trädet. Han förstörde inte något som stod kvar.']],'BrB 12:2 a'),
te(1,'En kvinna skär utan lov loss några bitar näver från en växande björk i en annans skog för att göra korgar.',M.ave,'Den som från växande träd tar näver döms för åverkan.',[
 ['Inget brott, eftersom allemansrätten tillåter det','Allemansrätten ger rätt att plocka bär, svamp och blommor men inte att ta näver, bark eller grenar från växande träd.'],
 [M.tov,'Tagande av olovlig väg gäller den som färdas över tomt, plantering eller annan mark som kan skadas.'],
 ['@ringa-stold','För näver från växande träd finns den särskilda bestämmelsen om åverkan.']],'BrB 12:2 a')]);
ny('grov-skadegorelse',[
te(2,'En man slår en natt med slägga sönder en runsten från vikingatiden som står vid en kyrka, så att den spricker i flera delar.',M.gskg,'Skadan drabbade en sak av stor kulturell betydelse. Det ska enligt lagtexten särskilt beaktas vid bedömningen av om brottet är grovt.',[
 [M.skg,'Att skadan drabbade en sak av stor kulturell betydelse är en omständighet som lagen pekar ut för grovt brott.'],
 [M.ave,'Åverkan gäller obearbetade naturprodukter som tas i skog och mark.'],
 [M.rskg,'Skadan är inte obetydlig.']],'BrB 12:3')]);
ny('v03-tagande-av-olovlig-vag',[
te(1,'En man genar varje morgon till fots tvärs över en nyanlagd plantering med granplantor i en annans skog, långt från närmaste hus. Plantorna trampas lätt ned, och ägaren har flera gånger sagt åt honom att låta bli.',M.tov,'Han tog olovlig väg över en plantering, det vill säga mark som kan skadas av det.',[
 ['@hemfridsbrott','En plantering i skogen är inte någons bostad, gård eller tomt.'],
 ['Inget brott, eftersom allemansrätten gäller','Allemansrätten ger ingen rätt att gå över planteringar och annan mark som kan skadas av det.'],
 [M.rskg,'Inget sägs om att något skadades.']],'BrB 12:4'),
te(1,'En man kör utan lov snöskoter tvärs över en nyplanterad skogsplantering där snötäcket är tunt, så att plantorna riskerar att skadas.',M.tov,'Han färdades olovligen över en plantering som kunde skadas av det.',[
 [M.ave,'Han tog ingenting från marken.'],
 [M.skg,'Frågan gäller att han färdades över planteringen. Det krävs inte att någon skada faktiskt uppstod.'],
 ['@olaga-intrang','Olaga intrång gäller byggnader, fartyg, gårdsplaner och liknande platser.']],'BrB 12:4')]);
ny('v03-framkallande-av-fara-for-annan',[
te(2,'En bilförare kör i 140 kilometer i timmen på en gata utanför en skola där högsta tillåtna hastighet är 30, just när eleverna går över gatan. Flera barn måste kasta sig undan för att inte bli påkörda. Ingen skadas. Frågan gäller brottet enligt 3 kap.',M.fff,'Han utsatte av grov oaktsamhet andra för livsfara. Det krävs inte att någon skadas.',[
 ['Inget brott enligt 3 kap., eftersom ingen skadades','Brottet består i att någon utsätts för livsfara eller fara för svår kroppsskada. Någon skada krävs inte.'],
 [M.vks,'Ingen fick någon kroppsskada.'],
 ['Försök till misshandel','Han hade inte uppsåt att skada barnen.']],'BrB 3:9'),
te(1,'En förälder lämnar sin tvååring fastspänd i bilen på en solig parkering i två timmar medan det är 30 grader varmt ute. En förbipasserande slår larm och barnet tas ut i tid, oskadat. Enligt läkaren var barnets liv i fara.',M.fff,'Föräldern utsatte av grov oaktsamhet barnet för livsfara.',[
 [M.vks,'Barnet fick ingen skada eller sjukdom. Brottet består i den livsfara som barnet utsattes för.'],
 ['@v03-olaga-frihetsberovande','Frågan gäller faran för barnets liv, inte att barnet var fastspänt.'],
 ['Inget brott, eftersom barnet inte skadades','Det räcker att barnet utsattes för livsfara.']],'BrB 3:9'),
te(2,'En man provskjuter sitt kulgevär på sin tomt i ett villaområde och skjuter mot en måltavla på staketet. Bakom staketet ligger en gångväg där människor passerar, och en kula går rakt igenom staketet en meter från en förbipasserande.',M.fff,'Han utsatte av grov oaktsamhet en annan person för livsfara.',[
 ['Försök till mord','Han hade inget uppsåt att döda någon.'],
 [M.vks,'Ingen träffades.'],
 ['@v03-olaga-hot','Han hotade ingen.']],'BrB 3:9')]);
ny('v03-vallande-till-kroppsskada-eller-sjukdom',[
te(1,'En hundägare vet att hans stora hund har bitit människor förut. Han glömmer ändå att stänga grinden till trädgården när han går in. Hunden springer ut på gatan och biter en sjuåring i armen, och såret måste sys med tolv stygn.',M.vks,'Han orsakade av oaktsamhet en kroppsskada som inte är ringa.',[
 ['@misshandel','Han hade inte uppsåt att skada barnet.'],
 [M.fff,'Barnet fick en kroppsskada, och då döms för vållandet av den.'],
 ['Inget brott, eftersom det var hunden som bet','Ägaren var oaktsam när han lämnade grinden öppen trots att han visste att hunden hade bitit förut.']],'BrB 3:8')]);
ny('v03-vallande-till-annans-dod',[
te(1,'En bilförare backar ut från en uppfart i ett bostadsområde utan att titta bakåt eller i speglarna, trots att han vet att gångbanan bakom är livligt använd. Han kör över en fotgängare, som avlider.',M.vad,'Han orsakade av oaktsamhet en annan persons död.',[
 ['@v03-drap','Han hade inget uppsåt att döda.'],
 [M.fff,'Fotgängaren avled, och då döms för vållandet av dödsfallet.'],
 ['Inget brott, eftersom det var en olycka','Han var oaktsam när han backade utan att förvissa sig om att ingen fanns bakom bilen.']],'BrB 3:7')]);

// ---------- Fler typexempel för grova brott där lagtexten själv räknar upp vad som särskilt ska beaktas ----------
ny('v04-grovt-ocker',[
te(2,'Ett kreditbolag lånar i sin näringsverksamhet ut mindre belopp till omkring 2 000 skuldsatta privatpersoner. Räntor och avgifter motsvarar en årsränta på 900 procent, och bolaget tjänar omkring 30 miljoner kronor på lånen.',K9.gock,'Vid kreditgivning i näringsverksamhet beredde sig bolaget en förmån i uppenbart missförhållande till motprestationen, och gärningen avsåg betydande värde.',[
 [K9.ock,'Det betydande värdet är en omständighet som lagen pekar ut för grovt brott.'],
 [K9.gbed,'Låntagarna vilseleddes inte om villkoren. Brottet består i det uppenbara missförhållandet.'],
 [K9.gutp,'Inget tvång användes.']],'BrB 9:5')]);
ny('v03-grovt-haleri',[
te(2,'En man tar under ett år emot guldsmycken och klockor värda omkring åtta miljoner kronor. Han vet att de kommer från en serie väpnade överfall mot guldsmedsbutiker. Han smälter ner guldet och säljer det vidare efter varje överfall.',K9.ghal,'Gärningen avsåg betydande värde och ingick som ett led i en brottslighet som utövades systematiskt.',[
 [K9.hal,'Det betydande värdet och att brottsligheten utövades systematiskt är omständigheter som lagen pekar ut för grovt brott.'],
 ['Medhjälp till de brott där smyckena togs','Inget sägs om att han främjade överfallen i förväg. Han tog hand om godset efteråt.'],
 [K9.guhl,'Inget sägs om att godset skulle föras ut ur landet.']],'BrB 9:6')]);
ny('v04-grovt-utforselhaleri',[
te(2,'En man organiserar under ett år ett tjugotal transporter till utlandet med sammanlagt 300 båtmotorer och entreprenadmaskiner, värda omkring 25 miljoner kronor. Godset har köpts utan kvitton av okända säljare, och det kan skäligen antas att det har tagits från sina ägare genom brott.',K9.guhl,'Han tog befattning med gods som skäligen kan antas vara frånhänt annan genom brott i syfte att föra det ut ur landet. Gärningen avsåg betydande värde och ingick i en systematisk brottslighet.',[
 [K9.uhl,'Det betydande värdet och att brottsligheten utövades systematiskt är omständigheter som lagen pekar ut för grovt brott.'],
 [K9.hfs,'Värdet är mycket stort, och syftet var att föra godset ut ur landet.'],
 ['@v09-smuggling','Frågan gäller befattningen med gods som kan antas komma från brott, inte tullbestämmelserna.']],'BrB 9:6 a')]);
ny('v03-grovt-koppleri',[
te(2,'En kvinna driver i fem år en webbplats med tusentals annonser för vuxna som säljer sexuella tjänster. Hon förmedlar bokningar mot provision och tjänar omkring 40 miljoner kronor.',K6.gkpl,'Hon främjade sexuella handlingar mot ersättning i en verksamhet som bedrevs i större omfattning och medförde betydande vinning.',[
 [K6.kpl,'Den stora omfattningen och den betydande vinningen är omständigheter som lagen pekar ut för grovt brott.'],
 [K6.kop,'Hon köpte inga sexuella handlingar själv.'],
 ['@v03-manniskohandel','Inget tvång, vilseledande eller utnyttjande av utsatt belägenhet anges.']],'BrB 6:12')]);
ny('v04-grov-manniskoexploatering',[
te(2,'En företagare låter under tre säsonger omkring 200 bärplockare, som har tagit sig till Sverige på egen hand och saknar pengar till hemresan, arbeta sexton timmar om dagen för nästan ingen lön. Han utnyttjar deras svåra situation och tjänar omkring 20 miljoner kronor på det.',K4.gmex,'Han exploaterade dem i arbete under uppenbart orimliga villkor genom att utnyttja deras svåra situation. Verksamheten bedrevs i större omfattning och medförde betydande vinning.',[
 [K4.mex,'Den stora omfattningen och den betydande vinningen är omständigheter som lagen pekar ut för grovt brott.'],
 [K4.mha,'Han rekryterade eller transporterade dem inte. De hade tagit sig hit på egen hand.'],
 ['@v04-grovt-ocker','Exploatering i arbete under uppenbart orimliga villkor har en egen bestämmelse i 4 kap. 1 b §.']],'BrB 4:1 b')]);
ny('v04-grov-rymning',[
te(2,'En intagen på en anstalt trycker ett vasst tillhygge mot en kriminalvårdares hals och tvingar på så sätt en annan vårdare att öppna grindarna. Han tar sig ut och håller sig undan i en månad.','@v04-grov-rymning','Gärningen var av särskilt hänsynslös och farlig art. Det ska enligt lagtexten särskilt beaktas vid bedömningen av om rymningen är grov.',[
 [M.rym,'Att han tog sig ut genom att hota en vårdare till livet gör gärningen särskilt hänsynslös och farlig.'],
 [M.fly,'Främjande av rymning eller flykt gäller den som hjälper någon annan.'],
 [M.vm,'Han gjorde mer än motstånd. Han rymde, och frågan gäller rymningen.']],'BrB 17:12')]);

// HD:s dom i NJA 2025 s. 326. Frågan låg först under brott av normalgraden med ett facit som byggde på den skiljaktiga meningen.
// Rättad efter den oberoende granskningen av 2.9: majoriteten dömde för grovt barnfridsbrott.
ny('v05-grovt-barnfridsbrott',[
{t:'typ',k:'p',n:2,q:'En man låter ett femårigt barn röra vid hans könsorgan flera gånger. Barnets nioåriga syskon är i rummet och ser vad som händer, vilket mannen vet. Båda barnen är närstående till mannen. Gärningen mot femåringen bedöms som grovt sexuellt övergrepp mot barn. Hur ska gärningen mot nioåringen i den del som gäller att barnet fick se den bedömas?',a:[
 [K4.gbfb,'HD:s majoritet dömde för grovt barnfridsbrott. Ett grovt sexuellt övergrepp mot barn av det här slaget har ett högt straffvärde och är ett brott av mycket allvarlig art. Ett justitieråd var skiljaktigt och ville stanna vid normalgraden.'],
 [K4.bfb,'Det var bara det skiljaktiga justitierådet som stannade vid normalgraden. Majoriteten fann att den bevittnade gärningen var av mycket allvarlig art och dömde för grovt brott.'],
 ['Inget brott mot nioåringen, barnfridsbrott gäller bara våld mellan vuxna','Också sexualbrott enligt 6 kap. finns i uppräkningen, och offret för grundbrottet kan vara ett barn.'],
 [K4.rbfb,'HD dömde för grovt brott. Den bevittnade gärningen var av mycket allvarlig art.']],s:'NJA 2025 s. 326'}]);

ny('v05-barnfridsbrott',[
te(1,'En man ger sin fru flera knytnävsslag i ansiktet i vardagsrummet så att hon får näsblod och svullnader. Parets nioårige son sitter i soffan och ser allt, vilket mannen märker. Frågan gäller brottet mot sonen.',K4.bfb,'Misshandel hör till de brott som räknas upp i 4 kap. 3 §. Gärningen bevittnades av ett barn som är närstående till båda, och mannens uppsåt omfattade att sonen såg den.',[
 [K4.gbfb,'Misshandel av normalgraden är inte en gärning av sådan mycket allvarlig art som talar för grovt brott, och inget tyder på särskild hänsynslöshet.'],
 [K4.rbfb,'Enligt förarbetena bör bevittnande av en misshandel av normalgraden i regel bedömas som barnfridsbrott av normalgraden.'],
 ['Inget brott mot sonen, han blev inte själv slagen','Barnfridsbrott är ett brott mot det barn som bevittnar gärningen.']],'BrB 4:3; prop. 2020/21:170 s. 46')]);

// ---------- Flervalsfrågor om vad lagtexten räknar upp för grovt brott ----------
// Varje alternativ är en omständighet för sig. De som stämmer står i den angivna paragrafen. De som inte stämmer är hämtade ur andra
// bestämmelser, så att de är tänkbara, och förklaringen säger var de hör hemma.
const KV={
 liv:['Gärningen har varit livsfarlig','grov misshandel'],
 svar:['Gärningsmannen har tillfogat svår kroppsskada eller allvarlig sjukdom','grov misshandel och grovt rån'],
 raa:['Gärningsmannen har visat särskild hänsynslöshet eller råhet','grov misshandel'],
 best:['Kroppsskadan är bestående','synnerligen grov misshandel'],
 lid:['Gärningen har orsakat synnerligt lidande','synnerligen grov misshandel'],
 valdA:['Gärningen har innefattat våld av allvarligt slag','bland annat grovt olaga tvång och grov utpressning'],
 hotV:['Gärningen har innefattat hot som påtagligt har förstärkts med vapen, sprängämne eller vapenattrapp','bland annat grovt olaga hot'],
 hotK:['Gärningen har innefattat hot som påtagligt har förstärkts genom anspelning på ett våldskapital','bland annat grovt olaga hot'],
 hotA:['Hotet har på annat sätt varit av allvarligt slag','bland annat grovt olaga hot'],
 vh:['Gärningen har innefattat våld eller hot om brottslig gärning','bland annat grovt tillgrepp av fortskaffningsmedel och grovt hemfridsbrott'],
 varde:['Gärningen har avsett betydande värde','bland annat grov stöld och grovt bedrägeri'],
 kann:['Gärningen har inneburit synnerligen kännbar skada','bland annat grov stöld'],
 sys:['Gärningen har ingått i en brottslighet som utövats systematiskt','bland annat grov stöld och grovt häleri'],
 farl:['Gärningen har varit av särskilt farlig art','flera andra brott'],
 FH:['Gärningen har på annat sätt varit av särskilt farlig eller hänsynslös art','flera andra brott'],
 flera:['Fler än en har förgripit sig på offret eller på annat sätt deltagit i övergreppet','de grova sexualbrotten'],
 omf:['Brottet har avsett en verksamhet som bedrivits i större omfattning','bland annat grovt koppleri'],
 vinn:['Brottet har medfört betydande vinning','bland annat grovt koppleri'],
 utsatt:['Gärningsmannen har på ett hänsynslöst sätt utnyttjat offrets skyddslösa eller utsatta ställning','grovt bedrägeri och grovt rån'],
 urk:['Gärningsmannen har använt en urkund eller något annat vars brukande är straffbart','grovt bedrägeri'],
 fort:['Gärningsmannen har missbrukat allmänt förtroende','grovt bedrägeri'],
 inbr:['Gärningen har skett genom inbrott','grovt hemfridsbrott och grovt olaga intrång'],
 plan:['Gärningen har föregåtts av noggrann planering eller varit organiserad','grov rymning'],
 vapen:['Gärningsmannen har varit försedd med vapen, sprängämne eller annat liknande hjälpmedel','grov stöld'],
 bar:['Gärningen har avsett en sak som någon bar på sig eller hade i sin omedelbara närhet','grov stöld'],
 men:['Det har uppkommit eller funnits risk för betydande men för det allmänna','grovt skyddande av brottsling och grovt övergrepp i rättssak'],
 nar:['Gärningsmannen är närstående till offret','grovt sexuellt övergrepp mot barn'],
 vaSA:['Gärningsmannen har använt våld eller hot som varit av särskilt allvarlig art','grov våldtäkt'],
 aterfall:['Gärningsmannen har tidigare dömts för liknande brott',null,'Återfall i brott påverkar straffet men inte rubriceringen.']};
const kv=(id,ref,what,T,F)=>{const para=ref.replace(/^BrB (\d+):(.+)$/,'$1 kap. $2 §').replace(/^KnivL.*/,'4 § knivlagen');
 const one=(x,ok)=>{const k=typeof x==='string'?KV[x]:null,text=k?k[0]:x[0];
  const why=!k?x[1]:ok?'Det räknas upp i '+para+'.':k[2]||'Det räknas upp vid '+k[1]+' men inte i '+para+'. Omständigheten kan ändå få betydelse i den samlade bedömningen.';return [text,why,ok];};
 ny(id,[{t:'ovrigt',m:1,n:2,q:'Vilka av följande omständigheter räknar lagtexten upp som sådana som särskilt ska beaktas vid bedömningen av om '+what+'?',a:T.map(x=>one(x,1)).concat(F.map(x=>one(x,0))),s:ref}]);};
const U=(text,para)=>[text,'Det räknas upp i '+para+'.'];
kv('grov-stold','BrB 8:4','en stöld är grov',['bar','vapen','sys','FH','varde','kann'],['inbr','valdA']);
kv('grovt-ran','BrB 8:6','ett rån är grovt',[U('Våldet har varit livsfarligt','8 kap. 6 §'),'svar',U('Gärningsmannen har visat synnerlig råhet','8 kap. 6 §'),U('Gärningsmannen har på ett hänsynslöst sätt utnyttjat den rånades skyddslösa eller utsatta ställning','8 kap. 6 §'),'farl'],['varde','sys','flera']);
kv('v03-grovt-tillgrepp-av-fortskaffningsmedel','BrB 8:7','ett tillgrepp av fortskaffningsmedel är grovt',['vh','FH','varde','kann'],['vapen','sys','bar']);
kv('v03-grovt-egenmaktigt-forfarande','BrB 8:8','ett egenmäktigt förfarande är grovt',['vh','FH','varde','kann'],['vapen','sys','inbr']);
kv('v03-grov-olovlig-energiavledning','BrB 8:10','en olovlig energiavledning är grov',['farl','varde','kann'],['vh','sys','vapen','utsatt']);
kv('grovt-knivbrott','KnivL 4 § tredje stycket','ett brott mot knivlagen är grovt',[U('Föremålet har innehafts i ett sammanhang där det kan befaras komma till användning vid brottsligt angrepp på någons liv, hälsa eller trygghet till person','4 § tredje stycket knivlagen'),U('Föremålet har varit av särskilt farlig beskaffenhet','4 § tredje stycket knivlagen'),U('Innehavet, överlåtelsen eller saluhållandet har avsett flera föremål','4 § tredje stycket knivlagen'),U('Gärningen har på annat sätt varit av särskilt farlig art','4 § tredje stycket knivlagen')],
 [['Föremålet har innehafts inom ett skolområde','Skolområden nämns i själva förbudet i 1 §, inte bland de omständigheter som räknas upp i 4 § tredje stycket.'],['Den som innehade föremålet var under 21 år','Åldern har betydelse för förbudet att överlåta knivar till den som är under 21 år, inte för om brottet är grovt.'],'aterfall']);
kv('grov-misshandel','BrB 3:6','en misshandel är grov',['liv','svar','raa'],['best','lid','flera','sys']);
kv('synnerligen-grov-misshandel','BrB 3:6','en misshandel är synnerligen grov',['best','lid',U('Gärningsmannen har visat synnerlig hänsynslöshet','3 kap. 6 § andra stycket')],['liv','svar','flera']);
kv('v03-grovt-vallande-till-annans-dod','BrB 3:7','ett vållande till annans död är grovt',[U('Gärningen har innefattat ett medvetet risktagande av allvarligt slag','3 kap. 7 §'),U('Gärningsmannen har varit påverkad av alkohol eller något annat medel när det krävdes särskild uppmärksamhet eller skicklighet','3 kap. 7 §'),U('Gärningsmannen har, när det krävdes särskild uppmärksamhet eller skicklighet, annars gjort sig skyldig till en försummelse av allvarligt slag','3 kap. 7 §')],
 [['Fler än en person har dött','Antalet döda nämns inte i 3 kap. 7 §. Det kan ändå få betydelse för straffvärdet.'],['Gärningsmannen har lämnat platsen utan att hjälpa den skadade','Det nämns inte i 3 kap. 7 §. Att lämna en trafikolycksplats kan vara ett eget brott enligt trafikbrottslagen.'],'aterfall']);
const fh=p=>U('Gärningen har på annat sätt varit av särskilt hänsynslös eller farlig art',p);
kv('grovt-vald-hot-tjansteman','BrB 17:1','våld eller hot mot tjänsteman är grovt',['valdA','hotV','hotK','hotA',fh('17 kap. 1 §')],['men','plan','flera']);
kv('v03-grovt-olaga-tvang','BrB 4:4','ett olaga tvång är grovt',['valdA','hotV','hotK','hotA',fh('4 kap. 4 §')],['men','plan','inbr']);
kv('v03-grov-utpressning','BrB 9:4','en utpressning är grov',['valdA','hotV','hotK','hotA',fh('9 kap. 4 §')],['varde','sys','utsatt']);
kv('v03-grovt-olaga-hot','BrB 4:5','ett olaga hot är grovt',['hotV','hotK','hotA',fh('4 kap. 5 §')],['valdA','flera','men']);
kv('v03-grovt-overgrepp-i-rattssak','BrB 17:10','ett övergrepp i rättssak är grovt',[U('Det har uppkommit eller funnits risk för betydande men för det allmänna eller någon enskild','17 kap. 10 §'),'valdA','hotV','hotK',fh('17 kap. 10 §')],['plan','varde','inbr']);
kv('v05-grovt-angrepp-mot-tjansteman','BrB 17:2','ett angrepp mot tjänsteman är grovt',[U('Gärningen har innefattat våld av allvarligt slag mot tjänstemannens närstående','17 kap. 2 §'),U('Gärningen har innefattat hot mot tjänstemannens närstående som påtagligt har förstärkts med vapen eller genom anspelning på ett våldskapital','17 kap. 2 §'),U('Gärningen har avsett betydande värde eller inneburit synnerligen kännbar skada','17 kap. 2 §'),fh('17 kap. 2 §')],['plan','men','flera']);
kv('v04-grovt-skyddande-av-brottsling','BrB 17:11','ett skyddande av brottsling är grovt',['men','farl'],['plan','valdA','varde',['Den som skyddas är närstående till gärningsmannen','Förhållandet till den som har begått brottet har betydelse för om gärningen är ringa och därmed straffri, inte för om den är grov.']]);
kv('v04-grov-rymning','BrB 17:12','en rymning är grov',['plan',fh('17 kap. 12 §')],['valdA','men','hotV','vapen']);
const HF=[U('Gärningen har skett genom inbrott','4 kap. 6 §'),'vh',U('Gärningen har innefattat ofredande','4 kap. 6 §'),U('Gärningen har innefattat skada på egendom','4 kap. 6 §'),fh('4 kap. 6 §')];
kv('grovt-hemfridsbrott','BrB 4:6','ett hemfridsbrott är grovt',HF,['varde','sys','vapen']);
kv('grovt-olaga-intrang','BrB 4:6','ett olaga intrång är grovt',HF,['varde','sys','vapen']);
kv('v03-grovt-olaga-integritetsintrang','BrB 4:6 d','ett olaga integritetsintrång är grovt',[U('Bildens eller uppgiftens innehåll gjorde gärningen ägnad att medföra mycket allvarlig skada för den som den rör','4 kap. 6 d §'),U('Sättet för spridningen gjorde gärningen ägnad att medföra mycket allvarlig skada för den som bilden eller uppgiften rör','4 kap. 6 d §'),U('Omfattningen av spridningen gjorde gärningen ägnad att medföra mycket allvarlig skada för den som bilden eller uppgiften rör','4 kap. 6 d §')],
 ['sys','vinn',['Den som bilden eller uppgiften rör är under arton år','Åldern nämns inte i 4 kap. 6 d §. Den kan ändå få betydelse för hur allvarlig skada spridningen är ägnad att medföra.']]);
kv('v03-grovt-dataintrang','BrB 4:9 c','ett dataintrång är grovt',[U('Gärningen har orsakat allvarlig skada','4 kap. 9 c §'),U('Gärningen har avsett ett stort antal uppgifter','4 kap. 9 c §'),'farl'],['varde','sys','vinn','utsatt']);
kv('v04-grov-manniskoexploatering','BrB 4:1 b','en människoexploatering är grov',['omf','vinn',U('Gärningen har inneburit ett särskilt hänsynslöst utnyttjande av annan','4 kap. 1 b §')],['valdA','sys','hotK']);
kv('v05-grovt-barnfridsbrott','BrB 4:3','ett barnfridsbrott är grovt',[U('Den gärning som barnet har bevittnat har varit av mycket allvarlig art','4 kap. 3 §'),U('Gärningsmannen har visat särskild hänsynslöshet','4 kap. 3 §')],
 ['flera','plan',['Gärningen har begåtts i barnets hem','Platsen nämns inte i 4 kap. 3 §.'],['Barnet är yngre än sju år','Barnets ålder nämns inte i 4 kap. 3 §. Den kan ändå få betydelse för om gärningsmannen har visat särskild hänsynslöshet.']]);
kv('grovt-bedrageri','BrB 9:3','ett bedrägeri är grovt',['fort',U('Gärningsmannen har använt en urkund eller något annat vars brukande är straffbart enligt 14 eller 15 kap., eller vilseledande bokföring','9 kap. 3 §'),'utsatt',U('Gärningen har avsett betydande värde eller inneburit synnerligen kännbar skada','9 kap. 3 §'),U('Gärningen har ingått i en brottslighet som utövats i organiserad form eller systematiskt','9 kap. 3 §'),'farl'],
 [['Offret har varit över 65 år','Åldern i sig nämns inte i 9 kap. 3 §. Den kan ha betydelse för om gärningsmannen på ett hänsynslöst sätt har utnyttjat en skyddslös eller utsatt ställning.'],'aterfall']);
kv('v05-grov-olovlig-befattning-med-betalningsverktyg','BrB 9:3 c','en olovlig befattning med betalningsverktyg är grov',['utsatt',U('Gärningen har avsett betydande värde eller kunnat medföra synnerligen kännbar skada','9 kap. 3 c §'),U('Gärningen har ingått i en brottslighet som utövats i organiserad form eller systematiskt','9 kap. 3 c §'),'farl'],['fort','urk','aterfall']);
kv('v04-grovt-ocker','BrB 9:5','ett ocker är grovt',['varde',U('Gärningen har varit av särskilt farlig eller hänsynslös art','9 kap. 5 §')],['sys','omf','kann','fort']);
kv('v03-grovt-haleri','BrB 9:6','ett häleri är grovt',['varde','sys','farl'],['kann','omf','vinn','urk']);
kv('v04-grovt-utforselhaleri','BrB 9:6 a','ett utförselhäleri är grovt',['varde','sys','farl'],['kann','omf','vinn','urk']);
kv('v05-grovt-svindleri','BrB 9:9','ett svindleri är grovt',[U('Gärningen har varit av större omfattning','9 kap. 9 §'),U('Gärningen har kunnat medföra avsevärd skada','9 kap. 9 §'),'farl'],['fort','sys','varde','urk']);
const hem=['Gärningen har begåtts i offrets hem','Platsen nämns inte i bestämmelsen. Den kan ändå få betydelse i den samlade bedömningen.'];
const SR=p=>U('Gärningsmannen har med hänsyn till tillvägagångssättet eller offrets låga ålder eller annars visat särskild hänsynslöshet eller råhet',p);
kv('v03-grov-valdtakt','BrB 6:1','en våldtäkt är grov',['vaSA','flera',SR('6 kap. 1 §')],['nar','vinn','sys',hem]);
kv('v03-grovt-sexuellt-overgrepp','BrB 6:2','ett sexuellt övergrepp är grovt',['vaSA','flera',SR('6 kap. 2 §')],['nar','vinn','sys',hem]);
kv('v03-grov-valdtakt-mot-barn','BrB 6:4','en våldtäkt mot barn är grov',[U('Gärningsmannen har använt våld eller hot om brottslig gärning','6 kap. 4 §'),U('Fler än en har förgripit sig på barnet eller på annat sätt deltagit i övergreppet','6 kap. 4 §'),U('Gärningsmannen har med hänsyn till tillvägagångssättet eller barnets låga ålder eller annars visat särskild hänsynslöshet eller råhet','6 kap. 4 §')],['nar','vinn','omf','sys']);
kv('v04-grovt-sexuellt-overgrepp-mot-barn','BrB 6:6','ett sexuellt övergrepp mot barn är grovt',[U('Gärningsmannen är närstående till barnet','6 kap. 6 §'),U('Gärningsmannen har i övrigt utnyttjat sin ställning eller missbrukat ett särskilt förtroende','6 kap. 6 §'),U('Fler än en har förgripit sig på barnet eller på annat sätt deltagit i övergreppet','6 kap. 6 §'),U('Brottet har med hänsyn till tillvägagångssättet eller barnets låga ålder eller annars inneburit ett hänsynslöst utnyttjande av barnet','6 kap. 6 §')],
 [['Gärningsmannen har använt våld eller hot om brottslig gärning','Det räknas upp vid grov våldtäkt mot barn men inte i 6 kap. 6 §. Omständigheten kan ändå få betydelse i den samlade bedömningen.'],'vinn','omf']);
kv('v04-grovt-utnyttjande-av-barn-for-sexuell-posering','BrB 6:8','ett utnyttjande av barn för sexuell posering är grovt',['omf','vinn',U('Brottet har inneburit ett hänsynslöst utnyttjande av barnet','6 kap. 8 §')],['flera','nar','vh','sys']);
kv('v04-grovt-sexuellt-ofredande','BrB 6:10','ett sexuellt ofredande är grovt',['flera',U('Gärningsmannen har med hänsyn till offrets låga ålder eller någon annan omständighet visat särskild hänsynslöshet','6 kap. 10 §')],['vaSA','nar','vinn','omf']);
kv('v03-grovt-koppleri','BrB 6:12','ett koppleri är grovt',['omf','vinn',U('Brottet har inneburit ett hänsynslöst utnyttjande av annan','6 kap. 12 §')],['valdA','sys','hotK']);

// ---------- Tvångsmedel som situationer för en polis (2.11) ----------
// Svaren bygger på brottskortens straffskalor och på lagtexten i RB 23, 24, 27 och 28 kap.
const tvs=(n,q,a,s)=>({t:'tvang',n,q,a,s});
ny('ringa-skadegorelse',[
tvs(2,'En polis ser en man köra moped rakt över en nylagd blomsterplantering i en park, så att plantorna förstörs. Polisen får stopp på honom på platsen. Får polisen gripa honom?',[
 ['Ja, han påträffas på bar gärning och fängelse kan följa på brottet','Enligt 24 kap. 7 § andra stycket får var och en, också en polis, gripa den som påträffas på bar gärning vid ett brott som kan ge fängelse. Både skadegörelse och ringa skadegörelse har fängelse i straffskalan. Ett gripande ska också vara proportionerligt: är mannen känd och samarbetar räcker det ofta att höra honom på platsen.'],
 ['Nej, gripande kräver att brottet har fängelse i ett år eller mer i straffskalan','Det kravet gäller häktning enligt 24 kap. 1 §. För gripande på bar gärning räcker det att fängelse kan följa på brottet.'],
 ['Nej, bara om åklagaren först har beslutat om anhållande','På bar gärning får var och en gripa utan beslut av åklagare. Gripandet ska sedan skyndsamt anmälas till åklagaren.'],
 ['Ja, men bara om han vägrar säga vad han heter','Att den misstänkte är okänd och vägrar uppge namn är en egen grund enligt 24 kap. 2 §. På bar gärning krävs inte det.']],'RB 24:7; BrB 12:1 och 12:2')]);
ny('v03-tagande-av-olovlig-vag',[
tvs(2,'En polis ser en man köra moped tvärs över en nysådd gräsmatta vid ett bostadshus, förbi tydliga förbudsskyltar, så att djupa spår uppstår. Mannen stannar när polisen vinkar och säger vad han heter, men vill genast köra vidare. Polisen säger åt honom att följa med till ett förhör som ska hållas direkt. Han vägrar utan att ange något skäl. Får polisen ta med honom?',[
 ['Ja, den som är på platsen där ett brott förövas är skyldig att följa med till ett förhör som hålls omedelbart','Det följer av 23 kap. 8 § första stycket. Vägrar personen utan giltig orsak får polismannen ta med honom till förhöret. Skyldigheten gäller både misstänkta och andra.'],
 ['Nej, den som misstänks för brott behöver aldrig följa med till förhör','Skyldigheten i 23 kap. 8 § gäller alla som befinner sig på platsen där ett brott förövas, också den misstänkte. Han behöver däremot inte svara på frågor.'],
 ['Nej, det kräver att han först har fått en skriftlig kallelse','Kallelse hör till reglerna om hämtning i 23 kap. 7 §. Från brottsplatsen får en polisman ta med den som vägrar följa med till ett omedelbart förhör.'],
 ['Ja, men bara om brottet har fängelse i ett år eller mer i straffskalan','Någon sådan gräns finns inte i 23 kap. 8 § första stycket.']],'RB 23:8')]);
ny('skadegorelse',[
tvs(2,'En polispatrull kommer till en busshållplats där en man just nu sparkar sönder glaset i väderskyddet. En kvinna som står bredvid och har sett allt vill gå därifrån. En polis säger åt henne att följa med till ett förhör som ska hållas direkt. Hon vägrar utan att ange något skäl. Vad gäller?',[
 ['Hon är skyldig att följa med, och polisen får ta med henne','Den som befinner sig på platsen där ett brott förövas är på tillsägelse av en polisman skyldig att följa med till ett förhör som hålls omedelbart därefter. Vägrar hon utan giltig orsak får polismannen ta med henne.'],
 ['Hon kan inte tvingas, eftersom hon bara är vittne','Skyldigheten gäller var och en som befinner sig på platsen där ett brott förövas, inte bara den misstänkte.'],
 ['Hon får tas med bara om brottet har fängelse i ett år eller mer i straffskalan','Någon sådan gräns finns inte i 23 kap. 8 § första stycket.'],
 ['Hon får gripas, eftersom hon försvårar utredningen','Gripande förutsätter att hon själv är misstänkt för brott. Det hon är skyldig till är att följa med till förhöret.']],'RB 23:8')]);
ny('ringa-stold',[
tvs(1,'En butikskontrollant ser en man stoppa en chokladkaka för 25 kronor innanför jackan och gå ut förbi kassan utan att betala. Kontrollanten håller kvar mannen utanför butiken tills en polispatrull kommer. Fick kontrollanten gripa mannen?',[
 ['Ja, mannen påträffades på bar gärning och brottet kan ge fängelse','Var och en får gripa den som påträffas på bar gärning eller flyende fot vid ett brott som kan ge fängelse. Ringa stöld har böter eller fängelse i högst sex månader i straffskalan. Den gripne ska skyndsamt överlämnas till närmaste polisman.'],
 ['Nej, ringa stöld kan bara ge böter','Ringa stöld har böter eller fängelse i högst sex månader i straffskalan.'],
 ['Nej, bara poliser och ordningsvakter får gripa någon','Enligt 24 kap. 7 § andra stycket får var och en gripa den som påträffas på bar gärning vid ett brott som kan ge fängelse.'],
 ['Nej, det kräver att brottet har fängelse i ett år eller mer i straffskalan','Det räcker att fängelse kan följa på brottet.']],'RB 24:7; BrB 8:2'),
tvs(2,'Polisen kommer till en butik där personalen pekar ut en kvinna som de har sett stoppa två läppstift i handväskan och gå ut utan att betala. Kvinnan nekar och vill inte visa väskan. Får polisen söka igenom hennes handväska?',[
 ['Ja, genom kroppsvisitation, eftersom hon är skäligen misstänkt för ett brott som kan ge fängelse','Kroppsvisitation omfattar kläder och sådant som någon har med sig, till exempel en väska. Det räcker att fängelse kan följa på brottet. Undersökningsledaren eller åklagaren beslutar, men vid fara i dröjsmål får en polisman själv besluta.'],
 ['Nej, en väska får bara undersökas genom husrannsakan','Väskor och annat som någon har med sig undersöks genom kroppsvisitation enligt 28 kap. 11 §.'],
 ['Nej, brottet är för lindrigt för att kroppsvisitation ska få göras','Det räcker att fängelse kan följa på brottet, och ringa stöld har fängelse i straffskalan. Åtgärden ska också vara proportionerlig.'],
 ['Ja, men bara om hon först har gripits','Kroppsvisitation enligt 28 kap. 11 § förutsätter inte att personen är gripen.']],'RB 28:11 och 28:13; BrB 8:2')]);
ny('v03-averkan',[
tvs(2,'En polis ser en man bryta några grenar av en björk i en skog som tillhör någon annan. Skadan är obetydlig, och gärningen är åverkan. Mannen visar legitimation och bor i närheten. Får polisen gripa honom?',[
 ['Nej, åverkan kan bara ge böter','Gripande på bar gärning kräver ett brott som kan ge fängelse. Undantaget i 24 kap. 2 § gäller bland annat den som är okänd och vägrar uppge namn och hemvist, och det är inte fallet här.'],
 ['Ja, eftersom han påträffas på bar gärning','Bar gärning räcker bara när fängelse kan följa på brottet. Åverkan har bara böter i straffskalan.'],
 ['Ja, eftersom alla brott i brottsbalken kan leda till gripande','Gripande förutsätter som huvudregel att fängelse kan följa på brottet.'],
 ['Nej, eftersom en polis aldrig får gripa utan beslut av åklagare','En polis får gripa utan åklagarbeslut på bar gärning eller i brådskande fall. Hindret här är straffskalan.']],'RB 24:7 och 24:2; BrB 12:2 a')]);
ny('knivbrott',[
tvs(1,'En polispatrull pratar med en man på en gata utanför en krog. När han böjer sig fram ser poliserna ett knivskaft sticka upp ur byxlinningen. Får polisen kroppsvisitera honom och ta kniven?',[
 ['Ja, han är skäligen misstänkt för ett brott som kan ge fängelse, och kniven får tas i beslag','Brott mot knivlagen har böter eller fängelse i högst ett år i straffskalan. Då får kroppsvisitation göras på den som skäligen kan misstänkas, för att söka efter föremål som kan tas i beslag. Vid fara i dröjsmål får en polisman själv besluta.'],
 ['Nej, kroppsvisitation kräver att han först har gripits','Kroppsvisitation enligt 28 kap. 11 § förutsätter inte att personen är gripen.'],
 ['Nej, brott mot knivlagen kan bara ge böter','Straffskalan är böter eller fängelse i högst ett år.'],
 ['Ja, men bara om han samtycker till det','Samtycke krävs inte när förutsättningarna i 28 kap. 11 § är uppfyllda.']],'RB 28:11, 28:13 och 27:1; knivlagen 4 §')]);
ny('misshandel',[
tvs(3,'En polispatrull kommer till en lägenhet efter larm om bråk. En kvinna har färska blåmärken i ansiktet och pekar ut sin sambo, som står i hallen och är på väg ut. Han är på sannolika skäl misstänkt för misshandel, och det finns risk att han påverkar henne att ta tillbaka sina uppgifter. Poliserna hinner inte nå någon åklagare innan han går. Får de gripa honom?',[
 ['Ja, det finns skäl att anhålla honom och saken är brådskande','Misshandel har fängelse i högst två år i straffskalan, och det finns risk att han försvårar utredningen. Då finns skäl för häktning och därmed för anhållande. I brådskande fall får en polisman gripa utan anhållningsbeslut, och gripandet ska skyndsamt anmälas till åklagaren.'],
 ['Nej, bara åklagaren får besluta om ett frihetsberövande','Åklagaren beslutar om anhållande, men i brådskande fall får en polisman gripa den misstänkte enligt 24 kap. 7 § första stycket.'],
 ['Nej, det kräver ett brott med minimistraff på fängelse i ett år','Det räcker att fängelse i ett år eller mer finns i straffskalan. Misshandel har fängelse i högst två år.'],
 ['Ja, men bara om han påträffas på bar gärning','Bar gärning är en egen grund. En polis får också gripa när det finns skäl att anhålla och saken är brådskande.']],'RB 24:1, 24:6 och 24:7; BrB 3:5')]);
ny('valdsamt-motstand',[
tvs(3,'En man som ska föras bort från ett torg sätter sig till motvärn och sliter sig gång på gång ur polisernas grepp. Gärningen är våldsamt motstånd. Han är känd till namnet och har fast bostad i staden. Kan han häktas för brottet?',[
 ['Nej, brottet har inte fängelse i ett år eller mer i straffskalan','Häktning enligt 24 kap. 1 § kräver ett brott med fängelse i ett år eller mer i straffskalan. Våldsamt motstånd har böter eller fängelse i högst sex månader. Undantagen i 24 kap. 2 § gäller den som är okänd och vägrar uppge namn och hemvist eller som saknar hemvist i Sverige.'],
 ['Ja, om det finns risk att han fortsätter att begå brott','Risken för fortsatt brottslighet är ett häktningsskäl, men bara vid brott med fängelse i ett år eller mer i straffskalan.'],
 ['Ja, eftersom brottet riktas mot poliser i tjänst','Vem brottet riktas mot ändrar inte kravet på straffskalan.'],
 ['Nej, eftersom brottet bara kan ge böter','Fängelse i högst sex månader finns i straffskalan, men det räcker inte för häktning enligt 24 kap. 1 §.']],'RB 24:1 och 24:2; BrB 17:4')]);
ny('stold',[
tvs(2,'Klockan tre på natten larmas ett inbrott i en elektronikbutik. Polisen stoppar strax därefter en man som bär på en ny tv i obruten kartong två kvarter bort. Flera tv-apparater saknas i butiken, och mannen är skäligen misstänkt för stölden. Får husrannsakan göras i hans bostad för att söka efter resten?',[
 ['Ja, brottet kan ge fängelse och han är skäligen misstänkt','Då får husrannsakan göras hos den misstänkte för att söka efter föremål som kan tas i beslag. Undersökningsledaren, åklagaren eller rätten beslutar, men vid fara i dröjsmål får en polisman själv besluta. Mellan klockan 21 och 6 krävs särskilt skäl för att verkställa den.'],
 ['Nej, husrannsakan i en bostad kräver alltid beslut av domstol','Också undersökningsledaren och åklagaren får besluta, och vid fara i dröjsmål en polisman.'],
 ['Nej, det kräver ett brott med fängelse i lägst ett år i straffskalan','Det räcker att fängelse kan följa på brottet.'],
 ['Ja, men bara om han själv går med på det','Samtycke krävs inte när förutsättningarna i 28 kap. 1 § är uppfyllda.']],'RB 28:1, 28:4, 28:5 och 28:6; BrB 8:1')]);
ny('v03-krankande-fotografering',[
tvs(2,'En kvinna i ett omklädningsrum på ett badhus upptäcker att en man filmar henne med sin mobiltelefon över en skärmvägg. Polisen är på plats inom några minuter, och mannen håller fortfarande telefonen i handen. Får polisen ta telefonen i beslag?',[
 ['Ja, telefonen kan skäligen antas ha betydelse för utredningen','Det räcker enligt 27 kap. 1 §. Undersökningsledaren eller åklagaren beslutar om beslag, men vid fara i dröjsmål får en polisman själv ta föremålet i beslag och ska då skyndsamt anmäla det.'],
 ['Nej, en mobiltelefon får bara tas i beslag efter beslut av domstol','Något sådant krav finns inte. Vid fara i dröjsmål får en polisman själv ta föremålet i beslag.'],
 ['Nej, beslag kräver ett brott med fängelse i ett år eller mer i straffskalan','Beslag enligt 27 kap. 1 § har ingen sådan gräns.'],
 ['Ja, men bara om han lämnar ifrån sig den frivilligt','Beslag förutsätter inte samtycke.']],'RB 27:1 och 27:4; BrB 4:6 a')]);
ny('ringa-bedrageri',[
tvs(2,'En kvinna har ätit på en restaurang och gått därifrån utan att betala. Hon är identifierad och kallas till förhör på polisstationen, tre kilometer från sin bostad. Hon kommer inte och hör inte av sig. Vad får polisen göra?',[
 ['Hämta henne till förhöret','Den som utan giltig orsak inte följer en kallelse får hämtas, om förhöret ska hållas inom tio mil från bostaden.'],
 ['Gripa henne, eftersom hon håller sig undan','Gripande kräver skäl för anhållande. Att utebli från ett förhör räcker inte.'],
 ['Ingenting, eftersom brottet är ringa','Hämtning efter kallelse enligt 23 kap. 7 § första stycket förutsätter inte ett brott av viss svårhet.'],
 ['Ingenting förrän åklagaren har väckt åtal','Förhör hålls under förundersökningen, och den som uteblir utan giltig orsak får hämtas.']],'RB 23:7')]);
ny('ran',[
tvs(2,'En man är på sannolika skäl misstänkt för att ha tvingat till sig en mobiltelefon och en plånbok genom att hålla en kniv mot en sjuttonårings hals. Gärningen är rån. Vad gäller om häktning?',[
 ['Han ska häktas, om det inte är uppenbart att skäl till häktning saknas','Rån har ett minimistraff på fängelse i ett år och sex månader. Då gäller presumtionen för häktning i 24 kap. 1 § andra stycket.'],
 ['Han får häktas bara om det finns en konkret risk att han avviker','Vid brott med så högt minimistraff ska häktning ske om det inte är uppenbart att skäl saknas.'],
 ['Han kan inte häktas förrän åtal har väckts','Häktning sker normalt under förundersökningen, före åtal.'],
 ['Han ska häktas utan undantag','Häktning ska inte ske om det är uppenbart att skäl till häktning saknas.']],'RB 24:1; BrB 8:5')]);
ny('v03-tillgrepp-av-fortskaffningsmedel',[
tvs(2,'En polispatrull får stopp på en bil som en timme tidigare har anmälts tagen utan lov. Föraren springer från bilen. En joggare som ser honom fly från poliserna hinner upp honom och håller fast honom tills poliserna kommer fram. Fick joggaren gripa honom?',[
 ['Ja, han påträffades på flyende fot efter ett brott som kan ge fängelse','Var och en får gripa den som påträffas på bar gärning eller flyende fot vid ett brott som kan ge fängelse. Den gripne ska skyndsamt överlämnas till närmaste polisman.'],
 ['Nej, bara den som själv har sett brottet begås får gripa','Det räcker att personen påträffas på flyende fot.'],
 ['Nej, privatpersoner får bara gripa den som är efterlyst','Var och en får gripa också den som påträffas på bar gärning eller flyende fot vid ett brott som kan ge fängelse.'],
 ['Ja, men bara om polisen uttryckligen ber om hjälp','Rätten att gripa enligt 24 kap. 7 § andra stycket förutsätter ingen begäran från polisen.']],'RB 24:7; BrB 8:7')]);

// ---------- Situationer där rätt svar är att handlingen inte är brottslig (2.11) ----------
const ibq=(n,q,cw,d,s)=>({t:'grans',n,q:q+' Hur ska handlingen bedömas?',a:[['Inget brott',cw],...d],s});
ny('stold',[
ibq(2,'En man tar ett svart paraply ur ett paraplyställ på en restaurang när han går. Han är övertygad om att det är hans eget, men det tillhör en annan gäst och är likadant.',
 'Stöld och de andra tillgreppsbrotten kräver uppsåt till att saken tillhör någon annan. Ett tillgrepp av misstag är inte straffbart.',[
 ['@stold','Stöld kräver uppsåt, också till att saken tillhör någon annan.'],
 ['@ringa-stold','Också ringa stöld kräver uppsåt till att saken tillhör någon annan.'],
 ['@v03-egenmaktigt-forfarande','Också egenmäktigt förfarande kräver uppsåt. Den som tror att saken är hans egen har inte det.']],'BrB 8:1 och 1:2')]);
ny('ringa-stold',[
ibq(2,'En kvinna handlar i en livsmedelsbutik och betalar varorna på bandet men glömmer ett sexpack läsk som ligger kvar under kundvagnen. Hon upptäcker det vid bilen, går genast tillbaka in och betalar.',
 'Hon hade inte uppsåt att ta varan utan att betala. Ett tillgrepp av misstag är inte straffbart.',[
 ['@ringa-stold','Ringa stöld kräver uppsåt att ta varan olovligen och tillägna sig den.'],
 ['@stold','Stöld kräver uppsåt, och det saknas när varan har glömts.'],
 ['@ringa-bedrageri','Hon har inte vilselett någon med uppsåt, utan glömt varan.']],'BrB 8:1, 8:2 och 1:2')]);
ny('skadegorelse',[
ibq(1,'En kvinna halkar på en isfläck på trottoaren och faller mot ett skyltfönster, som spricker.',
 'Skadegörelse kräver uppsåt. Att skada någon annans egendom av oaktsamhet är inte straffbart som skadegörelse.',[
 ['@skadegorelse','Skadegörelse kräver uppsåt, och hon föll av en olyckshändelse.'],
 ['@ringa-skadegorelse','Också ringa skadegörelse kräver uppsåt.'],
 ['@v03-averkan','Åverkan gäller växande skog och liknande och kräver också uppsåt.']],'BrB 12:1 och 1:2')]);
ny('misshandel',[
ibq(2,'En man blir utan anledning anfallen på gatan av en främling, som slår honom i ansiktet och höjer handen för ett nytt slag. Mannen knuffar undan angriparen, som faller och får ett skrubbsår på armbågen. Mannen går sedan därifrån.',
 'Mannen handlar i nödvärn mot ett påbörjat brottsligt angrepp på person. En knuff för att avvärja ett nytt slag är inte uppenbart oförsvarlig.',[
 ['@misshandel','Knuffen är en nödvärnshandling som inte är uppenbart oförsvarlig och utgör därför inte brott.'],
 ['@ringa-misshandel','Gärningen är inte brott alls, eftersom den begås i nödvärn.'],
 ['@v03-vallande-till-kroppsskada-eller-sjukdom','Skadan är ringa, och gärningen begås dessutom i nödvärn.']],'BrB 24:1 och 3:5')]);
ny('v03-olaga-hot',[
ibq(2,'En man säger till sin granne, som spelar hög musik sent på natten: ”Om du inte sänker nu ringer jag polisen och anmäler dig.”',
 'Olaga hot kräver hot om brottslig gärning, och att ringa polisen är inte brottsligt. Det är inte heller otillbörligt att kräva att en störning upphör på det sättet.',[
 ['@v03-olaga-hot','Han hotar inte med någon brottslig gärning.'],
 ['@v03-olaga-tvang','Ett hot om att anmäla någon kan vara olaga tvång bara om tvånget är otillbörligt. Att kräva att störningen upphör är inte det.'],
 ['@ofredande','Ett enstaka besked om att polisen kommer att kontaktas är inte ett hänsynslöst agerande.']],'BrB 4:5 och 4:4')]);
ny('knivbrott',[
ibq(1,'En snickare går från sin bil till en byggarbetsplats i centrum med en slidkniv i hölstret på arbetsbyxorna. Han ska använda den i arbetet under dagen.',
 'Förbudet gäller inte när innehavet är befogat med hänsyn till föremålets art, innehavarens behov och övriga omständigheter. En hantverkare som bär sin arbetskniv till och från arbetet har ett befogat innehav.',[
 ['@knivbrott','Innehavet är befogat, eftersom han behöver kniven i arbetet.'],
 ['@grovt-knivbrott','Innehavet är befogat och därför inget brott alls.'],
 ['Brott mot knivlagen av oaktsamhet','Det är inget brott, eftersom innehavet är befogat.']],'Knivlagen 1 och 4 §§')]);
ny('forolampning-tjansteman',[
ibq(2,'En bilförare får böter för fortkörning och säger surt till polisen: ”Det här är det dummaste beslut jag har varit med om. Ni borde jaga riktiga brottslingar i stället.”',
 'Kritik av hur en tjänsteman sköter sitt arbete är inte en förolämpning, även om den är oförskämd. Det krävs beskyllningar, nedsättande uttalanden eller förödmjukande beteende som är ägnat att kränka den andres självkänsla eller värdighet.',[
 ['@forolampning-tjansteman','Uttalandet är kritik av beslutet och inte ägnat att kränka polisens självkänsla eller värdighet.'],
 ['@vald-hot-tjansteman','Han använder varken våld eller hot om brottslig gärning.'],
 ['@v05-angrepp-mot-tjansteman','Uttalandet är ingen otillbörlig gärning som medför lidande, skada eller olägenhet.']],'BrB 17:3')]);
ny('valdsamt-motstand',[
ibq(2,'En man ska föras till en polisbil. Han sätter sig på marken och gör sig tung, så att poliserna får bära honom. Han spjärnar inte emot, sliter sig inte och slår inte.',
 'Våldsamt motstånd kräver att någon sätter sig till motvärn eller annars med våld försöker hindra tjänstemannen. Rent passivt motstånd räcker inte.',[
 ['@valdsamt-motstand','Han använder inget våld och gör inget aktivt motvärn.'],
 ['@vald-hot-tjansteman','Han förgriper sig inte med våld eller hot mot poliserna.'],
 ['@v15-cover-hindrande-av-forrattning','Det brottet gäller den som vägrar en förrättningsman inträde.']],'BrB 17:4')]);
ny('v03-skyddande-av-brottsling',[
ibq(2,'En kvinna vet att hennes bror har brutit sig in i en villa veckan innan. Hon berättar inte det för någon, och polisen frågar henne aldrig om saken.',
 'Skyddande av brottsling kräver att man döljer gärningsmannen, hjälper honom att undkomma, undanröjer bevis eller på liknande sätt motverkar att brottet uppdagas. Att bara tiga räcker inte, och det finns ingen allmän skyldighet att anmäla brott som redan är begångna.',[
 ['@v03-skyddande-av-brottsling','Hon har inte gjort något för att motverka att brottet uppdagas. Ren passivitet räcker inte.'],
 ['Underlåtenhet att avslöja brott','Den skyldigheten gäller bara vissa brott som är å färde, inte brott som redan är avslutade.'],
 ['@v03-haleri','Hon har inte tagit någon befattning med det som togs.']],'BrB 17:11 och 23:6')]);
ny('v03-olaga-frihetsberovande',[
ibq(2,'En butikskontrollant ser en man gå ut ur butiken med en jacka som han inte har betalat. Kontrollanten hejdar honom utanför entrén och håller kvar honom i en kvart, tills en polispatrull kommer och tar över.',
 'Var och en får gripa den som påträffas på bar gärning vid ett brott som kan ge fängelse, och den gripne ska skyndsamt överlämnas till polisen. Frihetsberövandet är därför lagligt.',[
 ['@v03-olaga-frihetsberovande','Frihetsberövandet har stöd i 24 kap. 7 § rättegångsbalken och är därför inte olaga.'],
 ['@v03-olaga-tvang','Tvånget har stöd i lag.'],
 ['@ofredande','Ett lagligt gripande är inte ett ofredande.']],'RB 24:7; BrB 4:2')]);
ny('v03-haleri',[
ibq(2,'En man köper en begagnad cykel genom en annons. Priset är normalt för en sådan cykel, säljaren visar legitimation och ett inköpskvitto, och inget i situationen ger anledning till misstanke. Senare visar det sig att cykeln var stulen.',
 'Häleri kräver uppsåt, och häleriförseelse kräver åtminstone att köparen hade skälig anledning att anta att brott förelåg. Här fanns ingen sådan anledning.',[
 ['@v03-haleri','Han visste inte och hade ingen anledning att misstänka att cykeln var stulen.'],
 ['@v03-haleriforseelse','Häleriförseelse kräver att han hade skälig anledning att anta att brott förelåg, och det hade han inte.'],
 ['@stold','Han har köpt cykeln, inte tagit den.']],'BrB 9:6 och 9:7')]);
ny('bedrageri',[
ibq(2,'En hantverkare tar emot ett förskott på 20 000 kronor för att bygga en altan och har för avsikt att utföra arbetet. Innan han hinner börja går hans firma oväntat i konkurs, och kunden får varken altan eller pengar tillbaka.',
 'Bedrägeri kräver att någon vilseleds med uppsåt. Den som menar att fullgöra avtalet när han tar emot betalningen har inte vilselett kunden. Ett avtalsbrott är inte i sig ett brott.',[
 ['@bedrageri','Han vilseledde inte kunden, eftersom han avsåg att utföra arbetet när han tog emot förskottet.'],
 ['@ringa-bedrageri','Det finns inget vilseledande, och beloppet är dessutom inte ringa.'],
 ['@v05-oredligt-forfarande','Också oredligt förfarande kräver ett uppsåtligt vilseledande.']],'BrB 9:1')]);

// ---------- Rekvisit: vad lagtexten kräver, som flervalsfrågor (2.11) ----------
// Rätta alternativ är hämtade ordagrant ur lagtexten. Felaktiga alternativ hör till andra brott eller finns inte i bestämmelsen.
const rk=(id,n,q,ref,T,F)=>ny(id,[{t:'rekv',m:1,n,q,a:[...T.map(x=>[x,'Det anges i '+ref+'.',1]),...F.map(x=>[x[0],x[1],0])],s:'BrB '+ref.replace(/^(\d+) kap\. (.+?) §.*$/,'$1:$2')}]);
const EJ=ref=>'Det anges inte i '+ref+'.';
rk('v03-manniskohandel',2,'Vilka otillbörliga medel anger bestämmelsen om människohandel, när offret har fyllt arton år?','4 kap. 1 a §',
 ['Olaga tvång','Vilseledande','Utnyttjande av någons utsatta belägenhet som allvarligt begränsar personens alternativ','Annat sådant otillbörligt medel som allvarligt begränsar personens alternativ'],
 [['Ett löfte om ersättning som sedan infrias','Ett löfte som hålls är inget otillbörligt medel. Ett falskt löfte kan däremot vara ett vilseledande.'],
  ['Övertalning utan tvång, vilseledande eller utnyttjande','Övertalning räcker inte. Medlet ska vara otillbörligt på det sätt som 4 kap. 1 a § anger.'],
  ['Utnyttjande av någons lättsinne','Lättsinne är ett rekvisit för ocker i 9 kap. 5 §, inte för människohandel.']]);
rk('v03-manniskohandel',2,'För vilka ändamål ska personen exploateras enligt bestämmelsen om människohandel?','4 kap. 1 a §',
 ['Sexuella ändamål','Avlägsnande av organ','Krigstjänst','Tvångsarbete','Annan verksamhet i en situation som innebär nödläge för den utsatte'],
 [['Arbete utan arbetstillstånd',EJ('4 kap. 1 a §')+' Att arbeta utan tillstånd är inte i sig ett nödläge.'],
  ['Arbete till lägre lön än vad som är vanligt i branschen',EJ('4 kap. 1 a §')+' Uppenbart orimliga villkor hör till människoexploatering i 1 b §.'],
  ['Adoption',EJ('4 kap. 1 a §')]]);
rk('v03-manniskohandel',1,'Vilka handlingar, så kallade handelsåtgärder, anger bestämmelsen om människohandel?','4 kap. 1 a §',
 ['Rekryterar en person','Transporterar en person','Överför en person','Inhyser en person','Tar emot en person'],
 [['Spärrar in en person','Att spärra in någon hör till människorov och olaga frihetsberövande i 4 kap. 1 och 2 §§.'],
  ['Anställer en person',EJ('4 kap. 1 a §')+' En anställning kan däremot vara ett led i att rekrytera eller ta emot personen.'],
  ['Betalar en persons resa',EJ('4 kap. 1 a §')+' Det avgörande är om personen rekryteras, transporteras, överförs, inhyses eller tas emot.']]);
rk('v03-manniskoexploatering',2,'Vad ska personen exploateras i för att det ska vara människoexploatering?','4 kap. 1 b §',
 ['Tvångsarbete','Arbete under uppenbart orimliga villkor','Tiggeri'],
 [['Sexuella ändamål','Det är ett ändamål vid människohandel enligt 4 kap. 1 a §.'],
  ['Avlägsnande av organ','Det är ett ändamål vid människohandel enligt 4 kap. 1 a §.'],
  ['Krigstjänst','Det är ett ändamål vid människohandel enligt 4 kap. 1 a §.'],
  ['Arbete utan arbetstillstånd',EJ('4 kap. 1 b §')]]);
rk('v03-manniskoexploatering',2,'Vilka medel anger bestämmelsen om människoexploatering, när offret har fyllt arton år?','4 kap. 1 b §',
 ['Olaga tvång','Vilseledande','Utnyttjande av någons beroendeställning','Utnyttjande av någons skyddslöshet','Utnyttjande av någons svåra situation'],
 [['Utnyttjande av någons lättsinne','Lättsinne är ett rekvisit för ocker i 9 kap. 5 §.'],
  ['Ett löfte om hög lön som sedan betalas ut','Ett löfte som hålls är inget otillbörligt medel.']]);
rk('v03-manniskorov',2,'Vilket uppsåt ska gärningsmannen ha för att ett bortförande eller en inspärrning ska vara människorov?','4 kap. 1 §',
 ['Att skada personen till liv eller hälsa','Att tvinga personen till tjänst','Att öva utpressning'],
 [['Att tvinga personen att ingå äktenskap',EJ('4 kap. 1 §')+' Utan ett sådant uppsåt som anges där kan gärningen vara olaga frihetsberövande.'],
  ['Att hindra personen från att vittna',EJ('4 kap. 1 §')+' Utan ett sådant uppsåt som anges där kan gärningen vara olaga frihetsberövande.'],
  ['Att hålla ett barn borta från den andra vårdnadshavaren',EJ('4 kap. 1 §')+' Utan ett sådant uppsåt som anges där kan gärningen vara ett annat brott.']]);
rk('misshandel',1,'Vad kan en misshandel bestå i enligt lagtexten?','3 kap. 5 §',
 ['Att tillfoga någon kroppsskada','Att tillfoga någon sjukdom','Att tillfoga någon smärta','Att försätta någon i vanmakt eller något annat sådant tillstånd'],
 [['Att framkalla allvarlig rädsla hos någon','Rädsla är inte en följd som anges i 3 kap. 5 §. Hot bedöms enligt 4 kap. 5 §.'],
  ['Att förödmjuka någon inför andra',EJ('3 kap. 5 §')+' Det kan vara förolämpning eller ofredande.'],
  ['Att skada någons kläder','Skada på egendom är skadegörelse enligt 12 kap. 1 §.'],
  ['Att beröra någon mot dennes vilja utan att det gör ont',EJ('3 kap. 5 §')+' Det kan vara ofredande.']]);
rk('v03-olaga-tvang',2,'Med vilka medel kan ett olaga tvång utövas enligt lagtexten?','4 kap. 4 §',
 ['Misshandel eller annat våld','Hot om brottslig gärning','Hot att åtala eller ange någon för brott, om tvånget är otillbörligt','Hot att lämna menligt meddelande om någon, om tvånget är otillbörligt'],
 [['Ihärdig övertalning',EJ('4 kap. 4 §')],
  ['Löfte om belöning',EJ('4 kap. 4 §')],
  ['Vilseledande','Vilseledande är medlet vid bedrägeri, inte vid olaga tvång.']]);
rk('v03-olaga-hot',1,'Ett olaga hot ska vara ägnat att framkalla allvarlig rädsla för egen eller annans säkerhet. Säkerhet till vad, enligt lagtexten?','4 kap. 5 §',
 ['Person','Egendom','Frihet','Frid'],
 [['Anseende','Anseende räknas inte upp i 4 kap. 5 §. Hot om att sprida nedsättande uppgifter kan i stället vara olaga tvång, om någon tvingas till något.'],
  ['Anställning','Anställning räknas inte upp i 4 kap. 5 §. Hotet ska dessutom avse en brottslig gärning.']]);
rk('psykiskt-vald',2,'Vilka former av kränkningar anger bestämmelsen om psykiskt våld?','4 kap. 7 b §',
 ['Beskyllning','Nedsättande uttalande','Förödmjukande beteende','Otillbörligt hot','Otillbörligt tvång','Otillbörlig övervakning'],
 [['Slag och sparkar','Fysiskt våld är misshandel enligt 3 kap. 5 § och räknas inte upp i 4 kap. 7 b §.'],
  ['Skada på personens egendom','Det är skadegörelse enligt 12 kap. 1 § och räknas inte upp i 4 kap. 7 b §.']]);
rk('v03-olaga-integritetsintrang',2,'Vilka slags bilder eller uppgifter omfattas av bestämmelsen om olaga integritetsintrång?','4 kap. 6 c §',
 ['Bild på eller annan uppgift om någons sexualliv','Bild på eller annan uppgift om någons hälsotillstånd','Bild på eller annan uppgift om att någon har utsatts för ett brott som innefattar ett angrepp mot person, frihet eller frid','Bild på någon som befinner sig i en mycket utsatt situation','Bild på någons helt eller delvis nakna kropp'],
 [['Uppgift om någons ekonomi',EJ('4 kap. 6 c §')],
  ['Uppgift om någons politiska åsikter',EJ('4 kap. 6 c §')],
  ['Uppgift om att någon har dömts för brott',EJ('4 kap. 6 c §')+' Det kan däremot vara förtal.']]);
rk('v03-krankande-fotografering',1,'Var ska den som fotograferas i hemlighet befinna sig för att det ska vara kränkande fotografering?','4 kap. 6 a §',
 ['Inomhus i en bostad','På en toalett','I ett omklädningsrum'],
 [['På en allmän badstrand','En badstrand är inte ett sådant utrymme som anges i 4 kap. 6 a §. Gärningen kan vara ofredande eller sexuellt ofredande.'],
  ['I matsalen på en restaurang','En restaurang är inte ett sådant utrymme som anges i 4 kap. 6 a §.'],
  ['I trädgården utanför sin bostad','Bestämmelsen gäller den som är inomhus i en bostad.']]);
rk('ran',2,'Vilka av följande gärningar är rån enligt lagtexten?','8 kap. 5 §',
 ['Att begå stöld med våld på person','Att med hot som innebär trängande fara tvinga någon till en handling som innebär vinning för gärningsmannen och skada för den tvingade','Att med våld på person ta ett betalningsverktyg med avsikt att använda det för vinning','Att efter en stöld, när man anträffas på bar gärning, med våld på person sätta sig till motvärn mot den som vill ta tillbaka det tillgripna'],
 [['Att tvinga någon att betala genom att hota med våld om en vecka','Ett sådant hot innebär inte trängande fara. Gärningen är utpressning enligt 9 kap. 4 §.'],
  ['Att tvinga någon att betala genom att hota med att avslöja en hemlighet','Ett hot om menligt meddelande är olaga tvång, och gärningen är utpressning enligt 9 kap. 4 §.'],
  ['Att ta en plånbok ur fickan på någon som sover på en parkbänk','Ingen har utsatts för våld eller hot, och gärningsmannen har inte försatt personen i vanmakt. Gärningen är stöld.']]);
rk('stold',1,'Vilka rekvisit har stöld enligt lagtexten?','8 kap. 1 §',
 ['Någon tar något olovligen','Det som tas tillhör någon annan','Gärningsmannen har uppsåt att tillägna sig det','Tillgreppet innebär skada'],
 [['Det som tas har ett värde över en viss gräns','Något lägsta värde finns inte. Värdet har betydelse för om brottet är ringa.'],
  ['Tillgreppet sker i hemlighet','Det krävs inte. Också ett öppet tillgrepp är stöld.'],
  ['Våld eller hot används','Då kan gärningen vara rån enligt 8 kap. 5 §.'],
  ['Gärningsmannen tar sig in i ett låst utrymme','Det krävs inte. Intrång i bostad gör brottet till inbrottsstöld enligt 4 a §.']]);
rk('bedrageri',1,'Vilka rekvisit har bedrägeri enligt första stycket i bestämmelsen?','9 kap. 1 §',
 ['Ett vilseledande','Någon förmås till en handling eller underlåtenhet','Vinning för gärningsmannen','Skada för den vilseledde eller någon i vars ställe denne är'],
 [['Olaga tvång','Tvång är medlet vid utpressning enligt 9 kap. 4 §.'],
  ['Utnyttjande av någons trångmål eller oförstånd','Det är rekvisit för ocker enligt 9 kap. 5 §.'],
  ['Att gärningsmannen har fått ett förtroendeuppdrag',EJ('9 kap. 1 §')+' Missbruk av förtroendeställning hör till trolöshet mot huvudman.']]);
rk('v03-ocker',2,'Vad hos den andra parten ska gärningsmannen utnyttja för att det ska vara ocker enligt första stycket?','9 kap. 5 §',
 ['Trångmål','Oförstånd','Lättsinne','Beroendeställning'],
 [['En villfarelse som gärningsmannen själv har framkallat','Den som vilseleder någon begår bedrägeri enligt 9 kap. 1 §.'],
  ['Rädsla för ett hot som gärningsmannen har uttalat','Den som tvingar fram en förmån genom hot begår utpressning enligt 9 kap. 4 §.']]);
rk('v03-valdtakt',2,'Lagtexten anger att en person aldrig kan anses delta frivilligt om gärningsmannen otillbörligt utnyttjar att personen befinner sig i en särskilt utsatt situation. Vilka orsaker till en sådan situation räknar lagtexten upp?','6 kap. 1 §',
 ['Medvetslöshet','Sömn','Allvarlig rädsla','Berusning eller annan drogpåverkan','Psykisk störning'],
 [['Att personen är under arton år','Åldern räknas inte upp i 6 kap. 1 §. För barn finns särskilda bestämmelser i 4–6 §§.'],
  ['Att personen är gift med någon annan',EJ('6 kap. 1 §')],
  ['Att personen har ångrat sig efteråt','Frivilligheten bedöms vid gärningen. Ånger i efterhand räknas inte upp i 6 kap. 1 §.']]);
rk('v03-valdtakt',2,'Lagtexten anger att en person aldrig kan anses delta frivilligt om deltagandet är en följd av vissa medel. Vilka?','6 kap. 1 §',
 ['Misshandel eller annat våld','Hot om brottslig gärning','Hot om att åtala eller ange någon annan för brott','Hot om att lämna ett menligt meddelande om någon annan'],
 [['Löfte om betalning','Det räknas inte upp i 6 kap. 1 §. Ersättning för en sexuell handling bedöms enligt 9 och 11 §§.'],
  ['Upprepad övertalning','Det räknas inte upp i 6 kap. 1 §. Om deltagandet är frivilligt får då bedömas efter omständigheterna.'],
  ['Löfte om en fortsatt relation','Det räknas inte upp i 6 kap. 1 §. Om deltagandet är frivilligt får då bedömas efter omständigheterna.']]);
rk('v03-valdtakt-mot-barn',3,'När gäller bestämmelsen om våldtäkt mot barn också ett barn som har fyllt femton men inte arton år?','6 kap. 4 §',
 ['När barnet är avkomling till gärningsmannen','När barnet står under fostran av eller har ett liknande förhållande till gärningsmannen','När gärningsmannen ska svara för barnets vård eller tillsyn på grund av en myndighets beslut','När gärningsmannen otillbörligt utnyttjar att barnet har en nedsatt förmåga att värna sin sexuella integritet'],
 [['När gärningsmannen är mer än fem år äldre än barnet','Någon sådan åldersregel finns inte i 6 kap. 4 §.'],
  ['När barnet har fått ersättning för handlingen','Det bedöms som utnyttjande av barn genom köp av sexuell handling enligt 6 kap. 9 §.']]);
rk('v03-sexuellt-ofredande',1,'Vilka handlingar mot en vuxen är sexuellt ofredande enligt lagtexten?','6 kap. 10 §',
 ['Att blotta sig för någon på ett sätt som är ägnat att väcka obehag','Att genom ord eller handlande ofreda någon på ett sätt som är ägnat att kränka personens sexuella integritet'],
 [['Att genomföra en sexuell handling med någon som inte deltar frivilligt','Det är sexuellt övergrepp eller våldtäkt enligt 6 kap. 1 och 2 §§.'],
  ['Att betala någon för en sexuell handling','Det är köp av sexuell handling enligt 6 kap. 11 §.'],
  ['Att i hemlighet filma någon i ett omklädningsrum','Det är kränkande fotografering enligt 4 kap. 6 a §.'],
  ['Att sprida en nakenbild på någon utan samtycke','Det är olaga integritetsintrång enligt 4 kap. 6 c §.']]);
rk('vald-hot-tjansteman',2,'I vilka situationer är ett angrepp med våld eller hot om brottslig gärning mot en tjänsteman brottet våld eller hot mot tjänsteman?','17 kap. 1 §',
 ['Vid tjänstemannens myndighetsutövning','För att tvinga fram en åtgärd vid myndighetsutövningen','För att hindra en åtgärd vid myndighetsutövningen','För att hämnas för en åtgärd vid myndighetsutövningen','Mot en tidigare tjänsteman för vad han eller hon har gjort vid myndighetsutövningen'],
 [['På grund av en privat tvist med tjänstemannen','Angreppet ska ha samband med myndighetsutövningen. Annars bedöms det som till exempel misshandel eller olaga hot.'],
  ['När tjänstemannen är ledig, utan något samband med tjänsten','Angreppet ska ha samband med myndighetsutövningen.']]);
rk('vald-hot-tjansteman',2,'Vilka yrkesgrupper skyddas som utövare av viss samhällsnyttig funktion mot våld, hot och angrepp enligt 17 kap. 1 och 2 §§?','17 kap. 5 §',
 ['Hälso- och sjukvårdspersonal','Socialtjänstpersonal','Räddningstjänstpersonal','Utbildningspersonal inom skolväsendet och högskolan'],
 [['Butikspersonal',EJ('17 kap. 5 §')],
  ['Journalister',EJ('17 kap. 5 §')],
  ['Taxiförare',EJ('17 kap. 5 §')]]);
rk('v03-skyddande-av-brottsling',2,'Vilka handlingar är skyddande av brottsling enligt lagtexten?','17 kap. 11 §',
 ['Att dölja den som har begått brott','Att hjälpa den som har begått brott att komma undan','Att undanröja bevis','Att på annat liknande sätt motverka att brottet upptäcks eller att någon lagförs för det'],
 [['Att låta bli att anmäla ett brott som man känner till','Ren passivitet räknas inte upp i 17 kap. 11 §.'],
  ['Att vägra svara på polisens frågor om brottet','Att tiga är inte att motverka att brottet upptäcks på det sätt som 17 kap. 11 § avser.'],
  ['Att ta hand om det som har stulits för att sälja det','Det är häleri enligt 9 kap. 6 §.']]);
rk('v04-rymning',2,'Vilka frihetsberövade kan begå brottet rymning?','17 kap. 12 §',
 ['Den som är intagen i kriminalvårdsanstalt eller i ett särskilt ungdomshem för sluten ungdomsvård','Den som är intagen i häkte eller polisarrest i avvaktan på förpassning till anstalt eller ungdomshem','Den som är häktad på grund av misstanke om brott','Den som är tagen i förvar enligt utlänningslagen'],
 [['Den som är gripen men varken anhållen eller häktad','Gripna räknas inte upp i 17 kap. 12 §.'],
  ['Den som är anhållen','Anhållna räknas inte upp i 17 kap. 12 §.'],
  ['Den som är omhändertagen för berusning','Det räknas inte upp i 17 kap. 12 §.']]);
rk('hemfridsbrott',1,'Var kan ett hemfridsbrott begås enligt lagtexten?','4 kap. 6 §',
 ['I någon annans bostad','I ett annat liknande boende','I en trädgård som tillhör bostaden','På en gårdsplan som tillhör bostaden'],
 [['I trapphuset i ett flerfamiljshus','Gemensamma utrymmen i flerfamiljshus skyddas av bestämmelsen om olaga intrång i andra stycket.'],
  ['På ett kontor','Intrång i andra byggnader än bostäder är olaga intrång enligt andra stycket.'],
  ['På ett fartyg som inte är någons bostad','Det är olaga intrång enligt andra stycket.']]);
rk('v03-tagande-av-olovlig-vag',1,'Över vilken mark ska någon olovligen ha färdats, på annat än väg, för att det ska vara tagande av olovlig väg?','12 kap. 4 §',
 ['Tomt','Plantering','Annan mark som kan skadas av färden'],
 [['En enskild väg som ägaren har stängt för trafik','Brottet gäller färd på annat än väg.'],
  ['Skogsmark som inte kan skadas av färden','Marken ska vara tomt, plantering eller annan mark som kan skadas av färden.'],
  ['En allmän parkeringsplats','Det är varken tomt, plantering eller mark som kan skadas av färden.']]);
rk('v03-dataintrang',2,'Vilka olovliga åtgärder med en uppgift som är avsedd för automatiserad behandling är dataintrång?','4 kap. 9 c §',
 ['Att bereda sig tillgång till uppgiften','Att ändra uppgiften','Att utplåna uppgiften','Att blockera uppgiften','Att föra in uppgiften i register','Att genom någon annan liknande åtgärd allvarligt störa eller hindra användningen av uppgiften'],
 [['Att berätta för någon annan om en uppgift som man har haft rätt att ta del av','Det räknas inte upp i 4 kap. 9 c §. Det kan vara brott mot tystnadsplikt.'],
  ['Att köpa en begagnad dator där den förre ägarens filer ligger kvar','Det räknas inte upp i 4 kap. 9 c §. Brottet kräver en olovlig åtgärd med uppgiften.']]);
rk('v03-grov-fridskrankning',2,'Vilka rekvisit har grov fridskränkning enligt lagtexten?','4 kap. 4 a §',
 ['Gärningarna begås mot en närstående eller tidigare närstående person','Gärningarna är brott enligt 3–6 eller 12 kap. brottsbalken eller 24 § lagen om kontaktförbud, eller straffbara förstadier till sådana brott','Var och en av gärningarna har utgjort led i en upprepad kränkning av personens integritet','Gärningarna har varit ägnade att allvarligt skada personens självkänsla'],
 [['Gärningarna har begåtts i en gemensam bostad',EJ('4 kap. 4 a §')],
  ['Minst en av gärningarna är ett grovt brott',EJ('4 kap. 4 a §')],
  ['Gärningsmannen är en man och den utsatta en kvinna','Det gäller grov kvinnofridskränkning enligt andra stycket.']]);
rk('v03-olaga-forfoljelse',2,'Vilka av följande brott kan ingå i en olaga förföljelse enligt lagtexten?','4 kap. 4 b §',
 ['Misshandel','Olaga hot','Ofredande','Hemfridsbrott','Skadegörelse'],
 [['Stöld','Stöld räknas inte upp i 4 kap. 4 b §.'],
  ['Bedrägeri','Bedrägeri räknas inte upp i 4 kap. 4 b §.'],
  ['Våldtäkt','Våldtäkt räknas inte upp i 4 kap. 4 b §. Av sexualbrotten nämns bara sexuellt ofredande.']]);
rk('v05-barnfridsbrott',2,'Vilka av följande brott kan ett barnfridsbrott avse, när barnet har bevittnat gärningen?','4 kap. 3 §',
 ['Misshandel','Olaga hot','Våldtäkt','Skadegörelse','Ofredande'],
 [['Förolämpning','Förolämpning räknas inte upp i 4 kap. 3 §.'],
  ['Stöld','Stöld räknas inte upp i 4 kap. 3 §.'],
  ['Ringa skadegörelse','Av skadegörelsebrotten räknas bara skadegörelse och grov skadegörelse upp i 4 kap. 3 §.']]);
rk('ringa-bedrageri',1,'Vad räknar lagtexten upp som sådant man kan tillgodogöra sig utan att göra rätt för sig, så att det är ringa bedrägeri enligt andra stycket?','9 kap. 2 §',
 ['Husrum','Förtäring','Transport','Tillträde till föreställning'],
 [['Varor som tas från en hylla i en butik','Att ta varor utan att betala är ett tillgrepp och bedöms som stöld eller ringa stöld.'],
  ['Ett lån från en bank','Ett lån tillhandahålls inte under förutsättning av kontant betalning. Den som lurar till sig ett lån begår bedrägeri enligt 1 §.']]);
rk('v03-egenmaktigt-forfarande',2,'Vilka handlingar är egenmäktigt förfarande enligt lagtexten?','8 kap. 8 §',
 ['Att, i annat fall än som anges i kapitlet, olovligen ta och bruka eller på annat sätt tillgripa något','Att utan tillgrepp olovligen rubba någons besittning, till exempel genom att fästa eller bryta ett lås, så att skada eller olägenhet uppstår','Att med våld eller hot om våld hindra någon från att utöva sin rätt att hålla kvar eller ta något'],
 [['Att ta något med uppsåt att tillägna sig det, så att ägaren lider skada','Det är stöld enligt 8 kap. 1 §.'],
  ['Att vägra lämna tillbaka något som man har lånat','Den som redan har saken i sin besittning tillgriper den inte. Gärningen kan vara olovligt förfogande.'],
  ['Att förstöra någon annans sak','Det är skadegörelse enligt 12 kap. 1 §.']]);
rk('v03-overgrepp-i-rattssak',2,'Vilka åtgärder skyddas mot angrepp med våld eller hot om våld genom bestämmelsen om övergrepp i rättssak?','17 kap. 10 §',
 ['Att någon har gjort en anmälan','Att någon har fört talan','Att någon har avlagt vittnesmål','Att någon annars har avgett utsaga vid förhör hos en domstol eller annan myndighet'],
 [['Att någon har kritiserat en dom i sociala medier',EJ('17 kap. 10 §')+' Angreppet kan vara ett annat brott, till exempel olaga hot.'],
  ['Att någon har vägrat betala en privat skuld',EJ('17 kap. 10 §')+' Angreppet kan vara ett annat brott, till exempel utpressning.']]);

// ---------- Begrepp i rekvisiten: vanmakt, menligt meddelande och skada (2.11) ----------
ny('misshandel',[
te(2,'En man häller i hemlighet sömnmedel i sin sambos te. Hon somnar djupt inom en halvtimme och vaknar efter tio timmar, utan smärta och utan men.','@misshandel','Att försätta någon i vanmakt eller något annat sådant tillstånd är misshandel enligt 3 kap. 5 §, också när ingen smärta eller skada uppstår.',[
 ['@ofredande','Att försätta någon i vanmakt anges uttryckligen som misshandel i 3 kap. 5 §.'],
 ['@v03-framkallande-av-fara-for-annan','Inget sägs om livsfara eller fara för svår kroppsskada. Gärningen är misshandel redan genom att hon försattes i vanmakt.'],
 ['Inget brott, eftersom hon varken fick smärta eller skada','Misshandel kan också bestå i att försätta någon i vanmakt eller något annat sådant tillstånd.']],'BrB 3:5')]);
ny('ran',[
te(2,'På en bar häller en man i hemlighet ett bedövande medel i en annan gästs glas för att kunna ta hans värdesaker. När gästen har blivit utslagen tar mannen hans plånbok och klocka.','@ran','Enligt 8 kap. 5 § tredje stycket anses det lika med våld att försätta någon i vanmakt eller annat sådant tillstånd. En stöld som begås på det sättet är därför rån.',[
 ['@stold','Mannen försatte själv gästen i vanmakt för att kunna ta sakerna, och det anses lika med våld.'],
 ['@grov-stold','Sakerna togs från någons person, men eftersom mannen försatte gästen i vanmakt är gärningen rån.'],
 ['@misshandel','Att försätta någon i vanmakt är misshandel, men när det görs för att stjäla är gärningen rån.']],'BrB 8:5')]);
ny('v03-utpressning',[
te(2,'En man säger till en bekant: ”Skriver du inte över bilen på mig berättar jag för din fru om din otrohet.” Mannen har inget anspråk på bilen. Den bekante skriver över bilen på honom.','@v03-utpressning','Ett hot att lämna ett menligt meddelande om någon är olaga tvång när tvånget är otillbörligt. När tvånget leder till vinning för gärningsmannen och skada för den tvingade är gärningen utpressning enligt 9 kap. 4 §.',[
 ['@v03-olaga-tvang','Medlet är olaga tvång, men eftersom tvånget ledde till vinning och skada är brottet utpressning.'],
 ['@v03-olaga-hot','Olaga hot kräver hot om brottslig gärning. Att berätta om en otrohet är inte brottsligt.'],
 ['@bedrageri','Den bekante blev inte vilseledd utan tvingad.']],'BrB 9:4 och 4:4')]);
ny('v03-olaga-tvang',[
te(2,'En kvinna säger till ordföranden i en förening: ”Lämnar du inte styrelsen berättar jag för alla medlemmar att du är dömd för rattfylleri.” Domen har inget med föreningen att göra. Av det skälet avgår ordföranden dagen efter.','@v03-olaga-tvang','Den som genom hot att lämna ett menligt meddelande om någon tvingar personen att göra något döms för olaga tvång, om tvånget är otillbörligt. Här finns inget samband mellan uppgiften och kravet.',[
 ['@v03-olaga-hot','Olaga hot kräver hot om brottslig gärning. Här hotar hon med att sprida en uppgift.'],
 ['@v03-utpressning','Utpressning kräver att tvånget leder till vinning för gärningsmannen och skada för den tvingade.'],
 ['@ofredande','Hon tvingar ordföranden att avgå genom ett hot om menligt meddelande. Det är olaga tvång.']],'BrB 4:4')]);
ny('v03-egenmaktigt-forfarande',[
te(3,'En man tar i smyg ett gammalt, repigt passfoto ur sin före detta sambos plånbok och behåller det. Fotot saknar helt ekonomiskt värde.','@v03-egenmaktigt-forfarande','Stöld kräver att tillgreppet innebär skada, alltså en ekonomisk skada. När det som tas saknar ekonomiskt värde är det olovliga tillgreppet egenmäktigt förfarande.',[
 ['@stold','Tillgreppet innebär ingen ekonomisk skada, och då är det inte stöld.'],
 ['@ringa-stold','Också ringa stöld kräver att tillgreppet innebär ekonomisk skada.'],
 ['Inget brott, eftersom fotot saknar värde','Ett olovligt tillgrepp utan ekonomisk skada är egenmäktigt förfarande.']],'BrB 8:8 och 8:1')]);

// ---------- Rekvisit för fler brott (2.12): BrB 3, 6, 8, 9, 12 och 17 kap. ----------
const INTE=x=>'Det krävs inte. '+x;
rk('v03-oaktsam-valdtakt',2,'Vilka rekvisit har oaktsam våldtäkt enligt lagtexten?','6 kap. 1 a §',
 ['Gärningen är en sådan som avses i bestämmelsen om våldtäkt','Den andra personen deltar inte frivilligt','Gärningsmannen är grovt oaktsam beträffande att den andra personen inte deltar frivilligt'],
 [['Gärningsmannen har uppsåt till att den andra personen inte deltar frivilligt','Med uppsåt är gärningen våldtäkt enligt 6 kap. 1 §.'],
  ['Våld eller hot ska ha använts',INTE('Det avgörande är att personen inte deltar frivilligt.')],
  ['Gärningsmannen är oaktsam, även om oaktsamheten inte är grov','Lagtexten kräver grov oaktsamhet.']]);
rk('v03-sexuellt-overgrepp',2,'Vilka påståenden om sexuellt övergrepp stämmer med lagtexten?','6 kap. 2 §',
 ['Brottet avser en annan sexuell handling än samlag och handlingar som är jämförliga med samlag','Den andra personen deltar inte frivilligt','Också den som förmår personen att själv företa handlingen omfattas'],
 [['Våld eller hot ska ha använts',INTE('Det avgörande är att personen inte deltar frivilligt.')],
  ['Handlingen ska med hänsyn till kränkningens allvar vara jämförlig med samlag','Då är gärningen våldtäkt enligt 6 kap. 1 §.'],
  ['Ersättning ska ha lämnats för handlingen',INTE('Ersättning hör till köp av sexuell handling i 6 kap. 11 §.')]]);
rk('v03-sexuellt-utnyttjande-av-barn',2,'Vilka påståenden om sexuellt utnyttjande av barn stämmer med lagtexten?','6 kap. 5 §',
 ['Gärningen är en sådan som avses i bestämmelsen om våldtäkt mot barn','Brottet är med hänsyn till omständigheterna mindre grovt'],
 [['Barnet ska ha fyllt femton år',INTE('Bestämmelsen gäller också gärningar mot barn under femton år.')],
  ['Ersättning ska ha lämnats för handlingen',INTE('Ersättning hör till 6 kap. 9 §.')],
  ['Den sexuella handlingen ska vara en annan än samlag eller en därmed jämförlig handling','Då är gärningen sexuellt övergrepp mot barn enligt 6 kap. 6 §.'],
  ['Gärningsmannen ska själv vara under arton år',INTE('Någon åldersgräns för gärningsmannen finns inte i 6 kap. 5 §.')]]);
rk('v03-sexuellt-overgrepp-mot-barn',2,'Vilka gärningar är sexuellt övergrepp mot barn enligt lagtexten?','6 kap. 6 §',
 ['Att med ett barn under femton år genomföra en sexuell handling som inte är samlag eller jämförlig med samlag','Att genomföra en sådan handling med ett barn mellan femton och arton år som är avkomling till gärningsmannen','Att på ett otillbörligt sätt förmå ett barn under femton år att själv företa en sådan handling'],
 [['Att ha samlag med ett barn under femton år','Det är våldtäkt mot barn enligt 6 kap. 4 §.'],
  ['Att blotta sig för ett barn under femton år','Det är sexuellt ofredande mot barn enligt 6 kap. 10 §.'],
  ['Att stämma träff med ett barn under femton år i syfte att begå ett sexualbrott','Det är kontakt för att träffa ett barn i sexuellt syfte enligt 6 kap. 10 a §.']]);
rk('v15-family-samlag-med-avkomling',2,'Vilka påståenden om samlag med avkomling stämmer med lagtexten?','6 kap. 7 §',
 ['Gärningen ska vara ett vaginalt samlag','Den andra ska vara gärningsmannens eget barn eller barnets avkomling','Den som har förmåtts till gärningen genom olaga tvång döms inte','Bestämmelsen gäller bara när gärningen inte är straffbar enligt de tidigare bestämmelserna i kapitlet'],
 [['Också orala och anala samlag omfattas','Lagtexten anger bara vaginalt samlag.'],
  ['Också samlag med ett styvbarn omfattas','Lagtexten anger eget barn eller dess avkomling.'],
  ['Barnet ska vara under arton år',INTE('Bestämmelsen gäller också vuxna barn.')]]);
rk('v15-family-samlag-med-syskon',2,'Vilka påståenden om samlag med syskon stämmer med lagtexten?','6 kap. 7 §',
 ['Gärningen ska vara ett vaginalt samlag','Den andra ska vara gärningsmannens helsyskon','Den som har förmåtts till gärningen genom olaga tvång döms inte'],
 [['Också samlag med ett halvsyskon omfattas','Lagtexten anger bara helsyskon.'],
  ['Också samlag med ett styvsyskon omfattas','Lagtexten anger bara helsyskon.'],
  ['Också andra sexuella handlingar än vaginalt samlag omfattas','Lagtexten anger bara vaginalt samlag.']]);
rk('v03-utnyttjande-av-barn-for-sexuell-posering',2,'Vilka gärningar är utnyttjande av barn för sexuell posering enligt lagtexten?','6 kap. 8 §',
 ['Att främja att ett barn under femton år utför eller medverkar i sexuell posering','Att utnyttja att ett barn under femton år utför eller medverkar i sexuell posering','Att försätta ett barn under femton år i en situation som innebär sexuell posering','Att begå en sådan gärning mot ett barn mellan femton och arton år, om poseringen är ägnad att skada barnets hälsa eller utveckling'],
 [['Att sexuellt beröra ett barn under femton år','Det är sexuellt ofredande mot barn eller ett allvarligare sexualbrott mot barn.'],
  ['Att begå en sådan gärning mot ett barn mellan femton och arton år, också när poseringen inte är ägnad att skada barnets hälsa eller utveckling','För barn som har fyllt femton år kräver lagtexten att poseringen är ägnad att skada barnets hälsa eller utveckling.']]);
rk('v04-utnyttjande-av-barn-genom-kop-av-sexuell-handling',2,'Vilka påståenden om utnyttjande av barn genom köp av sexuell handling stämmer med lagtexten?','6 kap. 9 §',
 ['Barnet har inte fyllt arton år','Barnet förmås att företa eller tåla en sexuell handling','Handlingen sker mot ersättning','Det räcker att ersättningen har utlovats','Det räcker att ersättningen har getts av någon annan än gärningsmannen'],
 [['Barnet ska vara under femton år','Bestämmelsen gäller barn som inte har fyllt arton år.'],
  ['Ersättningen ska ha betalats ut innan brottet är fullbordat','Det räcker att ersättningen har utlovats.']]);
rk('v04-sexuellt-ofredande-mot-barn',2,'Vilka gärningar är sexuellt ofredande mot barn enligt lagtexten, när de inte är straffbara enligt de tidigare bestämmelserna i kapitlet?','6 kap. 10 §',
 ['Att sexuellt beröra ett barn under femton år','Att förmå ett barn under femton år att företa eller medverka i någon handling med sexuell innebörd','Att blotta sig för ett barn under femton år på ett sätt som är ägnat att väcka obehag'],
 [['Att ha samlag med ett barn under femton år','Det är våldtäkt mot barn enligt 6 kap. 4 §.'],
  ['Att stämma träff med ett barn under femton år i syfte att begå ett sexualbrott','Det är kontakt för att träffa ett barn i sexuellt syfte enligt 6 kap. 10 a §.'],
  ['Att betala en sjuttonåring för en sexuell handling','Det är utnyttjande av barn genom köp av sexuell handling enligt 6 kap. 9 §.']]);
rk('v04-kontakt-for-att-traffa-ett-barn-i-sexuellt-syfte',2,'Vilka rekvisit har kontakt för att träffa ett barn i sexuellt syfte enligt lagtexten?','6 kap. 10 a §',
 ['Barnet är under femton år','Gärningsmannen föreslår en träff eller stämmer träff med barnet','Syftet är att mot barnet begå något av de sexualbrott som räknas upp i bestämmelsen'],
 [['Träffen ska ha ägt rum',INTE('Det räcker att en träff föreslås eller stäms.')],
  ['Kontakten ska ha tagits över internet',INTE('Lagtexten anger inte hur kontakten ska tas.')],
  ['Gärningsmannen ska dessutom ha vidtagit en åtgärd för att träffen ska bli av, till exempel köpt en biljett',INTE('Lagtexten anger att det räcker att föreslå en träff eller stämma träff.')]]);
rk('v03-kop-av-sexuell-tjanst',2,'Vilka påståenden om köp av sexuell handling stämmer med lagtexten?','6 kap. 11 §',
 ['En person förmås att mot ersättning företa eller tåla en sexuell handling','Det huvudsakliga syftet är att delta i handlingen eller att få den förevisad','Det räcker att ersättningen har utlovats','Det räcker att ersättningen har getts av någon annan'],
 [['Också den som tar emot ersättningen döms enligt bestämmelsen','Bestämmelsen gäller den som förmår en person att företa eller tåla handlingen mot ersättning.'],
  ['Köparen ska själv ha fysisk kontakt med personen',INTE('Också den som får handlingen förevisad omfattas.')]]);
rk('v03-koppleri',2,'Vilka gärningar är koppleri enligt lagtexten?','6 kap. 12 §',
 ['Att främja att en person förmås att mot ersättning företa eller tåla sexuella handlingar','Att på ett otillbörligt sätt ekonomiskt utnyttja att en person förmås att mot ersättning företa eller tåla sexuella handlingar','Att som hyresvärd få veta att lägenheten används för sexuella handlingar mot ersättning och inte göra vad som skäligen kan begäras för att få upplåtelsen att upphöra, om verksamheten fortsätter'],
 [['Att själv förmå en person att mot ersättning företa en sexuell handling för att delta i den','Det är köp av sexuell handling enligt 6 kap. 11 §.'],
  ['Att själv mot ersättning företa sexuella handlingar','Det är inte straffbart enligt 6 kap. 12 §.'],
  ['Att genom vilseledande rekrytera en person i syfte att hon ska exploateras för sexuella ändamål','Det är människohandel enligt 4 kap. 1 a §.']]);
rk('v04-grovt-fordringsbedrageri',2,'Vilka rekvisit har grovt fordringsbedrägeri enligt lagtexten?','9 kap. 3 a §',
 ['Betalningsuppmaningar riktas till en vidare krets','Syftet är att vilseleda till en handling som innebär vinning för gärningsmannen och skada för mottagaren','Förfarandet har avsett betydande värde'],
 [['Någon av mottagarna ska ha betalat',INTE('Brottet är fullbordat när uppmaningarna har riktats till en vidare krets.')],
  ['En enda betalningsuppmaning till en enda mottagare räcker','Lagtexten kräver att uppmaningarna riktas till en vidare krets.'],
  ['Uppmaningarna ska ha skickats med post',INTE('Lagtexten anger inte hur uppmaningarna ska skickas.')]]);
rk('v05-olovlig-befattning-med-betalningsverktyg',2,'Vilka gärningar är olovlig befattning med betalningsverktyg enligt lagtexten?','9 kap. 3 c §',
 ['Att olovligen införskaffa ett betalningsverktyg','Att för bedräglig användning förvanska ett betalningsverktyg','Att för bedräglig användning framställa ett falskt betalningsverktyg','Att använda ett olovligen införskaffat, förvanskat eller falskt betalningsverktyg'],
 [['Att låna ut sitt eget bankkort till en vän','Det räknas inte upp i 9 kap. 3 c §.'],
  ['Att betala med sitt eget kort trots att pengarna på kontot inte räcker','Det räknas inte upp i 9 kap. 3 c §. Kortet är varken olovligen införskaffat, förvanskat eller falskt.']]);
rk('v04-foretagskapning',2,'Vilka rekvisit har företagskapning enligt lagtexten?','9 kap. 3 d §',
 ['Gärningsmannen använder olovligen en juridisk persons identitetsuppgifter','Det sker genom att gärningsmannen utger sig för att företräda den juridiska personen','Syftet är att bereda sig själv eller någon annan vinning','Handlandet ger upphov till skada eller olägenhet för den som uppgifterna gäller'],
 [['Också användning av en fysisk persons identitetsuppgifter omfattas','Det är olovlig identitetsanvändning enligt 4 kap. 6 b §.'],
  ['Vinningen ska faktiskt ha uppkommit',INTE('Det räcker med syftet att bereda vinning.')],
  ['Skadan ska vara ekonomisk',INTE('Också olägenhet räcker.')]]);
rk('v03-utpressning',1,'Vilka rekvisit har utpressning enligt lagtexten?','9 kap. 4 §',
 ['Olaga tvång','Någon förmås till en handling eller underlåtenhet','Vinning för gärningsmannen','Skada för den tvingade eller någon i vars ställe denne är'],
 [['Vilseledande','Vilseledande är medlet vid bedrägeri enligt 9 kap. 1 §.'],
  ['Hot som innebär trängande fara','Då är gärningen rån enligt 8 kap. 5 §.'],
  ['Utnyttjande av någons trångmål','Det är ett rekvisit för ocker enligt 9 kap. 5 §.']]);
rk('v03-haleri',2,'Vilka gärningar är häleri enligt lagtexten?','9 kap. 6 §',
 ['Att på ett sätt som är ägnat att försvåra ett återställande ta befattning med något som är frånhänt annan genom brott','Att bereda sig otillbörlig vinning av annans brottsliga förvärv','Att genom krav, överlåtelse eller på annat liknande sätt hävda en fordran som har kommit till genom brott','Att i näringsverksamhet, på ett sätt som är ägnat att försvåra ett återställande, förvärva något som skäligen kan antas vara frånhänt annan genom brott'],
 [['Att dölja den som har begått brottet','Det är skyddande av brottsling enligt 17 kap. 11 §.'],
  ['Att köpa en sak till marknadspris utan någon anledning att misstänka brott','Den som varken insåg eller hade skälig anledning att anta att brott förelåg begår inget hälerbrott.'],
  ['Att låta bli att anmäla ett fynd till polisen','Det är fyndförseelse, inte häleri.']]);
rk('v03-haleriforseelse',2,'När döms det för häleriförseelse enligt lagtexten?','9 kap. 7 §',
 ['När ett häleri eller utförselhäleri är ringa','När någon utanför näringsverksamhet, på ett sätt som är ägnat att försvåra ett återställande, förvärvar eller tar emot något som skäligen kan antas vara frånhänt annan genom brott','När någon i de fall som avses i häleribestämmelsens första stycke inte insåg men hade skälig anledning att anta att brott förelåg'],
 [['När någon i näringsverksamhet förvärvar något som skäligen kan antas vara frånhänt annan genom brott','Det är häleri enligt 9 kap. 6 § andra stycket, om brottet inte är ringa.'],
  ['När någon köper en sak utan någon anledning att misstänka brott','Då finns varken uppsåt eller oaktsamhet, och gärningen är inget brott.'],
  ['När någon döljer den som har begått brottet','Det är skyddande av brottsling enligt 17 kap. 11 §.']]);
rk('v04-utforselhaleri',2,'Vilka rekvisit har utförselhäleri enligt lagtexten?','9 kap. 6 a §',
 ['Gärningsmannen tar befattning med något som skäligen kan antas vara frånhänt annan genom brott','Befattningen sker på ett sätt som är ägnat att försvåra ett återställande','Syftet är att föra egendomen ut ur landet'],
 [['Egendomen ska ha lämnat landet',INTE('Det räcker med syftet att föra ut den.')],
  ['Gärningsmannen ska ha vetat säkert att egendomen var stulen',INTE('Det räcker att egendomen skäligen kan antas vara frånhänt annan genom brott.')],
  ['Egendomen ska vara ett fordon',INTE('Lagtexten gäller all egendom.')]]);
rk('v05-oredligt-forfarande',2,'Vilka rekvisit har oredligt förfarande enligt lagtexten?','9 kap. 8 §',
 ['Ett vilseledande','Någon förmås till en handling eller underlåtenhet','Skada för den vilseledde eller någon i vars ställe denne är'],
 [['Vinning för gärningsmannen',INTE('Det är skillnaden mot bedrägeri enligt 9 kap. 1 §.')],
  ['Olaga tvång','Tvång är medlet vid utpressning enligt 9 kap. 4 §.'],
  ['Betydande värde','Det är ett rekvisit för grovt fordringsbedrägeri enligt 9 kap. 3 a §.']]);
rk('v05-svindleri',2,'Vilka rekvisit har svindleri enligt första stycket i bestämmelsen?','9 kap. 9 §',
 ['En vilseledande uppgift','Uppgiften offentliggörs eller sprids på annat sätt bland allmänheten','Syftet är att påverka priset på en vara, ett värdepapper eller någon annan egendom'],
 [['Priset ska faktiskt ha påverkats',INTE('Det räcker med syftet att påverka priset.')],
  ['Uppgiften ska ha lämnats till en enda köpare vid en förhandling','Lagtexten kräver att uppgiften sprids bland allmänheten.'],
  ['Gärningsmannen ska ha gjort en vinst',INTE('Vinning är inget rekvisit i 9 kap. 9 §.')]]);
rk('v05-ockerpantning',2,'Vad kan en ockerpantning avse enligt lagtexten, när det tas emot för att användas som påtryckningsmedel vid krav?','9 kap. 10 §',
 ['En handling som är falsk','En handling som är upprättad för skens skull','En handling som annars är oriktig','En check utan täckning'],
 [['En pant i lös egendom som är värd mer än skulden','Det räknas inte upp i 9 kap. 10 §.'],
  ['Ett löfte om ränta som står i uppenbart missförhållande till lånet','Det är ocker enligt 9 kap. 5 §.']]);
rk('v05-angrepp-mot-tjansteman',2,'Vilka gärningar är angrepp mot tjänsteman enligt lagtexten, när de har samband med tjänstemannens myndighetsutövning?','17 kap. 2 §',
 ['Att angripa en tjänstemans närstående genom en brottslig gärning','Att angripa tjänstemannen genom en annan brottslig gärning än våld eller hot om brottslig gärning mot tjänstemannen','Att angripa tjänstemannen genom en annan otillbörlig gärning som medför lidande, skada eller annan olägenhet','Att hota tjänstemannen med en sådan otillbörlig gärning'],
 [['Att slå tjänstemannen','Våld mot tjänstemannen själv är våld eller hot mot tjänsteman enligt 17 kap. 1 §.'],
  ['Att kalla tjänstemannen något nedsättande','Det är förolämpning mot tjänsteman enligt 17 kap. 3 §.'],
  ['Att sakligt kritisera tjänstemannens beslut i en insändare','Saklig kritik är varken en brottslig eller en otillbörlig gärning.']]);
rk('forolampning-tjansteman',1,'Vilka rekvisit har förolämpning mot tjänsteman enligt lagtexten?','17 kap. 3 §',
 ['Angreppet sker vid tjänstemannens myndighetsutövning eller för att tvinga fram, hindra eller hämnas för en åtgärd vid myndighetsutövningen','Angreppet sker genom beskyllning, nedsättande uttalande eller förödmjukande beteende','Gärningen är ägnad att kränka tjänstemannens självkänsla eller värdighet'],
 [['Tjänstemannen ska faktiskt ha känt sig kränkt',INTE('Det räcker att gärningen är ägnad att kränka.')],
  ['Uttalandet ska ha fällts inför andra personer',INTE('Lagtexten ställer inget sådant krav.')],
  ['Angreppet ska innefatta hot om brottslig gärning','Då är gärningen våld eller hot mot tjänsteman enligt 17 kap. 1 §.']]);
rk('valdsamt-motstand',1,'Vilka gärningar är våldsamt motstånd enligt lagtexten, när de riktas mot en tjänsteman vid myndighetsutövning?','17 kap. 4 §',
 ['Att sätta sig till motvärn','Att annars med våld försöka hindra tjänstemannen'],
 [['Att utan våld vägra följa tjänstemannens uppmaning','Lagtexten kräver motvärn eller annat våld.'],
  ['Att springa från platsen','Att springa sin väg är varken motvärn eller våld.'],
  ['Att göra sig tung och låta sig bäras','Passivt motstånd är varken motvärn eller våld.'],
  ['Att angripa tjänstemannen med slag','Det är våld mot tjänsteman enligt 17 kap. 1 §. Våldsamt motstånd gäller bara andra fall.']]);
rk('v03-framjande-av-flykt',2,'Vilka gärningar är främjande av rymning eller flykt enligt lagtexten?','17 kap. 12 a §',
 ['Att hjälpa den som är intagen, häktad eller tagen i förvar att komma lös','Att hjälpa någon som annars med laga rätt är berövad friheten att komma lös','Att efter att en frihetsberövad person har avvikit främja flykten genom att dölja personen'],
 [['Att själv rymma från en kriminalvårdsanstalt','Det är rymning enligt 17 kap. 12 §.'],
  ['Att dölja en brottsling som aldrig har varit frihetsberövad','Det är skyddande av brottsling enligt 17 kap. 11 §.'],
  ['Att besöka en intagen i anstalt','Ett besök hjälper inte den intagne att komma lös.']]);
rk('v15-cover-overtradelse-av-myndighets-bud',2,'Vilka gärningar är överträdelse av myndighets bud enligt lagtexten?','17 kap. 13 §',
 ['Att olovligen rubba, skada eller annars förfoga över egendom som är utmätt eller tagen i beslag','Att skada eller ta bort en myndighets anslag eller försegling','Att annars olovligen öppna det som en myndighet har stängt till'],
 [['Att vägra en förrättningsman det tillträde som han eller hon har rätt att kräva','Det är hindrande av förrättning enligt andra stycket.'],
  ['Att låta bli att betala en skuld som Kronofogdemyndigheten driver in','Det räknas inte upp i 17 kap. 13 §.'],
  ['Att med våld hindra en tjänsteman vid en förrättning','Det är våld mot tjänsteman eller våldsamt motstånd enligt 17 kap. 1 och 4 §§.']]);
rk('v03-foregivande-av-allman-stallning',2,'Vilka gärningar är föregivande av allmän ställning enligt lagtexten?','17 kap. 15 §',
 ['Att obehörigen ge sig ut för att utöva myndighet','Att obehörigen bära uniform, märke eller annat tjänstetecken som ger sken av att bäraren tillhör försvarsmakten','Att obehörigen bära uniform, märke eller annat tjänstetecken som ger sken av att bäraren tillhör en annan kår i det allmännas tjänst'],
 [['Att ge sig ut för att vara läkare','En läkare utövar inte myndighet i den mening som avses i 17 kap. 15 §. Andra bestämmelser kan gälla.'],
  ['Att ge sig ut för att vara anställd på ett privat företag','Det räknas inte upp i 17 kap. 15 §.'],
  ['Att använda en annan persons identitetsuppgifter','Det är olovlig identitetsanvändning enligt 4 kap. 6 b §.']]);
rk('v05-otillborligt-verkande-vid-rostning',2,'Vilka gärningar är otillbörligt verkande vid röstning enligt lagtexten?','17 kap. 8 §',
 ['Att söka hindra omröstningen','Att söka förvanska omröstningens utgång','Att annars otillbörligen inverka på omröstningen'],
 [['Att ta emot en otillbörlig förmån för att rösta på ett visst sätt','Det är tagande av otillbörlig förmån vid röstning enligt andra stycket.'],
  ['Att obehörigen försöka ta reda på hur någon har röstat','Det är brott mot rösthemlighet enligt 17 kap. 9 §.'],
  ['Att offentligt uppmana andra att rösta på ett visst parti','Det är inte ett otillbörligt sätt att inverka på omröstningen.']]);
rk('v06-tagande-av-otillborlig-forman-vid-rostning',2,'Vilka handlingar är tagande av otillbörlig förmån vid röstning, när förmånen avser att rösta på ett visst sätt eller att inte rösta i ett allmänt ärende?','17 kap. 8 §',
 ['Att ta emot en otillbörlig förmån','Att godta ett löfte om en otillbörlig förmån','Att begära en otillbörlig förmån'],
 [['Att erbjuda någon annan en förmån för att rösta på ett visst sätt','Lagtexten om tagande av förmån gäller den som tar emot, godtar ett löfte om eller begär förmånen.'],
  ['Att rösta blankt','Det räknas inte upp i 17 kap. 8 §.'],
  ['Att obehörigen försöka ta reda på hur någon har röstat','Det är brott mot rösthemlighet enligt 17 kap. 9 §.']]);
rk('v03-vallande-till-annans-dod',1,'Vilka påståenden om vållande till annans död stämmer med lagtexten?','3 kap. 7 §',
 ['Dödsfallet orsakas av oaktsamhet','Om brottet är ringa döms till böter','Vid bedömningen av om brottet är grovt beaktas särskilt om gärningen har innefattat ett medvetet risktagande av allvarligt slag'],
 [['Oaktsamheten ska vara grov för att gärningen ska vara brott',INTE('Lagtexten anger oaktsamhet. Grov oaktsamhet krävs för framkallande av fara för annan i 9 §.')],
  ['Gärningsmannen ska ha haft uppsåt att skada','Med uppsåt att skada kan gärningen vara misshandel i förening med vållande till annans död.'],
  ['Brottet förutsätter att gärningsmannen var påverkad av alkohol',INTE('Påverkan är en omständighet som kan göra brottet grovt.')]]);
rk('v03-vallande-till-kroppsskada-eller-sjukdom',1,'Vilka rekvisit har vållande till kroppsskada eller sjukdom enligt lagtexten?','3 kap. 8 §',
 ['Gärningsmannen orsakar skadan eller sjukdomen av oaktsamhet','En annan person får en kroppsskada eller sjukdom','Skadan eller sjukdomen är inte ringa'],
 [['Gärningsmannen har uppsåt att skada','Med uppsåt är gärningen misshandel enligt 3 kap. 5 §.'],
  ['Det räcker att den andra personen får smärta','Lagtexten anger kroppsskada eller sjukdom. Smärta räknas inte upp i 3 kap. 8 §.'],
  ['Det räcker att den andra personen utsätts för fara för skada','Fara utan skada bedöms enligt 3 kap. 9 §, som kräver grov oaktsamhet.']]);
rk('v03-framkallande-av-fara-for-annan',1,'Vilka rekvisit har framkallande av fara för annan enligt lagtexten?','3 kap. 9 §',
 ['Grov oaktsamhet','Någon annan utsätts för livsfara','Någon annan utsätts för fara för svår kroppsskada','Någon annan utsätts för fara för allvarlig sjukdom'],
 [['Någon ska ha skadats',INTE('Det räcker att någon utsätts för faran.')],
  ['Det räcker med oaktsamhet som inte är grov','Lagtexten kräver grov oaktsamhet.'],
  ['Fara för skada på egendom','Det räknas inte upp i 3 kap. 9 §.']]);
rk('v04-arbetsmiljobrott',2,'Vilka påståenden om arbetsmiljöbrott stämmer med lagtexten?','3 kap. 10 §',
 ['Brottet förutsätter ett brott enligt 3 kap. 7–9 §§, alltså vållande till annans död, vållande till kroppsskada eller sjukdom eller framkallande av fara för annan','Brottet ska ha begåtts genom att någon har åsidosatt vad som enligt arbetsmiljölagen ålegat honom eller henne','Åsidosättandet kan ha skett uppsåtligen eller av oaktsamhet'],
 [['Någon ska alltid ha dött eller skadats',INTE('Också framkallande av fara för annan enligt 9 § kan vara arbetsmiljöbrott.')],
  ['Bara arbetsgivaren själv kan dömas','Lagtexten gäller den som har åsidosatt vad som ålegat honom eller henne enligt arbetsmiljölagen.'],
  ['Varje överträdelse av arbetsmiljölagen är arbetsmiljöbrott','Det krävs att ett brott enligt 3 kap. 7–9 §§ har begåtts genom åsidosättandet.']]);
rk('skadegorelse',1,'Vilka rekvisit har skadegörelse enligt lagtexten?','12 kap. 1 §',
 ['Egendom förstörs eller skadas','Det sker till men för någon annans rätt till egendomen'],
 [['Gärningsmannen tar egendomen med sig','Den som tar egendom för att tillägna sig den begår ett tillgreppsbrott.'],
  ['Skadan ska överstiga ett visst värde',INTE('Skadans storlek har betydelse för om brottet är ringa.')],
  ['Gärningen ska ha skett på allmän plats',INTE('Platsen saknar betydelse.')],
  ['Egendomen ska vara lös egendom',INTE('Också fast egendom, till exempel en byggnad, kan skadas.')]]);
rk('v03-averkan',1,'Vad kan en åverkan avse enligt lagtexten, när det tas olovligen i skog eller mark och brottet är ringa?','12 kap. 2 a §',
 ['Växande träd eller gräs','Träd som har fällts av vinden','Sten, grus eller torv som inte är bearbetat','Ris, grenar, näver eller bark från växande träd'],
 [['Ved som markägaren har huggit och staplat','Staplad ved är bearbetad. Den som tar den begår stöld eller ringa stöld.'],
  ['Redskap som har lämnats kvar i skogen','Redskap räknas inte upp i 12 kap. 2 a §. Den som tar dem begår ett tillgreppsbrott.']]);
rk('v03-tillgrepp-av-fortskaffningsmedel',1,'Vilka rekvisit har tillgrepp av fortskaffningsmedel enligt lagtexten?','8 kap. 7 §',
 ['Gärningsmannen tar och brukar fortskaffningsmedlet','Det sker olovligen','Det gäller ett motorfordon eller något annat motordrivet fortskaffningsmedel','Fortskaffningsmedlet tillhör någon annan'],
 [['Gärningsmannen har uppsåt att behålla det','Med tillägnelseuppsåt är gärningen stöld. Tillgrepp av fortskaffningsmedel gäller när gärningen inte är straffbar som stöld eller rån.'],
  ['Också en cykel utan motor omfattas','Lagtexten anger motordrivna fortskaffningsmedel. Att olovligen ta och bruka en cykel är egenmäktigt förfarande.'],
  ['Fortskaffningsmedlet ska ha varit låst',INTE('Lagtexten ställer inget sådant krav.')]]);
rk('v03-sjalvtakt',2,'Vilka påståenden om självtäkt stämmer med lagtexten?','8 kap. 9 §',
 ['Gärningsmannen vidtar en sådan åtgärd som avses i bestämmelsen om egenmäktigt förfarande','Åtgärden vidtas för att gärningsmannen själv ska ta sig rätt'],
 [['Gärningsmannen har uppsåt att tillägna sig något som han eller hon inte har rätt till','Då kan gärningen vara stöld. Självtäkt gäller den som vill ta sig rätt.'],
  ['Våld på person ska ha använts',INTE('Lagtexten ställer inget sådant krav.')],
  ['Den som har rätt till en sak får alltid ta tillbaka den själv','Den som själv tar sig rätt genom en åtgärd som avses i 8 kap. 8 § döms för självtäkt.'],
  ['Brottet kan bara begås mot en närstående',INTE('Lagtexten ställer inget sådant krav.')]]);
rk('v03-olovlig-energiavledning',1,'Vad kan en olovlig energiavledning avse enligt lagtexten?','8 kap. 10 §',
 ['Elektrisk kraft','Värmeenergi ur ett rörledningssystem för uppvärmning','Värmeenergi till ett rörledningssystem för kylning'],
 [['Bensin ur en bils tank','Bensin är en sak. Den som tar den begår stöld eller ringa stöld.'],
  ['Vatten ur en kommunal vattenledning','Vatten räknas inte upp i 8 kap. 10 §.'],
  ['Ved ur en vedbod','Ved är en sak. Den som tar den begår stöld eller ringa stöld.']]);

// ---------- Rekvisit för fler brott (2.12): BrB 4 kap. och knivlagen ----------
rk('v03-olaga-frihetsberovande',1,'På vilka sätt kan ett olaga frihetsberövande begås enligt lagtexten?','4 kap. 2 §',
 ['Att föra bort någon','Att spärra in någon','Att på annat sätt beröva någon friheten'],
 [['Att föra bort någon med uppsåt att öva utpressning','Med det uppsåtet är gärningen människorov enligt 4 kap. 1 §.'],
  ['Att tvinga någon att göra något genom hot om brottslig gärning, utan att friheten berövas','Det är olaga tvång enligt 4 kap. 4 §.'],
  ['Att följa efter någon på gatan','Den som följs efter är inte berövad friheten. Gärningen kan vara ofredande.']]);
rk('v15-family-aktenskapstvang',2,'Med vilka medel kan ett äktenskapstvång begås mot en vuxen enligt lagtexten?','4 kap. 4 c §',
 ['Olaga tvång','Utnyttjande av utsatt belägenhet','Vilseledande om att ett äktenskap ingås','Vilseledande om förutsättningarna för äktenskapets upplösning'],
 [['Övertalning utan tvång, utnyttjande eller vilseledande','Övertalning räknas inte upp i 4 kap. 4 c § när personen har fyllt arton år.'],
  ['Löfte om en gåva','Det räknas inte upp i 4 kap. 4 c §.'],
  ['Utnyttjande av någons lättsinne','Lättsinne är ett rekvisit för ocker i 9 kap. 5 §.']]);
rk('v15-family-barnaktenskapsbrott',2,'Vilka påståenden om barnäktenskapsbrott stämmer med lagtexten?','4 kap. 4 c §',
 ['Brottet gäller en person som inte har fyllt arton år','Det räcker att gärningsmannen förmår barnet att ingå äktenskapet, utan tvång eller vilseledande','Det räcker att gärningsmannen tillåter barnet att ingå äktenskapet','Också en äktenskapsliknande förbindelse enligt regler som gäller inom en grupp omfattas','Det räcker att gärningsmannen är oaktsam i fråga om barnets ålder'],
 [['Olaga tvång ska alltid ha använts',INTE('För barn räcker det att förmå eller tillåta.')],
  ['Barnet ska vara under femton år','Bestämmelsen gäller den som inte har fyllt arton år.'],
  ['Äktenskapet ska ha ingåtts i Sverige',INTE('Lagtexten gäller äktenskap som är giltigt i någon av de stater som anges.')]]);
rk('v15-family-aktenskapsresebrott',2,'Vilka rekvisit har äktenskapsresebrott mot en vuxen enligt lagtexten?','4 kap. 4 d §',
 ['Personen förmås att resa till en annan stat än den där han eller hon bor','Det sker genom olaga tvång, utnyttjande av utsatt belägenhet eller vilseledande','Syftet är att personen där ska utsättas för äktenskapstvång'],
 [['Äktenskapet ska ha ingåtts',INTE('Det räcker att personen förmås att resa i det syftet.')],
  ['Resan ska gå till ett land utanför Europeiska unionen',INTE('Lagtexten anger en annan stat än den där personen bor.')],
  ['Gärningsmannen ska själv följa med på resan',INTE('Lagtexten ställer inget sådant krav.')]]);
rk('v15-family-aktenskapsresebrott-mot-barn',2,'Vilka påståenden om äktenskapsresebrott mot barn stämmer med lagtexten?','4 kap. 4 d §',
 ['Brottet gäller en person som inte har fyllt arton år','Det räcker att gärningsmannen förmår eller tillåter barnet att resa, utan tvång eller vilseledande','Resan ska gå till en annan stat än den där barnet bor','Syftet ska vara att barnet ska utsättas för en sådan gärning som anges i bestämmelsen om barnäktenskapsbrott','Det räcker att gärningsmannen är oaktsam i fråga om barnets ålder'],
 [['Olaga tvång ska alltid ha använts',INTE('För barn räcker det att förmå eller tillåta.')],
  ['Äktenskapet ska ha ingåtts',INTE('Det räcker att barnet förmås eller tillåts att resa i det syftet.')]]);
rk('v15-hedersfortryck',2,'Vilka rekvisit har hedersförtryck enligt lagtexten?','4 kap. 4 e §',
 ['Gärningarna är brott enligt 3–6 eller 12 kap. brottsbalken eller 24 § lagen om kontaktförbud, eller straffbara förstadier till sådana brott','Ett motiv har varit att bevara eller återupprätta en persons, familjs, släkts eller annan liknande grupps heder','Var och en av gärningarna har utgjort led i en upprepad kränkning av personens integritet','Gärningarna har varit ägnade att allvarligt skada personens självkänsla'],
 [['Gärningsmannen och den utsatta ska vara närstående',INTE('Det är ett rekvisit för grov fridskränkning i 4 kap. 4 a §, inte för hedersförtryck.')],
  ['Hedern ska ha varit det enda motivet','Lagtexten anger att ett motiv ska ha varit att bevara eller återupprätta hedern.'],
  ['Den utsatta ska vara en kvinna',INTE('Lagtexten gäller gärningar mot en person.')]]);
rk('v03-grov-kvinnofridskrankning',2,'Vad krävs, utöver rekvisiten för grov fridskränkning, för att gärningarna ska vara grov kvinnofridskränkning enligt lagtexten?','4 kap. 4 a §',
 ['Gärningarna har begåtts av en man mot en kvinna','Han är eller har varit gift med henne, eller bor eller har bott tillsammans med henne under äktenskapsliknande förhållanden'],
 [['Paret ska ha gemensamma barn',INTE('Lagtexten ställer inget sådant krav.')],
  ['Det räcker att de är ett par utan att ha bott tillsammans','Lagtexten kräver äktenskap eller samboende. Annars kan gärningarna vara grov fridskränkning.'],
  ['Minst en av gärningarna ska vara ett grovt brott',INTE('Lagtexten ställer inget sådant krav.')],
  ['Förhållandet ska bestå när gärningarna begås',INTE('Också den som har varit gift eller har bott tillsammans med kvinnan omfattas.')]]);
rk('v15-oskuldskontroll',2,'Vilka rekvisit har oskuldskontroll enligt lagtexten?','4 kap. 4 f §',
 ['Gärningsmannen undersöker någon annans kvinnliga könsorgan','Syftet är att bedöma om personen har haft, eller framstår som att ha haft, vaginalt samlag eller deltagit i jämförbara penetrerande sexuella handlingar','Bedömningen kan göras för egen eller annans del'],
 [['Undersökningen ska ha skett mot personens vilja',INTE('Lagtexten ställer inget sådant krav.')],
  ['Gärningsmannen ska vara legitimerad hälso- och sjukvårdspersonal',INTE('Lagtexten gäller den som undersöker.')],
  ['Ett intyg ska ha utfärdats',INTE('Att intyga är ett eget brott enligt 4 kap. 4 g §.')]]);
rk('v15-intygande-av-sexuell-oskuld',2,'Vilka påståenden om intygande av sexuell oskuld stämmer med lagtexten?','4 kap. 4 g §',
 ['Intygandet kan vara skriftligt','Intygandet kan vara muntligt','Intygandet sker med hänvisning till det kvinnliga könsorganets beskaffenhet','Det är straffbart att intyga att någon har haft vaginalt samlag','Det är straffbart att intyga att någon inte har haft vaginalt samlag'],
 [['Intyget ska ha utfärdats mot betalning',INTE('Lagtexten ställer inget sådant krav.')],
  ['Bara läkare kan begå brottet',INTE('Lagtexten gäller den som intygar.')]]);
rk('v03-olovlig-identitetsanvandning',1,'Vilka rekvisit har olovlig identitetsanvändning enligt lagtexten?','4 kap. 6 b §',
 ['Gärningsmannen använder olovligen en annan persons identitetsuppgifter','Gärningsmannen utger sig för att vara den personen','Det ger upphov till skada eller olägenhet för den personen'],
 [['Gärningsmannen ska ha gjort en ekonomisk vinst',INTE('Vinning är inget rekvisit i 4 kap. 6 b §.')],
  ['Identitetsuppgifterna ska ha kommit över genom brott',INTE('Lagtexten kräver att användningen är olovlig.')],
  ['Uppgifterna ska gälla ett företag','Att utge sig för att företräda en juridisk person är företagskapning enligt 9 kap. 3 d §.']]);
rk('olaga-intrang',1,'Var kan ett olaga intrång begås enligt lagtexten, när platsen inte är någons bostad eller hör till en bostad?','4 kap. 6 §',
 ['I en byggnad','På ett fartyg','På en gårdsplan','På en annan liknande plats'],
 [['I någon annans bostad','Det är hemfridsbrott enligt första stycket.'],
  ['I en trädgård som tillhör en bostad','Det är hemfridsbrott enligt första stycket.'],
  ['På en åker','En åker är inte en sådan plats som avses i 4 kap. 6 §. Gärningen kan vara tagande av olovlig väg.']]);
rk('ofredande',1,'På vilka sätt kan ett ofredande begås enligt lagtexten, när gärningen är ägnad att kränka den utsattes frid på ett kännbart sätt?','4 kap. 7 §',
 ['Att fysiskt antasta någon','Att utsätta någon för störande kontakter','Att utsätta någon för annat hänsynslöst agerande'],
 [['Att hota någon med brottslig gärning så att personen blir allvarligt rädd','Det är olaga hot enligt 4 kap. 5 §.'],
  ['Att tillfoga någon smärta','Det är misshandel enligt 3 kap. 5 §.'],
  ['Att sprida en nakenbild på någon','Det är olaga integritetsintrång enligt 4 kap. 6 c §.']]);
rk('v15-uppmaning-till-sjalvmord',2,'Vilka påståenden om uppmaning till självmord stämmer med lagtexten?','4 kap. 7 a §',
 ['Gärningsmannen uppmanar någon att begå självmord eller utövar på annat liknande sätt psykisk påverkan','Gärningen ska vara ägnad att medföra en inte obetydlig fara för självmord','Om gärningen är mindre allvarlig döms inte till ansvar'],
 [['Personen ska ha försökt ta sitt liv',INTE('Det räcker att gärningen är ägnad att medföra fara för en sådan handling.')],
  ['Uppmaningen ska ha framförts offentligt',INTE('Lagtexten ställer inget sådant krav.')],
  ['Också uppmaningar att skada sig själv utan att ta sitt liv omfattas','Lagtexten gäller uppmaning att begå självmord.']]);
rk('v03-brytande-av-post-eller-telehemlighet',2,'Vilka rekvisit har brytande av post- eller telehemlighet enligt lagtexten?','4 kap. 8 §',
 ['Gärningsmannen bereder sig olovligen tillgång till ett meddelande','Meddelandet förmedlas av ett post- eller telebefordringsföretag','Meddelandet förmedlas som postförsändelse eller i ett elektroniskt kommunikationsnät'],
 [['Meddelandet ska ha spridits vidare',INTE('Det räcker att bereda sig tillgång till det.')],
  ['Också ett brev som mottagaren redan har fått och lagt i en låst låda omfattas','Då förmedlas brevet inte längre. Gärningen är intrång i förvar enligt 4 kap. 9 §.'],
  ['Gärningsmannen ska vara anställd vid befordringsföretaget',INTE('Lagtexten ställer inget sådant krav.')]]);
rk('v03-intrang-i-forvar',2,'Vilka gärningar är intrång i förvar enligt lagtexten, när de inte är brytande av post- eller telehemlighet?','4 kap. 9 §',
 ['Att olovligen bryta ett brev','Att olovligen bereda sig tillgång till något som förvaras förseglat','Att olovligen bereda sig tillgång till något som förvaras under lås','Att olovligen bereda sig tillgång till något som annars förvaras tillslutet'],
 [['Att läsa ett öppet vykort som ligger framme på ett bord','Vykortet är varken förseglat, låst eller tillslutet.'],
  ['Att olovligen gå in i någons bostad','Det är hemfridsbrott enligt 4 kap. 6 §.'],
  ['Att olovligen bereda sig tillgång till uppgifter i en dator','Det är dataintrång enligt 4 kap. 9 c §.']]);
rk('v03-olovlig-avlyssning',2,'Vad kan en olovlig avlyssning avse enligt lagtexten, när den görs i hemlighet med ett tekniskt hjälpmedel för återgivning av ljud?','4 kap. 9 a §',
 ['Tal i enrum','Samtal mellan andra','Förhandlingar vid ett sammanträde som allmänheten inte har tillträde till och som gärningsmannen inte själv deltar i'],
 [['Ett samtal som gärningsmannen själv deltar i','Den som själv deltar i samtalet omfattas inte av 4 kap. 9 a §.'],
  ['Ett offentligt möte som allmänheten har tillträde till','Lagtexten gäller sammankomster som allmänheten inte har tillträde till.'],
  ['Ett samtal som gärningsmannen råkar höra genom en vägg utan något hjälpmedel','Lagtexten kräver ett tekniskt hjälpmedel för återgivning av ljud.']]);
rk('v15-brb4-9b',2,'Vilka brott kan förberedelsebrottet i 4 kap. 9 b § avse, när någon anbringar ett tekniskt hjälpmedel?','4 kap. 9 b §',
 ['Brytande av telehemlighet','Kränkande fotografering','Olovlig avlyssning'],
 [['Dataintrång','Dataintrång räknas inte upp i 4 kap. 9 b §.'],
  ['Hemfridsbrott','Hemfridsbrott räknas inte upp i 4 kap. 9 b §.'],
  ['Olaga integritetsintrång','Olaga integritetsintrång räknas inte upp i 4 kap. 9 b §.']]);

rk('inbrottsstold',1,'Vilka påståenden om inbrottsstöld stämmer med lagtexten?','8 kap. 4 a §',
 ['Gärningen ska uppfylla rekvisiten för stöld','Stölden ska ha skett efter intrång i en bostad eller ett annat liknande boende','Om gärningen med hänsyn till integritetskränkningen eller omständigheterna i övrigt är av mindre allvarlig art döms inte för inbrottsstöld'],
 [['Ett lås eller ett fönster ska ha brutits upp',INTE('Lagtexten kräver intrång, inte att något bryts upp.')],
  ['Också stöld efter intrång i en butik är inbrottsstöld','Lagtexten gäller bostad eller annat liknande boende. Stöld efter inbrott i en butik kan vara grov stöld.'],
  ['Det stulna ska ha ett betydande värde',INTE('Lagtexten ställer inget krav på värdet.')]]);
rk('v03-mord',1,'Vilka omständigheter ska enligt lagtexten särskilt beaktas som skäl för livstids fängelse vid mord?','3 kap. 1 §',
 ['Gärningen har föregåtts av noggrann planering','Gärningen har präglats av särskild förslagenhet','Gärningen har syftat till att främja eller dölja annan brottslighet','Gärningen har inneburit svårt lidande för offret'],
 [['Gärningsmannen har tidigare dömts för våldsbrott','Det räknas inte upp i 3 kap. 1 §.'],
  ['Gärningsmannen har förnekat brottet','Det räknas inte upp i 3 kap. 1 §.'],
  ['Offret var en närstående','Det räknas inte upp i 3 kap. 1 §.']]);
rk('v03-barnadrap',2,'Vilka rekvisit har barnadråp enligt lagtexten?','3 kap. 3 §',
 ['Gärningsmannen är en kvinna som dödar sitt eget barn','Det sker vid födelsen eller annars under en tid då hon på grund av nedkomsten är i ett särskilt tillstånd','Hon befinner sig i upprivet sinnestillstånd eller i svårt trångmål'],
 [['Också barnets pappa kan dömas för barnadråp','Lagtexten gäller en kvinna som dödar sitt barn.'],
  ['Barnet ska vara under ett år',INTE('Lagtexten anger ingen ålder utan knyter tiden till nedkomsten.')],
  ['Dödandet ska ha skett av oaktsamhet','Barnadråp är ett uppsåtligt brott. Oaktsamt dödande är vållande till annans död.']]);
rk('v03-oaktsamt-sexuellt-overgrepp',2,'Vilka rekvisit har oaktsamt sexuellt övergrepp enligt lagtexten?','6 kap. 3 §',
 ['Gärningen är en sådan som avses i bestämmelsen om sexuellt övergrepp','Den andra personen deltar inte frivilligt','Gärningsmannen är grovt oaktsam beträffande att den andra personen inte deltar frivilligt'],
 [['Gärningsmannen har uppsåt till att den andra personen inte deltar frivilligt','Med uppsåt är gärningen sexuellt övergrepp enligt 6 kap. 2 §.'],
  ['Gärningsmannen är oaktsam, även om oaktsamheten inte är grov','Lagtexten kräver grov oaktsamhet.'],
  ['Handlingen ska vara ett samlag eller jämförlig med samlag','Då är gärningen oaktsam våldtäkt enligt 6 kap. 1 a §.']]);
rk('v15-oaktsam-uppmaning-till-sjalvmord',2,'Vilka påståenden om oaktsam uppmaning till självmord stämmer med lagtexten?','4 kap. 7 a §',
 ['Gärningsmannen uppmanar någon att begå självmord eller utövar på annat liknande sätt psykisk påverkan','Gärningsmannen saknar uppsåt men är oaktsam beträffande de omständigheter som gör att gärningen är ägnad att medföra en inte obetydlig fara för självmord','Om gärningen är mindre allvarlig döms inte till ansvar'],
 [['Oaktsamheten ska vara grov',INTE('Lagtexten anger oaktsamhet.')],
  ['Personen ska ha försökt ta sitt liv',INTE('Det räcker att gärningen är ägnad att medföra fara för en sådan handling.')],
  ['Uppmaningen ska ha uttalats av misstag','Oaktsamheten gäller de omständigheter som gör gärningen farlig, inte själva uppmaningen.']]);
rk('v04-grovt-sexuellt-ofredande-mot-barn',2,'Vilka omständigheter ska enligt lagtexten särskilt beaktas vid bedömningen av om ett sexuellt ofredande mot barn är grovt?','6 kap. 10 §',
 ['Fler än en har förgripit sig på offret','Fler än en har på annat sätt deltagit i övergreppet','Gärningsmannen har med hänsyn till offrets låga ålder visat särskild hänsynslöshet','Gärningsmannen har av någon annan omständighet visat särskild hänsynslöshet'],
 [['Gärningen har begåtts på allmän plats','Det räknas inte upp i 6 kap. 10 §.'],
  ['Gärningsmannen har tidigare dömts för sexualbrott','Det räknas inte upp i 6 kap. 10 §.'],
  ['Ersättning har lämnats till barnet','Det räknas inte upp i 6 kap. 10 §. Ersättning hör till 6 kap. 9 §.']]);
rk('ringa-stold',1,'Vad ska enligt lagtexten beaktas vid bedömningen av om en stöld är ringa?','8 kap. 2 §',
 ['Det tillgripnas värde','Övriga omständigheter vid brottet'],
 [['Om gärningsmannen har erkänt','Lagtexten anger värdet och omständigheterna vid brottet.'],
  ['Om gärningsmannen är tidigare ostraffad','Lagtexten anger värdet och omständigheterna vid brottet.'],
  ['Om det tillgripna har lämnats tillbaka efteråt','Lagtexten anger värdet och omständigheterna vid brottet.'],
  ['Om målsäganden vill att brottet ska åtalas','Lagtexten anger värdet och omständigheterna vid brottet.']]);


// ---------- Typexempel för brott som saknade sådana (2.12) ----------
ny('grovt-knivbrott',[
te(2,'En nittonåring står en lördagskväll i kön till en nattklubb med en machete innanför jackan och två stiletter i fickorna. Strax innan har han bråkat med en grupp som står längre fram i kön, och han har sagt till en vän att han tänker ge igen.','@grovt-knivbrott','Flera av de omständigheter som 4 § knivlagen räknar upp finns här: föremålen innehas i ett sammanhang där de kan befaras komma till användning vid angrepp på någons liv eller hälsa, en machete är av särskilt farlig beskaffenhet och innehavet avser flera föremål.',[
 ['@knivbrott','Innehavet avser flera föremål, ett av dem särskilt farligt, i ett sammanhang där de kan befaras användas mot någon. Då är brottet grovt.'],
 ['@v03-olaga-hot','Han har inte uttalat något till gruppen. Det straffbara är innehavet på allmän plats.'],
 ['Inget brott, eftersom han inte har tagit fram föremålen','Redan innehavet på allmän plats är straffbart enligt 1 och 4 §§ knivlagen.']],'knivlagen 4 §')]);
ny('v05-grov-olovlig-befattning-med-betalningsverktyg',[
te(3,'Två män driver under ett år en verkstad där de med kopierade kortuppgifter tillverkar flera hundra falska betalkort. Korten säljs löpande till ett nätverk som använder dem för kontantuttag.','@v05-grov-olovlig-befattning-med-betalningsverktyg','Att för bedräglig användning framställa falska betalningsverktyg är straffbart enligt 9 kap. 3 c §. Gärningen har ingått i en brottslighet som utövats i organiserad form och systematiskt, vilket lagtexten anger som skäl för grovt brott.',[
 ['@v05-olovlig-befattning-med-betalningsverktyg','Tillverkningen har pågått systematiskt i ett år, i organiserad form och i stor omfattning. Då är brottet grovt.'],
 ['@grovt-bedrageri','Männen har inte själva vilselett någon eller gjort uttagen. Deras gärning är att framställa de falska korten.'],
 ['@v03-haleri','Korten är inte frånhända någon genom brott. De är falska och tillverkade av männen själva.']],'BrB 9:3 c')]);
ny('v04-grovt-utnyttjande-av-barn-for-sexuell-posering',[
te(3,'En idrottstränare får under tre år ett trettiotal pojkar mellan nio och tretton år i sina lag att, en och en och vid upprepade tillfällen, posera nakna i sexuella ställningar inför honom. Han säger att de annars inte får spela matcher. Han rör inte vid pojkarna.','@v04-grovt-utnyttjande-av-barn-for-sexuell-posering','Han främjar och utnyttjar att barn under femton år utför sexuell posering. Det har skett i större omfattning och inneburit ett hänsynslöst utnyttjande av barnen, vilket 6 kap. 8 § anger som skäl för grovt brott.',[
 ['@v03-utnyttjande-av-barn-for-sexuell-posering','Omfattningen, tiden och utnyttjandet av tränarrollen gör brottet grovt.'],
 ['@v04-sexuellt-ofredande-mot-barn','Sexuellt ofredande mot barn gäller bara när gärningen inte är straffbar enligt de tidigare bestämmelserna i kapitlet. Sexuell posering regleras i 8 §.'],
 ['@v03-sexuellt-overgrepp-mot-barn','Han genomför ingen sexuell handling med pojkarna. De poserar inför honom.']],'BrB 6:8')]);
ny('v03-oaktsamt-sexuellt-overgrepp',[
te(3,'På en fest smeker en man en kvinnas könsorgan innanför trosorna medan hon ligger tyst och stilla i en soffa med slutna ögon efter att ha druckit mycket. Hon deltar inte frivilligt. Det kan inte visas att han förstod det eller var likgiltig för det, men han insåg att det fanns en klar risk och lät bli att ta reda på hur det var.','@v03-oaktsamt-sexuellt-overgrepp','Handlingen är en annan sexuell handling än samlag. Uppsåt till att hon inte deltog frivilligt kan inte visas, men han tog medvetet en klar risk och var därmed grovt oaktsam. Då döms enligt 6 kap. 3 §.',[
 ['@v03-sexuellt-overgrepp','Sexuellt övergrepp kräver uppsåt till att personen inte deltar frivilligt, och det kan inte visas.'],
 ['@v03-oaktsam-valdtakt','Handlingen är inte ett samlag eller jämförlig med samlag.'],
 ['@v03-sexuellt-ofredande','Han har genomfört en sexuell handling med henne. Sexuellt ofredande gäller bara andra fall.']],'BrB 6:3')]);
ny('v15-oaktsam-uppmaning-till-sjalvmord',[
te(3,'En man skriver i ett meddelande till en bekant att hon borde ta livet av sig. Hon har kort dessförinnan berättat för honom att hon mår mycket dåligt och har haft sådana tankar, och uppmaningen är ägnad att medföra en inte obetydlig fara för att hon gör det. Det kan inte visas att han förstod hur allvarligt läget var, men han borde ha förstått det av vad hon hade berättat.','@v15-oaktsam-uppmaning-till-sjalvmord','Uppmaningen var ägnad att medföra en inte obetydlig fara för självmord. Han hade inte uppsåt till de omständigheter som gjorde den farlig men var oaktsam i fråga om dem. Då döms enligt 4 kap. 7 a § andra stycket.',[
 ['@v15-uppmaning-till-sjalvmord','Det uppsåtliga brottet kräver uppsåt också till de omständigheter som gör uppmaningen farlig, och det kan inte visas.'],
 ['@ofredande','Uppmaningen var ägnad att medföra fara för självmord, och då gäller den särskilda bestämmelsen i 4 kap. 7 a §.'],
 ['Inget brott, eftersom han saknade uppsåt','Också den som är oaktsam i fråga om de omständigheter som gör uppmaningen farlig döms enligt 4 kap. 7 a § andra stycket.']],'BrB 4:7 a')]);

// ---------- BrB 5 och 7 kap. (2.12): ärekränkning och brott mot familj ----------
// Typexemplen är egna och följer direkt av lagtexten. Lydelse den 1 januari 2027.
const tx=(id,n,q,why,d,ref)=>ny(id,[te(n,q,'@'+id,why,d,'BrB '+ref)]);
const FARRE_EGNA='Egna typexempel som följer direkt av lagtexten. Ingen praxis är läst för brottet, och fler exempel skulle kräva bedömningar som lagtexten inte avgör.';
rk('v03-fortal',1,'Vilka uppgifter om någon kan vara förtal enligt lagtexten, när de lämnas till andra?','5 kap. 1 §',
 ['En uppgift som pekar ut personen som brottslig','En uppgift som pekar ut personen som klandervärd i sitt levnadssätt','En annan uppgift som är ägnad att utsätta personen för andras missaktning'],
 [['Bara uppgifter som är osanna','Också en sann uppgift kan vara förtal, om det inte var försvarligt att lämna den.'],
  ['Bara uppgifter som faktiskt har skadat personens anseende','Det räcker att uppgiften är ägnad att utsätta personen för andras missaktning.'],
  ['Ett skällsord som riktas direkt till personen utan att någon annan hör det','Det är inte en uppgift som lämnas till andra. Gärningen kan vara förolämpning enligt 5 kap. 3 §.']]);
rk('v03-fortal',2,'När är den som har lämnat en nedsättande uppgift om någon fri från ansvar för förtal enligt lagtexten? Markera det som krävs.','5 kap. 1 §',
 ['Han eller hon var skyldig att uttala sig, eller det var annars försvarligt att lämna uppgift i saken','Han eller hon visar att uppgiften var sann eller att det fanns skälig grund för den'],
 [['Det räcker alltid att uppgiften var sann','Det krävs också att det var försvarligt att lämna uppgiften.'],
  ['Uppgiften lämnades i ett slutet sällskap','Det räknas inte upp i 5 kap. 1 §.'],
  ['Den som lämnade uppgiften har bett om ursäkt efteråt','Det räknas inte upp i 5 kap. 1 §.'],
  ['Den utpekade är en offentlig person','Det räknas inte upp i 5 kap. 1 §.']]);
tx('v03-fortal',1,'En man berättar för fem arbetskamrater i fikarummet att en namngiven kollega brukar ta pengar ur kassan. Han har hittat på alltihop för att kollegan inte ska få en tjänst som de båda har sökt.','Han pekar ut kollegan som brottslig inför andra. Uppgiften är ägnad att utsätta kollegan för andras missaktning, och det var inte försvarligt att lämna den.',[
 ['@v03-forolampning','Förolämpning gäller andra fall än förtal. Här lämnas en uppgift om brott till andra personer.'],
 ['Falsk tillvitelse','Falsk tillvitelse förutsätter att uppgiften lämnas till åklagare, polis eller en annan myndighet.'],
 ['Inget brott, eftersom uppgiften bara spreds på arbetsplatsen','Det räcker att uppgiften lämnas till andra och är ägnad att utsätta personen för deras missaktning.']],'5:1');
tx('v03-fortal',2,'En kvinna säger till grannarna i trappuppgången att mannen på tredje våningen har suttit i fängelse för att ha slagit sina barn. Det är inte sant, och hon vet det.','Hon pekar ut mannen som brottslig inför grannarna. Uppgiften är ägnad att utsätta honom för deras missaktning.',[
 ['@v03-forolampning','Hon riktar sig inte till mannen utan lämnar en uppgift om honom till andra.'],
 ['@ofredande','Hon utsätter inte mannen för störande kontakter. Hon sprider en uppgift om honom.'],
 ['@v03-grovt-fortal','Uppgiften spreds till ett fåtal grannar. Inget tyder på en sådan spridning eller skada som gör brottet grovt.']],'5:1');
ny('v03-fortal',[ibq(2,'En förskollärare ser blåmärken på ett barn och hör barnet berätta att pappan slår. Hon anmäler sin oro till socialnämnden, som hon enligt lag är skyldig att göra. Utredningen visar senare att pappan inte hade slagit barnet.','Hon var skyldig att uttala sig och hade skälig grund för uppgiften. Då döms inte till ansvar enligt 5 kap. 1 § andra stycket.',[
 ['@v03-fortal','Hon var skyldig att anmäla och hade skälig grund för uppgiften. Då är hon fri från ansvar.'],
 ['@v03-grovt-fortal','Hon var skyldig att anmäla och hade skälig grund för uppgiften. Då är hon fri från ansvar.'],
 ['Falsk tillvitelse','Hon trodde på uppgiften och hade skäl för den. Hon ville inte få en oskyldig fälld.']],'BrB 5:1'),
{t:'atal',n:2,q:'Vem får väcka åtal för förtal mot en vuxen?',a:[
 ['Målsäganden, och åklagaren om målsäganden anger brottet och åtal är påkallat från allmän synpunkt','Det följer av 5 kap. 5 §. Huvudregeln är att bara målsäganden får åtala.'],
 ['Åklagaren, på samma sätt som vid andra brott','Förtal hör till de brott som som huvudregel bara målsäganden får åtala.'],
 ['Bara målsäganden, och åklagaren får aldrig väcka åtal','Åklagaren får väcka åtal för förtal om målsäganden anger brottet och åtal är påkallat från allmän synpunkt.'],
 ['Åklagaren, men bara om brottet är grovt','Åklagarens rätt gäller både förtal och grovt förtal.']],s:'BrB 5:5'}]);
rk('v03-grovt-fortal',2,'Vad ska enligt lagtexten särskilt beaktas vid bedömningen av om ett förtal är grovt, när det gäller om gärningen var ägnad att medföra allvarlig skada?','5 kap. 2 §',
 ['Uppgiftens innehåll','Sättet för spridningen','Omfattningen av spridningen'],
 [['Om den som spred uppgiften tidigare är dömd','Det räknas inte upp i 5 kap. 2 §.'],
  ['Om den utpekade har begärt skadestånd','Det räknas inte upp i 5 kap. 2 §.'],
  ['Om uppgiften lämnades av hämnd','Det räknas inte upp i 5 kap. 2 §.']]);
tx('v03-grovt-fortal',2,'En man lägger ut ett inlägg på ett öppet konto med 60 000 följare. Inlägget innehåller namn och bild på en lärare och påståendet att läraren har förgripit sig sexuellt på elever. Mannen har hittat på det. Inlägget delas vidare flera tusen gånger.','Uppgiften pekar ut läraren som skyldig till mycket allvarliga brott och har fått en mycket stor spridning. Gärningen var ägnad att medföra allvarlig skada, och då är förtalet grovt.',[
 ['@v03-fortal','Uppgiftens innehåll och den mycket stora spridningen gör brottet grovt.'],
 ['@v03-forolampning','Mannen lämnar en uppgift om brott till andra. Det är förtal, inte förolämpning.'],
 ['@v03-olaga-integritetsintrang','Olaga integritetsintrång gäller vissa känsliga uppgifter och bilder, till exempel om sexualliv eller hälsa. Här pekas läraren ut som brottslig.']],'5:2');
farre['v03-grovt-fortal']=FARRE_EGNA;farre['v03-fortal']=FARRE_EGNA;
rk('v03-forolampning',1,'Vilka rekvisit har förolämpning enligt lagtexten?','5 kap. 3 §',
 ['Gärningen riktas mot någon annan','Den består i beskyllning, nedsättande uttalande eller förödmjukande beteende','Den är ägnad att kränka den andres självkänsla eller värdighet'],
 [['Den andre ska faktiskt ha känt sig kränkt',INTE('Det räcker att gärningen är ägnad att kränka.')],
  ['Uttalandet ska ha fällts inför andra personer',INTE('Lagtexten ställer inget sådant krav.')],
  ['Uttalandet ska ha upprepats vid flera tillfällen',INTE('Lagtexten ställer inget sådant krav.')]]);
tx('v03-forolampning',1,'Efter en knattematch går en pappa fram till den sextonåriga domaren och skriker rakt i ansiktet på honom att han är en ”värdelös jävla idiot” och ”ett äckel”.','Pappan riktar nedsättande uttalanden mot domaren, och de är ägnade att kränka hans självkänsla och värdighet.',[
 ['@v03-fortal','Pappan lämnar ingen uppgift om domaren till andra. Han riktar skällsord mot honom.'],
 ['@v03-olaga-hot','Pappan hotar inte med någon brottslig gärning.'],
 ['@forolampning-tjansteman','En fotbollsdomare utövar inte myndighet.']],'5:3');
tx('v03-forolampning',2,'En man skickar ett meddelande till sin tidigare flickvän: ”Du är en ful och värdelös människa som ingen någonsin kommer att kunna älska.” Han skickar inget mer.','Meddelandet är ett nedsättande uttalande som riktas mot henne och är ägnat att kränka hennes självkänsla.',[
 ['@ofredande','Ett enstaka meddelande är inte sådana störande kontakter som avses i 4 kap. 7 §.'],
 ['@v03-fortal','Han lämnar ingen uppgift om henne till andra.'],
 ['@psykiskt-vald','Psykiskt våld kräver upprepade kränkningar.']],'5:3');
farre['v03-forolampning']=FARRE_EGNA;
rk('v05-tvegifte',1,'Vilka gärningar är tvegifte enligt lagtexten?','7 kap. 1 §',
 ['Att som gift ingå ett nytt äktenskap','Att som ogift ingå äktenskap med någon som är gift'],
 [['Att som partner i ett registrerat partnerskap ingå äktenskap','Det är olovligt ingående av äktenskap enligt 7 kap. 1 § andra stycket.'],
  ['Att som gift flytta ihop med en ny partner utan att gifta sig','Lagtexten gäller den som ingår äktenskap.'],
  ['Att som gift förlova sig med någon annan','Lagtexten gäller den som ingår äktenskap.'],
  ['Att tvinga någon att ingå äktenskap','Det är äktenskapstvång enligt 4 kap. 4 c §.']]);
tx('v05-tvegifte',1,'En man är gift, och äktenskapet är inte upplöst. Han gifter sig med en annan kvinna.','Den som är gift och ingår ett nytt äktenskap döms enligt 7 kap. 1 § första stycket.',[
 ['@v05-olovligt-ingaende-av-aktenskap','Det brottet gäller den som är partner i ett registrerat partnerskap.'],
 ['@v15-family-aktenskapstvang','Ingen har tvingats eller vilseletts att ingå äktenskapet.'],
 ['@v05-forvanskande-av-familjestallning','Det brottet gäller barns och andras familjeställning genom till exempel oriktig anmälan till myndighet.']],'7:1');
tx('v05-tvegifte',2,'En ogift kvinna vet att mannen hon ska gifta sig med fortfarande är gift med en annan. Hon gifter sig med honom ändå.','Också den som är ogift och ingår äktenskap med någon som är gift döms enligt 7 kap. 1 § första stycket.',[
 ['@v05-olovligt-ingaende-av-aktenskap','Det brottet gäller den som är partner i ett registrerat partnerskap.'],
 ['Inget brott, eftersom hon själv är ogift','Lagtexten gäller också den ogifta som ingår äktenskap med någon som är gift.'],
 ['@v15-family-aktenskapstvang','Ingen har tvingats eller vilseletts att ingå äktenskapet.']],'7:1');
farre['v05-tvegifte']=FARRE_EGNA;
tx('v05-olovligt-ingaende-av-aktenskap',1,'En man är partner i ett registrerat partnerskap som inte är upplöst. Han gifter sig med en kvinna.','Den som är partner i ett registrerat partnerskap och ingår äktenskap döms enligt 7 kap. 1 § andra stycket.',[
 ['@v05-tvegifte','Tvegifte gäller den som är gift. Mannen är registrerad partner.'],
 ['@v15-family-aktenskapstvang','Ingen har tvingats eller vilseletts att ingå äktenskapet.'],
 ['Inget brott, eftersom ett partnerskap inte är ett äktenskap','Lagtexten straffbelägger uttryckligen att en registrerad partner ingår äktenskap.']],'7:1');
farre['v05-olovligt-ingaende-av-aktenskap']='Brottet har ett enda rekvisit, och ett typexempel visar det. Ingen praxis är läst.';
rk('v05-otillborligt-utverkande-av-samtycke-eller-tillstand-till-adoption-av-barn',2,'Med vilka medel kan samtycke eller tillstånd till adoption av ett barn utverkas på ett straffbart sätt enligt lagtexten?','7 kap. 2 §',
 ['Olaga tvång','Vilseledande','Att utlova otillbörlig ersättning','Att ge otillbörlig ersättning'],
 [['Övertalning utan tvång, vilseledande eller ersättning','Övertalning räknas inte upp i 7 kap. 2 §.'],
  ['Att hänvisa till vad som är bäst för barnet','Det räknas inte upp i 7 kap. 2 §.']]);
tx('v05-otillborligt-utverkande-av-samtycke-eller-tillstand-till-adoption-av-barn',2,'Ett par vill adoptera ett nyfött barn. En bekant till paret lovar barnets mamma 200 000 kronor om hon skriver under samtycket till adoptionen, och hon gör det.','Den bekante utverkar samtycke till adoption av ett barn genom att utlova otillbörlig ersättning. Det är straffbart enligt 7 kap. 2 §.',[
 ['@v03-manniskohandel','Människohandel kräver ett syfte att exploatera personen, till exempel för sexuella ändamål eller tvångsarbete.'],
 ['@v05-forvanskande-av-familjestallning','Ingen oriktig anmälan har lämnats till en myndighet. Samtycket har köpts.'],
 ['@v03-ocker','Ocker gäller den som vid ett avtal utnyttjar någons trångmål för att själv få en oskälig förmån.']],'7:2');
farre['v05-otillborligt-utverkande-av-samtycke-eller-tillstand-till-adoption-av-barn']=FARRE_EGNA;
rk('v05-forvanskande-av-familjestallning',2,'På vilka sätt kan förvanskande av familjeställning begås enligt lagtexten?','7 kap. 3 §',
 ['Att understicka eller förbyta barn','Att genom oriktig anmälan till en myndighet skaffa sig eller någon annan en falsk familjeställning','Att genom att underlåta en anmälan skaffa sig eller någon annan en falsk familjeställning','Att på sådant sätt beröva någon annan hans eller hennes rätta familjeställning'],
 [['Att uppge ett falskt namn vid en poliskontroll','Det ger ingen falsk familjeställning och räknas inte upp i 7 kap. 3 §.'],
  ['Att ljuga om sin ålder i sociala medier','Det ger ingen falsk familjeställning och räknas inte upp i 7 kap. 3 §.']]);
tx('v05-forvanskande-av-familjestallning',2,'En kvinna föder ett barn. Hon och hennes syster anmäler till Skatteverket att det är systern som har fött barnet, så att systern registreras som barnets mamma.','Genom en oriktig anmälan till en myndighet får systern en falsk familjeställning, och barnet berövas sin rätta. Det är straffbart enligt 7 kap. 3 §.',[
 ['@v05-egenmaktighet-med-barn','Barnet skiljs inte obehörigen från en vårdnadshavare. Det är anmälan som är oriktig.'],
 ['@v05-otillborligt-utverkande-av-samtycke-eller-tillstand-till-adoption-av-barn','Ingen adoption har skett, och inget samtycke har utverkats.'],
 ['@v03-olovlig-identitetsanvandning','Systern utger sig inte för att vara en annan person genom att använda dennas identitetsuppgifter.']],'7:3');
farre['v05-forvanskande-av-familjestallning']=FARRE_EGNA;
rk('v05-egenmaktighet-med-barn',1,'Vilka gärningar är egenmäktighet med barn enligt lagtexten, när de inte är brott mot frihet?','7 kap. 4 §',
 ['Att obehörigen skilja ett barn under femton år från den som har vårdnaden om barnet','Att som en av två vårdnadshavare utan beaktansvärt skäl egenmäktigt skilja ett barn under femton år från den andra vårdnadshavaren','Att som den som ska ha vårdnaden obehörigen bemäktiga sig barnet och därigenom själv ta sig rätt','Att obehörigen skilja ett barn under femton år från den som vårdar barnet med stöd av lagen om omhändertagande för vård av barn och unga'],
 [['Att skilja en sextonåring från vårdnadshavaren','Lagtexten gäller barn under femton år.'],
  ['Att föra bort ett barn med uppsåt att öva utpressning','Det är människorov enligt 4 kap. 1 §.'],
  ['Att som vårdnadshavare flytta med barnet efter överenskommelse med den andra vårdnadshavaren','Det är varken obehörigt eller egenmäktigt.']]);
tx('v05-egenmaktighet-med-barn',1,'Föräldrarna har gemensam vårdnad om en femårig son som bor varannan vecka hos var och en. Under mammans vecka hämtar pappan sonen på förskolan utan att säga något och håller honom hos sig på en okänd adress i en annan stad i två veckor. Han svarar inte när mamman ringer och har inget skäl för det han gör.','Den som har gemensam vårdnad och utan beaktansvärt skäl egenmäktigt skiljer barnet från den andra vårdnadshavaren döms enligt 7 kap. 4 § första stycket.',[
 ['@v03-olaga-frihetsberovande','Sonen är hos sin pappa, som är vårdnadshavare, och är inte berövad friheten.'],
 ['@v03-manniskorov','Pappan har inget uppsåt att skada, tvinga till tjänst eller öva utpressning.'],
 ['Inget brott, eftersom pappan också är vårdnadshavare','Också en vårdnadshavare döms om han eller hon utan beaktansvärt skäl egenmäktigt skiljer barnet från den andra vårdnadshavaren.']],'7:4');
tx('v05-egenmaktighet-med-barn',2,'En mormor, som inte har vårdnaden, hämtar sitt fyraåriga barnbarn hos dagmamman utan föräldrarnas lov. Hon behåller barnet hemma hos sig i en vecka och vägrar lämna tillbaka det trots att föräldrarna kräver det.','Mormodern skiljer obehörigen ett barn under femton år från dem som har vårdnaden. Det är straffbart enligt 7 kap. 4 § första stycket.',[
 ['@v03-manniskorov','Mormodern har inget uppsåt att skada barnet, tvinga det till tjänst eller öva utpressning.'],
 ['@v05-forvanskande-av-familjestallning','Ingen oriktig anmälan om barnets familjeställning har gjorts.'],
 ['@v03-egenmaktigt-forfarande','Egenmäktigt förfarande gäller saker. För barn finns den särskilda bestämmelsen i 7 kap. 4 §.']],'7:4');
ny('v05-egenmaktighet-med-barn',[ibq(2,'Föräldrarna har gemensam vårdnad om en åttaårig dotter. En kväll kommer mamman hem kraftigt berusad och är hotfull mot dottern. Pappan tar med sig dottern till sin syster över natten, meddelar mamman var de är och kommer hem med dottern nästa dag när mamman har nyktrat till.','En vårdnadshavare döms bara om han eller hon skiljer barnet från den andra vårdnadshavaren utan beaktansvärt skäl. Här fanns ett sådant skäl, och åtgärden var kortvarig och öppen.',[
 ['@v05-egenmaktighet-med-barn','Pappan hade ett beaktansvärt skäl för att tillfälligt ta med sig dottern.'],
 ['@v05-grov-egenmaktighet-med-barn','Pappan hade ett beaktansvärt skäl, och dottern var borta en enda natt.'],
 ['@v03-olaga-frihetsberovande','Dottern var hos sin pappa och var inte berövad friheten.']],'BrB 7:4'),
{t:'atal',n:2,q:'Vad gäller för åklagarens rätt att väcka åtal för egenmäktighet med barn?',a:[
 ['Åtal får väckas bara om det är påkallat ur allmän synpunkt','Det följer av 7 kap. 6 §.'],
 ['Åtal får väckas bara om den andra vårdnadshavaren anger brottet','Lagtexten kräver inte angivelse utan att åtal är påkallat ur allmän synpunkt.'],
 ['Åklagaren får aldrig väcka åtal, bara målsäganden','Åklagaren får väcka åtal om det är påkallat ur allmän synpunkt.'],
 ['Åtal ska alltid väckas, som vid andra brott','För egenmäktighet med barn gäller en särskild åtalsprövning.']],s:'BrB 7:6'}]);
farre['v05-egenmaktighet-med-barn']=FARRE_EGNA;
tx('v05-grov-egenmaktighet-med-barn',2,'Föräldrarna har gemensam vårdnad om en sexårig dotter. Utan mammans vetskap för pappan dottern till ett annat land och håller henne gömd där i tre år. Mamman får under hela tiden inte veta var dottern finns, och pappan har inget skäl för det han gör.','Pappan skiljer egenmäktigt och utan beaktansvärt skäl dottern från den andra vårdnadshavaren. Att barnet förs utomlands och hålls gömt i flera år gör brottet grovt enligt 7 kap. 4 § tredje stycket.',[
 ['@v05-egenmaktighet-med-barn','Barnet har förts utomlands och hållits gömt i tre år. Då är brottet grovt.'],
 ['@v03-manniskorov','Pappan har inget uppsåt att skada, tvinga till tjänst eller öva utpressning.'],
 ['@v03-manniskohandel','Pappan har inget syfte att exploatera dottern.']],'7:4');
farre['v05-grov-egenmaktighet-med-barn']=FARRE_EGNA;

// ---------- BrB 10 kap. (2.12): förskingring, annan trolöshet och mutbrott ----------
const G=(id,ref,brott,T,F)=>rk(id,2,'Vilka omständigheter ska enligt lagtexten särskilt beaktas vid bedömningen av om '+brott+' är grovt?',ref,T,F.map(x=>[x,'Det räknas inte upp i '+ref+'.']));
const X10={fsk:'@v03-forskingring',rfsk:'@v03-ringa-forskingring',gfsk:'@v03-grov-forskingring',of:'@v03-olovligt-forfogande',gof:'@v04-grovt-olovligt-forfogande',tro:'@v03-troloshet-mot-huvudman',gtro:'@v03-grov-troloshet-mot-huvudman',tm:'@v03-tagande-av-muta',gm:'@v03-givande-av-muta',gtm:'@v04-grovt-tagande-av-muta',ggm:'@v04-grovt-givande-av-muta',hi:'@v03-handel-med-inflytande',vf:'@v04-vardslos-finansiering-av-mutbrott',bm:'@v15-beho-righetsmissbrk',ob:'@v15-olovligt-brkande',gob:'@v15-grovt-olovligt-brkande',fynd:'@v15-yndo-rseelse'};
rk('v03-forskingring',1,'Vilka rekvisit har förskingring enligt lagtexten?','10 kap. 1 §',
 ['Gärningsmannen har på grund av avtal, tjänst eller liknande ställning fått egendom i besittning för någon annan','Gärningsmannen är skyldig att ge ut egendomen eller redovisa för den','Gärningsmannen tillägnar sig egendomen eller åsidosätter på annat sätt vad som krävs för att kunna fullgöra skyldigheten','Gärningen innebär vinning för gärningsmannen och skada för den berättigade'],
 [['Egendomen tas ur någon annans besittning','Då är gärningen ett tillgreppsbrott, till exempel stöld. Vid förskingring har gärningsmannen redan egendomen i sin besittning.'],
  ['Den berättigade har vilseletts att lämna ifrån sig egendomen','Vilseledande är medlet vid bedrägeri enligt 9 kap. 1 §.'],
  ['Gärningsmannen har hotat den berättigade','Tvång är medlet vid utpressning enligt 9 kap. 4 §.']]);
tx('v03-forskingring',1,'Kassören i en idrottsförening har ensam hand om föreningens bankkonto. Under ett halvår för hon över sammanlagt 40 000 kronor till sitt eget konto och använder pengarna till egna räkningar. I redovisningen till styrelsen uppger hon inget om överföringarna.','Hon har fått pengarna i sin besittning för föreningens räkning med skyldighet att redovisa för dem. Genom att tillägna sig dem får hon vinning och föreningen skada.',[
 [X10.tro,'Trolöshet mot huvudman gäller inte när gärningen är straffbar som förskingring.'],
 ['@stold','Hon tog inte pengarna ur någon annans besittning. Hon hade själv hand om kontot.'],
 [X10.of,'Olovligt förfogande gäller andra fall än förskingring. Här hade hon egendomen om hand för föreningen med redovisningsskyldighet.']],'10:1');
tx('v03-forskingring',1,'En anställd i en kiosk får dagskassan på 9 000 kronor av ägaren för att sätta in den på ägarens bankkonto. Han behåller pengarna och spelar bort dem samma kväll.','Han fick pengarna i sin besittning för ägarens räkning med skyldighet att sätta in dem. Genom att använda dem själv har han tillägnat sig dem till vinning för sig och skada för ägaren.',[
 ['@stold','Ägaren hade själv lämnat över pengarna. De togs inte ur ägarens besittning.'],
 ['@bedrageri','Han vilseledde inte ägaren för att få pengarna. Han fick dem i sitt arbete och behöll dem sedan.'],
 [X10.rfsk,'Beloppet är för högt för att brottet ska vara ringa, och pengarna var anförtrodda honom i tjänsten.']],'10:1');
farre['v03-forskingring']=FARRE_EGNA;
tx('v03-ringa-forskingring',2,'En förälder i ett fotbollslag samlar in 600 kronor av de andra föräldrarna för att köpa en present till tränaren. Hon köper ingen present och behåller pengarna.','Hon fick pengarna för de andras räkning med skyldighet att använda dem till presenten. Beloppet är lågt och inget annat försvårar gärningen, så brottet är ringa.',[
 [X10.fsk,'Värdet är lågt och omständigheterna i övrigt är inte försvårande. Då är brottet ringa.'],
 ['@ringa-stold','Hon tog inte pengarna ur någons besittning. Föräldrarna lämnade dem till henne.'],
 ['@ringa-bedrageri','Inget säger att hon redan vid insamlingen tänkte behålla pengarna och vilseledde de andra.']],'10:2');
farre['v03-ringa-forskingring']=FARRE_EGNA;
G('v03-grov-forskingring','10 kap. 3 §','en förskingring',['Gärningsmannen har missbrukat ansvarsfull ställning','Gärningsmannen har använt urkund eller annat vars brukande är straffbart enligt 14 eller 15 kap.','Gärningsmannen har använt vilseledande bokföring','Gärningen har avsett betydande värde','Gärningen har inneburit synnerligen kännbar skada'],['Gärningen har pågått i mer än ett år','Gärningsmannen har vägrat betala tillbaka','Gärningen har begåtts mot en närstående']);
tx('v03-grov-forskingring',2,'En god man har hand om en dement kvinnas bankkonton. Under tre år för han över sammanlagt 900 000 kronor till sig själv och lämnar in årsräkningar med påhittade utgifter och förfalskade kvitton till överförmyndaren. Kvinnans besparingar tar slut.','Han har missbrukat en ansvarsfull ställning, använt förfalskade handlingar, tagit ett betydande värde och orsakat en synnerligen kännbar skada. Var och en av omständigheterna räknas upp i 10 kap. 3 §.',[
 [X10.fsk,'Flera av de omständigheter som lagtexten räknar upp för grovt brott finns här.'],
 [X10.gtro,'Trolöshet mot huvudman gäller inte när gärningen är straffbar som förskingring.'],
 ['@grov-stold','Han hade själv hand om kontona för kvinnans räkning. Pengarna togs inte ur någon annans besittning.']],'10:3');
farre['v03-grov-forskingring']=FARRE_EGNA;
rk('v03-olovligt-forfogande',1,'Vilka rekvisit har olovligt förfogande enligt lagtexten?','10 kap. 4 §',
 ['Gärningsmannen har egendomen i sin besittning','Ägande- eller säkerhetsrätten till egendomen är förbehållen eller tillkommer någon annan','Gärningsmannen vidtar en åtgärd med egendomen så att den frånhänds den andre eller denne på annat sätt berövas sin rätt'],
 [['Egendomen tas ur någon annans besittning','Då är gärningen ett tillgreppsbrott, till exempel stöld.'],
  ['Gärningen ska innebära vinning för gärningsmannen',INTE('Vinning är ett rekvisit för förskingring men inte för olovligt förfogande.')],
  ['Gärningsmannen ska ha fått egendomen genom vilseledande','Då kan gärningen vara bedrägeri enligt 9 kap. 1 §.']]);
tx('v03-olovligt-forfogande',1,'En man hyr en betongblandare av en maskinuthyrare för en vecka. Efter några dagar säljer han den på en annonssajt och behåller pengarna. När han hyrde maskinen hade han inte tänkt sälja den.','Han hade maskinen i sin besittning, men äganderätten tillkom uthyraren. Genom att sälja den har han frånhänt uthyraren egendomen.',[
 ['@stold','Han tog inte maskinen ur uthyrarens besittning. Han hade fått den genom hyresavtalet.'],
 ['@bedrageri','Han tänkte inte sälja maskinen när han hyrde den och vilseledde alltså inte uthyraren.'],
 [X10.ob,'Han har inte bara använt maskinen utan sålt den, så att ägaren har förlorat den.']],'10:4');
tx('v03-olovligt-forfogande',2,'En kvinna köper en soffa på avbetalning. Enligt avtalet äger säljaren soffan tills den är helt betald. När hälften återstår att betala säljer hon soffan till en granne och slutar betala.','Hon hade soffan i sin besittning, men äganderätten var förbehållen säljaren. Genom försäljningen berövas säljaren sin rätt.',[
 [X10.fsk,'Hon hade inte soffan om hand för säljarens räkning med redovisningsskyldighet. Hon hade köpt den med äganderättsförbehåll.'],
 ['@stold','Soffan var i hennes egen besittning.'],
 ['@v05-oredligt-forfarande','Hon har inte vilselett säljaren. Hon har sålt egendom som säljaren hade äganderätten till.']],'10:4');
tx('v03-olovligt-forfogande',2,'En man hittar en mobiltelefon på en parkbänk. Han tar med den hem, nollställer den och börjar använda den som sin egen. Han anmäler aldrig fyndet.','Den som låter bli att anmäla hittegods med uppsåt att tillägna sig det döms enligt 10 kap. 8 § andra meningen för olovligt förfogande.',[
 [X10.fynd,'Fyndförseelse gäller den som bara låter bli att anmäla fyndet. Här har han dessutom tillägnat sig telefonen.'],
 ['@stold','Telefonen var borttappad och fanns inte i någons besittning när han tog den.'],
 ['@v03-haleri','Telefonen var inte frånhänd ägaren genom brott. Den var borttappad.']],'10:4 och 10:8');
farre['v03-olovligt-forfogande']=FARRE_EGNA;
G('v04-grovt-olovligt-forfogande','10 kap. 4 §','ett olovligt förfogande',['Gärningen har avsett betydande värde','Gärningen har inneburit synnerligen kännbar skada','Gärningen har varit av särskilt farlig eller hänsynslös art'],['Gärningsmannen har missbrukat ansvarsfull ställning','Gärningsmannen har använt vilseledande bokföring','Gärningen har begåtts i näringsverksamhet']);
tx('v04-grovt-olovligt-forfogande',2,'Ett åkeri leasar två lastbilar och en grävmaskin som tillsammans är värda tre miljoner kronor. Ägaren till åkeriet säljer fordonen till en köpare utomlands och behåller pengarna. Leasingbolaget, som äger fordonen, får aldrig tillbaka dem.','Han hade fordonen i sin besittning, men äganderätten tillkom leasingbolaget. Gärningen har avsett ett betydande värde, och då är brottet grovt.',[
 [X10.of,'Värdet är tre miljoner kronor. Det är ett betydande värde, och brottet är därför grovt.'],
 [X10.gfsk,'Han hade inte fordonen om hand för leasingbolagets räkning med redovisningsskyldighet. Han hade dem genom ett leasingavtal.'],
 ['@grov-stold','Fordonen var i hans egen besittning genom leasingavtalet.']],'10:4');
farre['v04-grovt-olovligt-forfogande']=FARRE_EGNA;
rk('v03-troloshet-mot-huvudman',2,'Vilka rekvisit har trolöshet mot huvudman enligt första stycket i bestämmelsen?','10 kap. 5 §',
 ['Gärningsmannen har en förtroendeställning','Uppgiften är att sköta en ekonomisk angelägenhet, självständigt hantera en kvalificerad teknisk uppgift eller övervaka skötseln av en sådan','Gärningsmannen missbrukar förtroendeställningen','Huvudmannen skadas'],
 [['Gärningen ska innebära vinning för gärningsmannen',INTE('Det räcker att huvudmannen skadas.')],
  ['Gärningsmannen ska ha tillägnat sig egendom som han eller hon har om hand för huvudmannen','Då är gärningen förskingring. Trolöshet mot huvudman gäller inte när gärningen är straffbar enligt 10 kap. 1–3 §§.'],
  ['Huvudmannen ska ha vilseletts','Vilseledande är medlet vid bedrägeri enligt 9 kap. 1 §.']]);
tx('v03-troloshet-mot-huvudman',2,'Inköpschefen på ett företag får själv teckna avtal med leverantörer. Hon tecknar ett städavtal med sin brors firma till ett pris som hon vet är dubbelt så högt som marknadspriset. Företaget förlorar 150 000 kronor på avtalet. Själv får hon ingenting.','Hon har en förtroendeställning med uppgift att sköta en ekonomisk angelägenhet. Hon missbrukar den och skadar därigenom företaget. Att hon inte själv tjänar på det saknar betydelse.',[
 [X10.fsk,'Hon har inte tillägnat sig egendom som hon hade om hand för företaget, och hon har ingen egen vinning.'],
 [X10.tm,'Hon har inte tagit emot eller begärt någon förmån.'],
 ['@bedrageri','Hon har inte vilselett någon att handla. Hon fattade själv beslutet i sin förtroendeställning.']],'10:5');
farre['v03-troloshet-mot-huvudman']=FARRE_EGNA;
G('v03-grov-troloshet-mot-huvudman','10 kap. 5 §','en trolöshet mot huvudman',['Huvudmannen har tillfogats betydande skada','Huvudmannen har tillfogats synnerligen kännbar skada','Gärningsmannen har använt urkund eller annat vars brukande är straffbart enligt 14 eller 15 kap.','Gärningsmannen har använt vilseledande bokföring'],['Gärningsmannen har själv gjort en vinst','Gärningen har pågått i mer än ett år','Gärningsmannen har haft en ledande ställning']);
tx('v03-grov-troloshet-mot-huvudman',3,'Den verkställande direktören i ett bolag betalar ut 20 miljoner kronor av bolagets pengar som lån till ett företag utan tillgångar, som ägs av hans vän. Han tar ingen säkerhet och upprättar ett falskt styrelseprotokoll som säger att styrelsen har godkänt lånet. Pengarna går förlorade. Själv får han ingenting.','Han missbrukar sin förtroendeställning och skadar bolaget. Skadan är betydande, och han har använt en falsk urkund. Båda omständigheterna räknas upp som skäl för grovt brott.',[
 [X10.tro,'Skadan är betydande, och han har använt en falsk urkund. Då är brottet grovt.'],
 [X10.gfsk,'Han har inte tillägnat sig pengarna och har ingen egen vinning.'],
 ['@grovt-bedrageri','Han fattade själv beslutet om utbetalningen i sin förtroendeställning. Ingen annan vilseleddes att betala ut pengarna.']],'10:5');
farre['v03-grov-troloshet-mot-huvudman']=FARRE_EGNA;
rk('v03-tagande-av-muta',1,'Vilka påståenden om tagande av muta stämmer med lagtexten?','10 kap. 5 a §',
 ['Gärningsmannen är arbetstagare eller utövar ett uppdrag','Gärningsmannen tar emot, godtar ett löfte om eller begär en förmån','Förmånen är otillbörlig','Förmånen avser utövningen av anställningen eller uppdraget','Också den som begär förmånen för någon annan än sig själv döms'],
 [['Förmånen ska ha påverkat ett beslut',INTE('Det räcker att förmånen tas emot, godtas eller begärs för utövningen av anställningen eller uppdraget.')],
  ['Bara anställda i stat och kommun kan dömas','Lagtexten gäller alla arbetstagare och uppdragstagare.'],
  ['Förmånen ska bestå av pengar',INTE('Lagtexten anger en otillbörlig förmån, vilket också kan vara till exempel en resa.')]]);
tx('v03-tagande-av-muta',1,'En bygglovshandläggare på en kommun handlägger en ansökan från ett byggföretag. Företagets ägare bjuder honom och hans fru på en weekendresa till London som är värd 15 000 kronor. Handläggaren tackar ja och åker.','Han är arbetstagare och tar emot en otillbörlig förmån för utövningen av sin anställning. Det saknar betydelse om resan påverkar beslutet.',[
 [X10.gm,'Givande av muta begås av den som lämnar förmånen, här företagets ägare.'],
 [X10.tro,'Inget säger att han har missbrukat sin ställning så att kommunen har skadats. Det straffbara är att han tar emot förmånen.'],
 [X10.hi,'Handel med inflytande gäller den som tar emot en förmån för att påverka någon annans beslut. Här är det handläggarens egen tjänsteutövning.']],'10:5 a');
tx('v03-tagande-av-muta',2,'En inköpare på ett privat företag säger till en säljare att säljarens firma får ordern om han själv får en ny hemmabioanläggning. Säljaren säger nej, och inköparen får aldrig något.','Den som är arbetstagare och begär en otillbörlig förmån för utövningen av anställningen döms för brottet. Det krävs inte att förmånen lämnas, och bestämmelsen gäller också privat anställda.',[
 ['Inget brott, eftersom han aldrig fick något','Brottet är fullbordat redan när förmånen begärs.'],
 ['@v03-utpressning','Han använde inget olaga tvång mot säljaren.'],
 [X10.gm,'Givande av muta begås av den som lämnar, utlovar eller erbjuder förmånen.']],'10:5 a');
farre['v03-tagande-av-muta']=FARRE_EGNA;
rk('v03-givande-av-muta',1,'Vilka handlingar med en otillbörlig förmån är givande av muta enligt lagtexten, när förmånen avser mottagarens anställning eller uppdrag?','10 kap. 5 b §',
 ['Att lämna förmånen','Att utlova förmånen','Att erbjuda förmånen'],
 [['Att ta emot förmånen','Det är tagande av muta enligt 10 kap. 5 a §.'],
  ['Att begära förmånen','Det är tagande av muta enligt 10 kap. 5 a §.'],
  ['Att godta ett löfte om förmånen','Det är tagande av muta enligt 10 kap. 5 a §.']]);
tx('v03-givande-av-muta',1,'En polis stoppar en bilist som har kört för fort. Bilisten håller fram 2 000 kronor och säger: ”Ta de här, så glömmer vi det.” Polisen tar inte emot pengarna.','Bilisten erbjuder polisen en otillbörlig förmån för tjänsteutövningen. Brottet är fullbordat redan genom erbjudandet.',[
 [X10.tm,'Tagande av muta begås av den som tar emot, godtar ett löfte om eller begär förmånen. Polisen tog inte emot pengarna.'],
 ['Inget brott, eftersom polisen inte tog emot pengarna','Det räcker att förmånen erbjuds.'],
 ['@v03-overgrepp-i-rattssak','Bilisten angriper ingen med våld eller hot.']],'10:5 b');
tx('v03-givande-av-muta',2,'En krögare har ansökt om serveringstillstånd. Han säger till kommunens tillståndshandläggare att hon och hennes familj får äta gratis på restaurangen i ett år om tillståndet beviljas. Handläggaren avböjer och anmäler saken.','Krögaren utlovar en otillbörlig förmån för handläggarens tjänsteutövning. Det är straffbart även om hon avböjer.',[
 [X10.hi,'Handel med inflytande gäller förmåner till någon för att han eller hon ska påverka en annans beslut. Här riktas förmånen till den som själv handlägger ärendet.'],
 [X10.tm,'Handläggaren avböjde. Det är krögaren som har utlovat förmånen.'],
 ['@v05-angrepp-mot-tjansteman','Krögaren angriper inte handläggaren med någon brottslig eller otillbörlig gärning som medför lidande, skada eller olägenhet.']],'10:5 b');
farre['v03-givande-av-muta']=FARRE_EGNA;
for(const [id,namn] of [['v04-grovt-tagande-av-muta','ett tagande av muta'],['v04-grovt-givande-av-muta','ett givande av muta']])G(id,'10 kap. 5 c §',namn,['Gärningen har innefattat missbruk av eller angrepp på särskilt ansvarsfull ställning','Gärningen har avsett betydande värde','Gärningen har ingått i en brottslighet som utövats systematiskt','Gärningen har ingått i en brottslighet som utövats i större omfattning'],['Förmånen har lämnats i kontanter','Gärningen har begåtts utomlands','Förmånen har påverkat ett beslut']);
tx('v04-grovt-tagande-av-muta',3,'Upphandlingschefen på en statlig myndighet tar under fyra år emot sammanlagt två miljoner kronor från en leverantör, i månatliga betalningar, för att se till att leverantören vinner myndighetens upphandlingar.','Han har missbrukat en särskilt ansvarsfull ställning, förmånerna har avsett ett betydande värde och gärningarna har ingått i en systematisk brottslighet. Det gör brottet grovt enligt 10 kap. 5 c §.',[
 [X10.tm,'Ställningen, beloppet och systematiken gör brottet grovt.'],
 [X10.ggm,'Grovt givande av muta begås av den som lämnar förmånerna, här leverantören.'],
 [X10.hi,'Han tar emot förmånerna för sin egen tjänsteutövning, inte för att påverka någon annans beslut.']],'10:5 c');
tx('v04-grovt-givande-av-muta',3,'Ägaren till ett byggföretag betalar under fyra år sammanlagt två miljoner kronor, i månatliga betalningar, till upphandlingschefen på en statlig myndighet för att företaget ska vinna myndighetens upphandlingar.','Han lämnar otillbörliga förmåner som angriper en särskilt ansvarsfull ställning, avser ett betydande värde och ingår i en systematisk brottslighet. Det gör brottet grovt enligt 10 kap. 5 c §.',[
 [X10.gm,'Mottagarens ställning, beloppet och systematiken gör brottet grovt.'],
 [X10.gtm,'Grovt tagande av muta begås av den som tar emot förmånerna, här upphandlingschefen.'],
 [X10.hi,'Förmånerna lämnas till den som själv fattar besluten, inte till någon som ska påverka en annan.']],'10:5 c');
farre['v04-grovt-tagande-av-muta']=FARRE_EGNA;farre['v04-grovt-givande-av-muta']=FARRE_EGNA;
rk('v03-handel-med-inflytande',2,'Vilka gärningar är handel med inflytande enligt lagtexten, när de inte är tagande eller givande av muta?','10 kap. 5 d §',
 ['Att ta emot en otillbörlig förmån för att påverka någon annans beslut vid myndighetsutövning','Att begära en otillbörlig förmån för att påverka någon annans beslut vid offentlig upphandling','Att lämna någon en otillbörlig förmån för att han eller hon ska påverka någon annans beslut vid myndighetsutövning','Att erbjuda någon en otillbörlig förmån för att han eller hon ska påverka någon annans beslut vid offentlig upphandling'],
 [['Att ta emot en otillbörlig förmån för sin egen tjänsteutövning','Det är tagande av muta enligt 10 kap. 5 a §.'],
  ['Att ta emot en otillbörlig förmån för att påverka ett privat företags val av leverantör','Lagtexten gäller beslut eller åtgärder vid myndighetsutövning eller offentlig upphandling.'],
  ['Att mot vanligt arvode framföra en klients synpunkter till en myndighet','Ett vanligt arvode är ingen otillbörlig förmån.']]);
tx('v03-handel-med-inflytande',3,'En före detta kommunpolitiker säger till en företagare att han mot 100 000 kronor ”under bordet” ska använda sin personliga vänskap med byggnadsnämndens ordförande för att få nämnden att bevilja företagarens bygglov. Han har själv ingen anställning eller något uppdrag hos kommunen.','Han begär en otillbörlig förmån för att påverka någon annans beslut vid myndighetsutövning. Eftersom förmånen inte avser hans egen anställning eller uppdrag är det handel med inflytande.',[
 [X10.tm,'Tagande av muta kräver att förmånen avser gärningsmannens egen anställning eller uppdrag. Han har ingen sådan ställning.'],
 [X10.gm,'Givande av muta begås av den som lämnar, utlovar eller erbjuder en förmån.'],
 ['@bedrageri','Inget säger att han vilseleder företagaren. Det straffbara är att han begär betalt för att påverka nämndens beslut.']],'10:5 d');
farre['v03-handel-med-inflytande']=FARRE_EGNA;
rk('v04-vardslos-finansiering-av-mutbrott',3,'Vilka rekvisit har vårdslös finansiering av mutbrott enligt lagtexten?','10 kap. 5 e §',
 ['Gärningsmannen är näringsidkare','Näringsidkaren tillhandahåller pengar eller andra tillgångar åt någon som företräder näringsidkaren i en viss angelägenhet','Näringsidkaren främjar därigenom givande av muta, grovt givande av muta eller handel med inflytande i angelägenheten','Främjandet sker av grov oaktsamhet'],
 [['Näringsidkaren ska ha haft uppsåt till att mutan lämnades','Med uppsåt kan näringsidkaren i stället dömas för medverkan till mutbrottet.'],
  ['Det räcker med oaktsamhet som inte är grov','Lagtexten kräver grov oaktsamhet.'],
  ['Också en privatperson som lånar ut pengar till en vän omfattas','Lagtexten gäller näringsidkare.']]);
tx('v04-vardslos-finansiering-av-mutbrott',3,'Ett svenskt bolag anlitar en agent för att vinna en statlig upphandling i ett land där mutor är vanliga. Bolagets ägare ger agenten tre miljoner kronor i kontanter ”för omkostnader”, utan att kontrollera agenten eller kräva redovisning och trots att revisorn har varnat för att pengarna kan användas till mutor. Agenten mutar en tjänsteman. Ägaren hade inte uppsåt till det men var grovt oaktsam.','En näringsidkare som tillhandahåller pengar åt sin företrädare och därigenom av grov oaktsamhet främjar givande av muta i angelägenheten döms enligt 10 kap. 5 e §.',[
 [X10.gm,'Givande av muta kräver uppsåt. Ägaren var grovt oaktsam men hade inte uppsåt till mutan.'],
 [X10.ggm,'Också grovt givande av muta kräver uppsåt, och det hade ägaren inte.'],
 [X10.tro,'Ägaren har inte missbrukat en förtroendeställning till skada för en huvudman.']],'10:5 e');
farre['v04-vardslos-finansiering-av-mutbrott']=FARRE_EGNA;
rk('v15-beho-righetsmissbrk',2,'Vilka gärningar är behörighetsmissbruk enligt lagtexten?','10 kap. 6 §',
 ['Att genom missbruk av behörighet att företa rättshandling i någon annans ställe skada denne','Att med missbruk av behörighet att göra gällande ett skuldebrev kräva vad som tillkommer någon annan','Att fordra betalning enligt en handling som inte har blivit utgiven','Att fordra betalning för en skuld som redan är betald','Att mot ett krav åberopa ett kvitto som inte har utgivits'],
 [['Att förfalska ett skuldebrev','Det är urkundsförfalskning enligt 14 kap.'],
  ['Att tvinga fram en betalning genom hot','Det är utpressning enligt 9 kap. 4 §.']]);
tx('v15-beho-righetsmissbrk',3,'En man har lånat ut 20 000 kronor till en bekant, som har betalat tillbaka hela beloppet. Mannen har kvar det undertecknade skuldebrevet. Ett år senare visar han upp skuldebrevet för den bekante och kräver att få betalt en gång till. Den bekante betalar inte.','Den som fordrar betalning för en skuld som redan är betald döms enligt 10 kap. 6 § andra stycket.',[
 ['@v03-utpressning','Mannen använder inget olaga tvång.'],
 [X10.of,'Mannen förfogar inte över någon egendom som tillhör den bekante.'],
 ['@v05-ockerpantning','Ockerpantning gäller den som tar emot en oriktig handling för att använda den som påtryckningsmedel. Skuldebrevet var äkta och riktigt när det skrevs.']],'10:6');
farre['v15-beho-righetsmissbrk']=FARRE_EGNA;
rk('v15-olovligt-brkande',1,'Vilka påståenden om olovligt brukande stämmer med lagtexten?','10 kap. 7 §',
 ['Gärningsmannen brukar olovligen någon annans sak','Brukandet vållar skada eller olägenhet','Också den som olovligen brukar en fastighet som han eller hon innehar, men som någon annan har nyttjanderätt till, omfattas'],
 [['Gärningsmannen ska ha uppsåt att tillägna sig saken',INTE('Brottet gäller den som brukar saken, inte den som tillägnar sig den.')],
  ['Saken ska ha sålts eller på annat sätt frånhänts ägaren','Då är gärningen olovligt förfogande enligt 10 kap. 4 §.'],
  ['Saken ska vara ett motorfordon',INTE('Lagtexten gäller någon annans sak.')]]);
tx('v15-olovligt-brkande',2,'En kund lämnar in sin bil på en verkstad för reparation. Mekanikern använder bilen privat över en helg och kör 600 kilometer med den utan kundens lov. Kunden får bilen tillbaka med tom tank och slitna däck.','Mekanikern hade bilen i sin besittning genom uppdraget men brukade den olovligen, och det vållade kunden skada och olägenhet.',[
 ['@v03-tillgrepp-av-fortskaffningsmedel','Han tog inte bilen från någon. Den var redan i hans besittning genom reparationsuppdraget.'],
 [X10.of,'Bilen har inte frånhänts kunden. Han har använt den och lämnat tillbaka den.'],
 ['@v03-egenmaktigt-forfarande','Egenmäktigt förfarande förutsätter ett tillgrepp eller en besittningsrubbning. Bilen var redan i hans besittning.']],'10:7');
farre['v15-olovligt-brkande']=FARRE_EGNA;
G('v15-grovt-olovligt-brkande','10 kap. 7 §','ett olovligt brukande',['Gärningen har varit av särskilt farlig eller hänsynslös art','Gärningen har avsett betydande värde','Gärningen har inneburit synnerligen kännbar skada'],['Gärningsmannen har missbrukat ansvarsfull ställning','Gärningsmannen har använt vilseledande bokföring','Brukandet har pågått i mer än en månad']);
farre['v15-grovt-olovligt-brkande']='Lagtexten räknar upp kvalifikationsgrunderna, men ingen praxis är läst och ett eget exempel skulle kräva en värdering som lagtexten inte avgör. Gränsen övas med frågan om kvalifikationsgrunderna.';
tx('v15-yndo-rseelse',1,'En kvinna hittar en plånbok med pengar och körkort på trottoaren. Hon lägger den i en byrålåda hemma och tänker lämna in den vid tillfälle, men det blir aldrig av. Efter fyra månader ligger plånboken kvar orörd. Hon har inte anmält fyndet.','Den som inte fullgör skyldigheten att anmäla hittegods döms för brottet enligt 10 kap. 8 §. Hon har inte haft uppsåt att tillägna sig plånboken.',[
 [X10.of,'Olovligt förfogande kräver uppsåt att tillägna sig godset eller en åtgärd som berövar ägaren hans eller hennes rätt. Plånboken ligger orörd.'],
 ['@stold','Plånboken var borttappad och fanns inte i någons besittning.'],
 ['Inget brott, eftersom hon inte har använt något ur plånboken','Redan att låta bli att anmäla fyndet är straffbart.']],'10:8');
farre['v15-yndo-rseelse']='Brottet består i en enda underlåtenhet, och ett typexempel visar den. Ingen praxis är läst.';

// ---------- BrB 11 kap. (2.12): brott mot borgenärer ----------
const X11={omb:'@v03-oredlighet-mot-borgenarer',gomb:'@v15-grov-oredlighet-mot-borgenarer',fk:'@v15-additional-forsvarande-av-konkurs-eller-exekutiv-forrattning',gfk:'@v15-additional-grovt-forsvarande-av-konkurs-eller-exekutiv-forrattning',vmb:'@v03-vardsloshet-mot-borgenarer',ogb:'@v06-otillborligt-gynnande-av-borgenar',bok:'@v03-bokforingsbrott',gbok:'@v03-grovt-bokforingsbrott',rbok:'@v04-ringa-bokforingsbrott'};
rk('v03-oredlighet-mot-borgenarer',2,'Vilka gärningar är oredlighet mot borgenärer enligt lagtexten?','11 kap. 1 §',
 ['Att på obestånd förstöra egendom av betydande värde','Att på obestånd genom gåva eller någon annan liknande åtgärd avhända sig egendom av betydande värde','Att genom ett sådant förfarande försätta sig på obestånd','Att som gäldenär, när konkurs är förestående, föra en tillgång av betydande värde ur riket med uppsåt att hålla den undan konkursen','Att som gäldenär i konkurs undanhålla konkursförvaltningen en tillgång'],
 [['Att på obestånd betala en viss borgenärs skuld som ännu inte är förfallen','Det är otillbörligt gynnande av borgenär enligt 11 kap. 4 §.'],
  ['Att på obestånd leva slösaktigt','Det är vårdslöshet mot borgenärer enligt 11 kap. 3 §.'],
  ['Att låta bli att bokföra affärshändelser','Det är bokföringsbrott enligt 11 kap. 5 §.']]);
tx('v03-oredlighet-mot-borgenarer',2,'En företagare har skulder på två miljoner kronor som han inte kan betala, och han vet att han är på obestånd. Veckan innan han ansöker om konkurs ger han sin bror en bil och en båt som tillsammans är värda 600 000 kronor, utan att få något för dem.','Han är på obestånd och avhänder sig genom gåva egendom av betydande värde. Det är straffbart enligt 11 kap. 1 § första stycket.',[
 [X11.ogb,'Brodern är ingen borgenär som får betalt för en skuld. Egendomen ges bort.'],
 [X11.vmb,'Han har inte levt slösaktigt eller gett sig in i äventyrliga affärer. Han har gett bort egendom.'],
 [X11.fk,'Det brottet gäller oriktiga uppgifter i konkursen eller vid en annan exekutiv förrättning.']],'11:1');
tx('v03-oredlighet-mot-borgenarer',2,'En kvinna är försatt i konkurs. Hon berättar inte för konkursförvaltaren att hon har 300 000 kronor i kontanter i ett bankfack, utan hämtar pengarna och gömmer dem hos en vän för att borgenärerna inte ska få dem.','En gäldenär som i konkurs undandrar eller undanhåller konkursförvaltningen en tillgång döms enligt 11 kap. 1 § andra stycket.',[
 [X11.vmb,'Hon har inte försämrat sin ekonomi genom slöseri eller äventyrliga affärer. Hon håller undan en tillgång från konkursen.'],
 [X11.ogb,'Ingen borgenär har fått betalt eller säkerhet.'],
 ['@v15-cover-overtradelse-av-myndighets-bud','Pengarna var inte utmätta eller tagna i beslag. För tillgångar som hålls undan en konkurs finns den särskilda bestämmelsen i 11 kap. 1 §.']],'11:1');
farre['v03-oredlighet-mot-borgenarer']=FARRE_EGNA;
G('v15-grov-oredlighet-mot-borgenarer','11 kap. 1 §','en oredlighet mot borgenärer',['Gärningsmannen har beedigat en oriktig uppgift','Gärningsmannen har använt falsk handling','Gärningsmannen har använt vilseledande bokföring','Brottet har varit av betydande omfattning'],['Gärningsmannen har tidigare gått i konkurs','Borgenärerna har varit privatpersoner','Gärningsmannen har missbrukat ansvarsfull ställning']);
tx('v15-grov-oredlighet-mot-borgenarer',3,'Ägaren till ett bolag på obestånd för under månaderna före konkursen över tolv miljoner kronor av bolagets pengar till sitt eget konto utomlands, utan att bolaget får något för dem. Han döljer överföringarna med falska fakturor och låter bokföringen visa dem som varuinköp.','Han avhänder för bolagets räkning egendom av betydande värde när bolaget är på obestånd. Han har använt falska handlingar och vilseledande bokföring, och brottet har betydande omfattning. Det gör brottet grovt.',[
 [X11.omb,'Falska handlingar, vilseledande bokföring och den betydande omfattningen gör brottet grovt.'],
 [X11.gbok,'Bokföringen är oriktig, men frågan gäller att pengarna förs bort från borgenärerna.'],
 [X11.ogb,'Pengarna går inte till någon borgenär som betalning för en skuld.']],'11:1');
farre['v15-grov-oredlighet-mot-borgenarer']=FARRE_EGNA;
rk('v15-additional-forsvarande-av-konkurs-eller-exekutiv-forrattning',2,'Vilka gärningar av en gäldenär vid konkurs eller skuldsanering är straffbara enligt första stycket i bestämmelsen, om uppgiften inte rättas i tid?','11 kap. 2 §',
 ['Att förtiga en tillgång','Att uppge en skuld som inte finns','Att lämna en annan sådan oriktig uppgift','Att göra detta av grov oaktsamhet'],
 [['Att göra detta av oaktsamhet som inte är grov','Lagtexten kräver uppsåt eller grov oaktsamhet.'],
  ['Att förtiga något som är utan betydelse för saken','Då döms inte till ansvar enligt tredje stycket.'],
  ['Att ge bort egendom av betydande värde före konkursen','Det är oredlighet mot borgenärer enligt 11 kap. 1 §.']]);
tx('v15-additional-forsvarande-av-konkurs-eller-exekutiv-forrattning',2,'En man ansöker om skuldsanering. I ansökan låter han medvetet bli att ta upp en fritidsfastighet som han äger, och han uppger en skuld på 200 000 kronor till sin syster som inte finns. Uppgifterna läggs till grund för beslutet utan att han rättar dem.','En gäldenär som vid skuldsanering uppsåtligen förtiger en tillgång eller uppger en obefintlig skuld döms enligt 11 kap. 2 §, om uppgiften inte rättas innan den läggs till grund för förfarandet.',[
 [X11.omb,'Han har inte förstört, gett bort eller fört undan egendomen. Han har lämnat oriktiga uppgifter i förfarandet.'],
 ['@bedrageri','För oriktiga uppgifter av gäldenären vid skuldsanering finns den särskilda bestämmelsen i 11 kap. 2 §.'],
 [X11.ogb,'Ingen borgenär har fått betalt eller säkerhet.']],'11:2');
farre['v15-additional-forsvarande-av-konkurs-eller-exekutiv-forrattning']=FARRE_EGNA;
G('v15-additional-grovt-forsvarande-av-konkurs-eller-exekutiv-forrattning','11 kap. 2 §','ett uppsåtligt försvårande av konkurs eller exekutiv förrättning',['Gärningsmannen har beedigat en oriktig uppgift','Gärningsmannen har använt falsk handling','Gärningsmannen har använt vilseledande bokföring','Brottet har varit av betydande omfattning'],['Gärningsmannen har varit grovt oaktsam','Gärningsmannen har tidigare gått i konkurs','Borgenärerna har varit privatpersoner']);
farre['v15-additional-grovt-forsvarande-av-konkurs-eller-exekutiv-forrattning']='Lagtexten räknar upp kvalifikationsgrunderna, men ingen praxis är läst. Gränsen övas med frågan om kvalifikationsgrunderna.';
rk('v03-vardsloshet-mot-borgenarer',2,'Vilka åtgärder räknar lagtexten upp för vårdslöshet mot borgenärer, när den som är på obestånd därigenom försämrar sin förmögenhetsställning i avsevärd mån?','11 kap. 3 §',
 ['Att fortsätta en rörelse under förbrukande av avsevärda medel utan motsvarande nytta för rörelsen','Att leva slösaktigt','Att inlåta sig på ett äventyrligt företag','Att inlåta sig på en lättsinnig ansvarsförbindelse'],
 [['Att ge bort egendom av betydande värde','Det är oredlighet mot borgenärer enligt 11 kap. 1 §.'],
  ['Att betala en viss borgenärs skuld som ännu inte är förfallen','Det är otillbörligt gynnande av borgenär enligt 11 kap. 4 §.'],
  ['Att låta bli att bokföra affärshändelser','Det är bokföringsbrott enligt 11 kap. 5 §.']]);
tx('v03-vardsloshet-mot-borgenarer',3,'En företagare vet att hans firma är på obestånd. I stället för att avveckla tar han ut firmans sista 800 000 kronor och spelar bort dem på kasino under en månad, i hopp om att kunna betala skulderna med en vinst. Borgenärerna får ingenting.','Han är på obestånd och ger sig in i ett äventyrligt företag och lever slösaktigt, så att hans förmögenhetsställning uppsåtligen försämras i avsevärd mån. Det är straffbart enligt 11 kap. 3 §.',[
 [X11.omb,'Han har inte förstört eller gett bort egendomen eller hållit undan den från en konkurs. Han har slösat bort den.'],
 [X11.ogb,'Ingen borgenär har gynnats.'],
 ['@v03-troloshet-mot-huvudman','Firman är hans egen. Han har ingen huvudman vars förtroende han missbrukar.']],'11:3');
farre['v03-vardsloshet-mot-borgenarer']=FARRE_EGNA;
rk('v06-otillborligt-gynnande-av-borgenar',2,'På vilka sätt kan den som är på obestånd gynna en viss borgenär på ett straffbart sätt enligt första stycket i bestämmelsen, om det medför påtaglig fara för att en annan borgenärs rätt förringas avsevärt?','11 kap. 4 §',
 ['Att betala en skuld som inte är förfallen','Att betala med annat än sedvanliga betalningsmedel','Att överlämna en säkerhet som inte var betingad vid skuldens tillkomst'],
 [['Att betala en förfallen skuld med pengar när fakturan kommer','Det är en vanlig betalning och räknas inte upp i 11 kap. 4 § första stycket.'],
  ['Att ge bort egendom till en släkting som inte är borgenär','Det är oredlighet mot borgenärer enligt 11 kap. 1 §.'],
  ['Att förtiga en tillgång för konkursförvaltaren','Det är oredlighet mot borgenärer eller försvårande av konkurs enligt 11 kap. 1 och 2 §§.']]);
tx('v06-otillborligt-gynnande-av-borgenar',3,'En företagare är på obestånd och vet att konkursen är nära. Han har många borgenärer. En av dem är hans svåger, som har lånat ut 400 000 kronor som ska betalas tillbaka först om två år. Företagaren lämnar över firmans lastbil till svågern som betalning för lånet. De andra borgenärerna får därför nästan ingenting i konkursen.','Han är på obestånd och gynnar en viss borgenär genom att betala en skuld som inte är förfallen, med annat än sedvanliga betalningsmedel. Det medför påtaglig fara för att andra borgenärers rätt förringas avsevärt.',[
 [X11.omb,'Svågern är borgenär och får betalt för en verklig skuld. Egendomen ges inte bort.'],
 [X11.vmb,'Han har inte slösat bort tillgångarna. Han har låtit en borgenär gå före de andra.'],
 [X11.fk,'Han har inte lämnat oriktiga uppgifter i konkursen.']],'11:4');
farre['v06-otillborligt-gynnande-av-borgenar']=FARRE_EGNA;
rk('v03-bokforingsbrott',1,'Vilka påståenden om bokföringsbrott stämmer med lagtexten?','11 kap. 5 §',
 ['Brottet kan begås genom att underlåta att bokföra affärshändelser','Brottet kan begås genom att underlåta att bevara räkenskapsinformation','Brottet kan begås genom att lämna oriktiga uppgifter i bokföringen','Brottet kan begås både uppsåtligen och av oaktsamhet','Det krävs att rörelsens förlopp, ekonomiska resultat eller ställning inte i huvudsak kan bedömas med ledning av bokföringen'],
 [['Det krävs att någon borgenär har lidit skada',INTE('Det avgörande är att rörelsen inte kan bedömas med ledning av bokföringen.')],
  ['Det krävs att skatt har undandragits',INTE('Undandragande av skatt bedöms enligt skattebrottslagen.')],
  ['Varje fel i bokföringen är bokföringsbrott','Det krävs att rörelsens förlopp, resultat eller ställning inte i huvudsak kan bedömas med ledning av bokföringen.']]);
tx('v03-bokforingsbrott',2,'Ägaren till en restaurang, som drivs som aktiebolag, bokför under ett helt räkenskapsår inga av rörelsens intäkter eller kostnader och sparar inga kvitton. Det går inte att se hur rörelsen har gått. Omsättningen var omkring tre miljoner kronor.','Han har åsidosatt bokföringsskyldigheten genom att inte bokföra affärshändelser och inte bevara räkenskapsinformation, så att rörelsens förlopp och resultat inte kan bedömas.',[
 [X11.rbok,'Hela bokföringen saknas för ett år i en rörelse som omsätter miljonbelopp. Det är inte ringa.'],
 [X11.omb,'Han har inte förstört eller gett bort egendom på obestånd.'],
 ['@v03-troloshet-mot-huvudman','Brottet gäller bokföringsskyldigheten, inte ett missbruk av förtroendeställning som har skadat bolaget.']],'11:5');
ny('v03-bokforingsbrott',[{t:'vem',n:2,q:'En företagare glömmer av slarv att bokföra en stor del av årets affärshändelser, så att rörelsens resultat inte kan bedömas. Hon hade inte uppsåt. Kan hon dömas för bokföringsbrott?',a:[
 ['Ja, brottet kan begås av oaktsamhet','11 kap. 5 § gäller den som uppsåtligen eller av oaktsamhet åsidosätter bokföringsskyldigheten.'],
 ['Nej, brottet kräver uppsåt','Lagtexten anger uttryckligen att också oaktsamhet räcker.'],
 ['Nej, brottet kräver grov oaktsamhet','Lagtexten anger oaktsamhet, utan krav på att den är grov.'],
 ['Ja, men bara om någon borgenär har lidit skada','Skada för en borgenär är inget rekvisit.']],s:'BrB 11:5'}]);
farre['v03-bokforingsbrott']=FARRE_EGNA;
G('v03-grovt-bokforingsbrott','11 kap. 5 §','ett bokföringsbrott',['Åsidosättandet har avsett mycket betydande belopp','Gärningsmannen har använt falsk handling','Gärningen har ingått som ett led i en brottslighet som utövats systematiskt'],['Gärningsmannen har tidigare gått i konkurs','Bokföringen har skötts av någon annan','Bolaget har haft anställda']);
tx('v03-grovt-bokforingsbrott',3,'Ett byggbolag bokför under tre år falska fakturor på sammanlagt 40 miljoner kronor från bolag som inte har utfört något arbete. Fakturorna används för att dölja utbetalningar av svarta löner. Ägaren har själv ordnat fakturorna.','Oriktiga uppgifter har lämnats i bokföringen. Åsidosättandet avser mycket betydande belopp, falska handlingar har använts och gärningen ingår i en systematisk brottslighet. Det gör brottet grovt.',[
 [X11.bok,'Beloppen, de falska fakturorna och systematiken gör brottet grovt.'],
 [X11.gomb,'Frågan gäller de oriktiga uppgifterna i bokföringen, inte att egendom har förts bort från borgenärerna på obestånd.'],
 ['@v03-grov-troloshet-mot-huvudman','Bolaget är ägarens eget, och frågan gäller bokföringsskyldigheten.']],'11:5');
farre['v03-grovt-bokforingsbrott']=FARRE_EGNA;
farre['v04-ringa-bokforingsbrott']='Gränsen mot bokföringsbrott av normalgraden är en bedömning av omfattning och belopp. Ingen praxis är läst, så ett säkert typexempel går inte att ge.';
ny('v04-ringa-bokforingsbrott',[{t:'atal',n:2,q:'Vad gäller för åklagarens rätt att väcka åtal för ett bokföringsbrott som är ringa?',a:[
 ['Åtal får väckas bara om det av särskilda skäl är påkallat från allmän synpunkt','Det följer av 11 kap. 8 § andra stycket.'],
 ['Åtal får väckas bara om en borgenär anger brottet','Lagtexten kräver inte angivelse.'],
 ['Åtal ska alltid väckas','För ringa bokföringsbrott gäller en särskild åtalsprövning.'],
 ['Ringa bokföringsbrott får inte åtalas alls','Åtal får väckas om det av särskilda skäl är påkallat från allmän synpunkt.']],s:'BrB 11:8'}]);

// ---------- Strukna efter den oberoende granskningen av 2.11 ----------
// Granskaren fann ett annat svar försvarbart eller att rättsläget har ändrats sedan avgörandet. Frågorna tas bort ur alla pass.
const STRUKNA211=["En man vill ha betalt av en affärsbekant och ger en okänd pe", "En man följer efter en kvinna som går hem genom en park. Han", "En förälder badar sin ettåring i badkaret. Föräldern lämnar ", "En kvinna kliver en sommarkväll ner i en gammal eka med lågt", "En man kapar nattetid signalkablarna längs en järnväg för at", "I en gruppchatt skriver en man till en annan deltagare: ”Gå ", "Två vänner har tillbringat natten tillsammans och är påverka", "En starkt berusad 19-åring gör sällskap med en äldre man en ", "På en fest där alla är mer eller mindre alkoholpåverkade häl", "En gymnasieelev grips under en lektion. I bältet har han en ", "Någon går in i en främmande lägenhet genom en olåst dörr och", "Två poliser bryter upp en mans armar på ryggen för att sätta", "Sex eller sju ungdomar i ett gäng bestämmer sig hemma hos en", "En man slår sin sambo med knuten hand i ansiktet så att hon ", "En elev vägrar följa lärarens tillsägelser och fäller grovt ", "En man som vet att han bär på hiv har under flera år oskydda", "En man misstänks för att ha använt narkotika och blir enligt", "Vilka omständigheter har betydelse för om ett människorov är", "Vad är en utgångspunkt för bedömningen av om ett barnfridsbr"];
for(const id of Object.keys(sets))sets[id]=sets[id].filter(q=>!STRUKNA211.some(p=>q.q.startsWith(p)));

// ---------- Skäl för färre än sex typexempel, efter utbyggnaden ----------
farre['v03-manniskoexploatering']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grovt-olaga-tvang']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-oskuldskontroll']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-intygande-av-sexuell-oskuld']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grov-fridskrankning']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grov-kvinnofridskrankning']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-olaga-forfoljelse']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-family-aktenskapstvang']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-family-barnaktenskapsbrott']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-family-aktenskapsresebrott']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-family-aktenskapsresebrott-mot-barn']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-hedersfortryck']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grovt-olaga-hot']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['grovt-hemfridsbrott']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['grovt-olaga-intrang']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-olovlig-identitetsanvandning']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grovt-olaga-integritetsintrang']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['psykiskt-vald']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-brytande-av-post-eller-telehemlighet']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-intrang-i-forvar']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-olovlig-avlyssning']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-brb4-9b']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grovt-dataintrang']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grov-valdtakt']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-sexuellt-overgrepp']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grovt-sexuellt-overgrepp']='Ett typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grov-valdtakt-mot-barn']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-sexuellt-overgrepp-mot-barn']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-grovt-sexuellt-overgrepp-mot-barn']='Ett typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-family-samlag-med-avkomling']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-utnyttjande-av-barn-for-sexuell-posering']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-utnyttjande-av-barn-genom-kop-av-sexuell-handling']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-sexuellt-ofredande-mot-barn']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-grovt-sexuellt-ofredande-mot-barn']='Ett typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-kontakt-for-att-traffa-ett-barn-i-sexuellt-syfte']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-kop-av-sexuell-tjanst']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-koppleri']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grovt-koppleri']='Ett typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['grovt-bedrageri']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-grovt-fordringsbedrageri']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v05-olovlig-befattning-med-betalningsverktyg']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-foretagskapning']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grov-utpressning']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-ocker']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-grovt-ocker']='Ett typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-grovt-haleri']='Ett typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-utforselhaleri']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-haleriforseelse']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v05-oredligt-forfarande']='Två typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['forolampning-tjansteman']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['grovt-vald-hot-tjansteman']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-rymning']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-framjande-av-flykt']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-cover-overtradelse-av-myndighets-bud']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v15-cover-hindrande-av-forrattning']='Tre typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-foregivande-av-allman-stallning']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['ringa-skadegorelse']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-averkan']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['grov-skadegorelse']='Fyra typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-tagande-av-olovlig-vag']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v03-framkallande-av-fara-for-annan']='Fem typexempel: de lästa avgöranden och förarbetsuttalanden som finns, och egna exempel som följer direkt av lagtextens rekvisit. Fler egna exempel skulle kräva en bedömning av grad eller av omständigheter som lagtexten inte avgör.';
farre['v04-grovt-ocker']='Två typexempel som följer direkt av de omständigheter som lagtexten räknar upp för grovt brott. Fler egna exempel skulle kräva en bedömning som lagtexten inte avgör.';
farre['v03-grovt-haleri']='Två typexempel som följer direkt av de omständigheter som lagtexten räknar upp för grovt brott. Fler egna exempel skulle kräva en bedömning som lagtexten inte avgör.';
farre['v04-grovt-utforselhaleri']='Ett typexempel som följer direkt av de omständigheter som lagtexten räknar upp för grovt brott. Fler egna exempel skulle kräva en bedömning som lagtexten inte avgör.';
farre['v03-grovt-koppleri']='Två typexempel som följer direkt av de omständigheter som lagtexten räknar upp för grovt brott. Fler egna exempel skulle kräva en bedömning som lagtexten inte avgör.';
farre['v04-grov-manniskoexploatering']='Ett typexempel som följer direkt av de omständigheter som lagtexten räknar upp för grovt brott. Fler egna exempel skulle kräva en bedömning som lagtexten inte avgör.';
farre['v04-grov-rymning']='Två typexempel som följer direkt av de omständigheter som lagtexten räknar upp för grovt brott. Fler egna exempel skulle kräva en bedömning som lagtexten inte avgör.';
for(const id of ["v03-manniskorov","v03-manniskohandel","v03-olaga-frihetsberovande","v05-barnfridsbrott","v03-olaga-tvang","v03-olaga-hot","hemfridsbrott","olaga-intrang","v03-krankande-fotografering","v03-olaga-integritetsintrang","ofredande","v03-dataintrang","v03-sexuellt-ofredande","bedrageri","ringa-bedrageri","v03-utpressning","v03-haleri","valdsamt-motstand","v05-angrepp-mot-tjansteman","v03-skyddande-av-brottsling","v03-vallande-till-kroppsskada-eller-sjukdom","v03-vallande-till-annans-dod"])delete farre[id];

// ---------- Öva tvångsmedel: rättegångsbalken 23–28 kap. och JO-beslut ----------
// g = kapitel, k:'jo' = bedömningsfråga ur ett JO-beslut (JO:s egen sammanfattning läst), annars regelfråga ur lagtexten.
const TV=[
// RB 23 kap.
{g:'RB 23 kap.',n:1,q:'En man har fått en kallelse till förhör på polisstationen, som ligger två mil från hans bostad. Han uteblir utan giltig orsak. Vad får göras?',a:[
 ['Han får hämtas till förhöret','Den som utan giltig orsak inte följer en kallelse får hämtas, om förhöret ska hållas inom tio mil från bostaden eller den plats där han uppehöll sig när kallelsen togs emot.'],
 ['Han får gripas','Gripande kräver skäl för anhållande enligt 24 kap. Att utebli från ett förhör räcker inte.'],
 ['Ingenting, förhör är frivilliga','Den som uteblir utan giltig orsak får hämtas enligt 23 kap. 7 § första stycket.'],
 ['Han får bara kallas på nytt vid vite','Vite är en möjlighet, men hämtning är också tillåten enligt 23 kap. 7 §.']],s:'RB 23:7'},
{g:'RB 23 kap.',n:2,q:'När får någon hämtas till förhör utan att först ha kallats?',a:[
 ['När brottet kan ge fängelse och det skäligen kan befaras att personen inte följer en kallelse eller försvårar utredningen','Det framgår av 23 kap. 7 § andra stycket. Personen ska också uppehålla sig inom tio mil, om det inte är av synnerlig vikt att förhöret hålls.'],
 ['Alltid när utredaren bedömer att det går fortare att hämta personen än att skicka en kallelse och vänta på att den följs','Lagen kräver ett brott som kan ge fängelse och en konkret risk för att kallelsen inte följs eller att utredningen försvåras.'],
 ['Bara när åklagaren redan har anhållit personen i hans eller hennes frånvaro','Den som ska anhållas hämtas inte till förhör. Hämtning har egna förutsättningar.'],
 ['Aldrig, eftersom en skriftlig kallelse alltid måste ha delgetts personen först','23 kap. 7 § andra stycket tillåter hämtning utan kallelse under vissa förutsättningar.']],s:'RB 23:7'},
{g:'RB 23 kap.',n:3,k:'jo',q:'En kvinna misstänks för att ha anordnat en allmän sammankomst utan tillstånd. Polisen beslutar att hon ska hämtas till förhör utan kallelse och gör fem dagar senare husrannsakan i hennes bostad för att hämta henne. Inget konkret talar för att hon inte skulle komma på en kallelse eller skulle försvåra utredningen. Hur ska besluten bedömas?',a:[
 ['Besluten om hämtning utan kallelse och om husrannsakan saknade stöd i lag','JO fann att utredningen inte gav underlag för att det skäligen kunde befaras att hon inte skulle följa en kallelse eller skulle försvåra utredningen. JO betonade också att hämtning inte får användas i annat syfte än det lagstiftaren avsett.'],
 ['Båda besluten var riktiga, eftersom det misstänkta brottet kan ge fängelse','Det räcker inte. Det måste också skäligen kunna befaras att kallelsen inte följs eller att utredningen försvåras.'],
 ['Hämtningen var riktig men husrannsakan var fel','Husrannsakan för att söka efter den som ska hämtas förutsätter ett lagligt hämtningsbeslut. Båda besluten saknade stöd.'],
 ['Hämtningen var fel, men husrannsakan var riktig','Båda besluten saknade stöd i lag. JO kritiserade Polismyndigheten för besluten och för bristfällig dokumentation.']],s:'JO dnr 5081-2020; RB 23:7'},
{g:'RB 23 kap.',n:3,k:'jo',q:'En man grips som misstänkt för ett allvarligt brott på ett bristfälligt underlag. Efter en timme står det klart att skälen inte räcker för gripande. Polisen beslutar då i stället att han ska hämtas till förhör utan kallelse och håller kvar honom. Vad gäller?',a:[
 ['Hämtning till förhör får inte ersätta ett gripande som det saknas förutsättningar för','JO kritiserade både beslutet om gripande och beslutet om hämtning.'],
 ['Det var rätt att byta till hämtning, som är det mindre ingripande tvångsmedlet','JO fann att hämtningsbeslutet var en förhastad åtgärd utan egna förutsättningar.'],
 ['Hämtning till förhör utan kallelse är alltid tillåten vid allvarliga brott','Hämtning utan kallelse har egna förutsättningar i 23 kap. 7 § andra stycket.'],
 ['Polisen borde själv ha beslutat att anhålla honom i stället','Anhållande beslutas av åklagare och kräver skäl som inte fanns.']],s:'JO dnr 4761-2013; RB 23:7 och 24:7'},
{g:'RB 23 kap.',n:1,q:'En polispatrull kommer till en butik där en man just nu slår sönder inredningen. En kund som står bredvid och har sett allt vill gå hem, trots att en polisman säger åt honom att följa med till förhör. Han har ingen giltig orsak att vägra. Vad gäller?',a:[
 ['Kunden är skyldig att följa med till ett förhör som hålls omedelbart, och får annars tas med','Den som befinner sig på den plats där ett brott förövas är skyldig att följa med till ett förhör som hålls omedelbart därefter.'],
 ['Kunden får gripas och hållas kvar i egenskap av vittne till brottet','Vittnen grips inte. Bestämmelsen i 23 kap. 8 § ger rätt att ta med personen till förhör.'],
 ['Kunden får gå hem och kan bara kallas skriftligt till ett senare förhör','23 kap. 8 § ger rätt att kräva att personen följer med direkt.'],
 ['Kunden får hållas kvar på platsen i upp till tolv timmar utan vidare','Skyldigheten att stanna för förhör är som huvudregel högst sex timmar enligt 23 kap. 9 §.']],s:'RB 23:8'},
{g:'RB 23 kap.',n:2,q:'När gäller skyldigheten att följa med till förhör också den som befinner sig inom ett område i anslutning till den plats där ett brott nyligen har förövats?',a:[
 ['När brottet har ett minimistraff på fängelse i fyra år, eller vid försök till ett sådant brott','Det framgår av 23 kap. 8 § andra stycket.'],
 ['Vid alla brott som kan ge fängelse, och vid försök till sådana brott','Den utvidgade regeln kräver ett minimistraff på fyra års fängelse.'],
 ['Bara vid mord, och inte vid försök till mord','Regeln gäller alla brott med minst fyra års minimistraff.'],
 ['Aldrig, skyldigheten gäller bara den som är på själva brottsplatsen','Andra stycket utvidgar skyldigheten vid de allvarligaste brotten.']],s:'RB 23:8'},
{g:'RB 23 kap.',n:1,q:'Hur länge är en vuxen som inte är anhållen eller häktad skyldig att stanna kvar för förhör?',a:[
 ['Sex timmar, och den som kan misstänkas ytterligare sex timmar om det är av synnerlig vikt','Det framgår av 23 kap. 9 § första stycket.'],
 ['Tolv timmar, oavsett om personen är misstänkt eller vittne','Förlängningen med sex timmar gäller bara den som kan misstänkas för brottet och kräver synnerlig vikt.'],
 ['Tre timmar, och ytterligare tre timmar om det är av synnerlig vikt','Tre timmar gäller för den som är under femton år.'],
 ['Tills förhörsledaren bedömer att förhöret är klart','Lagen sätter en yttersta gräns.']],s:'RB 23:9'},
{g:'RB 23 kap.',n:2,q:'Hur länge är ett barn under femton år som huvudregel skyldigt att stanna kvar för förhör?',a:[
 ['Tre timmar','Det framgår av 23 kap. 9 § andra stycket. Tiden kan förlängas om det är av synnerlig vikt för utredningen.'],
 ['Sex timmar','Sex timmar är huvudregeln för den som har fyllt femton år.'],
 ['En timme','Huvudregeln för barn under femton år är tre timmar.'],
 ['Barn under femton år får inte förhöras','De får förhöras, men tiden är kortare.']],s:'RB 23:9'},
{g:'RB 23 kap.',n:3,k:'jo',q:'En man misstänks för att ha använt narkotika, tas med till förhör och kroppsbesiktigas. När provet är taget hålls han kvar i nästan tre timmar innan han förhörs. Under tiden gör polisen husrannsakan i hans bostad. Hur ska kvarhållandet bedömas?',a:[
 ['Det fanns inte förutsättningar att ta med honom till förhör eller att hålla kvar honom','JO fann betydande fel och fick intrycket att polisen ville genomföra husrannsakan utan att han kunde närvara, vilket JO betecknade som allvarligt.'],
 ['Det var tillåtet, eftersom sextimmarsgränsen inte hade passerats','Sextimmarsgränsen är en yttersta gräns. Det måste finnas förutsättningar för förhöret och för att hålla kvar personen.'],
 ['Det var tillåtet, eftersom husrannsakan i hans bostad pågick','Att hålla kvar någon för att han inte ska kunna närvara vid en husrannsakan är inte ett godtagbart syfte.'],
 ['Det var tillåtet, men åtgärderna borde ha dokumenterats bättre','Felet låg inte bara i dokumentationen. JO kritiserade också kroppsvisitationen, beslaget av telefonen, medtagandet och kvarhållandet.']],s:'JO dnr 7330-2016; RB 23:8, 23:9 och 28:7'},
{g:'RB 23 kap.',n:2,q:'En misstänkt som ska förhöras har sin mobiltelefon i fickan. När får polisen kräva att han tillfälligt lämnar ifrån sig den?',a:[
 ['När det kan antas att utredningen annars försvåras','Det framgår av 23 kap. 9 a §. Vägrar han får en polisman tillfälligt omhänderta utrustningen.'],
 ['Alltid under ett förhör','Lagen kräver att det kan antas att utredningen annars försvåras.'],
 ['När förhörsledaren inte vill bli inspelad','Bestämmelsen är till för att hindra att utredningen försvåras, inte för att hindra inspelning.'],
 ['Aldrig utan beslut om beslag','23 kap. 9 a § ger en egen rätt till tillfälligt omhändertagande.']],s:'RB 23:9 a'},
{g:'RB 23 kap.',n:3,k:'jo',q:'En misstänkt vill spela in sitt eget förhör med mobiltelefonen. Polisen säger nej, tar telefonen ifrån honom med hänvisning till 23 kap. 9 a § och söker igenom hans jacka. Det finns ingen risk att han försvårar utredningen. Hur ska åtgärderna bedömas?',a:[
 ['De saknade lagstöd: bestämmelsen är inte till för att hindra att förhöret spelas in','JO fann att polisen varken hade rätt att omhänderta telefonen eller att söka igenom jackan. Bestämmelsen kan enligt JO inte användas för att upprätthålla ordningen vid förhöret eller för att förhörsledaren tycker att en inspelning är obehaglig.'],
 ['De var tillåtna, eftersom den som hörs inte får spela in sitt förhör','Bestämmelsen syftar till att hindra att utredningen försvåras genom kommunikation med andra.'],
 ['Omhändertagandet var tillåtet, men inte genomsökningen av jackan','Ingen av åtgärderna hade stöd i lag.'],
 ['De var tillåtna, eftersom telefonen kunde ha tagits i beslag','Polisen åberopade 23 kap. 9 a §, och förutsättningarna där var inte uppfyllda.']],s:'JO dnr 8063-2019; RB 23:9 a'},
{g:'RB 23 kap.',n:2,q:'En polisman griper en person på bar gärning innan någon har beslutat att inleda förundersökning. Vad gäller om förundersökningen?',a:[
 ['Förundersökningen inleds genom att polismannen beslutar om och verkställer tvångsmedlet','Det framgår av 23 kap. 3 § första stycket, med vissa undantag.'],
 ['Gripandet är ogiltigt utan ett föregående beslut om förundersökning','Tvångsmedlet inleder i sig förundersökningen.'],
 ['Förundersökning inleds först när åklagaren har anhållit personen','Den inleds redan genom polismannens användning av tvångsmedlet.'],
 ['Ingen förundersökning behövs vid gripande','Förundersökningen inleds genom tvångsmedlet.']],s:'RB 23:3'},
{g:'RB 23 kap.',n:2,q:'När ska den som är misstänkt för brott underrättas om misstanken?',a:[
 ['När han eller hon har blivit skäligen misstänkt för brottet, i samband med förhöret','Det framgår av 23 kap. 18 §.'],
 ['Först när åklagaren väcker åtal för brottet','Underrättelsen ska ske redan när den skäligen misstänkte hörs.'],
 ['Bara om den misstänkte själv frågar vad saken gäller','Underrättelsen är en skyldighet för utredaren.'],
 ['Först vid slutdelgivningen, när förundersökningen är klar och den misstänkte får ta del av hela utredningen','Då sker slutdelgivning. Misstanken ska delges tidigare.']],s:'RB 23:18'},
{g:'RB 23 kap.',n:3,k:'jo',q:'En sextonåring hämtas till förhör och hans mobiltelefon tas i beslag. Redan vid hämtningen frågar polisen efter pinkoden, innan han har delgetts misstanke och fått veta att han har rätt att vara tyst. Vad gäller?',a:[
 ['Frågan får ställas, men den bör ställas inom ett förhör, efter delgivning av misstanke och information om rättigheter','JO fann att agerandet äventyrade rätten till en rättvis rättegång och inte var förenligt med barnkonventionen. Den misstänkte ska enligt JO också kunna ha en försvarare närvarande.'],
 ['Polisen får aldrig fråga en misstänkt om koden till en beslagtagen telefon','JO uttalade att frågan får ställas, men inom ramen för ett förhör.'],
 ['Den misstänkte är skyldig att uppge koden när telefonen har tagits i beslag, och frågan får därför ställas när som helst','Den misstänkte har rätt att vara tyst och behöver inte bidra till utredningen av sin egen skuld.'],
 ['Frågan var oproblematisk, eftersom telefonen redan var tagen i beslag','Uppgiften om lösenordet är enligt JO en del av utredningen av brottet.']],s:'JO dnr 2426-2022; RB 23:18'},
{g:'RB 23 kap.',n:3,k:'jo',q:'En sjuttonåring som misstänks för ringa narkotikabrott säger att han inte vill förhöras utan försvarare och namnger den advokat han vill ha. Polisen håller ändå förhöret utan försvarare. Hur ska polisens agerande bedömas?',a:[
 ['Polisen respekterade inte hans rätt till försvarare, och det var inte förenligt med barnets bästa','JO kritiserade Polismyndigheten.'],
 ['Det var tillåtet att hålla förhöret, eftersom brottet var ringa','Rätten att ha försvarare närvarande vid förhör gäller den misstänkte även vid mindre allvarliga brott.'],
 ['Det var tillåtet, eftersom han hade fyllt femton år och var straffmyndig','Hans ålder gjorde tvärtom rätten till försvarare särskilt viktig.'],
 ['Förhöret fick hållas utan försvarare, men det borde ha spelats in','JO:s kritik gällde att förhöret hölls utan försvarare.']],s:'JO dnr 4030-2024; RB 23:10'},
// RB 24 kap.
{g:'RB 24 kap.',n:1,q:'Vilka är de tre särskilda häktningsskälen i 24 kap. 1 §?',a:[
 ['Risk för att den misstänkte avviker, försvårar utredningen eller fortsätter sin brottsliga verksamhet','De brukar kallas flyktfara, kollusionsfara och recidivfara.'],
 ['Risk för att den misstänkte hotar vittnen, saknar bostad eller är påverkad','Lagen anger flyktfara, kollusionsfara och recidivfara.'],
 ['Brottets svårhet, den misstänktes ålder och allmänhetens förtroende','Det är inte de tre häktningsskälen.'],
 ['Att brottet är erkänt, att bevisningen är stark och att straffet blir fängelse','Häktningsskälen gäller risker, inte bevisläget.']],s:'RB 24:1'},
{g:'RB 24 kap.',n:1,q:'Vilken misstankegrad och vilken straffskala kräver huvudregeln om häktning i 24 kap. 1 § första stycket?',a:[
 ['Sannolika skäl och ett brott med fängelse i ett år eller mer i straffskalan','Dessutom krävs något av de särskilda häktningsskälen.'],
 ['Skälig misstanke och ett brott för vilket fängelse kan följa','Skälig misstanke räcker bara enligt 24 kap. 3 §, när det är av synnerlig vikt att personen tas i förvar.'],
 ['Sannolika skäl och ett brott med minst två års minimistraff','Kravet är att fängelse i ett år eller mer är föreskrivet för brottet.'],
 ['Tillräckliga skäl för åtal och ett brott som kan ge fängelse','Det är kravet för åtal, inte för häktning.']],s:'RB 24:1'},
{g:'RB 24 kap.',n:2,q:'När ska häktning ske, om det inte är uppenbart att skäl till häktning saknas?',a:[
 ['Bland annat när brottet har ett minimistraff på fängelse i ett år och sex månader','Det framgår av 24 kap. 1 § andra stycket i dess nuvarande lydelse. Regeln gäller också vissa förstadier och bland annat grov fridskränkning.'],
 ['Bara när brottet har ett minimistraff på fängelse i två år','Gränsen är numera ett år och sex månader.'],
 ['Vid alla brott som har fängelse i straffskalan','Presumtionen gäller bara de allvarligare brotten som räknas upp i andra stycket.'],
 ['Aldrig, rätten avgör alltid fritt om någon ska häktas','Andra stycket innehåller en presumtion för häktning.']],s:'RB 24:1'},
{g:'RB 24 kap.',n:2,q:'En person är på sannolika skäl misstänkt för ett brott som bara kan ge böter. Han är okänd och vägrar säga vad han heter och var han bor. Kan han häktas?',a:[
 ['Ja, den som är okänd och vägrar uppge namn och hemvist får häktas oavsett brottets beskaffenhet','Det framgår av 24 kap. 2 §. Proportionalitetsprincipen gäller ändå. Det krävs sannolika skäl för misstanken.'],
 ['Nej, häktning är aldrig möjlig när brottet bara kan ge böter','24 kap. 2 § gäller oberoende av brottets beskaffenhet.'],
 ['Ja, men bara om han dessutom är utländsk medborgare','Medborgarskapet avgör inte.'],
 ['Nej, polisen får bara fotografera honom och ta hans fingeravtryck för att kunna fastställa vem han är','24 kap. 2 § ger en möjlighet till häktning.']],s:'RB 24:2'},
{g:'RB 24 kap.',n:3,k:'jo',q:'Tre kvinnor misstänks för en förseelse mot lokala ordningsföreskrifter, som bara kan ge penningböter. De saknar hemvist i Sverige, och polisen griper dem för att de annars kan lämna landet. Hur ska gripandena bedömas?',a:[
 ['Det var oförenligt med proportionalitetsprincipen att gripa dem för en förseelse som bara kan ge penningböter','JO kritiserade polisen. Att 24 kap. 2 § formellt kan vara tillämplig räcker inte, eftersom åtgärden också måste vara proportionerlig.'],
 ['Gripandena var riktiga, eftersom 24 kap. 2 § gäller oberoende av brottets beskaffenhet','Också då måste skälen för åtgärden uppväga intrånget.'],
 ['Gripandena var fel eftersom utlänningar inte får gripas','Skälet var proportionaliteten, inte kvinnornas hemvist.'],
 ['Gripandena var riktiga, eftersom kvinnorna annars kunde lämna landet','Risken att de lämnade landet räckte inte. JO fann gripandena oproportionerliga.']],s:'JO dnr 457-2014; RB 24:2 och 24:7'},
{g:'RB 24 kap.',n:1,q:'Vem beslutar om anhållande?',a:[
 ['Åklagaren','Det framgår av 24 kap. 6 § tredje stycket.'],
 ['Polisen','En polisman får gripa i brådskande fall, men anhållande beslutas av åklagare.'],
 ['Rätten','Rätten beslutar om häktning.'],
 ['Undersökningsledaren, oavsett om det är polis eller åklagare','Beslutet är förbehållet åklagaren.']],s:'RB 24:6'},
{g:'RB 24 kap.',n:1,q:'När får en polisman gripa en misstänkt utan att åklagaren har beslutat om anhållande?',a:[
 ['När det finns skäl att anhålla personen och fallet är brådskande','Det framgår av 24 kap. 7 § första stycket.'],
 ['Alltid när någon är skäligen misstänkt för ett brott','Det krävs skäl för anhållande och att fallet är brådskande.'],
 ['Bara när personen påträffas på bar gärning eller flyende fot','På bar gärning får var och en gripa. En polisman får också gripa i brådskande fall när det finns anhållningsskäl.'],
 ['Bara efter ett muntligt besked från rätten','Rätten beslutar om häktning, inte om gripande.']],s:'RB 24:7'},
{g:'RB 24 kap.',n:3,k:'jo',q:'En polis för ut en man från en nattklubb och misstänker att mannens dyra klocka kommer från brott. Polisen hinner ringa flera samtal men kontaktar inte åklagare, utan griper själv mannen. Vad gäller?',a:[
 ['Åklagaren skulle ha prövat frågan: fallet är inte brådskande när det finns tid att kontakta åklagare','JO uttalade att gripande är en provisorisk åtgärd i avvaktan på åklagarens beslut.'],
 ['Gripandet var riktigt, eftersom polisen alltid får gripa vid skälig misstanke','Polismans gripande förutsätter ett brådskande fall.'],
 ['Gripandet var fel eftersom häleri inte kan leda till gripande','JO:s kritik gällde att åklagaren inte kontaktades trots att det fanns tid, inte vilket brott misstanken avsåg.'],
 ['Gripandet var riktigt, eftersom det gick fortare än att vänta på åklagaren','Fallet är inte brådskande när det finns tid att kontakta åklagaren. Så bedömde JO saken.']],s:'JO dnr 2676-2022; RB 24:7'},
{g:'RB 24 kap.',n:1,q:'En butiksvakt ser en person springa från butiken med varor som han just har tagit utan att betala. Brottet kan ge fängelse. Får en privatperson gripa honom?',a:[
 ['Ja, var och en får gripa den som påträffas på bar gärning, om brottet kan ge fängelse','Det framgår av 24 kap. 7 § andra stycket. Detsamma gäller den som påträffas på flyende fot. Den gripne ska skyndsamt överlämnas till närmaste polisman.'],
 ['Nej, bara poliser får gripa den som misstänks för brott','Envarsgripande är tillåtet enligt 24 kap. 7 § andra stycket.'],
 ['Ja, men rätten gäller bara ordningsvakter och väktare i tjänst','Rätten gäller var och en.'],
 ['Ja, och den gripne får hållas kvar tills ägaren har fått tillbaka varorna','Den gripne ska skyndsamt överlämnas till polis.']],s:'RB 24:7'},
{g:'RB 24 kap.',n:2,q:'Vad ska ske så snart som möjligt när en polisman har gripit någon?',a:[
 ['Den gripne ska förhöras, och gripandet ska skyndsamt anmälas till åklagaren','Det framgår av 24 kap. 8 § andra stycket. Åklagaren ska efter förhöret omedelbart besluta om den misstänkte ska anhållas.'],
 ['Den gripne ska föras till häkte i väntan på rättens prövning','Till häkte förs den som har häktats.'],
 ['Rätten ska underrättas om gripandet inom ett dygn','Det är åklagaren som ska underrättas skyndsamt.'],
 ['Den gripne ska friges om förhör inte har hållits inom sex timmar','Någon sådan regel finns inte. Åklagaren ska omedelbart besluta om anhållande efter förhöret.']],s:'RB 24:8'},
{g:'RB 24 kap.',n:3,k:'jo',q:'En femtonåring grips för försök till stöld ur ett skåp på ett badhus. Förhöret börjar nästan fem timmar efter gripandet, och först en timme därefter anmäls gripandet till åklagaren. Hur ska polisens hantering bedömas?',a:[
 ['Den höll inte skyndsamhetskravet: är den gripne under arton år ska åklagaren underrättas snarast','JO kritiserade också två åklagare för att femtonåringen anhölls och för att anhållandet inte hävdes tidigare. JO uttalade att anmälan ofta bör göras redan före förhöret när den gripne är ung.'],
 ['Den var riktig, eftersom förhöret måste hållas före anmälan till åklagaren','JO uttalade att anmälan till åklagaren ofta bör ske redan innan förhöret har hållits när den gripne är ung.'],
 ['Den var riktig, eftersom lagen inte anger någon frist i timmar','Lagen kräver att anmälan görs skyndsamt, och det kravet var inte uppfyllt.'],
 ['Den var riktig, eftersom den gripne hade fyllt femton år och var straffmyndig','Skyndsamhetskravet gäller alla gripna och är särskilt strängt för den som är under arton år. JO kritiserade Polismyndigheten för dröjsmålet.']],s:'JO dnr 6383-2014; RB 24:8'},
{g:'RB 24 kap.',n:2,q:'Får polisen själv häva ett gripande?',a:[
 ['Ja, före underrättelsen till åklagaren, om det är uppenbart att skäl för fortsatt frihetsberövande saknas','Det framgår av 24 kap. 8 § tredje stycket. Polismyndigheten får häva gripandet, och i omedelbar anslutning till gripandet även den polisman som fattade beslutet.'],
 ['Nej, när någon väl är gripen får beslutet bara hävas av åklagaren, som ska underrättas skyndsamt','Före underrättelsen till åklagaren får polisen häva gripandet under de angivna förutsättningarna.'],
 ['Nej, ett gripande kan bara hävas av rätten efter förhandling','Rätten prövar häktning, inte gripande.'],
 ['Ja, när som helst och utan några särskilda förutsättningar','Det krävs att det är uppenbart att skäl för fortsatt frihetsberövande saknas och att åklagaren ännu inte har underrättats.']],s:'RB 24:8'},
{g:'RB 24 kap.',n:1,q:'Vad ska den som grips få besked om?',a:[
 ['Det brott som han eller hon är misstänkt för och grunden för frihetsberövandet','Det framgår av 24 kap. 9 §.'],
 ['Hela det förundersökningsmaterial som finns mot honom eller henne','Den gripne ska få besked om brottet och grunden för frihetsberövandet.'],
 ['Ingenting förrän en försvarare har kommit till platsen','Beskedet ska lämnas när personen grips.'],
 ['Bara namnet på den polis som har fattat beslutet','Brottet och grunden för frihetsberövandet ska anges.']],s:'RB 24:9'},
{g:'RB 24 kap.',n:2,q:'När ska åklagaren senast begära den anhållne häktad?',a:[
 ['Senast klockan tolv tredje dagen efter anhållningsbeslutet','Det framgår av 24 kap. 12 §. Annars ska anhållandet omedelbart hävas. Framställningen ska göras utan dröjsmål.'],
 ['Senast klockan tolv dagen efter anhållningsbeslutet','Fristen är klockan tolv tredje dagen efter anhållningsbeslutet.'],
 ['Senast en vecka efter anhållningsbeslutet','Fristen är klockan tolv tredje dagen efter anhållningsbeslutet.'],
 ['Senast fyra dygn efter att personen greps','Fyra dygn är den yttersta gränsen för när häktningsförhandlingen ska hållas.']],s:'RB 24:12'},
{g:'RB 24 kap.',n:2,q:'Vem har rätt att få veta att en person har gripits?',a:[
 ['Den frihetsberövade har rätt att så snart som möjligt få en nära anhörig underrättad','Det framgår av 24 kap. 21 a §. Underrättelsen får skjutas upp om det är nödvändigt för att utredningen inte väsentligen ska försvåras.'],
 ['Ingen får underrättas förrän förundersökningen är avslutad','Huvudregeln är att en anhörig ska underrättas så snart som möjligt.'],
 ['Bara den frihetsberövades arbetsgivare ska underrättas','Rätten gäller en närmaste anhörig eller någon annan som står särskilt nära.'],
 ['Alla som ringer till polisen och frågar efter personen','Rätten gäller den frihetsberövade och avser en närstående.']],s:'RB 24:21 a'},
// RB 25–26 kap.
{g:'RB 25–26 kap.',n:2,q:'En person är skäligen misstänkt för ett brott som kan ge fängelse, och det finns en risk att han avviker eller på annat sätt undandrar sig lagföring eller straff. Det finns i övrigt ingen anledning att anhålla eller häkta honom. Vilka mindre ingripande åtgärder anger 25 kap.?',a:[
 ['Reseförbud eller anmälningsskyldighet','Det framgår av 25 kap. 1 §.'],
 ['Kvarstad eller förvar av egendom','Kvarstad gäller egendom och regleras i 26 kap.'],
 ['Hämtning till förhör utan kallelse','Hämtning regleras i 23 kap. och har ett annat syfte.'],
 ['Kontaktförbud eller tillträdesförbud','Kontaktförbud och tillträdesförbud regleras i särskilda lagar och har andra syften.']],s:'RB 25:1'},
{g:'RB 25–26 kap.',n:2,q:'Vem beslutar om reseförbud?',a:[
 ['Åklagaren eller rätten','Det framgår av 25 kap. 3 §.'],
 ['En polisman på platsen','Reseförbud beslutas av åklagare eller rätten.'],
 ['Polismyndigheten','Reseförbud beslutas av åklagare eller rätten.'],
 ['Bara rätten','Också åklagaren får besluta om reseförbud.']],s:'RB 25:3'},
{g:'RB 25–26 kap.',n:2,q:'Vad är syftet med kvarstad enligt 26 kap.?',a:[
 ['Att säkra betalning av till exempel böter, skadestånd eller värdet av förverkad egendom','Det krävs skälig misstanke och att det skäligen kan befaras att han undandrar sig att betala.'],
 ['Att säkra föremål som kan ha betydelse som bevis i utredningen','Bevisning säkras genom beslag enligt 27 kap.'],
 ['Att hindra den misstänkte från att lämna landet före rättegången','Det är syftet med reseförbud.'],
 ['Att straffa den misstänkte redan innan domen har fallit','Kvarstad är en säkerhetsåtgärd, inte ett straff.']],s:'RB 26:1'},
{g:'RB 25–26 kap.',n:3,q:'Vid en husrannsakan hos en person som är skäligen misstänkt för grovt bedrägeri hittar polisen 300 000 kronor i kontanter. Skadeståndet beräknas till minst det beloppet. Det finns inget som tyder på att just de pengarna kommer från brottet, men det kan befaras att han gör sig av med dem för att slippa betala skadestånd. Det är fara i dröjsmål. Vad får en polisman göra?',a:[
 ['Ta pengarna i förvar och skyndsamt anmäla det till åklagaren','Det framgår av 26 kap. 3 §. Kvarstad beslutas sedan av rätten. Åklagaren prövar omedelbart om pengarna ska förbli i förvar.'],
 ['Själv besluta om kvarstad på pengarna och anmäla det till rätten','Kvarstad beslutas av rätten.'],
 ['Ingenting, eftersom pengarna inte är bevis i utredningen','Förvar enligt 26 kap. 3 § syftar till att säkra betalning, inte bevisning.'],
 ['Besluta att pengarna är förverkade och ta hand om dem','Förverkande beslutas inte av en polisman på platsen.']],s:'RB 26:3'},
// RB 27 kap.
{g:'RB 27 kap.',n:1,q:'När får ett föremål tas i beslag?',a:[
 ['När det skäligen kan antas ha betydelse för utredningen, vara frånhänt någon genom brott eller kunna förverkas','Det är tre av de fem punkterna i 27 kap. 1 §. De två andra gäller föremål som kan användas för en genomsökning på distans och föremål som har betydelse för en utredning om förverkande.'],
 ['Bara när föremålet tillhör den som är misstänkt för brottet','Vem som äger föremålet avgör inte.'],
 ['Bara när brottet har fängelse i ett år eller mer i straffskalan','Något sådant allmänt krav finns inte för beslag.'],
 ['När polisen bedömer att föremålet behövs i den egna verksamheten eller annars kan komma till nytta för utredare','Beslag kräver något av de ändamål som anges i lagen.']],s:'RB 27:1'},
{g:'RB 27 kap.',n:1,q:'En polisman genomför en laglig kroppsvisitation och hittar en påse med narkotika. Behöver han ett särskilt beslut av undersökningsledaren för att ta påsen i beslag?',a:[
 ['Nej, den som lagligen verkställer en kroppsvisitation får ta föremål som påträffas i beslag','Det framgår av 27 kap. 4 § första stycket. Detsamma gäller vid gripande, husrannsakan och kroppsbesiktning.'],
 ['Ja, undersökningsledaren måste alltid besluta om beslaget först','Vid en laglig kroppsvisitation får den som verkställer åtgärden själv ta föremålet i beslag.'],
 ['Ja, om föremålets värde överstiger 1 000 kronor','Någon värdegräns finns inte.'],
 ['Nej, men beslaget måste godkännas av rätten samma dag','Någon sådan regel finns inte.']],s:'RB 27:4'},
{g:'RB 27 kap.',n:2,q:'En polisman ser ett föremål som bör tas i beslag, utan att han håller på med ett gripande, en husrannsakan eller en kroppsvisitation. Vad gäller?',a:[
 ['Undersökningsledaren eller åklagaren beslutar, men vid fara i dröjsmål får polismannen själv ta föremålet','Det framgår av 27 kap. 4 § andra och tredje styckena. Ett eget beslag ska skyndsamt anmälas.'],
 ['Polismannen får aldrig ta föremålet utan ett beslut från åklagaren','Vid fara i dröjsmål får han det.'],
 ['Polismannen får alltid ta föremålet på eget ansvar och behöver inte anmäla det till någon i efterhand','Utan fara i dröjsmål krävs beslut av undersökningsledaren eller åklagaren, och ett eget beslag ska anmälas skyndsamt.'],
 ['Bara rätten får besluta om beslag i den situationen','Undersökningsledaren eller åklagaren får besluta.']],s:'RB 27:4'},
{g:'RB 27 kap.',n:2,q:'Vilka handlingar får inte tas i beslag enligt 27 kap. 2 §?',a:[
 ['Handlingar som kan antas innehålla sådant som till exempel en advokat eller läkare inte får vittna om','Det är beslagsförbudet i 27 kap. 2 §. Förbudet gäller när handlingen innehas av den personen eller av den som tystnadsplikten gäller till förmån för.'],
 ['Alla privata brev, dagböcker och andra personliga anteckningar som den misstänkte själv har skrivit','Beslagsförbudet gäller handlingar som omfattas av vissa yrkesgruppers tystnadsplikt.'],
 ['Alla handlingar som tillhör någon annan än den misstänkte','Ägandet avgör inte.'],
 ['Alla handlingar som bara finns i elektronisk form','Formen avgör inte.']],s:'RB 27:2'},
{g:'RB 27 kap.',n:3,k:'jo',q:'I en beslagtagen mobiltelefon hittar polisen sms som mannen har skickat till sin tidigare försvarare, med uppgifter han anförtrott henne som försvarare. Polisen skriver promemorior om innehållet, och åklagaren åberopar sms:en som bevis. Vad gäller?',a:[
 ['Uppgifterna omfattades av beslagsförbudet och skulle inte ha lästs, skrivits ut eller använts','JO kritiserade både Polismyndigheten och åklagaren. Den som söker igenom en telefon måste enligt JO vara uppmärksam på sådan information.'],
 ['Det var tillåtet, eftersom telefonen var lagligen beslagtagen','Beslagsförbudet gäller också information som påträffas i en lagligen beslagtagen telefon.'],
 ['Det var tillåtet, eftersom advokaten inte längre var hans försvarare','Uppgifterna hade anförtrotts henne som försvarare och omfattades av förbudet.'],
 ['Polisen fick läsa och dokumentera dem, men åklagaren fick inte åberopa dem','Också polisens hantering kritiserades.']],s:'JO dnr 1447-2018; RB 27:2'},
{g:'RB 27 kap.',n:3,k:'jo',q:'En man misstänks för ringa narkotikabrott genom eget bruk och får lämna urinprov. Samtidigt tar polisen hans mobiltelefon i beslag och går igenom den på platsen. Inget konkret talar för att telefonens innehåll behövs som bevis. Hur ska beslaget bedömas?',a:[
 ['Förutsättningar saknades: behovet var inte konkret och åtgärden inte proportionerlig','JO kritiserade Polismyndigheten för beslaget och undersökningen av telefonen.'],
 ['Det var riktigt, eftersom en telefon alltid kan ha betydelse för utredningen','Det krävs ett konkret behov i det enskilda fallet och att åtgärden är proportionerlig.'],
 ['Det var fel eftersom telefoner aldrig får beslagtas vid ringa brott','JO:s bedömning byggde på behovet och proportionaliteten i det enskilda fallet.'],
 ['Beslaget var riktigt, men telefonen fick inte gås igenom på platsen','JO:s kritik gällde att förutsättningar saknades för både beslaget och undersökningen.']],s:'JO dnr 3535-2024; RB 27:1'},
{g:'RB 27 kap.',n:2,q:'Vad har den som har drabbats av ett beslag rätt att få på begäran?',a:[
 ['Ett bevis om beslaget, med uppgift om det brott som misstanken avser','Det framgår av 27 kap. 13 §. Beslaget ska också protokollföras.'],
 ['Föremålet tillbaka inom ett dygn om åtal inte har väckts','Någon sådan regel finns inte.'],
 ['Ersättning som motsvarar föremålets värde','Beslag ger inte rätt till ersättning på begäran.'],
 ['Ingenting förrän åtal har väckts i målet','Beviset ska lämnas på begäran.']],s:'RB 27:13'},
{g:'RB 27 kap.',n:2,q:'Polisen har beslagtagit en mobiltelefon som låses upp med ansiktsigenkänning och inte går att öppna på något annat sätt. Den misstänkte vägrar medverka. Vad gäller?',a:[
 ['Han är skyldig att medverka, och om han vägrar får en polisman genomföra autentiseringen','Det framgår av 27 kap. 17 f §, om genomsökningen annars försvåras. Bestämmelsen gäller biometri, inte lösenord.'],
 ['Polisen får inte göra något utan hans frivilliga medverkan','27 kap. 17 f § ger rätt att genomföra biometrisk autentisering.'],
 ['Han kan föreläggas vid vite att låsa upp telefonen','Lagen anger att polismannen får genomföra autentiseringen.'],
 ['Han är skyldig att i stället uppge telefonens pinkod, eftersom biometrisk upplåsning inte får tvingas fram','Bestämmelsen gäller biometrisk autentisering. Den misstänkte är inte skyldig att uppge ett lösenord.']],s:'RB 27:17 f'},
{g:'RB 27 kap.',n:2,q:'Polisen vill spärra av en lägenhet där ett grovt brott har begåtts, för att säkra spår. Vilket stöd finns i 27 kap.?',a:[
 ['En byggnad eller ett rum får stängas till, eller tillträde till ett område förbjudas','Det framgår av 27 kap. 15 §. Reglerna om beslag gäller i tillämpliga delar.'],
 ['Inget, en avspärrning av en bostad kräver alltid ett beslut av rätten på begäran av åklagaren','27 kap. 15 § ger stöd för avspärrning.'],
 ['Bara reglerna om husrannsakan i 28 kap. kan användas','Avspärrning har ett eget stöd i 27 kap. 15 §.'],
 ['Bara ordningslagens regler om avspärrning kan användas','I en brottsutredning finns stödet i 27 kap. 15 §.']],s:'RB 27:15'},
// RB 28 kap.
{g:'RB 28 kap.',n:1,q:'Vilket grundkrav gäller för husrannsakan för att söka efter föremål eller utreda omständigheter enligt 28 kap. 1 §?',a:[
 ['Anledning att anta att ett brott som kan ge fängelse har begåtts','Det framgår av 28 kap. 1 § första stycket.'],
 ['Någon ska vara på sannolika skäl misstänkt för brottet','Det räcker att det finns anledning att anta att ett brott som kan ge fängelse har begåtts.'],
 ['Brottet ska kunna ge fängelse i minst ett år','Kravet är att fängelse kan följa på brottet.'],
 ['Åtal ska ha väckts för brottet','Husrannsakan är ett tvångsmedel under förundersökningen.']],s:'RB 28:1'},
{g:'RB 28 kap.',n:2,q:'När får husrannsakan göras hos någon annan än den som skäligen kan misstänkas för brottet?',a:[
 ['Om brottet begicks där, om den misstänkte greps där eller om det annars finns synnerlig anledning','Det framgår av 28 kap. 1 § andra stycket. Den synnerliga anledningen ska avse att föremål kan anträffas eller att annan utredning om brottet kan vinnas.'],
 ['På samma villkor som hos den som är skäligen misstänkt, eftersom lagen inte skiljer mellan dem','Hos andra gäller strängare krav.'],
 ['Aldrig, husrannsakan får bara göras hos den misstänkte','Det är tillåtet i de fall som anges i andra stycket.'],
 ['Bara om den som bor där samtycker till åtgärden','Samtycke är inte förutsättningen. Lagen anger tre situationer.']],s:'RB 28:1'},
{g:'RB 28 kap.',n:2,q:'Polisen frågar en misstänkt om de får titta i hans lägenhet. Han svarar: ”Ni får gärna titta.” Kan polisen grunda en husrannsakan på det samtycket?',a:[
 ['Nej, samtycket får inte åberopas om han inte själv har begärt husrannsakan','Det framgår av 28 kap. 1 § tredje stycket.'],
 ['Ja, den misstänktes samtycke räcker alltid som grund','Hos den misstänkte får samtycke inte åberopas.'],
 ['Ja, om samtycket lämnas skriftligt och undertecknas','Formen avgör inte.'],
 ['Ja, om ett vittne kan intyga att han samtyckte','Samtycket får inte åberopas.']],s:'RB 28:1'},
{g:'RB 28 kap.',n:3,k:'jo',q:'En man stoppas utanför sin bostad. Han visar tecken på att vara narkotikapåverkad och har just kommit ut från bostaden. Polisen beslutar om husrannsakan där för att söka efter narkotika. Hur ska beslutet bedömas?',a:[
 ['Beslutet kunde godtas: omständigheten kunde ge skäl att misstänka narkotika i bostaden','JO kritiserade inte beslutet men påminde samtidigt om vikten av dokumentation. Att någon som just har kommit ut ur sin bostad är påverkad kan enligt JO vara en konkret omständighet av det slaget.'],
 ['Beslutet saknade stöd, eftersom eget bruk aldrig kan motivera husrannsakan','JO fann, med hänsyn till det bedömningsutrymme som finns, inte skäl till kritik.'],
 ['Beslutet var fel, eftersom han inte var gripen när det fattades','Husrannsakan kräver inte att någon är gripen.'],
 ['Beslutet saknade stöd, eftersom påverkan inte säger något om bostaden','Att någon som just har kommit ut ur sin bostad är påverkad kan vara en konkret omständighet som talar för narkotika där. JO kritiserade inte beslutet.']],s:'JO dnr 971-2015; RB 28:1'},
{g:'RB 28 kap.',n:3,k:'jo',q:'Polisen hittar en ”försäljningstelefon” hos en person som misstänks för narkotikaförsäljning. På grund av sms i telefonen anses ett antal andra personer skäligen misstänkta för eget bruk och innehav, och polisen gör husrannsakan och kroppsbesiktning hos dem. Hur ska åtgärderna bedömas?',a:[
 ['Omständigheterna räckte inte för skälig misstanke, och därför saknades grund för besluten','JO kritiserade polismyndigheten.'],
 ['Sms till en säljares telefon räcker alltid för skälig misstanke','JO fann att omständigheterna inte var tillräckliga.'],
 ['Husrannsakan var riktig, men kroppsbesiktningen saknade grund','Grund saknades för båda besluten.'],
 ['Åtgärderna var riktiga, eftersom misstanken gällde narkotikabrott','Brottstypen räcker inte. Det avgörande var att omständigheterna inte räckte för skälig misstanke.']],s:'JO dnr 1151-2013; RB 28:1 och 28:12'},
{g:'RB 28 kap.',n:2,q:'Polisen ska gripa en man och tror att han gömmer sig hos sin syster. Vad krävs för husrannsakan hos systern för att söka efter honom?',a:[
 ['Synnerlig anledning att anta att han uppehåller sig där','Det framgår av 28 kap. 2 §.'],
 ['Ingenting särskilt, det räcker att han ska gripas','Hos någon annan än den sökte krävs synnerlig anledning.'],
 ['Systerns samtycke','Samtycke är inte förutsättningen.'],
 ['Att systern själv är misstänkt','Det krävs inte.']],s:'RB 28:2'},
{g:'RB 28 kap.',n:3,k:'jo',q:'Polisen söker en man som misstänks för försök till mord och gör husrannsakan i två lägenheter som tillhör andra personer. Det framgår inte vilka uppgifter som talade för att han fanns där, och beslutsfattaren uppger olika syften i efterhand. Vad gäller?',a:[
 ['Det krävdes synnerlig anledning att anta att den eftersökte fanns i lägenheterna, och det fanns inte','JO kritiserade också dokumentationen. JO uttalade att en polis som använder tvång alltid måste ha klart för sig vilket tvångsmedel som tillämpas och vilka förutsättningar som gäller.'],
 ['Husrannsakningarna var riktiga, eftersom misstanken gällde ett mycket allvarligt brott','Brottets allvar ersätter inte kravet på synnerlig anledning.'],
 ['Husrannsakan för att söka en person får aldrig göras hos någon annan','Den är tillåten om det finns synnerlig anledning att anta att den sökte uppehåller sig där.'],
 ['Husrannsakningarna var riktiga, men syftet borde ha dokumenterats','Felet låg inte bara i dokumentationen. JO fann också att grund för husrannsakningarna saknades.']],s:'JO dnr 239-2018; RB 28:2'},
{g:'RB 28 kap.',n:3,q:'När får husrannsakan göras i en lokal som brukar användas gemensamt av personer som kan antas ägna sig åt brottslig verksamhet, till exempel en klubblokal?',a:[
 ['Vid brott med fängelse i ett år eller mer i straffskalan och särskild anledning att anta att ändamålet uppfylls','Det framgår av 28 kap. 3 § andra stycket. Lokalen får inte huvudsakligen utgöra bostad.'],
 ['Alltid, eftersom lokaler som används av personer i brottslig verksamhet saknar skydd mot husrannsakan','Lagen ställer krav på brottets straffskala och på särskild anledning.'],
 ['Aldrig utan att rätten först har lämnat tillstånd','Bestämmelsen kräver inte rättens beslut i sig.'],
 ['På samma villkor som i en bostad hos någon som inte är misstänkt','För sådana lokaler gäller den särskilda regeln i 3 § andra stycket.']],s:'RB 28:3'},
{g:'RB 28 kap.',n:3,k:'jo',q:'Polisen spanar mot en mc-klubbs lokal som är lokalt känd för narkotikahantering. En man som är känd i narkotikasammanhang går in en kort stund och stoppas sedan, påverkad och med tre narkotikaklassade tabletter. Polisen gör husrannsakan i lokalen. Hur ska beslutet om husrannsakan bedömas?',a:[
 ['Det fanns inte sådan synnerlig eller särskild anledning som lagen kräver','JO kritiserade Polismyndigheten för beslutet och för dokumentationen. Beslutet saknade därför rättslig grund.'],
 ['Beslutet var riktigt, eftersom klubben var känd för narkotika','Allmän kännedom om en lokal räcker inte.'],
 ['Beslutet var riktigt, eftersom mannen hade narkotika på sig','Det gav inte tillräcklig anledning att anta att ändamålet med husrannsakan i lokalen skulle uppfyllas.'],
 ['Beslutet var fel, eftersom en klubblokal skyddas på samma sätt som en bostad','Lokalen var ingen bostad. Bedömningen gällde kraven i 28 kap. 1 § och 3 §.']],s:'JO dnr 3729-2019; RB 28:1 och 28:3'},
{g:'RB 28 kap.',n:1,q:'Vem beslutar som huvudregel om husrannsakan?',a:[
 ['Undersökningsledaren, åklagaren eller rätten','Det framgår av 28 kap. 4 §. En polisman får besluta själv bara vid fara i dröjsmål.'],
 ['Varje polisman som deltar i utredningen','En polisman får besluta själv bara vid fara i dröjsmål.'],
 ['Bara rätten, efter ansökan av åklagaren','Också undersökningsledaren och åklagaren får besluta.'],
 ['Bara åklagaren, oavsett vem som leder utredningen','Också undersökningsledaren och rätten får besluta.']],s:'RB 28:4'},
{g:'RB 28 kap.',n:3,k:'jo',q:'Polisen får ett anonymt tips om att en man har narkotika i sin bil och åker till parkeringen där han står. Efter ett samtal med honom stärks misstanken, och en av poliserna beslutar själv om husrannsakan i bilen. Inget talar för att beslutet inte kan vänta tills en undersökningsledare har kontaktats. Hur ska beslutet bedömas?',a:[
 ['Det var inte fara i dröjsmål, och poliserna borde ha kontaktat en undersökningsledare','JO kritiserade också att husrannsakan inte dokumenterades. Det måste finnas någon faktisk omständighet som talar för att beslutet inte kan vänta.'],
 ['Det var riktigt, eftersom bilar alltid innebär fara i dröjsmål','Bedömningen ska göras utifrån förhållandena i det enskilda fallet.'],
 ['Det var riktigt, eftersom en polisman alltid får besluta om husrannsakan i fordon','Också för fordon krävs fara i dröjsmål för att en polisman ska få besluta själv.'],
 ['Det var fel eftersom anonyma tips aldrig får användas','JO:s kritik gällde att det inte var fara i dröjsmål.']],s:'JO dnr 5316-2018; RB 28:5'},
{g:'RB 28 kap.',n:2,q:'Polisen ska göra husrannsakan i en bostad klockan 23.30. Vad gäller om tidpunkten?',a:[
 ['Den får inte utan särskilt skäl verkställas mellan klockan 21 och klockan 6','Det framgår av 28 kap. 6 § tredje stycket.'],
 ['Husrannsakan i en bostad får aldrig göras nattetid','Den får göras om det finns särskilt skäl.'],
 ['Tidpunkten saknar betydelse när beslutet väl är fattat','Nattetid krävs särskilt skäl.'],
 ['Den får göras nattetid bara om rätten har gett tillstånd','Lagen kräver särskilt skäl, inte rättens tillstånd.']],s:'RB 28:6'},
{g:'RB 28 kap.',n:2,q:'Vilken rätt har den som en husrannsakan görs hos när det gäller närvaro?',a:[
 ['Han eller hon, eller annars hemmavarande husfolk, ska få tillfälle att närvara och tillkalla ett vittne','Det framgår av 28 kap. 7 §. Har ingen närvarat ska han underrättas så snart det kan ske utan men för utredningen. Det gäller om undersökningen inte uppehålls av det.'],
 ['Ingen rätt alls, eftersom närvaro kan störa undersökningen','28 kap. 7 § ger rätt till närvaro.'],
 ['Rätt att få husrannsakan uppskjuten tills en advokat eller ett annat ombud har hunnit komma till platsen','Rätten gäller närvaro och vittne, utan att undersökningen uppehålls.'],
 ['Bara rätt att i efterhand få en kopia av protokollet','Huvudregeln är att han ska få närvara.']],s:'RB 28:7'},
{g:'RB 28 kap.',n:3,k:'jo',q:'Polisen kommer för att göra husrannsakan i en lägenhet. Hemma finns bara lägenhetsinnehavarens två minderåriga barn. Polisen börjar husrannsakan utan att kontakta lägenhetsinnehavaren. Vad gäller?',a:[
 ['Den som närvarar bör vara vuxen. Är bara barn hemma bör polisen kontakta innehavaren','JO kritiserade Polismyndigheten för att husrannsakan påbörjades utan kontakt. Polisen har då enligt JO samma skyldighet att kontakta innehavaren som om ingen hade varit hemma.'],
 ['Barnen räknades som hemmavarande husfolk, så kravet var uppfyllt','JO fann att den närvarande bör vara vuxen för att innehavarens intresse ska kunna tas till vara.'],
 ['Husrannsakan får aldrig göras när minderåriga barn är hemma','JO uttalade inte det. Kritiken gällde att innehavaren inte kontaktades.'],
 ['Polisen borde ha väntat tills socialtjänsten var på plats','Det avgörande var att lägenhetsinnehavaren inte kontaktades.']],s:'JO dnr 263-2016; RB 28:7'},
{g:'RB 28 kap.',n:1,q:'Vad är skillnaden mellan kroppsvisitation och kroppsbesiktning?',a:[
 ['Visitation gäller kläder och medhavda saker. Besiktning gäller kroppen och prov från den','Definitionerna finns i 28 kap. 11 § tredje stycket och 12 § andra stycket. Kroppsvisitation är en undersökning av kläder och annat som någon bär på sig samt av väskor, paket och andra föremål som någon har med sig. Kroppsbesiktning är en undersökning av kroppens yttre och inre samt provtagning från kroppen.'],
 ['Kroppsvisitation görs av polis och kroppsbesiktning av läkare','Skillnaden ligger i vad som undersöks, inte i vem som gör det.'],
 ['Kroppsvisitation görs utomhus och kroppsbesiktning inomhus','Skillnaden ligger i vad som undersöks.'],
 ['Det är två ord för samma tvångsmedel med samma förutsättningar','De är olika tvångsmedel med olika förutsättningar.']],s:'RB 28:11 och 28:12'},
{g:'RB 28 kap.',n:1,q:'Vad krävs för att en person ska få kroppsbesiktigas, till exempel lämna urinprov?',a:[
 ['Personen ska vara skäligen misstänkt för ett brott som kan ge fängelse','Det framgår av 28 kap. 12 §. För dna-prov finns särskilda regler i 12 a–12 c §§.'],
 ['Det räcker att polisen har en känsla av att något är fel','Det krävs skälig misstanke, alltså konkreta omständigheter som med viss styrka pekar på brott.'],
 ['Personen ska vara på sannolika skäl misstänkt','Skälig misstanke räcker.'],
 ['Personen ska vara anhållen','Det krävs inte.']],s:'RB 28:12'},
{g:'RB 28 kap.',n:3,k:'jo',q:'Poliser känner igen en man från narkotikasammanhang. På ett apotek uppfattar de honom som undvikande, och han vägrar ta händerna ur fickorna. En polis beslutar att kroppsvisitera honom där, inför andra kunder. Hur ska ingripandet bedömas?',a:[
 ['Skälig misstanke saknades, fel person beslutade och visitationen inför andra stred mot hänsynsprincipen','JO kritiserade Polismyndigheten på alla tre punkterna och för dokumentationen. Beslutet borde ha fattats av en undersökningsledare, eftersom det inte var fara i dröjsmål.'],
 ['Kroppsvisitationen var riktig, eftersom han var känd och uppträdde undvikande','Att någon är känd sedan tidigare och uppträder undvikande räckte inte för skälig misstanke.'],
 ['Beslutet var riktigt, men visitationen borde ha gjorts avskilt','JO fann också att misstanken inte räckte och att fel person beslutade.'],
 ['Åtgärden var riktig som ett brottsförebyggande ingripande','Åtgärden beslutades enligt rättegångsbalken och saknade grund.']],s:'JO dnr 2606-2020; RB 28:11 och 28:13'},
{g:'RB 28 kap.',n:3,k:'jo',q:'En sextonåring som misstänks för narkotikabrott får på polisstationen ta av sig kläderna och dra ned kalsongerna, så att poliserna kan se om han har narkotika i kläderna. Undersökningsledaren har bara beslutat om kroppsvisitation. Hur ska åtgärden bedömas?',a:[
 ['Den genomfördes så att den blev en kroppsbesiktning, en mer ingripande åtgärd än den beslutade','JO uttalade att polisen kan erbjuda till exempel en filt att skyla sig med, och att ett beslut om kroppsbesiktning annars måste fattas av en behörig befattningshavare.'],
 ['Det var en kroppsvisitation, eftersom syftet var att undersöka kläderna','JO fann att sättet den genomfördes på gjorde den till en kroppsbesiktning, oavsett polisernas avsikt.'],
 ['Åtgärden var tillåten eftersom han var på en polisstation','Platsen ändrar inte vilket tvångsmedel det är.'],
 ['Åtgärden var förbjuden eftersom han var under arton år','JO:s kritik gällde att åtgärden gick utöver beslutet.']],s:'JO dnr 5705-2019; RB 28:11 och 28:12'},
{g:'RB 28 kap.',n:3,k:'jo',q:'En kvinna stoppas i sin bil. Polisen misstänker narkotikabrott, och en kvinnlig polis låter henne klä av sig, först på överkroppen och sedan på underkroppen, baktill i en minibuss. Vad gäller om platsen?',a:[
 ['Det var en kroppsbesiktning av mera väsentlig omfattning, som ska göras inomhus i ett avskilt rum','JO fann dessutom att det inte fanns fog för skälig misstanke. En minibuss är enligt JO inte inomhus. Lagen har därefter ändrats så att också ett annat avskilt utrymme som är lämpligt godtas.'],
 ['En minibuss är tillräckligt avskild, eftersom ingen utomstående såg något','JO fann att det inte fanns rättsligt utrymme att göra en sådan kroppsbesiktning på en plats som inte är inomhus enligt den lydelse som då gällde.'],
 ['Platsen saknar betydelse när en kvinnlig polis genomför åtgärden','Kravet på plats gäller oavsett vem som genomför åtgärden.'],
 ['Det var bara en kroppsvisitation, som får göras var som helst','JO fann att den som tvingas klä av sig så att kroppen iakttas utsätts för en kroppsbesiktning.']],s:'JO dnr 7001-2017; RB 28:13'},
{g:'RB 28 kap.',n:2,q:'Var ska en kroppsvisitation eller kroppsbesiktning av mera väsentlig omfattning verkställas enligt nu gällande lagtext?',a:[
 ['Inomhus och i ett avskilt rum eller i ett annat avskilt utrymme som är lämpligt','Det framgår av 28 kap. 13 § andra stycket i dess nuvarande lydelse.'],
 ['Var som helst, förutsatt att en polis av samma kön genomför den','Lagen ställer krav på avskildhet.'],
 ['Alltid på en polisstation, i en arrest eller i ett häkte','Lagen kräver att det sker inomhus och i ett avskilt rum eller i ett annat avskilt utrymme som är lämpligt.'],
 ['Alltid på ett sjukhus eller på en annan vårdinrättning','Bara mera ingående undersökningar ska utföras av läkare.']],s:'RB 28:13'},
{g:'RB 28 kap.',n:3,k:'jo',q:'En man misstänks för att ha använt narkotika och blir enligt egen uppgift beordrad av polisen att lämna urinprov utomhus vid ett buskage. Vad gäller om urinprov utomhus?',a:[
 ['Utgångspunkten är inomhus i ett avskilt rum, om inte den misstänkte själv vill annat','JO fann att provet i det här fallet borde ha tagits på en närbelägen polisstation. Prov kan lämnas utomhus om den misstänkte självmant önskar det och det kan ske i tillfredsställande avskildhet och med värdighet.'],
 ['Urinprov får tas utomhus så snart det går fortare för polisen','Utgångspunkten är inomhus och i avskildhet.'],
 ['Urinprov får aldrig tas utomhus, inte ens på egen begäran','JO godtog det om den misstänkte självmant önskar det och avskildheten är tillfredsställande.'],
 ['Platsen saknar betydelse, eftersom urinprov inte är en kroppsbesiktning','Provtagning från kroppen är kroppsbesiktning.']],s:'JO dnr 3820-2013; RB 28:13'},
{g:'RB 28 kap.',n:2,q:'Vem får verkställa en kroppsvisitation av en kvinna där hennes kläder undersöks?',a:[
 ['Bara en kvinna, en läkare eller en legitimerad sjuksköterska','Det framgår av 28 kap. 13 § tredje stycket. Undantag gäller bland annat när bara föremål som hon har med sig undersöks.'],
 ['Vilken polis som helst, om åtgärden görs avskilt','Huvudregeln är att åtgärden ska verkställas av en kvinna, läkare eller legitimerad sjuksköterska.'],
 ['Bara en läkare eller en legitimerad sjuksköterska','Också en kvinna som inte är läkare eller sjuksköterska får verkställa den.'],
 ['En man, om en kvinna är med som vittne','Varken verkställighet eller bevittnande får som huvudregel göras av en man.']],s:'RB 28:13'},
{g:'RB 28 kap.',n:2,q:'Hur länge får den som ska kroppsbesiktigas hållas kvar för ändamålet?',a:[
 ['Upp till sex timmar, eller ytterligare sex timmar om det finns synnerliga skäl','Det framgår av 28 kap. 13 a §. För kroppsvisitation är tiderna tre plus tre timmar.'],
 ['Upp till tre timmar, eller ytterligare tre timmar vid synnerliga skäl','Tre timmar gäller för kroppsvisitation.'],
 ['Upp till tolv timmar utan några särskilda skäl','Efter sex timmar krävs synnerliga skäl.'],
 ['Så länge det behövs för att provet ska kunna tas','Lagen sätter en yttersta gräns.']],s:'RB 28:13 a'},
{g:'RB 28 kap.',n:3,k:'jo',q:'Under en skidsemester misstänks flera personer i ett sällskap för ringa narkotikabrott. Polisen gör kroppsbesiktningar, förhör och husrannsakan i stugan, och de misstänkta hålls kvar och bevakas i flera timmar. Vad var fel i polisens agerande?',a:[
 ['Att husrannsakan saknade förutsättningar och att de misstänkta hölls kvar utan lagstöd','JO betonade att alla som beslutar om eller verkställer en tvångsåtgärd måste ha klart för sig vilken åtgärd som rättsligt sett vidtas och vilka förutsättningar som gäller.'],
 ['Att polisen över huvud taget ingrep mot ringa narkotikabrott','Kritiken gällde att tvångsåtgärder användes utan lagstöd.'],
 ['Bara att för många poliser deltog i insatsen','Den allvarliga kritiken gällde bristen på lagstöd.'],
 ['Att inga förhör hölls med de misstänkta på platsen','Förhör hölls. Kritiken gällde husrannsakan och kvarhållandet.']],s:'JO dnr 2681-2025; RB 28:1 och 28:13 a'},
{g:'RB 28 kap.',n:2,q:'På vem får fingeravtryck och fotografi tas för att registreras i ett biometriregister?',a:[
 ['På den som är skäligen misstänkt för ett brott som kan ge fängelse','Det framgår av 28 kap. 14 §. Fingeravtryck och fotografi av ansiktet ska tas på den som är anhållen eller häktad.'],
 ['På alla som polisen kontrollerar identiteten på','Det krävs skälig misstanke om ett brott med fängelse i straffskalan.'],
 ['Bara på den som har dömts för ett brott','Det räcker med skälig misstanke.'],
 ['Bara på den som samtycker till åtgärden','Samtycke är inte förutsättningen.']],s:'RB 28:14'},
{g:'RB 28 kap.',n:3,k:'jo',q:'En femtonåring misstänks för ofredande. I samband med förhöret tar polisen ett salivprov för att registrera hans dna-profil, utan närmare överväganden. Misstanken skrivs senare av. Hur ska provtagningen bedömas?',a:[
 ['Den stred mot proportionalitetsprincipen och principen om barnets bästa, eftersom brottet var så lindrigt','JO kritiserade Polismyndigheten. Det hade enligt JO krävts någon ytterligare konkret omständighet kring personen eller gärningen.'],
 ['Den var riktig, eftersom salivprov får tas vid alla brott med fängelse i straffskalan','Också då ska åtgärden vara proportionerlig, och barnets bästa ska beaktas.'],
 ['Den var fel eftersom dna-prov aldrig får tas på den som är under arton år','JO:s bedömning byggde på proportionaliteten, inte på ett generellt förbud.'],
 ['Den var riktig, men provet skulle ha förstörts när misstanken skrevs av','Felet låg i själva provtagningen, som stred mot proportionalitetsprincipen och principen om barnets bästa.']],s:'JO dnr 15160-2025; RB 28:12 a och 28:3 a'},
{g:'RB 28 kap.',n:2,q:'Vilken princip gäller uttryckligen för husrannsakan, kroppsvisitation och kroppsbesiktning enligt 28 kap. 3 a § och 13 §?',a:[
 ['Skälen för åtgärden ska uppväga det intrång eller men som den innebär för den enskilde','Det är proportionalitetsprincipen. Också andra motstående intressen ska vägas in.'],
 ['Åtgärden får beslutas så snart den kan vara till nytta för utredningen','Nyttan ska vägas mot intrånget.'],
 ['Åtgärden får bara beslutas vid brott med minst ett års fängelse','Det finns inget sådant generellt krav. Proportionaliteten prövas i varje fall.'],
 ['Åtgärden kräver alltid att den misstänkte samtycker','Tvångsmedel bygger inte på samtycke.']],s:'RB 28:3 a och 28:13'}
];

for(let i=TV.length-1;i>=0;i--)if(STRUKNA211.some(p=>TV[i].q.startsWith(p)))TV.splice(i,1);
const SKAL211=' Ett typexempel ströks efter den oberoende granskningen av 2.11, eftersom ett annat svar var försvarbart.';
for(const id of ['v04-ringa-tillgrepp-av-fortskaffningsmedel','v03-vallande-till-annans-dod','v05-barnfridsbrott','v03-valdtakt'])farre[id]=(farre[id]||'Fem typexempel.')+SKAL211;
window.BK_OVNING_DATA26={tvang:TV,checked:'2026-12-30',skipAuto:['knivbrott','grovt-knivbrott','v04-arbetsmiljobrott'],sets,farre,lawHash:{"stold":"12re47o","ringa-stold":"ezxvqs","grov-stold":"1o4zpwa","inbrottsstold":"1lslh8a","ran":"gkb4qv","grovt-ran":"ie2h2q","v03-tillgrepp-av-fortskaffningsmedel":"ki26pu","v04-ringa-tillgrepp-av-fortskaffningsmedel":"18xnk76","v03-grovt-tillgrepp-av-fortskaffningsmedel":"1wsiglq","v03-egenmaktigt-forfarande":"aewgz0","v03-grovt-egenmaktigt-forfarande":"1kdyb8i","v03-sjalvtakt":"znn1wy","v03-olovlig-energiavledning":"3uerkq","v03-grov-olovlig-energiavledning":"1pjowi8","knivbrott":"eztiga","grovt-knivbrott":"1o4fe5a","v03-mord":"12xkom","v03-drap":"103qnjx","v03-barnadrap":"p31vty","misshandel":"4jx6cq","ringa-misshandel":"nvuoyy","grov-misshandel":"doituk","synnerligen-grov-misshandel":"1tvagkh","v03-vallande-till-annans-dod":"rl7qpf","v03-grovt-vallande-till-annans-dod":"1forh93","v03-vallande-till-kroppsskada-eller-sjukdom":"1x5cm81","v03-grovt-vallande-till-kroppsskada-eller-sjukdom":"1ao36qr","v03-framkallande-av-fara-for-annan":"lzsjb3","v04-arbetsmiljobrott":"9jbmjt","skadegorelse":"otaob1","ringa-skadegorelse":"1042wlx","grov-skadegorelse":"1aq2hxn","v03-averkan":"dnqt41","v03-tagande-av-olovlig-vag":"1yiyvzs","vald-hot-tjansteman":"11slseb","grovt-vald-hot-tjansteman":"1qrsshp","v05-angrepp-mot-tjansteman":"1k2owdx","v05-grovt-angrepp-mot-tjansteman":"wga18","forolampning-tjansteman":"16v0myr","valdsamt-motstand":"1t9h2n7","v03-overgrepp-i-rattssak":"11uixd8","v03-grovt-overgrepp-i-rattssak":"1kgpjon","v03-skyddande-av-brottsling":"mqatc9","v04-grovt-skyddande-av-brottsling":"m1y6u","v04-rymning":"1gixzca","v04-grov-rymning":"11wtik6","v03-framjande-av-flykt":"1y5jom8","v04-grovt-framjande-av-rymning-eller-flykt":"wf3efq","v15-cover-overtradelse-av-myndighets-bud":"15d3mhy","v15-cover-hindrande-av-forrattning":"1at1365","v03-foregivande-av-allman-stallning":"1rybgtp","v21-foregivande-av-allman-stallning-grovt":"1l3glxp","v05-otillborligt-verkande-vid-rostning":"1mnyjbz","v05-grovt-otillborligt-verkande-vid-rostning":"16kz9c1","v06-tagande-av-otillborlig-forman-vid-rostning":"1mnyjbz","v06-brott-mot-rosthemlighet":"t11fbl","v03-manniskorov":"1khe4qa","v21-manniskorov-mindre-grovt":"1bb5eyc","v03-manniskohandel":"2azynu","v21-manniskohandel-mindre-grovt":"ugt2xi","v03-manniskoexploatering":"1t7kj4y","v04-grov-manniskoexploatering":"1o52iq8","v03-olaga-frihetsberovande":"qto98o","v15-olaga-frihetsberovande-mindre-grovt":"gevhww","v05-barnfridsbrott":"1se291g","v05-grovt-barnfridsbrott":"nxui4o","v05-ringa-barnfridsbrott":"hgh5ok","v03-grov-fridskrankning":"1lv504b","v03-grov-kvinnofridskrankning":"1lv504b","v03-olaga-forfoljelse":"9wnwu9","v15-family-aktenskapstvang":"11ma1f4","v15-family-barnaktenskapsbrott":"11ma1f4","v15-family-aktenskapsresebrott":"9d37v1","v15-family-aktenskapsresebrott-mot-barn":"9d37v1","v15-hedersfortryck":"1ip86ms","v03-olaga-tvang":"1juubgc","v03-grovt-olaga-tvang":"1cgf46h","v15-oskuldskontroll":"1919bqz","v15-intygande-av-sexuell-oskuld":"gh3rph","v03-olaga-hot":"11b8pnw","v03-grovt-olaga-hot":"skndef","v03-krankande-fotografering":"ip1cts","v03-olovlig-identitetsanvandning":"17n32yy","v03-olaga-integritetsintrang":"1wcj09b","v03-grovt-olaga-integritetsintrang":"5w2mhn","hemfridsbrott":"1igo4ky","grovt-hemfridsbrott":"bmzqyv","olaga-intrang":"1igo4ky","grovt-olaga-intrang":"bmzqyv","v15-uppmaning-till-sjalvmord":"1kbd8pp","v15-oaktsam-uppmaning-till-sjalvmord":"a2vtbx","psykiskt-vald":"4bxcxy","ofredande":"yfnzb1","v03-brytande-av-post-eller-telehemlighet":"oi7pjv","v03-intrang-i-forvar":"9n1fw","v03-olovlig-avlyssning":"15mh0fx","v15-brb4-9b":"1rh5e0w","v03-dataintrang":"1pir9ke","v03-grovt-dataintrang":"w8kcv1","bedrageri":"1n9dvm9","ringa-bedrageri":"wb3gqg","grovt-bedrageri":"29iy9v","v04-grovt-fordringsbedrageri":"2ehi9v","v05-olovlig-befattning-med-betalningsverktyg":"1yzd9nq","v05-grov-olovlig-befattning-med-betalningsverktyg":"meel3n","v04-foretagskapning":"n4e9ux","v03-utpressning":"1d9vou9","v04-ringa-utpressning":"1knvv4w","v03-grov-utpressning":"r2ai07","v03-ocker":"1qs45u4","v04-grovt-ocker":"1selgc9","v03-haleri":"1sini0s","v03-grovt-haleri":"xgfytc","v03-haleriforseelse":"1o67k5v","v04-utforselhaleri":"6z3roy","v04-grovt-utforselhaleri":"fagxme","v05-oredligt-forfarande":"d2098x","v05-svindleri":"140egj0","v05-ringa-svindleri":"v9my24","v05-grovt-svindleri":"5ffnzk","v05-ockerpantning":"9wc7s5","v03-valdtakt":"t3ar6n","v21-valdtakt-mindre-grovt":"1bz522t","v03-grov-valdtakt":"7rcrim","v03-oaktsam-valdtakt":"1lcvrx4","v03-sexuellt-overgrepp":"sdwdv3","v21-sexuellt-overgrepp-mindre-grovt":"1xnksg4","v03-grovt-sexuellt-overgrepp":"1w9uv61","v03-oaktsamt-sexuellt-overgrepp":"13mp1c3","v03-valdtakt-mot-barn":"swewmw","v03-grov-valdtakt-mot-barn":"1g5rev","v03-sexuellt-utnyttjande-av-barn":"1avxo8z","v03-sexuellt-overgrepp-mot-barn":"f3mlxb","v21-sexuellt-overgrepp-mot-barn-mindre-grovt":"1awrwtq","v04-grovt-sexuellt-overgrepp-mot-barn":"l2ihj9","v15-family-samlag-med-avkomling":"zsnaxu","v15-family-samlag-med-syskon":"zsmj7l","v03-utnyttjande-av-barn-for-sexuell-posering":"9mo0vt","v04-grovt-utnyttjande-av-barn-for-sexuell-posering":"1c74vd3","v04-utnyttjande-av-barn-genom-kop-av-sexuell-handling":"mfuuun","v21-utnyttjande-av-barn-kop-mindre-grovt":"15bjsua","v03-sexuellt-ofredande":"61s14p","v04-grovt-sexuellt-ofredande":"ul10tp","v04-sexuellt-ofredande-mot-barn":"1kpirb6","v04-grovt-sexuellt-ofredande-mot-barn":"ul10tp","v04-kontakt-for-att-traffa-ett-barn-i-sexuellt-syfte":"153nm0m","v03-kop-av-sexuell-tjanst":"117qsaq","v03-koppleri":"11nq54b","v03-grovt-koppleri":"yk0449","v03-fortal":"1lkayq1","v03-grovt-fortal":"1tiy6x9","v03-forolampning":"1u9oxni","v05-tvegifte":"1r1oico","v05-olovligt-ingaende-av-aktenskap":"1r1oico","v05-otillborligt-utverkande-av-samtycke-eller-tillstand-till-adoption-av-barn":"w78wim","v05-forvanskande-av-familjestallning":"1bdjho3","v05-egenmaktighet-med-barn":"1xho5e","v05-grov-egenmaktighet-med-barn":"uq8w8f","v03-forskingring":"1lcgypi","v03-ringa-forskingring":"h6z8k1","v03-grov-forskingring":"1kjxyur","v03-olovligt-forfogande":"86pvtz","v04-grovt-olovligt-forfogande":"az0hr1","v03-troloshet-mot-huvudman":"1caj18f","v03-grov-troloshet-mot-huvudman":"1auc2vg","v03-tagande-av-muta":"1am67lv","v03-givande-av-muta":"1jel1ht","v04-grovt-tagande-av-muta":"qp5go1","v04-grovt-givande-av-muta":"qp5go1","v03-handel-med-inflytande":"1x7ajjv","v04-vardslos-finansiering-av-mutbrott":"1rhuo9w","v15-beho-righetsmissbrk":"wt0t8f","v15-olovligt-brkande":"15ero3o","v15-grovt-olovligt-brkande":"kwvcxm","v15-yndo-rseelse":"1e2ntwr","v03-oredlighet-mot-borgenarer":"1k88w7y","v15-grov-oredlighet-mot-borgenarer":"u7fopu","v15-additional-forsvarande-av-konkurs-eller-exekutiv-forrattning":"1ezh9vx","v15-additional-grovt-forsvarande-av-konkurs-eller-exekutiv-forrattning":"f2m3ap","v03-vardsloshet-mot-borgenarer":"5tjyp5","v06-otillborligt-gynnande-av-borgenar":"5adyuf","v03-bokforingsbrott":"gmktiw","v03-grovt-bokforingsbrott":"ryh35y","v04-ringa-bokforingsbrott":"14fg7nc"}};
})();
