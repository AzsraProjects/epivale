// Joue en local : node outils/serveur.mjs, puis http://localhost:8127 ou le port affiché (ou l'adresse du PC sur le même wifi)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join, normalize, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const W = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
export const serveur = createServer(async (q, r) => {
  try {
    let f = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (/[\\/]$/.test(f)) f += 'index.html';
    const c = await readFile(join(W, f)); r.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(c);
  } catch { r.writeHead(404); r.end(); }
});
// plusieurs discussions en même temps : si 8127 est pris, on prend le port libre suivant
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  let p = 8127; serveur.on('error', e => { if (e.code == 'EADDRINUSE' && p < 8147) serveur.listen(++p); else throw e; });
  serveur.on('listening', () => console.log(`http://localhost:${p}`)); serveur.listen(p);
}
