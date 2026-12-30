/* Brottskatalog 2.8 – frågor till Lär dig brotten: brottsbalken 8 kap. och knivlagen.
 *
 * Varje fråga: t = typ (typ, grans, straff, vem, atal, stadie, ovrigt), n = nivå 1–3, q = frågan,
 * a = svarsalternativ som [text eller @brotts-id, förklaring]. Det FÖRSTA alternativet är det rätta; appen blandar ordningen.
 * s = källa som visas under förklaringen. Typexempel har också k = p (praxis), f (förarbeten) eller e (eget exempel ur lagtexten).
 *
 * Frågorna är blindgranskade av en oberoende granskare (ChatGPT) 2026-12-30: 183 av 187 svar stämde med facit. Ett facit var fel
 * (NJA 1994 s. 732, struket), ett eget exempel om självtäkt ströks och ett tjugotal frågetexter förtydligades.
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
 ['Ja, värdet avgör','Värdet avgör vid butikstillgrepp. Intrång i en bostad är en omständighet som utesluter ringa stöld.'],
 ['Ja, eftersom dörren var olåst','Det krävs inget inbrott. Intrång räcker.'],
 ['Ja, om ingen var hemma','Det har ingen betydelse för den här frågan om någon var hemma.']],s:'Prop. 2020/21:52 s. 113; BrB 8:4 a'}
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
 ['Åtal kan inte väckas alls','Allmänt åtal gäller utan begränsning.']],s:'BrB 8:13'},
{t:'ovrigt',n:3,q:'HD har sagt att grova stölder i form av fickstöld normalt ska leda till fängelse på grund av brottets art. Gäller detsamma när en väska tas vid någons fötter på ett kafé?',a:[
 ['Nej','HD fann att den typen av grov stöld inte är av sådan art att fängelse normalt ska väljas. Fickstölder skiljer sig genom att de ofta är organiserade och yrkesmässiga.'],
 ['Ja, all grov stöld är artbrott','Stöldbrott särbehandlas normalt inte på grund av sin art. Fickstölder är ett undantag.'],
 ['Ja, eftersom lagtexten säger det','Lagtexten och förarbetena säger inget om särbehandling vid påföljdsvalet.'],
 ['Nej, och den är inte heller grov stöld','Rubriceringen grov stöld stod fast. Frågan gällde bara valet av påföljd.']],s:'NJA 2021 s. 740 (Kaféstölden); NJA 2009 s. 559'}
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
{t:'grans',n:3,q:'Två män tränger in i en villa, riktar ett skarpladdat vapen mot kvinnan som bor där och tvingar henne att lämna över sina bilnycklar. De vill bara använda bilen för att ta sig därifrån och lämnar den senare. Varför var detta inte rån enligt HD?',a:[
 ['De hade inte uppsåt att tillägna sig bilen eller nycklarna','Att med råntvång ta en sak för att bruka den, utan uppsåt att tillägna sig den, är inte rån. HD dömde 1992 för grovt olaga tvång och tillgrepp av fortskaffningsmedel. Sedan 2017 ska våld eller hot särskilt beaktas när man bedömer om tillgreppet av fordonet är grovt.'],
 ['Hotet innebar inte trängande fara','Ett skarpladdat vapen som riktas mot den boende är trängande fara. Det som saknades var uppsåt att tillägna sig det som togs.'],
 ['Bilnycklar har inget ekonomiskt värde','Det var inte värdet som avgjorde utan att de bara ville bruka bilen.'],
 ['Gärningen begicks i en bostad','Platsen hindrar inte rån.']],s:'NJA 1992 s. 26; BrB 8:7 andra stycket; prop. 2016/17:131 s. 92'},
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
{t:'typ',k:'p',n:3,q:'Fyra maskerade personer, tre av dem i likadana kläder, kommer till en guldsmedsbutik i centrum med en flyktbil som skaffats i förväg. En vaktar dörren med en stor kniv. Inne i butiken slår en av dem ägaren med en kofot. En annan riktar en skarpladdad pistol mot flera personer, gör mantelrörelser med den och slår sönder montrar med den. De tar smycken för omkring 380 000 kr. Hur bedömde HD brottet?',a:[
 ['Grovt rån, vid en helhetsbedömning','Varken hanteringen av vapnet eller planeringen räckte var för sig. Tillsammans, och med övriga omständigheter, gjorde de brottet grovt.'],
 ['Rån, eftersom ingen skadades','Skada krävs inte. De livsfarliga inslagen och planeringen vägde tillsammans över.'],
 ['Grovt rån redan på grund av maskeringen','Maskering är inte en omständighet som ensam gör rånet grovt. HD gjorde en helhetsbedömning.'],
 ['Grov stöld','Hot med vapen mot personerna i butiken gör gärningen till rån.']],s:'NJA 2018 s. 767 II (Rånet i guldsmedsbutiken) p. 19–23'},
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
{t:'typ',k:'p',n:2,q:'Två ungdomar tar på impuls en olåst äldre moped med lågt värde och åker ungefär 200 meter innan polisen stoppar dem. Inga skador uppstår. Hur bedömde HD gärningen?',a:[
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
{t:'typ',k:'p',n:2,q:'Ett arrende har upphört, men arrendatorn brukar fortfarande marken. Fastighetsägaren plöjer då upp ett område av marken utan arrendatorns medgivande. Hur bedömde HD gärningen?',a:[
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
{t:'typ',k:'e',n:1,q:'En man går runt i centrum en lördagskväll med en slidkniv i bältet. Han har inget särskilt skäl att ha kniven med sig. Vilket brott?',a:[
 [kn,'Knivar får inte innehas på allmän plats om innehavet inte är befogat.'],
 [vb,'Vapenbrott gäller skjutvapen och annat som vapenlagen omfattar. För knivar gäller knivlagen.'],
 ['Olaga hot','Han hotar ingen. Det är själva innehavet som är brottsligt.'],
 ['Inget brott så länge kniven inte används','Förbudet gäller innehavet. Det krävs inte att kniven används eller att någon skadas.']],s:'Knivlagen 1 och 4 §§'},
{t:'typ',k:'p',n:2,q:'Utanför en nöjesplats på natten viftar en yngling med en butterflykniv. En kamrat ber att få hålla den och har den i handen några sekunder innan ordningsvakter tar den. Har kamraten begått brott mot knivlagen?',a:[
 ['Ja, det var ett innehav, det var inte befogat och fallet var inte ringa','HD dömde kamraten. En butterflykniv är i princip bara avsedd för våld, och det skedde bland ungdomar på en tid och plats där risken för knivvåld är som störst.'],
 ['Nej, några sekunder är inget innehav','HD bedömde även den korta befattningen som ett innehav.'],
 ['Nej, kniven var inte hans','Äganderätten saknar betydelse. Förbudet gäller innehav.'],
 ['Nej, det är ett ringa fall','Med hänsyn till knivens art och till tid och plats var fallet inte ringa.']],s:'NJA 1998 s. 604 (Butterflykniven)'},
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
{t:'typ',k:'p',n:3,q:'En man kontrolleras av polis sent en eftermiddag i ett sällskap på omkring åtta personer. Han har en fällkniv med tio centimeters, delvis sågtandat blad dold men lätt åtkomlig i byxlinningen och är narkotikapåverkad. Det finns inte så mycket folk på platsen. Hur bedömde HD brottet?',a:[
 ['Brott mot knivlagen av normalgraden','Omständigheterna var försvårande, men inte i sådan grad att brottet var grovt.'],
 ['Grovt brott mot knivlagen','Det var hovrättens bedömning, men HD ändrade den. Ribban för grovt brott ligger högre.'],
 ['Inget brott, ringa fall','Innehavet var uppsåtligt, obefogat och försvårat av flera omständigheter.'],
 ['Oaktsamt brott','Han visste att han bar kniven.']],s:'NJA 2026 s. 117 II p. 25–27 (Knivinnehavet I–IV)'},
{t:'grans',n:3,q:'En 17-åring ska vara åhörare vid en rättegång. I säkerhetskontrollen hittas en fällkniv med knappt fyra centimeters blad i hans jackficka. Den hade blivit kvar där sedan en fisketur och han visste inte om den. Hur bedömde HD saken?',a:[
 ['Inget brott: en så liten fickkniv omfattas inte av förbudet när inget talar för att den kan komma att användas som vapen','HD frikände. En mindre fickkniv omfattas av knivförbudet bara om särskilda omständigheter ger en mera påtaglig risk för att den används som vapen. Att han omedvetet hade den med sig till säkerhetskontrollen var ingen sådan omständighet.'],
 ['Oaktsamt brott mot knivlagen','Så blev det i ett annat av målen, där kniven hade sju centimeters blad och ägaren redan en gång hade upptäckt och glömt den.'],
 ['Uppsåtligt brott mot knivlagen','Han visste inte att kniven låg i fickan.'],
 ['Grovt brott, eftersom platsen var en domstol','Ett oaktsamt innehav kan inte vara grovt brott, och kniven upptäcktes i säkerhetskontrollen. Det särskilt skyddsvärda området är det som ligger innanför kontrollen.']],s:'NJA 2026 s. 117 III p. 26–27 och I p. 8 och 24–25 (Knivinnehavet I–IV)'},
{t:'grans',n:3,q:'En annan åhörare har en fällkniv med omkring sju centimeters blad i ryggsäcken när han går in i tingsrätten. Han lade dit den en månad tidigare, upptäckte den senare under en resa men glömde att ta ur den. Hur bedömde HD saken?',a:[
 ['Oaktsamt brott mot knivlagen','Kniven var inte en sådan mindre fickkniv som normalt faller utanför förbudet, innehavet var inte befogat och oaktsamheten var inte så obetydlig att fallet var ringa.'],
 ['Inget brott, ringa fall','Det blev utgången för den som omedvetet hade en kniv med knappt fyra centimeters blad. Här var kniven större och oaktsamheten tydligare.'],
 ['Uppsåtligt brott mot knivlagen','Han hade glömt kniven. Det bedömdes som oaktsamhet.'],
 ['Inget brott, eftersom han inte hade uppsåt','Också oaktsamma innehav är straffbara.']],s:'NJA 2026 s. 117 I (Knivinnehavet I–IV)'},
{t:'ovrigt',n:1,q:'Var gäller förbudet i 1 § första stycket knivlagen mot att inneha knivar INTE?',a:[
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
{t:'ovrigt',n:3,q:'Enligt 4 § tredje stycket 1 knivlagen ska det särskilt beaktas om föremålet har innehafts ”i ett sammanhang där det kan befaras komma till användning” vid brott mot liv eller hälsa. Krävs det konkret fara?',a:[
 ['Nej, det räcker att föremålet innehas i ett sammanhang där det typiskt sett finns en sådan fara','Det kan vara platser där kriminell verksamhet bedrivs, där alkohol eller narkotika brukas eller där många människor vistas.'],
 ['Ja, någon måste ha blivit hotad','Hot krävs inte.'],
 ['Ja, polisen måste ha sett kniven dras','Det krävs inte.'],
 ['Ja, det måste finnas en utpekad måltavla','Det krävs inte.']],s:'Prop. 2021/22:192 s. 24 f., återgiven i NJA 2026 s. 117 II p. 16'}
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
{t:'stadie',n:3,q:'En man bär en borrmaskin för 2 519 kr från verktygsavdelningen till varuhusets inhägnade trädgårdsavdelning utomhus och lägger den vid stängslet, för att hämta den från utsidan senare. Han stoppas innan dess. Hur bedömde hovrätten gärningen?',a:[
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
{t:'typ',k:'p',n:3,q:'En man klättrar en kväll in på ett inhägnat skrotområde och monterar bort lyktor värda högst 200 kr från en bil som han själv nyss har sålt dit som skrot. Hur bedömde HD det han gjorde?',a:[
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
{t:'stadie',n:3,q:'En kvinna stoppar ett par örhängen för 69 kr i fickan i en butik som saknar kassaspärr och larmbågar. En anställd hejdar henne mitt i dörröppningen på väg ut. Var tillgreppet fullbordat enligt hovrätten?',a:[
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
{t:'grans',n:3,q:'En man säger till en yngre man att han ska skada honom om han inte ger honom sin jacka, och får jackan. Gärningen uppfyller rekvisiten för rån, men HD ansåg att den var av mindre allvarlig art. Vilket brott dömde HD för?',a:[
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
{t:'grans',n:3,q:'På ett vandrarhem sover åtta gäster som inte känner varandra i samma sovsal. En person som inte bor där går in i den olåsta salen på dagen och tar en ryggsäck från en säng. Varför är detta inte inbrottsstöld enligt förarbetena?',a:[
 ['En sovsal på ett vandrarhem är inte ett sådant boende som avses','Med annat liknande boende menas låsbara utrymmen som den bestulne disponerar ensam eller tillsammans med personer som han eller hon aktivt har valt att dela boende med. Förarbetena undantar uttryckligen sovsalar på vandrarhem.'],
 ['Dörren var olåst','Ett olåst utrymme kan vara ett boende. Det avgörande är vilken sorts utrymme det är.'],
 ['Det skedde på dagen','Tiden på dygnet saknar betydelse.'],
 ['Värdet var för lågt','Värdet avgör inte om bestämmelsen är tillämplig.']],s:'Prop. 2016/17:131 s. 91; prop. 2020/21:52 s. 113'}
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
{t:'typ',k:'p',n:2,q:'En man tar två träningsoveraller och en keps i en sportbutik och går ut utan att betala. Varornas värde ligger klart över den gräns där ett butikstillgrepp ses som ringa. Utanför butiken vill en butikskontrollant ta tillbaka varorna, vilket mannen förstår. Under ett längre handgemäng ger mannen honom vid olika tillfällen tre knytnävsslag i ansiktet och på kroppen. Hur bedömde hovrätten gärningen?',a:[
 [ran,'Hovrätten dömde för rån. Våldet användes mot den som ville ta tillbaka varorna, det var upprepat och delvis riktat mot ansiktet, och gärningen var inte av mindre allvarlig art. En ledamot ville döma för stöld och misshandel. HD har bedömt ett liknande fall på samma sätt (NJA 2008 s. 900).'],
 ['Stöld och misshandel','Våldet användes på bar gärning för att behålla varorna. Då är det motvärnsfallet av rån.'],
 [st,'Slagen mot kontrollanten gör gärningen till rån.'],
 [gr,'Tre knytnävsslag är allvarligt nog för rån men långt från det som krävs för grovt rån.']],s:'RH 1999:116; NJA 2008 s. 900; BrB 8:5 andra stycket'},
{t:'grans',n:3,q:'En man tar plånbok och telefon från en man på gatan, försvinner runt ett hörn och gömmer pengarna. Några minuter senare kommer den bestulne ifatt honom och kräver tillbaka pengarna. Mannen skallar honom då och slår honom i ansiktet. Hur bedömde hovrätten gärningarna?',a:[
 ['Stöld och misshandel','Motvärnsfallet av rån kräver att våldet används för att behålla det som har tagits. Här var bytet redan undangömt när våldet kom.'],
 [ran,'Våldet användes inte för att behålla det tagna, som redan var gömt.'],
 [gr,'Det var inte rån över huvud taget.'],
 ['Bara misshandel','Tagandet av plånboken och telefonen var en stöld.']],s:'RH 2006:26; jfr RH 2016:43'},
{t:'stadie',n:3,q:'Tre män planerar att med vapen ta pengar på en bank. Två av dem åker i en bil som de har tagit till banken med en automatkarbin, overaller, handskar och rånarluvor. De väntar strax intill banken men åker tillbaka utan att ha öppnat bildörren. Hur bedömde HD gärningen?',a:[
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
{t:'typ',k:'p',n:3,q:'Två maskerade män tar sig in på ett postkontor på natten. Allteftersom de tio anställda kommer till arbetet binder männen deras händer och fötter och tvingar dem att ligga på mage på golvet, den första i åttio minuter. En kniv trycks mot en kvinnas hals och en pistol hålls mot en anställds tinning. Männen tar omkring 400 000 kr från posten och de anställdas telefoner och pengar. Pistolen är inte skarpladdad. Hur bedömde hovrätten brottet?',a:[
 [gr,'Hovrätten dömde för grovt rån på grund av hänsynslösheten, trots att vapnet inte var skarpladdat.'],
 [ran,'Att vapnet inte var skarpladdat avgjorde inte saken. Behandlingen av de anställda gjorde brottet grovt.'],
 ['Olaga frihetsberövande och stöld','Tvånget användes för att genomföra tillgreppet. Då är det rån, och här grovt rån.'],
 [up,'Våldet och hoten var omedelbara.']],s:'RH 2003:27'},
{t:'typ',k:'p',n:3,q:'Tre män stoppar en värdetransport och riktar skjutvapen mot väktarna. En av dem tvingar ner en väktare på marken, tar tag i hans hår och trycker vapnet mot hans huvud. De tar 5,3 miljoner kronor. Det går inte att utreda om vapnen var äkta eller laddade. Vilket brott?',a:[
 [gr,'Hovrätten dömde för grovt rån, trots att det inte var utrett att vapnen var äkta eller laddade.'],
 [ran,'Osäkerheten om vapnen hindrade inte att brottet bedömdes som grovt.'],
 [gs,'Hot med vapen mot väktarna gör gärningen till rån.'],
 [up,'Hotet gällde omedelbart våld.']],s:'RH 1993:23'},
{t:'grans',n:3,q:'Två män slår ner ägaren till en liten butik, sparkar och slår honom över hela kroppen, tar grepp om hans hals, slår honom i huvudet med en startpistol så att han blöder, avfyrar startpistolen mot honom och säger att hans dotter ska dödas om han inte öppnar kassaskåpet. Hur bedömde HD brottet?',a:[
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
{t:'grans',n:3,q:'Vilka omständigheter har enligt HD betydelse för om ett tillgrepp av fortskaffningsmedel är ringa?',a:[
 ['Hur kortvarigt brukandet var, skador och risk för skador, syftet och graden av förslagenhet samt fordonets värde','En helhetsbedömning ska göras. Utrymmet för ringa brott är större vid impulshandlingar än vid planerade gärningar, och ett värdefullare fordon kan bara undantagsvis ge ringa brott.'],
 ['Bara fordonets värde','Värdet har mindre betydelse än vid stöld, eftersom brottet inte är ett tillägnelsebrott.'],
 ['Bara om fordonet lämnas tillbaka','Att fordonet återställs kan ha betydelse men är inte ensamt avgörande. I HD:s fall upphörde färden när polisen stoppade den.'],
 ['Gärningspersonens ålder','Åldern påverkar påföljden, inte rubriceringen.']],s:'NJA 2021 s. 1102 p. 9–13'}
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
{t:'grans',n:3,q:'En man som företräder ägaren till ett fiskevatten tar fiskespö och rulle från en person som fiskar där utan lov. Fiskelagen ger rätt att ta redskap i beslag, men han tänker inte anmäla saken till polis eller åklagare. Hur bedömde hovrätten tagandet?',a:[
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
{t:'grans',n:3,q:'En elabonnent gör ingrepp i sina elmätare så att de registrerar mindre el än han förbrukar. Gärningen kunde också ses som stöld eller bedrägeri. Vilken bestämmelse ska tillämpas enligt HD?',a:[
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
{t:'typ',k:'p',n:3,q:'En man väntar vid en busshållplats. Nedstucken i byxlinningen har han en slidkniv med elva centimeters blad, lätt att komma åt. Han är tydligt narkotikapåverkad och har narkotika på sig. Hur bedömde HD brottet mot knivlagen?',a:[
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
{t:'typ',k:'p',n:3,q:'En gymnasieelev grips under en lektion. I bältet har han en kniv monterad så att den kan dras nedåt, och i fickan en mindre kniv. Båda är dolda. I hans skåp ligger ett metallrör. Dagen innan var han i bråk med andra ungdomar, och därefter sökte han på ord som ”mord” på sin telefon. Hur bedömde HD innehavet?',a:[
 [gkn,'HD dömde för grovt brott mot knivlagen: flera föremål, en särskild risk för att knivarna skulle komma till användning och en skola under skoltid, som är en särskilt skyddsvärd plats. Avgörandet är från 2020, innan minimistraffet för grovt brott höjdes till sex månader.'],
 [kn,'Det var underrätternas bedömning, men HD ändrade den.'],
 ['Förberedelse till grov misshandel','Han frikändes från det åtalet i tingsrätten. HD prövade rubriceringen enligt knivlagen.'],
 ['Inget brott, ringa fall','Innehavet var uppsåtligt och försvårat av flera omständigheter.']],s:'NJA 2020 s. 778 (Knivinnehavet i skolan) p. 18–20'},
{t:'grans',n:3,q:'Vad krävs enligt HD för att ett brott mot knivlagen ska bedömas som grovt, nu när minimistraffet är fängelse i sex månader?',a:[
 ['Att omständigheterna är i hög grad försvårande','Så kan det vara om flera omständigheter talar för en påtaglig risk att kniven kommer till användning vid brott mot liv eller hälsa, eller om en enskild omständighet talar för det med särskild styrka.'],
 ['Att någon av punkterna i 4 § tredje stycket finns','Det räcker inte alltid. En samlad bedömning ska göras, och i två av HD:s mål räckte flera försvårande omständigheter inte.'],
 ['Att kniven har använts','Brottet gäller innehavet. Användning krävs inte.'],
 ['Att innehavaren tidigare är dömd','Tidigare våld kan vägas in men är inget krav.']],s:'NJA 2026 s. 117 I p. 13 och 20 (Knivinnehavet I–IV)'}
]);

// Brott med färre än sex typexempel, och varför. Testet kräver sex för alla andra.
const farre={'grovt-knivbrott':'Bara NJA 2020 s. 778 visar säkert var gränsen för grovt brott går. I NJA 2026 s. 117 II och IV räckte flera försvårande omständigheter inte. Fler typexempel vore egna gissningar.'};

window.BK_OVNING_DATA26={checked:'2026-12-30',skipAuto:['knivbrott','grovt-knivbrott'],sets,farre,lawHash:{"stold":"12re47o","ringa-stold":"ezxvqs","grov-stold":"1o4zpwa","inbrottsstold":"1lslh8a","ran":"gkb4qv","grovt-ran":"ie2h2q","v03-tillgrepp-av-fortskaffningsmedel":"ki26pu","v04-ringa-tillgrepp-av-fortskaffningsmedel":"18xnk76","v03-grovt-tillgrepp-av-fortskaffningsmedel":"1wsiglq","v03-egenmaktigt-forfarande":"aewgz0","v03-grovt-egenmaktigt-forfarande":"1kdyb8i","v03-sjalvtakt":"znn1wy","v03-olovlig-energiavledning":"3uerkq","v03-grov-olovlig-energiavledning":"1pjowi8","knivbrott":"eztiga","grovt-knivbrott":"1o4fe5a"}};
})();
