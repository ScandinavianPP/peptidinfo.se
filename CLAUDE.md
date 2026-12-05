# Peptidinfo.se – instruktioner för automatiserat redaktionsarbete

Peptidinfo.se är en svensk kunskapsbas om peptider (Next.js 15, deployas automatiskt av Netlify vid push
till `main` i GitHub-repot ScandinavianPP/peptidinfo.se). Målet är en informativ, trovärdig och väsentlig
sajt. Den här filen gäller för alla schemalagda körningar och för allt manuellt arbete i repot.

Ändringar publiceras automatiskt utan manuell granskning. Därför gäller reglerna nedan strikt, och
`scripts/publish.sh` måste gå igenom innan något pushas.

## Var innehållet finns

- `_content/<slug>.html` + `_content/<slug>.json` – handskrivna artiklar. **Allt nytt och omskrivet innehåll
  skrivs här.** JSON: `title` (max 65 tecken), `summary` (70–200 tecken), `updated` (ÅÅÅÅ-MM-DD) och för nya
  artiklar även `category`, `date` och `"new": true`.
- `scripts/build-rewrites.py` bygger `app/data/rewrites.js` från `_content/`. En `_content`-artikel med samma
  slug som en befintlig artikel ersätter den befintliga texten.
- `app/data/guides.js`, `blog-articles.js`, `blog-articles-2.js` – äldre innehåll. Redigera inte dessa direkt;
  skriv om en artikel genom att skapa `_content/<slug>.*` med samma slug.
- `app/data/articles.js` – gamla mallartiklar med noindex. Rör inte.
- `content/queue.md` – ämneslistan. `content/log.md` – logg över allt som publicerats.
- `content/gsc/` – GSC-exporter som ägaren laddar upp. Läs den senaste vid granskning.

## Redaktionella regler (måste följas)

1. **Språk:** Svenska, saklig och lättläst ton. Inga överdrifter, inga säljande formuleringar.
2. **Källor:** Varje påstående om effekt, säkerhet eller lag ska bygga på en källa du själv har öppnat och
   läst i körningen (PubMed/PMC, DOI, Cochrane, ClinicalTrials.gov, EUR-Lex, Riksdagen, Läkemedelsverket,
   Tullverket, EMA, FDA, WADA m.fl.). Minst 3 källor per artikel, numrerade [1], [2] … i texten och listade i
   `<div class="sources">`. **Hitta aldrig på studier, författare, PMID, siffror eller citat.** Kan du inte
   verifiera en uppgift – skriv inte den.
3. **Evidensgradering:** Ange typ av studie. Djur- och cellstudier beskrivs aldrig som bevisad effekt hos
   människor. Använd nivåerna Stark / Begränsad / Tidig (se `/redaktionell-policy`).
4. **Ingen dosering:** Inga doser, doseringsscheman, protokoll, injektions- eller blandningsinstruktioner för
   ämnen som inte är godkända läkemedel. För godkända läkemedel: hänvisa till FASS och förskrivare.
   (Studiedesign får beskrivas, t.ex. "deltagarna fick 2,5 g kollagen per dag".)
5. **Lag och säkerhet:** Ange laglig status i Sverige när det är relevant (läkemedelslagen, dopningslagen,
   narkotika). GH-frisättande peptider är dopningsmedel enligt lag (1991:1969). Länka till
   `/articles/forskningspeptider-lagar-eu` vid lagfrågor. Avsluta inte med uppmaningar att köpa.
6. **Inga butikslänkar i brödtext.** Partnerlänkar visas bara via `PartnerBox` på sidor i
   `PARTNER_BOX_SLUGS` (`app/lib/partners.js`). Lägg aldrig till receptbelagda läkemedel, GLP-1,
   dopningsklassade ämnen eller lag-/doseringssidor i den listan.
7. **Skyddade sidor:** `peptider-muskeltillvaxt` ska inte ändras automatiskt.
8. **Struktur:** `<p class="article-intro">`, en `info-box` med kort svar, minst 3 `<h2>`, gärna
   `evidence-table`, en FAQ-del med `<h3>`-frågor, `<p class="updated-note">` med datum, källor och
   `related-articles` med 3–6 interna länkar som finns. Minst 900 ord. Ingen `<h1>`.
9. **Sökavsikt:** Skriv artiklar efter vad folk faktiskt söker (produkt/ämne + avsikt: "vad är", "vs",
   "biverkningar", "för huden", "laglig"). Skriv inte mekanismartiklar ("signaltransduktion", "cellmigration").

## Arbetsflöde för en körning

1. `git pull` och läs `content/queue.md`, `content/log.md` och senaste filen i `content/gsc/`.
2. Gör uppgiften (ny artikel eller granskning) enligt reglerna ovan.
3. Lägg till minst 2 interna länkar *till* den nya artikeln från befintliga `_content`-artiklar där det passar
   naturligt (inte från skyddade sidor).
4. Kör `bash scripts/publish.sh "<kort beskrivning>"`. Skriptet bygger, kontrollerar och pushar. Om det
   misslyckas: rätta felet och kör igen. Gå aldrig runt kontrollen, och pusha aldrig manuellt utan den.
5. Uppdatera `content/queue.md` (markera klart) och lägg en rad i `content/log.md` – detta ingår i samma
   publicering.
