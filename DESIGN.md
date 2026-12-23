# Epivale : le contenu long terme

Repères : **[mesuré]** = simulé sur `vjeu/index.html` avec le robot existant ; **[calculé]** = tiré des constantes du code ; **[estimé]** = à vérifier en jeu.

## 1. Diagnostic

**Le vrai problème : l'argent ne sert plus à rien.** Tout acheter dans un monde, hors paliers infinis, coûte 135 495 x `cm`, soit 2,98 M pour l'île et 5,20 M pour la mine, sans la dalle de région, absente du dernier monde [calculé]. À 185 000 par minute, cela fait 16 et 28 minutes de production. Deux heures d'absence rapportent environ 22 M : **un seul retour de coffre paie les deux derniers mondes**, il ne reste qu'à marcher sur les dalles. Un 6e monde sur le même modèle tiendrait une soirée.

| Moment | Ce que vit un nouveau joueur | Ce qui casse |
|---|---|---|
| 0 à 40 min | Plaine, un achat par minute | Rien, c'est le meilleur moment |
| 40 min à 2 h 30 | Verger 44 min, forêt 59 min sans aucun coffre [mesuré] | Mêmes 4 ateliers, mêmes dalles, même ordre |
| 2 h 30 à 5 h | Île et mine : plus d'une heure chacune sans coffre [mesuré], bien moins avec | Le coffre remplace le jeu |
| Tout du long | Domaine ouvert dès le début, mine aussi | Trop de systèmes le premier jour |
| Semaine 1 | 5 statues, moitié des 13 chapitres | « Ferme au complet, bravo ! » : plus de but |
| Semaine 2 | Chapitres finis, 18 poissons presque tous vus | Restent 3 missions tirées dans 8 types |
| Semaine 4 | Coffre du jour, puis rien | Aucune surprise, aucune décision |

Trois manques : une dépense qui grandit, de la découverte, et des **choix**. Rien aujourd'hui ne demande de réfléchir.

## 2. Après les 5 mondes

| Candidat | Pour | Contre |
|---|---|---|
| A. Mondes 6, 7, 8... | Compris tout de suite | Un gros chantier par monde, consommé en un soir, aucun lien entre fermes |
| B. Expéditions en ballon | Découverte, généré par graine | On visite, on oublie. Rien ne se construit |
| **C. L'Archipel** | Découverte **et** construction **et** stratégie | Une carte à inventer |

**Je tranche : C, l'Archipel.** Des îles à la dérive passent au large. Tu en choisis une, tu charges le ballon avec les produits de tes fermes, tu vas la réveiller à pied, puis tu l'**amarres pour toujours** sur ta carte du ciel. Les 5 mondes et le domaine y sont déjà. **L'endroit où tu poses l'île compte** : ses voisines la renforcent, et elle renforce ses fermes.

Pourquoi lui : le monde grandit au lieu de recommencer (aucun prestige), chaque île réclame plusieurs fermes, et le placement crée un puzzle que la génération seule n'apporte pas. L'absence ne coûte rien : une île non choisie attend dans le carnet.

- **5 minutes** : remplir une cargaison, réveiller une île, la poser.
- **Jour** : le vent du jour favorise une famille (cœurs x2 sur la première île amarrée). Aucune limite d'îles par jour.
- **Semaine** : 8 îles = un **Ciel** terminé, donc une **Grande Île** et un étage de Merveille.
- **Mois** : 4 Ciels = un **Grand Vent**, qui change la lumière, la musique et la faune du ciel, et donne une pièce monumentale.

**Limite honnête.** La graine fabrique des combinaisons, pas de la vraie nouveauté. Un joueur aura vu les 8 gestes à l'île 8 et fait le tour de leurs variantes vers l'île 40 [estimé]. Ensuite, le plaisir vient de la carte, des vœux et des Merveilles. Prévoir un nouveau geste par mise à jour : c'est le contenu le moins cher à ajouter.

## 3. Fiche d'implémentation

### 3.1 Règle technique numéro 1
**Ne pas ajouter les îles à `ZN`.** `Zc` indexe `PLANQ, BATS, CULT, OUTG, CAMS, CIEL, FAUNE, DEC`, et plusieurs boucles sont figées à 5 (`nouvCmd`, `charrettes`, `DO.ra`). Copier le modèle de la **mine**, qui a déjà un mode, une graine et une persistance : `entreMine / creuse2 / garde / rouvre / etapeMine / dessinMine / butMine / sortMine` deviennent `entreIle / creeIle / gardeIle / rouvreIle / etapeIle / dessinIle / butIle / sortIle`, avec `IL={on:false,...}`. Une seule île 3D en mémoire à la fois.

### 3.2 Données sauvegardées
Dans `DO0()`, donc sauvegardées par `etat()` et absentes sans danger des anciennes parties :
```js
ar:{gs:0,           // graine du joueur, tirée une fois
    s:0,            // prochain numéro d'île à proposer
    ch:[],          // les 3 numéros à l'horizon
    ca:[],          // carnet : îles laissées passer, 12 max
    en:null,        // île en cours {n,cg:{},pa:0,e:0,b:[]}
    il:[],          // amarrées : [n,q,r]
    c:0,            // Ciels terminés
    gi:null,        // Grande Île en cours
    vo:[],          // vœux réussis dans le Ciel actuel
    vj:0}           // jour du dernier bonus de vent
```
Le nombre d'îles est `DO.ar.il.length`, noté **N**. 300 îles pèsent environ 4 Ko. Attention : `Object.assign(DO,o)` remplace `ar` en entier, donc compléter les champs manquants après `charge()` à chaque évolution.

### 3.3 Génération par graine
```js
const graineI=n=>1+((DO.ar.gs%100000)*7919+n*104729+17)*48271%2147483646;
const h=hasard(graineI(n)); h();h();h();
```
Le brassage est obligatoire : `hasard(1)`, `hasard(2)`, `hasard(3)` donnent tous un premier tirage quasi nul [mesuré].

Tirages : famille (6), biome (12), geste (8), forme (6), `aime` (une autre famille), curiosité, nom, habitant. **Le geste ne sort pas du hasard pur** : on mélange un paquet des 8 gestes par tranche de 8 numéros. Même méthode pour les familles, par tranche de 6. Deux îles proposées ensemble n'ont donc presque jamais le même geste.

- **Familles** : 0 à 4 = les cinq mondes, 5 = village (liée au domaine).
- **Formes** (rectangles comme `PLANQ.sol`, 22 à 30 m, passés à `ileSol`) : croissant, anneau, deux îlots, escalier, longue, trèfle.
- **Biomes** = palette, 3 décors et une bête existante : prairie, roseaux, vergers roux, pins givrés, banquise, palmes, corail, cristaux, champignons, cerisiers, ruines, nuages.

### 3.4 Les 8 gestes
Aucun échec possible, 3 à 6 minutes, on peut partir et revenir.

| Geste | Le joueur | Réutilise |
|---|---|---|
| Ronces | dégage 3 sources | `frappe`, `RS` |
| Lanternes | perce la brume en allumant 6 lampes | torches, `sources()` |
| Ponts | relie les îlots avec du bois | chantiers, `apporte` |
| Troupeau | guide 5 bêtes vers leur enclos | `BT`, `vit` |
| Canaux | tourne des dalles pour faire couler l'eau | neuf |
| Trésor | creuse là où ça chauffe | `eclat`, `bip` |
| Carillon | rejoue 4 à 6 notes en marchant sur des dalles | `note` |
| Grand champ | fauche 150 plants, fin en moisson dorée | `coupe`, `FV` |

Paramètres variables : nombre de cibles, position, forme, bête. À partir du Ciel 4, une île sur trois combine deux gestes courts.

### 3.5 Étapes d'une île
1. **Longue-vue** : 3 îles avec famille, geste, cargaison et récompense visibles. « Laisser passer » l'envoie au carnet, sans coût.
2. **Cargaison** : 3 produits de **3 mondes différents**, dont celui de la famille et celui d'`aime` (la famille village n'a pas de monde, un autre la remplace). Tirage limité à `produit(k)`. On paie depuis `DO.ce`, en plusieurs fois.
3. **Amarre** : bois, pierre, fer et une rareté.
4. **Réveil** : le geste.
5. **Pose** sur la carte.

### 3.6 Chiffres
```
argent(N)  = 12 M + 1,2 M x N
produit(i) = arrondi5( DEBIT[i] x 12 x (1 + N/40) ), plafonné à 0,6 x capC()
bois = pierre = min(120, 30 + N)     fer = min(25, 3 + floor(N/5))     rareté = 1
cœurs gagnés = min(200, 60 + 5 x N)
```
| N | Argent | Cargaison par rang de produit (0 à 4) |
|---|---|---|
| 0 | 12 M | 95 / 35 / 20 / 25 / 10 |
| 20 | 36 M | 145 / 55 / 25 / 35 / 15 |
| 50 | 72 M | 215 / 80 / 40 / 55 / 20 |
| 100 | 132 M | 335 / 125 / 65 / 85 / 35 |

Le plafond s'applique ensuite : 72 avec le premier cellier. Agrandir le cellier prend enfin un sens.

**Équilibre.** Hypothèse : 400 000 par minute avec 5 mondes équipés [estimé], deux retours de 3 h par jour. Prix d'une île rapporté au revenu du jour [calculé] :

| N | Revenu par minute | Part du revenu du jour |
|---|---|---|
| 0 | 0,40 M | 8 % |
| 50 | 0,57 M | 35 % |
| 100 | 0,73 M | 50 % |
| 300 | 1,40 M | 74 % |
| 600 | 2,39 M | 85 % |

Le ratio tend vers une journée, sans mur. À 185 000 par minute, la première île vaut 65 minutes. Les montants restent en M : pas de chiffres absurdes. Si le créateur les trouve trop gros, diviser tout l'affichage, pas l'équilibre.

### 3.7 La carte et le voisinage
Hexagones axiaux `(q,r)`. Tuiles fixes : domaine `(0,0)`, mondes `(3,0) (3,-3) (0,-3) (-3,0) (-3,3)`, embarcadère décoratif `(0,3)`.

- Une île est **reliée** si une chaîne d'îles la rattache à la tuile de sa famille.
- Score d'une île reliée : **2**, **+1** par voisine de même famille (3 max), **+2** si elle touche la famille qu'elle `aime`. Maximum 7. Les tuiles fixes comptent.
- Bonus d'une ferme : `arch(z) = 1 + somme des scores / 100`. La famille village augmente de même les cœurs des commandes (`nouvCmd`).
- **Déplacer une île est libre et gratuit.** Aucun placement regretté. Bouton « Ranger pour moi » : glouton, meilleur score case par case.

Accroche : multiplier dans `prix(k)`. Pour les mondes absents, `pw` est une mesure passée : ajouter `am:arch(Zc)` dans `range()`, puis `debit(o) x arch(z)/(o.am||arch(z))`. Sans cela, poser une île ne changerait rien avant une visite. Mettre `arch` en cache, recalculé à chaque pose.

### 3.8 Vœux, Grandes Îles, Merveilles
**Vœux** : 3 par Ciel, tirés par graine parmi 8 patrons. Exemples : 4 pareilles en ligne, un anneau fermé, les 6 familles autour d'une île, une île au score 7, relier deux mondes, un triangle de même famille, une chaîne de 6, 3 couples `aime`. 100 cœurs chacun, jamais périmés, toujours faisables puisqu'on peut tout déplacer.

**Grande Île**, toutes les 8 îles : 40 m, 5 chantiers, 2 produits à double dose par chantier, 3 gestes, un gardien (bête existante x3). Quatre plans écrits en données, puis variés : le Phare, la Tortue endormie, l'Horloge, le Vieux Moulin. Elle flotte ensuite à l'horizon du domaine.

**Merveille**, le lien retour vers les fermes : chaque Ciel autorise un étage de plus dans chaque monde.
```js
merv:{x:0,z:0,cout:[300000],inf:1.35,n:'Merveille',i:()=>'statue'+Zc,
      s:()=>L.statue&&L.merv<DO.ar.c}
```
Effet : +6 % de prix par étage (dans `prix`), pièces ajoutées à la statue. Avec `cm`, l'étage 1 coûte 0,3 M dans la plaine et 13,5 M dans la mine. Ajouter `pads.merv` dans les 4 `PLANQ`, et la position par défaut pour la plaine.

### 3.9 Récompenses et besoins du domaine
Chaque île donne cœurs, bonus permanent, carte postale (album) et **curiosité** à poser. 12 biomes x 5 modèles = 60 pièces, une géométrie paramétrée par la palette. Elles comptent dans `charme()`, avec sa décote sur les doublons. Au Ciel 1, une série `CHAP` générée prend la suite du chapitre 13 : 2 produits de mondes différents, 1 curiosité, 1 étage de mine.

### 3.10 Exemples de contenu

| Île | Famille, aime | Geste | Cargaison (N) | Curiosité |
|---|---|---|---|---|
| Le Pré qui ronfle | plaine, village | Troupeau | 95 blé, 35 miel, 35 planches (0) | Mouton girouette |
| L'Anneau des roseaux | plaine, givre | Canaux | 35 œufs, 95 sapins, 25 confitures (0) | Fontaine à roue |
| Le Verger penché | verger, cacao | Ponts | 95 pommes, 20 tablettes, 20 tartes (0) | Pommier en arche |
| La Ruche oubliée | verger, plaine | Ronces | 45 miel, 115 blé, 20 jouets (8) | Ruche géante |
| Le Sapin sans étoile | givre, cristal | Lanternes | 115 sapins, 45 gemmes, 20 jus (8) | Sapin à lampions |
| La Banquise musicale | givre, village | Carillon | 30 couronnes, 45 poudre, 30 lait (8) | Orgue de glace |
| La Plage au coffre | cacao, plaine | Trésor | 45 poudre, 30 lait, 20 bagues (8) | Coffre à coquillages |
| Les Deux Palmes | cacao, verger | Ponts | 35 glaces, 55 miel, 55 planches (20) | Hamac |
| Le Jardin de quartz | cristal, givre | Canaux | 145 cristaux, 35 couronnes, 35 lait (20) | Cadran de cristal |
| La Brume violette | cristal, cacao | Lanternes | 55 gemmes, 25 tablettes, 15 tatins (20) | Lampe champignon |
| Le Marché envolé | village, verger | Troupeau | 25 jus, 25 tartes, 25 jouets (20) | Étal volant |
| Le Champ du géant | plaine, cristal | Grand champ | 215 blé, 55 lingots, 80 miel (50) | Épouvantail géant |
| Grande Île : le Phare | toutes | Lanternes, Ponts, Carillon | 5 chantiers | Phare du ciel |
| Grande Île : la Tortue endormie | toutes | Ronces, Troupeau, Trésor | 5 chantiers | Bébé tortue volante |

Cargaisons avant plafond du cellier. Noms générés : `[lieu] + [qualité]`, 40 x 40 mots accordés par genre.

### 3.11 Écrans et accroches
- `Zones()` : bouton `data-z="arc"`. Le gestionnaire `$('zL').onclick` fait `+b.dataset.z` : traiter `arc` avant, sinon `NaN`.
- `#arc` (classe `fen`) : onglets Longue-vue, Carte, Vœux, Album. Carte en canvas 2D, un doigt pour déplacer, deux pour zoomer.
- Embarcadère au domaine, posé dans `bordure()` ; vérifier qu'il ne chevauche ni l'étang, ni `POSR`, ni `POSM`.
- `butDom()` : « Il manque 40 miel pour le ballon ». `MISS` : ajouter `il`. `SUC` : paliers 5, 25, 100, 300.
- `boucle`, `ciel()`, `lieuP()` et `save()` testent `MI.on` : passer chaque test en revue pour `IL.on`.

### 3.12 Ordre de travail
1. **Lot 1, jouable** : données, carte, voisinage, 6 biomes, 4 gestes (Ronces, Lanternes, Ponts, Trésor). À tester à deux une semaine avant d'aller plus loin.
2. **Lot 2** : 4 autres gestes, vœux, curiosités, Merveilles.
3. **Lot 3** : Grandes Îles, Grands Vents, chapitres générés.

Tests : 1 000 graines sans île cassée ni cible inaccessible, une ancienne sauvegarde chargée, 300 îles sur la carte.

## 4. Déblocage d'un nouveau joueur

**Niveau de village (NV)**, calculé et non stocké : 1 point par mission, 2 par coffre du jour, 1 par commande, 3 par chapitre. Seuils : 5, 15, 35, 70, 120 ; le NV 2 ouvre la mine, les suivants donnent des cœurs et un objet. Ajouter `plus('mi')` à la validation d'une mission ; le reste existe (`DO.st.cf`, `DO.st.cm`, `DO.cp`).

| Ordre | Condition | Débloque | Moment visé [estimé] |
|---|---|---|---|
| 1 | Départ | Plaine, un geste à la fois | 0 min |
| 2 | Poulailler | Carnet, 3 missions du jour | 5 min |
| 3 | Boulangerie | Raretés, moisson dorée | 12 min |
| 4 | Statue 1 | Verger | 40 min |
| 5 | Statue 2 | Forêt, pêche au lac gelé | 1 h 30 |
| 6 | **3 mondes ouverts** et quai de la forêt construit | **Domaine**, étang | 1 h 45, fin du jour 1 |
| 7 | Premier objet repêché | Gaston | Jour 2 |
| 8 | **NV 2 (15 points)** | **Mine** | Jour 2 ou 3 |
| 9 | Statue 3 | Île au cacao | Jour 3 |
| 10 | Statue 4 | Mine de cristal | Jour 5 ou 6 |
| 11 | 5 mondes ouverts et étage 3 de la mine (le fer de l'amarre) | **Archipel** | Jour 6 ou 7 |
| 12 | Ciel 1 | Merveilles, chapitres générés | Semaine 2 |

Le quai de la forêt évite d'ouvrir deux choses à la même minute. Le NV 2 est tenable : les 3 premiers chapitres donnent 9 points et n'exigent pas la mine, le 4e la demande. L'horizon montre des silhouettes d'îles dès le domaine : la carotte se voit de loin.

**Migration** : on ajoute des portes, on ne retire rien.
```js
const domOK=()=>DO.vu||ouverte(2)&&!!(Lz(2)||{}).quai,
 mineOK=()=>DO.mp>0||NV()>=2,
 arcOK=()=>DO.ar.il.length>0||ouverte(4)&&DO.mp>=3;
```
Contrôler dans `voyage`, `Zones` et `entreMine`, jamais dans `charge`. Une pièce déjà posée ou en réserve reste utilisable. Un joueur qui a 3 mondes, le domaine et la mine garde tout et vise directement le 4e monde.

## 5. Dix autres idées, par rapport plaisir/effort

1. **Code d'île** : un code court (graine + numéro) pour visiter l'île de l'autre joueur, sans serveur.
2. **Lettres d'habitants** : 40 messages courts à amitié 1, 3 et 5, parfois une demande.
3. **Bêtes rares** : une variante dorée apparaît dans une ferme, on l'approche, elle rejoint l'album.
4. **Mode photo** : cacher l'interface, choisir l'heure, enregistrer.
5. **Camions spéciaux** : une commande de deux produits de deux mondes, payée x5.
6. **Musée** : un bâtiment qui expose poissons, trouvailles et raretés déjà collectés.
7. **Croisements de bêtes** : couleurs héritées des parents, album à remplir.
8. **Fêtes tournantes** : une par saison, qui revient chaque année avec tout son contenu.
9. **Intérieur de la maison** : une pièce à meubler, déjà demandée, gros travail d'interface.
10. **Agrandissement des fermes** : un champ et un bâtiment en plus par monde, à dessiner un par un.

## 6. Vendre un jour

**Ce qui retient dans les autres jeux** : un but visible, une collection, un lieu à soi, un rendez-vous. **Ce qui y fait payer** est souvent l'attente ou la frustration. On garde la première liste, pas la seconde.

**À vendre** : jeu complet gratuit, puis
- **Pack Soutien**, achat unique : tenue du joueur, ballon décoré, merci au générique.
- **Packs de décor** à prix fixe, contenu montré avant achat, purement visuels et **sans charme**, donc sans bonus de vente.
- **Styles** : palettes de ciel, tenues d'employés, musiques.

Rien avant que le Lot 1 tienne deux joueurs un mois. La publication sur l'App Store demande un compte développeur Apple payant : c'est la première entorse au « zéro coût ».

**Jamais** : argent, cœurs, métaux, îles ou cargaisons ; coffres au hasard ; pubs forcées ; coffre de ferme agrandi contre paiement ; offre à compte à rebours ; déco de fête perdue si on ne paie pas ; sauvegarde payante.
