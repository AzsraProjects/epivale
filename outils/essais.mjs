// Essais avant publication : npm run essais. Ajouter "photos" pour garder des captures dans photos/.
// La première fois : npm install, puis npx playwright install chromium
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { serveur } from './serveur.mjs';
await new Promise(ok => serveur.listen(0, ok));
const U = `http://localhost:${serveur.address().port}/`, PH = process.argv.includes('photos'); if (PH) mkdirSync('photos', { recursive: true });
let rate = 0; const dit = (n, ok, d = '') => { if (!ok) rate++; console.log((ok ? '  ok    ' : '  RATÉ  ') + n, d); };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
// __test=1 coupe la boucle d'animation : le temps n'avance que par jeu.etape(dt) et jeu.dessin(dt)
async function page(w = 852, h = 393) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true }), g = await c.newPage();
  g.on('pageerror', e => dit('erreur dans la page', false, String(e.stack || e).slice(0, 300)));
  await g.addInitScript(() => { window.__test = 1; }); return g;
}
// une partie avancée : cinq mondes, domaine, quelques objets
const avance = () => {
  for (let i = 0; i < 5; i++) if (!jeu.ZS[i] && i != jeu.Z) jeu.ZS[i] = { L: { region: 1, poules: 1, four: 1, vaches: 1, patis: 1, quai: 1, moiss: 2, porteur: 2, pause: 1 }, p: {}, s: {}, bag: {}, moy: 0, pile: 0 };
  Object.assign(jeu.L, { region: 1, poules: 1, four: 1, quai: 1, moiss: 2, porteur: 2 }); jeu.F.vendu = 1; jeu.J.arg = 54321;
};
const pret = async (g, w) => { await g.goto(U); await g.waitForTimeout(900); await g.evaluate(() => document.querySelector('#go').click()); await g.waitForTimeout(400); if (w) await g.evaluate(avance); };
const tape = async (g, s) => { const q = await g.locator(s).boundingBox(); if (!q) throw new Error(s + ' invisible'); await g.touchscreen.tap(q.x + q.width / 2, q.y + q.height / 2); await g.waitForTimeout(450); };

// mise en page : boutons trop petits (40 px), hors écran, textes coupés ou sous 12 px
const CTRL = (sel)=>{const R=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent!==null||getComputedStyle(e).position=='fixed'&&getComputedStyle(e).display!='none');const L=innerWidth,H=innerHeight,o=[],nom=e=>(e.id?'#'+e.id:'')+'.'+String(e.className).split(' ')[0]+' "'+(e.textContent||'').trim().slice(0,26)+'"';
const vis=e=>{for(let q=e;q&&q!=document.body;q=q.parentElement){const c=getComputedStyle(q);if(c.display=='none'||c.visibility=='hidden'||+c.opacity<.05)return false}const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
const defil=e=>{for(let q=e.parentElement;q;q=q.parentElement){const c=getComputedStyle(q);if(/auto|scroll/.test(c.overflowY+c.overflowX)&&(q.scrollHeight>q.clientHeight+2||q.scrollWidth>q.clientWidth+2))return q}return null};
for(const z of R)for(const e of z.querySelectorAll('*')){if(!vis(e)||e.classList.contains('hx'))continue;const r=e.getBoundingClientRect();
 if(e.tagName=='BUTTON'){const w=Math.round(e.offsetWidth),h=Math.round(e.offsetHeight);if(w<40||h<40)o.push('petit '+w+'x'+h+' '+nom(e));const d=defil(e);if(!d&&(r.left<-1||r.top<-1||r.right>L+1||r.bottom>H+1))o.push('hors ecran '+nom(e))}
 for(const n of e.childNodes)if(n.nodeType==3&&n.textContent.trim()){const f=parseFloat(getComputedStyle(e).fontSize);if(f<12)o.push('texte '+f+'px '+nom(e));const g=document.createRange();g.selectNodeContents(n);const t=g.getBoundingClientRect();
  const b=e.closest('button,.ca,.ba,.li,.tu,.cil,.lg,.mo,.blo,header,.rc,#goal,#cash,#rate,.cor,.vol');if(b){const k=b.getBoundingClientRect(),m=getComputedStyle(b).borderRadius;if(!b.matches('.cor,.vol')&&(t.left<k.left-1||t.right>k.right+1||t.top<k.top-2||t.bottom>k.bottom+2)&&!e.matches('u'))o.push('texte coupe '+nom(e))}
  if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX=='hidden')o.push('texte tronque '+nom(e))}}
return[...new Set(o)]};
console.log('Sauvegardes');
{
  const g = await page(); await pret(g, 1);
  const s = await g.evaluate(() => { const e = JSON.stringify(jeu.etat()); localStorage.setItem('epivale-voxel-1', e); localStorage.setItem('faire-du-ble-1', e); return e; });
  const E = () => g.evaluate(() => [Math.round(jeu.J.arg), jeu.ZS.length]), clef = () => g.evaluate(() => localStorage.getItem('faire-du-ble-1'));
  await g.goto(U + 'manifest.webmanifest'); await g.evaluate(e => { localStorage.setItem('epivale-voxel-1', e); }, s);
  await g.goto(U); await g.waitForTimeout(1300); let r = await E(); dit('la partie revient', r[0] >= 54321 && r[1] == 5, r);
  await g.goto(U + 'voxel/'); await g.waitForTimeout(1300); r = await E(); dit('la partie revient par /voxel/', r[0] >= 54321 && r[1] == 5, r);
  await g.goto(U + 'manifest.webmanifest'); await g.evaluate(e => { localStorage.clear(); localStorage.setItem('faire-du-ble-1', e); }, s);
  await g.goto(U); await g.waitForTimeout(1500); r = await E(); dit('une très ancienne partie est reprise', r[1] == 5, r); dit('et sa clé reste intacte', await clef() === s);
  await g.context().close();
}
console.log('Triche');
{
  // en vrai (sans __test), rien du jeu n'est posé sur window
  const c = await b.newContext({ viewport: { width: 852, height: 393 }, isMobile: true, hasTouch: true }), p = await c.newPage(); p.on('pageerror', e => dit('erreur dans la page', false, String(e.stack || e).slice(0, 300)));
  await p.goto(U); await p.waitForTimeout(1200);
  dit('console fermée : ni jeu, ni donne, ni save, ni hmac', await p.evaluate(() => [window.jeu, window.donne, window.save, window.hmac, window.charge].every(x => x === undefined)));
  await c.close();
  // f retouche la sauvegarde principale ; c : avec une copie scellée à côté
  const cas = [['partie honnête', '', 1, 0], ['vieille partie sans sceau ni copie', 'delete d.sg', 0, 0], ['sceau faux', 'd.arg = 1e12', 1, 1], ['sceau retiré', 'd.arg = 1e12; delete d.sg', 1, 1]];
  for (const [n, f, cp, tr] of cas) {
    const g = await page(); await pret(g, 1); const e = await g.evaluate(() => JSON.stringify(jeu.etat()));
    await g.goto(U + 'manifest.webmanifest'); await g.evaluate(([e, f, cp]) => { localStorage.clear(); const d = JSON.parse(e); new Function('d', f)(d); localStorage.setItem('epivale-voxel-1', JSON.stringify(d)); if (cp) localStorage.setItem('epivale-voxel-1-copie0', e); }, [e, f, cp]);
    await g.goto(U); await g.waitForTimeout(1500); const r = await g.evaluate(() => [Math.round(jeu.J.arg), jeu.DO.fa || 0, jeu.ZS.length]);
    dit('sauvegarde : ' + n, (tr ? r[0] < 1e9 && r[1] >= 1 : r[0] >= 54321 && r[1] == 0) && r[2] == 5, r);
    await g.context().close();
  }
}
console.log('Mondes');
{
  const g = await page(); await pret(g, 1);
  for (let z = 0; z < 5; z++) dit('monde ' + z, await g.evaluate(z => { jeu.voyage(z, 1); const P = jeu.PL.filter(a => !a.off); for (let i = 0; i < 1500; i++) { const q = P[(i >> 4) * 7 % P.length]; jeu.J.x += (q.x - jeu.J.x) * .1; jeu.J.z += (q.z - jeu.J.z) * .1; jeu.etape(1 / 30); } jeu.dessin(.03); return jeu.Z == z && isFinite(jeu.J.arg); }, z));
  await g.context().close();
}
console.log('Progression');
{
  const g = await page(); await pret(g, 1);
  // retour à chaud : le téléphone a gardé le jeu en mémoire une heure
  const r = await g.evaluate(() => { for (let i = 0; i < 60; i++) jeu.etape(1 / 30); jeu.J.moy = jeu.J.pw = 50; let H = true; Object.defineProperty(document, 'hidden', { configurable: true, get: () => H });
    const ev = () => document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); ev(); const a = jeu.J.arg, n0 = Date.now; Date.now = () => n0() + 3600e3; H = false; ev(); Date.now = n0; return [a, jeu.J.arg]; });
  dit('retour à chaud : l\'absence rapporte', r[1] > r[0] + 1000, r.map(Math.round));
  const d = await g.evaluate(() => { const Z1 = jeu.ZS[1], q = Z1.L.quai; jeu.DO.vu = 0; Z1.L.quai = 1; const a = jeu.domOK(); Z1.L.quai = 0; const b = jeu.domOK(); Z1.L.quai = q; return [a, b].join(); });
  dit('domaine ouvert dès deux mondes et un quai', d == 'true,false', d);
  const p = await g.evaluate(() => { const k = jeu.ZN[jeu.Z].it[0], s = jeu.L.statue; jeu.L.statue = 1; const a = jeu.prix(k); jeu.L.statue = 3; const b = jeu.prix(k); jeu.L.statue = s; return Math.round(b / a * 10) / 10; });
  dit('statue niveau 3 : ventes doublées', p == 2, p);
  const st = await g.evaluate(() => { const L = jeu.L, s = { ...L }; Object.assign(L, { poules: 1, quai: 1, four: 1, pause: 1, arbre: 1, vaches: 1, patis: 1, statue: 1, region: 0 }); jeu.maj(); const c = jeu.chantierF(), v = jeu.dispA(['statue']).length; for (const k in s) L[k] = s[k]; jeu.maj(); return (c && c.id) + ',' + v; });
  dit('statue achetée : la route reste proposée, les niveaux de statue passent dans les ventes', st == 'region,1', st);
  const sv = await g.evaluate(() => jeu.debit({ L: { compta: 1 }, pw: 100 }));
  dit('sans toi, une ferme tourne au tiers', Math.round(sv) == 35, sv);
  await g.context().close();
}
console.log('Rendu');
{
  const g = await page(); await g.goto(U + '?style=2'); await g.waitForTimeout(900); await g.evaluate(() => document.querySelector('#go').click()); await g.waitForTimeout(400); await g.evaluate(avance);
  const r = await g.evaluate(() => { for (let i = 0; i < 30; i++) jeu.etape(1 / 30); jeu.dessin(1 / 30); const av = JSON.stringify(jeu.lumieres()); for (let i = 0; i < 20; i++) jeu.dessin(1 / 30); return [jeu.STY2, av == JSON.stringify(jeu.lumieres()), localStorage.getItem('epivale-style')].join(); });
  dit('style 2 : actif, lumières du jour intactes après le rendu', r == 'true,true,2', r);
  await g.goto(U + '?style=1'); await g.waitForTimeout(900); dit('style 1 : retour à l\'ancien rendu, gardé sur l\'appareil', await g.evaluate(() => !jeu.STY2));
  await g.goto(U); await g.waitForTimeout(900); dit('style 1 reste choisi sans l\'adresse', await g.evaluate(() => !jeu.STY2));
  await g.context().close();
  const h = await page(); await h.goto(U); await h.waitForTimeout(900); dit('nouveau rendu par défaut', await h.evaluate(() => jeu.STY2));
  await h.context().close();
  // ombres douces : l'interrupteur du menu, au doigt, recharge le jeu sans perdre la partie
  const o = await page(); await pret(o, 1); await o.evaluate(() => { jeu.J.arg = 777777; for (let i = 0; i < 30; i++) jeu.etape(1 / 30); jeu.dessin(.1); });
  const av = await o.evaluate(() => jeu.OMB); await tape(o, '#menuB'); await o.waitForTimeout(400); await o.locator('#ombB').scrollIntoViewIfNeeded(); await tape(o, '#ombB'); await o.waitForTimeout(2500);
  const ap = await o.evaluate(() => [jeu.OMB, Math.round(jeu.J.arg) >= 777777]); await o.evaluate(() => { for (let i = 0; i < 10; i++) jeu.dessin(1 / 30); });
  dit('ombres douces : l\'interrupteur au doigt, la partie reste', av === false && ap.join() == 'true,true', [av, ...ap]);
  await o.context().close();
  // brume : après la maison, le domaine et le mode construction restent nets
  const m = await page(); await pret(m, 1);
  const br = await m.evaluate(() => { jeu.voyage('dom', 1); for (let i = 0; i < 60; i++) jeu.etape(1 / 30); jeu.entreMA(true); for (let i = 0; i < 30; i++) { jeu.etape(1 / 30); jeu.dessin(1 / 30); } jeu.sortMA(true); jeu.B.on = true; jeu.B.cx = jeu.J.x; jeu.B.cz = jeu.J.z; for (let i = 0; i < 60; i++) { jeu.etape(1 / 30); jeu.dessin(1 / 30); } const b = jeu.brume(); jeu.B.on = false; return b; });
  dit('brume : nette au domaine après la maison, en construction', br[0] > br[2] + 10, br);
  await m.context().close();
}
console.log('Menus au doigt');
for (const [w, h] of [[852, 393], [667, 375]]) {
  const g = await page(w, h); await pret(g, 1); await g.evaluate(() => { for (let i = 0; i < 30; i++) jeu.etape(1 / 30); jeu.dessin(.1); document.querySelector('#rw').classList.remove('on'); document.querySelector('#amB').hidden = false; });
  for (const [n, id] of [['Quêtes', '#cnB'], ['Voyage', '#zoneB'], ['Menu', '#menuB'], ['Améliorer', '#amB']]) {
    const x = await g.locator(id).boundingBox({ timeout: 2000 }).catch(() => null); if (!x) { dit(`${n} ${w}`, false, 'invisible'); continue; }
    const avant = await g.evaluate(() => document.querySelectorAll('.fen.on,.vol.on').length); await g.touchscreen.tap(x.x + x.width / 2, x.y + x.height / 2); await g.waitForTimeout(500);
    const ouvert = await g.evaluate(() => document.querySelectorAll('.fen.on,.vol.on').length) != avant; if (PH) await g.screenshot({ path: `photos/${n}-${w}.png` });
    const m = await g.evaluate(CTRL, '.fen.on,.vol.on,#shop.on,#am.on,#mm.on'); dit(`${n} ${w}x${h}, mise en page`, !m.length, m.slice(0, 3));
    const c = await g.evaluate(() => { for (const e of document.querySelectorAll('.fx')) { const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2; if (r.width && document.elementFromPoint(x, y) == e) return [x, y]; } return null; });
    if (c) await g.touchscreen.tap(...c); await g.waitForTimeout(500);
    dit(`${n} ${w}x${h}`, ouvert && !!c && await g.evaluate(() => document.querySelectorAll('.fen.on,.vol.on').length) == avant);
  }
  await g.context().close();
}
console.log('Mini-jeux');
{
  const g = await page(); await pret(g, 1); const n = await g.evaluate(() => jeu.JEUX.length);
  await g.evaluate(() => { jeu.evFin0(); jeu.evNait('jeu'); jeu.J.x = jeu.EV.x + 1; jeu.J.z = jeu.EV.z + 1; for (let i = 0; i < 40; i++) jeu.etape(1 / 30); jeu.dessin(.1); });
  // la transition peut rester figée un moment dans le navigateur de test (rendu logiciel) : attendre qu'elle soit finie plutôt qu'un délai fixe,
  // car le jeu ignore une transition demandée pendant une autre
  const ouvert = () => g.waitForFunction(() => jeu.EV.on == 1 && document.querySelector('#iris').style.display != 'grid', null, { timeout: 12000 }).then(() => 1, () => 0);
  const ferme = () => g.waitForFunction(() => !jeu.EV.on && !document.body.classList.contains('evj') && document.querySelector('#iris').style.display != 'grid', null, { timeout: 12000 }).then(() => true, () => false);
  await tape(g, '#evB'); dit('la borne ouvre un jeu au doigt', await ouvert());
  const sort = async () => { await g.evaluate(() => { jeu.EV.s = Math.max(1, jeu.EV.s); jeu.evFin(); }); await g.waitForSelector('#rw.on', { timeout: 9000 }); await g.evaluate(() => document.querySelector('#rwN').click()); return ferme(); };
  await sort();
  for (let z = 0; z < n; z++) {
    await g.evaluate(z => jeu.evOuvre(z), z); await ouvert(); await g.waitForTimeout(300);
    const o = await g.evaluate(z => { const J = jeu.JEUX[z]; for (let i = 0; i < 330 && jeu.EV.on == 1 && !jeu.EV.fini; i++) { if (i > 70 && i % 9 == 0) { J.tap(120 + (i * 37) % 600, 200); if (J.glisse) J.glisse(180 + (i * 37) % 600, 120); if (J.lache) J.lache(); } jeu.dessin(1 / 30); } return jeu.EV.on; }, z);
    if (PH) await g.screenshot({ path: `photos/jeu-${z}.png` }); if (o == 1 || o == 2) { if (o == 2) { await g.waitForSelector('#rw.on', { timeout: 9000 }); } dit('jeu ' + z, o == 1 ? await sort() : true); if (o == 2) { await g.evaluate(() => document.querySelector('#rwN').click()); await ferme(); } } else dit('jeu ' + z, false, 'non ouvert');
  }
  await g.evaluate(() => jeu.evOuvre(1)); await ouvert(); await g.waitForTimeout(300);
  const v = await g.evaluate(() => { const l = [jeu.EV.nv2]; for (let i = 0; i < 1500 && jeu.EV.on == 1; i++) { jeu.dessin(1 / 30); if (l.at(-1) != jeu.EV.nv2) l.push(jeu.EV.nv2); } return l.join() + ' ' + jeu.EV.fini; });
  dit('plateforme : deux cœurs, la troisième chute arrête', v == '2,1,0 1', v);
  await g.waitForSelector('#rw.on', { timeout: 9000 }); await g.evaluate(() => document.querySelector('#rwN').click()); await ferme(); await g.evaluate(() => jeu.evOuvre(2)); await ouvert(); await g.waitForTimeout(300);
  // luge : un rocher posé devant la luge à chaque fois qu'elle n'est plus sonnée
  const u = await g.evaluate(() => { const E = jeu.EV, J = jeu.JEUX[2], l = [E.nv2]; let s = E.s, baisse = 0;
    for (let i = 0; i < 1500 && E.on == 1; i++) { if (!E.inv && !E.fini && !E.l.some(q => q.k == 'R' && !q.fin && q.m.position.z > 1)) J.met('R', 2.5, E.lu.position.x); jeu.dessin(1 / 30); if (E.s < s) baisse = 1; s = E.s; if (l.at(-1) != E.nv2) l.push(E.nv2); }
    return l.join() + ' ' + E.fini + ' ' + baisse; });
  dit('luge : deux cœurs, le troisième choc arrête, sans perte de points', u == '2,1,0 1 0', u);
  await g.waitForSelector('#rw.on', { timeout: 9000 }); await g.evaluate(() => document.querySelector('#rwN').click()); await ferme(); await g.evaluate(() => jeu.evOuvre(6)); await ouvert(); await g.waitForTimeout(300);
  // pommes : une tape ne bouge pas le panier, glisser le déplace d'autant, où que soit le doigt
  const a = await g.evaluate(() => { const E = jeu.EV, J = jeu.JEUX[6], W = jeu.ecran()[0]; J.tap(W * .8); const t = E.cx; J.glisse(W * .9); const d = E.cx; J.lache(); J.tap(W * .1); J.glisse(W * .05); return [t, d > 0.5, E.cx < d].join(); });
  dit('pommes : le panier suit le glissé, pas la tape', a == '0,true,true', a);
  await g.context().close();
}
console.log('Domaine : Barnabé et le niveau');
{
  // nouvelle partie : niveau 1, Barnabé à l'entrée, quatre bulles au vrai doigt puis son panneau
  const g = await page(); await pret(g, 1);
  const a = await g.evaluate(() => { jeu.voyage('dom', 1); for (let i = 0; i < 30; i++) jeu.etape(1 / 30); jeu.J.x = jeu.GD.x - .7; jeu.J.z = jeu.GD.z + 1; for (let i = 0; i < 10; i++) jeu.etape(1 / 30); jeu.dessin(1 / 30); return [jeu.DO.dn, jeu.GD.pres]; });
  dit('nouvelle partie : domaine niveau 1, bouton Parler près de Barnabé', a.join() == '1,true', a);
  for (let i = 0; i < 5; i++) { await tape(g, '#outils [data-a=gard]'); await g.evaluate(() => jeu.dessin(1 / 30)); }
  const b1 = await g.evaluate(() => [jeu.DO.gd, document.querySelector('#gd').classList.contains('on'), document.querySelector('#gdL').textContent.includes('Projet du village')]);
  dit('première rencontre : quatre bulles puis le panneau du domaine', b1.join() == '1,true,true', b1);
  if (PH) await g.screenshot({ path: 'photos/barnabe.png' });
  const m = await g.evaluate(CTRL, '#gd'); dit('panneau du domaine, mise en page', !m.length, m.slice(0, 3));
  // apporter au doigt appuyé : le projet avance (la boucle est coupée, on fait tourner le rendu pendant l'appui)
  await g.evaluate(() => { jeu.DO.res.bois = 50; jeu.DO.res.pierre = 50; jeu.ouvreGd(); });
  await g.waitForTimeout(500); const q = await g.locator('#gdL [data-g=ap]').boundingBox(); await g.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await g.mouse.down();
  await g.evaluate(async () => { const t = performance.now(); while (performance.now() - t < 2800) { jeu.dessin(1 / 30); await new Promise(r => setTimeout(r, 16)); } }); await g.mouse.up();
  const ap = await g.evaluate(() => [jeu.DO.dp.bois, jeu.DO.dp.pierre, jeu.DO.res.bois]); dit('apporter au doigt appuyé : bois et pierre livrés', ap.join() == '30,15,20', ap);
  await g.context().close();
  // ancienne partie : niveau donné d'après le terrain et la mine, taille payée rendue, rien ne rétrécit
  const h = await page(); await pret(h, 1);
  const c = await h.evaluate(() => { Object.assign(jeu.DO, { vu: 1, dn: 0, lvl: 2, mp: 1, co: 10 }); jeu.voyage('dom', 1); for (let i = 0; i < 10; i++) jeu.etape(1 / 30); return [jeu.DO.dn, jeu.TI(), jeu.DO.lr, jeu.DO.co > 10, jeu.mineOK(), jeu.gt() > 21]; });
  dit('ancienne partie : niveau 5, terrain gardé, cœurs rendus, mine ouverte', c.join() == '5,2,2,true,true,true', c);
  // montée de niveau : conditions remplies, projet livré, fête et terrain plus grand
  const u = await h.evaluate(() => { const D = jeu.DO; D.dn = 6; D.lvl = 0; D.lr = 0; for (let i = 0; i < 9; i++) D.vi.push({ i, a: 0, j: 0, e: null, f: 1 }); D.mp = 10; for (const c of jeu.CAT) if (c.ch > 0) D.it.push({ t: c.id, x: -9, z: -9, r: 0 }); jeu.charme();
    Object.assign(D.dp, { bois: 600, pierre: 500, tablette: 80, couronne: 60, 'm:or': 30 }); const t0 = jeu.TI(), p = jeu.pretG(); jeu.monteDom(); return [p, D.dn, t0, jeu.TI(), document.querySelector('#rw').classList.contains('on')]; });
  dit('montée au niveau 7 : fête, terrain agrandi', u.join() == 'true,7,2,3,true', u);
  // métiers, halle, portes
  const w = await h.evaluate(() => { const D = jeu.DO; document.querySelector('#rw').classList.remove('on'); D.it = D.it.filter(o => o.t != 'halle'); jeu.charme(); D.vi.length = 0; D.vi.push({ i: 2, a: 0, j: 0, e: null, f: 1 }, { i: 11, a: 0, j: 0, e: null, f: 1 }); jeu.auT.s = null; const bo = jeu.effet('bois'), pr0 = jeu.auT('prix');
    D.res.bois = 0; jeu.ouvrage(40); D.it.push({ t: 'halle', x: 8, z: 8, r: 0 }); jeu.charme(); D.ce.ble = 400; D.cv = 1; D.bo = 0; jeu.venteHalle(60); return [bo, D.res.bois, pr0, jeu.auT('prix'), D.bo > 0, jeu.remP() < 1]; });
  dit('métiers au travail, halle qui vend le surplus, portes moins chères', w.join() == '1.5,4,false,true,true,true', w);
  await h.context().close();
}
await b.close(); serveur.close(); console.log(rate ? `\n${rate} essai(s) raté(s) : ne pas publier` : '\nTout est bon'); process.exit(rate ? 1 : 0);
