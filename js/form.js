import { announce } from "./ui.js";

export function initForm() {
  const form = document.getElementById("form");
  const status = document.getElementById("status");
  if (!form || !status) return;

  const rules = {
    nom: (v) => (v.trim().length >= 2 ? "" : "Indiquez votre nom."),
    mail: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
        ? ""
        : "Saisissez un courriel valide.",
    msg: (v) =>
      v.trim().length >= 10
        ? ""
        : "Votre message doit faire au moins 10 caractères.",
  };

  // Valide un champ : affiche l'erreur et met à jour aria-invalid
  const check = (id) => {
    const input = document.getElementById(id);
    const message = rules[id](input.value);
    document.getElementById("e-" + id).textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
    return message === "";
  };

  // Validation au fil de la saisie, une fois qu'un champ a été quitté
  for (const id in rules) {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => input.value && check(id));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") check(id);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (form.elements.site && form.elements.site.value) return; // anti-spam

    let first = null;
    let errors = 0;
    for (const id in rules) {
      if (!check(id)) {
        errors++;
        first ??= document.getElementById(id);
      }
    }

    if (first) {
      status.textContent =
        errors + " champ" + (errors > 1 ? "s" : "") + " à corriger.";
      first.focus();
      announce(status.textContent);
    } else {
      status.textContent =
        "Merci, votre message est prêt à partir (démonstration : rien n’est envoyé).";
      form.reset();
    }
  });
}
