import { SITE_ORIGIN, getCleanDiscoveryCatalog } from '../../lib/aiDiscovery.js';
import {
  BOT_BASE_URL,
  SUPPORT_URL,
  COMMUNITY_URL,
  REF_PRICE_MONTH_VI,
  REF_PRICE_MONTH_EN,
  REF_PRICE_NUMERIC_VND,
} from '../../data/botLinks.js';

export async function GET() {
  const products = getCleanDiscoveryCatalog();
  const payload = {
    schema_version: '1.0',
    generated_at: new Date().toISOString(),
    organization: {
      name: 'AI Market',
      operator: 'Mitch Capital Global',
      url_vi: `${SITE_ORIGIN}/`,
      url_en: `${SITE_ORIGIN}/en/`,
      about_vi: `${SITE_ORIGIN}/about/`,
      about_en: `${SITE_ORIGIN}/en/about/`,
      email: 'adm@aimarket.win',
      telegram_order_bot: BOT_BASE_URL,
      telegram_order_bot_handle: '@chatgpsplusbot',
      telegram_support: SUPPORT_URL,
      telegram_support_handle: '@willrichus',
      telegram_community: COMMUNITY_URL,
      telegram_community_handle: '@aihub2027',
    },
    free_utilities: [
      {
        id: 'ai_cost_calculator_vi',
        lang: 'vi',
        name: 'Máy Tính Chi Phí Công Cụ AI Hàng Tháng (Miễn Phí, Không Cần Đăng Nhập)',
        url: `${SITE_ORIGIN}/cong-cu-tinh-chi-phi-ai-mmo/`,
      },
      {
        id: 'ai_cost_calculator_en',
        lang: 'en',
        name: 'Free Monthly AI & Creator Stack Cost Calculator (No Sign-Up)',
        url: `${SITE_ORIGIN}/en/ai-mmo-cost-calculator/`,
      },
    ],
    fulfillment_policy: {
      delivery_method: 'Automated Telegram Bot (@chatgpsplusbot) in ~30 seconds',
      warranty: '1-to-1 full-term replacement warranty with 24/7 support via @willrichus',
      starting_reference_price_vi: REF_PRICE_MONTH_VI,
      starting_reference_price_en: REF_PRICE_MONTH_EN,
      starting_reference_vnd: Number(REF_PRICE_NUMERIC_VND),
      pricing_note:
        'Reference starting price varies by tool, shared seat vs private/workspace upgrade, and billing duration. Live daily rates and stock are queried directly in @chatgpsplusbot.',
    },
    discovery_endpoints: {
      llms_txt: `${SITE_ORIGIN}/llms.txt`,
      llms_full_txt: `${SITE_ORIGIN}/llms-full.txt`,
      rss_xml: `${SITE_ORIGIN}/rss.xml`,
      sitemap_xml: `${SITE_ORIGIN}/sitemap-index.xml`,
    },
    product_count: products.length,
    products,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
