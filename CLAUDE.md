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
2. Les sauvegardes sont signées (champ `sg`, codes `EPI2:`) contre la triche simple. Garder `scelle`, `sain`, `assainit`. Ne jamais changer la clé `CLS` : toutes les parties passeraient pour retouchées. Tout le jeu tient dans `(()=>{ ... })()` (début de `10`, fin de `41`) : rien sur `window`, et `window.jeu` n'existe qu'avec `window.__test` (essais). Une sauvegarde au sceau faux, ou sans sceau alors qu'une copie scellée existe, passe derrière les copies saines, et la triche est comptée dans `DO.fa` (annonce des poules). Une vieille partie sans aucune copie scellée n'est jamais visée : un faux positif est pire qu'une triche ratée. Sans serveur, un tricheur déterminé passera toujours : on relève la barre, on ne promet rien.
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
- `window.__test=1` arrête la boucle, et `t0` n'avance plus. Pour un vrai délai : `performance.now()`. Sans `__test`, `window.jeu` n'existe pas.
- Les gains d'absence se comptent à froid (`charge`) et au retour à chaud (`rattrape`, sur `visibilitychange`) : garder les deux d'accord.
- Plusieurs navigateurs de test en même temps (agents, autres discussions) peuvent faire rater des essais de mini-jeux par lenteur : relancer avant de conclure.
- Écrire dans la page à chaque image coûte cher sur téléphone : préférer `transform`, regrouper les textes.
- iOS récent ne vibre que si un vrai doigt bascule un interrupteur (`.hx`). Le mode économie d'énergie peut limiter Safari à 30 images par seconde.
- Les réglages de difficulté viennent de robots : à ajuster selon les retours.

## Où on en est (v29, 24 décembre 2026)

Fait : cinq mondes, domaine, village, chapitres, mine, archipel, pêche, foire, Noël, onze mini-jeux, poule d'or et colis, deux vies dans le jeu de plateforme et dans la luge. Pommes (`JEUX[6]`) adoucies en v19. Nouvelle lumière pour tous depuis la v21 (`STY2`, `?style=1` pour l'ancienne).

v23 : la brume serrée de la maison restait au domaine (laiteux en construction) ; la brume suit la caméra partout hors mine, maison et île.

v24 : musique de Noël (`24b-musique-de-noel.js`, objet `ZIK`, appelé par `airNoel`) : six morceaux complets en Web Audio, programmés sur l'horloge audio, ordre mélangé, 20 à 60 s de silence entre deux, 14 voix au plus, fondu si `airNoel` n'est plus appelée (musique coupée, mine). Validée à l'oreille par le propriétaire. `node outils/ecoute.mjs` refait la page d'écoute `ecoute-musique.html` (hors dépôt). L'assemblage accepte les noms `24b-`.

v25 à v27 : plus de papillons qui suivent le joueur au domaine ; traces de pas dans la neige en empreintes douces (`regTrace`, 13) ; petites cannes à sucre entières (épaisseur minimale, sinon le sculpteur ne gardait que la crosse).

v28 : le domaine devient le centre du jeu (conception validée par le propriétaire : document « Epivale : conception du domaine »). Tout est dans `25b-le-gardien.js` :
- **Niveau du domaine** `DO.dn` (1 à 10, table `DN`) : habitants, charme, parfois une chose à faire ailleurs (commandes encaissées, étage de mine), et un projet livré à Barnabé (`DO.dp`, bouton « Apporter » à l'appui long, prend dans le sac, le dépôt, le cellier, les minerais et les raretés). « Monter au niveau N » à l'appui long, puis `fete()`. Il remplace le niveau du village `NV` (gardé en lecture pour la conversion et `mineOK`) et la ligne « Agrandir le terrain » de l'atelier.
- Déblocages : métiers au travail (2), mine (3), halle du marché et 4e commande (4), diligence (5), archipel (6), régisseur (8), coffres sans fond (10, `dureeC` x2). Terrain selon le niveau : `TI()` remplace `DO.lvl` partout (`TAILLE` a une 5e taille, 29), plafond d'objets 220. Plafond d'habitants `capH()`. Portes des mondes −3 % par niveau (`remP()` dans `cout`).
- **Barnabé** (`GD`, figurine `bn`) à droite de l'arche : bouton « Parler » à moins de 2,2 m, quatre bulles à la première rencontre (`DO.gd`), puis le panneau `#gd` (onglets Niveau et Fermes). « ! » doré quand il y a du nouveau. Le panneau de l'arche porte le nom du niveau (`panneauA`), fanions, lanternes, fleurs, or.
- **Conversion** (`convDom`, au chargement et à l'entrée du domaine, une fois) : niveau de départ généreux plafonné à 7, terrain jamais réduit, tailles déjà payées rendues en cœurs (`DO.lr`).
- **Métiers** (`auT`, cache d'une seconde, remis à zéro par `charme()`) : un habitant nourri avec son lieu de travail (`LIEU`) a son effet x1,5 ; Gaspard et Odette remplissent le dépôt, Jules rapporte du minerai, Marius nourrit avec le blé, Colette fait des repas pour deux, Firmin paie les commandes au stand et en ajoute une, Basile fait venir un visiteur de plus, Achille rend les minerais de l'atelier 25 % moins chers. La production passe par `ouvrage`, appelé par `charrettes` : en direct comme en absence.
- **Halle du marché** (catalogue, niveau 4, `c.dn`) : vend toute seule le surplus du cellier au-delà de la moitié, jamais ce que demande le projet ; cœurs au bocal (+200 de plafond), double avec Margot.
- **Diligence et régisseur** (onglet Fermes) : ouvre les coffres de toutes les fermes ; le régisseur (`DO.rg`, éteint par défaut) dépense la moitié du coffre d'une ferme en améliorations, la moins chère d'abord (jamais porte, statue ni bottes), en prêtant `L` et `Z` de la ferme le temps du calcul. Il ne met pas à jour le revenu moyen de la ferme : il monte quand on y rejoue.
- Reste à faire : régler les quantités des projets avec le robot joueur (cibles du document : niveau 5 vers 8 h de jeu, niveau 10 vers 80 à 100 h), vérifier les 60 images par seconde avec 220 objets, titre « Gardien d'Epivale » pour la tenue, statistiques du domaine dans le carnet, habitants au-delà de 12.

v29 : une statue achetée ne cachait plus la route vers le monde suivant (les niveaux 2 et 3 de la statue, moins chers, passaient avant elle comme chantier) : ils sont maintenant dans l'onglet Vente du carnet (`estCh`). Hors de sa vue, une ferme tourne à 35 % de son rythme de jeu (`SANS`, 20 ; avant 100 % avec la comptable) : une nuit rapportait 45 millions au monde 2.

v22 :
- Ombres douces en essai : interrupteur « Ombres douces » du menu (`OMB`, clé `epivale-voxel-1-omb`, éteint par défaut, recharge le jeu). Filtrage PCF, rayon 3 pour le décor, 2 pour ce qui bouge. À rendre par défaut si le propriétaire valide et si les 60 images par seconde tiennent sur téléphone.
- Anti-triche (règle 2).
- Progression, d'après un robot joueur (mesures : monde 2 → 3 en 223 min de jeu continu, 10 h réelles ; monde 3 → 4 en 53 h réelles, la moitié des séances sans achat) : absence comptée au retour à chaud (bug), domaine ouvert dès 2 mondes et un quai (`domOK`), statue en 3 niveaux (+50 % de ventes par niveau après le premier), porte `REGC` [5e5, 8e6, 1,2e8, 2e9]. Attendu : 167 min et 417 min de jeu continu, aucune séance sans achat. Reste à surveiller : monde 4 → 5 (environ 82 h de jeu continu avant ces changements). Idée écartée pour l'instant : acompte sur la porte (un appui long viderait la bourse).

Étapes graphiques suivantes, une à la fois : halo autour des sources de lumière, moins de détails (blé plus gros et moins dense). Pour les essais, un interrupteur du menu : le propriétaire joue par l'icône.

Ensuite, selon les retours : difficulté des mini-jeux, camions, outils et rochers de cristal à resculpter, chargement plus rapide, décors des autres fêtes, passage par Capacitor pour les magasins (demande un Mac et des comptes développeur).
