# Epivale

Jeu de ferme 3D, jouable au doigt ou au clavier. Tous droits réservés : ce dépôt est public pour l'hébergement, pas pour la réutilisation.

## Fichiers

- `source/` : le code du jeu, à modifier ici.
- `outils/` : assemblage, serveur local et essais.
- `www/` : le jeu assemblé, celui qui est en ligne. Ne pas modifier `index.html` à la main.
- `CLAUDE.md` : guide de reprise du projet.
- `visuels/logo.png` : le logo en grande taille.
- `www/sw.js` : fonctionnement hors ligne.
- `.github/workflows/pages.yml` : met le jeu en ligne à chaque envoi sur `main`.
- `capacitor.config.json` : prêt pour en faire une application iOS et Android.

## Mise en ligne (gratuite)

Dans le dépôt : **Settings**, **Pages**, **Source : GitHub Actions**. Ensuite, chaque envoi sur `main` met le jeu à jour.

## Règle numéro un : ne jamais perdre une partie

- La clé `faire-du-ble-1` et ses copies ne changent jamais de nom.
- Tout nouveau format doit savoir relire les anciens (`charge` et `convertit`).
- Augmenter `VERSION` dans `source/` à chaque version (`CACHE` suit tout seul) : le jeu garde alors une copie de la partie d'avant.
- Changer d'adresse web, ou passer à l'application, repart d'un stockage vide : il faut transférer la partie avec un fichier ou un code (menu Sauvegardes).

## Plus tard : App Store et Google Play

    npm init -y
    npm i @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
    npx cap add ios
    npx cap add android
    npx cap sync

Il faut un Mac avec Xcode pour iOS, Android Studio pour Android, et un compte développeur payant sur chaque magasin. L'identifiant `appId` est définitif après la première publication.

À prévoir avant une vraie sortie : quitter GitHub Pages si le site devient commercial, passer le dépôt en privé, et vérifier la marque « Epivale » à l'INPI et à l'EUIPO.
