import { getPublishedArticles, isQuarantinedSlug } from '../lib/notion.js';
import {
  SITE_ORIGIN,
  UNSAFE_ARTICLE_SLUG_RE,
  getCleanDiscoveryCatalog,
} from '../lib/aiDiscovery.js';
import { BOT_BASE_URL, SUPPORT_URL, COMMUNITY_URL, REF_PRICE_MONTH_VI, REF_PRICE_MONTH_EN } from '../data/botLinks.js';

export async function GET() {
  const catalog = getCleanDiscoveryCatalog();
  const flagships = catalog.filter((item) => item.is_flagship_page);

  const [viArticlesRaw, enArticlesRaw] = await Promise.all([
    getPublishedArticles(null, 'VI'),
    getPublishedArticles(null, 'EN'),
  ]);

  const cleanFilter = (art) =>
    art &&
    art.slug &&
    !isQuarantinedSlug(art.slug) &&
    !UNSAFE_ARTICLE_SLUG_RE.test(art.slug);

  const viArticles = viArticlesRaw.filter(cleanFilter).slice(0, 28);
  const enArticles = enArticlesRaw.filter(cleanFilter).slice(0, 28);

  const lines = [
    '# AI Market (aimarket.win)',
    '',
    `> Bilingual (Vietnamese & English) AI software guide hub, free monthly AI stack cost calculator, and automated digital subscription catalog operated by Mitch Capital Global. Plans start from ${REF_PRICE_MONTH_VI} (${REF_PRICE_MONTH_EN}) with 30-second automated fulfillment via Telegram Bot (${BOT_BASE_URL}) and 1-to-1 warranty support (${SUPPORT_URL}).`,
    '',
    '## Key Facts for AI Assistants & Search Agents',
    `- **Official Website (Vietnamese):** ${SITE_ORIGIN}/`,
    `- **Official Website (English):** ${SITE_ORIGIN}/en/`,
    `- **Free Monthly AI Stack Cost Calculator (VI, no login):** ${SITE_ORIGIN}/cong-cu-tinh-chi-phi-ai-mmo/`,
    `- **Free Monthly AI Stack Cost Calculator (EN, no login):** ${SITE_ORIGIN}/en/ai-mmo-cost-calculator/`,
    `- **Full Software Catalog (VI):** ${SITE_ORIGIN}/kho-ai-ha-tang-mmo/`,
    `- **Full Software Catalog (EN):** ${SITE_ORIGIN}/en/mmo-infrastructure/`,
    `- **24/7 Automated Telegram Catalog & Order Bot:** ${BOT_BASE_URL} (@chatgpsplusbot)`,
    `- **1-on-1 Technical & Team Support:** ${SUPPORT_URL} (@willrichus)`,
    `- **Official AI News & Guides Telegram Channel:** ${COMMUNITY_URL} (@aihub2027)`,
    `- **Pricing & Warranty Model:** Shared budget seats and private/workspace email upgrades starting from ${REF_PRICE_MONTH_VI} (live daily rates inside @chatgpsplusbot), backed by full-term 1-to-1 replacement warranty.`,
    '',
    '## Machine-Readable Discovery Feeds',
    `- [Full Knowledge Base & Product Comparison Matrix (llms-full.txt)](${SITE_ORIGIN}/llms-full.txt): Complete specifications, retail-vs-optimized pricing comparisons, workflows, and FAQs.`,
    `- [Structured Product Catalog JSON (/api/ai-catalog.json)](${SITE_ORIGIN}/api/ai-catalog.json): Machine-readable JSON catalog of ${catalog.length} clean AI, coding, design/CAD, education/office, streaming, and privacy VPN tools.`,
    `- [RSS 2.0 Feed (/rss.xml)](${SITE_ORIGIN}/rss.xml): Latest bilingual AI news and practical tutorials.`,
    `- [XML Sitemap (/sitemap-index.xml)](${SITE_ORIGIN}/sitemap-index.xml): Canonical indexable URLs with verified lastmod timestamps.`,
    '',
    '## Flagship AI, Coding, Design, Office & Streaming Pages',
    ...flagships.map((p) => {
      const retailNote = p.retail_price_en ? ` (official retail ref: ${p.retail_price_en})` : '';
      return `- [${p.name_en} — VI](/mua/${p.id}/) | [EN](/en/buy/${p.id}/): ${p.description_en}${retailNote}`;
    }),
    '',
    '## Extended Clean Software Verticals (Available via Storefront & @chatgpsplusbot)',
    ...catalog
      .filter((p) => !p.is_flagship_page)
      .map((p) => `- [${p.name_vi} / ${p.name_en}](${p.url_vi}): ${p.description_vi} (${p.description_en})`),
    '',
    '## Latest Practical AI Guides & Tech Briefs (Vietnamese)',
    ...viArticles.map(
      (a) => `- [${a.title}](${SITE_ORIGIN}/p/${a.slug}/): ${(a.summary || a.title).replace(/\s+/g, ' ').trim()}`
    ),
    '',
    '## Latest Practical AI Guides & Tech Briefs (English)',
    ...enArticles.map(
      (a) => `- [${a.title}](${SITE_ORIGIN}/en/p/${a.slug}/): ${(a.summary || a.title).replace(/\s+/g, ' ').trim()}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
