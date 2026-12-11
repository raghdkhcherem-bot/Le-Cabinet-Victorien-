/* Interface commune à toutes les pages : menu mobile et thème clair/sombre */

const THEME_KEY = "theme";
const THEMES = ["light", "dark"];

/* ---------- Menu mobile ---------- */

export function initNav() {
  const nav = document.querySelector(".site-nav");
  const button = document.getElementById("menu-btn");
  if (!nav || !button) return;

  const isOpen = () => button.getAttribute("aria-expanded") === "true";
  const setOpen = (open) => {
    nav.dataset.open = open; // le CSS affiche la liste quand data-open="true"
    button.setAttribute("aria-expanded", open);
  };

  button.addEventListener("click", () => setOpen(!isOpen()));

  // Échap referme le menu et rend le focus au bouton
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });
}

/* ---------- Thème clair / sombre ----------
   Sans choix enregistré, le CSS suit le système (color-scheme).
   Le bouton force data-theme sur <html> et mémorise le choix.
   L'état est porté par aria-pressed : les lecteurs d'écran l'annoncent seuls. */

export function initTheme() {
  const button = document.getElementById("theme-btn");
  if (!button) return;

  const root = document.documentElement;
  const systemDark = matchMedia("(prefers-color-scheme: dark)");

  const isDark = () =>
    root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;
  const syncButton = () => button.setAttribute("aria-pressed", isDark());

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (THEMES.includes(saved)) root.dataset.theme = saved;
  } catch {
    /* stockage indisponible : on garde le thème du système */
  }
  syncButton();
  systemDark.addEventListener("change", syncButton);

  button.addEventListener("click", () => {
    const theme = isDark() ? "light" : "dark";
    root.dataset.theme = theme;
    syncButton();
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* choix non mémorisé, sans conséquence */
    }
  });
}
