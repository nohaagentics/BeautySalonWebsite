import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { site } from './src/data/site';
import { launchCheck } from './src/lib/launch-check';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [sitemap(), launchCheck(site)],
});
