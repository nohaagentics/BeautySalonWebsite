import type { AstroIntegration } from 'astro';
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

/** Everything the studio still owes a built page: marked elements and [bracketed] text. */
export function findPlaceholders(html: string): string[] {
  const visible = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
  const marked = [...visible.matchAll(/data-placeholder="([^"]+)"/g)].map((m) => m[1]);
  const bracketed = [...visible.replace(/<[^>]+>/g, '\n').matchAll(/\[[^\]\n]+\]/g)].map((m) => m[0]);
  return [...new Set([...marked, ...bracketed])];
}

interface Options {
  launched: boolean;
  toConfirm: readonly string[];
}

/**
 * Lists what is missing after each build. Once the site is marked as launched,
 * any open point stops the build, so no placeholder goes live by accident.
 */
export function launchCheck({ launched, toConfirm }: Options): AstroIntegration {
  return {
    name: 'launch-check',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        const open = new Map<string, string[]>();
        for (const file of files.sort()) {
          for (const item of findPlaceholders(await readFile(root + file, 'utf8'))) {
            open.set(item, [...(open.get(item) ?? []), file]);
          }
        }
        const list = [
          ...toConfirm,
          ...[...open].map(([item, pages]) => `${item} (${pages.length} page(s), first: ${pages[0]})`),
        ];
        if (!list.length) return;
        const message = `${list.length} points are open:\n${list.map((item) => `  ${item}`).join('\n')}`;
        if (launched) throw new Error(`The site is marked as launched, but ${message}`);
        logger.warn(message);
      },
    },
  };
}
