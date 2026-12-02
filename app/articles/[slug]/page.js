import { notFound } from 'next/navigation';
import Link from 'next/link';
import { articles, getArticleBySlug } from '../../data/articles';
import { guides, getGuideBySlug } from '../../data/guides';
import { blogArticles, getBlogArticleBySlug } from '../../data/blog-articles';
import { blogArticles2, getBlogArticle2BySlug } from '../../data/blog-articles-2';
import PageHero from '../../components/PageHero';
import PartnerBox from '../../components/PartnerBox';
import { PARTNER_BOX_SLUGS, markPartnerLinks } from '../../lib/partners';

// Old auto-generated template articles (only present in data/articles.js) are kept reachable
// but excluded from Google's index until they are rewritten.
function isTemplateOnly(slug) {
  return !getGuideBySlug(slug) && !getBlogArticleBySlug(slug) && !getBlogArticle2BySlug(slug) && !!getArticleBySlug(slug);
}

export async function generateStaticParams() {
  const articleParams = articles.map((a) => ({ slug: a.slug }));
  const guideParams = guides.map((g) => ({ slug: g.slug }));
  const blogParams = blogArticles.map((b) => ({ slug: b.slug }));
  const blog2Params = blogArticles2.map((b) => ({ slug: b.slug }));
  return [...articleParams, ...guideParams, ...blogParams, ...blog2Params];
}

export function generateMetadata({ params }) {
  const item = getGuideBySlug(params.slug) || getBlogArticleBySlug(params.slug) || getBlogArticle2BySlug(params.slug) || getArticleBySlug(params.slug);
  if (!item) return { title: 'Artikel hittades inte – Peptidinfo' };

  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `https://peptidinfo.se/articles/${item.slug}` },
    ...(isTemplateOnly(params.slug) ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title: `${item.title} | Peptidinfo`,
      description: item.summary,
      url: `https://peptidinfo.se/articles/${item.slug}`,
      siteName: 'Peptidinfo',
      type: 'article',
      locale: 'sv_SE',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${item.title} | Peptidinfo`,
      description: item.summary,
    },
  };
}

export default function ArticlePage({ params }) {
  const item = getGuideBySlug(params.slug) || getBlogArticleBySlug(params.slug) || getBlogArticle2BySlug(params.slug) || getArticleBySlug(params.slug);
  if (!item) notFound();

  const isGuide = !!item.date;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: item.title,
    description: item.summary,
    datePublished: item.date || '2026-01-01',
    dateModified: item.updated || item.date || '2026-01-01',
    author: { '@type': 'Organization', name: 'Peptidinfo', url: 'https://peptidinfo.se' },
    publisher: { '@type': 'Organization', name: 'Peptidinfo', url: 'https://peptidinfo.se' },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://peptidinfo.se/articles/${item.slug}`,
    },
  };

  const pills = [
    ...(item.category ? [item.category] : []),
    ...(item.updated
      ? ['Uppdaterad ' + new Date(item.updated).toLocaleDateString('sv-SE', { year: 'numeric', month: 'long', day: 'numeric' })]
      : item.date ? [new Date(item.date).toLocaleDateString('sv-SE', { year: 'numeric', month: 'long' })] : []),
    'Peptidinfo Redaktion',
  ];

  return (
    <main>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>

      <PageHero
        breadcrumb={[
          { label: 'Start', href: '/' },
          isGuide
            ? { label: 'Peptidguider', href: '/guides' }
            : { label: 'Artiklar', href: '/#articles' },
          { label: item.title.length > 50 ? item.title.slice(0, 50) + '…' : item.title },
        ]}
        badge={item.category || (isGuide ? 'Peptidguide' : 'Artikel')}
        title={item.title}
        subtitle={item.summary}
        pills={pills}
        theme={isGuide ? 'green' : 'blue'}
      />

      <div className="container">
        <article className="article-page">
          <div className="article-content" dangerouslySetInnerHTML={{ __html: markPartnerLinks(item.content) }} />

          {PARTNER_BOX_SLUGS.has(item.slug) && <PartnerBox />}

          <footer className="article-footer">
            <div className="disclaimer-box">
              <strong>Ansvarsfriskrivning:</strong> Peptidinfo har kommersiella samarbeten med butiker; partnerlänkar är märkta och påverkar inte artiklarnas innehåll (<Link href="/redaktionell-policy">redaktionell policy</Link>). Innehållet på Peptidinfo är uteslutande för utbildningssyfte och vetenskaplig information. Det utgör inte medicinsk rådgivning och ersätter inte konsultation med legitimerad läkare eller annan behörig vårdpersonal. Konsultera alltid en läkare innan du använder något ämne eller substans som diskuteras på denna webbplats.
            </div>
            <div className="article-nav">
              <Link href={isGuide ? '/guides' : '/'} className="btn-back">
                ← {isGuide ? 'Alla peptidguider' : 'Tillbaka till startsidan'}
              </Link>
            </div>
          </footer>
        </article>
      </div>
    </main>
  );
}
