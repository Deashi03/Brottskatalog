# Oberoende granskning av juridiska övningsfrågor ({{NAMN}})

Du är oberoende granskare av {{ANTAL}} flervalsfrågor i svensk straffrätt och straffprocessrätt. Frågorna ska användas av en blivande polis för att lära sig skilja brott åt och för att lära sig reglerna om tvångsmedel. Ett felaktigt facit skulle lära ut fel juridik, och därför behövs din granskning. Du får frågorna utan facit och utan förklaringar. Den som har skrivit frågorna jämför sedan dina svar med sitt facit.

## Din uppgift

Granskningen har två delar. **Del 1:** gör tre saker för var och en av de {{ANTAL}} frågorna:

1. **Svara.** Välj det alternativ (A, B, C eller D) som är rätt enligt gällande svensk rätt den 1 januari 2027. Frågor som är märkta `"flerval": true` har sex till åtta alternativ (A–H), och där är minst två alternativ rätt: ange då alla rätta bokstäver. Har frågan fältet `"brott"` gäller den det brottet, och användaren ser namnet ovanför frågan. Utgå från lagtexten nedan. Den är aktuell och gäller före det du minns, eftersom flera bestämmelser har ändrats de senaste åren (bland annat straffskalor). Du får använda det du vet om förarbeten och rättspraxis, och du får slå upp källor om du kan.
2. **Granska.** Säg ifrån om frågan inte har exakt ett rätt svar (eller, i en flervalsfråga, om det är oklart vilka alternativ som är rätt). Det gäller om två alternativ går att försvara, om frågetexten saknar en uppgift som behövs för att avgöra saken, om frågan ligger i en gråzon där kunniga jurister kunde komma till olika slutsatser, eller om inget alternativ är rätt.
3. **Leta efter skenrekvisit.** Se förklaringen nedan.

**Del 2:** när alla frågor är besvarade går du igenom listan *Frågor per brott* sist i filen och letar efter skenrekvisit som återkommer i flera frågor om samma brott. Redovisa dem i fältet `monster`.

## Vad är ett skenrekvisit?

Ett *skenrekvisit* är en omständighet som en fråga eller en grupp av frågor framhäver så att läsaren tror att den är avgörande, fast den inte är ett rekvisit för brottet. Exempel: om alla typexempel på förtal slutar med att uppgiften visar sig vara osann lär sig läsaren att förtal kräver att uppgiften är osann. Det är fel. Även en sann uppgift kan vara förtal. Andra exempel är att alla rån i frågorna sker med vapen, eller att alla offer för ett visst brott är kvinnor.

- I **Del 1** anger du i fältet `skenrekvisit` om just den frågan framhäver en omständighet som kan missförstås så. Skriv kort vilken. Annars tom sträng.
- I **Del 2** anger du mönster: samma omständighet återkommer i de flesta frågor där du själv har svarat att det är brottet, utan att någon fråga visar motsatsen.
- Ett medvetet villospår är tillåtet. En fråga får alltså innehålla en omständighet som saknar betydelse, så länge den inte återkommer som ett mönster och inte gör frågan otydlig. Skriv inte upp sådana.
- Omständigheter som faktiskt är rekvisit eller som lagen säger ska beaktas är inte skenrekvisit.

## Regler

- Svara på alla frågor, även när du är osäker. Välj då det bästa alternativet och markera osäkerheten.
- Var sträng. Det är bättre att du flaggar en fråga i onödan än att en tveksam fråga slinker igenom.
- Gissa inte vad frågeskrivaren "nog menar". Bedöm det som faktiskt står.
- När en fråga gäller ett gradindelat brott (ringa, normalgrad, grovt) avses utgångspunkten för bedömningen utifrån de omständigheter som anges.
- Många frågor bygger på ett rättsfall eller ett beslut av Justitieombudsmannen (JO), men frågan ska gå att besvara utan att man har läst avgörandet. Flagga frågan som `otydlig` om frågetexten inte ger de uppgifter som behövs. Känner du igen avgörandet anger du det i fältet `kanner_till_avgorandet`.
- Säg också ifrån i `kommentar` om det rätta svaret går att räkna ut bara av hur alternativen är formulerade, till exempel för att det är mycket längre eller mer nyanserat än de andra, eller om ett felaktigt alternativ är orimligt.
- Försök inte räkna ut facit ur hur alternativen är formulerade. Svara efter juridiken.
- Arbeta igenom frågorna i omgångar om högst 100 och bygg svarsfilen steg för steg. Sluta inte förrän alla frågor är besvarade, och korta inte ner granskningen mot slutet.
- Hoppa inte över frågor och sammanfatta inte. Svarsfilen ska innehålla exakt {{ANTAL}} poster, en per fråga, med samma id som i frågelistan.

## Svarsfil

Skapa en nedladdningsbar fil med namnet `{{NAMN}}-svar.json`. Kan du inte skapa filer ska du i stället skriva hela JSON-innehållet i ett enda kodblock. Skriv ingen annan text i filen. Formatet är exakt detta:

```json
{
 "granskning": "{{NAMN}}",
 "granskare": "modellens namn och version",
 "antal_svar": {{ANTAL}},
 "allmant": "Kort text om mönster du har sett, till exempel återkommande otydligheter. Tom sträng om inget.",
 "svar": [
  {
   "id": "F001",
   "svar": "B",
   "sakerhet": 3,
   "flera_forsvarbara": [],
   "otydlig": false,
   "gra_zon": false,
   "inget_ratt": false,
   "skenrekvisit": "",
   "kanner_till_avgorandet": "ej_aktuellt",
   "kommentar": ""
  }
 ],
 "monster": [
  {"brott": "Förtal", "omstandighet": "Uppgiften är osann i alla exempel", "fragor": ["F012", "F340"], "forslag": "Låt minst ett exempel handla om en sann uppgift."}
 ]
}
```

Fälten betyder:

- `svar`: en bokstav, A, B, C eller D. I en flervalsfråga alla rätta bokstäver i en följd, till exempel `"ACF"`.
- `sakerhet`: 3 = säker, 2 = ganska säker, 1 = osäker.
- `flera_forsvarbara`: bokstäverna för andra alternativ som också går att försvara som rätt. Tom lista om inget.
- `otydlig`: `true` om frågetexten saknar något som behövs eller går att läsa på flera sätt.
- `gra_zon`: `true` om rätt svar kräver en bedömning där utgången inte är given av lagtext, förarbeten eller klar praxis.
- `inget_ratt`: `true` om du anser att inget alternativ är rätt.
- `skenrekvisit`: kort text om den omständighet som framhävs, annars tom sträng.
- `kanner_till_avgorandet`: `"ja"` om du känner igen ett rättsfall eller JO-beslut bakom frågan, annars `"ej_aktuellt"`.
- `kommentar`: en eller två meningar med skälet varje gång `sakerhet` är 1 eller 2 eller något av fälten ovan är ifyllt. Ange lagrum eller rättsfall om du kan. Annars tom sträng.

- `monster`: resultatet av Del 2. Raden i mallen är bara ett exempel. Tom lista om du inte hittar något.

Kontrollera innan du lämnar ifrån dig filen att den är giltig JSON, att den har {{ANTAL}} poster och att varje id från F001 till F{{ANTAL}} finns med en gång.

## Lagtext

```text
{{LAGTEXT}}
```

## Frågor

```json
{{FRAGOR}}
```

## Frågor per brott (till Del 2)

Listan visar för varje brott de situationsfrågor där brottet är ett av alternativen. Att ett brott står med betyder inte att det är rätt svar.

```text
{{GRUPPER}}
```
