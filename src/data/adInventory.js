/**
 * Centralized Display & Native Sponsored Ad Inventory for AIMARKET.WIN
 *
 * HOW TO SWAP IN A PAID SPONSOR / EXTERNAL ADVERTISER:
 * Add or replace an entry in AD_CAMPAIGNS with:
 *   {
 *     href: 'https://sponsor-url.com/?utm_source=aimarket',
 *     external: true,
 *     image: '/images/ads/sponsor-banner.webp',
 *     accent: 'emerald' | 'cyan',
 *     vi: { eyebrow: 'TÀI TRỢ', headline: '...', subline: '...', cta: 'Khám phá' },
 *     en: { eyebrow: 'SPONSORED', headline: '...', subline: '...', cta: 'Learn more' },
 *   }
 *
 * Strict Ecosystem Rule: Zero trading / Gold / XAUUSD / EA MT5 / Myfxbook promotions on aimarket.win.
 */

export const AD_CAMPAIGNS = {
  'top-store': {
    href: {
      vi: '/kho-ai-ha-tang-mmo/',
      en: '/en/mmo-infrastructure/',
    },
    external: false,
    image: '/images/ads/ai-store-visual.webp',
    accent: 'emerald',
    vi: {
      eyebrow: 'KHO BẢN QUYỀN AI & MMO',
      headline: '84+ Công Cụ AI · Tiết Kiệm ~70%*',
      subline: 'ChatGPT Plus · Claude Pro · Cursor · Giao tự động 30s',
      cta: 'Mở Kho AI',
    },
    en: {
      eyebrow: 'LICENSED AI & MMO STORE',
      headline: '84+ AI Tools · Save ~70% Ref.*',
      subline: 'ChatGPT Plus · Claude Pro · Cursor · 30s Auto-Delivery',
      cta: 'Explore Store',
    },
  },

  'top-community': {
    href: 'https://t.me/aihub2027',
    external: true,
    image: '/images/ads/mmo-infra-visual.webp',
    accent: 'cyan',
    vi: {
      eyebrow: 'CỘNG ĐỒNG AI HUB',
      headline: 'Cập Nhật Tool AI & Prompt Thực Chiến 24/7',
      subline: 'Kênh Telegram chính thức của AI Market · Chia sẻ workflow & ưu đãi',
      cta: 'Vào @aihub2027',
    },
    en: {
      eyebrow: 'AI HUB COMMUNITY',
      headline: 'Daily AI Tools, Prompts & Workflows',
      subline: 'Official AI Market Telegram Channel · Live briefings & drops',
      cta: 'Join @aihub2027',
    },
  },

  'home-mid-community': {
    href: 'https://t.me/aihub2027',
    external: true,
    image: '/images/ads/mmo-infra-visual.webp',
    accent: 'cyan',
    vi: {
      eyebrow: 'AI HUB TELEGRAM',
      headline: 'Tham Gia Kênh Cộng Đồng AI HUB (@aihub2027)',
      subline: 'Nhận tin AI 24/7, prompt tự động hóa & cảnh báo công cụ mới sớm nhất',
      cta: 'Tham gia ngay',
    },
    en: {
      eyebrow: 'AI HUB TELEGRAM',
      headline: 'Join the Official AI HUB Channel (@aihub2027)',
      subline: 'Daily AI releases, automation blueprints & verified tool alerts',
      cta: 'Join Channel',
    },
  },

  'article-mid-ai': {
    href: {
      vi: '/kho-ai-ha-tang-mmo/',
      en: '/en/mmo-infrastructure/',
    },
    external: false,
    image: '/images/ads/ai-store-visual.webp',
    accent: 'emerald',
    vi: {
      eyebrow: 'BỘ CÔNG CỤ AI CHỦ LỰC',
      headline: 'ChatGPT Plus, Claude & Cursor Pro — Giao Tự Động 30s',
      subline: 'Kho 84+ phần mềm bản quyền tối ưu ~70%* so với phí lẻ hàng tháng',
      cta: 'Mở Kho 84+ Tool',
    },
    en: {
      eyebrow: 'FRONTIER AI TOOLKIT',
      headline: 'ChatGPT Plus, Claude & Cursor Pro — 30s Auto-Delivery',
      subline: '84+ verified software licenses at ~70%* reference savings vs retail',
      cta: 'Open 84+ Store',
    },
  },

  'article-mid-mmo': {
    href: {
      vi: '/cong-cu-tinh-chi-phi-ai-mmo/',
      en: '/en/ai-mmo-cost-calculator/',
    },
    external: false,
    image: '/images/ads/mmo-infra-visual.webp',
    accent: 'cyan',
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
    href: {
      vi: '/kho-ai-ha-tang-mmo/',
      en: '/en/mmo-infrastructure/',
    },
    external: false,
    image: '/images/ads/aihub-community-visual.webp',
    accent: 'emerald',
    vi: {
      eyebrow: 'KHO 84+ TOOL',
      headline: 'Đừng trả giá lẻ cho AI.',
      subline: '84+ công cụ bản quyền · -70%*',
      cta: 'Xem kho AI',
    },
    en: {
      eyebrow: '84+ AI STORE',
      headline: 'Stop paying retail for AI.',
      subline: '84+ licensed tools · ~70% off*',
      cta: 'Explore now',
    },
  },

  'sidebar-mrec-community': {
    href: 'https://t.me/aihub2027',
    external: true,
    image: '/images/ads/aihub-community-visual.webp',
    accent: 'cyan',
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

  return {
    id: resolvedId,
    href,
    external: Boolean(entry.external),
    image: entry.image,
    accent: entry.accent || 'emerald',
    ...copy,
  };
}

export function getSponsoredSpotlightItems(lang = 'vi') {
  const isEn = lang === 'en';
  return [
    {
      sponsor: isEn ? 'Sponsored · AI Market Store' : 'Được tài trợ · Kho AI Market',
      title: isEn
        ? '84+ Licensed AI & Dev Accounts Delivered Automatically in 30s'
        : 'Kho 84+ Công Cụ AI & Dev Bản Quyền Giao Tự Động 30 Giây',
      summary: isEn
        ? 'ChatGPT Plus, Claude Pro, Cursor, ElevenLabs, Runway & CapCut Pro with 1-to-1 warranty via @chatgpsplusbot.'
        : 'ChatGPT Plus, Claude Pro, Cursor, ElevenLabs, Runway & CapCut Pro bảo hành 1 đổi 1 minh bạch qua @chatgpsplusbot.',
      cta: isEn ? 'Open Storefront →' : 'Mở Kho 84+ Công Cụ →',
      href: isEn ? '/en/mmo-infrastructure/' : '/kho-ai-ha-tang-mmo/',
      external: false,
      image: '/images/ads/ai-store-visual.webp',
      tag: '84+ TOOLS',
    },
    {
      sponsor: isEn ? 'Sponsored · Budget Utility' : 'Được tài trợ · Công Cụ Tính Giá',
      title: isEn
        ? 'AI Stack & Clean IPv4 Proxy Annual Cost Calculator'
        : 'Máy Tính Chi Phí Combo AI & Số Proxy IPv4 Sạch Theo Năm',
      summary: isEn
        ? 'Compare solo monthly USD subscriptions against team stacks and claim a complimentary GPM Login setup key.'
        : 'Đối chiếu trực tiếp phí đăng ký lẻ USD và ước lượng tỷ lệ Proxy sạch cho team MMO kèm quà tặng Key GPM Login.',
      cta: isEn ? 'Run Cost Calculator →' : 'Tính Chi Phí Ngay →',
      href: isEn ? '/en/ai-mmo-cost-calculator/' : '/cong-cu-tinh-chi-phi-ai-mmo/',
      external: false,
      image: '/images/ads/mmo-infra-visual.webp',
      tag: 'FREE TOOL',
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
      href: 'https://t.me/aihub2027',
      external: true,
      image: '/images/ads/aihub-community-visual.webp',
      tag: '@AIHUB2027',
    },
  ];
}
