import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { redirects } from './src/data/redirects';
import { site } from './src/data/site';
import { apacheConfig } from './src/lib/apache-config';
import { launchCheck } from './src/lib/launch-check';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [sitemap(), apacheConfig(redirects), launchCheck(site)],
});
