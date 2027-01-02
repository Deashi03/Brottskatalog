# Plan: resten av specialstraffrätten i Lär dig brotten

Grundarbetet är gjort i 3.2 (2027-01-01): 315 författningar med 714 brott som saknade övningsfrågor är kartlagda, indelade i 43 rättsområden och försedda med text och källblad. Kortens lagtext är jämförd med riksdagens. Frågorna till samtliga brott är skrivna i samma version. Källbladens avgöranden är ännu inte lästa.

Förut klara med frågor: knivlagen, narkotikastrafflagen, sjölagen, trafikbrottslagen och vapenlagen.

## Vad som finns

- **Texterna:** `rattsomrade-32.js`. En text per rättsområde, delad av områdets lagar, 350–750 ord. Den visas i inlärningen så snart någon av lagarna har frågor. Vapenförordningen delar vapenlagens text.
- **Källbladen:** `kallor/blad/omr-<område>.json`. Alla avgöranden som lagen.nu knyter till straffbestämmelserna, med läsläge. Lagen.nu saknar uppgifter för vissa nya och små författningar, så noll avgöranden betyder inte att praxis saknas.
- **Lagtexten:** `node scripts/lagtext_kontroll.mjs ÅÅÅÅ-MM-DD` jämför alla kort med den lydelse som gäller den dagen. Resultat för 2027-01-02: 766 av 767 kort stämmer ord för ord. Det sista, TBL 3 § tredje stycket, skiljer sig bara genom kortets egen rubrik ”(tredje stycket)”.
- **Testet:** `scripts/v32_test.mjs`.

## Det som återstår för varje område

1. Läs avgörandena i källbladet i sin helhet och sätt `status: last`. Bara lästa får åberopas.
2. Skriv minst två rekvisitfrågor och 3–10 typexempel per brott, i snitt omkring sex. Ta med ”Inget brott” och andra brott som rätt svar. Inga skenrekvisit.
3. Lås frågorna mot lagtexten (`ovning26_hash.mjs`), höj versionen och kör testerna.
4. Oberoende granskning i en enda fil när allt är skrivet.

## Ändringar som är beslutade men inte i kraft

Kontrollera dem innan frågorna skrivs.

- LSU 8 kap. 1 och 2 §§: nya straffskalor från 2027-03-01.
- Etikprövningslagen 38 § och lagen om registrering av idéburna organisationer 14 §: ändras 2027-07-01.

- Timmerlagen: EU:s timmerförordning 995/2010 upphörde 2026-12-30 och ersätts av avskogningsförordningen 2023/1115. Den gamla gäller till och med 2029-12-31 för virke från tiden före 2023-06-29. Kortet för timmerlagen behöver kontrolleras mot detta innan frågor skrivs.

## Etapper

### Etapp 1: Brott som är vanliga i polisens arbete

| Rättsområde | Lagar | Brott | varav med fängelse | Avgöranden | Lästa |
|---|--:|--:|--:|--:|--:|
| Skatt och folkbokföring (`skatt`) | 2 | 12 | 11 | 101 | 0 |
| Bidrag och välfärdsbrott (`bidrag`) | 6 | 14 | 11 | 9 | 2 |
| Penningtvätt och olovliga finansiella tjänster (`penningtvatt`) | 6 | 12 | 8 | 22 | 1 |
| Smuggling, tull och punktskatt (`smuggling`) | 10 | 36 | 30 | 112 | 0 |
| Dopning och hälsofarliga varor (`dopning`) | 3 | 6 | 6 | 11 | 1 |
| Alkohol, tobak och nikotin (`alkohol`) | 4 | 19 | 17 | 3 | 0 |
| Utlänningar, gräns och utvisning (`utlanning`) | 2 | 22 | 20 | 18 | 0 |
| Kontaktförbud (`kontaktforbud`) | 2 | 6 | 5 | 9 | 3 |
| Allmän ordning och säkerhet (`ordning`) | 9 | 15 | 8 | 8 | 0 |
| Skyddsobjekt, vakter och larm (`bevakning`) | 8 | 13 | 12 | 3 | 0 |
| Brandfarliga och explosiva varor (`explosiva`) | 2 | 8 | 7 | 2 | 0 |
| Skjutvapen och ammunition (`vapen`) | 1 | 1 | 0 | 0 | 0 |
| **Summa** | 55 | 164 | 135 | 298 | 7 |

### Etapp 2: Trafik, natur, arbete och människor

| Rättsområde | Lagar | Brott | varav med fängelse | Avgöranden | Lästa |
|---|--:|--:|--:|--:|--:|
| Väg, fordon och körkort (`vag`) | 16 | 20 | 7 | 2 | 0 |
| Yrkestrafik, taxi och farligt gods (`yrkestrafik`) | 12 | 24 | 13 | 5 | 0 |
| Fartyg, hamnar och besättning (`fartyg`) | 24 | 47 | 24 | 2 | 0 |
| Luftfart, drönare och rymd (`luftfart`) | 5 | 15 | 9 | 4 | 0 |
| Järnväg, tunnelbana och spårväg (`jarnvag`) | 5 | 14 | 12 | 0 | 0 |
| Jakt och fiske (`jakt`) | 4 | 10 | 8 | 21 | 1 |
| Djurskydd och smittsamma djursjukdomar (`djur`) | 12 | 19 | 9 | 1 | 0 |
| Miljö, natur och avfall (`miljo`) | 11 | 38 | 29 | 113 | 0 |
| Havsmiljö och utsläpp från fartyg (`havsmiljo`) | 7 | 16 | 9 | 0 | 0 |
| Arbetsmiljö och arbetstid (`arbete`) | 6 | 9 | 6 | 7 | 0 |
| Könsstympning, oskuldsingrepp och omskärelse (`konsstympning`) | 2 | 5 | 5 | 3 | 0 |
| Socialtjänst, omsorg och adoption (`omsorg`) | 4 | 9 | 1 | 1 | 0 |
| **Summa** | 108 | 226 | 132 | 159 | 1 |

### Etapp 3: Näringsliv, hälsa och förvaltning

| Rättsområde | Lagar | Brott | varav med fängelse | Avgöranden | Lästa |
|---|--:|--:|--:|--:|--:|
| Bolag, konkurs och näringsförbud (`bolag`) | 14 | 24 | 17 | 14 | 0 |
| Finansmarknaden och insiderbrott (`marknad`) | 16 | 33 | 18 | 3 | 0 |
| Upphovsrätt, varumärken och företagshemligheter (`immaterial`) | 14 | 31 | 24 | 51 | 0 |
| Spel om pengar (`spel`) | 1 | 6 | 6 | 0 | 0 |
| Kredit, inkasso, mäklare och handel (`konsument`) | 8 | 10 | 4 | 3 | 0 |
| Hyra, bostadsrätt och mark (`hyra`) | 6 | 10 | 6 | 19 | 0 |
| Tryckfrihet, medier och elektronisk kommunikation (`medier`) | 10 | 29 | 23 | 4 | 0 |
| Sjukvård, forskning och ingrepp på kroppen (`sjukvard`) | 13 | 18 | 14 | 0 | 0 |
| Läkemedel, apotek och kemikalier till narkotika (`lakemedel`) | 5 | 7 | 5 | 1 | 0 |
| Livsmedel, foder och växtskydd (`livsmedel`) | 8 | 19 | 9 | 3 | 0 |
| Fornminnen, vrak och gravfrid (`kultur`) | 4 | 6 | 5 | 2 | 0 |
| Skog, gruvor och renskötsel (`skog`) | 7 | 12 | 5 | 9 | 0 |
| Kärnkraft och strålskydd (`karnkraft`) | 5 | 11 | 7 | 2 | 0 |
| El, gas och ledningar (`energi`) | 8 | 12 | 7 | 0 | 0 |
| Domstol, fängelse, olyckor och statistik (`process`) | 10 | 17 | 7 | 3 | 0 |
| **Summa** | 129 | 245 | 157 | 114 | 0 |

### Etapp 4: Staten, kriget och folkrätten

| Rättsområde | Lagar | Brott | varav med fängelse | Avgöranden | Lästa |
|---|--:|--:|--:|--:|--:|
| Terroristbrott (`terror`) | 1 | 15 | 15 | 2 | 0 |
| Sanktioner, krigsmateriel och exportkontroll (`sanktion`) | 5 | 22 | 20 | 0 | 0 |
| Folkmord, krigsbrott och brott mot mänskligheten (`folkratt`) | 2 | 9 | 9 | 6 | 0 |
| Totalförsvar, skyddsrum och ransonering (`forsvar`) | 15 | 33 | 26 | 3 | 0 |
| **Summa** | 23 | 79 | 70 | 11 | 0 |

