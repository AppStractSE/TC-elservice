# TC Elservice – essensen

**Behåll känslan av en lokal elektriker som går att nå.** Ortsnamnen i första vyn, bilderna av Ton vid elskåpet och loggan på firmabilen gör mer för igenkänningen än de återkommande tjänstekorten.

![Startsidan på mobil, laptop och stor skärm](.redesign/nulage/oversikt.png)

## Underlag

[Publicerade sajten](https://tc-elservice.se/) granskad 20 december 2026. Den lokala grenen `redesign-2026` innehåller redan en annan design. Förebilderna visar den publicerade versionen.

[66 helsidesbilder](.redesign/nulage/) från 11 sidor i Edge vid 320, 390, 768, 1366, 1920 och 2560 px. Bilderna ligger lokalt utanför Git. [Alla sidor på mobil](.redesign/nulage/mobil.png) · [Mobil](.redesign/nulage/hem-390.png) · [Laptop](.redesign/nulage/hem-1366.png) · [Stor skärm](.redesign/nulage/hem-2560.png)

## Det som ska kännas igen

| Del | Behåll |
| --- | --- |
| Logga | TC ELSERVICE i versaler med cyanblått E. Vit variant över mörka foton och svart på ljus bakgrund. |
| Färger | Krämvit grund #FDFBF5, nästan svart #1B1B1B i text och sidfot, cyan #22D3EE och #06B6D4 som accent samt mörk petrol på knappar. |
| Typografi | DM Sans med mjuka former och medeltunga rubriker. |
| Bilder | Handskarna och mätproberna i första vyn, Ton, firmabilen, elcentralerna, laddboxen, belysningen och appen. Bevara samtliga original och motiv. |
| Ton | Direkt du-tilltal, ett personligt vi och tydlig förankring i Örebro och Lindesberg. Behåll kundens formuleringar. |
| Struktur | Bild med meny och offertväg, tjänstekort, om företaget, smarta hem, tjänsteöversikt, laddbox, ROT och mörk sidfot. Menyn når även alla sex tjänstesidor direkt. |

## Det besökaren kan göra

- [Hitta en tjänst](https://tc-elservice.se/vara-tjanster) och gå vidare till [offertformuläret](https://tc-elservice.se/offertforfragan). Bevara förvalet via `?s=`, exempelvis `?s=laddbox`, samt namn, e-post, telefon, tjänst och meddelande.
- Ringa +46 70-606 96 68, mejla info@tc-elservice.se, öppna Menuettvägen 2 i Lindesberg i Google Maps eller gå till Instagram via sidfoten.
- [Beräkna ROT](https://tc-elservice.se/rotavdrag) med antal personer, arbetskostnad och materialkostnad och gå vidare till offert.

Ingen separat tidsbokning hittades. Underlaget visar tillgängliga funktioner. Besöksstatistik saknas och ingen offert skickades.

## Det som skymmer innehållet

- **Första vyn.** Vid 390 px följs en lång rubrik och två staplade knappar av ett avklippt tjänstekort. Vid 2560 px dominerar fotot och texten blir liten i förhållande till ytan.
- **Upprepning.** Fyra tjänster i karusellen återkommer längre ned i ett rutnät. Samma tjänst heter både ”Elinstallationer” och ”El- & styrinstallation”. Dubbla presentationer gör sidan längre och sambandet otydligt.
- **Kontakt.** Offert, kontakt och tjänster konkurrerar i första vyn. Telefonen finns först längst ned. Svart, petrol och cyan växlar mellan knappar för liknande handlingar.
- **Läsning.** Breda bokstavsmellanrum, återkommande linjer och stora tomrum ger korta länkar och längre stycken ungefär samma visuella vikt.
- **Tillgänglighet.** [Utan JavaScript](.redesign/nulage/utan-js.png) saknas meny, rubrik och knappar i första mobilvyn. Offertfältens synliga etiketter saknar programmatisk koppling. På startsidan kommer H2 före H1 och flera undersidor saknar H1.

## Gränser och nästa steg

Bevara logga, palett, texter, bilder, funktioner, länkar, URL:er, titlar och metadata. Befintlig avvikelse att besluta om separat är att `og:url` pekar mot dev.tc-elservice.se och att ROT-sidan där anger `/om-oss`. Inga SEO-ändringar ingår.

Efter godkännande börjar vi med sidhuvudet. Behåll loggan och offertvägen, gör telefonen lätt att hitta och ge menyn tydlig tangentbordsfokus. Visa före och efter bredvid varandra innan nästa sektion. Samla senare tjänsterna utan att tappa någon unik text, bild eller länk.

Kontrollera varje steg i alla sex bredder, med tangentbord, utan JavaScript och med reducerad rörelse. Kontrollera även iPhone-kanter, tryckytor, kontrast, bildformat och horisontell skroll. Målet är 100 i alla fyra Lighthouse-kategorier på mobil och dator. Det här är en nulägesanalys och inga slutresultat har mätts.
