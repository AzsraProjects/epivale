# Epivale

Jeu de ferme 3D, jouable au doigt ou au clavier. Tous droits réservés : ce dépôt est public pour l'hébergement, pas pour la réutilisation.

## Fichiers

- `www/` : le jeu complet. Aucune compilation, aucune dépendance en ligne.
- `www/index.html` : tout le code du jeu.
- `visuels/logo-cubes.png` : le logo en grande taille.
- `www/sw.js` : fonctionnement hors ligne.
- `.github/workflows/pages.yml` : met le jeu en ligne à chaque envoi sur `main`.
- `capacitor.config.json` : prêt pour en faire une application iOS et Android.

## Mise en ligne (gratuite)

Dans le dépôt : **Settings**, **Pages**, **Source : GitHub Actions**. Ensuite, chaque envoi sur `main` met le jeu à jour.

## Règle numéro un : ne jamais perdre une partie

- La partie est dans `epivale-voxel-1` et ses copies. Les fermes de l'ancienne version ronde (`faire-du-ble-1`) sont relues au premier lancement et jamais effacées. Aucune de ces clés ne change de nom.
- `www/voxel/` sert le même jeu, pour les icônes déjà installées. L'ancienne version ronde est gardée dans l'étiquette git `ancienne-version`.
- Tout nouveau format doit savoir relire les anciens (`charge` et `convertit`).
- Augmenter `VERSION` dans `index.html` et `CACHE` dans `sw.js` à chaque version : le jeu garde alors une copie de la partie d'avant.
- Changer d'adresse web, ou passer à l'application, repart d'un stockage vide : il faut transférer la partie avec un fichier ou un code (menu Sauvegardes).

## Plus tard : App Store et Google Play

    npm init -y
    npm i @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
    npx cap add ios
    npx cap add android
    npx cap sync

Il faut un Mac avec Xcode pour iOS, Android Studio pour Android, et un compte développeur payant sur chaque magasin. L'identifiant `appId` est définitif après la première publication.

À prévoir avant une vraie sortie : quitter GitHub Pages si le site devient commercial, passer le dépôt en privé, et vérifier la marque « Epivale » à l'INPI et à l'EUIPO.
