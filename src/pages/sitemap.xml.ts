import type { APIRoute } from 'astro';
import { publishWorkWithUs, tripTypeIds } from '../config';
import { destinationsFrom, getPosts, getProducts, regionsFrom, type BlogPost } from '../lib/content';

function latestMod(entries: BlogPost[]): string | undefined {
  if (!entries.length) return undefined;
  let latest = 0;
  for (const post of entries) {
    const ts = (post.data.updated ?? post.data.date).valueOf();
    if (ts > latest) latest = ts;
  }
  return latest ? new Date(latest).toISOString().slice(0, 10) : undefined;
}

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set site in astro.config.mjs');
  const posts = (await getPosts()).filter((post) => post.data.draft !== true && post.data.sample !== true);
  const products = (await getProducts()).filter((product) => product.data.draft !== true && product.data.sample !== true);
  const places = destinationsFrom(posts);
  const regions = regionsFrom(posts);
  const siteLastMod = latestMod(posts);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/', lastmod: siteLastMod },
    { loc: '/about/' },
    { loc: '/contact/' },
    { loc: '/faq/' },
    { loc: '/privacy/' },
    { loc: '/destinations/', lastmod: siteLastMod },
  ];

  if (products.length > 0) urls.push({ loc: '/shop/' });
  if (publishWorkWithUs) urls.push({ loc: '/work-with-us/' });
  if (posts.length) urls.push({ loc: '/blog/', lastmod: siteLastMod });

  for (const type of tripTypeIds) {
    const typed = posts.filter((post) => post.data.tripType === type);
    if (typed.length) urls.push({ loc: `/blog/type/${type}/`, lastmod: latestMod(typed) });
  }

  for (const region of regions) {
    urls.push({ loc: `/blog/region/${region.slug}/`, lastmod: latestMod(region.posts) });
  }

  for (const post of posts) {
    const modDate = post.data.updated ?? post.data.date;
    urls.push({ loc: `/blog/${post.id}/`, lastmod: modDate.toISOString().slice(0, 10) });
  }
  for (const place of places) {
    urls.push({ loc: `/destinations/${place.slug}/`, lastmod: latestMod(place.posts) });
  }
  for (const product of products) {
    urls.push({ loc: `/shop/${product.id}/`, lastmod: product.data.date.toISOString().slice(0, 10) });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((entry) => {
    const loc = new URL(entry.loc, site).href;
    const lastmod = entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : '';
    return `  <url>\n    <loc>${loc}</loc>${lastmod}\n  </url>`;
  })
  .join('\n')}
</urlset>
`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
