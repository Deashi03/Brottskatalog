# Oberoende granskning av juridiska övningsfrågor ({{NAMN}})

Du är oberoende granskare av {{ANTAL}} flervalsfrågor i svensk straffrätt. Frågorna ska användas av en blivande polis för att lära sig känna igen brott och skilja dem åt. Ett felaktigt facit skulle lära ut fel juridik, och därför behövs din granskning. Du får frågorna utan facit. Den som har skrivit frågorna jämför sedan dina svar med sitt facit.

Filen är indelad i {{AVSNITT}} avsnitt, ett per lag (brottsbalken ett per kapitel). Varje avsnitt börjar med den lagtext som frågorna bygger på och fortsätter med frågorna. Läs lagtexten, besvara avsnittets frågor och gå sedan vidare till nästa.

## Din uppgift

1. **Svara på varje fråga.** Välj det alternativ som är rätt enligt gällande svensk rätt den 2 januari 2027. Frågor märkta `[FLERA RÄTT]` har minst två rätta alternativ. Ange då alla rätta bokstäver. Frågor märkta `[Brott: …]` gäller det brottet, och användaren ser namnet ovanför frågan. Utgå från lagtexten i filen. Den är aktuell och gäller före det du minns. Du får använda det du vet om förarbeten och praxis, och du får slå upp källor.
2. **Anmärk på fel och brister.** Skriv en anmärkning när:
   - två alternativ går att försvara, eller inget alternativ är rätt (`flera` eller `inget`)
   - frågetexten saknar en uppgift som behövs för att avgöra saken, till exempel uppsåt eller att ett föreläggande eller en föreskrift fanns (`otydlig`)
   - svaret ligger i en gråzon där kunniga jurister kunde komma till olika slutsatser (`grazon`)
   - situationen beskriver verkligheten fel, till exempel en myndighet, ett tillstånd eller en rutin som inte finns (`sakfel`)
   - det rätta svaret går att gissa enbart på hur alternativen är formulerade (`avslojar`)
   - du valde ett svar men är osäker (`osaker`)
3. **Leta efter skenrekvisit.** Ett skenrekvisit är en omständighet som frågorna om ett brott framhäver så att läsaren tror att den krävs, fast den inte är ett rekvisit. Om alla exempel på förtal slutar med att uppgiften är osann lär sig läsaren att förtal kräver en osann uppgift, och det är fel. Titta efter varje avsnitt om samma ovidkommande omständighet finns i alla frågor där du själv har svarat att det är ett visst brott. Redovisa sådana mönster i `monster`. En enstaka ovidkommande omständighet är tillåten och ska inte tas upp.

## Regler

- Svara på alla frågor, även när du är osäker. Svara efter juridiken och försök inte räkna ut facit ur formuleringarna.
- Läs och bedöm frågorna själv. Använd kod bara för att läsa filen i delar, spara svaren och kontrollera antalet. Låt aldrig ett skript, nyckelord eller mönster välja svar.
- Var sträng, men anmärk bara på sådant som bör ändras. Gissa inte vad frågeskrivaren "nog menar".
- Att ett alternativ är ett brott i en annan lag är avsiktligt. Lagtexten till sådana brott finns i det brottets eget avsnitt eller i avsnittet *Övrig lagtext* sist i filen.
- Granskningen är klar först när alla {{ANTAL}} frågor har fått ett svar, från {{FORSTA}} till {{SISTA}}. Arbeta avsnitt för avsnitt, högst 50 frågor åt gången, och spara svaren i svarsfilen efter varje omgång. Korta inte ner granskningen mot slutet. Måste du göra uppehåll, spara det du har och säg vilken fråga du har kommit till. När jag skriver "fortsätt" går du vidare därifrån i samma svarsfil.

## Svarsfil

Skapa en nedladdningsbar fil med namnet `{{NAMN}}-svar.json`. Formatet är exakt detta:

```json
{
 "granskning": "{{NAMN}}",
 "granskare": "modellens namn och version",
 "allmant": "Kort om mönster du har sett. Tom sträng om inget.",
 "svar": {
  "{{FORSTA}}": "B"
 },
 "anmarkningar": [
  {"id": "{{FORSTA}}", "typ": "otydlig", "andra_svar": "E", "kommentar": "Skälet i en eller två meningar, med lagrum.", "forslag": "Ny lydelse eller det som bör läggas till."}
 ],
 "monster": [
  {"brott": "Förtal", "omstandighet": "Uppgiften är osann i alla exempel", "fragor": ["F0012", "F0340"], "forslag": "Låt minst ett exempel handla om en sann uppgift."}
 ]
}
```

- `svar` ska innehålla exakt {{ANTAL}} poster, {{FORSTA}} till {{SISTA}}. En bokstav, eller alla rätta bokstäver i en följd när frågan är märkt `[FLERA RÄTT]`.
- `anmarkningar` innehåller bara frågor med en anmärkning. `typ` är något av `flera`, `inget`, `otydlig`, `grazon`, `sakfel`, `avslojar` och `osaker`. `andra_svar` är andra försvarbara bokstäver, annars tom sträng.
- Raderna i mallen är bara exempel. Kontrollera innan du lämnar filen att den är giltig JSON och att varje id finns med en gång.

{{INNEHALL}}
