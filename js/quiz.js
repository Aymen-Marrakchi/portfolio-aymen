document.addEventListener("DOMContentLoaded", () => {
  const questions = [
    { question: "Quelle propriété CSS utilise un modèle de mise en page flexible ?", choices: ["position", "flex", "display: flex", "float"], correctAnswer: 2, explanation: "display: flex active le modèle Flexbox sur un conteneur." },
    { question: "Quelle propriété CSS place les éléments sur une grille ?", choices: ["grid-template-columns", "text-align", "border-style", "overflow"], correctAnswer: 0, explanation: "grid-template-columns définit les colonnes d’une grille CSS." },
    { question: "Quelle règle CSS applique des styles selon la taille de l’écran ?", choices: ["@import", "@media", "@keyframes", "@font-face"], correctAnswer: 1, explanation: "@media permet de créer des styles responsives." },
    { question: "Quelle propriété CSS rend un élément rond ?", choices: ["border-radius", "border-size", "corner", "round"], correctAnswer: 0, explanation: "border-radius arrondit les coins d’un élément." },
    { question: "Quel mot-clé CSS rend un élément invisible sans supprimer sa place ?", choices: ["hidden", "visibility: hidden", "display: none", "opacity: 0"], correctAnswer: 1, explanation: "visibility: hidden masque l’élément tout en conservant son espace." },
    { question: "Quelle propriété CSS contrôle la vitesse d’une transition ?", choices: ["transition-duration", "animation-delay", "transform", "timing"], correctAnswer: 0, explanation: "transition-duration définit la durée de la transition." },
    { question: "Quelle déclaration crée une variable constante en JavaScript ?", choices: ["let", "var", "const", "static"], correctAnswer: 2, explanation: "const déclare une variable qui ne peut pas être réassignée." },
    { question: "Quelle méthode transforme une chaîne JSON en objet JavaScript ?", choices: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"], correctAnswer: 0, explanation: "JSON.parse() convertit une chaîne JSON en objet JavaScript." },
    { question: "Quelle méthode parcourt chaque élément d’un tableau ?", choices: ["forEach()", "find()", "filter()", "push()"], correctAnswer: 0, explanation: "forEach() exécute une fonction pour chaque élément du tableau." },
    { question: "Quel mot-clé crée une fonction asynchrone ?", choices: ["async", "await", "promise", "defer"], correctAnswer: 0, explanation: "Le mot-clé async déclare une fonction asynchrone." },
    { question: "Quel objet JavaScript permet de sélectionner un élément HTML ?", choices: ["window", "document", "location", "navigator"], correctAnswer: 1, explanation: "document représente la page HTML chargée dans le navigateur." },
    { question: "Quel événement JavaScript se déclenche après le chargement du DOM ?", choices: ["DOMLoaded", "DOMContentLoaded", "loadDOM", "readyState"], correctAnswer: 1, explanation: "DOMContentLoaded se déclenche quand le DOM est prêt." }
  ];
  const quiz = document.querySelector("#quiz-form");
  const questionsContainer = document.querySelector("#quiz-questions");
  const result = document.querySelector("#quiz-result");
  const restart = document.querySelector("#quiz-restart");
  if (!quiz || !questionsContainer || !result || !restart) return;

  const render = () => {
    result.hidden = true;
    result.innerHTML = "";
    questionsContainer.innerHTML = questions.map((item, index) => `
      <fieldset class="carte question-quiz" data-question="${index}">
        <legend>${index + 1}. ${item.question}</legend>
        ${item.choices.map((choice, choiceIndex) => `
          <label class="choix-quiz">
            <input type="radio" name="question-${index}" value="${choiceIndex}">
            <span>${choice}</span>
          </label>`).join("")}
        <p class="erreur-champ" aria-live="polite"></p>
      </fieldset>`).join("");
  };

  quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    const unanswered = questions.map((_, index) =>
      document.querySelector(`input[name="question-${index}"]:checked`) ? -1 : index
    ).filter((index) => index >= 0);
    document.querySelectorAll(".question-quiz").forEach((card) => {
      const missing = unanswered.includes(Number(card.dataset.question));
      card.classList.toggle("sans-reponse", missing);
      card.querySelector(".erreur-champ").textContent = missing ? "Veuillez choisir une réponse." : "";
    });
    if (unanswered.length) {
      document.querySelector(`[data-question="${unanswered[0]}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    let score = 0;
    const corrections = questions.map((item, index) => {
      const selected = Number(document.querySelector(`input[name="question-${index}"]:checked`).value);
      const correct = selected === item.correctAnswer;
      if (correct) score += 1;
      document.querySelector(`[data-question="${index}"]`).querySelectorAll(".choix-quiz").forEach((label, choiceIndex) => {
        if (choiceIndex === item.correctAnswer) label.classList.add("bonne-reponse");
        else if (choiceIndex === selected) label.classList.add("mauvaise-reponse");
      });
      return `<li><strong>${index + 1}. ${correct ? "Correct" : "À revoir"} :</strong> ${item.explanation}</li>`;
    });
    const percentage = Math.round(score / questions.length * 100);
    const message = score <= 4 ? "Continuez à apprendre, chaque étape compte."
      : score <= 8 ? "Bon travail, vous avez de bonnes bases."
        : score <= 11 ? "Très bon résultat, vos connaissances sont solides."
          : "Excellent, score parfait !";
    result.innerHTML = `<h2 id="quiz-result-title">Votre résultat</h2><p><strong>${score} / 12</strong> — ${percentage}%</p><p>${message}</p><h3>Correction et explications</h3><ol>${corrections.join("")}</ol>`;
    result.hidden = false;
    quiz.querySelectorAll("input").forEach((input) => { input.disabled = true; });
    quiz.querySelector("button[type='submit']").disabled = true;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  restart.addEventListener("click", () => {
    quiz.reset();
    render();
    quiz.querySelector("button[type='submit']").disabled = false;
    quiz.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  render();
});
