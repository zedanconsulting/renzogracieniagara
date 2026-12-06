// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// SITE URL is an assumption until the domain is confirmed at cutover.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://renzogracieniagara.com',
  base: process.env.BASE_PATH ?? '/',
  integrations: [sitemap({ filter: (p) => !p.includes('/changes') && !p.includes('/thank-you') })],
  vite: { plugins: [tailwindcss()] },
});
