import type { AstroIntegration } from 'astro';
import { readFile, writeFile } from 'node:fs/promises';

/** Fails when an old address leads to a page or section that does not exist. */
async function checkTarget(dir: URL, from: string, to: string) {
  const [path, id] = to.split('#');
  const html = await readFile(new URL(`.${path}index.html`, dir), 'utf8').catch(() => {
    throw new Error(`${from} redirects to ${to}, which is not a page.`);
  });
  if (id && !html.includes(`id="${id}"`)) {
    throw new Error(`${from} redirects to ${to}, but that page has no section "${id}".`);
  }
}

/** Writes the .htaccess file that Apache web hosts, such as the studio's, read. */
export function apacheConfig(redirects: Record<string, string>): AstroIntegration {
  return {
    name: 'apache-config',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const entries = Object.entries(redirects);
        await Promise.all(entries.map(([from, to]) => checkTarget(dir, from, to)));
        const rules = entries.map(
          ([from, to]) => `RedirectMatch 301 "^${from.replace(/\/$/, '')}/?$" "${to}"`,
        );
        const config = `# Written by the build from src/data/redirects.ts. Do not edit here.
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  # Files under /_astro/ get a new name whenever they change.
  SetEnvIf Request_URI "^/_astro/" fingerprinted
  Header set Cache-Control "public, max-age=31536000, immutable" env=fingerprinted
  Header set Cache-Control "no-cache" env=!fingerprinted
</IfModule>

# Addresses of the old website
${rules.join('\n')}
`;
        await writeFile(new URL('.htaccess', dir), config);
      },
    },
  };
}
