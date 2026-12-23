// Une discussion = un dossier à côté du dépôt (git worktree) sur sa propre branche, pour travailler à plusieurs en même temps.
// npm run discussion -- <nom>   crée ../epivale-<nom> depuis main à jour, installe les outils d'essais
// npm run discussion -- liste   montre les dossiers ouverts
// npm run discussion -- fin <nom>   range le dossier (refuse s'il reste des changements non publiés)
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const R = resolve(dirname(fileURLToPath(import.meta.url)), '..'), sh = (c, cwd = R) => execSync(c, { cwd, stdio: 'inherit' });
const [a, b] = process.argv.slice(2), ok = n => /^[a-z0-9-]+$/.test(n || '');
if (!a || a == 'liste') sh('git worktree list');
else if (a == 'fin') { if (!ok(b)) throw new Error('nom attendu : npm run discussion -- fin <nom>'); sh(`git worktree remove ${JSON.stringify(join(R, '..', 'epivale-' + b))}`); console.log(`Dossier epivale-${b} rangé. La branche ${b} reste dans git.`); }
else {
  if (!ok(a)) throw new Error('nom en minuscules, chiffres et tirets, par exemple : graphismes');
  const D = join(R, '..', 'epivale-' + a); if (existsSync(D)) throw new Error(D + ' existe déjà');
  sh('git fetch origin main');
  const br = execSync(`git branch --list ${a}`, { cwd: R }).toString().trim();
  sh(br ? `git worktree add ${JSON.stringify(D)} ${a}` : `git worktree add -b ${a} ${JSON.stringify(D)} origin/main`);
  sh('npm ci --no-audit --no-fund', D);
  console.log(`\nPrêt : ${D}\nOuvre ce dossier dans une nouvelle fenêtre VS Code (code ${JSON.stringify(D)}) et lance-y une nouvelle discussion.`);
}
