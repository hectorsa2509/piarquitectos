// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Cambia SITE_URL por el dominio real antes de publicar (necesario para sitemap, canonical y Open Graph).
const SITE_URL = process.env.SITE_URL ?? 'https://www.piarquitectos.com.mx';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: { locales: ['es', 'en'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } },
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/404') })],
  prefetch: { prefetchAll: true },
});
