// Web oyununu paketler ve Android projesinin assets klasörüne kopyalar.
//   node tools/build_web.mjs           -> tek seferlik derleme
//   node tools/build_web.mjs --serve   -> derle + http://localhost:5180 üzerinden dene
import { build } from 'esbuild';
import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist'), assets = join(root, 'android/app/src/main/assets/www');

async function make() {
  await rm(dist, { recursive: true, force: true }); await mkdir(join(dist, 'fonts'), { recursive: true });
  await build({ entryPoints: [join(root, 'web/src/main.js')], bundle: true, minify: true, format: 'iife', target: ['chrome84', 'safari15'], outfile: join(dist, 'app.js'), legalComments: 'none', logLevel: 'warning' });
  await cp(join(root, 'web/static'), dist, { recursive: true });
  await build({ entryPoints: [join(root, 'web/static/style.css')], bundle: true, minify: true, external: ['fonts/*'], target: ['chrome84', 'safari15'], outfile: join(dist, 'style.css'), allowOverwrite: true, logLevel: 'warning' });
  const f = (p, w, s) => cp(join(root, 'node_modules/@fontsource', p, 'files', `${p}-${s}-${w}-normal.woff2`), join(dist, 'fonts', `${p}-${s}-${w}.woff2`));
  for (const s of ['latin', 'latin-ext']) { await f('marcellus', 400, s); for (const w of [500, 700]) await f('saira-semi-condensed', w, s); }
  await rm(assets, { recursive: true, force: true }); await mkdir(assets, { recursive: true }); await cp(dist, assets, { recursive: true });
  console.log('hazır:', dist, '->', assets);
}
await make();
if (process.argv.includes('--serve')) {
  const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
  createServer(async (q, r) => { try { const p = normalize(decodeURIComponent(q.url.split('?')[0])); const b = await readFile(join(dist, p === '/' ? 'index.html' : p)); r.writeHead(200, { 'content-type': T[extname(p)] ?? (p === '/' ? T['.html'] : 'application/octet-stream') }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(5180, () => console.log('http://localhost:5180'));
}
