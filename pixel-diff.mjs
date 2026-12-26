import { fileURLToPath } from 'node:url';
import { resolve, sep } from 'node:path';
import { realpath } from 'node:fs/promises';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';

const ORIG_DIR = await realpath(process.argv[2] || fileURLToPath(new URL('../Backup/sulcop5.github.io-20261225/', import.meta.url)));
const BUILT_DIR = await realpath(fileURLToPath(new URL('./dist/', import.meta.url)));
const ORIG = 'http://baseline.test';
const BUILT = 'http://built.test';

// Serve only the two local trees inside Playwright. No listening ports or external requests.
async function serveLocal(route) {
  const url = new URL(route.request().url());
  const root = url.origin === ORIG ? ORIG_DIR : url.origin === BUILT ? BUILT_DIR : null;
  if (!root) return route.abort();
  try {
    const path = decodeURIComponent(url.pathname);
    const file = await realpath(resolve(root, '.' + path + (path.endsWith('/') ? 'index.html' : '')));
    if (!file.startsWith(root + sep)) return route.abort();
    return route.fulfill({ path: file });
  } catch {
    return route.fulfill({ status: 404 });
  }
}

const PAGES = [
  { name: 'home', path: '/' },
  { name: 'music', path: '/Music/' },
  { name: 'obsidian', path: '/Obsidian/' },
  { name: 'typography', path: '/Typography/' },
];
const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
} catch {
  browser = await chromium.launch({ channel: 'msedge' });
}

let failures = 0;

try {
for (const p of PAGES) {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });

    await ctx.route('**/*', serveLocal);

    const aTop = await shoot(ctx, ORIG + p.path, 0);
    const bTop = await shoot(ctx, BUILT + p.path, 0);
    const aBot = await shoot(ctx, ORIG + p.path, Number.MAX_SAFE_INTEGER);
    const bBot = await shoot(ctx, BUILT + p.path, Number.MAX_SAFE_INTEGER);
    // 对照组：同一构建产物加载两次，检测测试本身是否仍含非确定性
    const cTop = await shoot(ctx, BUILT + p.path, 0);
    await ctx.close();

    const rTop = compare(aTop, bTop);
    const rBot = compare(aBot, bBot);
    const ctrl = compare(bTop, cTop);
    const ok = rTop.pass && rBot.pass;

    if (ok) {
      console.log(`PASS  ${p.name} @ ${vp.name}  (顶部 ${rTop.significant} / 底部 ${rBot.significant} 显著差异)`);
    } else {
      failures++;
      console.log(`DIFF  ${p.name} @ ${vp.name}  顶部=${rTop.significant} 底部=${rBot.significant}`);
    }
    if (ctrl.significant > 0) {
      console.log(`      ⚠ 对照组 built-vs-built 显著=${ctrl.significant}（测试仍含环境非确定性）`);
    }
  }
}

} finally {
  await browser.close();
}

console.log('');
console.log(failures === 0 ? '=== 全部通过：差异在阈值内 ===' : `=== ${failures} 个视口存在差异 ===`);
process.exit(failures === 0 ? 0 : 1);

async function shoot(ctx, url, scrollY) {
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 30000 });
  await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  if (scrollY > 0) {
    await page.evaluate((y) => window.scrollTo(0, y), scrollY);
    await page.waitForTimeout(100);
  }
  const buf = await page.screenshot();
  await page.close();
  return PNG.sync.read(buf);
}

function compare(a, b) {
  if (a.width !== b.width || a.height !== b.height) {
    return { pass: false, significant: -1, reason: `尺寸不同 ${a.width}x${a.height} vs ${b.width}x${b.height}` };
  }
  let significant = 0;
  for (let i = 0; i < a.data.length; i += 4) {
    const d0 = Math.abs(a.data[i] - b.data[i]);
    const d1 = Math.abs(a.data[i + 1] - b.data[i + 1]);
    const d2 = Math.abs(a.data[i + 2] - b.data[i + 2]);
    const d3 = Math.abs(a.data[i + 3] - b.data[i + 3]);
    // 阈值 16：噪点纹理(4% 透明度)最大通道贡献约 ±10，真实渲染差异在 50+。
    // 阈值 + 最小像素数(5)双保险，隔离单像素噪点抖动。
    if (d0 > 16 || d1 > 16 || d2 > 16 || d3 > 16) significant++;
  }
  return { pass: significant <= 5, significant };
}
