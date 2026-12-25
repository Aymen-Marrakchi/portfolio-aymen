document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  if (!form || !status) return;

  const fields = ["prenom", "nom", "email", "sujet", "message", "consent"];
  const showError = (field, message) => {
    const input = form.elements[field];
    const error = document.querySelector(`#${field}-error`);
    input.classList.add("invalide");
    input.setAttribute("aria-invalid", "true");
    if (error) error.textContent = message;
  };
  const clearError = (field) => {
    const input = form.elements[field];
    const error = document.querySelector(`#${field}-error`);
    input.classList.remove("invalide");
    input.removeAttribute("aria-invalid");
    if (error) error.textContent = "";
  };
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    status.className = "";
    fields.forEach(clearError);
    ["prenom", "nom", "email", "sujet", "message"].forEach((field) => {
      form.elements[field].value = form.elements[field].value.trim();
    });
    const values = {
      prenom: form.elements.prenom.value,
      nom: form.elements.nom.value,
      email: form.elements.email.value,
      sujet: form.elements.sujet.value,
      message: form.elements.message.value,
      consent: form.elements.consent.checked
    };
    if (values.prenom.length < 2) showError("prenom", "Le prénom doit contenir au moins deux caractères.");
    if (values.nom.length < 2) showError("nom", "Le nom doit contenir au moins deux caractères.");
    if (!validateEmail(values.email)) showError("email", "Veuillez saisir une adresse e-mail valide.");
    if (values.sujet.length < 3) showError("sujet", "Le sujet doit contenir au moins trois caractères.");
    if (values.message.length < 10) showError("message", "Le message doit contenir au moins dix caractères.");
    if (!values.consent) showError("consent", "Votre consentement est requis.");

    const firstInvalid = form.querySelector(".invalide");
    if (firstInvalid) {
      status.textContent = "Veuillez corriger les champs indiqués.";
      status.className = "resume-erreurs-formulaire";
      firstInvalid.focus();
      return;
    }
    const gmailUrl = new URL("https://mail.google.com/mail/");
    gmailUrl.search = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: "marrakchiaymen1@gmail.com",
      su: values.sujet,
      body: `Nom : ${values.prenom} ${values.nom}\nE-mail : ${values.email}\n\n${values.message}`
    }).toString();
    const gmailLink = document.createElement("a");
    gmailLink.href = gmailUrl.toString();
    gmailLink.target = "_blank";
    gmailLink.rel = "noopener noreferrer";
    gmailLink.click();

    status.textContent = "Un brouillon Gmail a été préparé dans un nouvel onglet. Vérifiez-le puis envoyez-le depuis Gmail.";
    status.className = "succes-formulaire";
    status.setAttribute("role", "status");
    form.reset();
  });
});
