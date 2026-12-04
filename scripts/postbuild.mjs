// After `next build` (static export): the pages are fully server-rendered and need no React on the client.
// This strips the React/Next runtime from the HTML and loads the small interactive layer (src/engine) instead.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'out';

await build({
  entryPoints: { entry: 'src/engine/entry.js' },
  bundle: true,
  splitting: true,
  format: 'esm',
  minify: true,
  target: ['es2020', 'safari15'],
  outdir: path.join(OUT, 'js'),
  chunkNames: 'chunks/[name]-[hash]',
  sourcemap: true,
  legalComments: 'none',
  logLevel: 'warning',
});

const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? walk(p) : [p];
});

for (const file of walk(OUT)) {
  if (file.endsWith('.txt') && !file.endsWith('robots.txt')) { fs.rmSync(file); continue; }
  if (!file.endsWith('.html')) continue;
  let h = fs.readFileSync(file, 'utf8');
  const hasApp = h.includes('id="mg-data"');
  h = h
    .replace(/<link rel="preload" as="script"[^>]*>/g, '')
    .replace(/<script src="\/_next\/[^"]*"[^>]*><\/script>/g, '')
    .replace(/<script id="_R_">[\s\S]*?<\/script>/g, '')
    .replace(/<script>[\s\S]*?<\/script>/g, '')
    .replace(/<!--\/?\$-->/g, '');
  if (hasApp && !h.includes('src="/js/entry.js"')) h = h.replace('</body>', '<script type="module" src="/js/entry.js"></script></body>');
  fs.writeFileSync(file, h);
}
// client-side chunks of the Next runtime are no longer referenced; where Next puts them varies between
// environments (on Vercel there may be no _next/static/chunks at all), so walk whatever _next holds
const NEXT_DIR = path.join(OUT, '_next');
const html = walk(OUT).filter(f => f.endsWith('.html')).map(f => fs.readFileSync(f, 'utf8')).join('\n');
if (fs.existsSync(NEXT_DIR)) {
  for (const file of walk(NEXT_DIR)) {
    if (!/\.(js|map)$/.test(file)) continue;
    const url = '/' + path.relative(OUT, file).split(path.sep).join('/');
    if (html.includes(url.replace(/\.map$/, ''))) { console.warn('postbuild: kept (still referenced) ' + url); continue; }
    fs.rmSync(file);
  }
}
console.log('postbuild: static pages without client runtime, engine bundled to /js');
