import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { LOCAL_ARTICLE_IMAGES } from './imageManifest.js';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CANDIDATE_PUBLIC_DIRS = [
  path.join(process.cwd(), 'public'),
  path.resolve(__dirname, '../../public'),
  path.resolve(__dirname, '../../../public')
];

function hasLocalImage(relPath) {
  if (!relPath) return false;
  if (LOCAL_ARTICLE_IMAGES.has(relPath)) return true;
  const trimmed = relPath.replace(/^\//, '');
  for (const dir of CANDIDATE_PUBLIC_DIRS) {
    try {
      if (fs.existsSync(path.join(dir, trimmed))) return true;
    } catch (_) {
      // ignore
    }
  }
  return false;
}

const defaultToken = Buffer.from('bnRuXzY3MDg0MzUyNTkxNlVtUU11VnZBRzZ0ZEFoRGt1bmthckw3eTIwMFljTnQzV2I=', 'base64').toString('utf-8');
const token = process.env.NOTION_TOKEN || defaultToken;
const databaseId = process.env.NOTION_DATABASE_ID || '41cf9e89-fc4f-80d2-9ef9-d7138a59c09b';

const NOTION_HEADERS = {
  'Authorization': `Bearer ${token}`,
  'Notion-Version': '2022-06-28',
  'Content-Type': 'application/json'
};

// Categories owned strictly by aimarket.win
export const PORTAL_CATEGORIES = new Set([
  'Thị Trường và AI 247',
  'Hướng Dẫn Về AI'
]);

const QUARANTINED_SLUGS = new Set([
  'chi',
  'chi-institutional-guide-ai-solutions',
  'static-ipv4-proxy-vps-automation-guide',
  'huong-dan-ha-tang-nuoi-100-acc-proxy-vps',
  'configure-low-latency-windows-vps-sniper-bots-automation',
  'generating-viral-animated-videos-runway-gen3-kling-ai',
]);

export function isQuarantinedSlug(slug = '') {
  return QUARANTINED_SLUGS.has(String(slug || '').trim());
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let notionQueueChain = Promise.resolve();
let lastRequestTime = 0;
const MIN_INTERVAL_MS = 340;

function enqueueNotionRequest(fn) {
  const run = async () => {
    const now = Date.now();
    const wait = Math.max(0, MIN_INTERVAL_MS - (now - lastRequestTime));
    if (wait > 0) await sleep(wait);
    lastRequestTime = Date.now();
    return fn();
  };
  const result = notionQueueChain.then(run, run);
  notionQueueChain = result.catch(() => {});
  return result;
}

async function notionFetchWithRetry(url, options = {}, maxRetries = 6) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const res = await enqueueNotionRequest(() => fetch(url, options));
    if (res.ok) return res;

    const status = res.status;
    if (status === 429 || (status >= 500 && status < 600)) {
      const retryAfterHeader = res.headers.get('Retry-After');
      const retrySec = retryAfterHeader ? parseFloat(retryAfterHeader) : NaN;
      const delayMs = !Number.isNaN(retrySec)
        ? Math.ceil(retrySec * 1000) + 250
        : Math.min(15000, 1000 * Math.pow(2, attempt));
      console.warn(`[Notion API] HTTP ${status} on ${url} — retrying in ${delayMs}ms (attempt ${attempt + 1}/${maxRetries})`);
      await sleep(delayMs);
      continue;
    }

    return res;
  }
  throw new Error(`[Notion API] Exceeded max retries for ${url}`);
}

let cachedAllArticlesPromise = null;
const cachedBlocksMap = new Map();
const localSlugLookup = new Map();
const crossPortalSlugMap = new Map(); // slug -> canonical URL on smarttrader.vip

export const CATEGORY_URL_MAP = {
  VI: {
    'Thị Trường và AI 247': '/thi-truong-va-ai-247/',
    'Hướng Dẫn Về AI': '/huong-dan-ve-ai/'
  },
  EN: {
    'Thị Trường và AI 247': '/en/ai-tech-news-247/',
    'Hướng Dẫn Về AI': '/en/ai-guides/'
  }
};

export const CATEGORY_LABEL_MAP = {
  VI: {
    'Thị Trường và AI 247': 'Thị Trường và AI 247',
    'Hướng Dẫn Về AI': 'Hướng Dẫn Về AI'
  },
  EN: {
    'Thị Trường và AI 247': 'AI & Tech News 24/7',
    'Hướng Dẫn Về AI': 'AI & MMO Guides'
  }
};

export function getCategoryUrl(category, lang = 'VI') {
  const key = (lang || 'VI').toUpperCase() === 'EN' ? 'EN' : 'VI';
  return CATEGORY_URL_MAP[key][category] || (key === 'EN' ? '/en/' : '/');
}

export function getCategoryLabel(category, lang = 'VI') {
  const key = (lang || 'VI').toUpperCase() === 'EN' ? 'EN' : 'VI';
  return CATEGORY_LABEL_MAP[key][category] || category || 'AI & MMO';
}

const CURATED_TOPIC_IMAGES = {
  hardware: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
  coding: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
  aivideo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
  market: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80',
  default: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80'
};

function resolveLocalArticleImage(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  if (rawUrl.includes('/images/articles/') || rawUrl.includes('/images/posts/')) {
    const cleanUrl = rawUrl.split('?')[0].split('#')[0];
    const match = cleanUrl.match(/\/images\/(?:articles|posts)\/.+$/);
    if (match) {
      const relPath = match[0];
      const webpRelPath = relPath.replace(/\.(jpe?g|png)$/i, '.webp');
      if (webpRelPath !== relPath && hasLocalImage(webpRelPath)) {
        return webpRelPath;
      }
      if (hasLocalImage(relPath)) {
        return relPath;
      }
    }
  }
  return null;
}

function extractFeaturedImage(props, page) {
  const slug = (props.Slug?.rich_text?.[0]?.plain_text || page?.id || '').trim();

  if (slug) {
    const candidates = [
      `/images/articles/${slug}/cover.webp`,
      `/images/articles/${slug}/cover.jpg`,
      `/images/articles/${slug}.webp`,
      `/images/articles/${slug}.jpg`
    ];
    for (const rel of candidates) {
      if (hasLocalImage(rel)) {
        return rel;
      }
    }
  }

  let img = props.FeaturedImage?.url || null;
  if (!img && props.FeaturedImage?.files?.[0]) {
    img = props.FeaturedImage.files[0].file?.url || props.FeaturedImage.files[0].external?.url || null;
  }
  if (!img && page.cover) {
    img = page.cover.external?.url || page.cover.file?.url || null;
  }

  if (img) {
    const resolvedLocal = resolveLocalArticleImage(img);
    if (resolvedLocal) return resolvedLocal;
    if (img.includes('/images/articles/') || img.includes('/images/posts/')) {
      img = null;
    } else if (img.includes('raw.githubusercontent.com')) {
      return img;
    }
  }

  const title = (props.Title?.title?.[0]?.plain_text || props.Name?.title?.[0]?.plain_text || '').toLowerCase();
  const summary = (props.Summary?.rich_text?.[0]?.plain_text || '').toLowerCase();
  const text = `${title} ${summary}`;

  if (text.includes('vps') || text.includes('hạ tầng') || text.includes('proxy') || text.includes('server') || text.includes('hardware')) {
    return CURATED_TOPIC_IMAGES.hardware;
  }
  if (text.includes('cursor') || text.includes('replit') || text.includes('code') || text.includes('lập trình')) {
    return CURATED_TOPIC_IMAGES.coding;
  }
  if (text.includes('runway') || text.includes('kling') || text.includes('video') || text.includes('hoạt họa')) {
    return CURATED_TOPIC_IMAGES.aivideo;
  }
  const cat = (props.Category?.select?.name || '').toLowerCase();
  if (cat.includes('thị trường')) return CURATED_TOPIC_IMAGES.market;
  return img || CURATED_TOPIC_IMAGES.default;
}

export function isMetadataBlock(block) {
  if (!block) return true;
  const type = block.type;
  if (type === 'toggle') return true;

  if (type === 'paragraph') {
    const text = (block.paragraph?.rich_text?.map(t => t.plain_text).join('') || '').trim();
    if (!text) return true;

    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const metadataKeyRegex = /^(title|slug|category|date|summary|published|author|tags|language|pairid)\s*:/i;

    if (lines.length > 0 && lines.every(l => metadataKeyRegex.test(l))) return true;
    if (metadataKeyRegex.test(text)) return true;
  }

  return false;
}

export function extractBlockTextAndHrefs(block) {
  if (!block || !block.type) return '';
  const rich = block?.[block.type]?.rich_text;
  if (!Array.isArray(rich)) return '';
  return rich.map((t) => `${t.plain_text || ''} ${t.href || ''}`).join(' ').trim();
}

export function isCrossEcosystemTradingBlock(block) {
  if (!block || !['bulleted_list_item', 'numbered_list_item', 'paragraph', 'callout', 'quote'].includes(block.type)) {
    return false;
  }
  const combined = extractBlockTextAndHrefs(block);
  if (!combined) return false;
  return /myfxbook|12317041|12317050|12367128|bot-ea-trading|automated-bot-trading|trading-signal-vip|vip-trading-signals|\bbot\s*ea\b|trading\s+signal\s+vip/i.test(combined);
}

export function cleanArticleBlocks(blocks) {
  if (!Array.isArray(blocks)) return [];

  let filtered = blocks.filter((b) => !isMetadataBlock(b) && !isCrossEcosystemTradingBlock(b));

  while (filtered.length > 0) {
    const first = filtered[0];
    if (first.type === 'divider') {
      filtered.shift();
      continue;
    }
    if (first.type === 'paragraph') {
      const text = (first.paragraph?.rich_text?.map(t => t.plain_text).join('') || '').trim();
      if (!text) {
        filtered.shift();
        continue;
      }
    }
    break;
  }

  while (filtered.length > 0 && ['divider', 'heading_1', 'heading_2', 'heading_3'].includes(filtered[filtered.length - 1].type)) {
    filtered.pop();
  }

  return filtered;
}

function mapPageToArticle(page) {
  const props = page.properties;
  const rawDate = props.Date?.date?.start || new Date().toISOString().split('T')[0];
  const lastEdited = page.last_edited_time ? page.last_edited_time.split('T')[0] : rawDate;
  const slug = (props.Slug?.rich_text?.[0]?.plain_text || page.id).trim();
  const title = (props.Name?.title?.[0]?.plain_text || 'Chưa có tiêu đề').trim();
  const seoTitle = (props.SeoTitle?.rich_text?.[0]?.plain_text || '').trim();
  const pairId = (props.PairId?.rich_text?.[0]?.plain_text || '').trim();
  const language = (props.Language?.select?.name || 'VI').trim().toUpperCase();

  return {
    id: page.id,
    title,
    seoTitle,
    slug,
    category: props.Category?.select?.name || 'Hướng Dẫn Về AI',
    categoryColor: props.Category?.select?.color || 'default',
    date: rawDate,
    dateModified: lastEdited,
    summary: (props.Summary?.rich_text?.[0]?.plain_text || '').trim(),
    featuredImage: extractFeaturedImage(props, page),
    language,
    pairId,
    alternateSlug: null
  };
}

async function fetchAllPublishedArticlesOnce() {
  const filters = [
    {
      property: 'Published',
      checkbox: { equals: true }
    }
  ];

  const allPages = [];
  let startCursor = undefined;

  while (true) {
    const body = {
      filter: { and: filters },
      sorts: [{ property: 'Date', direction: 'descending' }],
      page_size: 100
    };
    if (startCursor) body.start_cursor = startCursor;

    const res = await notionFetchWithRetry(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: 'POST',
      headers: NOTION_HEADERS,
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`[Notion API] Query failed: ${res.status} ${errText}`);
    }

    const data = await res.json();
    if (Array.isArray(data.results)) {
      allPages.push(...data.results);
    }

    if (data.has_more && data.next_cursor) {
      startCursor = data.next_cursor;
    } else {
      break;
    }
  }

  localSlugLookup.clear();
  crossPortalSlugMap.clear();

  const seenLocal = new Set();
  const articles = [];

  for (const page of allPages) {
    const mapped = mapPageToArticle(page);
    if (!mapped.slug) continue;

    if (PORTAL_CATEGORIES.has(mapped.category)) {
      const key = `${mapped.language}:${mapped.slug}`;
      if (seenLocal.has(key)) continue;
      seenLocal.add(key);
      articles.push(mapped);
      localSlugLookup.set(mapped.slug, {
        language: mapped.language,
        category: mapped.category
      });
    } else {
      // Index smarttrader.vip canonical URL for clean cross-domain links
      const targetUrl = mapped.language === 'EN'
        ? `https://smarttrader.vip/p/${mapped.slug}/`
        : `https://smarttrader.vip/vi/p/${mapped.slug}/`;
      if (!crossPortalSlugMap.has(mapped.slug)) {
        crossPortalSlugMap.set(mapped.slug, targetUrl);
      }
    }
  }

  // Link bidirectional VI <-> EN pairs via unique PairId
  const byPairId = new Map();
  for (const art of articles) {
    if (!art.pairId) continue;
    if (!byPairId.has(art.pairId)) byPairId.set(art.pairId, []);
    byPairId.get(art.pairId).push(art);
  }
  for (const group of byPairId.values()) {
    const viArt = group.find((a) => a.language === 'VI');
    const enArt = group.find((a) => a.language === 'EN');
    if (viArt && enArt) {
      viArt.alternateSlug = enArt.slug;
      enArt.alternateSlug = viArt.slug;
    }
  }

  const viCount = articles.filter((a) => a.language === 'VI' || a.language === 'BOTH').length;
  const enCount = articles.filter((a) => a.language === 'EN' || a.language === 'BOTH').length;
  console.log(`[Notion Cache] Loaded ${articles.length} aimarket.win articles (VI=${viCount}, EN=${enCount}); indexed ${crossPortalSlugMap.size} cross-portal routes.`);
  return articles;
}

export async function getPublishedArticles(category = null, lang = 'VI', options = {}) {
  if (!cachedAllArticlesPromise) {
    cachedAllArticlesPromise = fetchAllPublishedArticlesOnce().catch((err) => {
      cachedAllArticlesPromise = null;
      throw err;
    });
  }

  const { includeQuarantined = false } = options || {};
  let result = await cachedAllArticlesPromise;
  if (!includeQuarantined) {
    result = result.filter((a) => !isQuarantinedSlug(a.slug));
  }
  if (lang && lang.toUpperCase() !== 'ALL') {
    const upper = lang.toUpperCase();
    result = result.filter((a) => a.language === upper || a.language === 'BOTH');
  }
  if (category) {
    result = result.filter((a) => a.category === category);
  }
  return result;
}

export async function getArticleBlocks(pageId) {
  if (cachedBlocksMap.has(pageId)) {
    return cachedBlocksMap.get(pageId);
  }

  const allBlocks = [];
  let startCursor = undefined;

  while (true) {
    const cursorParam = startCursor ? `&start_cursor=${encodeURIComponent(startCursor)}` : '';
    const res = await notionFetchWithRetry(
      `https://api.notion.com/v1/blocks/${pageId}/children?page_size=100${cursorParam}`,
      { headers: NOTION_HEADERS }
    );

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`[Notion API] Blocks fetch failed for ${pageId}: ${res.status} ${errText}`);
    }

    const data = await res.json();
    if (Array.isArray(data.results)) {
      allBlocks.push(...data.results);
    }
    if (data.has_more && data.next_cursor) {
      startCursor = data.next_cursor;
    } else {
      break;
    }
  }

  const cleaned = cleanArticleBlocks(allBlocks);
  cachedBlocksMap.set(pageId, cleaned);
  return cleaned;
}

export async function getArticleBySlug(slug, articleSummary = null, lang = null) {
  let summary = articleSummary;
  if (!summary) {
    const all = await getPublishedArticles(null, lang || 'ALL');
    summary = all.find((a) => a.slug === slug) || null;
  }
  if (!summary) return null;

  const blocks = await getArticleBlocks(summary.id);
  return {
    ...summary,
    blocks
  };
}

export function estimateReadingTimeMinutes(blocks) {
  if (!Array.isArray(blocks) || blocks.length === 0) return 3;
  let words = 0;
  for (const b of blocks) {
    const rich = b?.[b.type]?.rich_text;
    if (Array.isArray(rich)) {
      const txt = rich.map((t) => t.plain_text || '').join(' ').trim();
      if (txt) words += txt.split(/\s+/).length;
    }
  }
  return Math.max(2, Math.round(words / 220));
}

function sanitizeText(rawText) {
  if (!rawText) return '';
  return rawText
    .replace(/Smart Trader VIP\s*(?:&|và|and)\s*Tin Tức NFT/gi, 'AI Market')
    .replace(/https?:\/\/(?:www\.)?tintucnft\.com/gi, 'https://aimarket.win')
    .replace(/\btintucnft\.com\b/gi, 'aimarket.win')
    .replace(/https?:\/\/t\.me\/channelmcg\/?/gi, 'https://t.me/aihub2027')
    .replace(/@channelmcg\b/gi, '@aihub2027')
    .replace(/\bchannelmcg\b/gi, 'aihub2027')
    .replace(/Tin Tức NFT/gi, 'AI Market');
}

function normalizeHref(rawHref, lang = 'VI') {
  if (!rawHref) return rawHref;
  let href = rawHref.trim().replace(/12317050/g, '12317041');
  const isEn = (lang || 'VI').toUpperCase() === 'EN';

  if (/^https?:\/\/t\.me\/willrich\/?$/i.test(href)) {
    return 'https://t.me/willrichus';
  }
  if (/^https?:\/\/t\.me\/channelmcg\/?$/i.test(href)) {
    return 'https://t.me/aihub2027';
  }

  let pathOnly = null;
  const domainMatch = href.match(/^https?:\/\/(?:www\.)?(aimarket\.win|tintucnft\.com|smarttrader\.vip)(\/[^?#]*)?([?#].*)?$/i);
  if (domainMatch) {
    pathOnly = (domainMatch[2] || '/').replace(/\/+$/, '') || '/';
  } else if (href.startsWith('/')) {
    pathOnly = href.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  }

  if (pathOnly !== null) {
    const pLow = pathOnly.toLowerCase();

    // Moved Trading & Finance routes -> canonical smarttrader.vip destinations
    if (pLow === '/bot-ea-trading' || pLow === '/vi/bot-ea-trading') {
      return isEn ? 'https://smarttrader.vip/automated-bot-trading/' : 'https://smarttrader.vip/vi/bot-ea-trading/';
    }
    if (pLow === '/automated-bot-trading') return 'https://smarttrader.vip/automated-bot-trading/';
    if (pLow === '/trading-signal-vip' || pLow === '/vi/trading-signal-vip') {
      return isEn ? 'https://smarttrader.vip/vip-trading-signals/' : 'https://smarttrader.vip/vi/trading-signal-vip/';
    }
    if (pLow === '/vip-trading-signals') return 'https://smarttrader.vip/vip-trading-signals/';
    if (pLow === '/phan-tich-crypto-va-gold' || pLow === '/vi/phan-tich-crypto-va-gold') {
      return isEn ? 'https://smarttrader.vip/crypto-gold-analysis/' : 'https://smarttrader.vip/vi/phan-tich-crypto-va-gold/';
    }
    if (pLow === '/crypto-gold-analysis') return 'https://smarttrader.vip/crypto-gold-analysis/';
    if (pLow === '/financial-news') return 'https://smarttrader.vip/financial-news/';
    if (pLow === '/vi/tin-tuc-thi-truong-tai-chinh') return 'https://smarttrader.vip/vi/tin-tuc-thi-truong-tai-chinh/';

    // AI & MMO Store canonical bilingual routes on aimarket.win
    if (pLow === '/mmo-infrastructure' || pLow === '/en/mmo-infrastructure') {
      return isEn ? '/en/mmo-infrastructure/' : '/kho-ai-ha-tang-mmo/';
    }
    if (pLow === '/kho-ai-ha-tang-mmo') {
      return isEn ? '/en/mmo-infrastructure/' : '/kho-ai-ha-tang-mmo/';
    }
    if (pLow === '/ai-guides' || pLow === '/en/ai-guides') {
      return isEn ? '/en/ai-guides/' : '/huong-dan-ve-ai/';
    }
    if (pLow === '/huong-dan-ve-ai') {
      return isEn ? '/en/ai-guides/' : '/huong-dan-ve-ai/';
    }
    if (pLow === '/cong-cu-tinh-chi-phi-ai-mmo' || pLow === '/en/ai-mmo-cost-calculator') {
      return isEn ? '/en/ai-mmo-cost-calculator/' : '/cong-cu-tinh-chi-phi-ai-mmo/';
    }
    if (pLow === '/markets-ai-247' || pLow === '/en/ai-tech-news-247') {
      return isEn ? '/en/ai-tech-news-247/' : '/thi-truong-va-ai-247/';
    }
    if (pLow === '/thi-truong-va-ai-247') {
      return isEn ? '/en/ai-tech-news-247/' : '/thi-truong-va-ai-247/';
    }
    if (pLow === '/about' || pLow === '/en/about') {
      return isEn ? '/en/about/' : '/about/';
    }
    if (pLow === '/lien-he' || pLow === '/contact' || pLow === '/en/contact') {
      return isEn ? '/en/contact/' : '/lien-he/';
    }
    if (pLow === '/mien-tru-trach-nhiem' || pLow === '/disclaimer' || pLow === '/en/disclaimer') {
      return isEn ? '/en/disclaimer/' : '/mien-tru-trach-nhiem/';
    }
    if (pLow === '/chinh-sach-bao-mat' || pLow === '/privacy-policy' || pLow === '/en/privacy-policy') {
      return isEn ? '/en/privacy-policy/' : '/chinh-sach-bao-mat/';
    }

    // Article slugs
    const slugMatch = pLow.match(/^\/(?:(?:en|vi)\/)?p\/([^/]+)$/);
    if (slugMatch) {
      const slug = slugMatch[1];
      if (localSlugLookup.has(slug)) {
        const info = localSlugLookup.get(slug);
        return info.language === 'EN' ? `/en/p/${slug}/` : `/p/${slug}/`;
      }
      if (crossPortalSlugMap.has(slug)) {
        return crossPortalSlugMap.get(slug);
      }
      if (href.includes('smarttrader.vip')) {
        return `https://smarttrader.vip/p/${slug}/`;
      }
    }

    // Other internal links on aimarket.win (also rewrite legacy tintucnft.com links)
    if (!href.startsWith('http') || href.includes('aimarket.win') || href.includes('tintucnft.com')) {
      return pathOnly === '/' ? '/' : `${pathOnly}/`;
    }
  }

  return href;
}

export function renderRichText(richTextArray, options = {}) {
  if (!richTextArray || richTextArray.length === 0) return '';
  const lang = options.lang || 'VI';
  return richTextArray.map(t => {
    let text = sanitizeText(t.plain_text);
    if (t.annotations?.bold) text = `<strong>${text}</strong>`;
    if (t.annotations?.italic) text = `<em>${text}</em>`;
    if (t.annotations?.code) text = `<code class="bg-slate-800 text-emerald-400 px-1 py-0.5 rounded text-xs font-mono">${text}</code>`;
    if (t.href) {
      const cleanHref = normalizeHref(t.href, lang);
      const isInternal = cleanHref.startsWith('/') || cleanHref.startsWith('https://aimarket.win/') || cleanHref.startsWith('https://tintucnft.com/');
      if (isInternal) {
        const relHref = cleanHref.replace(/^https:\/\/(?:aimarket\.win|tintucnft\.com)/, '');
        text = `<a href="${relHref}" class="text-emerald-400 underline hover:text-emerald-300 transition-colors">${text}</a>`;
      } else {
        text = `<a href="${cleanHref}" target="_blank" rel="noopener noreferrer" class="text-emerald-400 underline hover:text-emerald-300 transition-colors">${text}</a>`;
      }
    }
    return text;
  }).join('');
}

function getBlockAnchorId(block) {
  const rawId = String(block?.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
  return rawId ? `sec-${rawId}` : '';
}

export function extractTocHeadings(blocks = []) {
  if (!Array.isArray(blocks)) return [];
  const headings = [];
  for (const b of blocks) {
    if (!b || !['heading_1', 'heading_2', 'heading_3'].includes(b.type)) continue;
    const rich = b?.[b.type]?.rich_text;
    const text = Array.isArray(rich) ? rich.map((t) => t.plain_text || '').join('').trim() : '';
    const id = getBlockAnchorId(b);
    if (text && id) {
      headings.push({
        id,
        level: b.type === 'heading_3' ? 3 : 2,
        text: sanitizeText(text),
      });
    }
  }
  return headings;
}

export function renderBlockToHtml(block, options = {}) {
  if (isMetadataBlock(block)) {
    return '';
  }

  const type = block.type;
  const anchorId = getBlockAnchorId(block);
  const idAttr = anchorId ? ` id="${anchorId}"` : '';

  switch (type) {
    case 'paragraph': {
      const pText = renderRichText(block.paragraph?.rich_text, options);
      return pText ? `<p class="mb-5 text-slate-300 leading-relaxed text-base">${pText}</p>` : '';
    }
    case 'heading_1':
      return `<h2${idAttr} class="scroll-mt-28 text-2xl sm:text-3xl font-extrabold text-white mt-10 mb-4 border-b border-slate-800 pb-3">${renderRichText(block.heading_1?.rich_text, options)}</h2>`;
    case 'heading_2':
      return `<h2${idAttr} class="scroll-mt-28 text-xl sm:text-2xl font-bold mt-8 mb-3 bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">${renderRichText(block.heading_2?.rich_text, options)}</h2>`;
    case 'heading_3':
      return `<h3${idAttr} class="scroll-mt-28 text-lg sm:text-xl font-bold text-amber-300 mt-6 mb-2">${renderRichText(block.heading_3?.rich_text, options)}</h3>`;
    case 'bulleted_list_item':
      return `<li class="ml-6 list-disc text-slate-300 mb-2.5 leading-relaxed">${renderRichText(block.bulleted_list_item?.rich_text, options)}</li>`;
    case 'numbered_list_item':
      return `<li class="ml-6 list-decimal text-slate-300 mb-2.5 leading-relaxed">${renderRichText(block.numbered_list_item?.rich_text, options)}</li>`;
    case 'callout': {
      const icon = block.callout?.icon?.emoji || '💡';
      return `<div class="p-5 my-6 bg-slate-900/90 border border-emerald-500/30 rounded-2xl text-slate-200 flex items-start space-x-3.5 shadow-lg"><span class="text-2xl leading-none">${icon}</span><div class="text-sm sm:text-base leading-relaxed">${renderRichText(block.callout?.rich_text, options)}</div></div>`;
    }
    case 'quote':
      return `<blockquote class="p-5 my-6 border-l-4 border-amber-400 bg-amber-950/20 rounded-r-2xl italic text-slate-300 text-base leading-relaxed">${renderRichText(block.quote?.rich_text, options)}</blockquote>`;
    case 'code':
      return `<pre class="p-4 my-6 bg-slate-950 rounded-xl overflow-x-auto text-emerald-300 text-sm font-mono border border-slate-800"><code>${renderRichText(block.code?.rich_text, options)}</code></pre>`;
    case 'image': {
      const rawSrc = block.image?.file?.url || block.image?.external?.url || '';
      if (!rawSrc) return '';
      const src = resolveLocalArticleImage(rawSrc) || rawSrc;
      const caption = block.image?.caption?.[0]?.plain_text || '';
      const safeAlt = (caption || 'Minh họa công cụ AI & MMO').replace(/"/g, '&quot;');
      return `<figure class="my-8"><img src="${src}" alt="${safeAlt}" width="1200" height="675" onerror="this.closest('figure')?.remove()" class="w-full rounded-2xl shadow-xl border border-slate-800 object-cover max-h-[550px]" loading="lazy" decoding="async" />${caption ? `<figcaption class="text-center text-xs text-slate-400 mt-2 italic">${caption}</figcaption>` : ''}</figure>`;
    }
    case 'divider':
      return `<hr class="my-10 border-slate-800" />`;
    default:
      return '';
  }
}

export function splitBlocksForMidCta(blocks) {
  if (!Array.isArray(blocks) || blocks.length < 7) {
    return { beforeBlocks: blocks || [], afterBlocks: [] };
  }
  const plainTextOf = (b) => {
    const rich = b?.[b?.type]?.rich_text;
    return Array.isArray(rich) ? rich.map((t) => t.plain_text || '').join(' ').trim() : '';
  };
  const skipHeadingRe = /đọc tiếp chuyên sâu|related institutional|sẵn sàng tự động|ready to automate|nhận bộ công cụ|deploy automated|câu hỏi thường gặp|\bfaq\b/i;
  const headingCandidates = [];
  for (let i = 3; i <= blocks.length - 4; i++) {
    const t = blocks[i]?.type;
    if ((t === 'heading_2' || t === 'heading_1') && !skipHeadingRe.test(plainTextOf(blocks[i]))) {
      headingCandidates.push(i);
    }
  }
  const target = Math.floor(blocks.length * 0.45);
  let splitIdx = -1;
  if (headingCandidates.length > 0) {
    headingCandidates.sort((a, b) => Math.abs(a - target) - Math.abs(b - target));
    splitIdx = headingCandidates[0];
  } else {
    const fallbackCandidates = [];
    for (let i = 3; i <= blocks.length - 4; i++) {
      if (
        blocks[i - 1]?.type === 'paragraph' &&
        !['bulleted_list_item', 'numbered_list_item'].includes(blocks[i]?.type)
      ) {
        fallbackCandidates.push(i);
      }
    }
    if (fallbackCandidates.length > 0) {
      fallbackCandidates.sort((a, b) => Math.abs(a - target) - Math.abs(b - target));
      splitIdx = fallbackCandidates[0];
    }
  }
  if (splitIdx === -1) {
    return { beforeBlocks: blocks, afterBlocks: [] };
  }
  return {
    beforeBlocks: blocks.slice(0, splitIdx),
    afterBlocks: blocks.slice(splitIdx),
  };
}
