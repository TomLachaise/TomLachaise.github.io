/* =========================================================
   tomlachaise.com — script.js
   Bouton « Show email address » : l'adresse n'est écrite nulle
   part en clair dans le HTML. Elle est assemblée au clic à partir
   de data-user et data-domain, ce qui écarte les robots qui
   aspirent les adresses dans le code source des pages.
   ========================================================= */

(function () {
  "use strict";

  var button = document.getElementById("show-email");
  var slot = document.getElementById("email-slot");

  // Si l'un des deux éléments manque, on ne fait rien (pas d'erreur).
  if (!button || !slot) {
    return;
  }

  button.addEventListener("click", function () {
    var address = button.getAttribute("data-user") + "@" + button.getAttribute("data-domain");

    // Lien cliquable qui ouvre la messagerie
    var link = document.createElement("a");
    link.href = "mailto:" + address;
    link.textContent = address;

    slot.textContent = "";
    slot.appendChild(link);

    // Le bouton disparaît ; le focus passe sur l'adresse pour ne pas
    // perdre les personnes qui naviguent au clavier ou au lecteur d'écran.
    button.hidden = true;
    link.focus();
  });
})();
