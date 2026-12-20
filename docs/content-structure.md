# Wandelingen bijwerken

Elke wandeling heeft één landingspagina per taal. Voor Wijgmaalbroek zijn dat
`/walks/wijgmaalbroek/` en `/walks/en/wijgmaalbroek/`. Beide pagina’s gebruiken
dezelfde route en dezelfde praktische gegevens.

## Tekst en routegegevens

Open `data/<wandeling>/walk.json`. Onder `content.nl` en `content.en` staan de
intro (`intro`), het volwassenenprofiel (`adults`), het kinderprofiel
(`children`), toegankelijkheid (`accessibility`), schoeisel (`footwear`),
locatie (`arrival`), parkeren (`parking`) en openbaar vervoer (`transit`).
Gebruik `source` voor de gebiedsbron en eventueel `visitSource` voor de officiële
bezoekersinformatie.

De gedeelde velden `distanceKm`, `durationMinutes` en `difficulty` kun je
aanvullen zodra ze gecontroleerd zijn. Moeilijkheid is een geheel getal van 1
(eenvoudig) tot 5 (uitdagend), weergegeven met wandelschoenen. Oudere waarden
`easy`, `moderate` of `challenging` blijven ondersteund. Zonder opgegeven afstand gebruikt de site de lengte van de
hoofdlijn. De geschatte wandeltijd rekent met 4 km/u, zonder pauzes. Met
`"start": [4.70, 50.93]` kun je een gecontroleerd vertrekpunt instellen
(lengtegraad eerst). Zolang dat ontbreekt, linkt de site naar het eerste
kaartpunt en noemt het ook zo.

Vul optioneel `transitPlannerUrl` in met de officiële De Lijn-routeplannerlink
naar het adres van het vertrekpunt (zoek en selecteer het adres op de site van
De Lijn en kopieer de URL). Zo kan de planner ook het laatste wandeltraject
meenemen. Zonder specifieke link opent de algemene routeplanner.

Werk geometrie in QGIS bij en exporteer `data/routes_overview.geojson` voor
de overzichtskaart. Voor de detailkaart gebruikt de site
`data/<wandeling>/route.geojson` als die bestaat, en anders de lijnen uit
het overzicht met het bijbehorende routenummer.

## Verhalen onderweg

Gebruik `data/<wandeling>/pois/nl.json` en `en.json`. Volg de voorbeelden
in Wijgmaalbroek. `text` is de zichtbare verhaaltekst en het transcript.
Voor de twee profielen krijgt een verhaal `title` en `text` (volwassenen),
en `childrenTitle`, `children` en `childrenActivity` (kinderen).
Het veld `number` neemt de waarde van `Nr` in QGIS over, ook bij startpunt 0.
`links` en `childrenLinks` bevatten eventueel objecten met `label` en `url`.
De site onthoudt het gekozen profiel binnen hetzelfde browsertabblad, ook bij
een taalwissel. Eventuele foto’s
plaats je onder `images/` en verwijs je naar hun pad vanaf die map in `image`,
bijvoorbeeld `"image": "poi/koekoek.webp"`.

Gebruik in de QGIS-puntenlaag een vaste `poi_id` die overeenkomt met `id` in
beide tekstbestanden. Exporteer naar `pois/poi.geojson`. Oudere punten kunnen
ook gekoppeld worden via de exacte `Name` en het veld `sourceName`.
Een punt zonder gekoppeld verhaal krijgt nog geen marker op de website.

## Stem en natuurgeluiden

Gebruik **MP3** voor de website. Voor een wandeling met twee profielen
geeft het object `audio` de paden aan voor de vertelling in `adults` en
`children` (relatief aan de wandelmap), en voor het losse geluid in
`nature`. Een eventuele `adultNature` wijst naar een ander los geluid
voor volwassenen. Vertellingen mogen het natuurgeluid al gemonteerd bevatten.
Bij de bestaande Wijgmaalbroek-structuur zijn de paden bijvoorbeeld:

- `audio/nl/adults/steenuil.mp3`
- `audio/nl/children/steenuil.mp3`
- `audio/en/adults/steenuil.mp3`
- `audio/en/children/steenuil.mp3`
- `audio/nature/steenuil.mp3`

Oudere wandelingen ondersteunen hun bestaande bestandsnamen. Voor het verhaal
met ID `koekoek`:

- Nederlandse vertelling → `data/wijgmaalbroek/audio/nl/koekoek.mp3`
- Engelse vertelling → `data/wijgmaalbroek/audio/en/koekoek.mp3`
- Gedeelde vogelroep → `data/wijgmaalbroek/audio/nature/koekoek.mp3`

Een aanwezig bestand verschijnt automatisch als speler bij het verhaal.
Zonder vertelling kan een ondersteunde browser de tekst voorlezen met een
stem van het toestel. Het geluid verschilt dan per toestel.

Voor consistent stemgeluid kun je één tweetalige spreker opnemen of
vooraf MP3’s genereren met dezelfde meertalige AI-stem en dezelfde
instellingen. Test eerst één fragment in beide talen op verstaanbaarheid
en plaatsnamen. Zet bij gegenereerde vertellingen `"aiNarration": true`
in het betreffende verhaal. Een speech-API kan bij het voorbereiden van
de bestanden worden gebruikt. Tijdens het bezoek speelt de statische
site de gemaakte bestanden af.

Bewaar originele opnames eventueel als WAV. Gebruik online gevonden
natuurgeluiden met toestemming voor herpublicatie. Noteer maker en
licentie in `soundCredit` en zet de bronlink in `soundSource`, in beide
versies van het verhaal.

## Volgende redactieronde

Loop eerst Wijgmaalbroek na in beide talen. Controleer het vertrekpunt,
de ondergrond, drempels, geschiktheid voor een rolstoel of kinderwagen,
de moeilijkheid, halte en parkeeropties ter plaatse. Werk daarna de
andere routes op dezelfde manier bij.

Start lokaal met `pnpm dev`, open het getoonde adres onder `/walks/` en
controleer mobiel en desktop. Gebruik `pnpm build` vóór publicatie.
