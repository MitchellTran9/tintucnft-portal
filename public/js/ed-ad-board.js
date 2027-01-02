(function () {
  if (typeof window === 'undefined' || window.__edAdBoardBooted) return;
  window.__edAdBoardBooted = true;

  var STORE_DEALS = [
    { code: '01', vi: 'ChatGPT Plus', en: 'ChatGPT Plus', cVi: '1 tháng', cEn: '1 mo', old: '$20', price: '$6.64', tag: '-67%', tone: 'emerald' },
    { code: '02', vi: 'Cursor Pro AI', en: 'Cursor Pro AI', cVi: '1 tháng', cEn: '1 mo', old: '$20', price: '$10.82', tag: '-46%', tone: 'emerald' },
    { code: '03', vi: 'Gemini AI Pro', en: 'Gemini AI Pro', cVi: '3 tháng', cEn: '3 mos', old: '$60', price: '$2.47', tag: '-96%', tone: 'amber' },
    { code: '04', vi: 'CapCut Pro VIP', en: 'CapCut Pro VIP', cVi: '3 tháng', cEn: '3 mos', old: '$30', price: '$7.62', tag: '-75%', tone: 'cyan' },
    { code: '05', vi: 'Claude Pro', en: 'Claude Pro', cVi: '1 tháng', cEn: '1 mo', old: '$20', price: '$15.16', tag: '-24%', tone: 'emerald' },
    { code: '06', vi: 'ElevenLabs', en: 'ElevenLabs', cVi: '1 tháng', cEn: '1 mo', old: '$22', price: '$12.95', tag: '-41%', tone: 'cyan' },
    { code: '07', vi: 'Higgsfield AI', en: 'Higgsfield AI', cVi: '1 tháng', cEn: '1 mo', old: '$9', price: '$1.91', tag: '-79%', tone: 'amber' },
    { code: '08', vi: 'Qwen AI $100', en: 'Qwen AI $100', cVi: '1 tháng', cEn: '1 mo', old: '$100', price: '$10.25', tag: '-90%', tone: 'emerald' },
    { code: '09', vi: 'Kling AI 1K Cr', en: 'Kling AI 1K Cr', cVi: '1 tháng', cEn: '1 mo', old: '$15', price: '$10.10', tag: '-33%', tone: 'cyan' },
    { code: '10', vi: 'Notion Plus', en: 'Notion Plus', cVi: '1 năm', cEn: '1 yr', old: '$120', price: '$5.72', tag: '-95%', tone: 'amber' }
  ];

  var MMO_DEALS = [
    { code: '01', vi: 'Key GPM Login', en: 'GPM Login Key', cVi: '30 ngày', cEn: '30 days', old: '$10', price: '$2.66', tag: '-73%', tone: 'emerald' },
    { code: '02', vi: 'ProxyScrape Resi', en: 'ProxyScrape Resi', cVi: 'Gói sạch', cEn: 'Clean IP', old: '$15', price: '$5.72', tag: '-62%', tone: 'cyan' },
    { code: '03', vi: 'ExpressVPN Pro', en: 'ExpressVPN Pro', cVi: '30 ngày', cEn: '30 days', old: '$13', price: '$3.05', tag: '-77%', tone: 'emerald' },
    { code: '04', vi: 'HMA VPN Đa Thiết Bị', en: 'HMA VPN Multi-Device', cVi: '30 ngày', cEn: '30 days', old: '$12', price: '$1.15', tag: '-90%', tone: 'amber' },
    { code: '05', vi: 'ChatGPT Plus', en: 'ChatGPT Plus', cVi: '1 tháng', cEn: '1 mo', old: '$20', price: '$6.64', tag: '-67%', tone: 'emerald' },
    { code: '06', vi: 'CapCut Pro VIP', en: 'CapCut Pro VIP', cVi: '3 tháng', cEn: '3 mos', old: '$30', price: '$7.62', tag: '-75%', tone: 'cyan' }
  ];

  var COMMUNITY_ITEMS = {
    vi: [
      { name: 'Tin nóng AI & Công nghệ thế giới', tag: 'Cập nhật 24/7', tone: 'cyan' },
      { name: 'Bộ Prompt & Quy trình tự động hóa', tag: 'Chia sẻ miễn phí', tone: 'emerald' },
      { name: 'Kinh nghiệm vận hành & hạ tầng MMO', tag: 'Hướng dẫn chi tiết', tone: 'cyan' },
      { name: 'Thông báo hàng về & ưu đãi trên Bot', tag: 'Tin sớm nhất', tone: 'amber' }
    ],
    en: [
      { name: 'Breaking AI & Big Tech News', tag: 'Updated 24/7', tone: 'cyan' },
      { name: 'Tested Prompts & Automation Workflows', tag: 'Shared Free', tone: 'emerald' },
      { name: 'Multi-Account & Clean Proxy Guides', tag: 'Step-by-Step', tone: 'cyan' },
      { name: 'Bot Restock & Wholesale Deal Drops', tag: 'Early Alerts', tone: 'amber' }
    ]
  };

  var PARTNER_ITEMS = {
    vi: [
      { name: 'Tin Tài Chính & Vĩ Mô', tag: '24/7', tone: 'gold' },
      { name: 'Bảng Giá & Biểu Đồ Live', tag: 'Trực tiếp', tone: 'gold' },
      { name: 'Phân Tích Dòng Tiền Lớn', tag: 'Chuyên sâu', tone: 'emerald' },
      { name: 'Công Cụ Quản Trị Rủi Ro', tag: 'Miễn phí', tone: 'gold' }
    ],
    en: [
      { name: 'Macro & Market News', tag: '24/7', tone: 'gold' },
      { name: 'Realtime Market Charts', tag: 'Live', tone: 'gold' },
      { name: 'Institutional Research', tag: 'In-Depth', tone: 'emerald' },
      { name: 'Risk & Sizing Tools', tag: 'Free', tone: 'gold' }
    ]
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function dotClass(tone) {
    if (tone === 'amber' || tone === 'gold') return 'ed-dot-gold';
    if (tone === 'cyan') return 'ed-dot-cyan';
    return 'ed-dot-emerald';
  }

  function renderDealCell(d, isEn, showSave) {
    var name = isEn ? d.en : d.vi;
    var cycle = isEn ? d.cEn : d.cVi;
    return (
      '<div class="ed-deal-cell">' +
        '<div class="min-w-0 flex items-center gap-1.5">' +
          '<span class="ed-ticker-code ed-tone-' + esc(d.tone) + '">' + esc(d.code) + '</span>' +
          '<span class="ed-deal-name">' + esc(name) + '</span>' +
          (cycle ? '<span class="ed-deal-cycle">' + esc(cycle) + '</span>' : '') +
        '</div>' +
        '<div class="ed-deal-pricing">' +
          '<span class="ed-deal-old">' + esc(d.old) + '</span>' +
          '<span class="ed-deal-price">' + esc(d.price) + '<small>USDT</small></span>' +
          (showSave ? '<span class="ed-deal-save ed-tone-' + esc(d.tone) + '">' + esc(d.tag) + '</span>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function renderMobileRow(d, isEn, showSave) {
    var name = isEn ? d.en : d.vi;
    var cycle = isEn ? d.cEn : d.cVi;
    return (
      '<div class="ed-deal-mobile-row">' +
        '<div class="min-w-0 flex items-center gap-1.5">' +
          '<span class="ed-ticker-code ed-tone-' + esc(d.tone) + '">' + esc(d.code) + '</span>' +
          '<span class="ed-deal-name">' + esc(name) + '</span>' +
          (cycle ? '<span class="ed-deal-cycle">' + esc(cycle) + '</span>' : '') +
        '</div>' +
        '<div class="ed-deal-pricing">' +
          '<span class="ed-deal-old">' + esc(d.old) + '</span>' +
          '<span class="ed-deal-price">' + esc(d.price) + '<small>USDT</small></span>' +
          (showSave ? '<span class="ed-deal-save ed-tone-' + esc(d.tone) + '">' + esc(d.tag) + '</span>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function hydrateSlot(el) {
    if (el.getAttribute('data-ed-hydrated') === '1') return;
    var kind = el.getAttribute('data-ed-board') || '';
    var preset = el.getAttribute('data-ed-preset') || 'store';
    var lang = el.getAttribute('data-ed-lang') === 'en' ? 'en' : 'vi';
    var isEn = lang === 'en';
    var deals = preset === 'mmo' ? MMO_DEALS : STORE_DEALS;

    if (kind === 'top-desktop') {
      var pairs = [];
      for (var i = 0; i < deals.length; i += 2) {
        pairs.push([deals[i], deals[(i + 1) % deals.length]]);
      }
      var doubledPairs = pairs.concat(pairs);
      el.innerHTML =
        '<div class="ed-deal-marquee-track">' +
          doubledPairs.map(function (p) {
            return '<div class="ed-deal-pair-row">' + renderDealCell(p[0], isEn, true) + renderDealCell(p[1], isEn, true) + '</div>';
          }).join('') +
        '</div>';
    } else if (kind === 'top-mobile') {
      var doubledMob = deals.concat(deals);
      el.innerHTML =
        '<div class="ed-deal-marquee-track ed-deal-marquee-mobile">' +
          doubledMob.map(function (d) { return renderMobileRow(d, isEn, false); }).join('') +
        '</div>';
    } else if (kind === 'article-mid') {
      var doubledArt = deals.concat(deals);
      el.innerHTML =
        '<div class="ed-deal-marquee-track ed-deal-marquee-mobile">' +
          doubledArt.map(function (d) { return renderMobileRow(d, isEn, true); }).join('') +
        '</div>';
    } else if (kind === 'strip') {
      var list = COMMUNITY_ITEMS[lang] || COMMUNITY_ITEMS.vi;
      var dList = list.concat(list);
      el.innerHTML =
        '<div class="ed-marquee-track ed-marquee-slow">' +
          dList.map(function (row) {
            return (
              '<div class="ed-ticker-row">' +
                '<span class="ed-live-dot ' + dotClass(row.tone) + '"></span>' +
                '<span class="ed-ticker-name">' + esc(row.name) + '</span>' +
                '<span class="ed-ticker-meta"><span class="ed-ticker-tag ed-tone-' + esc(row.tone) + '">' + esc(row.tag) + '</span></span>' +
              '</div>'
            );
          }).join('') +
        '</div>';
    } else if (kind === 'partner') {
      var pList = PARTNER_ITEMS[lang] || PARTNER_ITEMS.vi;
      var dpList = pList.concat(pList);
      el.innerHTML =
        '<div class="ed-marquee-track ed-marquee-slow">' +
          dpList.map(function (row) {
            return (
              '<div class="ed-ticker-row ed-ticker-compact">' +
                '<span class="ed-ticker-name">' + esc(row.name) + '</span>' +
                '<span class="ed-ticker-tag ed-tone-' + esc(row.tone) + '">' + esc(row.tag) + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>';
    }
    el.setAttribute('data-ed-hydrated', '1');
  }

  function boot() {
    var nodes = document.querySelectorAll('[data-ed-board]');
    for (var i = 0; i < nodes.length; i++) hydrateSlot(nodes[i]);

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          for (var j = 0; j < entries.length; j++) {
            entries[j].target.setAttribute('data-in-view', entries[j].isIntersecting ? 'true' : 'false');
          }
        },
        { rootMargin: '80px 0px' }
      );
      var ads = document.querySelectorAll('[data-ad-slot]');
      for (var k = 0; k < ads.length; k++) obs.observe(ads[k]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
