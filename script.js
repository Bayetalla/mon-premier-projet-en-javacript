const motElement = document.getElementById("mot");
const mots = ["Bonjour", "Bienvenue"];
let index = 0;

function changerMot() {
  // Faire disparaître le mot actuel
  motElement.classList.remove("visible");

  // Attendre que la transition se termine, puis changer le texte
  setTimeout(() => {
    index = (index + 1) % mots.length;
    motElement.textContent = mots[index];
    motElement.classList.add("visible");
  }, 500);
}

// Afficher le premier mot au chargement
motElement.classList.add("visible");

// Changer de mot toutes les 3 secondes
setInterval(changerMot, 3000);
