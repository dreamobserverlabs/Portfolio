// Uygulama klasörünün yanındaki orkestra/gorseller'den metinleri ve ekran görüntülerini siteye alır.
// Kullanım: npm run import   (cwebp gerekir: brew install webp)
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { slugs } from '../src/registry.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const from = process.argv[2] ?? join(root, '../../mobil/orkestra/gorseller');
const webp = (src, dst, w, q) => execFileSync('cwebp', ['-quiet', '-q', String(q), '-resize', String(w), '0', src, '-o', dst]);

for (const slug of slugs) {
  const dir = join(from, slug);
  const files = ['bilgi.md', 'simge.png', ...['tr', 'en'].flatMap((l) => [1, 2, 3].map((n) => `${l}-${n}.png`))];
  const missing = files.filter((f) => !existsSync(join(dir, f)));
  if (missing.length) { console.log(`${slug}: atlandı, eksik: ${missing.join(', ')}`); continue; }
  const img = join(root, 'public/img', slug);
  mkdirSync(img, { recursive: true });
  cpSync(join(dir, 'bilgi.md'), join(root, 'src/apps', `${slug}.md`));
  webp(join(dir, 'simge.png'), join(img, 'icon.webp'), 192, 88);
  for (const l of ['tr', 'en']) for (const n of [1, 2, 3]) webp(join(dir, `${l}-${n}.png`), join(img, `${l}-${n}.webp`), 640, 82);
  console.log(`${slug}: alındı`);
}
