import Link from 'next/link';
import PageHero from '../components/PageHero';

export const metadata = {
  title: 'Redaktionell policy – så arbetar Peptidinfo',
  description: 'Hur Peptidinfo väljer källor, bedömer evidens, rättar fel och hanterar kommersiella samarbeten och partnerlänkar.',
  alternates: { canonical: 'https://peptidinfo.se/redaktionell-policy' },
};

export default function EditorialPolicyPage() {
  return (
    <main>
      <PageHero
        breadcrumb={[{ label: 'Start', href: '/' }, { label: 'Redaktionell policy' }]}
        badge="Om oss"
        title="Redaktionell policy"
        subtitle="Så arbetar vi med källor, evidens, rättelser och kommersiella samarbeten."
        pills={['Källhänvisat', 'Evidensgradering', 'Öppen redovisning', 'Uppdaterad december 2026']}
        theme="teal"
      />

      <div className="container">
        <article className="about-article">
          <section className="card">
            <h2>Vårt syfte</h2>
            <p>
              Peptidinfo förklarar vad peptider är, hur de fungerar och vad forskningen faktiskt visar – på
              svenska. Målet är att läsaren ska kunna skilja mellan väldokumenterade effekter, lovande men
              tidiga fynd och ren spekulation.
            </p>
          </section>

          <section className="card">
            <h2>Källor</h2>
            <ul>
              <li>Vi utgår i första hand från publicerade studier i vetenskapliga tidskrifter, systematiska översikter och metaanalyser.</li>
              <li>Vi länkar till källan (oftast PubMed) så att du själv kan kontrollera vad studien visar.</li>
              <li>För lagar och regler hänvisar vi till myndigheter och lagtext, till exempel Läkemedelsverket, Tullverket, WADA och Riksdagens lagdatabas.</li>
              <li>Vi använder inte tillverkares eller butikers marknadsföring som källa för effektpåståenden.</li>
            </ul>
          </section>

          <section className="card">
            <h2>Så bedömer vi evidens</h2>
            <ul>
              <li><strong>Stark evidens:</strong> flera randomiserade, kontrollerade studier på människor eller metaanalyser.</li>
              <li><strong>Begränsad evidens:</strong> enstaka eller små humanstudier, eller studier med tydliga begränsningar.</li>
              <li><strong>Tidig evidens:</strong> djurstudier, cellstudier eller mekanistiska resonemang.</li>
            </ul>
            <p>
              Vi skriver ut vilken typ av studie ett påstående bygger på. Resultat från djurförsök beskrivs
              aldrig som bevisad effekt hos människor.
            </p>
          </section>

          <section className="card">
            <h2>Vad vi inte publicerar</h2>
            <ul>
              <li>Doseringsscheman eller instruktioner för egen användning av ämnen som inte är godkända läkemedel.</li>
              <li>Råd som ersätter kontakt med läkare eller annan vårdpersonal.</li>
              <li>Partnerlänkar i anslutning till receptbelagda läkemedel eller ämnen som är narkotika- eller dopningsklassade i Sverige.</li>
            </ul>
          </section>

          <section className="card" id="samarbeten">
            <h2>Samarbeten och partnerlänkar</h2>
            <p>
              Peptidinfo har kommersiella samarbeten med butiker som säljer peptidprodukter i Norden och
              Europa. Samarbetena finansierar driften av webbplatsen. Länkar till samarbetspartners:
            </p>
            <ul>
              <li>är märkta som <strong>partnerlänkar</strong> där de visas,</li>
              <li>är tekniskt markerade som sponsrade länkar (<code>rel=&quot;sponsored&quot;</code>),</li>
              <li>visas bara på sidor där de är relevanta för läsaren.</li>
            </ul>
            <p>
              Samarbetspartners har inget inflytande över vilka ämnen vi skriver om eller vad artiklarna
              säger. Vi redovisar risker, biverkningar och svag evidens även för ämnen som våra partners säljer.
            </p>
          </section>

          <section className="card">
            <h2>Uppdateringar och rättelser</h2>
            <p>
              Artiklar uppdateras när ny forskning publiceras eller regler ändras, och datumet för senaste
              uppdatering visas i artikeln. Har du hittat ett fel?{' '}
              <Link href="/kontakt">Kontakta oss</Link> – vi rättar fel så snart vi kan.
            </p>
          </section>

          <section className="card">
            <h2>Medicinsk information</h2>
            <p>
              Innehållet på Peptidinfo är allmän information för utbildningssyfte. Det är inte medicinsk
              rådgivning. Kontakta alltid läkare eller apotek innan du använder något läkemedel eller
              kosttillskott.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
