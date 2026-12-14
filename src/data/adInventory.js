/**
 * Centralized Rich-Media Display & Native Sponsored Ad Inventory for AIMARKET.WIN
 *
 * Conversion endpoints:
 * - Auto-Order Bot (30s fulfillment): https://t.me/chatgpsplusbot
 * - Binance Registration (USDT / Binance Pay for Bot checkout): https://www.binance.com/register?ref=I2YXFQRI
 * - Community Telegram Channel: https://t.me/aihub2027
 * - Cross-Network Partner Portal: https://www.smarttrader.vip
 */

export const BOT_ORDER_URL = 'https://t.me/chatgpsplusbot';
export const BINANCE_REF_URL = 'https://www.binance.com/register?ref=I2YXFQRI';
export const COMMUNITY_TG_URL = 'https://t.me/aihub2027';
export const SMARTTRADER_PARTNER_URL = 'https://www.smarttrader.vip';

export const AD_TICKER_PRESETS = {
  store: [
    { code: '01', name: 'ChatGPT Plus / Team', old: '$20', tag: '-70%*', tone: 'emerald' },
    { code: '02', name: 'Claude Pro (Sonnet/Opus)', old: '$20', tag: '-70%*', tone: 'emerald' },
    { code: '03', name: 'Cursor Pro AI IDE', old: '$20', tag: '-70%*', tone: 'emerald' },
    { code: '04', name: 'CapCut + ElevenLabs', old: '$32', tag: '-70%*', tone: 'cyan' },
    { code: '05', name: 'Clean IPv4 Proxy · GPM', old: '24/7', tag: '30s Bot', tone: 'amber' },
  ],
  community: [
    { code: 'TG', name: '@aihub2027 · AI News 24/7', old: 'LIVE', tag: 'FREE', tone: 'cyan' },
    { code: 'PR', name: 'Prompt & Automation Kits', old: 'DAILY', tag: 'NEW', tone: 'emerald' },
    { code: 'BT', name: 'Binance Pay / USDT Ready', old: '0 FEE', tag: '30s', tone: 'amber' },
    { code: 'AI', name: '84+ Tool Stock Alerts', old: '24/7', tag: '-70%*', tone: 'emerald' },
  ],
  mmo: [
    { code: 'IP', name: 'Clean Static IPv4 Proxy', old: 'ASN', tag: 'CLEAN', tone: 'cyan' },
    { code: 'GP', name: 'GPM-Login Antidetect', old: 'KEY', tag: 'TRIAL', tone: 'amber' },
    { code: 'VP', name: 'Windows VPS Low Latency', old: '24/7', tag: 'MMO', tone: 'emerald' },
    { code: 'US', name: 'Pay via USDT / Binance', old: 'INSTANT', tag: '30s', tone: 'amber' },
  ],
  smarttrader: [
    { code: 'FX', name: 'Macro & Market Briefs', old: '24/7', tag: 'LIVE', tone: 'gold' },
    { code: 'DT', name: 'Live Chart & Telemetry', old: 'SYNC', tag: 'DATA', tone: 'gold' },
    { code: 'RK', name: 'Position & Risk Desk', old: 'PRO', tag: 'TOOL', tone: 'emerald' },
    { code: 'GL', name: 'Bilingual VI · EN Desk', old: 'NEWS', tag: 'FREE', tone: 'gold' },
  ],
};

export const AD_CAMPAIGNS = {
  'top-store': {
    href: BOT_ORDER_URL,
    external: true,
    sponsored: false,
    image: '/images/ads/ai-store-visual.webp',
    accent: 'emerald',
    motionPreset: 'store',
    vi: {
      eyebrow: 'KHO 84+ TOOL AI · AUTO-BOT 30S',
      headline: 'Mua Bản Quyền AI Tiết Kiệm ~70%* Ngay Trên Bot',
      subline: 'ChatGPT Plus · Claude Pro · Cursor · Thanh toán VNĐ hoặc USDT (Binance Pay)',
      cta: 'Mua qua Bot 30s',
    },
    en: {
      eyebrow: '84+ AI TOOLS · 30S AUTO-BOT',
      headline: 'Unlock Licensed AI Tools (~70% Ref. Savings*) via Bot',
      subline: 'ChatGPT Plus · Claude Pro · Cursor · Instant USDT / Binance Pay checkout',
      cta: 'Open 30s Bot',
    },
  },

  'top-community': {
    href: COMMUNITY_TG_URL,
    external: true,
    sponsored: false,
    image: '/images/ads/mmo-infra-visual.webp',
    accent: 'cyan',
    motionPreset: 'community',
    vi: {
      eyebrow: 'CỘNG ĐỒNG AI HUB · TELEGRAM',
      headline: 'Cập Nhật Tool AI & Prompt Thực Chiến 24/7',
      subline: 'Kênh Telegram chính thức @aihub2027 · Chia sẻ workflow & thông báo kho tool',
      cta: 'Vào @aihub2027',
    },
    en: {
      eyebrow: 'AI HUB COMMUNITY · TELEGRAM',
      headline: 'Daily AI Tools, Prompts & Workflows 24/7',
      subline: 'Official @aihub2027 Telegram Channel · Live briefings & stock drops',
      cta: 'Join @aihub2027',
    },
  },

  'home-mid-community': {
    href: COMMUNITY_TG_URL,
    external: true,
    sponsored: false,
    image: '/images/ads/mmo-infra-visual.webp',
    accent: 'cyan',
    motionPreset: 'community',
    vi: {
      eyebrow: 'AI HUB TELEGRAM CHANNEL',
      headline: 'Tham Gia Kênh Cộng Đồng AI HUB (@aihub2027)',
      subline: 'Nhận tin AI 24/7, prompt tự động hóa & hướng dẫn công cụ mới nhất mỗi ngày',
      cta: 'Tham gia ngay',
    },
    en: {
      eyebrow: 'AI HUB TELEGRAM CHANNEL',
      headline: 'Join the Official AI HUB Channel (@aihub2027)',
      subline: 'Daily AI releases, automation blueprints & verified tool alerts',
      cta: 'Join Channel',
    },
  },

  'partner-smarttrader': {
    href: SMARTTRADER_PARTNER_URL,
    external: true,
    sponsored: true,
    image: '/images/ads/mmo-infra-visual.webp',
    accent: 'gold',
    motionPreset: 'smarttrader',
    vi: {
      eyebrow: 'ĐỐI TÁC HỆ SINH THÁI · SMARTTRADER.VIP',
      headline: 'SmartTrader.vip — Tin Tài Chính, Dữ Liệu Vĩ Mô & Phân Tích 24/7',
      subline: 'Cổng thông tin chuyên biệt về thị trường tài chính, biểu đồ dữ liệu trực tiếp & công cụ quản trị rủi ro',
      cta: 'Vào SmartTrader.vip',
    },
    en: {
      eyebrow: 'PARTNER NETWORK · SMARTTRADER.VIP',
      headline: 'SmartTrader.vip — Financial News, Market Data & Analytics 24/7',
      subline: 'Dedicated financial portal featuring live telemetry, macro briefings & risk calculators',
      cta: 'Visit SmartTrader.vip',
    },
  },

  'article-mid-ai': {
    href: BOT_ORDER_URL,
    external: true,
    sponsored: false,
    image: '/images/ads/ai-store-visual.webp',
    accent: 'emerald',
    motionPreset: 'store',
    vi: {
      eyebrow: 'AUTO-BOT 24/7 · @CHATGPSPLUSBOT',
      headline: 'ChatGPT Plus, Claude & Cursor Pro — Kích Hoạt Sau 30s',
      subline: 'Tiết kiệm ~70%* so với phí lẻ USD · Hỗ trợ chuyển khoản & USDT Binance Pay',
      cta: 'Mua ngay trên Bot',
    },
    en: {
      eyebrow: '24/7 AUTO-BOT · @CHATGPSPLUSBOT',
      headline: 'ChatGPT Plus, Claude & Cursor Pro — 30s Activation',
      subline: 'Save ~70%* vs solo USD plans · Pay fast via USDT / Binance Pay',
      cta: 'Order via Bot',
    },
  },

  'article-mid-mmo': {
    href: {
      vi: '/cong-cu-tinh-chi-phi-ai-mmo/',
      en: '/en/ai-mmo-cost-calculator/',
    },
    external: false,
    sponsored: false,
    image: '/images/ads/mmo-infra-visual.webp',
    accent: 'cyan',
    motionPreset: 'mmo',
    vi: {
      eyebrow: 'HẠ TẦNG MMO & PROXY SẠCH',
      headline: 'Tính Số Proxy IPv4 Chuẩn & Nhận Key GPM Login Dùng Thử',
      subline: 'Ước lượng ngân sách đa luồng chính xác trước khi triển khai dàn tài khoản',
      cta: 'Tính Số Proxy',
    },
    en: {
      eyebrow: 'CLEAN MMO INFRASTRUCTURE',
      headline: 'Size Clean IPv4 Proxies & Claim GPM Login Trial Key',
      subline: 'Benchmark your multi-account proxy & seat budget in seconds',
      cta: 'Size Proxy Budget',
    },
  },

  'sidebar-mrec-store': {
    href: BOT_ORDER_URL,
    external: true,
    sponsored: false,
    image: '/images/ads/aihub-community-visual.webp',
    accent: 'emerald',
    motionPreset: 'store',
    vi: {
      eyebrow: 'BOT MUA 30S',
      headline: 'Đừng trả giá lẻ cho AI.',
      subline: '84+ công cụ bản quyền · -70%*',
      cta: 'Mở Bot ngay',
    },
    en: {
      eyebrow: '30S AUTO-BOT',
      headline: 'Stop paying retail for AI.',
      subline: '84+ licensed tools · ~70% off*',
      cta: 'Open Bot now',
    },
  },

  'sidebar-mrec-community': {
    href: COMMUNITY_TG_URL,
    external: true,
    sponsored: false,
    image: '/images/ads/aihub-community-visual.webp',
    accent: 'cyan',
    motionPreset: 'community',
    vi: {
      eyebrow: 'AI HUB CHANNEL',
      headline: 'Đừng bỏ lỡ tin AI mỗi ngày.',
      subline: 'Cộng đồng AI HUB · @aihub2027',
      cta: 'Tham gia ngay',
    },
    en: {
      eyebrow: 'AI HUB CHANNEL',
      headline: "Don't miss daily AI drops.",
      subline: 'Official AI HUB · @aihub2027',
      cta: 'Join @aihub2027',
    },
  },
};

export function resolveCampaign({ slot, lang = 'vi', campaignId, contextText = '' }) {
  const locale = lang === 'en' ? 'en' : 'vi';
  let resolvedId = campaignId;

  if (!resolvedId) {
    if (slot === 'top-billboard') resolvedId = 'top-store';
    else if (slot === 'home-mid-strip') resolvedId = 'home-mid-community';
    else if (slot === 'partner-cross-promo') resolvedId = 'partner-smarttrader';
    else if (slot === 'sidebar-mrec') resolvedId = 'sidebar-mrec-store';
    else if (slot === 'article-mid') {
      const isMmo = /proxy|ipv4|gpm|antidetect|nuôi|nick|via|farm|multi-account|vps|webrtc|telegram premium|x blue|nordvpn/i.test(
        contextText || ''
      );
      resolvedId = isMmo ? 'article-mid-mmo' : 'article-mid-ai';
    }
  }

  const entry = AD_CAMPAIGNS[resolvedId] || AD_CAMPAIGNS['top-store'];
  const copy = entry[locale] || entry.vi;
  const href = typeof entry.href === 'string' ? entry.href : entry.href[locale];
  const tickerRows = AD_TICKER_PRESETS[entry.motionPreset || 'store'] || AD_TICKER_PRESETS.store;

  return {
    id: resolvedId,
    href,
    external: Boolean(entry.external),
    sponsored: Boolean(entry.sponsored),
    image: entry.image,
    accent: entry.accent || 'emerald',
    motionPreset: entry.motionPreset || 'store',
    tickerRows,
    ...copy,
  };
}

export function getSponsoredSpotlightItems(lang = 'vi') {
  const isEn = lang === 'en';
  return [
    {
      sponsor: isEn ? 'Sponsored · 30s Auto-Bot' : 'Được tài trợ · Bot Mua 30s',
      title: isEn
        ? '84+ Licensed AI & Dev Tools Activated via @chatgpsplusbot'
        : 'Kho 84+ Công Cụ AI & Dev Bản Quyền Giao Tự Động 30 Giây',
      summary: isEn
        ? 'Order ChatGPT Plus, Claude Pro, Cursor, ElevenLabs & CapCut Pro 24/7 with 1-to-1 warranty.'
        : 'Đặt mua ChatGPT Plus, Claude Pro, Cursor, ElevenLabs & CapCut Pro bảo hành 1 đổi 1 qua @chatgpsplusbot.',
      cta: isEn ? 'Order via @chatgpsplusbot ↗' : 'Mở Bot @chatgpsplusbot ↗',
      href: BOT_ORDER_URL,
      external: true,
      sponsored: false,
      image: '/images/ads/ai-store-visual.webp',
      tag: '30s BOT',
    },
    {
      sponsor: isEn ? 'Sponsored · USDT Payment' : 'Được tài trợ · Ví Thanh Toán USDT',
      title: isEn
        ? 'Create a Binance Account for Instant USDT / Binance Pay Checkout'
        : 'Tạo Tài Khoản Binance Để Thanh Toán USDT Nhanh Trên Bot',
      summary: isEn
        ? 'Zero-friction USDT & Binance Pay top-ups for international users ordering 24/7 on @chatgpsplusbot.'
        : 'Đăng ký tài khoản Binance miễn phí giúp nạp USDT & thanh toán Binance Pay siêu nhanh khi mua tool trên Bot.',
      cta: isEn ? 'Register on Binance ↗' : 'Tạo Tài Khoản Binance ↗',
      href: BINANCE_REF_URL,
      external: true,
      sponsored: true,
      image: '/images/ads/mmo-infra-visual.webp',
      tag: 'BINANCE PAY',
    },
    {
      sponsor: isEn ? 'Sponsored · Community' : 'Được tài trợ · Cộng Đồng AI',
      title: isEn
        ? 'Join AI HUB (@aihub2027) for Daily Prompts & Model Drops'
        : 'Tham Gia Kênh Cộng Đồng AI HUB (@aihub2027) Trên Telegram',
      summary: isEn
        ? 'Follow verified AI model releases, practical MMO automation setups, and instant stock alerts.'
        : 'Cập nhật nhanh bản phát hành mô hình AI mới, workflow tự động hóa thực chiến và thông báo kho công cụ.',
      cta: isEn ? 'Join @aihub2027 ↗' : 'Vào Kênh @aihub2027 ↗',
      href: COMMUNITY_TG_URL,
      external: true,
      sponsored: false,
      image: '/images/ads/aihub-community-visual.webp',
      tag: '@AIHUB2027',
    },
  ];
}
