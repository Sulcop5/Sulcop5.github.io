import { secureOutput } from './tools/secure-output.mjs';
import { defineConfig } from 'astro/config';
import { sitemap } from './tools/sitemap.mjs';

// 零外观变化的三条硬约束：
// 1. compressHTML:false —— 不压缩 HTML 空白
// 2. inlineStylesheets:'never' —— CSS 一律输出为独立文件，不内联
// 3. cssMinify:false —— 不压缩 CSS，保持与源文件一致
export default defineConfig({
  integrations: [secureOutput, sitemap],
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
