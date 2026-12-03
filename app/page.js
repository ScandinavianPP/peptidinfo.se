'use client';

import Link from 'next/link';
import { useState } from 'react';
import { blogArticles, searchBlogArticles } from './data/blog-articles';
import { blogArticles2, searchBlogArticles2 } from './data/blog-articles-2';
import { guides as guideList, searchGuides } from './data/guides';
import SourceLogos from './components/SourceLogos';
import PartnerBox from './components/PartnerBox';

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className={`home-faq-item${isOpen ? ' open' : ''}`}>
      <button className="home-faq-q" onClick={onToggle} aria-expanded={isOpen}>
        <span>{question}</span>
        <span className="home-faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && <div className="home-faq-a">{answer}</div>}
    </div>
  );
}

const ICON = {
  book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7" />,
  skin: <><circle cx="12" cy="12" r="8" /><path d="M9 10h.01M15 10h.01M9 15c1.7 1.3 4.3 1.3 6 0" /></>,
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  bandage: <><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)" /><path d="M10.5 10.5h.01M13.5 13.5h.01M13.5 10.5h.01M10.5 13.5h.01" /></>,
  scale: <><path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z" /></>,
  mito: <><ellipse cx="12" cy="12" rx="9" ry="5.5" /><path d="M6 12c1.5-2 3-2 4 0s2.5 2 4 0 2.5-2 4 0" /></>,
  shield: <><path d="M12 21s8-4 8-10V5l-8-3-8 3v6c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></>,
  lab: <><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" /><path d="M7 15h10" /></>,
  gavel: <><path d="M14 4l6 6M11 7l6 6M12.5 5.5l-6 6 3 3 6-6M8 13l-5 5 2 2 5-5M14 21h7" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>,
  cite: <><path d="M7 7h4v4H7zM13 7h4v4h-4zM7 11c0 3-1 5-3 6M13 11c0 3-1 5-3 6" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>,
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICON[name]}</svg>
  );
}

const TOPICS = [
  { icon: 'book', title: 'Vad är peptider?', desc: 'Grunderna: aminosyror, struktur och hur peptider verkar i kroppen.', slug: 'vad-ar-peptider', tag: 'Börja här' },
  { icon: 'skin', title: 'GHK-Cu (kopparpeptid)', desc: 'Forskningen om kopparpeptider för hud, rynkor och hår.', slug: 'ghk-cu-guide', tag: 'Hud' },
  { icon: 'drop', title: 'Kollagenpeptider', desc: 'Vad studierna visar om elasticitet, fukt och rynkor.', slug: 'kollagen-och-hudforyngring', tag: 'Hud' },
  { icon: 'bandage', title: 'BPC-157', desc: 'Vävnadsläkning i djurstudier – och vad vi inte vet om människor.', slug: 'bpc-157-guide', tag: 'Återhämtning' },
  { icon: 'scale', title: 'GLP-1 och semaglutid', desc: 'Hur GLP-1-läkemedel fungerar och vad de kliniska studierna visar.', slug: 'glp1-receptoragonister', tag: 'Metabolism' },
  { icon: 'mito', title: 'MOTS-c', desc: 'Mitokondriell peptid och forskningen om metabolism och åldrande.', slug: 'mots-c-guide', tag: 'Longevity' },
  { icon: 'shield', title: 'Biverkningar och risker', desc: 'Vad forskningen säger om säkerhet och kända biverkningar.', slug: 'peptider-biverkningar', tag: 'Säkerhet' },
  { icon: 'lab', title: 'Analyscertifikat (COA)', desc: 'Så läser du ett COA och bedömer renhet och kvalitet.', slug: 'vad-ar-coa', tag: 'Kvalitet' },
  { icon: 'gavel', title: 'Lagar och import', desc: 'Vad Tullverket och Läkemedelsverket säger om peptider.', slug: 'tullverket-import', tag: 'Regler' },
];

const PRINCIPLES = [
  { icon: 'cite', title: 'Källhänvisat', desc: 'Påståenden länkas till studier på PubMed och till myndighetskällor.' },
  { icon: 'layers', title: 'Evidensgraderat', desc: 'Vi skiljer på humanstudier, djurstudier och mekanistiska data.' },
  { icon: 'refresh', title: 'Uppdateras löpande', desc: 'Artiklar ses över när ny forskning publiceras eller regler ändras.' },
  { icon: 'eye', title: 'Öppen redovisning', desc: 'Vi redovisar våra samarbeten och märker partnerlänkar tydligt.', href: '/redaktionell-policy' },
];

const FAQ = [
  { q: 'Vad är peptider?', a: 'Peptider är korta kedjor av aminosyror – samma byggstenar som proteiner, men kortare. I kroppen fungerar många peptider som signalämnen, till exempel hormoner som insulin och GLP-1.' },
  { q: 'Är peptider lagliga i Sverige?', a: (<>
      Det beror på vad peptiden är. "Forskningspeptid" är ingen juridisk kategori – märkningen "research use only" avgör inte vilka regler som gäller.
      En peptid kan vara ett godkänt läkemedel (receptbelagt, säljs via apotek), ett icke godkänt läkemedel (får inte säljas eller beställas till Sverige),
      ett dopningsmedel (förbjudet att föra in, sälja, inneha och använda), en kosmetisk ingrediens eller ett kosttillskott.{' '}
      <Link href="/articles/forskningspeptider-lagar-eu">Läs vår genomgång av vad som gäller i Sverige och EU</Link> för att sälja, beställa, inneha och forska på peptider.
    </>) },
  { q: 'Får jag beställa peptider från en butik i ett annat EU-land?', a: (<>
      Om peptiden räknas som läkemedel får du som privatperson bara beställa den om den är godkänd i säljlandet, köpt på apotek eller motsvarande
      och godkänd och receptfri i Sverige – eller förskriven av en behörig förskrivare. Från länder utanför EES är det förbjudet.
      Kosmetika och kosttillskott gäller andra regler.{' '}
      <Link href="/articles/forskningspeptider-lagar-eu">Läs mer om reglerna</Link>.
    </>) },
  { q: 'Hur säkra är peptider?', a: 'Säkerheten varierar kraftigt. Godkända läkemedel har studerats i stora kliniska prövningar, medan många andra peptider främst har studerats på djur. Vi redovisar kända biverkningar och evidensläget i varje artikel.' },
  { q: 'Hur vet jag att informationen stämmer?', a: 'Varje artikel har en källförteckning med länkar till studierna, så att du själv kan kontrollera. I vår redaktionella policy beskriver vi hur vi väljer källor och bedömer evidens.' },
  { q: 'Ger ni medicinska råd?', a: 'Nej. Peptidinfo är en kunskapsbas för utbildningssyfte. Kontakta alltid läkare eller apotek innan du använder läkemedel eller kosttillskott.' },
];

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [openFAQ, setOpenFAQ] = useState(0);

  const latest = [...blogArticles2, ...blogArticles].slice(0, 6);
  const results = query.trim().length > 1
    ? dedupe([...searchGuides(query), ...searchBlogArticles2(query), ...searchBlogArticles(query)])
        .sort((a, b) => titleHit(b, query) - titleHit(a, query))
        .slice(0, 12)
    : null;
  const total = new Set([...guideList, ...blogArticles2, ...blogArticles].map((a) => a.slug)).size;

  return (
    <main className="home">
      {/* ── Hero ── */}
      <section className="home-hero">
        <div className="home-hero-bg" aria-hidden="true">
          <svg viewBox="0 0 600 600">
            <g fill="none" stroke="rgba(120,200,255,0.18)" strokeWidth="1.5">
              <path d="M300 80l90 52v104l-90 52-90-52V132z" />
              <path d="M390 236l90 52v104l-90 52-90-52V288z" />
              <path d="M210 236l90 52v104l-90 52-90-52V288z" />
            </g>
            <g fill="rgba(120,200,255,0.55)">
              {[[300,80],[390,132],[390,236],[300,288],[210,236],[210,132],[480,288],[480,392],[390,444],[300,392],[210,444],[120,392],[120,288]].map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r="5" />))}
            </g>
          </svg>
        </div>
        <div className="container home-hero-inner">
          <span className="home-eyebrow">Kunskapsbas om peptider</span>
          <h1>Peptider förklarade – <span>med forskningen som grund</span></h1>
          <p className="home-lead">
            Peptidinfo går igenom vad peptider är, hur de verkar och vad studierna faktiskt visar.
            Tydligt, källhänvisat och utan överdrifter.
          </p>

          <div className="home-search" role="search">
            <Icon name="search" />
            <input
              type="search"
              placeholder="Sök efter en peptid, t.ex. GHK-Cu, BPC-157 eller kollagen…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Sök artiklar"
            />
          </div>

          {results && (
            <div className="home-results" aria-live="polite">
              <p className="home-results-count">{results.length} träffar för ”{query}”</p>
              {results.length === 0 ? (
                <p className="home-results-empty">Inga träffar. Prova ett annat sökord eller <Link href="/guides">bläddra bland guiderna</Link>.</p>
              ) : (
                <ul>
                  {results.map((a) => (
                    <li key={a.slug}><Link href={`/articles/${a.slug}`}>{a.title}</Link></li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="home-cta">
            <Link href="/vad-ar-peptider" className="home-btn home-btn-primary">Börja med grunderna</Link>
            <Link href="/guides" className="home-btn home-btn-ghost">Utforska alla guider</Link>
          </div>

          <dl className="home-stats">
            <div><dt>{total}+</dt><dd>artiklar och guider</dd></div>
            <div><dt>PubMed</dt><dd>länkade studier</dd></div>
            <div><dt>3 nivåer</dt><dd>evidensgradering</dd></div>
          </dl>
        </div>
      </section>

      {/* ── Sources ── */}
      <SourceLogos />

      {/* ── Topics ── */}
      <section className="home-section">
        <div className="container">
          <div className="home-head">
            <span className="home-kicker">Populära ämnen</span>
            <h2>Hitta rätt direkt</h2>
            <p>De mest lästa guiderna – från grunderna till specifika peptider, säkerhet och regler.</p>
          </div>
          <div className="home-topics">
            {TOPICS.map((t) => (
              <Link key={t.slug} href={`/articles/${t.slug}`} className="home-topic">
                <span className="home-topic-icon"><Icon name={t.icon} /></span>
                <span className="home-topic-tag">{t.tag}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <span className="home-topic-more">Läs guiden →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we work ── */}
      <section className="home-section home-soft">
        <div className="container">
          <div className="home-head center">
            <span className="home-kicker">Så arbetar vi</span>
            <h2>Information du kan kontrollera</h2>
          </div>
          <div className="home-principles">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="home-principle">
                <span className="home-principle-icon"><Icon name={p.icon} /></span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                {p.href && <Link href={p.href}>Läs vår redaktionella policy →</Link>}
              </div>
            ))}
          </div>

          <div className="home-evidence">
            <div className="home-evidence-text">
              <h3>Vad betyder evidensnivåerna?</h3>
              <p>I våra guider anger vi vilken typ av forskning ett påstående bygger på – så att du kan se skillnad på bevisad effekt och lovande hypoteser.</p>
            </div>
            <ul className="home-evidence-levels">
              <li><span className="lvl lvl-strong" />Stark – flera humanstudier eller metaanalyser</li>
              <li><span className="lvl lvl-limited" />Begränsad – små eller enstaka humanstudier</li>
              <li><span className="lvl lvl-early" />Tidig – djur-, cell- eller mekanistiska studier</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Latest ── */}
      <section className="home-section">
        <div className="container">
          <div className="home-head row">
            <div>
              <span className="home-kicker">Senaste artiklarna</span>
              <h2>Nytt i kunskapsbasen</h2>
            </div>
            <Link href="/guides" className="home-link-all">Alla guider →</Link>
          </div>
          <div className="home-articles">
            {latest.map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`} className="home-article">
                {a.category && <span className="home-article-cat">{a.category}</span>}
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="home-section home-soft">
        <div className="container home-faq">
          <div className="home-head">
            <span className="home-kicker">Vanliga frågor</span>
            <h2>Frågor och svar</h2>
            <p>Hittar du inte svaret? Se vår <Link href="/faq">fullständiga FAQ</Link> eller <Link href="/kontakt">kontakta oss</Link>.</p>
          </div>
          <div>
            {FAQ.map((f, i) => (
              <FAQItem key={i} question={f.q} answer={f.a} isOpen={openFAQ === i}
                onToggle={() => setOpenFAQ(openFAQ === i ? null : i)} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Partners ── */}
      <section className="home-section home-partners">
        <div className="container">
          <PartnerBox />
        </div>
      </section>

      <div className="container">
        <p className="home-disclaimer">
          <strong>Ansvarsfriskrivning:</strong> Peptidinfo tillhandahåller information i utbildningssyfte och ersätter inte
          medicinsk rådgivning. Kontakta alltid läkare innan du använder läkemedel eller kosttillskott.
        </p>
      </div>
    </main>
  );
}

function titleHit(a, q) {
  return a.title.toLowerCase().includes(q.trim().toLowerCase()) ? 1 : 0;
}

function dedupe(list) {
  const seen = new Set();
  return list.filter((a) => (seen.has(a.slug) ? false : seen.add(a.slug)));
}
