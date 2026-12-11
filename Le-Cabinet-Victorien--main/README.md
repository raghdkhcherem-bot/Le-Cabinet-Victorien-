# Le Cabinet Victorien

Site statique de cinq pages consacré à l’ère victorienne (1837-1901) : une encyclopédie de sept articles et une bibliothèque de dix livres de l’époque (sept romans ou nouvelles, trois essais).

HTML5, CSS3 et JavaScript (modules ES) natifs. Aucun framework, aucune bibliothèque, aucun backend.

## Lancer le site

Les modules ES et `fetch` exigent un serveur HTTP. Depuis ce dossier :

```
python -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Pages

| Fichier | Rôle |
| --- | --- |
| `index.html` | Accueil : cartouche, trois portes d’entrée, livre à la une |
| `encyclopedie.html` | Sept articles avec sommaire |
| `bibliotheque.html` | Page grille : 10 cartes, filtre par genre |
| `livre.html?id=…` | Page de détail, générée depuis `data/books.json` |
| `contact.html` | Page formulaire, validation accessible |

## Arborescence

```
cabinet-victorien/
├── index.html  encyclopedie.html  bibliotheque.html  livre.html  contact.html
├── css/
│   ├── main.css          point d'entrée : ordre des couches + @import
│   ├── reset.css  tokens.css  base.css  layout.css  utilities.css
│   └── components/       un fichier par composant (voir ci-dessous)
├── js/  main.js  ui.js  library.js  form.js
├── data/books.json
├── img/  couvertures (WebP + JPEG, 320 et 640 px)  icons.svg  favicon.svg
├── RAPPORT_IA.md
└── README.md
```

## Design system (`css/`)

`main.css` déclare les couches dans cet ordre : `reset → tokens → base → layout → components → utilities`. Une règle d'une couche plus haute l'emporte toujours, sans bataille de spécificité.

- **Tokens sur deux niveaux** (`tokens.css`) : primitives `--p-*` (valeurs brutes) puis sémantiques `--c-*`, `--space-*`, `--text-*`, `--radius-*`, `--shadow-*`. Les composants n'utilisent que le second niveau. Chaque couleur qui change en thème sombre est écrite une seule fois avec `light-dark()`.
- **BEM** : `.card`, `.card__title`, `.btn--small`, `.field__input`, `.site-nav__link`…
- **Nesting natif** réservé aux états (`&:hover`), aux media queries et aux descendants.
- **Composants réutilisables** (`css/components/`) : `button`, `card`, `badge`, `chip`, `frame`, `divider`, `form` (champ, recherche), `callout`, `breadcrumb`, `toc`, `hero`, `header` (navigation), `icon-button`, `skip-link`, `footer`.
- **Micro-interactions** : bouton qui se soulève puis s'écrase, carte qui monte au survol et au focus, filet de navigation qui se déploie, icône de thème qui pivote, halo sur les champs. Toutes sont désactivées par `prefers-reduced-motion`.
- **Polices** : Cormorant Garamond (titres) et EB Garamond (texte).

## Responsive

Mobile-first, trois points de rupture en `min-width` : **40rem** (grille à 2 colonnes), **48rem** (navigation étendue, fiche et encyclopédie en 2 colonnes), **64rem** (grille à 4 colonnes). Flexbox pour l'en-tête et les puces, Grid pour les cartes et les colonnes. Unités fluides : `clamp()`, `rem`, `min()`, `dvh`. **Container query** : chaque cellule de la grille est un conteneur ; la carte met la couverture à gauche dès que sa cellule dépasse 20 rem.

## Médias et performance

Couvertures en `<picture>` (WebP avec repli JPEG), `srcset` 320 et 640 px, `sizes`, `width` et `height`, `loading="lazy"`. Icônes en sprite SVG. Deux polices. Aucun script tiers.

## Accessibilité (visée WCAG 2.2 AA)

Structure sémantique, lien d'évitement, navigation complète au clavier, halo de focus contrasté (adapté au fond bois), cibles d'au moins 2,5 rem, menu mobile avec `aria-expanded` (Échap pour fermer), thème et filtres avec `aria-pressed`, nombre de résultats annoncé par une région `role="status"`, formulaire avec `aria-invalid`, `aria-describedby` et focus sur le premier champ en erreur. Sans JavaScript, le menu reste déplié et utilisable, et un message `<noscript>` s'affiche sur les pages dynamiques.

## JavaScript

| Module | Rôle |
| --- | --- |
| `main.js` | Point d'entrée, import dynamique selon `data-page` |
| `ui.js` | Menu mobile, thème clair/sombre (mémorisé, suit le système par défaut) |
| `library.js` | Données chargées une fois, grille filtrable, fiche détail, livre à la une |
| `form.js` | Validation du formulaire |

## Contenu et droits

- Textes rédigés avec l’aide d’une IA : à recouper avec des sources publiées avant toute mise en ligne.
- Couvertures générées par script, sans reproduire d’édition existante. Aucun texte de livre n’est reproduit ; les fiches renvoient vers une recherche sur Project Gutenberg.
- Usage de l’IA : voir `RAPPORT_IA.md`.

## Vérifications

- **Faites** : validation W3C du HTML (0 erreur sur les 5 pages), audit axe-core WCAG 2.2 AA (0 violation, thèmes clair et sombre), test des interactions dans Chromium.
- **Non faites** : Lighthouse, lecteurs d'écran (NVDA, VoiceOver), appareils réels, vérification des faits historiques.
- Le validateur CSS du W3C (Jigsaw) ne reconnaît pas encore `@container` : faux positif.

## Limites connues

- Le formulaire n’envoie rien : le message reste local.
- La galerie d’œuvres est prévue pour une version 2.
