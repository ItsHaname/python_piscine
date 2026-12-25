// Liste des 13 modules de la Piscine Python, dans l'ordre de l'holy graph.
// Chaque module a une carte sur l'accueil, avec un lien vers son code sur GitHub.
//   status : "done" (Terminé ✓), "wip" (En cours) ou "todo" (À faire)
//   code   : nom du dossier dans le dépôt python_piscine
//   page   : true quand la page de notes docs/modules/module-XX.html existe
//            (seules ces pages apparaissent dans les liens précédent / suivant)
var REPO = "https://github.com/ItsHaname/python_piscine/tree/main/";
var MODULES = [
  { id: "00", status: "done", page: true, code: "python00", color: "#2563eb",
    title: { fr: "Les bases de Python", en: "Python basics" },
    desc:  { fr: "Fonctions, print et input, conversion de types, conditions, boucles et récursion.", en: "Functions, print and input, type conversion, conditions, loops and recursion." } },
  { id: "01", status: "wip", page: false, code: "python01", color: "#15803d",
    title: { fr: "Des scripts propres", en: "Clean scripts" },
    desc:  { fr: "Shebang, annotations de types, f-strings et le bloc if __name__ == \"__main__\".", en: "Shebang, type hints, f-strings and the if __name__ == \"__main__\" block." } },
  { id: "02",     status: "todo", page: false, code: "python02",    color: "#7c3aed" },
  { id: "03",     status: "todo", page: false, code: "python03",    color: "#c2410c" },
  { id: "04",     status: "todo", page: false, code: "python04",    color: "#0f766e" },
  { id: "05",     status: "todo", page: false, code: "python05",    color: "#be123c" },
  { id: "05-bis", status: "todo", page: false, code: "python05bis", color: "#be123c" },
  { id: "06",     status: "todo", page: false, code: "python06",    color: "#b45309" },
  { id: "06-bis", status: "todo", page: false, code: "python06bis", color: "#b45309" },
  { id: "07",     status: "todo", page: false, code: "python07",    color: "#0369a1" },
  { id: "08",     status: "todo", page: false, code: "python08",    color: "#4f46e5" },
  { id: "09",     status: "todo", page: false, code: "python09",    color: "#475569" },
  { id: "10",     status: "todo", page: false, code: "python10",    color: "#dc2626" }
];

(function () {
  var ICON = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8 7 12 3 16"/><polyline points="9 8 13 12 9 16"/><polyline points="15 8 19 12 15 16"/></svg>';
  var STATUS = {
    done: '<span class="status done">' + bi({ fr: "Terminé ✓", en: "Done ✓" }) + "</span>",
    wip:  '<span class="status wip">' + bi({ fr: "En cours", en: "In progress" }) + "</span>",
    todo: '<span class="status">' + bi({ fr: "À faire", en: "To do" }) + "</span>"
  };
  var TODO_TITLE = { fr: "À venir", en: "Coming next" };
  var TODO_DESC = { fr: "L'explication et le lien vers mon code arrivent quand je fais ce module.", en: "The explanation and the link to my code come when I do this module." };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bi(o) { return '<span data-l="fr">' + esc(o.fr) + '</span><span data-l="en">' + esc(o.en) + "</span>"; }
  function name(m) { return "Module " + m.id.replace("-bis", " bis"); }
  var pages = MODULES.filter(function (m) { return m.page; });

  // Accueil : une carte par module, avec la page de notes (si elle existe) et le code sur GitHub.
  var grid = document.getElementById("modules-grid");
  if (grid) {
    var intro = '<a class="card mod intro-card" href="modules/introduction.html" style="--c:#2563eb"><span class="status">' + bi({ fr: "À lire en premier", en: "Start here" }) + "</span>" +
      '<div class="ic">' + ICON + '</div><div class="lbl">Python</div><h3>Introduction</h3><p>' +
      bi({ fr: "Comment Python exécute mon code et ce qui se passe en mémoire, en 8 axes avec des schémas.", en: "How Python runs my code and what happens in memory, in 8 topics with diagrams." }) +
      '</p><div class="go">' + bi({ fr: "Lire l'introduction →", en: "Read the introduction →" }) + "</div></a>";
    grid.innerHTML = intro + MODULES.map(function (m) {
      var links = "";
      if (m.page) links += '<a href="modules/module-' + m.id + '.html">' + bi({ fr: "Mes notes →", en: "My notes →" }) + "</a>";
      if (m.status !== "todo") links += '<a href="' + REPO + m.code + '">' + bi({ fr: "Code sur GitHub ↗", en: "Code on GitHub ↗" }) + "</a>";
      return '<div class="card mod' + (m.status === "todo" ? " todo-card" : "") + '" style="--c:' + m.color + '">' + STATUS[m.status] +
        '<div class="ic">' + ICON + '</div><div class="lbl">Python ' + name(m) + "</div>" +
        "<h3>" + bi(m.title || TODO_TITLE) + "</h3><p>" + bi(m.desc || TODO_DESC) + "</p>" +
        (links ? '<div class="go links">' + links + "</div>" : "") + "</div>";
    }).join("");
    document.querySelectorAll(".n-done").forEach(function (e) {
      e.textContent = MODULES.filter(function (m) { return m.status === "done"; }).length;
    });
  }

  // Page de notes : liens précédent / suivant parmi les modules qui ont une page.
  var pn = document.getElementById("pn");
  if (pn) {
    // L'introduction n'est pas un module : i vaut -1, donc "suivant" est la première page (Module 00).
    var i = pages.map(function (m) { return m.id; }).indexOf(pn.getAttribute("data-module"));
    var prev = pages[i - 1], next = pages[i + 1];
    var left = prev
      ? '<a href="module-' + prev.id + '.html"><small>' + bi({ fr: "← Module précédent", en: "← Previous module" }) + "</small>" + name(prev) + "</a>"
      : i === 0
      ? '<a href="introduction.html"><small>' + bi({ fr: "← Avant", en: "← Before" }) + "</small>Introduction</a>"
      : '<a href="../index.html#modules"><small>' + bi({ fr: "← Retour", en: "← Back" }) + "</small>" + bi({ fr: "Accueil", en: "Home" }) + "</a>";
    var right = next
      ? '<a class="r" href="module-' + next.id + '.html"><small>' + bi({ fr: "Module suivant →", en: "Next module →" }) + "</small>" + name(next) + "</a>"
      : '<a class="r" href="../index.html#modules"><small>' + bi({ fr: "Retour →", en: "Back →" }) + "</small>" + bi({ fr: "Accueil", en: "Home" }) + "</a>";
    pn.innerHTML = left + right;
  }
})();
