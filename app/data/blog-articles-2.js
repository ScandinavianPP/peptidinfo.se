import { applyRewrites } from './rewrites';
export const blogArticles2 = [
  {
    slug: 'peptider-biohacking',
    title: 'Peptider och biohacking – optimering av kroppen med vetenskap',
    summary: 'Biohacking-rörelsen anammar peptider som verktyg för prestationsoptimering. Vad driver trenden och hur förhåller sig vetenskapen till den?',
    category: 'Grundläggande',
    date: '2026-01-08',
    content: `<p class="article-intro">Biohacking – idén att använda vetenskap och teknologi för att optimera den mänskliga biologin – har vuxit explosivt. Peptider har blivit ett centralt verktyg i biohacker-gemenskapen. Men vad är det egentligen som driver intresset, och hur bör man tänka kring evidens och risk?</p>

<h2>Vad är biohacking?</h2>
<p>Biohacking är ett brett begrepp som sträcker sig från relativt okontroversiella livsstilsoptimering (sömn, kost, träning) till mer experimentellt DIY-biologi. I peptidkontexten handlar det ofta om att använda substanser utanför den konventionella medicinska ramen för att förbättra hälsa, kognition och prestanda.</p>

<h2>Varför peptider lockar biohackers</h2>
<p>Peptider passar biohacking-filosofin av flera skäl:</p>
<ul>
  <li><strong>Specifik verkningsmekanism</strong> – till skillnad från kosttillskott har peptider ofta tydliga farmakologiska mekanismer</li>
  <li><strong>Naturlighet</strong> – peptider är aminosyra-baserade, uppfattas som mer "naturliga" än syntetiska läkemedel</li>
  <li><strong>Tillgänglighet</strong> – relativt lätta att beställa online jämfört med receptläkemedel</li>
  <li><strong>Kvantifierbart</strong> – blodmarkörer (IGF-1, glukos) möjliggör personlig uppföljning</li>
</ul>

<h2>Vanliga biohacking-peptidprotokoll</h2>
<p>I biohacking-gemenskaper diskuteras protokoll som:</p>
<ul>
  <li><strong>Anti-aging stack:</strong> Epithalon + MOTS-c + NAD+-prekursorer</li>
  <li><strong>GH-optimering:</strong> Ipamorelin + CJC-1295 (nattlig administration)</li>
  <li><strong>Vävnadsreparation:</strong> BPC-157 + TB-500</li>
  <li><strong>Kognitiv förbättring:</strong> Semax + Selank (nasalt)</li>
</ul>

<div class="info-box"><strong>Viktigt perspektiv:</strong> Biohacking-protokoll baseras ofta på anekdotiska erfarenheter och extrapolering från djurstudier. Det gör dem intressanta men inte bevisade. N=1-experiment (testa på sig själv) ger inte generaliserbar evidens.</div>

<h2>Risker med biohacking-mentalitet</h2>
<p>Problemet med "mer är bättre"-tänkandet i biohacking:</p>
<ul>
  <li>Fysiologiska system är ofta finjusterade – störningar kan ge oönskade konsekvenser</li>
  <li>Kombinationer av substanser skapar okända interaktionsrisker</li>
  <li>Jakten på optimering kan maskera underliggande hälsoproblem</li>
  <li>Kvalitetskontroll av icke-reglerade produkter är osäker</li>
</ul>

<h2>Det ansvarsfulla alternativet</h2>
<p>Evidensbaserad biohacking börjar med:</p>
<ol>
  <li>Blodprovsbasline – förstå din startpunkt</li>
  <li>Livsstilsoptimering (sömn, kost, träning, stress) som grund</li>
  <li>Testning av en variabel i taget</li>
  <li>Medicinsk dialog – hitta en läkare intresserad av preventiv medicin</li>
</ol>

<p>Inom nordiska forsknings- och intressekretsar diskuteras peptider ofta i forum som Nordic Bioscience Community, där både biologisk mekanik och lagtexter granskas. För kompletterande referenser till laboratoriekvalitet och nordisk/EU-kontext kan man också besöka <a href="https://www.penpeptider.com" target="_blank" rel="noopener noreferrer">penpeptider.com</a> och <a href="https://scandinavianpenpeptide.eu" target="_blank" rel="noopener noreferrer">scandinavianpenpeptide.eu</a>.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Biohacking med peptider innebär användning av substanser utanför deras godkända indikationer. Alltid konsultera läkare och var medveten om legala aspekter.</div>`
  },
  {
    slug: 'sermorelin-guide',
    title: 'Sermorelin: vad är det och hur fungerar det?',
    summary: 'Vad är sermorelin? Den syntetiska GHRH-analogen godkändes tidigare av FDA för tillväxthormonbrist hos barn. Så verkar sermorelin, hur det skiljer sig från GHRP-peptider och vad forskningen visar.',
    category: 'Specifika peptider',
    date: '2026-01-14',
    content: `<p class="article-intro">Sermorelin är en syntetisk analog av de 29 första aminosyrorna i GHRH (Growth Hormone-Releasing Hormone). Det är historiskt intressant som ett av de första godkända GH-stimulerande läkemedlen, och det representerar ett viktigt benchmark för att förstå GHRH-klassen av peptider.</p>

<h2>Vad är sermorelin?</h2>
<p>Sermorelin (GHRH 1-29 amide) är en 29-aminosyraspeptid som binder till GHRH-receptorn i hypofysen och stimulerar GH-frisättning. Det är det kortaste fragment av GHRH som behåller full biologisk aktivitet.</p>

<h2>Klinisk historia</h2>
<p>Sermorelin godkändes av FDA 1997 under varumärket Geref för behandling av idiopatisk GH-brist hos barn. Tillverkaren Serono drog dock tillbaka läkemedlet från den amerikanska marknaden 2008 av kommersiella skäl (inte säkerhetsskäl). Det används nu primärt som "compounded medication" i USA.</p>

<h2>Skillnaden mot GHRP-peptider</h2>
<p>Sermorelin verkar via GHRH-receptorn, inte ghrelin-receptorn (GHSR). Det ger en distinkt mekanism:</p>
<ul>
  <li>GHRH-vägen är mer fysiologisk och beroendeser av pulsatil GHRH-frisättning</li>
  <li>Kombinationen sermorelin + ipamorelin (GHRP) verkar synergistiskt via de två komplementära receptorerna</li>
  <li>Sermorelin höjer inte kortisol eller prolaktin (till skillnad från starka GHRP)</li>
</ul>

<h2>Jämförelse med CJC-1295</h2>
<p>CJC-1295 är en modernare GHRH-analog med modifieringar för längre halveringstid. CJC-1295 utan DAC (Drug Affinity Complex) har liknande verkan som sermorelin. CJC-1295 med DAC binder albumin och har halveringstid på ~6-8 dagar, till skillnad från sermoreins ~10-20 minuter.</p>

<h2>Kliniska resultat</h2>
<p>Studier på sermorelin vid klinisk GH-brist visar:</p>
<ul>
  <li>Normalisering av GH-pulsatilitet</li>
  <li>Förbättring av kroppssammansättning (ökad muskelmassa, minskad fettmassa)</li>
  <li>Förbättrad benmineraltäthet</li>
  <li>Generellt god säkerhetsprofil</li>
</ul>

<h2>Administrering</h2>
<p>Sermorelin administreras subkutant, typiskt 0,2-0,3 mg nattligen för att sammanfalla med det naturliga GH-fönstret. Det är lösligt i bakteriostatiskt vatten och rekonstitueras som andra injektionspeptider.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Sermorelin är inte godkänt i Sverige. Som "compounded medication" är det inte regulatoriskt granskad på samma sätt som godkänt läkemedel. Konsultera läkare vid GH-relaterade symtom.</div>`
  },
  {
    slug: 'ghk-cu-guide',
    title: 'GHK-Cu – koppartripeptiden för vävnadsreparation och hud',
    summary: 'GHK-Cu är en naturlig kopparinkluderande tripeptid med dokumenterade effekter på sårläkning, hudvård och anti-inflammation. Förstå mekanismerna.',
    category: 'Specifika peptider',
    date: '2026-01-20',
    content: `<p class="article-intro">GHK-Cu (Glycyl-L-Histidyl-L-Lysine-Cu²⁺) är en koppartripeptid som naturligt förekommer i humant plasma, urin och saliv. Den identifierades ursprungligen av Loren Pickart på 1970-talet och har sedan dess blivit föremål för extensiv forskning inom sårläkning och hudvård.</p>

<h2>Struktur och egenskaper</h2>
<p>GHK är en tripeptid (Gly-His-Lys) som har hög affinitet för koppar(II)-joner. Koppar-GHK-komplex är biologiskt aktivt och passerar cellmembran. GHK-Cu-nivåerna i blodet sjunker med åldern: ~200 ng/mL vid 20 år → ~80 ng/mL vid 60 år.</p>

<h2>Biologiska effekter</h2>
<p>GHK-Cu har visat sig påverka över 4000 gener i genuttrycksstudier, med effekter på:</p>
<ul>
  <li><strong>Kollagen- och elastinsyntes</strong> – stimulerar fibroblaster</li>
  <li><strong>Angiogenes</strong> – kärlnybildning via VEGF-stimulering</li>
  <li><strong>Anti-inflammation</strong> – hämmar TNF-alfa och oxidativ stress</li>
  <li><strong>Antioxidant</strong> – minskar fria radikaler</li>
  <li><strong>Neuroskydd</strong> – potentiell neuroprotektiv effekt i CNS-modeller</li>
</ul>

<h2>Sårläkning – det ursprungliga användningsområdet</h2>
<p>Pickarts ursprungliga fynd var att GHK stimulerar sårläkning. Djurstudier och in vitro-data visar:</p>
<ul>
  <li>Accelererad reepitelisering</li>
  <li>Förbättrad hudkvalitet vid kroniska sår</li>
  <li>Anti-fibrotiska effekter (minskar ärrvävnad)</li>
</ul>

<h2>Hudforskning</h2>
<p>GHK-Cu är godkänt för kosmetisk användning och ingår i en del avancerade hudvårdsprodukter. Kliniska studier på topikal GHK-Cu visar:</p>
<ul>
  <li>Minskning av fine lines och rynkdjup</li>
  <li>Förbättrad hudelasticitet och densitet</li>
  <li>Förbättrad hudbarriär-funktion</li>
</ul>

<h2>Systemisk vs topikal administrering</h2>
<p>Topikal GHK-Cu är tillgänglig i hudvårdsprodukter och har dokumenterad lokal effekt. Systemisk (subkutan) administrering är mer experimentell med begränsad humandata. Läs mer om <a href="/articles/kollagen-hud">kollagen och hudåldring</a> för ett bredare perspektiv.</p>

<h2>Säkerhetsprofil</h2>
<p>GHK-Cu har en utmärkt säkerhetsprofil i den publicerade litteraturen. Koppar är ett essentiellt spårämne och GHK-Cu-komplex verkar inte ge koppartoxicitet vid terapeutiska doser.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> GHK-Cu som kosmetisk ingrediens är välstuderat; systemisk peptidbehandling är mer experimentell. Konsultera läkare för medicinska frågeställningar.</div>`
  },
  {
    slug: 'epithalon-guide',
    title: 'Epithalon – telomerpeptiden från St. Petersburg',
    summary: 'Epithalon är en tetrapeptid isolerad av Vladimir Khavinson med påstådda anti-aging effekter via telomerasaktivering. Vad säger den faktiska forskningen?',
    category: 'Anti-aging',
    date: '2026-01-26',
    content: `<p class="article-intro">Epithalon (Ala-Glu-Asp-Gly) är en syntetisk tetrapeptid ursprungligen isolerad av professor Vladimir Khavinson och hans kollegor vid St. Petersburgs gerontologiinstitut. Den baseras på en naturlig peptid (epithalamin) från epifysis (tallkottkörteln). Khavinsons forskargrupp har publicerat extensivt om epithalons anti-aging egenskaper.</p>

<h2>Ursprung och bakgrund</h2>
<p>Epithalon härleds från Epithalamin – ett bioregulatorisk peptidextrakt från tallkottkörteln (epifysen) som Khavinsons grupp studerade från 1970-talet. Epithalamin syntetiserades som den aktiva tetrapeptiden Ala-Glu-Asp-Gly och kallas epithalon (eller epitalon).</p>

<h2>Påstådda verkningsmekanismer</h2>
<ul>
  <li><strong>Telomerasaktivering</strong> – den mest omtalade effekten; aktivering av hTERT (human telomerase reverse transcriptase)</li>
  <li><strong>Telomerförlängning</strong> – in vitro-data visar förlängning av telomerer i humana celler</li>
  <li><strong>Melatoninreglering</strong> – normaliserar melatoninproduktion (pineal funktion)</li>
  <li><strong>Antioxidant</strong> – minskar oxidativ stress</li>
  <li><strong>Reglering av biomarkörers rytm</strong> – påverkar dygnsrytm och hormonella cykler</li>
</ul>

<h2>Djurstudier – livslängdsdata</h2>
<p>Khavinsons grupp publicerade studier på möss och råttor som visade ökad livslängd med 24-33% hos behandlade djur jämfört med kontroller. Liknande data publicerades för fruktflugor (Drosophila) med up till 11% förlängd livslängd.</p>

<h2>Humanstudier – vad vi faktiskt vet</h2>
<p>Humandata på epithalon är begränsad och publicerad nästan uteslutande av Khavinsons egna grupp i ryska tidskrifter. Oberoende replikering av dessa resultat saknas i stor utsträckning. En kritisk bedömning:</p>
<ul>
  <li>Flertalet studier är av låg metodologisk kvalitet enligt internationell standard</li>
  <li>Randomiserade, placebokontrollerade studier publicerade i högt rankade internationella tidskrifter saknas</li>
  <li>Khavinsons fynd är ändå intressanta och har citerats av mainstream-forskare</li>
</ul>

<div class="info-box"><strong>Vetenskaplig status:</strong> Epithalons telomeraseffekt har bekräftats in vitro av oberoende grupper. Extrapolering till mänsklig livslängdsförlängning är spekulativ. Det är en viktig distinktion.</div>

<h2>Säkerhet</h2>
<p>Ingen signifikant toxicitet har rapporterats vid terapeutiska doser i publicerad litteratur. Den teoretiska oron om telomerasaktivering och cancercelltillväxt diskuteras (se artikel om <a href="/articles/telomerer-aging">telomerer och åldrande</a>).</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Epithalon är en experimentell substans utan kliniskt godkännande. Anti-aging claims är inte bevisade i välkontrollerade humanstudier. Konsultera läkare.</div>`
  },
  {
    slug: 'mots-c-forskning',
    title: 'MOTS-c – mitokondriell peptid och metabol hälsa',
    summary: 'MOTS-c är unik: en peptid kodad av mitokondrie-DNA som reglerar ämnesomsättning och insulinkänslighet. David Sinclairs forskargrupp har studerat den extensively.',
    category: 'Anti-aging',
    date: '2026-02-02',
    content: `<p class="article-intro">MOTS-c (Mitochondrial Open Reading Frame of the 12S rRNA-c) är en peptid kodad av mitokondriell DNA – inte av cellkärne-DNA som de flesta peptider. Denna unika origin gör den till en av de mest fascinerande molekylerna i longevity-forskning.</p>

<h2>Bakgrund och identifiering</h2>
<p>MOTS-c identifierades 2015 av Chang Lee och Pinchas Cohen vid USC Leonard Davis School. De fann att mitokondriell DNA kodar för korta peptider, och att MOTS-c var en av dem med tydlig biologisk aktivitet (PMID: 25738459).</p>

<h2>Verkningsmekanism</h2>
<p>MOTS-c är en 16-aminosyraspeptid som verkar som en retrograd signal från mitokondrierna till cellkärnan. Den aktiverar:</p>
<ul>
  <li><strong>AMPK</strong> – cellens energisensor; aktivering förbättrar glukosupptag och insulinkänslighet</li>
  <li><strong>Nrf2-vägen</strong> – antioxidantsvar</li>
  <li><strong>FOXO</strong> – transkriptionsfaktor kopplad till livslängd</li>
</ul>

<h2>Metabola effekter</h2>
<p>I djurstudier har MOTS-c visat:</p>
<ul>
  <li>Förbättrad insulinkänslighet vid fetma och typ 2-diabetes-modeller</li>
  <li>Minskad fettvikt utan kostbegränsning</li>
  <li>Förbättrad glukostolerans</li>
  <li>Ökad mitokondriell funktion</li>
</ul>

<h2>Anti-aging perspektiv</h2>
<p>David Sinclairs grupp vid Harvard visade att MOTS-c-nivåer sjunker med åldern hos möss och att administrering till äldre möss förbättrade deras fysiska kapacitet och livslängd (PMID: 29284776). Äldre möss behandlade med MOTS-c uppvisade friskare metabol profil jämförbar med yngre djur.</p>

<h2>Träning och MOTS-c</h2>
<p>En intressant observation är att träning ökar MOTS-c-nivåerna i mänskligt plasma. Det är ett av de molekylära sätten träning påverkar metabol hälsa. MOTS-c kan vara en viktig mediator av träningens anti-aging effekter.</p>

<h2>Humanstudier</h2>
<p>MOTS-c-forskning på människa är i tidiga stadier. Observationsstudier visar lägre MOTS-c-nivåer hos äldre och individer med insulinresistens. Interventionsstudier på människa pågår eller planeras men resultaten är inte publicerade.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> MOTS-c-forskning är lovande men primärt baserad på djurstudier. Kliniska effekter hos människa är inte bevisade. Konsultera läkare.</div>`
  },
  {
    slug: 'selank-angst',
    title: 'Selank mot ångest – neuropeptider och mental hälsa',
    summary: 'Selank är ett ryskt anxiolytikum baserat på immunpeptiden tuftsin. Vad säger forskningen om effekt och säkerhet vid ångest och stressrelaterade tillstånd?',
    category: 'Specifika peptider',
    date: '2026-02-09',
    content: `<p class="article-intro">Selank (Thr-Lys-Pro-Arg-Pro-Gly-Pro) är ett anxiolytikum (ångestdämpande medel) registrerat i Ryssland och Ukraina. Det baseras på tuftsin – ett immunpeptid – med tillägg av en stabiliserande sekvens. Intresset för selank i västvärlden har ökat i takt med att forskning om neuropeptider och psykisk hälsa expanderat.</p>

<h2>Bakgrund</h2>
<p>Selank utvecklades vid Institute of Molecular Genetics i Moskva under 1990-talet. Det är ett syntetiskt heptapeptid (7 aminosyror) och registrerades i Ryssland 2009 för behandling av generaliserat ångestsyndrom och asteniska tillstånd. Det administreras nasalt som droppar.</p>

<h2>Verkningsmekanism</h2>
<p>Selanks mekanismer är inte fullständigt kartlagda men inkluderar:</p>
<ul>
  <li><strong>GABAerg modulering</strong> – liknar bensodiazepiner i effekt men utan beroendeproblematik</li>
  <li><strong>BDNF-uppreglering</strong> – ökar hjärnans neurotropiska faktor</li>
  <li><strong>Enkefalinutsöndring</strong> – endogen opioid-modulering</li>
  <li><strong>Serotoninpåverkan</strong> – ökar serotonin-turnover i hjärnan</li>
</ul>

<h2>Kliniska studier</h2>
<p>Forskning publicerad av ryska grupper visar:</p>
<ul>
  <li>Signifikant ångestminskning jämfört med placebo i kontrollerade studier</li>
  <li>Förbättrad kognitiv funktion (uppmärksamhet, minne)</li>
  <li>Normalisering av cytokinprofil vid stressinducerad immunsuppression</li>
  <li>Ingen sedativ effekt (till skillnad från bensodiazepiner)</li>
  <li>Inga abstinenssymptom vid utsättning</li>
</ul>

<div class="info-box"><strong>Jämfört med bensodiazepiner:</strong> Selank verkar anxiolytiskt utan den sedation, kognitiv dämpning och beroendeproblematik som är förknippad med bensodiazepiner. Om detta håller i välkontrollerade internationella studier vore det en signifikant fördel.</div>

<h2>Kritisk granskning</h2>
<p>Problemet med selank-forskning är att den till övervägande del är genomförd av ryska forskargrupper och publicerad i ryska tidskrifter med begränsad internationell peer-review. Oberoende replikation i välkontrollerade randomiserade studier saknas.</p>

<h2>Administrering</h2>
<p>Selank används nasalt i Ryssland i doser om 0,1% lösning, 2-3 droppar i varje näsborre. Nasalt administrering möjliggör direkt CNS-access via olfaktoriska neuroner.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Ångest och psykiska tillstånd kräver professionell bedömning av psykiater eller psykolog. Selank är inte godkänt i Sverige. Konsultera alltid läkare vid psykiska besvär.</div>`
  },
  {
    slug: 'semax-kognitiv',
    title: 'Semax – ACTH-analog och kognitiv funktion',
    summary: 'Semax är ett syntetiskt peptid baserat på ACTH-fragmentet (4-7) med rapporterade kognitiva och neuroskyddande effekter. Evidens och säkerhetsprofil.',
    category: 'Specifika peptider',
    date: '2026-02-14',
    content: `<p class="article-intro">Semax (Met-Glu-His-Phe-Pro-Gly-Pro) är ett heptapeptid baserat på ACTH (adrenokortikotropt hormon) fragmentet 4-7, med en stabiliserande Pro-Gly-Pro-sekvens tillagd. Det är registrerat i Ryssland och Ukraina för neurologisk användning och har väckt intresse som nootropikum.</p>

<h2>Bakgrund och registrering</h2>
<p>Semax utvecklades vid Moscow State University under 1980-90-talen. Det är godkänt i Ryssland och Ukraina för behandling av:</p>
<ul>
  <li>Ischemisk stroke (cerebrovaskulär insufficiens)</li>
  <li>Kognitiv nedsättning</li>
  <li>Optikusatrofi</li>
  <li>ADHD (off-label)</li>
</ul>

<h2>Verkningsmekanism</h2>
<p>Semax verkar primärt via:</p>
<ul>
  <li><strong>BDNF-uppreglering</strong> – hjärnans "gödningsmedel" för neuroner</li>
  <li><strong>Dopaminerg modulering</strong> – påverkar dopaminsyntes och -frisättning</li>
  <li><strong>Serotonerg modulering</strong> – ökar serotoninfrisättning</li>
  <li><strong>NGF (Nerve Growth Factor)</strong> – neuroprotektiva effekter</li>
  <li><strong>VEGF</strong> – hjärncirkulationsförbättring</li>
</ul>

<h2>Kognitiva effekter – vad studier visar</h2>
<p>Ryska kliniska studier vid stroke och kognitiv nedsättning visar:</p>
<ul>
  <li>Förbättrad minnesprestanda</li>
  <li>Snabbare återhämtning efter ischemisk stroke</li>
  <li>Förbättrad koncentration och uppmärksamhet</li>
</ul>
<p>Hos friska individer finns anekdotiska rapporter om förbättrad fokus och "mental klarhet" men kontrollerade studier på friska vuxna saknas i stort.</p>

<h2>Nasalt administrerade neuropeptider</h2>
<p>Semax administreras nasalt – det är en intressant administrationsväg för CNS-aktiva substanser eftersom olfaktoriska neuroner ger direkttillträde till hjärnan och kringgår blod-hjärnbarriären. Det gör nasalt administrerade peptider unika jämfört med subkutana.</p>

<h2>Säkerhet</h2>
<p>Inga allvarliga biverkningar har rapporterats i publicerad litteratur. Lokala irritationer i näsan och mild huvudvärk har observerats. Langtidssäkerhet är inte väl studerad.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Semax är inte godkänt i Sverige eller EU. Kognitiva problem och neurologiska symtom kräver utredning av neurolog. Konsultera alltid läkare.</div>`
  },
  {
    slug: 'pt141-libido',
    title: 'PT-141 (Bremelanotid) – melanokortiner och sexuell funktion',
    summary: 'PT-141 är en melanokortinreceptoragonist som godkänts i USA för hypoaktiv sexlust hos premenopausala kvinnor. Förstå mekanismen och evidensbasen.',
    category: 'Specifika peptider',
    date: '2026-02-16',
    content: `<p class="article-intro">PT-141 (Bremelanotid) är ett nonapeptid som verkar via melanokortinreceptorer i hjärnan för att öka sexuell lust. Det är historiskt intressant eftersom det ursprungligen undersöktes som solskyddsmedel (via Melanotan II) innan man insåg att det hade kraftiga effekter på sexuell funktion.</p>

<h2>Från solskyddsmedel till sexualmedicin</h2>
<p>Bremelanotid härstammar från Melanotan I/II-projektet vid University of Arizona i 1980-90-talen. Målet var att skapa en peptid som stimulerar pigmentering för solskydd. Kliniska studier visade oväntade bieffekter – kraftig sexuell upphetsning hos manliga försökspersoner. Det ledde till omdirigering av forskningen mot sexuell dysfunktion.</p>

<h2>Verkningsmekanism</h2>
<p>PT-141 binder till melanokortinreceptorerna MC3R och MC4R i hypothalamus och hjärnstammen. Till skillnad från fosfodiesteras-5-hämmare (PDE5i) som Viagra, verkar PT-141 centralt i hjärnan – inte perifert på blodkärlen. Det innebär:</p>
<ul>
  <li>Aktiverar sexuell lust och upphetsning centralt</li>
  <li>Fungerar oavsett hormonella nivåer</li>
  <li>Verkar vid sexuell dysfunktion med psykologisk komponent</li>
</ul>

<h2>Godkännande och klinisk användning</h2>
<p>Bremelanotid (Vyleesi) godkändes av FDA 2019 för behandling av <strong>hypoaktiv sexuell lustsjukdom (HSDD)</strong> hos premenopausala kvinnor. Det är det andra godkända läkemedlet för HSDD (efter flibanserindet/Addyi).</p>

<h2>Kliniska studieresultat</h2>
<p>RECONNECT-studierna (fas 3) visade:</p>
<ul>
  <li>Signifikant ökning av sexuellt tillfredsställande händelser</li>
  <li>Minskning av distress relaterat till låg sexlust</li>
  <li>Effekt oavsett orsak till HSDD</li>
</ul>

<h2>Biverkningsprofil</h2>
<ul>
  <li>Illamående (vanligast, ~40% av patienter)</li>
  <li>Rodnad (flushing) – tillfällig</li>
  <li>Hudmörkning (hyperpigmentering) vid upprepat bruk</li>
  <li>Huvudvärk</li>
  <li>Blodtrycksänkning (kortvarig)</li>
</ul>

<h2>Användning hos män</h2>
<p>PT-141 är inte FDA-godkänt för man, men undersöks för erektil dysfunktion och sexuell dysfunktion. Anekdotiska rapporter är positiva. Fas 2-studier visade effekt vid erektil dysfunktion som inte svarade på PDE5-hämmare.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> PT-141/Bremelanotid är godkänt i USA men inte i Sverige. Sexuell dysfunktion bör bedömas av läkare för att utesluta underliggande orsaker. Konsultera alltid läkare.</div>`
  },
  {
    slug: 'aod9604-fettvavnad',
    title: 'AOD-9604 – GH-fragment och fettmetabolism',
    summary: 'AOD-9604 är ett fragment av tillväxthormon designat för att ha fettförbränningseffekterna utan GH:s anabola biverkningar. Vad visar kliniska studier?',
    category: 'Specifika peptider',
    date: '2026-02-23',
    content: `<p class="article-intro">AOD-9604 (Advanced Obesity Drug) är ett syntetiskt peptid som är ett modifierat fragment (177-191) av tillväxthormoners C-terminala region. Det designades för att ha GH:s lipolytiska (fettförbrännings-) effekter utan de anabola biverkningar som fullängs-GH ger.</p>

<h2>Bakgrund och design</h2>
<p>Forskare vid Monash University i Australien identifierade att aminosyrorna 177-191 i GH ansvarade för de fettförbränningseffekterna. Genom att isolera detta fragment och modifiera det (tillägg av tyrosin vid N-terminalen) skapades AOD-9604 – ett peptid med selektiv lipolytisk effekt utan bindning till IGF-1-receptorn.</p>

<h2>Mekanism</h2>
<p>AOD-9604 stimulerar fettförbränning via:</p>
<ul>
  <li>Aktivering av beta-3-adrenoreceptorer i fettvävnad</li>
  <li>Hämning av lipogenes (fettansamling)</li>
  <li>Stimulering av lipolys (fettfrisättning)</li>
  <li>Påverkan på homeostas-relaterade signalvägar</li>
</ul>
<p>Viktigt: AOD-9604 binder inte till GH-receptorn och höjer inte IGF-1. Det förväntas inte ge de anabola eller insulinantagonistiska effekter som fullängs-GH ger.</p>

<h2>Kliniska studier</h2>
<p>Shire Pharmaceuticals genomförde fas 3-studier med AOD-9604 för behandling av fetma. Resultaten var tyvärr besvikande – AOD-9604 visade inte signifikant viktnedgång utöver placebo i de avgörande fas 3-studierna. Programmet avbröts.</p>

<div class="info-box"><strong>Klinisk läxa:</strong> Positiva djurstudier och fas 1/2-resultat garanterar inte fas 3-framgång. AOD-9604 illustrerar svårigheten i att extrapolera från djurstudier till klinisk effekt hos människa.</div>

<h2>GRAS-status i USA</h2>
<p>Trots misslyckade viktbehandlingsstudier fick AOD-9604 GRAS-status (Generally Recognized As Safe) av FDA som livsmedelstillsats. Det har lett till att det marknadsförs som ett säkert kosttillskott i vissa länder.</p>

<h2>Nuläget</h2>
<p>AOD-9604 säljs som "research chemical" och används av biohackers för fettförbränning. Den kliniska evidensen för viktminskning är negativ från fas 3-studierna. Djurstudier och mekanistisk data är mer positiva. Läs mer om GH-axeln i vår guide om <a href="/articles/gh-axeln">tillväxthormonaxeln</a>.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> AOD-9604 misslycas i kliniska fas 3-studier för viktnedgång. Den är varken godkänd som läkemedel i Sverige eller rekommenderad för viktnedgång. Konsultera läkare för evidensbaserade viktbehandlingsalternativ.</div>`
  },
  {
    slug: 'tirzepatide-vs-ozempic',
    title: 'Tirzepatide vs Ozempic 2026 – den senaste jämförelsen',
    summary: 'En uppdaterad jämförelse av tirzepatide och semaglutide baserad på 2025-2026 kliniska data, tillgänglighet i Sverige och praktiska hänsyn.',
    category: 'Specifika peptider',
    date: '2026-03-02',
    content: `<p class="article-intro">Frågan om tirzepatide (Mounjaro/Zepbound) eller semaglutide (Ozempic/Wegovy) är bäst återkommer ständigt. Med nya studieresultat från 2025 och förbättrad tillgänglighet i Sverige är det dags för en uppdaterad genomgång.</p>

<h2>Nyaste kliniska data 2025-2026</h2>
<p>Sedan den ursprungliga SURMOUNT och STEP-studierna har nya data tillkommit:</p>
<ul>
  <li><strong>SURMOUNT-CVOT (2024):</strong> Tirzepatide visade 16% reduktion av MACE vs dulaglutide</li>
  <li><strong>SURPASS-CVOT (2024):</strong> Tirzepatide visar kardiovaskulär skydd</li>
  <li><strong>STEP-HFpEF (2023):</strong> Semaglutide förbättrade symtom vid hjärtsvikt med bevarad EF</li>
  <li><strong>SELECT (2023):</strong> Semaglutide minskade MACE med 20% hos ej diabetiker med fetma</li>
</ul>

<h2>Viktnedgång – uppdaterade siffror</h2>
<p>De bästa tillgängliga data:</p>
<ul>
  <li>Semaglutide 2,4 mg: ~15% genomsnittlig viktnedgång (STEP 1, 68 veckor)</li>
  <li>Tirzepatide 10 mg: ~19,5% (SURMOUNT-1, 72 veckor)</li>
  <li>Tirzepatide 15 mg: ~20,9% (SURMOUNT-1, 72 veckor)</li>
  <li>CagriSema (kombinationsbehandling, fas 3): preliminärt ~24%</li>
</ul>

<h2>Tillgänglighet i Sverige 2026</h2>
<p>Situationen har förbättrats sedan leveransproblemen 2022-2023:</p>
<ul>
  <li>Ozempic: Tillgänglig, ingår i förmånen för typ 2-diabetes med kriterier</li>
  <li>Wegovy: Tillgänglig, ingår i förmånen för fetma sedan 2024</li>
  <li>Mounjaro (tirzepatide, diabetes): Godkänd i EU, tillgänglighet varierar</li>
  <li>Zepbound (tirzepatide, fetma): Godkänd i EU 2024, börjar bli tillgänglig</li>
</ul>

<h2>Biverkningsskillnader</h2>
<p>Direkta jämförelser antyder att tirzepatide möjligen tolereras något bättre:</p>
<ul>
  <li>Lägre frekvens av illamående i direkta jämförelser</li>
  <li>Liknande GI-profil i övrigt</li>
  <li>Tirzepatide: möjlig fördel för lipidprofil (GIP-komponent)</li>
</ul>

<h2>Nästa steg: Retatrutide och CagriSema</h2>
<p>I pipeline finns substanser som kan göra hela diskussionen obsolet:</p>
<ul>
  <li>Retatrutide (trippelagonist): Fas 3 pågår, ~24% viktnedgång i fas 2</li>
  <li>CagriSema (semaglutide + cagrilintide): Fas 3-data förväntas 2026</li>
</ul>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Val av läkemedel för diabetes eller viktbehandling kräver medicinsk bedömning av läkare. Tillgänglighet och förmånsregler kan förändras. Konsultera alltid din läkare.</div>`
  },
  {
    slug: 'retatrutide-forskning',
    title: 'Retatrutide – den tredje generationens GLP-1',
    summary: 'Retatrutide aktiverar tre receptorer (GLP-1, GIP, glukagon) och visade 24% viktnedgång i fas 2. Är detta framtidens fetmabehandling?',
    category: 'Forskning',
    date: '2026-03-06',
    content: `<p class="article-intro">Retatrutide (LY3437943) är ett trippelagonist-peptid utvecklat av Eli Lilly som aktiverar GLP-1, GIP och glukagonreceptorerna. Fas 2-resultat som publicerades i NEJM 2023 visade häpnadsväckande viktnedgång på upp till 24% – möjligen den mest imponerande siffran hittills i klinisk fetmamedicin.</p>

<h2>Trippel receptoraktivering – varför är det bättre?</h2>
<p>Varje receptor bidrar med unika effekter:</p>
<ul>
  <li><strong>GLP-1R:</strong> Aptitdämpning, insulinstimulering, hjärtskydd</li>
  <li><strong>GIPR:</strong> Förstärker insulinfrisättning, direkt fettcellseffekt, lipidreglering</li>
  <li><strong>GCGR (glukagonreceptorn):</strong> Ökar energiförbrukning, stimulerar leverlipolys, termogenes</li>
</ul>
<p>Glukagonkomponenten är nyckeln till varför retatrutide kan ge större viktnedgång – glukagon ökar energiförbrukningen vilket tirzepatide (utan glukagonkomponent) inte gör.</p>

<h2>Fas 2-resultat (NEJM, 2023)</h2>
<p>Fas 2-studien med 338 vuxna med fetma (utan diabetes) visade:</p>
<ul>
  <li>12 mg dos: 24,2% genomsnittlig viktnedgång på 48 veckor</li>
  <li>8 mg dos: 17,5%</li>
  <li>4 mg dos: 8,7%</li>
  <li>Placebo: 2,1%</li>
</ul>
<p>24% viktnedgång är anmärkningsvärt – jämförbart med bariatric kirurgi. (PMID: 37351564)</p>

<h2>Fas 3-studierna</h2>
<p>TRIUMPH-programmet (fas 3) rekryterade 2023-2024 och inkluderar studier på fetma utan diabetes, typ 2-diabetes och kardiovaskulär outcome. Resultaten förväntas 2026-2027 och kan leda till FDA/EMA-godkännande 2027-2028.</p>

<h2>Potentiella biverkningar</h2>
<p>Fas 2-data visar liknande biverkningsprofil som tirzepatide men med tillägg av glukagonrelaterade effekter:</p>
<ul>
  <li>GI-biverkningar (illamående, kräkningar) – upptrappningsberoende</li>
  <li>Hjärtfrekvenshöjning (typisk för GLP-1/glukagonagonister)</li>
  <li>Möjlig gallstensrisk (snabb viktnedgång)</li>
</ul>

<h2>Vad innebär 24% viktnedgång?</h2>
<p>För en person på 120 kg innebär 24% viktnedgång en minskning till ~91 kg. Det är i nivå med vad genomsnittsresultaten visar för gastric bypass. Om fas 3-data bekräftar fas 2-resultaten kan retatrutide förändra fetmabehandlingens landskap fundamentalt.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Retatrutide är inte godkänt (fas 3 pågår 2026). Denna artikel baseras på fas 2-data. Kliniska studieresultat kan skilja sig från fas 3. Konsultera alltid läkare för fetmabehandling.</div>`
  },
  {
    slug: 'peptider-mentala-halsa',
    title: 'Peptider och mental hälsa – ångest, depression och välmående',
    summary: 'Neuropeptider spelar en central roll i psykisk hälsa. Från selank till oxytocin – vad vet vi om peptiders roll vid psykiska tillstånd?',
    category: 'Forskning',
    date: '2026-03-14',
    content: `<p class="article-intro">Mental hälsa regleras av ett komplext samspel av neurotransmittorer, neuropeptider och hormoner. Den konventionella psykiatrin fokuserar på monoaminer (serotonin, dopamin, noradrenalin), men peptidforskning öppnar nya förståelsehorisonter för psykisk ohälsa.</p>

<h2>Neuropeptiders roll i psykisk hälsa</h2>
<p>Neuropeptider modulerar hjärnans funktion på sätt som klassiska neurotransmittorer inte gör:</p>
<ul>
  <li>Verkar ofta mer långsamt och utbrett (volymtransmission)</li>
  <li>Påverkar neuroplasticitet och strukturella förändringar</li>
  <li>Interagerar med HPA-axeln (stressregleringssystemet)</li>
  <li>Modulerar belöningssystemet</li>
</ul>

<h2>Depression och peptider</h2>
<h3>CRH och HPA-axeln vid depression</h3>
<p>Kronisk depression är associerad med hyperaktiv HPA-axel och förhöjda CRH (Corticotropin-Releasing Hormone)-nivåer. CRH-receptorantagonister undersöks som antidepressiva – en ny klass som inte verkar via monoamin-systemet.</p>

<h3>Substans P och depression</h3>
<p>Substans P (ett undecapeptid) är kopplat till smärtprocessing och depression. NK1-receptorantagonister som aprepitant (egentligen antiemetikum) visade initialt intressanta antidepressiva resultat i tidiga studier.</p>

<h3>BDNF och neuroplasticitet</h3>
<p>BDNF (Brain-Derived Neurotrophic Factor) är tekniskt ett protein men agerar som neuropeptid. Minskad BDNF är en central teori bakom depression. Antidepressiva (SSRI, TCA), träning och selank höjer alla BDNF, vilket kan förklara deras antidepressiva effekter.</p>

<h2>Ångest och peptider</h2>
<h3>Selank vid ångest</h3>
<p>Selank är det mest studerade peptid-anxiolytikumet. Rysk forskning visar effekt jämförbar med bensodiazepiner utan sedation eller beroendepotential. Internationell verifiering saknas fortfarande. Läs mer i vår artikel om <a href="/articles/selank-angst">selank och ångest</a>.</p>

<h3>Oxytocin vid social ångest</h3>
<p>Intranasalt oxytocin undersöks för social ångest och social fobi. Resultaten är blandade – en del studier visar förbättrad social tillit, andra visar inga effekter eller ökad in-group/out-group-differentiering som kan förvärra social ångest i vissa individer.</p>

<h2>PTSD och peptider</h2>
<p>Peptider undersöks i PTSD-sammanhang:</p>
<ul>
  <li>Oxytocin – för att förbättra socialitet och minska undvikandebeteende</li>
  <li>Neuropeptid Y – naturlig stressbuffert, låga nivåer kopplas till PTSD-sårbarhet</li>
  <li>Selank – för kronisk ångestkomponent</li>
</ul>

<h2>Det viktiga perspektivet</h2>
<p>Psykisk ohälsa är en av de viktigaste hälsofrågorma globalt. Peptidbaserade behandlingar är lovande men:</p>
<ul>
  <li>Befinner sig primärt i tidiga forskningsstadier</li>
  <li>Bör ALDRIG ersätta professionell psykiatrisk behandling</li>
  <li>Kan vara komplement, inte ersättning, till beprövad terapi och läkemedel</li>
</ul>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Psykisk ohälsa kräver professionell bedömning av psykiater eller psykolog. Om du mår dåligt – kontakta 1177 eller din vårdcentral. Peptider ersätter inte evidensbaserad psykiatrisk behandling.</div>`
  },
  {
    slug: 'peptider-sport-regler',
    title: 'Peptider och WADA – doping, tävlingsidrott och regler',
    summary: 'För tävlingsidrottare är det avgörande att förstå WADA-reglerna kring peptider. En detaljerad genomgång av förbudslistan och konsekvenserna.',
    category: 'Köp & Lagstatus',
    date: '2026-03-18',
    content: `<p class="article-intro">För tävlingsidrottare är peptider ett minfält. WADA:s förbudslista är täckande och inkluderar de flesta peptider med prestationshöjande potential. Men reglerna är komplexa och undantag finns. Denna guide klargör läget 2026.</p>

<h2>WADA-förbudslistans struktur</h2>
<p>WADA:s förbudslista (uppdateras 1 januari varje år) delar in förbjudna substanser i kategorier:</p>
<ul>
  <li>S0: Icke-godkänd substans</li>
  <li>S1: Anabola agens</li>
  <li>S2: Peptidhormon, tillväxtfaktorer, relaterade substanser och mimetika</li>
  <li>S3: Beta-2 agonister</li>
  <li>S4: Hormoner och metabola modulatorer</li>
</ul>

<h2>S2 – Peptidhormon och relaterade substanser</h2>
<p>Förbjudna under S2 inkluderar (alltid, även utanför tävling):</p>
<ul>
  <li>Erytropoietin (EPO) och liknande</li>
  <li>Tillväxthormon (GH) och GH-frisättande peptider (GHRP)</li>
  <li>IGF-1 och IGF-1 analoger</li>
  <li>Insuliner (utan medicinsk nödvändighet)</li>
  <li>Koriongonadotropin (hCG) hos manliga atleter</li>
  <li>LH och LH-releasers</li>
  <li>ACTH</li>
</ul>

<h2>S0 – Icke-godkända substanser</h2>
<p>S0 fångar upp peptider som inte explicit nämns i S2 men saknar kliniskt godkännande och används för prestationshöjning. BPC-157 och TB-500 hamnar sannolikt under S0 eller S2 beroende på tolkning.</p>

<h2>S4 – Melanokortiner och PT-141</h2>
<p>PT-141 (bremelanotid) och Melanotan II är förbjudna under S4 (Hormoner och metabola modulatorer).</p>

<h2>Vad är INTE förbjudet?</h2>
<ul>
  <li>Kollagenpeptider – kosttillskott, ej förbjudna</li>
  <li>GLP-1-agonister (semaglutide, tirzepatide) – ej förbjudna, men kräver TUE vid diabetes</li>
  <li>Kreatin – inte förbjudet</li>
</ul>

<h2>Therapeutic Use Exemption (TUE)</h2>
<p>Idrottare med legitima medicinska behov av förbjudna substanser kan ansöka om TUE. Processen:</p>
<ol>
  <li>Medicinsk diagnos och dokumentation</li>
  <li>Läkarordinering med specificerat preparat och dos</li>
  <li>Ansökan via ADAMS-systemet</li>
  <li>Granskning av TUE-kommittén</li>
</ol>

<h2>Konsekvenser vid positiv test</h2>
<p>Antidopingöverträdelser hanteras av internationella idrottsförbund och nationella organisationer. Standardpåföljden för en allvarlig first-time violation är 4 år. Reduceras vid icke-medskyldighet eller samarbete.</p>

<div class="info-box"><strong>Osäker?</strong> Använd Global DRO (www.globaldro.com) – en sökmotor som kontrollerar om specifika läkemedel är tillåtna i din idrott och land. Kontakta Swedish Anti-Doping för rådgivning.</div>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> WADA-regler uppdateras årligen. Denna guide reflekterar läget 2026. Konsultera alltid aktuell WADA-förbudslista och Swedish Anti-Doping för bindande information.</div>`
  },
  {
    slug: 'peptider-och-alkohol',
    title: 'Peptider och alkohol – hur alkohol påverkar effekten och säkerheten',
    summary: 'Alkohol påverkar hormonsystemet, leverfunktionen och absorption. Vad betyder det för peptiders verkan och säkerhet?',
    category: 'Säkerhet',
    date: '2026-03-22',
    content: `<p class="article-intro">Alkohol är världens mest konsumerade psykoaktiva substans och påverkar nästan alla hormonsystem i kroppen. Om du kombinerar peptider med alkohol är det viktigt att förstå potentiella interaktioner och ökade risker.</p>

<h2>Alkohols effekter på hormonsystemet</h2>
<p>Akut alkoholkonsumtion påverkar:</p>
<ul>
  <li><strong>GH-axeln:</strong> Kronisk alkohol sänker GH-nivåer; akut intag kan initialt höja GH men följs av suppression</li>
  <li><strong>Kortisol:</strong> Höjer kortisol akut och kroniskt (HPA-aktivering)</li>
  <li><strong>Testosteron:</strong> Sänker testosteron hos män</li>
  <li><strong>IGF-1:</strong> Kronisk alkohol sänker leverns IGF-1-produktion</li>
  <li><strong>Melatonin:</strong> Stör djupsömn och melatonincykeln</li>
</ul>

<h2>Alkohol och GH-stimulerande peptider</h2>
<p>Om du använder ipamorelin, CJC-1295 eller liknande peptider för GH-optimering bör du veta att alkohol:</p>
<ul>
  <li>Stör sömnarkitektur och reducerar djupsömn (slow-wave sleep) – minskar den naturliga nattliga GH-pulsen</li>
  <li>Höjer kortisol som antagoniserar GH</li>
  <li>Reducerar IGF-1 i levern (den viktigaste GH-effektorn)</li>
</ul>
<p>Alkohol underminerar i princip alla fördelar med GH-stimulerande peptidprotokoll.</p>

<h2>Alkohol och leverfunktion</h2>
<p>Levern metaboliserar och/eller eliminerar många substanser. Kronisk alkoholkonsumtion skadar leverfunktionen progressivt (steatohepatit → cirros). Nedsatt leverfunktion:</p>
<ul>
  <li>Minskar IGF-1-produktion (GH kan inte konverteras effektivt)</li>
  <li>Påverkar metabolism av många läkemedel och substanser</li>
  <li>Är en kontraindikation för många läkemedel</li>
</ul>

<h2>GLP-1-agonister och alkohol</h2>
<p>Alkohol kan kombineras med GLP-1-agonister men det finns överväganden:</p>
<ul>
  <li>Alkohol kan förvärra illamående (en vanlig biverkning av GLP-1-agonister)</li>
  <li>Hypoglykemirisk ökar om man äter lite men dricker</li>
  <li>Alkohol är kaloririkt och motverkar viktnedgångsmålet</li>
</ul>

<h2>Generell rekommendation</h2>
<p>Ur ett konsekvensperspektiv är det bäst att minimera eller eliminera alkohol under peptidanvändning. Det gäller särskilt om peptiderna används för:</p>
<ul>
  <li>GH-optimering (alkohol saboterar direkt)</li>
  <li>Vävnadsreparation (alkohol hämmar inflammationsresolution)</li>
  <li>Viktkontroll (alkohol är kaloririkt och stimulerar hunger)</li>
</ul>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Denna information är för utbildningssyfte. Vid riskbruk av alkohol, kontakta din vårdcentral eller Alkohollinjen (020-84 44 48).</div>`
  },
  {
    slug: 'peptider-kvinnor',
    title: 'Peptider för kvinnor – hormonella överväganden och skillnader',
    summary: 'Hormonella skillnader mellan könen påverkar hur peptider verkar. Vad bör kvinnor speciellt tänka på vid GH-peptider, GLP-1 och kollagen?',
    category: 'Säkerhet',
    date: '2026-03-26',
    content: `<p class="article-intro">Biologiska könskillnader är mer genomgripande än vad man länge insåg. Hormonsystemet, metabolism, läkemedelsrespons och riskprofiler skiljer sig åt. För peptider innebär det att vad som gäller för männen inte nödvändigtvis gäller för kvinnor.</p>

<h2>GH-axeln – skillnader mellan könen</h2>
<p>Kvinnor och män har fundamentalt olika GH-sekretionsmönster:</p>
<ul>
  <li><strong>Kvinnor:</strong> Fler och mer oregelbundna GH-pulser, lägre peak GH-amplitud, högre basala IGF-1-nivåer</li>
  <li><strong>Män:</strong> Färre men kraftigare GH-pulser, starkare sömnrelaterad GH-toppp</li>
</ul>
<p>Östrogen förstärker GH-frisättning men minskar leverns IGF-1-respons. Det innebär att kvinnor kan behöva lägre doser av GH-stimulerande peptider för att uppnå optimal effekt.</p>

<h2>Menscykeln och peptiders timing</h2>
<p>Hormonella fluktuationer under menscykeln påverkar:</p>
<ul>
  <li>Vätskeretention (ökar under lutealfas)</li>
  <li>Insulinkänslighet (varierar under cykeln)</li>
  <li>Smärttröskel och inflammation</li>
</ul>
<p>Protokoll bör potentiellt anpassas till menscykeln för optimal effekt och minimal biverkan.</p>

<h2>GLP-1-agonister hos kvinnor</h2>
<p>Semaglutide och tirzepatide fungerar likvärdigt hos båda könen för viktnedgång. Viktigt för premenopausala kvinnor:</p>
<ul>
  <li>GLP-1-agonister är kontraindicerade under graviditet</li>
  <li>Fertilitetspåverkan: viktnedgång kan återställa ovulation hos PCOS-patienter</li>
  <li>Antikonception ska säkras under behandling</li>
</ul>

<h2>Kollagen och hudhälsa</h2>
<p>Kollagenproduktionen sjunker markant under menopausen pga minskat östrogen. Kollagenpeptider är extra relevanta för postmenopausala kvinnor och evidensen för hudeffekter är primärt genomförd på kvinnor.</p>

<h2>Specifika peptider för kvinnors hälsa</h2>
<ul>
  <li><strong>PT-141:</strong> Godkänt i USA specifikt för HSDD hos premenopausala kvinnor</li>
  <li><strong>Kisspeptin:</strong> Undersöks för fertilitetsproblem och HPA-reglering</li>
  <li><strong>Melanotan II:</strong> Kraftigare libidoeffekt hos kvinnor i djurstudier – men är narkotikaklassat i Sverige</li>
</ul>

<h2>Brist på könsspecifika data</h2>
<p>Historiskt har kliniska studier rekryterat fler manliga försökspersoner. Det skapar kunskapsgap om peptiders effekter hos kvinnor. Det är en viktig begränsning att vara medveten om vid tolkning av forskning.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Hormonella interventioner hos kvinnor kräver gynekologisk och/eller endokrinologisk bedömning. Konsultera alltid läkare, särskilt under graviditet, amning eller hormonell behandling.</div>`
  },
  {
    slug: 'peptider-tarm',
    title: 'Peptider och tarmmikrobiom – en ny frontier inom forskning',
    summary: 'Tarmmikrobiomet producerar och svarar på peptider. GLP-1 produceras faktiskt i tarmen. Förstå sambanden mellan tarm, peptider och systemisk hälsa.',
    category: 'Forskning',
    date: '2026-04-02',
    content: `<p class="article-intro">Tarmmikrobiomet – de triljoner bakterier, virus och svampar i vår tarm – är en aktiv metabol partner som interagerar med kroppens peptidsystem på sätt vi bara börjat förstå. Det är ett av de snabbast växande forskningsområdena inom biomedicin.</p>

<h2>Tarmen som hormonellt organ</h2>
<p>Tarmen är faktiskt ett av kroppens största endokrina organ. Enterokromaffina celler och L-celler i tarmepitelet producerar hormonpeptider:</p>
<ul>
  <li><strong>GLP-1</strong> – produceras i L-celler i ileum och colon</li>
  <li><strong>GIP</strong> – produceras i K-celler i duodenum och jejunum</li>
  <li><strong>PYY (Peptide YY)</strong> – mättnadspeptid från L-celler</li>
  <li><strong>Ghrelin</strong> – primärt från magsäcken</li>
  <li><strong>CCK (Cholecystokinin)</strong> – mättnadssignal från duodenum</li>
</ul>

<h2>Mikrobiomet och GLP-1-produktion</h2>
<p>Tarmmikrobiomet påverkar GLP-1-produktionen direkt. Kortkedjade fettsyror (SCFA) – produkter av bakteriell fermentering av fiber – stimulerar GLP-1-frisättning från L-celler. Det förklarar delvis varför fiberrik kost förbättrar blodsockerkontroll.</p>

<h2>BPC-157 och tarmhälsa</h2>
<p>BPC-157 har starka gastroprotektiva effekter dokumenterade i djurstudier. Det skyddar tarmepitelet, minskar inflammation och kan påverka tarmmikrobiomet indirekt. Oralt BPC-157 undersöks för:</p>
<ul>
  <li>Inflammatorisk tarmsjukdom (IBD)</li>
  <li>Magsår</li>
  <li>Läckande tarm (intestinal permeabilitet)</li>
</ul>

<h2>Tarmdysbiosis och systemisk hälsa</h2>
<p>Störd tarmmikrobiomsammansättning (dysbiosis) kopplas till:</p>
<ul>
  <li>Insulinresistens och fetma</li>
  <li>Depression och ångest (tarm-hjärna-axeln)</li>
  <li>Autoimmuna sjukdomar</li>
  <li>Kardiovaskulär sjukdom</li>
</ul>
<p>Peptider som normaliserar tarmfunktion kan ha systemiska effekter via mikrobiommodulering.</p>

<h2>Probiotika och peptidproduktion</h2>
<p>Specifika probiotiska stammar kan öka produktionen av endogena peptider. Lactobacillus reuteri stimulerar oxytocinfrisättning, vilket påverkar socialt beteende. Det är ett fascinerande exempel på mikrobiotapeptidaxeln.</p>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Tarmmikrobiomet-peptidkopplingen är ett aktivt forskningsområde med lovande men preliminär evidens. GI-symtom och tarmsjukdomar kräver medicinsk bedömning. Konsultera läkare.</div>`
  },
  {
    slug: 'peptider-skor',
    title: 'Peptider och sömncykler – djupsömn och melatonin',
    summary: 'Sömn är fundamental för hälsa och hormonell balans. Vilka peptider kan påverka sömnkvaliteten och hur hänger de ihop med melatonin och GH?',
    category: 'Träning & Hälsa',
    date: '2026-04-04',
    content: `<p class="article-intro">Sömn är den biologiska grunden för återhämtning, minne och hormonell balans. Under djupsömn frisätts majoriteten av kroppens tillväxthormon, repareras vävnader och konsolideras minnen. Peptider kan modulera sömnkvaliteten via flera mekanismer.</p>

<h2>Sömnarkitekturens fyra stadier</h2>
<p>En normal sömncykel (~90 minuter) innehåller:</p>
<ul>
  <li>N1: Lätt sömn, insomnandestadiet</li>
  <li>N2: Lätt sömn med sömnspolar och K-komplex</li>
  <li>N3: Djupsömn (slow-wave sleep, SWS) – kritisk för GH och vävnadsreparation</li>
  <li>REM: Drömsömn – kritisk för minne och kognitiv funktion</li>
</ul>
<p>Under de första 2-3 sömnstimmarna dominerar N3 (djupsömn). Under morgonen dominerar REM.</p>

<h2>GH-peptider och djupsömn</h2>
<p>GHRP-peptider, framförallt GHRP-2 och hexarelin, har i studier visat sig:</p>
<ul>
  <li>Öka andelen N3-sömn (slow-wave sleep)</li>
  <li>Förbättra total sömnkvalitet</li>
  <li>Ha direkta sömnmodulerande effekter utöver GH-stimulering</li>
</ul>
<p>Ipamorelin (mer selektivt) verkar primarily via GH-höjning och den synergistiska nattliga GH-pulsen snarare än direkt sömnmodulerande effekt.</p>

<h2>DSIP – Delta Sleep-Inducing Peptide</h2>
<p>DSIP identifierades 1977 av Schönenberger och Monnier ur diencefalonextrakt från sovande kaniner. Det är en nonapeptid som i djurstudier ökar N3-sömn. Humanstudier har gett inkonsistenta resultat. Mekanismen är oklart kartlagd.</p>

<h2>Melatonin – det grundläggande sömnhormonet</h2>
<p>Melatonin är ett hormon producerat av pinealkörteln (tallkottkörteln) som reglerar dygnsrytmen. Det är inte tekniskt en peptid men relaterar till peptidforskning via:</p>
<ul>
  <li>Epithalon normaliserar melatoninproduktion</li>
  <li>DSIP interagerar med melatoninsystemet</li>
  <li>Tallkottkörteln har kopplingar till bredare endokrin reglering</li>
</ul>

<h2>Praktisk sömnoptimering</h2>
<p>Innan experimentella peptider bör du optimera basala faktorer:</p>
<ol>
  <li>Konsekvent sömnschema (viktigast)</li>
  <li>Kylare sovrum (16-18°C)</li>
  <li>Mörkläggning (melatonin supprimeras av ljus)</li>
  <li>Avsluta skärmar 1 timme före sängdags</li>
  <li>Magnesiumglycinate (400-500 mg) 30 min före sömn – evidensbaserat</li>
  <li>Undvik alkohol (minskar N3 dramatiskt)</li>
</ol>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Sömnstörningar kan ha medicinska orsaker som bör utredas. Insomni, sömnapné och parasomnior kräver medicinsk bedömning. Konsultera läkare om du har ihållande sömnproblem.</div>`
  },
  {
    slug: 'peptider-benbyta',
    title: 'Peptider och benmassa – osteoporosperspektiv och forskning',
    summary: 'Benstyrkan påverkas av GH, PTH och specifika peptider. Vad säger forskningen om peptiders roll för benhälsa och osteoporosbehandling?',
    category: 'Forskning',
    date: '2026-04-06',
    content: `<p class="article-intro">Benmassa och benhälsa är en av de mest underdiskuterade aspekterna av hälsooptimering. Osteoporos drabbar var tredje kvinna och var femte man över 50. Peptider är faktiskt intimt involverade i bonemetabolism – både naturligt och potentiellt terapeutiskt.</p>

<h2>Bens remodellering – en kontinuerlig process</h2>
<p>Ben är ett levande vävnad under konstant remodellering:</p>
<ul>
  <li><strong>Osteoklaster</strong> bryter ner ben (resorption)</li>
  <li><strong>Osteoblaster</strong> bygger nytt ben (formation)</li>
</ul>
<p>Balansen styrs av hormoner, mekanisk belastning och peptider. Vid osteoporos dominerar resorption över formation.</p>

<h2>GH/IGF-1-axeln och ben</h2>
<p>GH stimulerar osteoblaster direkt och via IGF-1. Patienter med klinisk GH-brist har lägre benmineraltäthet. Substitutionsbehandling med GH förbättrar bentätheten. Det innebär att GH-stimulerande peptider (ipamorelin, CJC-1295) teoretiskt kan stödja benhälsa via IGF-1-medierad osteoblastaktivering.</p>

<h2>PTH-peptider – godkänd osteoporosbehandling</h2>
<p>Parathormon (PTH) och dess analoger är faktiskt godkända peptidläkemedel för osteoporos:</p>
<ul>
  <li><strong>Teriparatide (Forteo):</strong> PTH(1-34) fragment; godkänt i Sverige för svår osteoporos. Ökar benmassa och minskar frakturrisken signifikant</li>
  <li><strong>Abaloparatide:</strong> PTH-relaterat peptid godkänt i USA för osteoporos</li>
</ul>
<p>Det är ett utmärkt exempel på ett godkänt peptidläkemedel med stark klinisk evidens.</p>

<h2>BPC-157 och skelettvävnad</h2>
<p>BPC-157 har i djurstudier visat effekter på synkondros och bendensitet vid skador. Mekanismerna inkluderar angiogenes (förbättrad benblodförsörjning) och direkta celluläre effekter på osteoblaster.</p>

<h2>Kollagenpeptider och benhälsa</h2>
<p>Kollagen utgör ungefär 30% av benmassan. Studier på kollagenpeptider visar:</p>
<ul>
  <li>Förbättrad benmineraltäthet hos postmenopausala kvinnor</li>
  <li>Minskat intag av benresorptionsmarkörer</li>
  <li>Potentiell synergistisk effekt med kalcium och D-vitamin</li>
</ul>

<h2>Livsstilens kritiska roll</h2>
<p>Starkaste evidens för benhälsa:</p>
<ul>
  <li>Vikttragande träning (vandring, löpning, styrketräning)</li>
  <li>Kalcium och D-vitamin (grundläggande)</li>
  <li>Undvika rökning och överdrivet alkoholintag</li>
  <li>Hormonstatus (östrogen, testosteron) – diskutera med läkare</li>
</ul>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Osteoporos kräver medicinsk utredning och behandling. Teriparatide är receptbelagt. Konsultera reumatolog eller internmedicinare för osteoporosbehandling.</div>`
  },
  {
    slug: 'peptider-fertilitet',
    title: 'Peptider och fertilitet – reproduktiv hälsa och hormonaxlar',
    summary: 'Reproduktiv hälsa regleras av peptider som kisspeptin, GnRH och hCG. Förstå sambanden och hur peptider används kliniskt i fertilitetsmedicin.',
    category: 'Forskning',
    date: '2026-04-07',
    content: `<p class="article-intro">Reproduktiv hälsa och fertilitet styrs i hög grad av peptidhormon. GnRH (gonadotropin-releasing hormone) från hypothalamus är kärnan i det reproduktiva hormonsystemet. Peptider är faktiskt centrala i modern fertilitetsmedicin.</p>

<h2>Reproduktiv axel – HPG-axeln</h2>
<p>Hypothalamo-pituitary-gonadal (HPG)-axeln styrs av peptider:</p>
<ul>
  <li><strong>Kisspeptin</strong> → Hypothalamus frisätter GnRH</li>
  <li><strong>GnRH</strong> → Hypofysen frisätter LH och FSH</li>
  <li><strong>LH och FSH</strong> → Gonader producerar könshormoner och mognar ägg/spermier</li>
</ul>

<h2>Kisspeptin – nyligen identifierad master regulator</h2>
<p>Kisspeptin identifierades som GnRH-regulatorn 2003. Det är ett peptid (54 aminosyror) som krävs för pubertetsstart och menscykeln. Kisspeptin-neuronerna integrerar signaler från miljö, energitillgång och reproduktivt status.</p>
<p>Kisspeptin undersöks nu för:</p>
<ul>
  <li>Hypogonadism och amenorré</li>
  <li>Ovulationsinduktion vid IVF</li>
  <li>Utredning av pubertetsavvikelser</li>
</ul>

<h2>Godkända peptider i fertilitetsmedicin</h2>
<h3>hCG (Koriongonadotropin)</h3>
<p>hCG är ett glykoproteinhormon med liknande funktion som LH. Det används rutinmässigt för ovulationsinduktion vid IVF och är ett godkänt läkemedel.</p>

<h3>GnRH-antagonister och agonister</h3>
<p>Cetrorelix, ganirelix (antagonister) och leuprorelin, buserelin (agonister) är godkända GnRH-peptidläkemedel som används för hormonstimulering och suppressionsprotokoll vid IVF.</p>

<h2>GLP-1-agonister och fertilitet</h2>
<p>En intressant indirekt koppling: GLP-1-agonister förbättrar fertilitet hos PCOS-patienter via viktnedgång och insulinkänslighetsförbättring. PCOS (polycystiskt ovariesyndrom) är den vanligaste orsaken till anovulatorisk infertilitet.</p>

<h2>Peptider att undvika vid graviditet</h2>
<p>De flesta icke-godkända peptider saknar säkerhetsdata för graviditet och ska undvikas:</p>
<ul>
  <li>GLP-1-agonister – kontraindicerade under graviditet</li>
  <li>GH-stimulerande peptider – undvik utan medicinsk indikation</li>
  <li>BPC-157, TB-500 – säkerhetsdata saknas för graviditet</li>
</ul>

<div class="disclaimer-box"><strong>Ansvarsfriskrivning:</strong> Fertilitetsproblem kräver utredning av gynekolog och reproduktionsmedicinare. Läkemedel under och inför graviditet ska alltid diskuteras med läkare. Konsultera alltid läkare.</div>`
  }
];

export function getBlogArticle2BySlug(slug) {
  return blogArticles2.find(a => a.slug === slug) || null;
}

export function searchBlogArticles2(query) {
  const q = query.toLowerCase();
  return blogArticles2.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.summary.toLowerCase().includes(q) ||
    a.category.toLowerCase().includes(q)
  );
}


// Apply hand-written rewrites (see _content/ and scripts/build-rewrites.py).
applyRewrites(blogArticles2, { addNew: true });
