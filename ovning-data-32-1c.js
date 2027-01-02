/* Övningsfrågor, etapp 1: smuggling, tull och punktskatter. Formatet beskrivs i ovning-data-32-0.js. */
window.BK_FRAGOR32(String.raw`
# smugglingslagen
~sm v09-smuggling|Brottet gäller varor med förbud mot eller villkor för införsel eller utförsel. Det är utgångspunkten när varan inte är narkotika, vapen eller explosiv.
~gs v09-grov-smuggling|Brottet förutsätter till exempel systematisk brottslighet eller att ett viktigt samhällsintresse kränks allvarligt.
~na v09-narkotikasmuggling|Brottet gäller narkotika som inte är avsedd att säljas, när brottet varken är ringa eller grovt.
~ns v09-narkotikasmuggling-avsedd-att-saljas|Brottet gäller narkotika som är avsedd att säljas, när brottet inte är grovt.
~rn v09-ringa-narkotikasmuggling|Brottet gäller bara ringa fall, till exempel en mycket liten mängd narkotika för eget bruk.
~gn v09-grov-narkotikasmuggling|Brottet förutsätter till exempel en särskilt stor mängd narkotika eller yrkesmässig verksamhet.
~yn v09-synnerligen-grov-narkotikasmuggling|Brottet förutsätter till exempel en synnerligen stor mängd narkotika eller organiserad handel i stor omfattning.
~va v09-vapensmuggling|Brottet gäller vapen och är utgångspunkten, till exempel för ett enstaka jaktvapen.
~rv v09-ringa-vapensmuggling|Brottet gäller vapen i ringa fall, när faran är liten.
~gv v09-grov-vapensmuggling|Brottet gäller till exempel flera vapen eller ett vapen av särskilt farlig beskaffenhet.
~yv v09-synnerligen-grov-vapensmuggling|Brottet gäller till exempel ett stort antal vapen eller flera vapen av särskilt farlig beskaffenhet.
~ex v09-smuggling-av-explosiv-vara|Brottet gäller explosiva varor och är utgångspunkten.
~ge v09-grov-smuggling-av-explosiv-vara|Brottet gäller till exempel flera explosiva varor eller en särskilt farlig vara.
~ye v09-synnerligen-grov-smuggling-av-explosiv-vara|Brottet gäller till exempel ett stort antal explosiva varor eller en särskilt stor mängd.
~oi v09-olovlig-inforsel-eller-utforsel|Brottet gäller den som är grovt oaktsam och inte den som handlar med avsikt.
~tu v09-tullbrott|Brottet gäller den som med avsikt försöker undgå tull, annan skatt eller avgift.
~gt v09-grovt-tullbrott|Brottet förutsätter till exempel mycket betydande belopp, falska handlingar eller systematisk brottslighet.
~vt v09-vardslos-tullredovisning|Brottet gäller den som av grov oaktsamhet riskerar att staten förlorar tull eller skatt.
~bg v09-olovlig-befattning-med-smuggelgods|Brottet gäller den som efteråt tar befattning med varor som någon redan har smugglat.
~gb v09-grov-olovlig-befattning-med-smuggelgods|Brottet gäller hanteringen efteråt och kräver till exempel stor omfattning eller mycket betydande belopp.
~ni narkotikabrott-innehav|För själva införseln gäller smugglingslagen.
~vb vapenbrott|För själva införseln gäller smugglingslagen.
~tf v21-tullforseelse|Brottet gäller mindre allvarliga brott mot tullreglerna som inte är straffbara enligt smugglingslagen.
~ha v03-haleri|För varor som har smugglats finns en särskild bestämmelse i smugglingslagen.
= sm|3 §
! Varan omfattas av ett förbud eller villkor som personen uppsåtligen bryter mot.
1 En turist köper en handväska av krokodilskinn i Thailand. Hon får veta att den kräver ett särskilt tillstånd för att föras in. Hon lägger den i resväskan under kläderna och går genom den gröna filen.|Väskan får bara föras in med tillstånd. Hon låter med avsikt bli att anmäla den till tullen.|oi tu gs
2 En man köper tre valpar utanför EU. Han vet att de saknar den rabiesvaccination som krävs för införsel. I hamnen säger han till tulltjänstemannen att han inte har några djur med sig.|Han lämnar med avsikt en oriktig uppgift om varor som omfattas av ett villkor för införsel.|tu oi bg
2 En samlare för ut en 1600-talskista till en köpare i USA. Hen vet att det krävs tillstånd för utförseln och att tillstånd saknas.|Brottet omfattar också den som med avsikt för ut en vara i strid med ett förbud eller villkor.|oi tu gs
2 En man söker tillstånd att ta in uppstoppade rovfåglar och skriver att de är från 1920-talet. Han vet att de dödades förra året. Myndigheten ger tillstånd, och han tar in dem.|Han får tillståndet genom en oriktig uppgift och för in varorna med stöd av det.|bg oi n
2 Ett företag får ta in giftiga kemikalier på villkor att de bara används för forskning. Chefen säljer dem direkt efter införseln till en färgfabrik och vet att det bryter mot villkoret.|Den som med avsikt förfogar över en vara i strid med ett villkor för införseln kan dömas.|bg tu tf
i1 En kvinna har med sig en träskål från en semester i Turkiet. Skålen kostade 300 kronor. Det finns inget förbud mot eller villkor för att ta in den, och värdet är under gränsen för tull.|Varan omfattas inte av något förbud eller villkor, och ingen tull undandras.|Det krävs en vara med förbud eller villkor för införsel.|tu oi
? 2 Vilka varor gäller smuggling enligt 3 §?|+Varor med ett särskilt föreskrivet förbud mot införsel eller utförsel|+Varor med ett särskilt föreskrivet villkor för införsel eller utförsel|-Alla varor som är dyrare än 10 000 kronor // Värdet avgör inte om det är smuggling.|-Alla varor som köps på nätet // Det saknar betydelse hur varan har köpts.|-Bara varor som är stulna // Det är inget rekvisit.
? 2 Vad skiljer smuggling från tullbrott?|+Smuggling gäller förbud och villkor för varan, medan tullbrott gäller tull, skatt och avgift|-Smuggling kräver inte uppsåt // Båda brotten kräver uppsåt.|-Tullbrott gäller bara företag // Även privatpersoner kan begå tullbrott.|-Smuggling gäller bara narkotika // För narkotika finns narkotikasmuggling.
= gs|5 §
! Gärningen är smuggling och dessutom grov.
2 En liga för in tusentals hundvalpar utan vaccination varje år. Valparna göms i skåpbilar med falska papper, och ligan har ett fast nät av säljare.|Brottsligheten är systematisk och omfattande.|sm gb tu
2 Tre män för ut skyddade kulturföremål från svenska kyrkor efter beställningslistor. De har tagit ut ett hundratal föremål ur landet under fem år.|Den upprepade och planerade utförseln av ett viktigt kulturarv är systematisk och allvarlig.|sm oi ha
2 En kvinna organiserar införsel av levande skyddade papegojor. Fåglarna sövs och tejpas in i rör. Det sker varje månad med nya kurirer under två år.|Det är en systematisk verksamhet i större omfattning.|sm tu bg
2 Ett företag tar vid upprepade tillfällen in 200 ton farligt avfall och döljer det bland annat gods. Avfallet riskerar att förstöra dricksvattnet i en hel kommun. Ledningen vet att införseln är förbjuden.|Det är omfattande och kränker ett betydande samhällsintresse allvarligt.|sm gt oi
2 En grupp för ut 900 svenska lavskrikor och ugglor i specialbyggda lådor till samlare i Asien. De har kontakter på flygplatser i tre länder.|Det är organiserat, i stor skala och gäller skyddade djur.|sm gb tu
i2 Ett museum för in 300 skyddade uppstoppade djur till en utställning. Museet har tillstånd för alla och anmäler dem till tullen.|Villkoren för införsel är uppfyllda. Att det är många föremål gör det inte brottsligt.|Grundbrottet är inte uppfyllt.|sm tu
? 2 Vad ska särskilt beaktas när man bedömer om smuggling är grov?|+Om den ingått i en systematisk eller omfattande brottslighet|+Om den varit av särskilt farlig art|+Om den inneburit en allvarlig kränkning av ett betydande samhällsintresse|-Om varan är köpt på kredit // Det nämns inte.|-Om personen reste ensam // Det nämns inte.
? 1 Vilket straff har grov smuggling?|+Fängelse i lägst ett och högst sex år|-Böter eller fängelse i högst två år // Det är skalan för smuggling.|-Fängelse i lägst två och högst sju år // Det är skalan för grov narkotikasmuggling.|-Fängelse i högst tre år // Det är skalan för narkotikasmuggling.
= na|6 § första stycket
! Det är straffbart att föra in narkotika utan att anmäla den.
2 En man kör hem från Nederländerna med 200 gram cannabis i reservhjulet. Han ska röka allt själv under vintern, och inget tyder på att han ska sälja något.|Varan är narkotika, och mängden är för stor för att vara ringa. Han ska inte sälja den.|ns rn ni
2 En kvinna flyger från Spanien med 150 gram hasch i fodret på sin jacka. Hon har köpt ett förråd till eget bruk. Det är inte visat att hon tänkt sälja något.|Det är uppsåtlig införsel av narkotika utan avsikt att sälja.|sm ns rn
2 En man beställer 100 gram cannabis från en utländsk webbplats. Paketet skickas hem till honom märkt ”te”. Han vet vad det innehåller och ska använda allt själv. Frågan gäller införseln.|Även den som med avsikt låter skicka narkotika till Sverige för in den i landet.|ns oi ni
2 En kvinna åker tåg hem från Norge med 120 gram hasch under tröjan. En tulltjänsteman frågar om hon har något att anmäla, och hon svarar nej. Hon har inga kunder och ska inte sälja.|Hon ljuger med avsikt om narkotika som hon för in.|tu ns n
2 En man återvänder från Prag med 180 gram cannabis i en kaffeburk. Det är bara till honom själv, och han passerar tullen utan att säga något.|Mängden är för stor för att vara ringa men ska inte säljas.|ns rn ni
i2 En man får en väska av en bekant som han ska lämna till en släkting i Sverige. Bekanten har gömt cannabis i ett hemligt fack. Mannen har gått igenom väskan utan att hitta något och har ingen anledning att misstänka det.|Han vet inte om narkotikan och har inte varit grovt oaktsam.|Brottet kräver uppsåt.|ns oi
? 2 Vilka påståenden om narkotikasmuggling stämmer?|+Straffet är lägre om narkotikan inte är avsedd att säljas|+Det krävs uppsåt|-Det krävs att narkotikan har sålts // Det räcker att den förs in.|-Det gäller bara införsel från länder utanför EU // Även införsel från ett annat EU-land omfattas.|-Det gäller bara den som äger narkotikan // Även den som för in den åt någon annan kan dömas.
? 1 Vad skiljer narkotikasmuggling från vanlig smuggling?|+Varan är narkotika|-Gränsen passeras på natten // Tiden saknar betydelse.|-Varan är stulen // Det är inget rekvisit.|-Personen har varit utomlands länge // Det saknar betydelse.
= ns|6 § första stycket
! Det är straffbart att föra in narkotika, och syftet att sälja höjer straffet.
2 En man för in 90 gram amfetamin från Polen. I bilen finns en våg, hundra små påsar och en lista med kunder. Utgå från att brottet inte är grovt.|Föremålen visar att narkotikan är avsedd att säljas.|na rn gn
2 En kvinna tar hem 300 gram cannabis från Danmark. I hennes telefon har hon redan lovat bort allt till åtta köpare med priser.|Hon har bestämt att sälja narkotikan innan den förs in.|na gn sm
2 Två vänner reser till Tyskland och köper 60 gram ecstasy för en festival. De tänker sälja tabletterna där för att betala resan. Utgå från att brottet inte är grovt.|Syftet är försäljning. Det spelar ingen roll att de bara vill täcka sina kostnader.|na rn bg
2 En man för in 250 gram cannabis åt en vän som ska sälja den i sin butik. Mannen vet om planen men ska inte sälja något själv. Utgå från att brottet inte är grovt.|Det avgörande är att narkotikan är avsedd att säljas, även om någon annan ska göra det.|na rn n
2 En kvinna tar med 80 gram amfetamin från Riga. På köksbordet hemma ligger redan tomma påsar och en lista på fem personer som har beställt.|Narkotikan ska säljas vidare.|na rn gn
i2 En forskare vid ett sjukhus för in ett narkotiskt ämne. Hen har tillstånd för införseln och anmäler varan i tullen.|Införseln är tillåten och anmäld.|Det finns tillstånd, och inget ska säljas.|na sm
? 2 Vilka omständigheter kan visa att narkotikan är avsedd att säljas?|+Meddelanden med priser till köpare|+Färdiga små påsar och en våg|-Att den har köpts med kort // Det säger inget om syftet.|-Att personen reser ensam // Det säger inget om syftet.|-Att det är natt // Det säger inget om syftet.
? 1 Vilket straff gäller när narkotikan är avsedd att säljas och brottet inte är grovt?|+Fängelse i lägst sex månader och högst tre år|-Böter eller fängelse i högst sex månader // Det är skalan för ringa brott.|-Fängelse i högst tre år // Det gäller när narkotikan inte ska säljas.|-Fängelse i lägst två och högst sju år // Det är skalan för grovt brott.
= rn|6 § andra stycket
! Även en liten mängd narkotika är förbjuden att föra in.
1 En student kommer hem från en helg i Köpenhamn med en färdigrullad joint i jackfickan. Hen vet att den är där och tänker röka den själv.|Mängden är mycket liten och avsedd för eget bruk.|na ns ni
1 En man har två gram cannabis i sin necessär när han kliver av färjan. Han har glömt att äta upp resterna av sin semester, säger han skämtsamt, men vet att de finns där.|Han för med avsikt in en mycket liten mängd för eget bruk.|na gn sm
2 En kvinna tar med två tabletter ecstasy från en nattklubb i Berlin. Hon ska ta dem själv på en fest hemma.|Det är två tabletter för eget bruk. Brottet är ringa.|na ns oi
2 En man har på semestern fått en narkotikaklassad sömntablett av en vän. Han sparar den i plånboken och tar med den hem. Han har inget recept.|Att medvetet föra in en enda tablett utan rätt är ett ringa brott.|na sm n
2 En man reser hem från Kanada med en burk godis som innehåller lite cannabis. Det räcker till en kväll, och han tänker äta det själv.|Mängden är mycket liten och för eget bruk.|na ns ni
i1 En kvinna har ett recept på narkotikaklassad medicin från sin läkare i Sverige. Hon tar med den på en resa och har resterna med sig hem i originalförpackningen.|Hon får resa med sin egen förskrivna medicin inom reglerna.|Införseln är tillåten för hennes eget medicinska behov.|na oi
? 2 Vilka omständigheter kan tala för att smugglingen är ringa?|+Mängden är mycket liten|+Narkotikan är för eget bruk|-Narkotikan ska säljas // Det talar för ett allvarligare brott.|-Den är gömd i ett specialbyggt fack // Det talar inte för ringa brott.|-Personen gör det varje vecka // Det talar emot att det är ringa.
? 1 Vilket straff har ringa narkotikasmuggling?|+Böter eller fängelse i högst sex månader|-Bara böter // Även fängelse ingår i skalan.|-Fängelse i högst tre år // Det är skalan för narkotikasmuggling.|-Inget straff // Även ringa fall är straffbara.
= gn|6 § tredje stycket
! Gärningen är narkotikasmuggling och dessutom grov.
2 En kurir kör från Spanien med fyra kilo kokain i en ombyggd bensintank. Hen ska lämna allt till en grupp i Stockholm.|Det är en särskilt stor mängd av ett farligt ämne.|na ns yn
2 En kvinna tar med sig åtta kilo amfetamin på bussen från Litauen. Det är tredje gången på två månader, och hon får betalt per resa.|Mängden är särskilt stor, och hon kör yrkesmässigt mot betalning.|ns na gb
2 En man för in två kilo heroin i barnens resväskor. Han låter barnen bära väskorna genom tullen.|Mängden är särskilt stor, och det är hänsynslöst att använda barnen.|na ns sm
2 Två bröder skickar varje vecka paket med cannabis från Nederländerna, sammanlagt 30 kilo på ett halvår. De har ett register över köpare. Utgå från att brottet inte är synnerligen grovt.|Verksamheten är yrkesmässig och bedrivs i större omfattning.|ns na bg
2 En pilot flyger ett litet plan från Belgien med sex kilo kokain i nödutrustningen. Hen får 200 000 kronor för turen.|Mängden är stor, och transporten är yrkesmässig.|na ns yn
i2 Ett läkemedelsföretag tar in 50 kilo av ett narkotiskt ämne till sin fabrik. Företaget har införseltillstånd för varje leverans.|Tillståndet gör införseln laglig, oavsett mängden.|Det finns tillstånd för införseln.|na yn
? 2 Vad ska särskilt beaktas när man bedömer om narkotikasmuggling är grov?|+Om mängden är särskilt stor|+Om verksamheten är yrkesmässig eller har större omfattning|+Om gärningen varit särskilt farlig eller hänsynslös|-Om personen är svensk medborgare // Det nämns inte.|-Om narkotikan kommer från EU // Det nämns inte.
? 1 Vilket straff har grov narkotikasmuggling?|+Fängelse i lägst två och högst sju år|-Fängelse i lägst sex och högst tio år // Det är skalan för synnerligen grovt brott.|-Fängelse i högst tre år // Det är skalan för narkotikasmuggling.|-Fängelse i lägst ett och högst sex år // Det är skalan för grov smuggling.
= yn|6 § fjärde stycket
! Gärningen är narkotikasmuggling av allra allvarligaste slag.
2 En organisation tar in 600 kilo kokain i en container med bananer. Den har egna lager, chaufförer och ett nät av säljare i hela landet.|Mängden är synnerligen stor, och verksamheten är organiserad för handel i stor omfattning.|gn ns gb
2 En ledare för ett kriminellt nätverk styr från utlandet transporter med 400 kilo amfetamin till Sverige. Varje person har sin roll, och vinsten är 60 miljoner kronor.|Införseln är ett led i organiserad handel i stor omfattning.|gn na yv
2 Ett nätverk använder en fiskebåt för att hämta 900 kilo kokain till havs. Båten är ombyggd, och besättningen har krypterade telefoner.|Mängden är synnerligen stor, och smugglingen är avancerad och organiserad.|gn ns gs
2 Fem personer bygger en undervattensfarkost och tar in 1,2 ton kokain till västkusten. De har en egen organisation för försäljningen.|Mängden är enorm och verksamheten mycket välorganiserad.|gn ns gb
i2 Polisen och tullen låter en känd last på 300 kilo narkotika passera gränsen under övervakning. En tulltjänsteman öppnar grinden som en del av det beslutade uppdraget. Frågan gäller tulltjänstemannen.|Tjänstemannen utför sitt lagliga uppdrag för att utreda brottet och har inte för egen del smugglat något.|Hen handlar inom ramen för myndigheternas beslut.|gn ns
? 2 Vad ska särskilt beaktas när man bedömer om narkotikasmuggling är synnerligen grov?|+Om verksamheten är organiserad för handel i stor omfattning|+Om mängden är synnerligen stor|+Om gärningen varit synnerligen farlig eller hänsynslös|-Om personen har sagt emot tullen // Det nämns inte.|-Om narkotikan hittades av en hund // Det nämns inte.
? 2 Vad skiljer synnerligen grov från grov narkotikasmuggling?|+Allvaret är ännu större, till exempel genom en synnerligen stor mängd|-Bara synnerligen grovt brott kräver uppsåt // Båda kräver uppsåt.|-Synnerligen grovt brott gäller bara införsel med flyg // Transportsättet avgör inte.|-Synnerligen grovt brott gäller bara heroin // Lagen pekar inte ut något visst ämne.
= va|6 a § första stycket
! Ett tillståndspliktigt vapen får inte föras in utan tillstånd och anmälan.
2 En man köper ett hagelgevär på en marknad i Serbien. Han har ingen licens och vet att han måste ha tillstånd. Han gömmer det i bilens baklucka under mattor och säger inget i tullen.|Han för uppsåtligen in ett vapen i strid med kravet på tillstånd.|gv sm vb
2 En kvinna ärver ett fungerande jaktgevär av sin farfar i Finland. Hon vet att hon behöver ett införseltillstånd men tar med geväret på färjan utan att anmäla det. Utgå från att brottet inte är ringa.|Geväret omfattas av ett villkor för införsel, och hon bryter mot det med avsikt.|oi rv vb
2 En man beställer ett kulgevär för älgjakt på nätet från Tjeckien. Det kommer i ett paket märkt ”verktyg”. Han saknar tillstånd och vet om det.|Att låta skicka ett vapen till Sverige utan tillstånd är införsel.|sm gv oi
2 En jägare byter ett jaktgevär med en vän i Norge. Hen vet att det nya geväret kräver tillstånd, men orkar inte vänta. Hen kör över gränsen med geväret i väskan. Utgå från att brottet inte är ringa.|Ett enstaka jaktgevär utan tillstånd är utgångspunkten, inte grovt brott.|gv yv n
2 En man har med sig ett armborst och ett gevär hem från ett sommarhus i Finland. Han vet att geväret kräver tillstånd men hoppas att ingen tittar i bilen. Frågan gäller geväret.|Vapnet förs in utan anmälan.|gv sm vb
i1 En jägare reser hem från Danmark med sitt eget jaktgevär. Hen har alla papper, och geväret anmäls enligt reglerna.|Villkoren för införsel är uppfyllda.|Hen bryter inte mot något förbud eller villkor.|rv oi
? 2 Vilka rekvisit har vapensmuggling?|+Varan är ett vapen|+Ett förbud eller villkor för införsel eller utförsel har överträtts|+Det har skett med uppsåt|-Vapnet måste vara laddat // Det krävs inte.|-Vapnet måste ha använts till brott // Det krävs inte.
? 1 Vilket straff har vapensmuggling av normalgraden?|+Fängelse i högst fem år|-Böter eller fängelse i högst två år // Det är skalan för vanlig smuggling.|-Fängelse i lägst fyra och högst sju år // Det är skalan för grovt brott.|-Böter // Det kan bara bli aktuellt för ringa brott.
= rv|6 a § andra stycket
! Även ett ringa fall är straffbart.
2 En man tar med sig ett gammalt salongsgevär från sin morfars vind i Estland. Det är trasigt men går att laga, och det saknas ammunition. Han vet att tillstånd krävs men tänker ha det på väggen.|Vapnet kräver tillstånd, men faran för att det används är mycket liten.|va gv sm
2 En jägare har licens för sitt gevär i Sverige. Hen vet att hen måste ha ett visst dokument vid hemresan från Norge men har låtit det gå ut. Hen kör hem ändå och anmäler inget.|Hen bryter mot villkoret med avsikt, men hen har rätt att ha vapnet och använder det lagligt.|va gv vb
2 En kvinna tar med en startpistol från en idrottsklubb i Polen. Hon vet att modellen kräver tillstånd i Sverige men tänker lämna den till sin klubb. Den är låst i en väska.|Syftet är harmlöst, och risken för skada är liten.|va yv oi
2 En samlare tar med en gammal pistol från 1930-talet hem från en loppmarknad i Danmark. Den är trasig, och hen vill bara ha den i ett skåp. Hen vet att den måste anmälas.|Det gäller ett enda trasigt vapen utan farligt syfte.|va gv sm
i1 En pojke tar med sig en vattenpistol av plast från en semester i Grekland. Den är tydligt en leksak.|En vattenpistol är inte ett vapen som kräver tillstånd.|Det finns inget förbud eller villkor för leksaken.|va sm
? 2 Vad kan tala för att vapensmuggling är ringa?|+Vapnet är svårt att använda och risken för skada liten|+Personen har i övrigt rätt att ha vapnet|-Vapnet är ett automatvapen // Det talar för ett allvarligare brott.|-Vapnet är beställt av en kriminell grupp // Det talar för ett allvarligare brott.|-Det är flera vapen // Det talar för grovt brott.
? 1 Vilket straff har ringa vapensmuggling?|+Böter eller fängelse i högst sex månader|-Fängelse i högst fem år // Det är skalan för vapensmuggling.|-Bara böter // Även fängelse ingår i skalan.|-Fängelse i lägst sex månader // Sex månader är det högsta straffet.
= gv|6 a § tredje stycket
! Gärningen är vapensmuggling och dessutom grov.
2 En man för in två pistoler och ett hagelgevär från Bosnien. De ligger inbyggda i ett element. Han ska sälja dem i Sverige.|Gärningen avser flera vapen.|va yv vb
2 En kvinna kör en bil med en kulsprutepistol gömd i dörren från Kroatien till Malmö. Hon får 10 000 kronor för körningen.|Ett automatvapen är av särskilt farlig beskaffenhet.|va rv sm
2 En man reser varje månad till ett annat land och köper ett vapen åt gången, som han sedan levererar till köpare i Sverige mot betalning. Utgå från att brottet inte är synnerligen grovt.|Införseln är ett led i en yrkesmässig verksamhet.|va rv gb
2 En grupp tar in fyra pistoler från Slovakien till en pågående konflikt mellan två gäng. Pistolerna är laddade och ligger färdiga att användas. Utgå från att brottet inte är synnerligen grovt.|Det är flera vapen, och syftet gör gärningen särskilt farlig.|va rv ex
2 En kvinna gömmer fyra pistoler i en barnvagn på färjan från Estland. En man har lovat henne 20 000 kronor när de når hans gäng.|Det är flera farliga vapen som ska till kriminella.|va yv vb
i2 En samlare tar in sju pistoler från en auktion i Österrike. Samlaren har licens och införseltillstånd för alla sju och anmäler dem.|Alla villkor är uppfyllda, även om det är flera vapen.|Inget förbud eller villkor har överträtts.|va yv
? 2 Vad ska särskilt beaktas när man bedömer om vapensmuggling är grov?|+Om vapnet är av särskilt farlig beskaffenhet|+Om det är flera vapen|+Om verksamheten är yrkesmässig eller har större omfattning|-Om vapnet är tillverkat utanför EU // Det nämns inte.|-Om personen saknar körkort // Det nämns inte.
? 1 Vilket straff har grov vapensmuggling?|+Fängelse i lägst fyra och högst sju år|-Fängelse i högst fem år // Det är skalan för vapensmuggling.|-Fängelse i lägst sex och högst tio år // Det är skalan för synnerligen grovt brott.|-Fängelse i lägst två och högst sju år // Det är skalan för grov narkotikasmuggling.
= yv|6 a § fjärde stycket
! Gärningen är vapensmuggling av allra allvarligaste slag.
2 Tullen hittar 40 pistoler i en lastbil från Turkiet. De är inslagna var för sig och märkta med namn på olika gäng i Sverige. Frågan gäller föraren, som vet vad lasten är.|Det är ett stort antal vapen.|gv va vb
2 Fyra personer tar in tolv automatkarbiner från västra Balkan i en husbil. De vet att vapnen ska användas i gängkonflikter.|Det är flera vapen av särskilt farlig beskaffenhet.|gv va ye
2 En kvinna har byggt upp en kedja som tar in omgjorda startvapen. Under ett och samma uppdrag förs 150 skjutklara vapen in i landet.|Antalet vapen är mycket stort.|gv rv gs
2 En man kör in 25 kulsprutepistoler och ljuddämpare i en hästtransport. Han har fått en lista på tre kriminella grupper som ska ha dem.|Det är många mycket farliga vapen till kriminella.|gv va vb
i2 Försvarsmakten köper 500 automatkarbiner av en fabrik i Tyskland. Leveransen är anmäld, och alla tillstånd finns.|Införseln är tillåten och sker i laglig ordning.|Det finns tillstånd för införseln.|gv va
? 2 Vad ska särskilt beaktas när man bedömer om vapensmuggling är synnerligen grov?|+Om det gäller ett stort antal vapen|+Om det gäller flera vapen av särskilt farlig beskaffenhet|-Om ett enda jaktgevär saknar licens // Det är inte synnerligen grovt.|-Om vapnen är nya // Det nämns inte.|-Om vapnen har köpts kontant // Det nämns inte.
? 1 Vilket straff har synnerligen grov vapensmuggling?|+Fängelse i lägst sex och högst tio år|-Fängelse i lägst fyra och högst sju år // Det är skalan för grovt brott.|-Fängelse i högst fem år // Det är skalan för vapensmuggling.|-Fängelse på livstid // Det finns inte i skalan.
= ex|6 b § första stycket
! Explosiva varor omfattas av villkor för införsel.
2 En man kör hem från Polen med en låda kraftiga smällare som är förbjudna för privatpersoner i Sverige. Han vet om det och gömmer lådan under filtar. Utgå från att brottet varken är ringa eller grovt.|Smällarna är explosiva varor, och han för med avsikt in dem utan tillstånd.|ge sm oi
2 En kvinna tar in två kilo svartkrut från Tjeckien till sin makes gamla kanon. Hon vet att hon behöver tillstånd men säger inget till tullen. Utgå från att brottet inte är grovt.|Svartkrut är en explosiv vara som kräver tillstånd.|ge va tu
2 En byggare köper tio sprängkapslar billigt i Lettland. Hen ska spränga en sten på tomten och vet att införseln kräver tillstånd. Utgå från att brottet inte är grovt.|Sprängkapslar är explosiva varor. Syftet att spränga en sten gör inte införseln tillåten.|ye sm oi
2 En man beställer nödraketer och kraftiga fyrverkerier från en utländsk sajt. I tullen uppger han att paketet innehåller ljus. Han vet att införseln kräver tillstånd. Utgå från att brottet inte är grovt.|Han lämnar med avsikt en oriktig uppgift om explosiva varor.|tu ge n
2 En man handlar 20 kraftiga smällare i Tyskland inför nyår. De får inte tas in av privatpersoner, och han lägger dem under barnens skor.|Varorna är förbjudna att föra in och döljs för tullen.|ge sm oi
i2 Ett gruvföretag tar in sprängmedel från Finland. Företaget har tillstånd, och transporten är anmäld och sker enligt reglerna.|Villkoren för införsel är uppfyllda.|Inget förbud eller villkor har överträtts.|ge oi
? 2 Vilka rekvisit har smuggling av explosiv vara?|+Varan är explosiv|+Ett förbud eller villkor för införsel eller utförsel överträds|+Det sker med uppsåt|-Varan måste ha exploderat // Det krävs inte.|-Någon måste ha skadats // Det krävs inte.
? 2 Vilket straff har smuggling av explosiv vara av normalgraden?|+Böter eller fängelse i högst fem år|-Fängelse i lägst fyra och högst sju år // Det är skalan för grovt brott.|-Penningböter // Det är straffet för ringa brott.|-Böter eller fängelse i högst två år // Det är skalan för vanlig smuggling.
= ge|6 b § tredje stycket
! Gärningen är smuggling av explosiv vara och dessutom grov.
2 En man har tre handgranater i en ryggsäck på bussen från Belgrad. Han vet vad de är och ska lämna dem i Göteborg.|Handgranater är särskilt farliga, och det är flera stycken.|ex ye gv
2 En kvinna kör in 15 kilo sprängdeg från Slovakien i en sovsäck. Mängden räcker till att förstöra flera hus. Utgå från att brottet inte är synnerligen grovt.|Det är en stor mängd av en farlig explosiv vara.|ex va sm
2 En man tar varje månad in olagliga bangers i tusental och säljer dem genom en chattgrupp. Utgå från att brottet inte är synnerligen grovt.|Införseln är ett led i en yrkesmässig verksamhet och gäller många varor.|ex oi bg
2 Två personer för in en hemmagjord bomb som är färdig att placeras vid en port. De vet vad den ska användas till.|Bombens konstruktion och syfte gör gärningen särskilt farlig.|ex sm va
2 En man har åtta kilo dynamit i en kylväska i husbilen från Montenegro. En kriminell grupp i Borås väntar på den. Utgå från att brottet inte är synnerligen grovt.|Mängden är stor, och syftet är farligt.|ex ye gv
i2 En fyrverkerifirma tar in två ton fyrverkerier inför nyår. Firman har tillstånd och anmäler lasten i hamnen.|Firman uppfyller villkoren. Mängden gör inte införseln olaglig.|Villkoren för införsel är uppfyllda.|ex ye
? 2 Vad ska särskilt beaktas när man bedömer om brottet är grovt?|+Om varan är av särskilt farlig beskaffenhet|+Om det gäller flera varor eller en stor mängd|-Om varan är dyr // Priset nämns inte.|-Om varan är tillverkad i Kina // Ursprunget nämns inte.
? 1 Vilket straff har grov smuggling av explosiv vara?|+Fängelse i lägst fyra och högst sju år|-Böter eller fängelse i högst fem år // Det är skalan för normalgraden.|-Fängelse i lägst sex och högst tio år // Det är skalan för synnerligen grovt brott.|-Fängelse i lägst ett och högst sex år // Det är skalan för grov smuggling.
= ye|6 b § fjärde stycket
! Gärningen är av allra allvarligaste slag.
2 Tullen hittar 70 handgranater i en lastbil med kakel från Bosnien. Föraren vet vad som finns i lådorna och ska köra dem till ett gäng.|Det är ett stort antal varor av särskilt farlig beskaffenhet.|ge ex yv
2 En grupp för in 300 kilo dynamit med båt över Östersjön. Dynamiten ska säljas till kriminella.|Det är en särskilt stor mängd av en explosiv vara.|ge ex gs
2 En kvinna leder införseln av 50 färdiga bomber i tre bilar. Bomberna är byggda för att döda människor.|Det är många varor av särskilt farlig beskaffenhet.|ge oi va
2 Tre män tar in 120 kilo plastiskt sprängämne i dubbla golv i en buss. Det ska delas mellan gäng i flera städer.|Mängden är mycket stor och syftet är livsfarligt.|ge ex yv
i2 Räddningstjänsten hittar 60 gamla granater på en strand. De har spolats i land från en båt som sjönk på 1940-talet. En strandägare ringer polisen.|Strandägaren har inte fört in något.|Ingen har med uppsåt fört in granaterna.|ge ex
? 2 Vad ska särskilt beaktas när man bedömer om brottet är synnerligen grovt?|+Om det gäller ett stort antal varor|+Om det gäller en särskilt stor mängd|-Om varorna har köpts i butik // Det nämns inte.|-Om det var mörkt vid gränsen // Det nämns inte.|-Om föraren var ensam // Det nämns inte.
? 1 Vilket straff har synnerligen grov smuggling av explosiv vara?|+Fängelse i lägst sex och högst tio år|-Fängelse i lägst fyra och högst sju år // Det är skalan för grovt brott.|-Böter eller fängelse i högst fem år // Det är skalan för normalgraden.|-Fängelse i lägst åtta och högst arton år // Den skalan finns inte här.
= oi|7 §
! Grov oaktsamhet räcker, om gärningen inte är ringa.
2 En man för in 40 reptiler från en mässa utanför EU. Säljaren har sagt att ”några kan vara skyddade” och rått honom att kontrollera det. Han gör det inte och anmäler inget. Tio av dem kräver tillstånd.|Han har inte avsikt att bryta mot villkoret men är grovt oaktsam som struntar i varningen.|sm gs tu
2 En kvinna får 5 000 kronor för att ta med en väska till Sverige åt en man som hon just har träffat. Väskan är ovanligt tung, och han vill inte säga vad den innehåller. Hon frågar inte mer. Det är narkotika. Uppsåt kan inte visas.|Varningstecknen är tydliga. Det är grovt oaktsamt att inte kontrollera väskan.|na ns bg
2 En antikhandlare skickar en 300 år gammal spegel till en kund i USA. Hen brukar kontrollera om det krävs tillstånd men hoppar över det den här gången, trots att en kollega har påmint henom. Tillstånd krävdes.|Det är grovt oaktsamt att strunta i kontrollen trots påminnelsen. Brottet omfattar också utförsel.|sm vt tu
2 En man flyttar hem från utlandet med sin morfars vapensamling i en container. Han tror att vapnen är dekorationer men har läst att flera kan vara skarpa. Han anmäler dem inte. Två är skarpa.|Han anar risken men kontrollerar inte vapnen. Det är grov oaktsamhet.|va gv n
2 En kvinna köper ett hundra år gammalt smycke av elfenben på resa i Kenya. En guide säger att det ”kanske behövs papper”. Hon frågar ingen och tar hem det.|Hon är vårdslös eftersom hon fick en varning.|sm gs tu
i2 En kvinna har läst tullens webbplats noga och ringt för att fråga om ett läderbälte. Hon får beskedet att inget tillstånd behövs. Det visar sig att tullen hade fel.|Hon har gjort vad som rimligen kan krävas och är inte grovt oaktsam.|Det krävs grov oaktsamhet.|sm tu
? 2 Vilken sorts skuld krävs för olovlig införsel?|+Grov oaktsamhet|-Uppsåt // Då gäller smuggling eller någon av de särskilda smugglingsbrotten.|-Vanlig oaktsamhet // Oaktsamheten måste vara grov.|-Ingen alls // Brottet kräver grov oaktsamhet.
? 2 Vilka varor kan brottet gälla?|+Varor med förbud eller villkor i allmänhet|+Narkotika|+Vapen|-Varor som bara är tullpliktiga // Då gäller i stället vårdslös tullredovisning.|-Varor som får föras in fritt // Då har inget förbud eller villkor överträtts.
= tu|8 §
! Gärningen skapar fara för att staten förlorar tull, annan skatt eller avgift.
1 En man köper en kamera för 28 000 kronor i Japan. Han vet att han måste anmäla den och betala moms. Han slänger kvittot och går genom den gröna filen.|Han låter med avsikt bli att anmäla kameran så att avgifterna undandras. Det finns inget förbud mot att ta in den.|sm vt gt
2 En företagare tar in möbler från Vietnam och skriver in ett för lågt pris i tulldeklarationen. Hen vet att det är fel och slipper 35 000 kronor. Den äkta fakturan ligger i hens skrivbord.|Hen lämnar med avsikt en oriktig uppgift vid tullbehandlingen.|vt gt sm
2 En kvinna får ta in en båt utan att betala tull på villkor att den förs ut igen inom ett halvår. Hon säljer båten i Sverige och säger inget till Tullverket. Hon vet att det är fel.|Hon förfogar över varan i strid med det som gäller för tullbehandlingen, och avgifterna riskerar att undandras.|sm bg tf
2 En nätbutik märker alla paket från Kina som ”gåva”. Ägaren vet att det är varor som kunderna har betalat för och att momsen då försvinner. Det gäller 60 000 kronor.|Uppgiften är medvetet oriktig, och skatten undandras.|vt sm n
2 En man köper en klocka för 60 000 kronor i Dubai. Han slänger kvittot, sätter klockan på armen och går genom den gröna filen.|Han vet att klockan ska anmälas.|sm vt gt
i1 En turist köper tre t-tröjor i New York för 600 kronor och går genom den gröna filen. Värdet är under gränsen för när man måste betala.|Ingen tull eller skatt ska betalas, och varorna är tillåtna.|Det finns ingen fara för att tull, skatt eller avgift undandras.|vt sm
? 2 Vilka rekvisit har tullbrott?|+Varan anmäls inte eller en oriktig uppgift lämnas|+Det uppstår fara för att tull, annan skatt eller avgift undandras|+Det sker med uppsåt|-Varan måste vara förbjuden // Då är det i stället smuggling.|-Staten måste ha förlorat pengarna // Det räcker med fara.
? 1 Vilket straff har tullbrott?|+Böter eller fängelse i högst två år|-Fängelse i lägst ett och högst sex år // Det är skalan för grovt tullbrott.|-Bara böter // Även fängelse ingår i skalan.|-Fängelse i högst sex månader // Högsta straffet är två år.
= gt|10 §
! Gärningen är tullbrott och dessutom grov.
2 Ett klädföretag har två uppsättningar fakturor för all import från Bangladesh. Tullverket får se de låga priserna. Under tre år undandras elva miljoner kronor.|Falska handlingar används systematiskt, och beloppet är mycket betydande.|tu vt sm
2 En liga tar in elcyklar i delar med falska ursprungspapper för att slippa en extra tull. Det sker i 400 containrar, och staten förlorar 30 miljoner kronor.|Det är omfattande, systematiskt och gäller mycket betydande belopp.|tu gs vt
2 En guldhandlare låter kurirer bära in guld för 80 miljoner kronor utan att anmäla det. Handlaren bokför guldet som köpt i Sverige.|Vilseledande bokföring och ett mycket betydande belopp gör brottet grovt.|tu gb sm
2 Ett företag uppger att dyra maskiner är skrot vid varje import. Det pågår i fem år med falska fakturor, och staten går miste om 14 miljoner kronor.|Det är systematiskt, med falska papper och stora belopp.|tu vt sm
i2 Ett bilföretag betalar 15 miljoner kronor för mycket i tull eftersom det använder fel kod. Företaget begär pengarna tillbaka med rätt uppgifter.|Företaget undandrar inget. Det har betalat för mycket och begär rättelse.|Inga pengar riskerar att undandras staten.|tu vt
? 2 Vad ska särskilt beaktas när man bedömer om tullbrott är grovt?|+Om det rör mycket betydande belopp|+Om falska handlingar eller vilseledande bokföring har använts|+Om brottsligheten är systematisk eller omfattande|-Om varorna är ömtåliga // Det nämns inte.|-Om importören är ett aktiebolag // Det nämns inte.
? 1 Vilket straff har grovt tullbrott?|+Fängelse i lägst ett och högst sex år|-Böter eller fängelse i högst två år // Det är skalan för tullbrott.|-Fängelse i lägst sex månader och högst fyra år // Minimistraffet är ett år och det högsta sex år.|-Fängelse i lägst två år // Minimistraffet är ett år.
= vt|11 §
! Grov oaktsamhet räcker, om gärningen inte är ringa.
2 En importör låter en praktikant fylla i tulldeklarationerna och kontrollerar dem aldrig. Tullverket har påpekat fel två gånger. Värdet blir för lågt, och 300 000 kronor i tull riskerar att gå förlorade.|Importören vill inte undandra tull men är grovt oaktsam som inte kontrollerar trots påpekandena.|tu sm tf
2 En konsthandlare köper en tavla i Schweiz för 2 miljoner kronor. Hen är osäker på om den måste anmälas, tänker ringa Tullverket men låter bli. Hen kör hem utan att anmäla den.|Hen är medveten om risken och låter bli att kontrollera den. Värdet är högt.|tu oi bg
2 En speditör anger fel varukod för en stor leverans cyklar, trots att systemet visar en röd varning. Hen klickar bort den utan att läsa. Tullen blir 180 000 kronor för låg.|Att strunta i varningen är grovt oaktsamt.|tu sm gt
2 En restaurang importerar vin från Argentina. Ägaren får veta av sin speditör att siffran för volymen verkar fel men säger: ”Skicka det ändå.” Tullen blir för låg.|Ägaren struntar i en tydlig varning.|tu sm tf
i2 En liten firma skriver ett belopp med två siffror i fel ordning i en tulldeklaration. Tullen blir 90 kronor för låg. Firman rättar felet när den upptäcker det.|Ett enkelt skrivfel är inte grov oaktsamhet, och ringa fall är inte straffbara.|Det är varken grovt oaktsamt eller mer än ringa.|tu tf
? 2 Vad skiljer vårdslös tullredovisning från tullbrott?|+Det krävs grov oaktsamhet i stället för uppsåt|-Det gäller bara utförsel // Båda gäller även införsel.|-Det gäller bara förbjudna varor // Båda gäller tull, skatt och avgift.|-Det kräver att tullen har förlorats // Det räcker med fara.
? 2 Vilka påståenden om vårdslös tullredovisning stämmer?|+Ringa fall är inte straffbara|+Även fel uppgifter av grov oaktsamhet omfattas|-Alla skrivfel är straffbara // Oaktsamheten måste vara grov.|-Bara tullombud kan dömas // Alla som är ansvariga för uppgifterna kan dömas.|-Straffet är alltid fängelse // Böter ingår i skalan.
= bg|12 §
! Det är straffbart att ta befattning med smugglade varor.
2 En man låter sin granne ställa 200 flaskor smugglad vodka i hans förråd. Han vet att flaskorna inte har anmälts i tullen.|Han förvarar varor som har varit föremål för brott enligt smugglingslagen.|sm gb ha
2 En kvinna köper en skyddad sköldpadda av en man som berättar att han tog in den gömd i en ryggsäck. Hon tycker att den är söt och tar hem den.|Hon förvärvar en vara som hon vet är smugglad.|sm ha oi
2 En kioskägare köper hundra snusdosor av en okänd säljare till halva priset. Säljaren vill bara ha kontanter och vägrar ge kvitto. Dosorna är smugglade. Ägaren tänker inte på varför de är så billiga.|Hen hade skälig anledning att anta att varorna var smugglade. Då kan hen dömas till böter.|sm gb tu
2 En åkare kör smugglade cigaretter från en lada i Skåne till Örebro. Hen vet att de är smugglade men var inte med när de togs in. Det gäller 40 000 cigaretter. Utgå från att brottet inte är grovt.|Hen transporterar smuggelgods. För det krävs det inte att hen har deltagit i själva smugglingen.|sm gb n
2 En kvinna har ett frysskåp fullt med kött från vilda djur som hennes kusin har smugglat in. Hon packar det i påsar åt honom och vet hur det kom hit.|Hon tar hand om smuggelvaror som hon känner till.|sm gb ha
i1 En kvinna köper en flaska whisky på Systembolaget. Det visar sig att leverantören har lurat både butiken och tullen.|Hon hade ingen anledning att misstänka något.|Hon varken visste eller borde ha misstänkt att varan var smugglad.|sm ha
? 2 Vilka handlingar med smugglade varor omfattas?|+Att förvara dem|+Att transportera dem|+Att förvärva dem|-Att anmäla dem till polisen // Det är tillåtet.|-Att se dem hos någon annan // Det krävs en befattning med varan.
? 2 Vad händer om personen inte insåg men hade skälig anledning att anta att varan var smugglad?|+Personen döms till böter|-Personen går alltid fri // Lagen har ett särskilt bötesansvar.|-Personen döms till lägst ett års fängelse // Det gäller grovt brott.|-Personen döms för smuggling // Det kräver att hen själv har fört in varan eller medverkat.
= gb|13 §
! Gärningen är befattning med smuggelgods och dessutom grov.
2 En man sköter ett centrallager för smugglade cigaretter. Varje vecka packar han om en miljon cigaretter och skickar dem till säljare i hela landet. Han har inte fört in dem själv.|Hanteringen är systematisk och i mycket stor omfattning.|bg gs gt
2 En kvinna leder försäljningen av smugglad sprit till 60 svartklubbar. Spriten togs in av andra. Skatter på 18 miljoner kronor har undandragits.|Varorna gäller brott med mycket betydande belopp, och verksamheten är systematisk.|bg gs ha
2 Tre personer driver en verkstad där smugglade skyddade djur stoppas upp och säljs över hela Europa. De har hållit på i åtta år och har hundratals kunder.|Det är ett led i en systematisk och omfattande brottslighet.|bg sm gs
2 Ett lager tar varje natt emot snus som andra har smugglat. Föreståndaren delar ut det till 90 butiker och har tjänat åtta miljoner på två år.|Hanteringen är yrkesmässig och mycket stor.|bg gs gt
i2 Ett förvaringsföretag hyr ut 4 000 förråd. I ett av dem hittar polisen smugglad sprit för flera miljoner. Företaget visste inget och har tydliga regler.|Företagets ägare hade ingen anledning att misstänka hyresgästen.|Grundbrottet kräver uppsåt till att varorna är smugglade.|bg gs
? 2 Vad ska särskilt beaktas när man bedömer om befattningen är grov?|+Om den ingått i en systematisk eller omfattande brottslighet|+Om skatt eller avgift till mycket betydande belopp har undandragits|-Om varorna är inslagna i plast // Det nämns inte.|-Om varorna har ett känt varumärke // Det nämns inte.|-Om personen har hyrt lokalen // Det nämns inte.
? 1 Vilket straff har grov olovlig befattning med smuggelgods?|+Fängelse i lägst ett och högst sex år|-Böter eller fängelse i högst två år // Det är skalan för utgångspunkten.|-Böter // Det gäller den som borde ha misstänkt att varan var smugglad.|-Fängelse i lägst sex månader och högst fyra år // Minimistraffet är ett år och det högsta sex år.
`,'ovning-data-32-1c');
