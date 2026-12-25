// Sabit siteyi dist/ klasörüne üretir. `--serve` ile yerelde açar ve değişiklikte yeniden üretir.
import { cpSync, mkdirSync, rmSync, writeFileSync, watch, existsSync, statSync, createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { spawnSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, apps, missing } from './src/content.mjs';
import { home, appPage, privacyPage, notFound } from './src/pages.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const dist = join(root, 'dist');

function build() {
  rmSync(dist, { recursive: true, force: true });
  cpSync(join(root, 'public'), dist, { recursive: true });
  cpSync(join(root, 'src/styles.css'), join(dist, 'styles.css'));
  const paths = [];
  const page = (path, html) => {
    mkdirSync(join(dist, path), { recursive: true });
    writeFileSync(join(dist, path, 'index.html'), html);
    paths.push(path);
  };
  for (const l of ['en', 'tr']) {
    const base = l === 'tr' ? 'tr/' : '';
    page(base, home(l));
    for (const a of apps) {
      page(`${base}${a.slug}/`, appPage(a, l));
      page(`${base}${a.slug}/privacy/`, privacyPage(a, l));
    }
  }
  writeFileSync(join(dist, '404.html'), notFound());
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${site.url}/${p}</loc></url>`).join('')}</urlset>\n`);
  console.log(`${paths.length} sayfa üretildi`);
}

if (missing.length) console.warn(`Metni eksik uygulamalar: ${missing.join(', ')}`);
if (missing.length && process.env.WORKERS_CI) process.exit(1);
if (!process.argv.includes('--serve')) build();
else {
  const again = () => spawnSync(process.execPath, [join(root, 'build.mjs')], { stdio: 'inherit' });
  again();
  let timer;
  for (const d of ['src', 'public']) watch(join(root, d), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(again, 100); });
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
  createServer((req, res) => {
    let file = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    const ok = file.startsWith(dist) && existsSync(file);
    if (!ok) file = join(dist, '404.html');
    res.writeHead(ok ? 200 : 404, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  }).listen(3000, '127.0.0.1', () => console.log('http://localhost:3000'));
}
