// Assemble source/ en www/ : node outils/assemble.mjs
// Les morceaux sont simplement mis bout à bout, dans l'ordre des noms. Aucune dépendance.
import { readFileSync as lis, writeFileSync as ecris, readdirSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const R = join(dirname(fileURLToPath(import.meta.url)), '..'), W = join(R, 'www');
const stop = m => { console.error('ARRÊT : ' + m); process.exit(1); };
const noms = readdirSync(join(R, 'source')).filter(n => /^\d\d[a-z]?-.*\.(html|css|js)$/.test(n)).sort();
const lire = n => lis(join(R, 'source', n), 'utf8').replace(/\r\n/g, '\n');
const page = noms.map(lire).join(''), js = noms.filter(n => n.endsWith('.js')).map(lire).join('');

try { new Function(js); } catch (e) { stop('erreur de syntaxe, ' + e.message); }
// tout vit dans une seule portée : deux fonctions du même nom s'écrasent sans rien dire
const vus = {}, doubles = new Set();
for (const [, n] of js.matchAll(/(?:^|[;}\n] ?)function ([\w$]+)\(/g)) vus[n] ? doubles.add(n) : vus[n] = 1;
if (doubles.size) stop('fonctions en double : ' + [...doubles].join(', '));
const v = (page.match(/const VERSION='(\d+)'/) || stop('VERSION introuvable'))[1];

ecris(join(W, 'index.html'), page);
// /voxel/ sert le même jeu, pour les icônes déjà posées sur un écran d'accueil
let vx = page;
for (const a of ['three.min.js', 'logo-cubes.webp', 'lilita-one.woff2', 'manifest.webmanifest', 'icones/'])
  for (const p of ['src="', 'href="', 'url(']) vx = vx.replaceAll(p + a, p + '../' + a);
vx = vx.replace("register('sw.js')", "register('../sw.js')");
if (!vx.includes("register('../sw.js')") || !vx.includes('src="../three.min.js"')) stop('chemins de /voxel/ incomplets');
mkdirSync(join(W, 'voxel'), { recursive: true }); ecris(join(W, 'voxel/index.html'), vx);
const sw = join(W, 'sw.js'), t = lis(sw, 'utf8'), t2 = t.replace(/'epivale-v26-c\d+'/, `'epivale-v26-c${v}'`);
if (!t2.includes(`'epivale-v26-c${v}'`)) stop('CACHE introuvable dans sw.js');
ecris(sw, t2);
console.log(`Version ${v} assemblée, ${noms.length} morceaux, ${Math.round(page.length / 1024)} Ko`);
