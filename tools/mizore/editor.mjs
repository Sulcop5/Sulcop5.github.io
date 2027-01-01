// Only started by edit:mizore. The normal site build has no editor or write endpoint.
import { dev } from 'astro';
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createHash, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../../', import.meta.url)));
const host = '127.0.0.1';
const port = 4750;
const origin = `http://${host}:${port}`;
const file = 'src/mizore/copy.json';
const assets = new Map([
  ['/edit/', ['index.html', 'text/html']],
  ['/edit/editor.js', ['editor.js', 'text/javascript']],
  ['/edit/editor.css', ['editor.css', 'text/css']],
]);

function readCopy() {
  const source = readFileSync(file, 'utf8');
  return {
    copy: JSON.parse(source),
    revision: createHash('sha256').update(source).digest('hex'),
  };
}

async function editor(req, res, next) {
  const path = req.url.split('?')[0];
  if (path !== '/edit/copy' && !assets.has(path)) return next();
  const send = (status, data, type = 'application/json') => {
    res.writeHead(status, {
      'Content-Type': type + '; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Frame-Options': 'DENY',
      'Content-Security-Policy': "frame-ancestors 'none'; object-src 'none'; base-uri 'none'",
    });
    res.end(type === 'application/json' ? JSON.stringify(data) : data);
  };
  try {
    if (req.headers.host !== `${host}:${port}`) return send(403, {});
    if (req.method === 'GET') {
      if (path === '/edit/copy') return send(200, readCopy());
      const [name, type] = assets.get(path);
      return send(200, readFileSync(new URL(name, import.meta.url)), type);
    }
    if (req.method !== 'POST' || path !== '/edit/copy') return send(405, {});
    if (req.headers.origin !== origin || req.headers['content-type'] !== 'application/json') {
      return send(403, { message: '仅允许本机编辑器保存。' });
    }

    let body = '';
    req.setEncoding('utf8');
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 512 * 1024) return send(413, { message: '文案文件过大。' });
    }
    const { copy, revision } = JSON.parse(body);
    const current = readCopy();
    if (revision !== current.revision) {
      return send(409, { message: '文件已在别处修改。请先保留你的修改，再刷新页面合并。' });
    }
    const keys = Object.keys(current.copy);
    if (!copy || Object.keys(copy).length !== keys.length || keys.some(k => typeof copy[k] !== 'string')) {
      return send(400, { message: '文案字段有变化，请刷新后重试。' });
    }

    // Keep the check and replace together, even when two tabs save concurrently.
    const ordered = Object.fromEntries(keys.map(key => [key, copy[key]]));
    const temp = `${file}.${randomUUID()}.tmp`;
    writeFileSync(temp, JSON.stringify(ordered, null, 2) + '\n', { flag: 'wx' });
    renameSync(temp, file);
    send(200, readCopy());
  } catch (error) {
    console.error(error);
    send(500, { message: '无法读取或保存文案，请检查本地文件。' });
  }
}

await dev({
  server: { host, port, open: process.argv.includes('--open') ? '/edit/' : false },
  devToolbar: { enabled: false },
  vite: {
    server: { strictPort: true },
    plugins: [{
      name: 'mizore-local-editor',
      configureServer(server) { server.middlewares.use(editor); },
    }],
  },
});
console.log('Mizore Player 文案调试  ' + origin + '/edit/');
