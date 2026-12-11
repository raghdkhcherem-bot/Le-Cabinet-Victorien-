/* Point d'entrée : éléments communs, puis module propre à la page.
   La page courante est donnée par <body data-page="…">. */

import { initNav, initTheme } from "./ui.js";

initNav();
initTheme();

const pages = {
  accueil: () => import("./library.js").then((m) => m.initFeatured()),
  bibliotheque: () => import("./library.js").then((m) => m.initGrid()),
  livre: () => import("./library.js").then((m) => m.initDetail()),
  contact: () => import("./form.js").then((m) => m.initForm()),
};

pages[document.body.dataset.page]?.();
