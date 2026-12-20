# TC Elservice – essens

Skärmdumpar (före): `.redesign/before/` – 6 sidor × 320, 390, 768, 1366, 1920 och 2560 px.
Mappen är lokalt exkluderad från git.

## Detta ÄR TC Elservice (behålls)

| | |
|---|---|
| **Logga** | Ordmärket "TC ELSERVICE" med cyanfärgat **E**. Svart version (`logo.png`) och vit version (`logo_white.png`). |
| **Färger** | Nästan svart `#1B1B1B` (text, footer). Krämvit bakgrund `#FDFBF5`. Cyan som accent, samma som E:et i loggan (`#22D3EE` i temat, `cyan-500 #06B6D4` i koden). Mörk petrol (`cyan-950`/`cyan-900`) på sekundära knappar. |
| **Typsnitt** | DM Sans: rundad, vänlig och modern geometrisk sans. Rubrikerna i medium vikt. |
| **Bilder** | Riktiga jobbfoton: Ton vid elskåpet, firmabilen med logga, laddbox, Plejd-appen och elcentraler. Plus några stockbilder (hero med handskar, miniräknare, mobil). |
| **Tonläge** | Lokalt, personligt och rakt: "vi har lösningen!", "Varmt välkomna", "Ton". Ett litet företag med stora ambitioner. Du-tilltal. |
| **Struktur** | Hem → Våra tjänster (6 undersidor) → Om oss → Rotavdrag (kalkylator) → Offertförfrågan (formulär). Sektionerna växlar mellan text och bild, och en mörk footer avslutar. |
| **Det kunderna använder** | 1. **Offertförfrågan** (formulär, förval av tjänst via `?s=`). 2. **Telefon** `+46 70-606 96 68` och **e-post** (bara i footern). 3. **Adress** med länk till Google Maps i footern. Ingen inbäddad karta. 4. **ROT-kalkylatorn**. 5. Instagram. |
| **SEO** | Titelmall `%s \| TC Elservice`, OG/Twitter per sida, sitemap och robots, `lang="sv"`. URL:erna rörs inte. |

## Daterat eller rörigt (och varför)

**Fungerar inte för alla**
- **Utan JavaScript är sajten tom:** header, hero-text och tjänstekort ligger kvar på `opacity: 0` (se `before/nojs-home-390.png`).
- Varje sektion tonas in med en fördröjning på 0,25 s × sektionens index, så den sista visas först efter ungefär 2 s. Animationen ignorerar `prefers-reduced-motion`.
- Krämbakgrunden sätts av JS efter laddning. Sidan blinkar därför först vit och sedan krämfärgad.
- Vit text på cyan (headerknappen när man har scrollat) har kontrasten cirka 2,4:1, vilket underkänns.
- Formuläret skickas bara via JS. Fältens `<label>` saknar koppling till fälten, eftersom `id` saknas.
- Fokusmarkeringar saknas eller är bortplockade. Hamburgerknappen saknar namn. Scrollbaren är dold.

**Visuellt brus**
- Fyra knappstilar (svart, petrol, cyan och textlänk med pil) utan tydlig logik.
- Grå linjer mellan varje sektion, och varje sektion har samma vikt. Inget tydligt huvudspår.
- Tjänsterna visas **två gånger** på startsidan: först som karusell, sedan som rutnät. Namnen skiljer sig också åt ("Elinstallationer" och "El- & styrinstallation").
- Tjänstekortens höjd är fast (300 px), vilket lämnar mycket tomrum. Karusellen på mobil visar ett halvt kort och prickar.
- Rubriker med `tracking-wide` och brödtext med `tracking-wider` och `leading-loose` gör texten luftig men svårläst. Rubrikhierarkin hoppar (h2 före h1, h5/h6 i footern).
- Telefonnumret syns bara i footern, trots att det är det viktigaste kontaktsättet för en elektriker.
- Hero-bilden på 2560 px blir enorm, och texten svävar mitt i bilden.

**Tungt**
- Bilderna är PNG på 200–400 KB, alla med `priority` och `quality={100}`. Allt laddas direkt.
- Karusellbiblioteket Splide laddas bara för fyra kort.

## SEO-fel jag hittade (rör inte utan ditt ok)
- `metadataBase` pekar på **dev**.tc-elservice.se. OG-bilder och OG-URL:er hamnar alltså på dev-domänen.
- Rotavdrag har `og:url` satt till `/om-oss`.
- Undersidorna saknar `<h1>`: hero-rubriken är en `h2` och texten under är en `p`.

## Förslag på inriktning (efter ditt ok)
Samma logga, färger, typsnitt, texter och bilder. Cyan används bara som accent: länkar, fokus, en enda primärknapp och E:et i loggan. En knappstil, ett avståndssystem och färre avdelare. Karusellen tas bort (ett rutnät räcker). Telefonnumret synligt i headern. Allt syns utan JS. Bilderna konverteras till AVIF/WebP i rätt storlek. Formuläret får en no-JS-fallback mot samma API.

Ordning: 1) grund (tokens, typografi, knappar, fokus, no-JS) → 2) header och hero → 3) tjänster → 4) text- och bildsektioner → 5) formulär → 6) ROT → 7) footer → 8) bilder och Lighthouse.
