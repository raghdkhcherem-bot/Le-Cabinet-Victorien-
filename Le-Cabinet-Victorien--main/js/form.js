/* Formulaire de contact : validation accessible.
   - chaque erreur est écrite dans le <p class="field__error"> relié au champ
     par aria-describedby, et le champ reçoit aria-invalid="true" ;
   - le résumé (#status, role="status") est annoncé par les lecteurs d'écran ;
   - à l'envoi, le focus va au premier champ en erreur. */

const RULES = {
  nom: (value) => (value.trim().length >= 2 ? "" : "Indiquez votre nom."),
  mail: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
      ? ""
      : "Saisissez un courriel valide.",
  msg: (value) =>
    value.trim().length >= 10
      ? ""
      : "Votre message doit faire au moins 10 caractères.",
};

export function initForm() {
  const form = document.getElementById("form");
  const status = document.getElementById("status");
  if (!form || !status) return;

  /* Valide un champ, affiche son erreur, renvoie true s'il est valide */
  function validate(name) {
    const input = form.elements[name];
    const message = RULES[name](input.value);

    document.getElementById(`${name}-error`).textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");

    return !message;
  }

  for (const name of Object.keys(RULES)) {
    const input = form.elements[name];
    // à la sortie du champ (s'il n'est pas vide), puis à chaque frappe tant qu'il est en erreur
    input.addEventListener("blur", () => input.value && validate(name));
    input.addEventListener("input", () => {
      if (input.hasAttribute("aria-invalid")) validate(name);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.elements.site.value) return; // champ piège anti-spam rempli : on ignore

    const invalid = Object.keys(RULES).filter((name) => !validate(name));

    if (invalid.length) {
      status.textContent = `${invalid.length} champ${invalid.length > 1 ? "s" : ""} à corriger.`;
      form.elements[invalid[0]].focus();
      return;
    }

    status.textContent =
      "Merci, votre message est prêt à partir (démonstration : rien n’est envoyé).";
    form.reset();
  });
}
