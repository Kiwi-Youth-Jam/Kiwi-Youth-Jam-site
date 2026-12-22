import type { RequestHandler } from './$types';

export const prerender = true;
const SITE_URL = 'https://kiwiyouthjam.org';

const pages = [
    '/',
    '/gallery',
    '/about',
    '/contact',
    '/sponsors',
    '/privacy',
    '/conduct',
    '/safeguarding',
    '/ai',
    '/faq'
];

export const GET: RequestHandler = async () => {
  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages
    .map(
      (page) => `
  <url>
    <loc>${SITE_URL}${page}</loc>
    <changefreq>monthly</changefreq>
  </url>`
    )
    .join('')}
</urlset>`.trim();

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml'
    }
  });
};