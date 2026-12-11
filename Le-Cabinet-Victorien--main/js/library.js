/* Bibliothèque : grille filtrable, fiche détaillée, livre à la une.
   Toutes les données viennent de data/books.json (chargé une seule fois). */

const BOOKS_URL = "data/books.json";
const COVER_WIDTHS = [320, 640]; // largeurs disponibles dans img/
const COVER_RATIO = 900 / 640; // hauteur / largeur des couvertures
const FEATURED_ID = "une-etude-en-rouge";
const RELATED_MAX = 4;

/* ---------- Données ---------- */

let booksRequest;

function loadBooks() {
  booksRequest ??= fetch(BOOKS_URL).then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  });
  return booksRequest;
}

const errorNote = () =>
  `<p class="callout">Impossible de charger les livres. Vérifiez que le site est servi par un serveur HTTP, puis rechargez la page.</p>`;

/* Minuscules, sans accents, apostrophe droite : pour comparer des textes */
const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/’/g, "'");

/* ---------- Gabarits HTML ---------- */

/* Couverture : WebP avec repli JPEG, deux largeurs, chargement différé en option */
function cover(book, { width, sizes, lazy = true }) {
  const srcset = (ext) =>
    COVER_WIDTHS.map((w) => `img/${book.id}-${w}.${ext} ${w}w`).join(", ");

  return `<picture>
    <source type="image/webp" srcset="${srcset("webp")}" sizes="${sizes}">
    <img src="img/${book.id}-${width}.jpg" srcset="${srcset("jpg")}" sizes="${sizes}"
      width="${width}" height="${Math.round(width * COVER_RATIO)}"
      alt="Couverture de « ${book.titre} »"${lazy ? ' loading="lazy"' : ""} decoding="async">
  </picture>`;
}

function bookCard(book) {
  const sizes = "(min-width: 64rem) 15rem, (min-width: 40rem) 20rem, 90vw";
  return `<li>
    <article class="card">
      <div class="card__media">${cover(book, { width: 320, sizes })}</div>
      <div class="card__body">
        <h3 class="card__title"><a class="card__link" href="livre.html?id=${book.id}">${book.titre}</a></h3>
        <p class="card__meta">${book.auteur}, ${book.annee}</p>
        <span class="badge">${book.genre}</span>
      </div>
    </article>
  </li>`;
}

const meta = (book) => `${book.auteur}, ${book.annee}`;

/* ---------- Page « Bibliothèque » ---------- */

export async function initGrid() {
  const grid = document.getElementById("grid");
  const chips = document.getElementById("chips");
  const count = document.getElementById("count");
  const input = document.getElementById("search");
  const resetButton = document.getElementById("search-reset");
  const empty = document.getElementById("empty");

  let books;
  try {
    books = await loadBooks();
  } catch {
    grid.outerHTML = errorNote();
    return;
  }

  let genre = null; // null = tous les genres

  function render() {
    const query = normalize(input.value.trim());
    const shown = books.filter(
      (book) =>
        (!genre || book.genre === genre) &&
        (!query ||
          normalize(book.titre).includes(query) ||
          normalize(book.auteur).includes(query))
    );

    grid.innerHTML = shown.map(bookCard).join("");

    // #count est une région role="status" : le changement est annoncé tel quel
    const s = shown.length > 1 ? "s" : "";
    count.textContent = `${shown.length} livre${s} affiché${s}`;
    empty.hidden = shown.length > 0;
    resetButton.hidden = !input.value;
  }

  // Puces de filtre : « Tous » + un bouton par genre
  const genres = ["Tous", ...new Set(books.map((book) => book.genre))];
  for (const label of genres) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = label;
    chip.setAttribute("aria-pressed", label === "Tous");
    chip.addEventListener("click", () => {
      genre = label === "Tous" ? null : label;
      for (const other of chips.children) {
        other.setAttribute("aria-pressed", other === chip);
      }
      render();
    });
    chips.append(chip);
  }

  input.addEventListener("input", render);
  resetButton.addEventListener("click", () => {
    input.value = "";
    render();
    input.focus();
  });

  render();
}

/* ---------- Page « Fiche livre » ---------- */

export async function initDetail() {
  const root = document.getElementById("detail");
  const id = new URLSearchParams(location.search).get("id");

  let books;
  try {
    books = await loadBooks();
  } catch {
    root.innerHTML = errorNote();
    return;
  }

  const book = books.find((item) => item.id === id);
  if (!book) {
    root.innerHTML = `<p class="callout">Livre introuvable. <a href="bibliotheque.html">Retour à la bibliothèque</a>.</p>`;
    return;
  }

  document.title = `${book.titre} · Le Cabinet Victorien`;

  // « À lire ensuite » : même genre ou thème en commun
  const related = books
    .filter(
      (other) =>
        other.id !== book.id &&
        (other.genre === book.genre ||
          other.themes.some((theme) => book.themes.includes(theme)))
    )
    .slice(0, RELATED_MAX);

  const search = encodeURIComponent(`${book.titre} ${book.auteur}`);

  root.innerHTML = `
    <nav aria-label="Fil d’Ariane">
      <ol class="crumbs">
        <li class="crumbs__item"><a href="index.html">Accueil</a></li>
        <li class="crumbs__item"><a href="bibliotheque.html">Bibliothèque</a></li>
        <li class="crumbs__item" aria-current="page">${book.titre}</li>
      </ol>
    </nav>

    <div class="split">
      <div class="frame">${cover(book, { width: 640, sizes: "(min-width: 48rem) 20rem, 90vw", lazy: false })}</div>
      <div>
        <h1>${book.titre}</h1>
        <p class="card__meta">${meta(book)} · <span class="badge">${book.genre}</span></p>
        <div class="divider" aria-hidden="true"><svg><use href="img/icons.svg#i-fleur"/></svg></div>
        <p>${book.resume}</p>
        <p class="callout mt">${book.contexte}</p>
        <p class="mt">${book.themes.map((theme) => `<span class="badge">${theme}</span>`).join(" ")}</p>
        <p class="mt">
          <a class="btn" href="https://www.gutenberg.org/ebooks/search/?query=${search}" target="_blank" rel="noopener">Chercher sur Project Gutenberg<span class="sr-only"> (nouvel onglet)</span></a>
        </p>
      </div>
    </div>

    ${
      related.length
        ? `<section class="section" aria-labelledby="related-title">
            <h2 id="related-title">À lire ensuite</h2>
            <ul class="grid mt">${related.map(bookCard).join("")}</ul>
          </section>`
        : ""
    }`;
}

/* ---------- Accueil : livre à la une ---------- */

export async function initFeatured() {
  const slot = document.getElementById("featured-book");
  if (!slot) return;

  let books;
  try {
    books = await loadBooks();
  } catch {
    slot.innerHTML = errorNote();
    return;
  }

  const book = books.find((item) => item.id === FEATURED_ID) ?? books[0];

  slot.innerHTML = `
    <div>${cover(book, { width: 320, sizes: "20rem" })}</div>
    <div>
      <h3>${book.titre}</h3>
      <p class="card__meta">${meta(book)}</p>
      <p>${book.resume}</p>
      <p class="mt"><a class="btn" href="livre.html?id=${book.id}">Lire la fiche</a></p>
    </div>`;
}
