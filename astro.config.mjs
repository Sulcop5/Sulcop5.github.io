import { secureOutput } from './tools/secure-output.mjs';
import { copyFileSync, cpSync, mkdirSync } from 'node:fs';

import { defineConfig } from 'astro/config';

// 零外观变化的三条硬约束：
// 1. compressHTML:false —— 不压缩 HTML 空白
// 2. inlineStylesheets:'never' —— CSS 一律输出为独立文件，不内联
// 3. cssMinify:false —— 不压缩 CSS，保持与源文件一致
// Keep the standalone vault usable in both dev and production.
const vendor = new URL('./public/Notes/vendor/', import.meta.url);
mkdirSync(vendor, { recursive: true });
for (const [pkg, file] of [['dompurify', 'purify.min.js'], ['katex', 'katex.min.css'], ['katex', 'katex.min.js']]) {
  copyFileSync(new URL('./node_modules/' + pkg + '/dist/' + file, import.meta.url), new URL(file, vendor));
}
cpSync(new URL('./node_modules/katex/dist/fonts/', import.meta.url), new URL('fonts/', vendor), { recursive: true });
for (const pkg of ['katex','dompurify']) {
  copyFileSync(new URL('./node_modules/' + pkg + '/LICENSE', import.meta.url), new URL(pkg + '-LICENSE.txt', vendor));
}

export default defineConfig({
  integrations: [secureOutput],
  site: 'https://sulcop5.github.io',
  compressHTML: false,
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      cssMinify: false,
    },
  },
});
