// Radar du Research Statement : un clic sur une frontière affiche son résumé sous la figure.
// Sans JavaScript, les quatre résumés restent visibles et chaque nom mène à sa section.
(function () {
  var fig = document.getElementById("f1");
  if (!fig) return;
  var links = Array.prototype.slice.call(fig.querySelectorAll(".radar a"));

  function select(link) {
    links.forEach(function (a) {
      var on = a === link;
      a.setAttribute("aria-pressed", on);
      document.getElementById(a.dataset.panel).classList.toggle("off", !on);
    });
  }

  links.forEach(function (a) {
    a.setAttribute("role", "button");
    a.setAttribute("aria-controls", a.dataset.panel);
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;   // nouvel onglet : lien normal
      e.preventDefault();
      select(a);
    });
    a.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); select(a); }
    });
  });

  fig.classList.add("js");
  select(links[0]);
})();
