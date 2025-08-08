import { NextResponse } from 'next/server';

export async function GET() {
  // Здесь можно динамически получать список страниц
  // Пример: только главная страница
  const baseUrl = process.env.SITE_URL || 'http://localhost:3000';
  const urls = [
    '', // главная
    // '/about', '/projects', ... (добавь нужные страницы)
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
    .map(
      (path) => `  <url>\n    <loc>${baseUrl}${path}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${path === '' ? '1.0' : '0.7'}</priority>\n  </url>`
    )
    .join('\n')}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
} 