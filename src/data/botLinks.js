export const BOT_BASE_URL = 'https://t.me/chatgpsplusbot';
export const SUPPORT_URL = 'https://t.me/willrichus';
export const COMMUNITY_URL = 'https://t.me/aihub2027';
export const BINANCE_REF_URL = 'https://www.binance.com/register?ref=I2YXFQRI';
export const CONTACT_EMAIL = 'adm@aimarket.win';

/**
 * Global switch for Telegram deep-link ?start= params.
 * Keep false until @chatgpsplusbot parses ?start=buy_<cmd>.
 */
export const ENABLE_START_PARAM = false;

export const REF_PRICE_SHORT_VI = 'Từ 80k*';
export const REF_PRICE_MONTH_VI = '80.000đ/tháng*';
export const REF_PRICE_SHORT_EN = 'From 80k₫*';
export const REF_PRICE_MONTH_EN = '80,000₫/mo*';
export const REF_PRICE_NUMERIC_VND = '80000';

const PRODUCT_ALIAS_RULES = [
  { id: 'cursor', nameVi: 'Cursor Pro AI', nameEn: 'Cursor Pro AI', regex: /\b(cursor|copilot|windsurf|codeium|ai ide|vibe ?cod|tab autocomplete)\b/i },
  { id: 'zed', nameVi: 'Zed AI Editor', nameEn: 'Zed AI Editor', regex: /\b(zed editor|zed ai)\b/i },
  { id: 'lovable', nameVi: 'Lovable AI Dev', nameEn: 'Lovable AI Dev', regex: /\b(lovable)\b/i },
  { id: 'replit', nameVi: 'Replit Core / Agent', nameEn: 'Replit Core / Agent', regex: /\b(replit)\b/i },
  { id: 'jetbrains', nameVi: 'JetBrains All Products Pack', nameEn: 'JetBrains All Products Pack', regex: /\b(jetbrains|pycharm|intellij|webstorm)\b/i },
  { id: 'chatgpt', nameVi: 'ChatGPT Plus / Team', nameEn: 'ChatGPT Plus / Team', regex: /\b(chatgpt|gpt-?4|gpt-?5|openai|sora|codex)\b/i },
  { id: 'claude', nameVi: 'Claude Pro / Team', nameEn: 'Claude Pro / Team', regex: /\b(claude|anthropic|sonnet|opus)\b/i },
  { id: 'antigravity', nameVi: 'Antigravity AI', nameEn: 'Antigravity AI', regex: /\b(antigravity)\b/i },
  { id: 'google_one', nameVi: 'Google One 2TB Storage', nameEn: 'Google One 2TB Storage', regex: /\b(google one|gemini|google ai|veo|notebooklm)\b/i },
  { id: 'grok', nameVi: 'xAI Grok / SuperGrok', nameEn: 'xAI Grok / SuperGrok', regex: /\b(grok|xai)\b/i },
  { id: 'perplexity', nameVi: 'Perplexity Pro', nameEn: 'Perplexity Pro', regex: /\b(perplexity|sonar|deep research)\b/i },
  { id: 'deepseek', nameVi: 'DeepSeek R1 / V3', nameEn: 'DeepSeek R1 / V3', regex: /\b(deepseek)\b/i },
  { id: 'qwen', nameVi: 'Qwen AI (Alibaba)', nameEn: 'Qwen AI (Alibaba)', regex: /\b(qwen)\b/i },
  { id: 'kimi', nameVi: 'Kimi AI Moonshot', nameEn: 'Kimi AI Moonshot', regex: /\b(kimi|moonshot)\b/i },
  { id: 'manus', nameVi: 'Manus AI Agent', nameEn: 'Manus AI Agent', regex: /\b(manus)\b/i },
  { id: 'genspark', nameVi: 'GenSpark AI Pro', nameEn: 'GenSpark AI Pro', regex: /\b(genspark)\b/i },
  { id: 'kling', nameVi: 'Kling AI Video Pro', nameEn: 'Kling AI Video Pro', regex: /\b(kling)\b/i },
  { id: 'seedance', nameVi: 'Seedance AI', nameEn: 'Seedance AI', regex: /\b(seedance)\b/i },
  { id: 'higgfield', nameVi: 'Higgfield AI', nameEn: 'Higgfield AI', regex: /\b(higg?s?field)\b/i },
  { id: 'heygen', nameVi: 'HeyGen AI Avatar', nameEn: 'HeyGen AI Avatar', regex: /\b(heygen)\b/i },
  { id: 'runway', nameVi: 'Runway Gen-3 / Gen-4', nameEn: 'Runway Gen-3 / Gen-4', regex: /\b(runway|gen-?4|gen-?3|hailuo)\b/i },
  { id: 'openart', nameVi: 'OpenArt AI', nameEn: 'OpenArt AI', regex: /\b(openart|midjourney|flux|tạo ảnh ai)\b/i },
  { id: 'elevenlabs', nameVi: 'ElevenLabs Creator / Pro', nameEn: 'ElevenLabs Creator / Pro', regex: /\b(elevenlabs|voice ai|lồng tiếng)\b/i },
  { id: 'suno', nameVi: 'Suno AI Pro / Premier', nameEn: 'Suno AI Pro / Premier', regex: /\b(suno|ai music|nhạc ai)\b/i },
  { id: 'capcut', nameVi: 'CapCut Pro PC & Mobile', nameEn: 'CapCut Pro PC & Mobile', regex: /\b(capcut|edit video|shorts|reels)\b/i },
  { id: 'canva', nameVi: 'Canva Pro / Edu Vĩnh Viễn', nameEn: 'Canva Pro / Edu', regex: /\b(canva|thiết kế)\b/i },
  { id: 'figma', nameVi: 'Figma Pro / Organization', nameEn: 'Figma Pro / Organization', regex: /\b(figma)\b/i },
  { id: 'gamma', nameVi: 'Gamma App Pro', nameEn: 'Gamma App Pro', regex: /\b(gamma)\b/i },
  { id: 'freepik', nameVi: 'Freepik Premium', nameEn: 'Freepik Premium', regex: /\b(freepik)\b/i },
  { id: 'notion', nameVi: 'Notion Plus & Notion AI', nameEn: 'Notion Plus & Notion AI', regex: /\b(notion)\b/i },
  { id: 'gpm_login', nameVi: 'GPM Login (Antidetect Browser)', nameEn: 'GPM Login Antidetect', regex: /\b(gpm|antidetect|multilogin|adspower|gologin|nuôi acc|mmo)\b/i },
  { id: 'proxyscrape', nameVi: 'ProxyScrape (DC & Residential)', nameEn: 'ProxyScrape (DC & Residential)', regex: /\b(proxy|ipv4|isp|vps|rdp|node)\b/i },
  { id: 'nordvpn', nameVi: 'NordVPN Plus / Complete', nameEn: 'NordVPN Plus / Complete', regex: /\b(nordvpn|vpn|expressvpn|surfshark|proton)\b/i },
  { id: 'telegram_premium', nameVi: 'Telegram Premium (Tele)', nameEn: 'Telegram Premium', regex: /\b(telegram premium|t\.me)\b/i },
  { id: 'x_premium', nameVi: 'X (Twitter) Premium Blue', nameEn: 'X (Twitter) Premium Blue', regex: /\b(x premium|twitter blue|tích xanh)\b/i },
  { id: 'adobe', nameVi: 'Adobe Creative Cloud All Apps', nameEn: 'Adobe Creative Cloud All Apps', regex: /\b(adobe|photoshop|premiere|after effects|illustrator|firefly)\b/i },
  { id: 'youtube_premium', nameVi: 'YouTube Premium', nameEn: 'YouTube Premium', regex: /\b(youtube|vidiq|tubebuddy)\b/i },
];

/**
 * Build Telegram bot CTA URL.
 * Strips ?start=buy_<cmd> while ENABLE_START_PARAM is false.
 */
export function buildBotUrl(botCmd = '') {
  const cleanCmd = String(botCmd || '')
    .trim()
    .replace(/^buy_/i, '')
    .replace(/[^a-zA-Z0-9_-]/g, '');
  if (!ENABLE_START_PARAM || !cleanCmd) {
    return BOT_BASE_URL;
  }
  return `${BOT_BASE_URL}?start=buy_${cleanCmd}`;
}

/**
 * Match a product from arbitrary article/card text using alias rules,
 * falling back to exact id/name lookup against the provided product list.
 * Never returns a fabricated ID that does not exist in `products`.
 */
export function matchProductFromText(text = '', products = [], lang = 'vi') {
  const haystack = String(text || '');
  const list = Array.isArray(products) ? products : [];

  for (const rule of PRODUCT_ALIAS_RULES) {
    if (rule.regex.test(haystack)) {
      const found = list.find((p) => p?.id === rule.id || p?.botCmd === rule.id);
      if (found) return found;
    }
  }

  const lower = haystack.toLowerCase();
  const exact = list.find((p) => {
    if (!p?.id || !p?.name) return false;
    const shortName = p.name.split(/[/(–-]/)[0].trim().toLowerCase();
    return (
      (p.id.length > 2 && new RegExp(`\\b${p.id.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i').test(lower)) ||
      (shortName.length > 3 && lower.includes(shortName))
    );
  });

  if (exact) return exact;

  return (
    list.find((p) => p?.id === 'chatgpt') ||
    list[0] || {
      id: 'chatgpt',
      botCmd: 'chatgpt',
      name: 'ChatGPT Plus / Team',
    }
  );
}
