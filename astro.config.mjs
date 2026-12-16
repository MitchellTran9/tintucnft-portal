// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const QUARANTINED_PATHS = new Set([
  '/p/chi/',
  '/p/chi-institutional-guide-ai-solutions/',
  '/p/static-ipv4-proxy-vps-automation-guide/',
  '/p/huong-dan-ha-tang-nuoi-100-acc-proxy-vps/',
  '/p/configure-low-latency-windows-vps-sniper-bots-automation/',
  '/p/generating-viral-animated-videos-runway-gen3-kling-ai/',
  '/en/p/chi/',
  '/en/p/chi-institutional-guide-ai-solutions/',
  '/en/p/static-ipv4-proxy-vps-automation-guide/',
  '/en/p/huong-dan-ha-tang-nuoi-100-acc-proxy-vps/',
  '/en/p/configure-low-latency-windows-vps-sniper-bots-automation/',
  '/en/p/generating-viral-animated-videos-runway-gen3-kling-ai/',
]);

function fixSitemapLastmod() {
  return {
    name: 'fix-sitemap-lastmod',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const distDir = fileURLToPath(dir);
        const fallbackDate = `${new Date().toISOString().split('T')[0]}T00:00:00Z`;
        const files = fs.readdirSync(distDir).filter((f) => /^sitemap-\d+\.xml$/.test(f));

        for (const file of files) {
          const xmlPath = path.join(distDir, file);
          let xml = fs.readFileSync(xmlPath, 'utf8');
          xml = xml.replace(/<url><loc>([^<]+)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g, (_, loc) => {
            let relPath = '/';
            try {
              relPath = new URL(loc).pathname;
            } catch {}
            const cleanRel = relPath.replace(/^\/+/, '').replace(/\/+$/, '');
            const htmlPath = cleanRel
              ? path.join(distDir, cleanRel, 'index.html')
              : path.join(distDir, 'index.html');

            let realLastmod = fallbackDate;
            if (fs.existsSync(htmlPath)) {
              const html = fs.readFileSync(htmlPath, 'utf8');
              const modMatch =
                html.match(/<meta[^>]+property=["']article:modified_time["'][^>]+content=["']([^"']+)["']/i) ||
                html.match(/<meta[^>]+property=["']article:published_time["'][^>]+content=["']([^"']+)["']/i) ||
                html.match(/"dateModified":"([^"]+)"/);
              if (modMatch && modMatch[1]) {
                realLastmod = modMatch[1];
              }
            }
            return `<url><loc>${loc}</loc><lastmod>${realLastmod}</lastmod></url>`;
          });
          fs.writeFileSync(xmlPath, xml, 'utf8');
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://aimarket.win',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => {
        if (
          page.endsWith('/404/') ||
          page.endsWith('/404') ||
          page.endsWith('/en/404/') ||
          page.endsWith('/en/404')
        ) {
          return false;
        }
        try {
          const p = new URL(page).pathname;
          return !QUARANTINED_PATHS.has(p);
        } catch {
          return true;
        }
      },
      serialize(item) {
        return item;
      },
    }),
    fixSitemapLastmod(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
