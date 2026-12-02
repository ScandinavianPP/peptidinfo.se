import Link from 'next/link';
import PageHero from '../components/PageHero';

export const metadata = {
  title: 'Om Peptidinfo – Vår mission och metod',
  description: 'Om Peptidinfo – en forskningsbaserad kunskapsbas om peptider på svenska. Så arbetar vi med källor, granskning och samarbeten.',
  openGraph: {
    title: 'Om Peptidinfo',
    description: 'En forskningsbaserad kunskapsbas om peptider på svenska.',
    url: 'https://peptidinfo.se/about',
  },
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        breadcrumb={[{ label: 'Start', href: '/' }, { label: 'Om Peptidinfo' }]}
        badge="Om oss"
        title="Om Peptidinfo"
        subtitle="En forskningsbaserad kunskapsbas om peptider – skriven på svenska, med källhänvisningar och öppen redovisning av våra samarbeten."
        pills={['Källhänvisat', 'Forskningsbaserat', 'På svenska', 'Löpande uppdaterat']}
        theme="teal"
      />

      <div className="container">
        <article className="about-article">

          <section className="card">
            <h2>Vår mission</h2>
            <p>
              Peptidinfo är en kunskapsbas dedikerad till att samla och tillgängliggöra
              högkvalitativ information om peptider, forskning och deras tillämpningar. Vi tror att
              välgrundad kunskap är en förutsättning för informerade beslut.
            </p>
            <p>
              Peptidfältet är spännande och snabbrörligt – men också fyllt med överdrifter, missförstånd
              och marknadsföringsdriven information. Peptidinfo vill vara en motpol: saklig, källhänvisad och
              tydlig med vad forskningen faktiskt visar – och vad den inte visar.
            </p>
          </section>

          <section className="card">
            <h2>Varför Peptidinfo finns</h2>
            <p>Trots ett explosivt intresse för peptider finns det knappt någon kvalitativ information på svenska. Peptidinfo fyller den luckan med:</p>
            <div className="about-grid">
              {[
                { icon: '📚', title: 'Grundad forskning', desc: 'Våra guider hänvisar till publicerade studier, med länkar till PubMed och primärkällor där det finns.' },
                { icon: '🇸🇪', title: 'Skandinaviskt fokus', desc: 'Information om lagstatus i Sverige, svenska resurser och relevant kontext för svenska läsare.' },
                { icon: '🔍', title: 'Sökbar kunskapsbas', desc: '75+ artiklar och guider med sökfunktion för att snabbt hitta rätt information.' },
                { icon: '🔄', title: 'Löpande uppdaterat', desc: 'Ny forskning läggs till kontinuerligt. Vi bevakar kliniska fas-övergångar och publicerade studier.' },
                { icon: '⚖️', title: 'Balanserat perspektiv', desc: 'Vi skiljer tydligt mellan bevisad effekt, lovande data och tidig/spekulativ forskning.' },
                { icon: '🔗', title: 'Öppna källhänvisningar', desc: 'Alla externa källor länkas direkt. Du ska aldrig behöva lita blint på oss.' },
              ].map(item => (
                <div key={item.title} className="about-feature">
                  <span className="about-feature-icon">{item.icon}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h2>Vad vi är – och inte är</h2>
            <div className="about-comparison">
              <div className="about-yes">
                <h3>✓ Vi är</h3>
                <ul>
                  <li>En utbildningsresurs om peptider och peptidforskning</li>
                  <li>Källhänvisade till vetenskaplig litteratur</li>
                  <li>Transparenta om osäkerhet och kunskapsluckor</li>
                  <li>Öppna med våra kommersiella samarbeten</li>
                </ul>
              </div>
              <div className="about-no">
                <h3>✗ Vi är inte</h3>
                <ul>
                  <li>En medicinsk rådgivningstjänst</li>
                  <li>En webshop – vi säljer inga produkter själva</li>
                  <li>Ansvariga för beslut baserade på vår information</li>
                  <li>En ersättning för konsultation med läkare</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="card" id="samarbeten">
            <h2>Samarbeten och partnerlänkar</h2>
            <p>
              Peptidinfo har kommersiella samarbeten med butiker som säljer peptidprodukter i Norden och
              Europa. På vissa sidor visar vi därför tydligt märkta partnerlänkar. Samarbetena finansierar
              driften av webbplatsen.
            </p>
            <p>
              Partnerlänkar påverkar inte vad vi skriver: artiklarna bygger på publicerad forskning, och vi
              redovisar både lovande resultat, svag evidens och risker. Vi visar aldrig partnerlänkar i
              anslutning till receptbelagda läkemedel eller ämnen som är narkotika- eller dopningsklassade i
              Sverige. Läs mer i vår <Link href="/redaktionell-policy">redaktionella policy</Link>.
            </p>
            <p>
              Har du hittat ett fel eller vill föreslå en källa?{' '}
              <Link href="/kontakt">Kontakta oss</Link> – vi rättar och uppdaterar löpande.
            </p>
          </section>

          <section className="card">
            <h2>Utforska webbplatsen</h2>
            <div className="about-nav-grid">
              {[
                { href: '/vad-ar-peptider', label: 'Vad är peptider?', desc: 'Grundläggande guide' },
                { href: '/guides', label: 'Peptidguider', desc: '20 djupgående guider' },
                { href: '/redaktionell-policy', label: 'Redaktionell policy', desc: 'Källor, granskning och samarbeten' },
                { href: '/forskning', label: 'Forskning', desc: 'Evidensnivåer och studier' },
                { href: '/faq', label: 'FAQ', desc: 'Vanliga frågor' },
              ].map(item => (
                <Link key={item.href} href={item.href} className="about-nav-card">
                  <strong>{item.label}</strong>
                  <span>{item.desc}</span>
                </Link>
              ))}
            </div>
          </section>

        </article>
      </div>
    </main>
  );
}
