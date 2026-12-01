# Portfolio — Adja Khady Diamé

Portfolio responsive en HTML, CSS et JavaScript Vanilla, sans framework ni dépendance.

## Consulter le portfolio

Ouvrir directement `index.html` dans un navigateur. Aucun serveur n’est nécessaire : les styles, les données du parcours et des projets ainsi que les interactions JavaScript sont intégrés dans le fichier HTML.

Les polices DM Sans et Playfair Display sont chargées depuis Google Fonts lorsqu’une connexion Internet est disponible. Hors ligne, le navigateur utilise les polices de remplacement définies dans le fichier.

## Personnaliser le contenu

- `index.html` est la version autonome à ouvrir directement.
- `styles.css` contient les styles, les animations et les règles responsive.
- `portfolio-data.js` contient les étapes du parcours, les projets et les éléments de la galerie créative.
- `script.js` affiche les contenus et gère les filtres, les fiches détaillées et la visionneuse.

Pour personnaliser la version autonome, modifier les styles, les données et le JavaScript intégrés dans `index.html`. Les fichiers `styles.css`, `portfolio-data.js` et `script.js` sont également conservés séparément comme sources de référence ; ils ne sont pas nécessaires pour ouvrir le fichier HTML.

Pour ajouter des projets, renseigner le tableau `projects` intégré au fichier HTML. Pour ajouter une réalisation à la galerie indépendante, renseigner le tableau `creativeWorks`. Les champs sans information confirmée peuvent rester vides. Les visuels manquants restent signalés comme tels : aucune image fictive n’est utilisée.

Les étapes de formation se modifient de la même façon dans le tableau `journey`. Les notes complémentaires apparaissent quand on développe une étape.

Le portrait détouré de la page d’accueil est stocké dans `assets/adja-portrait.png`. Le fichier source original est conservé dans `assets/`. Le portfolio est prêt à être consulté en local ; aucune publication en ligne n’est nécessaire.
