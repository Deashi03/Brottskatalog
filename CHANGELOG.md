# Ändringslogg – Brottskatalog

## 3.2 – 2027-01-01

### Lär dig brotten: frågor till alla brottskort
- **Alla 1 115 brottskort har övningsfrågor.** 751 brott som saknade frågor har fått dem: 714 i specialstraffrätten och 37 i brottsbalken och trafikbrottslagen. 5 681 frågor är nya eller ändrade. Varje brott har minst två rekvisitfrågor och 3–10 typexempel, i snitt 5,5.
- **Källor.** De nya typexemplen följer av lagtexten och är inte hämtade ur avgöranden, om inget annat anges vid frågan.
- **Flervalsfrågor** på de nya brotten har 4–8 alternativ i stället för 6–8, eftersom många bestämmelser har få rekvisit.
- **Straffskalefrågor** hämtar felaktiga alternativ ur andra lagar när den egna lagen har för få straffskalor.
- **Väljaren** visar brottsbalken först och sedan övriga lagar i bokstavsordning.
- **Oberoende granskning, omgång ett.** Granskaren besvarade de första 338 frågorna blint. 329 svar stämde med facit och 9 avvek, men 126 frågor fick anmärkningar. Anmärkningarna är prövade mot lagtexten. Därefter är samtliga 5 681 frågor genomgångna efter samma måttstock: situationen anger vad personen vet, graden framgår av fakta i stället för av omdömen, och orimliga svarsalternativ är bytta mot sådana som går att ta fel på.
- **Oberoende granskning, omgång två.** Två granskare har var för sig besvarat alla 5 681 frågor blint. Den ena avvek från facit i 12 svar. Den andra avvek i 86 svar och lämnade omkring 950 anmärkningar, de flesta om att en uppgift saknades i situationen. Avvikelserna och anmärkningarna är prövade mot lagtexten, och drygt 900 frågor är ändrade: tillstånd, vetskap, oaktsamhet, grad och förhållandet till andra brott står nu uttryckligen i situationen. Några svar är kvar trots avvikelse, eftersom de följer Högsta domstolen (NJA 2004 s. 510, NJA 2010 s. 306 och NJA 2022 s. 287) eller lagtexten, till exempel att oaktsamhet räcker i näringsverksamhet enligt 34, 35, 38 och 40 §§ växtskyddslagen. Straffskalorna på korten för 18 kap. 2 § och 19 kap. 11 § brottsbalken anger nu också den övre gränsen för grundbrottet.
- **Korta situationer.** Frågor med svaret Inget brott var ofta mycket kortare än de andra och gick att gissa på längden. De 482 kortaste har fått fler uppgifter.
- `scripts/granskning.mjs --lagvis` kan dela upp frågorna i flera filer.

### Grunden för specialstraffrätten
- **Kartläggning.** De 315 författningar utanför brottsbalken som saknade övningsfrågor, med 714 brott, är indelade i 43 rättsområden och fyra etapper. Se `docs/SPECIALSTRAFFRATT-PLAN.md`.
- **Texter om rättsområdet.** 42 nya texter på 512–664 ord, en per område. De är granskade av en oberoende granskare. Alla 150 anmärkningar är prövade mot lagtext och källor och har lett till rättelser, i några fall med annan lydelse än den föreslagna. Lagarna i samma område delar text. Skjutvapen hade redan en text. Texten visas i inlärningen bara en gång även om man lär sig flera av områdets lagar.
- **Källblad.** 582 avgöranden som lagen.nu knyter till områdenas straffbestämmelser är registrerade i `kallor/blad/omr-*.json`. Nästan alla är olästa och får inte åberopas förrän de är lästa.
- **Lagtexten** på alla 767 kort utanför brottsbalken är jämförd med riksdagens text i den lydelse som gäller 2027-01-02. Inga sakliga avvikelser. Kontrollen går att köra om med `scripts/lagtext_kontroll.mjs`.

## 3.1 – 2027-01-01

### Lär dig brotten
- **Ordningen.** Brotten blandas, så att inte alla frågor om det första brottet kommer först. Samma brott kommer bara två gånger i rad när det inte går att undvika. De lättare frågorna kommer fortfarande i stort sett före de svårare.
- **Frågor om andra brott.** En fråga där ett annat brott än det man övar är rätt svar kommer tidigast som fjärde fråga, och först när omkring 40 procent av passet är gjort. Detsamma gäller i repetitionen.
- **Text om rättsområdet.** Inlärningen av knivlagen, trafikbrottslagen, sjölagen, narkotikastrafflagen och vapenlagen börjar med en text på 500–576 ord: vad lagen handlar om, historia, tanken bakom, det fackmässiga, hur man tänker i en verklig situation och ord att kunna. Källorna står sist. Texten går att hoppa över, och kan läsas från väljaren.
- **Inlärningen** har fått färgade steg som går att trycka på, och sidorna glider in åt det håll man bläddrar. Innehållet är fortfarande exakt brottskortets.
- **Ljud och rörelser.** Varje knapp i övningen har ett ljud. Rätt svar ger gnistor, fem rätt i rad en skylt och ett pass med minst 80 procent rätt en medalj och konfetti. Förlagorna kommer från Swechan. Ljudknappen finns även i inlärningen, och rörelserna stängs av när telefonen är inställd på mindre rörelse.

### Häktning
- Vyn omfattar bara RB 24:1–3, med namnen Huvudregeln, Häktningspresumtion, Generalregeln och Utredningshäktning. Korten om anhållande och gripande är borttagna.

## 3.0 – 2027-01-01

### Lär dig brotten: inlärning, repetition och fler typexempel
- **Typexempel.** Alla 364 brott har minst tre egna typexempel. Räknat med situationer där rätt svar är ”Inget brott” har varje brott 3–10, i snitt omkring 5,5. Övningens exempel är aldrig desamma som exemplen på brottskortet. Där de sammanföll är övningens exempel bytta, inte kortets.
- **Rekvisitfrågor.** Alla brott har minst två.
- **Andra svar än brottet självt.** I 231 frågor är rätt svar att ingen har begått brott, och ett pass med minst tio frågor innehåller alltid både en sådan fråga och en där rätt svar är ett annat brott.
- **Val av frågetyper.** Man väljer vad som ska övas, till exempel bara typexempel eller bara rekvisit.
- **Inget är förvalt.** Inga brott är valda från början. Knapparna Ta bort alla och Markera alla finns vid urvalet.
- **Stegvis inlärning.** Ett brott gås igenom i fyra steg (brottet och straffet, lagtexten, rekvisiten, åtal och häktning) med samma innehåll som brottskortet.
- **Repetera på brotten.** Brotten kommer tillbaka med växande mellanrum efter hur det gick (FSRS). Efter ett långt uppehåll tas högst tio brott per pass.
- **Svarsvyn** är rättad.
- Totalt 3 236 handskrivna frågor för 364 brott.

### Oberoende granskning
De 1 967 nya eller ändrade frågorna besvarades blint av en oberoende granskare (en annan AI-modell), som också letade efter skenrekvisit. 1 945 svar stämde med facit och 22 avvek. Efter granskningen är 319 situationer och 93 andra frågors svarsalternativ ändrade.
- **Avvikelserna.** 13 frågor är omskrivna. I nio är facit kvar: fem följer avgöranden eller förarbeten som uttryckligen prövar fallet, och i de övriga framgår det i appen vilket brott frågan gäller eller vilken grad som är utgångspunkten.
- **Ett verkligt fel.** Ett exempel om vapenförvaring låg utanför bestämmelsen i 18 kap. 9 § vapenlagen och är bytt. Ett exempel om ett vapen i ett dödsbo har fått en tid som stämmer med ettårsfristen i 7 kap. vapenlagen.
- **Skenrekvisit.** Granskaren fann 37 mönster där alla exempel på ett brott delade en omständighet som inte är ett rekvisit. Nästan alla är brutna genom att minst ett exempel är omskrivet.
- **Otydliga frågor.** Frågor där fler än ett svar gick att försvara, eller där en uppgift saknades, är förtydligade. Orimliga svarsalternativ är bytta mot sådana som går att ta fel på.
- **Ledtråden i ”Inget brott”.** Skälet stod ofta bara i det rätta alternativet. Det står nu i förklaringen, och alternativet heter bara ”Inget brott”. Frågorna slutar också på samma sätt oavsett svar.
- Anmärkningar som inte har lett till någon ändring är sådana som bara föreslår att lagrummet skrivs ut, och anmärkningar om exempel som återger ett läst avgörande.
- `scripts/granskning.mjs` skriver nu ut vilket brott en rekvisitfråga gäller.

## 2.14 – 2027-01-01

### Lär dig brotten: fyra lagar utanför brottsbalken
- **Nya lagar i väljaren.** Trafikbrottslagen (10 brott), sjölagen 20 kap. (11 brott), narkotikastrafflagen (15 brott) och vapenlagen 18 kap. (14 brott).
- **Rekvisitfrågor.** Varje grundbrott har en flervalsfråga om vad lagtexten anger. De grova brotten med uppräknade omständigheter har en flervalsfråga om dessa.
- **Typexempel.** 44 typexempel, varav 10 ur praxis. Fem frågor har rätt svar Inget brott, fyra av dem efter friande avgöranden från Högsta domstolen.
- **Praxis.** De 589 avgöranden som lagen.nu knyter till bestämmelserna är förtecknade i källbladen `kallor/blad/tbl.json`, `sjolagen-20.json`, `narkotikastrafflagen.json` och `vapenlagen.json`. 15 avgöranden från Högsta domstolen är lästa i sin helhet, och 13 av dem bär 16 frågor: NJA 2011 s. 77, 2012 s. 191, 2022 s. 1080, 2024 s. 174, 1999 s. 380, 2005 s. 548, 2009 s. 819, 2011 s. 349, 1998 s. 423, 1996 s. 788, 2000 s. 234, 2017 s. 415 och 2021 s. 3. Inga förarbeten är lästa.
- **Utan typexempel.** Gradformer som avgörs av en samlad bedömning (grovt och synnerligen grovt narkotikabrott och vapenbrott, mindre allvarligt vapenbrott, grov smitning med flera) har inget typexempel, eftersom praxis om gränserna inte är läst. Gränsen mellan ringa narkotikabrott och brott av normalgraden övas inte heller med exempel. Typexemplen för narkotikabrott frågar i stället efter vilken form av befattning det är.
- Vapenlagen är den nya lagen (2026:408). Äldre praxis om vapenlagen (1996:67) är förtecknad men bär inga frågor.
- Totalt 1 534 handskrivna frågor för 364 brott.

## 2.13 – 2026-12-31

### Lär dig brotten: hela brottsbalken
- **Nya kapitel.** BrB 5 kap. (ärekränkning), 7 kap. (brott mot familj), 10 kap. (förskingring, trolöshet och mutbrott), 11 kap. (brott mot borgenärer), 13 kap. (allmänfarliga brott), 14 kap. (förfalskningsbrott), 15 kap. (mened och osann utsaga), 16 kap. (brott mot allmän ordning), 18 kap. (högmålsbrott), 19 kap. (brott mot Sveriges säkerhet), 20 kap. (tjänstefel m.m.), 21 kap. (brott av krigsmän) och 22 kap. (landsförräderi m.m.), samt underlåtenhet att avslöja eller förhindra brott (23:6). Lär dig brotten går från 150 till 314 brott.
- **Rekvisitfrågor för alla grundbrott.** Varje grundbrott har en flervalsfråga där man markerar det som står i lagtexten. De grova brotten med uppräknade omständigheter har en flervalsfråga om dessa. 63 sådana frågor har kommit till för de kapitel som redan fanns (3, 4, 6, 8, 9, 12 och 17 kap. och knivlagen).
- **Typexempel.** Fem brott som saknade typexempel har fått det. I de nya kapitlen är de flesta typexemplen egna och följer direkt av lagtexten.
- **Praxis för de nya kapitlen.** De 632 avgöranden som lagen.nu knyter till de nya kapitlen är förtecknade i källbladen `kallor/blad/brb-5.json` till `brb-22.json`. 23 avgöranden från Högsta domstolen är lästa i sin helhet (domstolens egna skäl och domslutet), och 17 frågor bygger på dem, bland annat NJA 2023 s. 114 och NJA 2021 s. 457 (sabotage mot blåljusverksamhet), NJA 2025 s. 1114 och NJA 2008 s. 812 (tagande av muta), NJA 1989 s. 308 (ohörsamhet mot ordningsmakten), NJA 1996 s. 577 (hets mot folkgrupp), NJA 1994 s. 511 och NJA 1999 s. 556 (olaga diskriminering), NJA 1996 s. 63 (urkundsförfalskning) och NJA 1994 s. 518 (falsk beskyllning). Övriga avgöranden är märkta som olästa och används inte. Inga förarbeten är lästa för de nya kapitlen.
- **Brott utan typexempel.** 64 brott har inget typexempel: gradformer som avgörs av en samlad bedömning (mindre grova, ringa och vissa grova brott), brott som bara gäller i krig och några mycket ovanliga brott mot Sveriges säkerhet. De övas med frågor om rekvisit och kvalifikationsgrunder. Gradformer utan uppräknade omständigheter och utan säkert typexempel har inga egna frågor.
- Totalt 1 447 handskrivna frågor, varav 280 flervalsfrågor och 699 typexempel.
- De nya frågorna är skrivna mot den lydelse som gäller den 1 januari 2027.
- **Oberoende granskning.** De 413 nya och ändrade frågorna besvarades blint av en oberoende granskare. 409 svar stämde med facit. Fyra exempel är strukna eftersom gränsen mellan två brott inte var klar (förskingring mot trolöshet mot huvudman i två fall, olovligt förfogande mot förskingring, urkundsförfalskning mot förvanskning av urkund). Ett exempel på förskingring är omskrivet så att pengarna tydligt är i gärningspersonens besittning, och exemplet på våldsamt upplopp riktar sig inte längre mot polisen, eftersom sabotage mot blåljusverksamhet annars kan gå före. Ett trettiotal frågor och svarsalternativ är förtydligade efter granskarens anmärkningar, till exempel fara i bevishänseende, vårdnad, allmän fara och uppsåt.

## 2.12 – 2026-12-31

### Lagändringar från den 1 januari 2027
Lagtexten på alla kort är jämförd med riksdagens lagtext i de lydelser som gäller den 2 januari 2027. Miljöbalken ändras både den 1 och den 2 januari, och korten visar lydelsen från den 2 januari.
- **Nytt brott: olaga nyttjande av tjänst (BrB 4:1 c, SFS 2026:1976).** Eget kort med rekvisit ur prop. 2025/26:313, straffbart försök (BrB 4:10) och tolv övningsfrågor i Lär dig brotten, varav sex typexempel. Kortet finns också bland närliggande brott till människohandel, människoexploatering och köp av sexuell handling.
- **Egenmäktighet med barn (BrB 7:4)** hänvisar till lagen (2026:1600) om omhändertagande för vård av barn och unga i stället för LVU. Straffen är oförändrade.
- **LVU är ersatt av lagen (2026:1600) om omhändertagande för vård av barn och unga.** Korten om utreseförbud och flyttningsförbud har nytt namn, lagrum och lagtext. De går fortfarande att hitta med sökordet LVU.
- **Ellagen är ersatt av lagen (2026:1283) om elektriska ledningar och elmarknadslagen (2026:1281).** Driftsäkerheten har fått ett eget kort under elmarknadslagen.
- **Abortlagen (SFS 2026:1964):** illegal abort finns nu i 7 § och gäller den som inte är hälso- och sjukvårdspersonal. Nytt kort för hälso- och sjukvårdspersonal som gör abort efter graviditetsvecka 18 utan tillstånd (8 §).
- **Lagen om totalförsvarsplikt 10:2 (SFS 2026:1944):** den som ”olovligen” avviker eller uteblir. Kortet förklarar när det inte är olovligt.
- **Miljöbalken 29:3, 29:4 och 29:6** har ny lagtext, bland annat om försäljning av kemikalier via påfyllningsstationer.
- Nya lydelser också i paragrafer som korten hänvisar till, till exempel advokaters biträden, energiskattesatser och sekretessreglerna för skolor.
- Raderna om kommande lagändringar visar bara det som ännu inte har trätt i kraft.
- `scripts/special19_lagtext.py` kan hämta lagtexten per ett valt datum och klarar grundlagar som trycks om. `lagandringar-27.js` byter lagtexten i BrB 4:10 och 7:4. `scripts/v27_lagandringar_test.mjs` kontrollerar ändringarna.

## 2.11 – 2026-12-31

### Lär dig brotten: frågorna är omgjorda
- **Högst en fråga om straffskalan per tjugo frågor.** Passen väljer i första hand typexempel och frågor om rekvisiten. Gränsen gäller alla passlängder, också ”Alla frågor”.
- **Rekvisiten som flervalsfrågor.** 33 nya frågor listar vad lagtexten kräver, där alla alternativ som finns i bestämmelsen ska markeras: till exempel ändamålen, medlen och handelsåtgärderna vid människohandel, vad en misshandel kan bestå i, sätten att begå rån, rekvisiten för stöld och bedrägeri och när en person aldrig kan anses delta frivilligt. De felaktiga alternativen hör till närliggande brott. Ett vanligt pass tar med en rekvisitfråga per brott när det finns en.
- **Begrepp kopplade till situationer.** Fem nya typexempel visar vad begreppen betyder i praktiken: sömnmedel i någons te är misshandel (vanmakt, 3 kap. 5 §), att droga någon för att ta plånboken är rån (vanmakt anses lika med våld, 8 kap. 5 §), hot om menligt meddelande är olaga tvång eller utpressning, och ett tillgrepp utan ekonomisk skada är egenmäktigt förfarande.
- **Inga frågor med dubbel negation.** Femton frågor av typen ”Vilken straffskala har människohandel som inte är mindre grov?” frågar nu efter brottet av normalgraden, och frågan om var knivförbudet inte gäller är en flervalsfråga om var det gäller.
- **Oberoende granskning.** Alla 546 nya eller ändrade frågor har besvarats blint av en oberoende granskare (ChatGPT) med lagtexten som underlag. Samtliga 546 svar stämde med facit. Där granskaren ändå fann ett annat svar försvarbart eller rättsläget ändrat sedan avgörandet har 19 frågor strukits, bland annat om dråp i affekt (NJA 1987 s. 33, NJA 1995 s. 464), utpressning med vapen (NJA 1997 s. 507), förolämpning mot polis enligt äldre rätt (NJA 2004 s. 331), hiv-fallet och stenkastningen i RH 1996:82. Ett tjugotal frågor har fått de uppgifter som saknades, till exempel uppsåt, ålder och syfte.
- **Ingen fråga kräver att man har läst ett visst avgörande.** Omkring 200 frågor frågade vad HD, en hovrätt eller förarbetena hade kommit fram till. De frågar nu efter rättsläget (”Hur ska gärningen bedömas?”, ”Kan han dömas för …?”), och frågetexten ger de uppgifter som behövs. Avgörandet anges i förklaringen till svaret. Svarsalternativ som ”Åtalet ogillades” och ”Han dömdes för …” är ersatta med rättsliga svar.
- **Frågan om stenkastningen mot föreningslokalen (RH 1996:82) är omskriven.** Den anger nu hur gänget kom till platsen, vad som hände, hur många rutor som krossades och vem frågan gäller.
- **Kvalifikationsgrunder är flervalsfrågor.** 37 frågor om vad lagtexten räknar upp för grovt brott har sex till åtta alternativ, där alla som stämmer ska markeras. De felaktiga alternativen är omständigheter som räknas upp för andra brott. En fråga om mindre grov våldtäkt har samma form.
- **Rätt svar avslöjas inte längre av sin längd.** I omkring 150 frågor var det rätta alternativet mycket längre eller mer nyanserat än de andra. De felaktiga alternativen är omskrivna så att de är tänkbara, och långa rätta svar är kortade med resten flyttat till förklaringen.
- **”Inget brott” är oftare rätt svar.** Frikännande avgöranden frågar nu hur gärningen ska bedömas, och tolv nya situationer har ”Inget brott” som rätt svar, till exempel nödvärn, tillgrepp av misstag, passivt motstånd och ett lagligt envarsgripande.
- **Tvångsmedel som situationer för en polis.** 14 nya frågor i brottspassen beskriver vad en polis ser och frågar vad som får göras: gripa, ta med till förhör, kroppsvisitera, ta i beslag, göra husrannsakan, hämta till förhör eller häkta. Svaren bygger på brottskortets straffskala och rättegångsbalken 23, 24, 27 och 28 kap.
- **Öva tvångsmedel.** De 23 frågorna ur JO-beslut frågar inte längre vad JO uttalade utan hur ingripandet ska bedömas. JO-beslutet anges i förklaringen.
- **Struket som gråzon eller föråldrat:** tio frågor, bland annat om uppsåt när ett kast träffar fel person (RH 2001:2), om sammanläggning av bidragsutbetalningar och om onani jämförd med samlag (NJA 2008 s. 482), där senare lagändringar gör svaret osäkert.
- Ett nytt typexempel för häleri ersätter det som flyttades till grovt häleri.
- `scripts/granskning.mjs` klarar flervalsfrågor och kan ta ut bara de frågor som är nya eller ändrade sedan en tidigare granskning.

## 2.10 – 2026-12-31

### Lär dig brotten: passen
- **Tillbaka från ett brottskort leder till Läs in dig.** Den som öppnar hela kortet från Läs in dig och trycker på Tillbaka kommer till samma ställe bland de valda brotten, inte till startsidan.
- **Fel svar kommer tillbaka innan passet avslutas.** En fråga som blev fel läggs sist i passet och kommer igen tills den har besvarats rätt. Resultatet räknar första försöket, och frågan kommer också först i nästa pass.
- **Flervalsfrågor.** Frågor om vad lagtexten räknar upp, till exempel vad som särskilt ska beaktas för grovt brott, kan nu ha sex till åtta alternativ där alla som stämmer ska markeras. Varje alternativ får sin egen förklaring. Den första är frågan om grov skadegörelse. Övriga frågor görs om i nästa steg.
- **Färre frågor om tvångsmedel i brottspassen.** De frågor som skapades ur straffskalan (”vilken åtgärd är utesluten på grund av straffskalan”) är borttagna. Brottspassen får i stället högst en tvångsmedelsfråga per fyra valda brott i Normal och ingen i Kort, och de skrivs som situationer för en polis. Knappen Öva tvångsmedel finns kvar.
- Ett pass i Normal har nu fem frågor per brott i stället för sex.

## 2.9 – 2026-12-31

### Öva tvångsmedel
- **Ny knapp överst i Lär dig brotten.** Den startar direkt ett pass med frågor om tvångsmedlen i rättegångsbalken 23–28 kap.: tio frågor i Kort, tjugo i Normal och alla i Allt. Frågor som senast blev fel kommer först, sedan nya.
- **70 frågor.** 47 är regelfrågor ur lagtexten: hämtning och medtagande till förhör, hur länge någon får hållas kvar, gripande, anhållande och häktning, reseförbud, kvarstad och förvar, beslag, husrannsakan, kroppsvisitation, kroppsbesiktning och fingeravtryck. 23 är bedömningsfrågor ur JO-beslut, där frågan beskriver vad polisen gjorde i det enskilda fallet och svaret är vad JO kom fram till.
- **Läst underlag.** Lagtexten i 23–28 kap. är läst i gällande lydelse, med 2025 och 2026 års ändringar. JO:s egen sammanfattning och de delar av bedömningen som frågan bygger på är lästa i 23 beslut, och frågornas uppgifter är kontrollerade mot dem. Vad som är läst står i `kallor/blad/jo-tvangsmedel.json`.
- JO:s beslut är inte bindande praxis. Frågorna frågar därför alltid efter vad JO uttalade, och under förklaringen står *Bedömning ur ett JO-beslut* och diarienumret.
- De två frågor om tvångsmedel som skapas ur varje brottskort finns kvar i brottspassen.
- `scripts/v29_tvang_test.mjs` kontrollerar form, källor, att alla sex kapitel är täckta, att rätt svar inte avslöjas av sin längd och att ett pass fungerar på iPhone-bredd.

### Lär dig brotten: brottsbalken 4, 6, 9, 12 och 17 kap.
- **749 nya handskrivna frågor för 120 brott.** 4 kap. (brott mot frihet och frid): 43 brott, 294 frågor. 6 kap. (sexualbrott): 28 brott, 159 frågor. 9 kap. (bedrägeri och annan oredlighet): 22 brott, 130 frågor. 12 kap. (skadegörelsebrott): 5 brott, 42 frågor. 17 kap. (brott mot allmän verksamhet): 22 brott, 124 frågor. Tillsammans med 3 och 8 kap. och knivlagen finns nu 1 034 handskrivna frågor för 149 brott.
- **383 nya typexempel:** 58 ur praxis, 29 ur förarbetena och 296 egna exempel där varje rekvisit står uttryckligen i frågan och svaret följer direkt av lagtexten. Också 3 kap. har fått fem nya egna exempel.
- **Läst underlag.** Domstolens egna skäl och domslut är lästa i 111 avgöranden om de fem kapitlen, och förarbetena är lästa i original där de åberopas. Vad som är läst står i källbladen `kallor/blad/brb-4.json`, `brb-6.json`, `brb-9.json`, `brb-12.json` och `brb-17.json`.
- **Sex typexempel för grundbrotten där det går, färre för graderna.** Brott som olaga hot, olaga tvång, hemfridsbrott, ofredande, dataintrång, människorov och bedrägeri har nu sex typexempel. De flesta brott med färre är grader av ett annat brott (ringa, mindre grovt, grovt eller oaktsamt), där gränsen är en helhetsbedömning. Där finns bara exempel ur lästa avgöranden och förarbeten och egna exempel där de omständigheter som lagtexten själv räknar upp är tydligt uppfyllda. Skälet står vid varje brott i `ovning-data-26.js` (`farre`). Regeln att gråzoner aldrig är okej går före regeln om sex typexempel.
- 6 kap. följer 2022 års ändring av samlagsbegreppet och 2026 års straffskalor. Avgöranden som bygger på äldre lydelse används inte som typexempel där ändringen har betydelse.
- Testet som stoppar brottsnamn i typexemplens frågetext känner nu också igen bland annat våldtäkt, ofredande, förtal, förolämpning, koppleri, ocker och människorov.

### Oberoende granskning
- **Alla nya frågor är blindgranskade av en oberoende granskare (ChatGPT) 2026-12-31.** Granskaren fick 917 frågor utan facit och lagtexten, och 914 svar stämde med facit.
- **Ett facit var fel och är rättat.** I NJA 2025 s. 326 dömde HD:s majoritet för grovt barnfridsbrott. Frågan byggde på den skiljaktiga meningen och låg under brott av normalgraden. Den ligger nu under grovt barnfridsbrott med rätt utgång, och källbladet är rättat.
- **Två egna exempel är omskrivna** eftersom de kunde läsas som ett annat brott: ett om olaga tvång (kunde vara olaga frihetsberövande) och ett om tagande av olovlig väg (kunde vara hemfridsbrott).
- **Ett hundratal frågetexter är förtydligade** efter granskarens anmärkningar: uppsåt och misstankegrad står uttryckligen, omständigheter som kunde tala för grovt brott är borttagna eller nedtonade, praxisfrågor anger det som avgjorde målet, och fristående frågor nämner brottet vid namn. Felskrivningen ”avk” är rättad på 46 ställen.

### Lär dig brotten: brottsbalken 3 kap. (brott mot liv och hälsa)
- **94 nya handskrivna frågor för 13 brott**, från mord till arbetsmiljöbrott. 53 är typexempel: 32 ur praxis, 3 ur förarbetena och 18 egna exempel som följer av lagtexten.
- **Läst underlag.** Domstolens egna skäl och domslut är lästa i 51 avgöranden om 3 kap., och 43 av dem åberopas i frågorna. Förarbetena är lästa i original: prop. 2009/10:147 (synnerligen grov misshandel), prop. 2016/17:108 (höjt minimistraff för grov misshandel) och prop. 2025/26:218 (2026 års straffskärpningar). Vad som är läst står i `kallor/blad/brb-3.json`.
- **Färre än sex typexempel där fler inte går att belägga.** Tio av brotten har mellan två och fem typexempel. Skälet står vid varje brott i `ovning-data-26.js` (`farre`). Regeln att gråzoner aldrig är okej går före regeln om sex typexempel.
- **Gränsen mellan misshandel och grov misshandel** beläggs bara med praxis från 2018 och framåt eller med fall som klart träffas av lagtexten, eftersom minimistraffet höjdes 2017 utan att förarbetena säger att gränsen är oförändrad.
- Testet som stoppar brottsnamn i typexemplens frågetext känner nu också igen mord, dråp, vållande, framkallande och arbetsmiljöbrott. Ord inom citattecken ur ett mål räknas inte.
- `scripts/granskning.mjs` kan skapa en granskningsfil för ett kapitel i taget.

## 2.8 – 2026-12-30

### Lär dig brotten: brottsbalken 8 kap. och knivlagen fullt utbyggda
- **186 handskrivna frågor, varav 112 typexempel.** Varje brott har minst sex typexempel, så att ett nytt pass kan ge nya exempel. Undantaget är grovt brott mot knivlagen, som har ett: bara NJA 2020 s. 778 visar säkert var gränsen går med dagens straffskala.
- **Källmärkning.** Under förklaringen står om typexemplet kommer ur praxis, ur förarbetena eller är ett eget exempel som följer av lagtexten. 44 kommer ur praxis, 27 ur förarbetena och 41 är egna.
- **Handlingar i stället för brottsnamn.** Frågetexterna beskriver vad personen gjorde, hämtat ur domarnas gärningsbeskrivningar. Ett test stoppar brottsnamn och deras verbformer i typexemplens frågetext.
- **Läst underlag.** Domstolens egna skäl är lästa i 95 avgöranden om 8 kap. och i knivlagens avgöranden. Förarbetena är lästa i original (bland annat prop. 2016/17:131, 2020/21:52, 2021/22:192 och 2025/26:218). Vad som är läst står i `kallor/blad/`. Ett test kräver att varje åberopat avgörande är antecknat som läst.

### Rättat
- **NJA 2026 s. 117 III (fickkniven i säkerhetskontrollen).** Förklaringen i 2.6 och 2.7 sa att HD frikände för att fallet var ringa. HD:s skäl var att en så liten fickkniv inte omfattas av förbudet. Utgången var rätt återgiven, skälet var fel.

### Oberoende granskning
- Frågorna gavs utan facit till ChatGPT, som svarade på alla 187 och flaggade oklarheter. 183 svar stämde med facit.
- **Ett facit var fel och frågan är struken:** NJA 1994 s. 732 (bankrånen). HD:s majoritet dömde för rån av normalgraden, och frågan återgav de skiljaktigas bedömning.
- **Ett eget exempel är struket:** borgenären som tar gäldenärens cykel som säkerhet. Det går inte att belägga som självtäkt med NJA 1991 s. 117.
- **Två avvikelser där facit står kvar:** RH 1999:116 (rån, hovrättens majoritet) och NJA 1986 s. 663 (ringa stöld). Frågorna säger nu att det är domstolens bedömning som efterfrågas.
- Ett tjugotal frågetexter har fått de uppgifter granskaren saknade, till exempel att lånetiden har gått ut eller att våldet användes för att komma åt egendomen.
- `scripts/granskning.mjs` skapar granskningsfilen och rättar svarsfilen.

## 2.7 – 2026-12-30

### Lär dig brotten: funktioner inför utbyggnaden
- **Läs in dig.** Efter valet visas de valda brottskorten i kort form: lagtext, rekvisit, straffskala och närliggande brott. Starta övning finns hela tiden i nederkanten.
- **Minst två typexempel per brott i varje pass.** Passet byggs per brott och längden väljs som Kort (tre frågor per brott), Normal (sex) eller Allt. Nästa pass tar de typexempel som inte har visats.
- **Repetition över tid.** En fråga som gick bra kommer tillbaka efter 1, 3, 7, 16 och 35 dagar. Frågor som senast blev fel kommer alltid först.
- **Avmarkera alla och Markera alla** i varje öppnad lag och i varje öppnat kapitel.
- **Fast överkant i passet.** Raden med kryss, förlopp och ljud låg i den rullande ytan och saknade marginal mot telefonens statusfält. Den ligger nu utanför den rullande ytan, under statusfältet, med egen bakgrund. Högtalaren är en ritad ikon.
- **Frågor om tvångsmedel.** Två frågor per brott skapas ur brottskortets straffskala och appens tvångsmedelslista (RB 23–28 kap.): vilken åtgärd som är utesluten redan av straffskalan, och vilken som inte hindras av den. 30 frågor för de 16 brotten. Frågorna prövar bara straffskalans gräns, och förklaringen säger att övriga villkor prövas för sig. Gränserna i RB 23:8, 23:8 a, 23:9 a, 27:3, 28:1, 28:2 a, 28:3, 28:11, 28:12 och 28:12 a är lästa mot lagtexten hos riksdagen 2026-12-30.

### Källregister
- `kallor/register-brb.json` och `kallor/register-rb.json` listar per paragraf alla rättsfall, JO-beslut och propositioner som lagen.nu knyter till paragrafen: 2 185 rättsfall för brottsbalken, varav 235 för 8 kap., och 448 JO-beslut för RB 23–28 kap. Registret byggs av `scripts/kallregister.py` och säger vad som finns att läsa, inte vad som är läst. Det redovisas i källblad per kapitel.

### Inte gjort
- Sex typexempel per brott, omskrivning av frågetexter som nämner brottets namn, fler kapitel, knappen Öva tvångsmedel och frågor ur JO-beslut. De kommer kapitel för kapitel enligt planen.
- Överkanten är inte provad på en iPhone.

## 2.6 – 2026-12-30

### Nytt: Lär dig brotten (pilot)
- **Knappen Lär dig brotten** sitter till höger om rubriken Viktigast i fliken Lagar.
- **Välj** hela lagar, hela kapitel eller enskilda brott. Rutan väljer allt under en rad, namnet öppnar raden. Valet sparas på enheten.
- **Piloten omfattar brottsbalken 8 kap. och knivlagen:** 16 brott och 130 frågor. 102 är handskrivna och 28 om straffskalan skapas ur brottskortens egna uppgifter, så att de inte kan avvika från kortet.
- **Frågetyper:** typexempel (hitta rätt brott), gränsdragning mellan närliggande brott, straffskala, vem som kan dömas, åtalsregler och förstadier. Lätta frågor kommer först.
- **Varje svarsalternativ har en egen förklaring.** Efter svaret visas förklaringen till det valda alternativet och till det rätta, med källa. Övriga förklaringar visas med ett tryck.
- **Urvalet** tar först frågor som senast blev fel, sedan nya frågor, och fördelar frågorna jämnt mellan de valda brotten. Efter passet går det att öva på de missade frågorna.
- **Ljud och animationer** vid rätt och fel svar är flyttade från Swechan och Japanskan. Ljudet kan stängas av i passet.
- **Flagga frågan** sparar frågan i en lista som kan kopieras från väljaren.

### Så är frågorna kontrollerade
- Rätt svar följer av lagtexten (hämtad från riksdagen 2026-12-30), av förarbeten eller av ett avgörande. Varje felaktigt alternativ faller på ett namngivet rekvisit.
- 24 avgöranden anges som källa där de används, bland annat NJA 2025 s. 1024 (1 500 kr), NJA 2024 s. 12, NJA 2025 s. 187, NJA 2008 s. 900, NJA 2024 s. 542, NJA 2007 s. 345, NJA 2023 s. 1052 och NJA 2026 s. 117. Domskälen är lästa hos lagen.nu, som återger Domstolsverkets text. För NJA 1984 s. 315, NJA 2005 s. 523, NJA 2009 s. 559 och NJA 2019 s. 951 är bara referatrubriken eller återgivningen i ett senare avgörande läst.
- Frågorna är skrivna av en AI och inte granskade av en jurist.
- Vid gradindelade brott frågar typexemplen efter utgångspunkten, eftersom en samlad bedömning alltid görs.
- Frågorna är låsta mot kortens lagtext och straffskala (`scripts/ovning26_hash.mjs --check`). Ändras lagtexten på ett kort faller testet tills frågorna har granskats på nytt.

### Inte gjort
- Frågor för övriga lagar och kapitel. Brott med lite praxis har färre än 15 frågor, till exempel de grova graderna av tillgrepp av fortskaffningsmedel, egenmäktigt förfarande och olovlig energiavledning.
- Lagändringarna som träder i kraft den 1 januari 2027 är fortfarande inte inlagda. Ingen av dem rör brottsbalken 8 kap. eller knivlagen.

## 2.5 – 2026-12-30

### Ny flik: Lagar
- **Alla 1 112 brott ordnade efter de 320 lagar och förordningar de finns i.** Fliken ligger bredvid Sök i bottenmenyn.
- **Kapitelvy** för de tio författningar där straffbestämmelserna finns i flera kapitel, till exempel brottsbalken, ordningslagen och socialtjänstlagen. Övriga går direkt till rubriceringarna, i paragrafordning. Har författningen bara ett brott öppnas kortet direkt.
- **Viktigast** överst, därefter alla författningar från A till Ö med bokstavsregister. ”Lagen om” räknas inte i sorteringen.
- **Sök** på lagens namn, förkortning, SFS-nummer, kapitel eller brott. Träffarna visas lag för lag. I lagar med kapitelvy går det att söka inom lagen. Lagtexten genomsöks inte.
- **Filter** på samma områden som på startsidan.
- Tillbaka från ett brott leder till samma ställe i listan.

### Kontroller
- `scripts/v25_test.mjs` prövar att varje brott finns i precis en författning, i rätt kapitel och under rätt SFS-nummer. `scripts/v25_ui_test.mjs` prövar fliken i iPhone-bredd.
- Lagnamn och kapitelrubriker byggs ur Lagboken med `scripts/build_lagar_25.mjs`.

### Rättelser från faktagranskningen av 2.4
- **Åtalsregler som saknades:** brott mot Konungen eller konungahuset (BrB 18:8) och mot främmande makt (BrB 19:16) kräver regeringens förordnande, oriktigt ursprungsintyg kräver Tullverkets medgivande, och upphovsrättslagen 57 a § åtalas bara om det är motiverat från allmän synpunkt. Aggressionsbrott utomlands och ringa fall enligt utlänningslagen 20:1 a visar nu sitt åtalsvillkor.
- **Vållande till kroppsskada eller sjukdom:** åtal kräver både angivelse och allmänt intresse. Kretsen närstående i angivelsereglerna är utskriven enligt lagen.
- **Förstadier:** försök och förberedelse till brott mot fiskeföreskrifter är straffbara. Förberedelse och stämpling visar ”högst 2 år” i stället för ”under 2 år” när fullbordat brott kan ge mer än två men mindre än sex år, och alla förberedelse- och stämplingskort visas på samma sätt (BrB 23:2).
- **Folkbokföringsbrott** följer lydelsen från den 1 december 2026. Nytt kort: främjande av oriktig folkbokföring (42 a §).
- **Barnfridsbrott, ringa brott:** exemplet med ringa skadegörelse är utbytt, eftersom det brottet inte räknas upp i BrB 4:3.
- **Preskription:** oskuldsingrepp räknas inte längre till brotten där tiden löper från 18-årsdagen (BrB 35:6 gäller bara könsstympning).
- **Femton grader och brott som saknade kort**, till exempel våldtäkt som är mindre grovt brott, ringa barnpornografibrott, mordbrand som är mindre allvarligt brott och uppror vid ringa fara. Där lagen inte anger vad som avgör graden står källan efter varje grund: proposition med sida, rättsfall eller Åklagarmyndighetens vägledning. Där ingen ledning har hittats står det.
- **Brott mot Konungen och mot främmande makt** visar båda nivåerna i straffskalan.
- **Mindre rättelser:** fyndförseelse hänvisar till olovligt förfogande, närliggande brott beskriver våldsamt motstånd, våld eller hot mot tjänsteman och köp av sexuell handling enligt gällande lag, undantag för ringa fall är tillagda på tre kort, Estonialagens undantag och vapenförordningens krets är rättade, och trasig avstavning i lagtexten på sexton kort är lagad.
- **Ung misstänkt:** frågan om försvarare visar riktlinjens förbehåll för trimmat fordon, narkotika för eget bruk och lånad legitimation.

### Inte ändrat
- Lagändringarna som träder i kraft den 1 januari 2027 (avsnitt 1.5 i granskningen) och källorna för fördjupningstexter som bygger på föreläsningsanteckningar (D2) ingår inte. Sökningen (D3) är oförändrad.

## 2.4 – 2026-12-21

### Ung misstänkt är omgjort från grunden
- **Exakt besked för läget.** Verktyget frågar tills det vet vilket läge du står i och visar sedan bara det som gäller där. Det som redan är gjort står inte kvar under Gör nu.
- **Ett tryck per fråga.** Varje fråga besvaras med ja eller nej eller med en av högst fyra knappar. Inget ska skrivas, och varje fråga ryms på skärmen utan att bläddra, även på en liten iPhone.
- **Ingen onödig fråga.** En fråga ställs bara om svaret kan ändra resultatet. Exempel: leder åklagaren redan för att brottet inte är av enkel beskaffenhet ställs ingen fråga om närstående, hatbrottsmotiv eller kontaktförbud. En 16-åring som är gripen för rån får mellan 9 och 13 frågor.
- **Nya frågor:** om gripandet är anmält till åklagaren och vad åklagaren har beslutat, om vårdnadshavaren och socialnämnden är underrättade och om det finns skäl att vänta, om det finns oro för att den unge far illa, var du står med förhöret, om försvarare är begärd och med, om socialtjänsten kan vara med, och för barn under 15 år om undersökningsledaren har medgett förhöret, om juridiskt biträde har begärts, om det finns något annat skäl att utreda brottet och vilket tvångsmedel det gäller.
- **FU-ledning och åklagarkontakt ingår.** Verktyget räknar ut vem som leder och när åklagaren ska kontaktas med samma regler som menyn FU-ledning och åklagarkontakt. Menyn ligger kvar oförändrad för vuxna misstänkta. Är den gripne under 18 år finns där en knapp som öppnar Ung misstänkt.
- **Under 15 år:** samma regler om ledning gäller för en utredning enligt 31 § LuL som för en förundersökning, utom att en målsägande under 15 år inte gör att åklagaren tar över (ÅFS 2005:9 1 §).

### Ny resultatvy
- **Översikten** visar läget som en mening, tre besked (hur brottet utreds, vem som leder och var åklagarkontakten står), Gör nu i ordning, det som inte får göras och knappar för arbetsmomenten.
- **En sida per arbetsmoment:** åklagaren, underrättelser, försvarare eller juridiskt biträde, förhöret, gripandet eller kvarhållandet, utredningen, tvångsmedel och avslut. Bara de moment som är aktuella visas.
- Varje regel är en rad som fälls ut med förklaring och lagrum. Tidsgränser står överst på sidan för det moment de hör till.
- **Mina svar** visar alla svar. Ett tryck på ett svar ändrar just det, och övriga svar ligger kvar.
- Verktyget öppnas som en hel vy i stället för i bottenrutan.

### Kontroller
- `scripts/v24_test.mjs` prövar för alla brottsprofiler att varje fråga som ställs kan ändra resultatet, att svar som inte efterfrågas inte påverkar resultatet och att ledningen är densamma som i FU-ledningsverktyget. För rån prövas alla 13 312 möjliga lägen.
- Webbläsartestet mäter att varje fråga ryms på en skärm som är 375 gånger 667 punkter.

### Inte ändrat
- Reglernas text och lagrum är desamma som i 2.3.1. Några regler är delade i två där de förut täckte två lägen.
- Verktyget anger vad som krävs, till exempel synnerliga skäl, men avgör inte om kravet är uppfyllt.

## 2.3.1 – 2026-12-16

### Ung misstänkt: fler frågor och snävare svar
- Verktyget ställer nu fyra till sex frågor i stället för två eller tre, och checklistan tar bara med det som gäller i läget:
  - **Läget just nu:** gripen, medtagen eller hämtad till förhör, eller på fri fot. Gripen ger anmälan till åklagare, arrest och anhållande. Medtagen ger tidsgränsen för förhör och överlämnandet till en vuxen.
  - **Ska förhör hållas nu?** Reglerna för själva förhöret visas bara då.
  - **15–17 år: har den unge erkänt?** Uppmaningen att rätta till skadan och frågan om medling visas bara då.
  - **Under 15 år: har socialnämnden begärt utredning?** Frågas bara när brottet inte är så allvarligt att en utredning ska inledas automatiskt.
  - **Under 15 år: behöver tvångsmedel användas?** Avsnittet om tvångsmedel visas bara då.
- **Under 14 år tas gripande inte upp.** Frågan gäller i stället om barnet är medtaget eller hämtat till förhör, och checklistan nämner inte gripande.

## 2.3 – 2026-12-16

### Ny meny: Ung misstänkt (under 18 år)
- Menyn ligger under Brott begånget utomlands. Två eller tre frågor ger en checklista över vad polisen ska göra, får göra och inte får göra när den misstänkte är ung.
- **Frågorna:** hur gammal den unge var vid brottet, och om den unge är gripen eller medtagen till förhör. För 14-åringar frågas också om brottet begicks den 10 september 2026 eller senare.
- **Brottet styr resten.** Brottskortet avgör om brottet kan ge fängelse och om minimistraffet är fängelse i ett eller fyra år. Det styr bland annat om socialnämnden ska underrättas, om en utredning mot ett barn under 15 år ska inledas och om en 14-åring kan dömas.
- **Checklistan** är indelad i avsnitt: ledning och tempo, underrättelser, förhör och försvarare, frihetsberövande, tvångsmedel och avslut. Varje rad är märkt SKA, FÅR, FÅR INTE eller GRÄNS och har lagrum som går att öppna.
- **15–17 år:** underrättelse till vårdnadshavare och socialnämnd, försvarare vid förhör, sexveckorsfristen, arrest bara om det är absolut nödvändigt, kvarhållande i högst sex timmar för överlämnande till en vuxen.
- **Under 15 år:** när en utredning ska eller får inledas, tretimmarsgränsen för förhör, förbudet mot arrest och förvar, vilka tvångsmedel som får användas och vad som ska skickas till socialnämnden.
- **14 år:** kan dömas för brott med minimistraff på fängelse i fyra år eller mer. Då gäller reglerna för den som har fyllt 15 år.
- Under **Mer** på raderna finns det som Åklagarmyndighetens riktlinjer lägger till, till exempel att en frihetsberövad ung person inte får höras i sak utan försvarare, vilka brott som normalt inte kräver försvarare och när åklagaren avstår från att anhålla.

### Underlag
- Checklistan bygger på lagen om unga lagöverträdare, förundersökningskungörelsen och rättegångsbalken samt Riksåklagarens riktlinjer RåR 2006:3, de rättsliga vägledningarna RäV 2022:19 och RäV 2026:8 och ställningstagandet RåRS 2026:1.
- Sammanställningen finns i `docs/underlag/lul-sammanstallning.md`.

## 2.2.1 – 2026-11-15

### Brott begånget utomlands är omgjort från grunden
- **Verktyget utgår från brottet.** Det som brottet självt avgör frågas inte längre. Vid våldtäkt mot barn och andra sexualbrott mot barn frågar verktyget inte om målsägandens ålder, och det frågar aldrig vilket slags brott det är.
- **Undantagen i BrB 2:5 följer av brottet.** Kravet på att gärningen ska vara ett brott också i det andra landet faller bort automatiskt för brott med minimistraff på fängelse i fyra år eller mer, människohandel, äktenskapstvång, barnäktenskapsbrott, hedersförtryck, penningförfalskning, könsstympning, sanktionsbrott, brott mot frysningsbeslut, olovlig befattning med kemiska vapen och minor samt sexualbrott mot barn. För våldtäkt, sexuellt övergrepp och koppleri frågar verktyget om den som utsattes var under 18 år.
- **Inga onödiga frågor.** En fråga ställs bara om svaret kan ändra resultatet. Det räknas ut maskinellt för varje brott och varje svar. Vanliga fall tar fyra till sex frågor: vid våldtäkt mot barn med svensk gärningsperson och svensk målsägande räcker fyra.
- **Tydligare frågor.** Frågorna är kortare och gäller en sak i taget, till exempel ”Begicks brottet i Sverige?” och ”Är gärningen ett brott även i landet där den begicks?”. Stödtexten under frågan säger hur du ska svara. Förklaringen börjar med varför frågan ställs.
- Frågan om brottet riktade sig mot svenska staten ställs bara för brottstyper där det kan vara så, till exempel brott mot rikets säkerhet och brott mot tjänsteman.
- Terroristbrott, kapning, sjö- och luftfartssabotage och flygplatssabotage känns igen på brottet och får prövas i Sverige utan frågor om anknytning.

## 2.2 – 2026-11-14

### Hänvisningar i lagtexten går att öppna
- När lagtexten hänvisar till en annan paragraf i samma lag går hänvisningen nu att trycka på, på samma sätt som i brottsbalken. Exempel: **Främjande av olovligt spel** hänvisar till ”spel som avses i 1 §”, och ett tryck visar spellagen 19 kap. 1 §.
- De hänvisade paragraferna följer med offline: 733 paragrafer till, sammanlagt 2 361 i speciallagarna.
- Uppräkningar som ”37 eller 40 §” och ”19, 20, 21, 22 eller 23 §” länkas paragraf för paragraf.
- Hänvisningar till **andra lagar** går också att öppna, till exempel ”8 § narkotikastrafflagen (1968:64)” eller ”29 kap. 1 § miljöbalken”. Paragrafen hämtas då direkt från Sveriges riksdag när du trycker, vilket kräver internet. Sådana länkar är streckade.
- Samma sak gäller paragrafer i den egna lagen som inte finns lagrade i appen, och hänvisningar inne i en paragraf som du redan har öppnat.
- En hänvisning till en annan lag (till exempel ”23 kap. 3 § rättegångsbalken”) länkas inte längre av misstag till den egna lagen. I uppräkningar som ”3 kap. 14 §, 16 § och 18 §” gäller kapitlet hela uppräkningen.

### Ny meny: Brott begånget utomlands
- Menyn ligger under FU-ledning och åklagarkontakt och ställer en fråga i taget, på samma sätt som verktyget för FU-ledning.
- Svaret visar:
  - om svensk domstol är behörig och på vilken grund (BrB 2:1 och 2:3),
  - om gärningen också måste vara straffbar där den begicks (dubbel straffbarhet, BrB 2:5),
  - om åtal kräver åtalsförordnande och vem som beslutar (BrB 2:2, 2:7 och 2:8),
  - brottets vanliga åtalsregel.
- Verktyget känner av brottet: det frågar inte om dubbel straffbarhet när minimistraffet är fängelse i fyra år eller mer eller när brottet är undantaget, och det frågar om målsägandens ålder vid de sexualbrott där det har betydelse.
- Lagar med egna regler om domsrätt utomlands, till exempel fiskelagen och miljöbalken, får en upplysning om det.
- Varje fråga och varje del av svaret har knappen **Förklaring**, som i verktyget för FU-ledning. Den förklarar vad frågan betyder, ger exempel och anger lagrummet.

## 2.1 – 2026-11-14

### Nya brott
- 437 nya brottskort. Katalogen har nu 1 096 brott och täcker alla gällande lagar och förordningar som har dagsböter eller fängelse i straffskalan, enligt inventeringen av Svensk författningssamling den 13 november 2026. Exempel:
  - **Ekonomi och finans:** insiderbrott, marknadsmanipulation, obehörigt röjande av insiderinformation, subventionsbrott, olovlig finansiell verksamhet, sanktionsbrott, brott mot frysningsbeslut, meddelandeförbuden i finansmarknadslagarna, aktiebolagslagens straffbestämmelser (bland annat målvaktsförbudet).
  - **Skatt och tull:** olovlig förflyttning och befattning med punktskattepliktiga varor, märkt olja, tullförseelse.
  - **Immaterialrätt:** patentbrott, mönsterskyddsbrott, företagsnamnsbrott, kretsmönsterbrott, växtförädlarrättsbrott, avkodningsutrustning.
  - **Säkerhet och försvar:** klusterammunition, krigsmateriel, produkter med dubbla användningsområden, kärnteknisk verksamhet, strålskydd, förfogande- och ransoneringslagarna, skyddsrum, skydd för geografisk information.
  - **Yttrandefrihet och sekretess:** tryckfrihetsförordningen och yttrandefrihetsgrundlagen (efterforskning och repressalier, tystnadsplikt, spridning av beslagtagen skrift), offentlighets- och sekretesslagen, meddelarskydd.
  - **Sjöfart, luftfart och väg:** förorening från fartyg, barlastvatten, fartygssäkerhet, sjöfartsskydd, hamnskydd, sjömanslagen (bland annat myteri), nationella järnvägssystem, väglagen, luftfartsförordningen, trafikförordningen 14:1, fordonsförordningen.
  - **Miljö, livsmedel och djur:** utsläpp av växthusgaser, livsmedelslagen, foderlagen, växtskyddslagen, epizootilagen, zoonoslagen, skogsvårdslagen, rennäringslagen.
  - **Vård och socialt:** steriliseringslagen, transplantationslagen, begravningslagen, socialtjänstlagen, biobankslagen, sprutor och kanyler.
  - **Arbetsliv:** arbetsmiljölagen 8 kap., arbetstidslagen och arbetstidslagarna för transportsektorn.
  - **Brottsbalken:** straffskärpning vid brott mot Konungen (18:2) och mot främmande makts representation (19:11) samt oaktsam medverkan till spioneri med flera brott (19:15).
- Alla nya kort har förstadiekort, FU-ledning, preskription och typexempel.

### Rättningar efter andra läsningen
- Rekvisiten på alla 393 äldre kort är lästa en andra gång mot gällande lagtext. 38 fel i sak är rättade, bland annat:
  - **Olaga förföljelse:** oaktsam uppmaning till självmord saknades i uppräkningen.
  - **Bidragsbrott och vårdslöst bidragsbrott:** frivillig rättelse och ansvarsfrihet vid mindre allvarlig gärning saknades.
  - **Grov urkundsförfalskning:** exemplet ”en sedel” är borttaget (det är penningförfalskning).
  - **Brott mot tystnadsplikt:** ringa gärning är fri från ansvar bara vid oaktsamhet.
  - **Kontakt för att träffa ett barn i sexuellt syfte:** undantaget gäller bara de mindre allvarliga brotten.
  - **Utpressning:** hot om åtal eller angivelse är olaga tvång bara om tvånget är otillbörligt.
  - **Landsförräderi och landsskadlig vårdslöshet:** ansvarsfriheten i BrB 22:4 saknades.
  - **Osann och ovarsam utsaga inför nordisk eller internationell domstol:** kravet på motsvarande svensk ed och ansvarsfriheten i BrB 15:4 saknades.
  - Åtta felaktiga styckehänvisningar, till exempel grovt ocker (BrB 9:5 tredje stycket).

### Preskription
- Brott med villkorad straffskala (till exempel upplopp, myteri, högförräderi, arbetsmiljöbrott och brukande av det förfalskade) visar nu preskriptionstiden för varje gren. Välj gren och datum för att se om brottet är preskriberat. Därmed har alla brott preskriptionsmenyn.

### Kommande lagändringar
- Raden visas nu också på korten för ellagen (upphör 2027-01-01), etikprövningslagen och lagen om idéburna organisationer (ny lydelse 2027-07-01).
- Lagbevakningen omfattar alla 316 författningar med kort.

### Kontroller
- Åklagarmyndighetens föreskrifter om ledning av förundersökning (ÅFS 2005:9) är kontrollerade på nytt mot aklagare.se. Senaste ändringen är fortfarande ÅFS 2019:2, så verktyget för FU-ledning bygger på gällande version.

## 2.0 – 2026-11-14

### Nya brott
- 98 nya brottskort, främst ur specialstraffrätten. Katalogen har nu 659 brott. Exempel:
  - **Förbud och övervakning:** överträdelse av vistelseförbud, europeisk skyddsorder, tillträdesförbud till butik, hundförbud.
  - **Frihetsberövade och utlänningar:** fängelselagen, lagen om särskild kontroll av vissa utlänningar, LVU, olovlig vistelse och arbete utan arbetstillstånd.
  - **Trafik och fordon:** järnvägssäkerhetslagen, olovlig trafikskola, färdskrivarmanipulation, vattenskoter, biluthyrning, radarvarnare, terrängkörning, otillåten taxitrafik, yrkesförarkompetens.
  - **Droger och farliga ämnen:** lustgas, tobaksfria nikotinprodukter, olovlig läkemedelshandel, sprängämnesprekursorer.
  - **Ordning och säkerhetsbransch:** bevakningsföretag, ordningsvakter, larminstallation, handel med begagnade varor, dyrkverktyg, kampsportsmatcher, eldningsförbud, offentlig plats enligt ordningslagen.
  - **Natur och kultur:** olovligt fiske, fornminnesbrott, metallsökare, Estonialagen, förseelse mot områdesskydd.
  - **Vård och kropp:** illegal abort, omskärelse, estetiska ingrepp, kvacksalveri, handel med biologiskt material.
  - **Bostad och ekonomi:** svarthandel med hyresrätter, otillåten andrahandsuthyrning, vårdslöst biträde, bulvanlagen.
  - **Brottsbalken och rättegångsbalken:** underlåtenhet att avslöja eller förhindra brott (BrB 23:6) och brott mot yppandeförbud (RB 9:6).

### Förstadier
- Alla brott har nu kort för försök, förberedelse och stämpling. Ett kort är antingen **straffbart** eller säger uttryckligen **ej straffbart**, så att det går att kontrollera att till exempel försök till ringa stöld inte är brottsligt.
- Straffbara förstadier har menyn **FU-ledning och åklagarkontakt**. Förstadiet följer det fullbordade brottet: är det fullbordade brottet åklagarlett är försöket också det, och försök till stöld är polislett under normala omständigheter.

### Preskription
- Ny meny **Preskription** under FU-ledning och åklagarkontakt. Den visar preskriptionstiden och den absoluta preskriptionstiden enligt BrB 35 kap. i den lydelse som gäller från den 1 april 2025.
- Ange **datum för brottet** för att se om brottet är preskriberat, vilken dag som är den sista och hur många dagar som återstår.
- Menyn tar hänsyn till brott som aldrig preskriberas, till att tiden räknas från målsägandens 18-årsdag vid vissa brott mot barn, till övergångsregeln för äldre brott och till särreglerna för skattebrott och bokföringsbrott.

### Närliggande brott
- Ny meny **Närliggande brott** under Preskription. Den visar andra grader av samma brott och brott som ofta förväxlas, med en rad om vad som skiljer dem, till exempel stöld, egenmäktigt förfarande, olovligt förfogande och förskingring.

### Kommande lagändringar
- Kort som berörs av en beslutad lagändring visar en rad med datum och vad som ändras.
- Lagbevakningen omfattar nu alla lagar som har kort i katalogen.

### Borttaget och förenklat
- Menyerna **Lydelse och gärningstidpunkt** och **Straffskala och beslutsvillkor** är borttagna. Under lagtexten står när lydelsen kontrollerades.
- Straffskalor, lagrum och kategorier skrivs på samma sätt på alla kort. Kategorierna är färre och tydligare.

### Sökning
- Fler vardagsord ger träff, till exempel snatteri, svartkontrakt, svarttaxi och fillers.
- Exakt lagrum och träff i början av ett ord rangordnas högst.

### Rättningar
- Fel och otydligheter från genomgången av hela materialet är rättade, bland annat uppsåtskravet vid fyndförseelse, skuldformen på kort där lagen inte anger någon och en felaktig straffskala.

## 1.9.1 – 2026-11-04

### Brottslistan
- Kortlistan på startsidan och i sökningen ryms åter i skärmbredden. Långa lagrum på de nya korten gjorde listan för bred, så att straffskalan hamnade utanför skärmen.
- De nya korten visar korta lagrum i listan, i samma stil som övriga kort, till exempel **BrB 15:11 st. 3 jfr st. 2**.

### Tydligare formuleringar
- Ett tjugotal rekvisitrader är omformulerade så att andra meningen inte kommer plötsligt, till exempel:
  - **Grovt vapenbrott:** ”Vapnet har varit av särskilt farlig beskaffenhet, till exempel ett enhandsvapen (som en pistol) som är kraftfullt eller har en särskilt farlig konstruktion eller utformning.”
  - **Uppsåtskrav:** ”När det gäller barnets ålder räcker oaktsamhet” i stället för ”Till barnets ålder räcker oaktsamhet”.
  - **Häleriförseelse:** alternativen är nu en punktlista.
- Arbetsmiljöbrott anger att framkallande av fara kräver uppsåt eller grov oaktsamhet.

## 1.9.0 – 2026-11-04

### Rekvisit
- Rekvisitmenyn är omgjord. Under rubriken **Rekvisit** finns bara en lista. Extramenyerna (till exempel Förklara rekvisiten, Ansvarsbegränsningar och Brottsgrad och kvalifikationsgrunder) är borttagna.
- Varje rad har en typ med egen färg och etikett:
  - Gärning, Objekt, Följd, Uppsåt, Krets och Plats
  - **Inte brott om** visas i en egen streckad ruta
- Alternativ visas som **Minst ett av**. Brott med flera gärningsformer får flikar. Rader som gäller alla former visas ovanför eller under flikarna.
- Grova, ringa och mindre grova brott visar grundbrottet som en utfällbar rad och därefter bara det som skiljer graden. Det står om omständigheterna är lagens egna eller exempel på vad som brukar vägas in.
- Förstadier (försök, förberedelse och stämpling) får rekvisit enligt BrB 23 kap., och det fullbordade brottet visas som grundbrott.
- Alla 393 brott har nya rekvisit som är skrivna direkt mot lagtexten. Hänvisningar som ”brott som anges i lagtexten” är ersatta av vad lagen faktiskt säger. Definitioner (till exempel narkotika, skjutvapen, urkund, betalningsverktyg och allmän plats) är understrukna. Tryck på dem för att se lagtexten.
- Varje brott har ett typexempel, och ibland en vanlig variant som inte är självklar.
- Frivillig rättelse enligt smugglingslagen 15 § visas nu som ”Inte brott om”.

### Rubricering som på domen
- Grader som saknar egen brottsbeteckning skrivs som på domen, till exempel **Misshandel, ringa brott** och **Olovlig körning, grovt brott**.
- För vissa specialstraffrättsliga brott står gärningsformen inom parentes, till exempel **Narkotikabrott (innehav)**.
- Den gamla titeln finns kvar som sökord.

### Tvångsmedel
- Nytt: **hämtning till förhör** (RB 23:7) och **kvarhållande av försändelse** (RB 27:9).
- **Fingeravtryck, foto, video, röst- och handstilsprov** följer RB 28:14–14 b i lydelsen från SFS 2025:128.
- Kroppsvisitation och kroppsbesiktning visar tidsgränserna för kvarhållande i RB 28:13 a.

### 168 nya brottskort
- **BrB och RB:**
  - grov och ringa hets mot folkgrupp, vårdslös försäkran, brukande av osann urkund samt grova grader av osann försäkran och osant intygande
  - brott mot fotoförbud i rättssal (RB 9:5 a) och övriga brott i RB 8:10 och 9:1–3
- **Narkotika och vapen:**
  - vårdslöshet med narkotika och olovlig befattning med narkotikaprekursorer
  - vapenlagens övriga brott i 18 kap. 3–9 §§
- **Prioritet 1:**
  - kontaktförbud, tillträdesförbud, maskering och ordningslagen
  - alkohollagen, dopning, hälsofarliga varor och könsstympning
  - jakt, djurskydd och miljöbalken
  - sjölagen, luftfartslagen och tunnelbana
  - skyddslagen, utlänningslagen och folkbokföring
- **Prioritet 2:**
  - spellagen, tobakslagen, upphovsrätt, varumärken och företagshemligheter
  - näringsförbud, yrkes- och taxitrafik, farligt gods och totalförsvarsplikt
  - terroristbrottslagen och lagen om internationella brott
- Varje kort har ordagrann lagtext offline, straffskala, åtalsregel och klassning i FU-ledningsverktyget enligt bilagan till ÅFS 2005:9.
- Åtal för upphovsrätts- och varumärkesbrott kräver att åtal är motiverat från allmän synpunkt. Miljöbrott visar åtalsvillkoret vid miljösanktionsavgift.

## 1.8.4 – 2026-11-04

### FU-ledning och åklagarkontakt
- När förundersökningen är polisledd och någon är gripen förklarar resultatet varför: gripandet gör inte förundersökningen åklagarledd. Gripandet anmäls till åklagaren, som beslutar om anhållande. Anhåller åklagaren tar åklagaren över ledningen (RB 24:8, ÅFS 8 § 4).
- Är den gripne eller kan vara under 18 år framgår också att förundersökningen kan vara polisledd, men att undersökningsledaren ska vara särskilt förordnad för unga (LUL 2 §).

## 1.8.3 – 2026-11-03

### FU-ledning och åklagarkontakt
- Den otydliga notisen "Uppstår senare någon av omständigheterna i ÅFS 6–8 §§ …" är ersatt av rutan **Åklagaren tar över ledningen om**. Rutan listar bara det som kan inträffa för brottet och situationen, till exempel:
  - någon blir skäligen misstänkt
  - åklagaren anhåller den gripne
  - kontaktförbud söks
  - andra tvångsmedel behövs
- Alla förklaringar (ⓘ) är omskrivna med egna ord:
  - De börjar med vad regeln betyder i praktiken.
  - Rubrikerna **Det kan bli aktuellt om**, **Tecken som kan tala för det** och **Exempel** följs av konkreta punkter.
  - **Internationellt samarbete** förklarar när det blir aktuellt för polisen, till exempel när den misstänkte lämnat Sverige eller bevis finns utomlands, och att utländskt medborgarskap inte räcker.
- Förordningar, föreskrifter och riktlinjer anges med fullständiga namn i stället för förkortningar.

## 1.8.2 – 2026-11-03

### FU-ledning och åklagarkontakt
- Menyraden **FU-ledning och åklagarkontakt** öppnar verktyget direkt. Den beskrivande texten och Starta-knappen är borttagna.
- **ⓘ Förklaring** finns vid frågor som kräver juridisk bedömning, till exempel skäligen misstänkt, närstående, hatbrottsmotiv, kontaktförbud, psykisk status, tvångsmedel, ålder och försvarare. Förklaringen citerar lagtext eller ÅFS och anger källan.
- Frågan om svårbedömda eller ovanliga omständigheter visas som en punktlista med en ⓘ-knapp efter varje punkt:
  - internationellt samarbete
  - domstolsåtgärd
  - bevistalan
  - företagsbot
  - förundersökningsbegränsning
  - svårbedömt brott
  - flera brott eller misstänkta när den misstänkte är under 18 år
- Förklaringen till domstolsåtgärd anger att målsägandebiträde och offentlig försvarare inte i sig gör att åklagaren tar över.
- Tvångsmedelsfrågan visar som punktlista de tvångsmedel polisen får använda. När någon är gripen står också **gripandet och ett eventuellt anhållande** med.
- Upplysningen om 14-åringar är borttagen.

### Brottskortet
- **Rättslig kontroll** är minimerad till en liten textlänk ovanför versionsraden.

## 1.8.1 – 2026-11-03

### FU-ledning och åklagarkontakt
- Verktyget är nu en **egen meny** direkt under Tvångsmedel – översikt.
- Flervalslistan är borttagen. Varje omständighet är en egen **ja/nej-fråga**. En fråga ställs bara när svaret kan ändra resultatet, och frågorna slutar så fort svaret är klart.
  - Exempel: grov misshandel, gripen → två frågor.
- Ny fråga om den misstänkte är **anställd inom polisen, polisstudent, åklagare eller domare**. Den ställs alltid när någon är misstänkt, eftersom den ger ett eget resultat:
  - Lämna ärendet omedelbart till Avdelningen för särskilda utredningar (SU).
  - Håll inte förhöret själv. Förhöret hålls av åklagare eller polisman vid SU (förordning 2014:1106).
  - Undantagen för vissa trafikbrott och för bötesbrott utan samband med anställningen ingår.
- ÅFS 7 och 8 §§ (till exempel tvångsmedel, barn som ska höras, svårbedömt brott) prövas nu även när ingen är misstänkt.
- Ett nytt test kontrollerar för hela katalogen att varje fråga kan ändra svaret.

## 1.8 – 2026-11-03

### Nytt verktyg: FU-ledning och åklagarkontakt
- Under **Tvångsmedel – översikt** i brottskortet finns knappen **FU-ledning och åklagarkontakt**. Verktyget ger två konkreta svar för brottet:
  1. **Förundersökningsledare:** åklagarledd, polisledd eller polisledd tills vidare (när ingen ännu är skäligen misstänkt).
  2. **Åklagarkontakt:** före förhöret, efter förhöret, snarast, genast eller ingen kontakt nu.
- Frågorna kommer en i taget och bara när de kan ändra svaret. Högst fem frågor. Exempel:
  - Grov misshandel, gripen: ett tryck.
  - Snatteri, gripen vuxen: fyra frågor.
- Resultatet visar skälet, en checklista inför kontakten (lottning, MR/BR, verkställda beslut) och källorna med länkar.
- Alla 393 grundbrott är klassade mot bilagan till ÅFS 2005:9 som enkla, enkla med villkor (till exempel "inte genom brand" eller "i samband med trafikolycka") eller inte enkla.
- Bygger på RB 23:3 och 24:8, ÅFS 2005:9 (oförändrad sedan 2019 enligt regelförteckningen 2026-09-30), överenskommelsen om åklagarkontakt (Polisens PM 2018:5), RåR 2017:3, RåR 2006:3, LUL 2 och 24 §§, FUK 2 §, förordning 2014:1106 och BrB 1:6.
- Förstadier (försök, förberedelse, stämpling) ingår inte ännu.

## 1.7.3 – 2026-11-03

### Enklare brottskort
- Brottskortet visar nu bara huvudfunktionerna: straffskala, häktning, åtalsregel, **Lagtext**, **Rekvisit** och **Tvångsmedel – översikt**. "Rättslig kontroll" ligger kvar längst ner.
- Borttagna avsnitt:
  - Gärningsvarianter
  - Kvalifikationsgrunder – fördjupning
  - Anteckningar – fördjupning
  - Praxis och tolkningar
  - Försök och andra stadier
  - Alternativa rubriceringar
  - Jämför rubriceringar
  - Utredningsuppslag och beviskällor
  - Relaterade brott
  - Rättskällor och källtyper
- Förstadiekorten finns kvar. De nås via sökningen, till exempel "försök till stöld".

## 1.7.2 – 2026-11-02

### Åtalsregler
- **Ny ordning i rutan:** "Mer" ligger direkt under det korta beskedet, och lagtextknappen ligger sist i "Mer", under all annan information.
- **Tydligare regler med villkor:** brott som normalt har allmänt åtal men en särskild angivelseregel säger nu det först, till exempel "Allmänt åtal – angivelseregel vid närstående" med beskedet *"Brottet hör under allmänt åtal. Är gärningsmannen närstående till målsäganden gäller en särskild angivelseregel: fråga om angivelse."* Detsamma gäller allmän plats (ofredande), vissa hot (olaga tvång), tystnadsplikt och förberedelse med tekniskt hjälpmedel.
- **Inga dubbla negationer**, till exempel "Inget åtal, utom om …" och "Inte vid grov grad – där är det …". Ett test underkänner nu meningar med två negationer.

## 1.7.1 – 2026-11-02

### Åtalsregler
- **Två färger:** grönt betyder allmänt åtal, gult betyder att det finns en angivelseregel eller att brottet hör under enskilt åtal.
- **Kort besked:** statusraden och rubriken säger samma sak, till exempel "Fråga om angivelse", "Angivelse vid närstående", "Angivelse krävs" eller "Enskilt åtal". Vid tryck visas en mening om vad som gäller.
- **Fördjupning under "Mer":** bara det en polis behöver på plats, alltså när angivelse behövs, hur den tas upp (*"Vill du att brottet ska åtalas?"*) och vad som gäller om målsäganden säger nej. Texter om domsrätt, riksåklagaren och liknande är borttagna.
- **Länk till lagrummet:** knappen "Lagtext: BrB 4:11" (osv.) öppnar paragrafen där regeln står, ordagrant och offline, med länk vidare till riksdagen.
- Särskilda villkor som bara åklagaren prövar och som inte kräver angivelse visas gröna med en kort notis, till exempel mutbrott, skattebrott och frivillig vapeninlämning.
- Förstadier med villkor följer huvudbrottets regel.

### Lagtext
- Den automatiska lagsynken skriver nu sin maskinimport till `data/provisions-draft.js`, som appen inte laddar. Den verifierade `data/provisions-generated.js` kan därför inte längre skrivas över automatiskt. Synken fortsätter att bevaka lagändringar i `data/source-status.json`.

### Kvar att kontrollera
- Formuleringen "Muntligt räcker – skriv in det i anmälan" bör stämmas av mot polisens rutin för angivelse.

## 1.7 – 2026-10-26

Bygger på granskningen i [docs/V17-PLAN.md](docs/V17-PLAN.md). Föregående version finns oförändrad i grenen `backup/v1.6.2` (commit `4eae461`).

### Juridiska rättelser
- **Häktning för förstadier (J1).** Försök, förberedelse och stämpling prövas nu mot det fullbordade brottets verifierade straffskala. Försök döms högst som fullbordat brott (BrB 23:1). Förberedelse och stämpling döms under det fullbordade brottets högsta straff, och över två år bara om det fullbordade brottet kan ge sex år eller mer (BrB 23:2). Därmed visar till exempel försök till stöld, rån, våldtäkt och grov misshandel att RB 24:1 kan vara tillämplig. Tidigare stod det "Endast särskild grund (RB 24:2)" på 413 sådana kort.
- **Ej verifierat är inte ett nej.** En straffskala som inte kan verifieras visas som grått "Straffskala ej verifierad – kontrollera". Den visas aldrig som rött ✕ eller som "Endast särskild grund". Det gäller i häktningsvyn och i tvångsmedelslistan.
- **Presumtionen kräver huvudregeln.** Häktningspresumtion (RB 24:1 andra stycket) visas aldrig samtidigt som en röd huvudregel.
- **Privilegierad straffskala (J3).** För våldtäkt, människorov, människohandel, mordbrand och allmänfarlig ödeläggelse står det nu "Häktningspresumtion – ej vid mindre grovt fall", med den lindrigare skalan angiven.
- **Tvångsmedel för förstadier (J2).** Åtgärder utan straffskalegräns visas alltid som "Ingen allmän straffskalegräns", till exempel beslag, medtagande till förhör från brottsplatsen och bevarandeföreläggande. Gränserna "fängelse kan följa" och "ett år eller mer" prövas via det fullbordade brottet. Fyraårsgränsen i RB 23:8 andra stycket, 23:8 a och 28:2 a gäller försök men inte förberedelse eller stämpling.
- **Dataintrång (J4).** Försök och förberedelse anger att de bara är straffbara om gärningen inte hade varit ringa vid fullbordan (BrB 4:10).
- **Utpressning (J5).** Försökskorten anger entydigt att frivilligt tillbakaträdande (BrB 23:3) inte ger ansvarsfrihet (BrB 9:11).
- **Förstadiernas straffskaletext (J6).** Texten genereras från samma gränser som detaljvyn. Formuleringar som "lägre än 3 år och högst 2 år" och "böter" där böter är uteslutet är borta.
- **Trafik (J7).** Söknamn som inte är lagens brottsbeteckning är märkta "Beskrivande sökbenämning". Åtalsregeln hänvisar till RB 20:3. Texten till TBL 5 § är markerad som utdrag tills ordalydelsen har kontrollerats.
- **Vållande till annans död (J9).** Kortet anger att ringa brott ger böter.
- **RB 24:2 (J8).** Kortet påminner om att proportionalitet alltid ska beaktas.

### Nytt
- I häktningsvyn finns nu kort för **anhållande (RB 24:6)**, **gripande av polisman (RB 24:7 första stycket)** och **envarsgripande (RB 24:7 andra stycket)**. Envarsgripande kräver att fängelse kan följa på brottet, utom när personen är efterlyst.
- Tvångsmedelslistan har en tredje markering, ⓘ (ej verifierat), och kapitlens räknare visar antalet ⓘ separat.

### Snabbstart
- **Sökvyn visas direkt.** Startvyn ligger förrenderad i `index.html` och målas upp omedelbart. Ett litet sökindex (`search-index-17.js`) gör att man kan söka och trycka på ett brott redan medan appen laddar. Brottskortet öppnas så snart laddningen är klar.
- Appens cirka 180 moduler körs i oförändrad ordning, men först efter att vyn har visats (`type="bk-defer"`, startladdare i `<head>`).
- Mätt med 4× processorstrypning: första vy efter cirka 0,3 s, mot cirka 5 s tidigare.
- Den tyngsta modulen (`base-coercion-review-15.js`) gick från cirka 320 ms till under 20 ms, eftersom källkontrollen nu görs en gång per lagrum i stället för en gång per brott och lagrum. Resultatet är detsamma.
- **Viktigt vid ändringar:** efter varje ändring av data eller gränssnitt måste du köra `node scripts/build_shell_17.mjs` (kräver Playwright). Testet `shell17_fresh_test.mjs` stoppar publiceringen om startvyn eller sökindexet är inaktuellt.

### Teknik
- Ny modul `v17-legal-screen.js` med samlad screening (`window.BK_SCREEN17`). `window.BK_CUSTODY162.assess` finns kvar för bakåtkompatibilitet.
- Versionsnumret anges på ett ställe (`window.BK_RELEASE`). Ny cache: `brottskatalog-v17-20261026`.
- Länken till rättegångsbalken är rättad: `…sfs-1942-740framtagen/` har ändrats till `…sfs-1942-740/`.
- Nya tester: `scripts/v17_screen_test.mjs` (utan webbläsare) och `scripts/v17_catalog_test.mjs` (iPhone-vy, hela katalogen). `custody_162_test.mjs` är ersatt eftersom det krävde det felaktiga beteendet.

### Kontroll mot officiell källa (data.riksdagen.se, 2026-10-26)
- **Brottsbalken (t.o.m. SFS 2026:1656) och rättegångsbalken (t.o.m. SFS 2026:1657):** 621 av 632 lagtexter som är lagrade i appen är ordagrant identiska med den officiella lydelsen, inklusive parallella framtida lydelser. De 11 avvikande var fel i den maskinimporterade offline-lagtexten:
  - 6 påhittade paragrafnycklar, till exempel "BrB 23:12" som innehöll BrB 9:12, och "BrB 4:24" som egentligen var en hänvisning till 24 § lagen om kontaktförbud
  - 5 påföljdsparagrafer (BrB 26:3, 26:7, 28:21, 38:8 och 38:9) där fel text var lagrad

  Alla 11 tas bort från offline-texten i `statute-corrections-17.js`. Ingen av dem används av något brottskort. SFS 2026:1656 finns bara i dokumenthuvudet och ändrar ingen paragraf som appen använder.
- **Specialstraffrätt:** de lagrade texterna ur narkotikastrafflagen (2024:797), vapenlagen 18 kap. (2026:1596), knivlagen (2026:413), trafikbrottslagen (2024:715) och smugglingslagen 20 § (2026:1321) är identiska med officiell lydelse.
- `verifiedVersion` är ifylld i `data/law-sources.json` och `data/source-status.json`. Kontrollen gäller lagtexten, inte juridiska slutsatser.
- **TBL 5 §:** appens text är ordagrant korrekt. Lagen har ingen egen brottsbeteckning för smitning, så både "Smitning från trafikolycksplats" och "Grov smitning från trafikolycksplats" är nu märkta som beskrivande sökbenämningar. Lagtexten är återställd som fullständig.
- **RB 24:8:** gripandekortet följer nu officiell lydelse. Den gripne förhörs så snart som möjligt, åklagaren underrättas skyndsamt och beslutar sedan om anhållande, och polisen får häva gripandet om skäl uppenbart saknas.
- **Häktningsregler:** texten i RB 24:1 (Lag 2026:1319) och de lindrigare straffskalorna i BrB 4:1, 4:1 a, 6:1, 13:1 och 13:3 är bekräftade.

- **Automatisk omimport på `main` (220dc59, 2026-10-26):** sammanslagen, men **den nya lagtextfilen används inte i 1.7**. Den nya importen har fullständigare text på vissa ställen, till exempel BrB 4:3, men ändrar format och nycklar så att 38 av appens källkontroller underkänner den. På `main` stoppade den redan publiceringskontrollerna. 1.7 behåller därför den verifierade importen från 2026-10-19 med rättelserna ovan. Endast tidsstämplarna i `data/source-status.json` är övertagna. Att anpassa källkontrollerna till den nya importen är en uppgift för 1.7.1.
- Vakten i `brb-source-repairs-15.js` bortser nu från blanksteg och radbrytningar, så att en omformaterad import inte i onödan stoppar reparationerna av BrB 4:3, 6:6, 6:10 a och 6:12.

### Kvar att kontrollera
- Referensen NJA 2025 s. 1024 (1 500 kr) i ordlistan. Rättsfall publiceras inte hos riksdagen.
- Tolkningsfrågorna: hur presumtionen tillämpas vid mindre grova fall, och om bötesförbudet i RB 24:1 fjärde stycket påverkar 24:2. Bör stämmas av med åklagare eller doktrin.
- Om webblänkarna till www.riksdagen.se fungerar. Den adressen är fortfarande blockerad i granskningsmiljön.

## 1.6.2 – 2026-10-22
Granskade häktningsgrunder enligt RB 24:1–3, inklusive utredningshäktning som bara är möjlig via 24:2.

## 1.6.1 – 2026-10-22
Menyerna återställs per brott, och åtalsreglerna är förtydligade.

## 1.6 – 2026-10-22
Kompakt visning och sex trafikbrott.

Äldre historik finns i [README.md](README.md).
