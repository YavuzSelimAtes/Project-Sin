// app/sitemap.xml/route.js

export async function GET() {
  const xml = `
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.arabasahibiyapar.com</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://www.arabasahibiyapar.com/kimeviarabasiolsunistemezki</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
`.trim();

  return new Response(xml, {
    headers: {
      'Content-Type': 'text/xml; charset=utf-8',
    },
  });
}