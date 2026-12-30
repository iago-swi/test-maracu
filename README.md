# [test] Maracu

Maracu est une marque **fictive** de boisson énergisante au fruit de la passion, pensée pour la Suisse romande. Ce dépôt est un essai : il montre jusqu'où on peut aller, en une journée, en construisant une marque entière avec Claude Code et le modèle d'images Nano Banana 3.

La marque, le produit et les textes sont inventés. Toutes les images sont générées, y compris les personnes qu'on y voit : aucune n'existe.

Le site est en ligne ici : <https://temp.noth.ch/%5Btest%5D%20maracu/>

## Ce que contient le dépôt

| Dossier | Contenu |
|---|---|
| `site/` | La page de lancement du produit. C'est le seul dossier mis en ligne. |
| `design-system/` | Le système de design : logotype, couleurs, typographie, photos, calques, textures. En français (`index.html`) et en anglais (`index-en.html`). |
| `social-media/instagram/` | Un carrousel de cinq diapositives, avec ses exports en PNG (1080 × 1350) et sa légende. |
| `newsletter/` | Un modèle d'e-mail de 600 px de large, avec son aperçu. |
| `assets/generated/` | Les images originales en pleine taille (`images/`) et leur liste (`SOURCES.md`). |
| `skills/brand-launch/` | Un skill Claude qui refait tout le parcours à partir d'un produit : recherche, marque, système de design, site, carrousel et newsletter. |
| `archive/` | Les planches de contrôle des images. |

Le rangement des dossiers est décrit dans [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md).

## Voir le projet sur son ordinateur

Tout est en HTML, CSS et JavaScript, sans étape de construction. Il suffit d'ouvrir un fichier `index.html` dans un navigateur, ou de lancer un petit serveur à la racine du dépôt :

```
python -m http.server 8765
```

puis d'ouvrir `http://localhost:8765/site/` ou `http://localhost:8765/design-system/`.

## Utiliser le skill

Le skill n'est pas installé par ce dépôt. Pour l'utiliser, copier le dossier `skills/brand-launch` dans le dossier des skills de Claude. Il a besoin d'un accès à Higgsfield pour générer les images.

## À savoir avant de réutiliser quoi que ce soit

- Les textes sur le produit (sans sucre, caféine naturelle, goût) sont inventés et n'ont été validés par personne.
- Le logotype est composé avec la police Archivo ; il n'existe pas de fichier de logo.
- Les liens, l'adresse postale et les chemins d'images de la newsletter sont des exemples à remplacer.
- Le site charge la police Archivo depuis Google Fonts.

## Versions

Le projet porte un seul numéro de version, au format MAJEUR.MINEUR.CORRECTIF, pour l'ensemble de ses livrables. Chaque version a une entrée dans [CHANGELOG.md](CHANGELOG.md), une étiquette `vX.Y.Z` et une publication GitHub. Les changements passent par une demande de fusion ; les changements de documentation seule ne créent pas de version.
