import { NextResponse } from 'next/server';
import { guides } from '../data/guides';
import { blogArticles } from '../data/blog-articles';
import { blogArticles2 } from '../data/blog-articles-2';

// Only real, editorially written pages are listed. The old auto-generated
// template articles in data/articles.js are noindexed and left out on purpose.
export async function GET() {
  const baseUrl = 'https://peptidinfo.se';

  const staticRoutes = ['/', '/vad-ar-peptider', '/guides', '/forskning', '/faq', '/about', '/redaktionell-policy', '/kontakt'];

  const items = [...guides, ...blogArticles2, ...blogArticles];
  // Slugs that have their own top-level page (the /articles/ URL redirects there).
  const seen = new Set(['vad-ar-peptider']);
  const articleRoutes = [];
  for (const a of items) {
    if (seen.has(a.slug)) continue;
    seen.add(a.slug);
    articleRoutes.push({ loc: `${baseUrl}/articles/${a.slug}`, lastmod: a.updated || a.date });
  }

  const urls = [
    ...staticRoutes.map((p) => `<url><loc>${baseUrl}${p}</loc></url>`),
    ...articleRoutes.map((r) => `<url><loc>${r.loc}</loc>${r.lastmod ? `<lastmod>${r.lastmod}</lastmod>` : ''}</url>`),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new NextResponse(sitemap, { headers: { 'Content-Type': 'application/xml' } });
}
