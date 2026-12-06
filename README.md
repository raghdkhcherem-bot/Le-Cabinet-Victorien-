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
├── index.html  encyclopedie.html  bibliotheque.html
├── livre.html  contact.html
├── css/style.css
├── js/  main.js  ui.js  library.js  form.js
├── data/books.json
├── img/  couvertures (WebP + JPEG, 320 et 640 px)  icons.svg  favicon.svg
├── RAPPORT_IA.md
└── README.md
```

## Design system (`css/style.css`)

- **Tokens sur deux niveaux** : primitives (`--p-*`) puis sémantiques (`--c-*`, `--space-*`, `--text-*`). Les composants n’utilisent que le second niveau. Le thème sombre ne redéfinit que lui.
- **Couches** : `reset, tokens, base, layout, components, utilities`.
- **BEM** (`.card`, `.card__title`, `.btn`, `.field__input`) et **nesting natif** réservé aux états, aux media queries et aux descendants.
- **Composants** : `.btn`, `.card`, `.badge`, `.chip`, `.frame`, `.field`, `.callout`, `.divider`, `.site-nav`.
- **Micro-interactions** : bouton qui se soulève puis s’enfonce, carte qui monte au survol et au focus, soulignement de navigation, icône de thème qui pivote, halo sur les champs. Toutes sont désactivées avec `prefers-reduced-motion`.
- **Style « Bibliothèque boisée »** : palette Linen, Latte, Café Noir, Deep Olive, Mauve, avec un or patiné. Polices : Cormorant Garamond (titres) et EB Garamond (texte).

## Responsive

Mobile-first. Une colonne par défaut, deux à partir de 40 rem, quatre à partir de 64 rem ; fiche et encyclopédie en deux colonnes à partir de 56 rem. Flexbox pour l’en-tête et les puces, Grid pour les cartes. Unités fluides : `clamp()`, `rem`, `min()`, `dvh`. Container query : chaque cellule de grille est un conteneur et la carte passe en horizontal à partir de 20 rem.

## Médias et performance

Couvertures en `<picture>` (WebP avec repli JPEG), `srcset` 320 et 640 px, `sizes`, `width` et `height`, `loading="lazy"`. Icônes en sprite SVG. Deux polices. Aucun script tiers.

## Accessibilité (visée WCAG 2.2 AA)

Structure sémantique, lien d’évitement, navigation complète au clavier, focus visible, cibles d’au moins 2,75 rem, menu mobile avec `aria-expanded` (fermeture avec Échap), thème et filtres avec `aria-pressed`, annonces par région `aria-live`, formulaire avec `aria-invalid` et `aria-describedby`. Sans JavaScript, la navigation reste utilisable et un message `noscript` s’affiche sur les pages dynamiques.

## JavaScript

| Module | Rôle |
| --- | --- |
| `main.js` | Point d’entrée, import dynamique selon `data-page` |
| `ui.js` | Menu mobile, thème clair/sombre, région `aria-live` |
| `library.js` | Grille filtrable, fiche détail, livre à la une |
| `form.js` | Validation du formulaire |

## Contenu et droits

- Textes rédigés avec l’aide d’une IA : à recouper avec des sources publiées avant toute mise en ligne.
- Couvertures générées par script, sans reproduire d’édition existante. Aucun texte de livre n’est reproduit ; les fiches renvoient vers une recherche sur Project Gutenberg.
- Usage de l’IA : voir `RAPPORT_IA.md`.

## Ce qui n’a pas été vérifié

- Validation W3C (HTML et CSS) : https://validator.w3.org et https://jigsaw.w3.org/css-validator/
- Mesure Lighthouse (performance, accessibilité, SEO)
- Tests au clavier seul, avec NVDA et VoiceOver
- Tests sur appareils réels (nesting CSS et container queries)
- Vérification des faits historiques

## Limites connues

- Le formulaire n’envoie rien : le message reste local.
- La galerie d’œuvres est prévue pour une version 2.
