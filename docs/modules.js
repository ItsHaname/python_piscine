// Liste des 13 modules de la Piscine Python, dans l'ordre de l'holy graph.
// Chaque module a une ligne sur l'accueil, avec un lien vers son code sur GitHub.
//   status : "done" (Terminé ✓), "wip" (En cours) ou "todo" (À faire)
//   code   : nom du dossier dans le dépôt python_piscine
//   page   : true quand la page de notes docs/modules/module-XX.html existe
//            (seules ces pages apparaissent dans les liens précédent / suivant)
var REPO = "https://github.com/ItsHaname/python_piscine/tree/main/";
var MODULES = [
  { id: "00", status: "done", page: true, code: "python00",
    title: { fr: "Les bases de Python", en: "Python basics" },
    desc:  { fr: "Fonctions, print et input, conversion de types, conditions, boucles et récursion.", en: "Functions, print and input, type conversion, conditions, loops and recursion." } },
  { id: "01", status: "wip", page: false, code: "python01",
    title: { fr: "Des scripts propres", en: "Clean scripts" },
    desc:  { fr: "Shebang, annotations de types, f-strings et le bloc if __name__ == \"__main__\".", en: "Shebang, type hints, f-strings and the if __name__ == \"__main__\" block." } },
  { id: "02",     status: "todo", page: false, code: "python02" },
  { id: "03",     status: "todo", page: false, code: "python03" },
  { id: "04",     status: "todo", page: false, code: "python04" },
  { id: "05",     status: "todo", page: false, code: "python05" },
  { id: "05-bis", status: "todo", page: false, code: "python05bis" },
  { id: "06",     status: "todo", page: false, code: "python06" },
  { id: "06-bis", status: "todo", page: false, code: "python06bis" },
  { id: "07",     status: "todo", page: false, code: "python07" },
  { id: "08",     status: "todo", page: false, code: "python08" },
  { id: "09",     status: "todo", page: false, code: "python09" },
  { id: "10",     status: "todo", page: false, code: "python10" }
];

(function () {
  var STATUS = {
    done: '<span class="st done">' + bi({ fr: "Terminé", en: "Done" }) + "</span>",
    wip:  '<span class="st wip">' + bi({ fr: "En cours", en: "In progress" }) + "</span>",
    todo: "<span>" + bi({ fr: "À faire", en: "To do" }) + "</span>"
  };
  var TODO_TITLE = { fr: "À venir", en: "Coming next" };
  var TODO_DESC = { fr: "L'explication et le lien vers mon code arrivent quand je fais le module.", en: "The explanation and the link to my code come when I do the module." };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bi(o) { return '<span data-l="fr">' + esc(o.fr) + '</span><span data-l="en">' + esc(o.en) + "</span>"; }
  function name(m) { return "Module " + m.id.replace("-bis", " bis"); }
  var pages = MODULES.filter(function (m) { return m.page; });

  // Accueil : une ligne par module commencé, puis la liste courte des modules à venir.
  var grid = document.getElementById("modules-grid");
  if (grid) {
    var row = function (n, title, desc, links, status) {
      return '<div class="mod"><span class="n">' + n + '</span><div class="body"><h3>' + title + "</h3><p>" + desc + '</p><div class="links">' + links + "</div></div>" + status + "</div>";
    };
    var started = MODULES.filter(function (m) { return m.status !== "todo"; });
    var todo = MODULES.filter(function (m) { return m.status === "todo"; });
    var html = '<div class="mods">' + row(bi({ fr: "À lire en premier", en: "Start here" }), "Introduction",
      bi({ fr: "Comment Python exécute mon code et ce qui se passe en mémoire, en 8 axes avec des schémas.", en: "How Python runs my code and what happens in memory, in 8 topics with diagrams." }),
      '<a href="modules/introduction.html">' + bi({ fr: "Lire l'introduction", en: "Read the introduction" }) + "</a>", "") +
      started.map(function (m) {
        var links = "";
        if (m.page) links += '<a href="modules/module-' + m.id + '.html">' + bi({ fr: "Mes notes", en: "My notes" }) + "</a>";
        links += '<a href="' + REPO + m.code + '">' + bi({ fr: "Code sur GitHub", en: "Code on GitHub" }) + "</a>";
        return row(name(m), bi(m.title), bi(m.desc), links, STATUS[m.status]);
      }).join("") + "</div>";
    if (todo.length) html += '<p class="next"><b>' + bi(TODO_TITLE) + "</b>" + bi(TODO_DESC) + '</p><div class="mods todo">' +
      todo.map(function (m) { return "<div><span>" + name(m) + "</span>" + STATUS.todo + "</div>"; }).join("") + "</div>";
    grid.innerHTML = html;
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
