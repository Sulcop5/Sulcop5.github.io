import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// GitHub Pages serves static HTML. Hash only the inline scripts in the final output.
function policy(html) {
  const hashes = [];
  for (const [, attrs, source] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const digest = createHash('sha256').update(source.replace(/\r\n?/g, '\n')).digest('base64');
    hashes.push("'sha256-" + digest + "'");
  }
  return [
    "base-uri 'none'", "object-src 'none'", "form-action 'none'",
    "frame-src 'self'", "script-src 'self' https://www.googletagmanager.com " + hashes.join(' '),
  ].join('; ');
}

export const secureOutput = {
  name: 'secure-static-output',
  hooks: {
    async 'astro:build:done'({ dir }) {
      const root = fileURLToPath(dir);
      for (const name of await readdir(root, { recursive: true })) {
        if (/\.(?:md|zip|py|bak|env)$/i.test(name))
          throw new Error('Unexpected source or archive in public output: ' + name);
        if (!name.endsWith('.html')) continue;
        const file = join(root, name);
        const html = await readFile(file, 'utf8');
        const meta = '<meta http-equiv="Content-Security-Policy" content="' + policy(html) + '">';
        const result = html.replace(/<meta charset=[^>]+>/i, tag => tag + '\n    ' + meta);
        if (result === html) throw new Error('Missing charset in ' + name);
        await writeFile(file, result);
      }
    },
  },
};
