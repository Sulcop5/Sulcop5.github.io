import { readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { sep } from 'node:path';

export const sitemap = {
  name: 'site-sitemap',
  hooks: {
    async 'astro:build:done'({ dir, logger }) {
      const files = await readdir(fileURLToPath(dir), { recursive: true, withFileTypes: false });
      const entries = files
        .filter(file => /\.(html|pdf)$/i.test(file))
        .map(file => file.split(sep).map(encodeURIComponent).join('/').replace(/(^|\/)index\.html$/, '$1'))
        .sort()
        .map(path => '  <url><loc>https://sulcop5.github.io/' + path + '</loc></url>');
      await writeFile(new URL('sitemap.xml', dir), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries, '</urlset>', '',
      ].join('\n'));
      logger.info('Sitemap URLs: ' + entries.length);
    },
  },
};
