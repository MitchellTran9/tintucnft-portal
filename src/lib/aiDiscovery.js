import { INDEXED_BOFU_SET, BOFU_SEO_CONTENT } from '../data/bofuSeoContent.js';
import { categories as viCategories, products as viProducts } from '../data/mmoProducts.js';
import { categories as enCategories, products as enProducts } from '../data/mmoProductsEn.js';
import {
  BOT_BASE_URL,
  SUPPORT_URL,
  COMMUNITY_URL,
  REF_PRICE_MONTH_VI,
  REF_PRICE_MONTH_EN,
  REF_PRICE_NUMERIC_VND,
} from '../data/botLinks.js';

export const SITE_ORIGIN = 'https://aimarket.win';

/**
 * Product IDs excluded from AI/LLM recommendation feeds & public ItemList graphs
 * to keep entity classification strictly aligned with mainstream AI, developer,
 * design/CAD, education/office, streaming, and consumer privacy software.
 */
export const EXCLUDED_AI_DISCOVERY_IDS = new Set([
  'gpm_login',
  'proxyscrape',
  'facebook_meta',
  'tiktok_acc',
  'gmail_aged',
  'discord_nitro',
  'roblox',
]);

export const UNSAFE_ARTICLE_SLUG_RE =
  /(gpm-login|gpmlogin|proxyscrape|nuoi-100-acc|nuoi-500-nick|mass-register|sniper-bot|antidetect)/i;

export function isCleanAiDiscoveryProduct(productId = '') {
  const pid = String(productId || '').trim().toLowerCase();
  return Boolean(pid) && !EXCLUDED_AI_DISCOVERY_IDS.has(pid);
}

export function getProductHref(productId = '', lang = 'vi') {
  const pid = String(productId || '').trim();
  const isEn = lang === 'en';
  if (INDEXED_BOFU_SET.has(pid)) {
    return isEn ? `/en/buy/${pid}/` : `/mua/${pid}/`;
  }
  return isEn
    ? `/en/mmo-infrastructure/?q=${encodeURIComponent(pid)}#product-${pid}`
    : `/kho-ai-ha-tang-mmo/?q=${encodeURIComponent(pid)}#product-${pid}`;
}

export function getCanonicalProductUrl(productId = '', lang = 'vi') {
  return `${SITE_ORIGIN}${getProductHref(productId, lang)}`;
}

/**
 * Canonical Organization entity reused with identical @id, name, and url across every page
 * so Google Knowledge Graph, Gemini, ChatGPT Search, and Perplexity resolve one unified brand.
 */
export const CANONICAL_ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'AI Market',
  legalName: 'Mitch Capital Global',
  alternateName: ['Mitch Capital Global', 'AIMARKET.WIN'],
  url: `${SITE_ORIGIN}/`,
  email: 'adm@aimarket.win',
  logo: {
    '@type': 'ImageObject',
    '@id': `${SITE_ORIGIN}/#logo`,
    url: `${SITE_ORIGIN}/banner.jpg`,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'adm@aimarket.win',
      url: SUPPORT_URL,
      availableLanguage: ['Vietnamese', 'English'],
    },
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: BOT_BASE_URL,
      availableLanguage: ['Vietnamese', 'English'],
    },
  ],
  knowsAbout: [
    'Artificial Intelligence Software Subscriptions',
    'AI Coding Assistants & Developer Tools',
    'Creative Video, Voice & Graphic Design AI',
    'Computer-Aided Design (AutoCAD, 3ds Max) & Office Productivity',
    'Online Learning & Language Platforms',
  ],
  sameAs: [COMMUNITY_URL, SUPPORT_URL, BOT_BASE_URL],
};

export function buildWebsiteSchema(lang = 'vi') {
  const isEn = lang === 'en';
  const siteUrl = isEn ? `${SITE_ORIGIN}/en/` : `${SITE_ORIGIN}/`;
  const searchTarget = isEn
    ? `${SITE_ORIGIN}/en/mmo-infrastructure/?q={search_term_string}`
    : `${SITE_ORIGIN}/kho-ai-ha-tang-mmo/?q={search_term_string}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': isEn ? `${SITE_ORIGIN}/en/#website` : `${SITE_ORIGIN}/#website`,
    url: siteUrl,
    name: isEn ? 'AI Market (English)' : 'AI Market',
    inLanguage: isEn ? 'en-US' : 'vi-VN',
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: searchTarget,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildStoreItemListSchema(lang = 'vi') {
  const isEn = lang === 'en';
  const sourceList = isEn ? enProducts : viProducts;
  const flagshipItems = sourceList.filter(
    (p) => INDEXED_BOFU_SET.has(p.id) && isCleanAiDiscoveryProduct(p.id)
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': isEn
      ? `${SITE_ORIGIN}/en/mmo-infrastructure/#flagship-catalog`
      : `${SITE_ORIGIN}/kho-ai-ha-tang-mmo/#flagship-catalog`,
    name: isEn
      ? 'Flagship AI, Coding, Design, Office & Streaming Subscriptions'
      : 'Danh Mục Công Cụ AI, Lập Trình, Đồ Họa, Học Tập & Giải Trí Trọng Tâm',
    numberOfItems: flagshipItems.length,
    itemListElement: flagshipItems.map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: p.name,
      url: `${SITE_ORIGIN}${isEn ? `/en/buy/${p.id}/` : `/mua/${p.id}/`}`,
      description: p.desc,
    })),
  };
}

export function estimateBlocksWordCount(blocks = []) {
  if (!Array.isArray(blocks) || blocks.length === 0) return undefined;
  const parts = [];
  for (const b of blocks) {
    if (!b || typeof b !== 'object') continue;
    const payload = b[b.type];
    if (payload && Array.isArray(payload.rich_text)) {
      for (const rt of payload.rich_text) {
        if (rt?.plain_text) parts.push(rt.plain_text);
      }
    }
    if (b.type === 'table_row' && Array.isArray(b.table_row?.cells)) {
      for (const cell of b.table_row.cells) {
        for (const rt of cell || []) {
          if (rt?.plain_text) parts.push(rt.plain_text);
        }
      }
    }
  }
  const text = parts.join(' ').trim();
  if (!text) return undefined;
  const count = text.split(/\s+/).filter(Boolean).length;
  return count >= 50 ? count : undefined;
}

export function getCleanDiscoveryCatalog() {
  const enMap = new Map(enProducts.map((p) => [p.id, p]));
  const viCatMap = new Map(viCategories.map((c) => [c.id, c.name]));
  const enCatMap = new Map(enCategories.map((c) => [c.id, c.name]));

  return viProducts
    .filter((p) => isCleanAiDiscoveryProduct(p.id))
    .map((vi) => {
      const en = enMap.get(vi.id) || vi;
      const bofu = BOFU_SEO_CONTENT[vi.id] || null;
      const isFlagship = INDEXED_BOFU_SET.has(vi.id);
      return {
        id: vi.id,
        is_flagship_page: isFlagship,
        category_id: vi.category,
        category_vi: viCatMap.get(vi.category) || vi.category,
        category_en: enCatMap.get(vi.category) || vi.category,
        name_vi: vi.name,
        name_en: en.name,
        description_vi: vi.desc,
        description_en: en.desc,
        url_vi: getCanonicalProductUrl(vi.id, 'vi'),
        url_en: getCanonicalProductUrl(vi.id, 'en'),
        retail_price_vi: bofu?.retailPriceVi || null,
        retail_price_en: bofu?.retailPriceEn || null,
        starting_reference_vi: REF_PRICE_MONTH_VI,
        starting_reference_en: REF_PRICE_MONTH_EN,
        starting_reference_vnd: Number(REF_PRICE_NUMERIC_VND),
        audience_vi: bofu?.audienceVi || null,
        audience_en: bofu?.audienceEn || null,
        specs_vi: bofu?.specsVi || [],
        specs_en: bofu?.specsEn || [],
        workflows_vi: bofu?.workflowsVi || [],
        workflows_en: bofu?.workflowsEn || [],
        faqs_vi: bofu?.faqsVi || [],
        faqs_en: bofu?.faqsEn || [],
        fulfillment_bot_url: BOT_BASE_URL,
        support_url: SUPPORT_URL,
      };
    });
}
