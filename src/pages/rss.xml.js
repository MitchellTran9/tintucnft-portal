import { getPublishedArticles } from '../lib/notion.js';

function escapeXml(str = '') {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const all = await getPublishedArticles(null, 'ALL');
  const items = all.slice(0, 40);
  const nowRfc = new Date().toUTCString();

  const itemXml = items
    .map((art) => {
      const isEn = art.language === 'EN';
      const link = isEn
        ? `https://aimarket.win/en/p/${art.slug}/`
        : `https://aimarket.win/p/${art.slug}/`;
      const pubDate = art.date ? new Date(`${art.date}T08:00:00Z`).toUTCString() : nowRfc;
      return `    <item>
      <title>${escapeXml(art.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(art.category || 'AI Market')}</category>
      <description>${escapeXml(art.summary || art.title)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AI Market (aimarket.win) — Tin AI 24/7 &amp; Hạ Tầng MMO</title>
    <link>https://aimarket.win/</link>
    <atom:link href="https://aimarket.win/rss.xml" rel="self" type="application/rss+xml" />
    <description>Tin tức AI 24/7, hướng dẫn tự động hóa và kho 84+ công cụ AI bản quyền từ Mitch Capital Global.</description>
    <language>vi</language>
    <lastBuildDate>${nowRfc}</lastBuildDate>
${itemXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
