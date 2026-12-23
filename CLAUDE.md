# Epivale : guide de reprise

Jeu de ferme 3D (three.js 0.160), jouable au doigt dans le navigateur, posé en icône sur le téléphone. But à terme : App Store et Google Play. Le propriétaire parle français : réponses courtes, concrètes, en français, sans tiret long. Le code, les noms et les textes sont en français.

En ligne : https://azsraprojects.github.io/epivale/ (et `/voxel/`, même jeu, pour les anciennes icônes).

## Travailler

- **`source/` est la seule source.** Ne jamais modifier `www/index.html`, `www/voxel/index.html` ni `CACHE` dans `sw.js` : ils sont fabriqués.
- `npm run assemble` : met les morceaux bout à bout (ordre des noms), vérifie la syntaxe et les fonctions en double.
- `npm run joue` : le jeu sur http://localhost:8127.
- `npm run essais` : assemble puis teste. Première fois : `npm install`, puis `npx playwright install chromium`. `node outils/essais.mjs photos` garde des captures dans `photos/`.
- **Publier** : augmenter `VERSION` (`grep -rn "const VERSION" source`), `npm run essais` sans échec, puis commit et push sur `main`. GitHub Actions met en ligne en une minute environ, vérifier ensuite que le site sert la nouvelle version.
- **Les changements se font sur le site en ligne** : le propriétaire et quelques testeurs jouent sur https://azsraprojects.github.io/epivale/, pas en local. Une modification demandée se publie dès que les essais passent, sans attendre de test local. Demander d'abord seulement si elle est ambiguë ou risque de casser une partie.
- Le dépôt est public : ne jamais y mettre de sauvegarde de joueur, d'information personnelle ni de clé.

### Plusieurs discussions en même temps

- Chaque discussion travaille dans son propre dossier et sa propre branche : `npm run discussion -- <nom>` crée `../epivale-<nom>` depuis main à jour. `npm run discussion -- liste` montre les dossiers, `npm run discussion -- fin <nom>` en range un (refusé s'il reste des changements).
- Le dossier `epivale` reste sur main. Ne jamais travailler à deux dans le même dossier.
- `npm run joue` prend 8127, ou le port libre suivant si une autre discussion l'occupe : donner l'adresse affichée.
- Augmenter `VERSION` seulement au moment de publier. Avant de publier : récupérer main (`git fetch origin main`, puis `git rebase origin/main`), relancer les essais, puis pousser sur main (`git push origin HEAD:main`). Si deux discussions ont touché aux mêmes lignes, prévenir le propriétaire avant de trancher.

## Règles qui ne bougent pas

1. **Ne jamais perdre ni casser une partie.** Des gens jouent tous les jours. Ne jamais renommer `epivale-voxel-1` (copies `-copie0..2`, `-avant`, `-illisible`) ni toucher à `faire-du-ble-1`. Un nouveau champ du domaine se déclare dans `DO0()` avec sa valeur par défaut, et une ancienne partie doit toujours se relire.
2. Les sauvegardes sont signées (champ `sg`, codes `EPI2:`) contre la triche simple. Garder `scelle`, `sain`, `assainit`.
3. **60 images par seconde au minimum**, partout.
4. Pas de tutoriel ni de consigne écrite : on découvre, comme dans Minecraft, mais ça doit être intuitif.
5. Pas de remise à zéro (prestige). Progression longue et difficile, chaque monde nettement plus cher que le précédent. Pas de nombres énormes.
6. Style Minecraft Dungeons : cubes adoucis, mignon, couleurs acidulées, belles lumières. Écran épuré : le plaisir est de regarder sa petite usine tourner. Direction (décembre 2026) : la beauté vient de la lumière et de l'ambiance (contraste, ombres colorées, sources qui brillent), pas du détail. Le rendu actuel est trop « lisse », basique : plus de profondeur, mais peu d'effets, et plutôt moins de détails qu'aujourd'hui.
7. Achat en gardant le doigt appuyé 1,5 s, jamais sur une simple tape. Glisser fait défiler.
8. Coût zéro pour l'instant : pas de serveur ni de service payant.

## Le code

Tous les `.js` de `source/` partagent **une seule portée** : un `const` en double casse tout, une `function` en double écrase l'autre en silence. Chercher un nom avant de le créer.

- Noms courts : `J` joueur, `L` niveaux achetés, `F` statistiques de ferme, `DO` domaine, `ZS` mondes rangés, `Zc` monde courant (0 à 4), `dom` au domaine, `EV` mini-jeu, `PL` plants, `I` instances.
- Boucle : `boucle` appelle `etape(dt)` (logique) puis `dessin(dt)` (rendu).
- Modèles : `mg([p(forme, couleur, x,y,z, sx,sy,sz, rx,ry,rz)], {v: taille du cube})`, sculptés en cubes à la volée.
- Un objet qui bouge doit être instancé (`put`, ou `eM` dans les mini-jeux). Sinon le grain du sol, calculé en coordonnées du monde, défile dessus et scintille. Seuls les décors fixes vont dans `EVFX`.
- `fete()` écran de récompense, `donne({arg,co,et,en,ob})` gains, `revM()` revenu par minute, `iris()` transition, `vib()` vibration, `bip()` et `tac()` sons.

### Mini-jeux (`37`, `38`, modèles dans `19`)

Un jeu est un objet de `JEUX` : `d` durée (0 = sans chrono), `cam`, `or:[rare, épique, légendaire]`, `fait()`, `pas(dt)`, `tap`, `glisse`, `lache`, `vies`. Nom dans `EVN`, icône dans `EVI`, monde dans `EVQ`. Jeux 0 à 4 : sauterelles, plateforme, luge, fruits, casse-briques ; 5 à 9 : taupe, pommes, bûcheron, perle, cristaux ; 10 : cornhole. Déplacer un jeu change son numéro, donc les records enregistrés (`DO.ev.v0`...).
Vies : `vies:2`, puis `if(!evVie())return;` à chaque mort. La suivante arrête la partie sur le score.

### Pièges déjà rencontrés

- Tester avec un **vrai doigt** (`touchscreen.tap`), jamais `.click()` : l'interface est en `pointer-events:none`, chaque bouton doit le rétablir, et un `preventDefault` global a une liste d'exceptions.
- L'écran peut être tourné en CSS : passer par `px(e)`, `py(e)`, `LX`, `LY`.
- `window.__test=1` arrête la boucle, et `t0` n'avance plus. Pour un vrai délai : `performance.now()`.
- Écrire dans la page à chaque image coûte cher sur téléphone : préférer `transform`, regrouper les textes.
- iOS récent ne vibre que si un vrai doigt bascule un interrupteur (`.hx`). Le mode économie d'énergie peut limiter Safari à 30 images par seconde.
- Les réglages de difficulté viennent de robots : à ajuster selon les retours.

## Où on en est (v21, 23 décembre 2026)

Fait : cinq mondes, domaine, village, chapitres, mine, archipel, pêche, foire, Noël, onze mini-jeux, poule d'or et colis, deux vies dans le jeu de plateforme et dans la luge. Pommes (`JEUX[6]`) adoucies en v19 : glisser relatif, panier plus large, chute plus lente ; paliers inchangés, à revoir selon les retours. Essais : ils attendent la fin des transitions (le rendu logiciel du navigateur de test peut les figer plus d'une seconde).

**Nouveau rendu** (règle 6), validé et pour tous depuis la v21 : `STY2` dans `23`, `?style=1` garde l'ancien sur l'appareil (`epivale-style`), `?style=2` revient au nouveau. Étape 1 faite : lumière (ambiante plus faible, soleil chaud, côté ombre bleuté, bords plus sombres), posée autour de `ren.render` par `styAv`/`styAp` sans toucher aux réglages du jour et de la nuit ; hors mine et maison, pas encore dans les mini-jeux. Le propriétaire joue par l'icône : une adresse d'essai ne lui sert pas, préférer un interrupteur dans le menu pour les essais suivants. Étapes suivantes, une à la fois : ombres douces dans les coins et sous les objets, halo autour des sources de lumière, moins de détails (blé plus gros et moins dense).

Ensuite, selon les retours : difficulté des mini-jeux, camions, outils et rochers de cristal à resculpter, chargement plus rapide, décors des autres fêtes, passage par Capacitor pour les magasins (demande un Mac et des comptes développeur).
