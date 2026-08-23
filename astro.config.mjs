import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { sites } from '@openai/sites-vite-plugin';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://h3chealth.com',
  output: 'server',
  adapter: cloudflare({ session: false, prerenderEnvironment: 'node' }),
  trailingSlash: 'always',
  build: { serverEntry: 'index.js' },
  integrations: [mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss(), sites()],
    server: { watch: { useFsEvents: false, usePolling: true } },
  },
});
