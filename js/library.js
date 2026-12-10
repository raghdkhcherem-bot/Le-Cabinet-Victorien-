import { announce } from "./ui.js";
const load = () => fetch("data/books.json").then((r) => r.json());
const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/’/g, "'");
const pic = (b, s, sizes, lazy = true) =>
  `<picture><source type="image/webp" srcset="img/${b.id}-320.webp 320w, img/${
    b.id
  }-640.webp 640w" sizes="${sizes}"><img src="img/${
    b.id
  }-${s}.jpg" srcset="img/${b.id}-320.jpg 320w, img/${
    b.id
  }-640.jpg 640w" sizes="${sizes}" width="${s}" height="${Math.round(
    (s * 900) / 640
  )}" alt="Couverture de « ${b.titre} »"${
    lazy ? ' loading="lazy"' : ""
  } decoding="async"></picture>`;
const card = (b) =>
  `<li><article class="card"><div class="card__media">${pic(
    b,
    320,
    "(min-width:64rem) 15rem, (min-width:40rem) 20rem, 90vw"
  )}</div><div class="card__body"><h3 class="card__title"><a href="livre.html?id=${
    b.id
  }">${b.titre}</a></h3><p class="card__meta">${b.auteur}, ${
    b.annee
  }</p><span class="badge">${b.genre}</span></div></article></li>`;
export async function initGrid() {
  const grid = document.getElementById("grid"),
    chips = document.getElementById("chips"),
    count = document.getElementById("count"),
    input = document.getElementById("search");
  const reset = document.getElementById("search-reset"),
    empty = document.getElementById("empty");
  const books = await load();
  let genre = null,
    query = input.value;
  const draw = () => {
    const q = norm(query.trim());
    const l = books.filter(
      (b) =>
        (!genre || b.genre === genre) &&
        (!q || norm(b.titre).includes(q) || norm(b.auteur).includes(q))
    );
    grid.innerHTML = l.map(card).join("");
    const t = l.length
      ? l.length +
        " livre" +
        (l.length > 1 ? "s" : "") +
        " affiché" +
        (l.length > 1 ? "s" : "")
      : "Aucun livre ne correspond à votre recherche";
    count.textContent = l.length ? t : "";
    if (empty) empty.hidden = l.length > 0;
    if (reset) reset.hidden = !query;
    return t;
  };
  draw();
  input.addEventListener("input", () => {
    query = input.value;
    announce(draw());
  });
  if (reset)
    reset.addEventListener("click", () => {
      input.value = "";
      query = "";
      announce(draw());
      input.focus();
    });
  ["Tous", ...new Set(books.map((b) => b.genre))].forEach((g, i) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip";
    c.textContent = g;
    c.setAttribute("aria-pressed", i === 0);
    c.addEventListener("click", () => {
      chips
        .querySelectorAll(".chip")
        .forEach((x) => x.setAttribute("aria-pressed", x === c));
      genre = i === 0 ? null : g;
      announce(draw());
    });
    chips.append(c);
  });
}
export async function initDetail() {
  const root = document.getElementById("detail"),
    id = new URLSearchParams(location.search).get("id");
  const books = await load(),
    b = books.find((x) => x.id === id);
  if (!b) {
    root.innerHTML =
      '<p class="callout">Livre introuvable. <a href="bibliotheque.html">Retour à la bibliothèque</a>.</p>';
    return;
  }
  document.title = b.titre + " · Le Cabinet Victorien";
  const rel = books
    .filter(
      (x) =>
        x.id !== b.id &&
        (x.genre === b.genre || x.themes.some((t) => b.themes.includes(t)))
    )
    .slice(0, 4);
  root.innerHTML = `<nav aria-label="Fil d’Ariane"><ol class="crumbs" style="list-style:none;padding:0"><li><a href="index.html">Accueil</a></li><li><a href="bibliotheque.html">Bibliothèque</a></li><li aria-current="page">${
    b.titre
  }</li></ol></nav>
 <div class="split"><div class="frame">${pic(
   b,
   640,
   "(min-width:56rem) 20rem, 90vw",
   false
 )}</div><div><h1 id="titre" tabindex="-1">${
    b.titre
  }</h1><p class="card__meta">${b.auteur}, ${b.annee} · <span class="badge">${
    b.genre
  }</span></p><div class="divider" aria-hidden="true"><svg><use href="img/icons.svg#i-fleur"/></svg></div><p>${
    b.resume
  }</p><p class="callout mt">${b.contexte}</p><p class="mt">${b.themes
    .map((t) => `<span class="badge">${t}</span>`)
    .join(" ")}</p>
 <p class="mt"><a class="btn" href="https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(
   b.titre + " " + b.auteur
 )}" target="_blank" rel="noopener">Chercher sur Project Gutenberg<span class="sr-only"> (nouvel onglet)</span></a></p></div></div>
 <section class="section" aria-labelledby="rel"><h2 id="rel">À lire ensuite</h2><ul class="grid mt">${rel
   .map(card)
   .join("")}</ul></section>`;
}
export async function initFeatured() {
  const el = document.getElementById("featured");
  if (!el) return;
  const b = (await load())[3];
  el.innerHTML = `<h2>Le livre à la une</h2><div class="split mt"><div>${pic(
    b,
    320,
    "20rem"
  )}</div><div><h3>${b.titre}</h3><p class="card__meta">${b.auteur}, ${
    b.annee
  }</p><p>${b.resume}</p><p class="mt"><a class="btn" href="livre.html?id=${
    b.id
  }">Lire la fiche</a></p></div></div>`;
}
