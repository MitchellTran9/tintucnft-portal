import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://tintucnft.com',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.endsWith('/404') &&
        !page.endsWith('/en/404/') &&
        !page.endsWith('/en/404'),
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
