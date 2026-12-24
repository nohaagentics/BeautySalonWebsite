import type { APIRoute } from 'astro';
import { site } from '../data/site';

// Crawlers may always fetch the pages: before launch they must be able to read
// the "noindex" tag in them.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n${site.launched ? `\nSitemap: ${site.url}/sitemap-index.xml\n` : ''}`);
