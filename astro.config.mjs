// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://sroy.in',
  integrations: [sitemap()],
  // Old URLs from the previous version of the site.
  redirects: {
    '/experience': '/#experience',
    '/contact': '/#contact',
    '/blog': '/writing/',
  },
  // San Francisco cannot be embedded on the web, so the site uses the system
  // font on Apple devices and falls back to Inter (self-hosted) elsewhere.
  // See --sans in src/styles/global.css.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
