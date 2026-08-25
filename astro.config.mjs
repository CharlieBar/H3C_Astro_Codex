import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { sites } from '@openai/sites-vite-plugin';
import netlify from '@astrojs/netlify';

export default defineConfig({
  site: 'https://h3chealth.com',
  output: 'server',
  adapter: netlify(),
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss(), sites()],
    server: { watch: { useFsEvents: false, usePolling: true } },
  },
});
