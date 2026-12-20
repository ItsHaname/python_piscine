// Liste des modules de la Piscine Python, dans l'ordre de l'holy graph.
// Pour publier un module : mettre  active: true  et remplir title / desc (FR et EN).
// Seuls les modules actifs apparaissent sur l'accueil et dans les liens précédent / suivant.
var MODULES = [
  { id: "00",     active: true,  color: "#2563eb",
    title: { fr: "Premiers pas en Python", en: "First steps in Python" },
    desc:  { fr: "L'interpréteur, les scripts, les variables et les premiers types.", en: "The interpreter, scripts, variables and the first types." } },
  { id: "01",     active: false, color: "#15803d", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "02",     active: false, color: "#7c3aed", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "03",     active: false, color: "#c2410c", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "04",     active: false, color: "#0f766e", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "05",     active: false, color: "#be123c", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "05-bis", active: false, color: "#be123c", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "06",     active: false, color: "#b45309", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "06-bis", active: false, color: "#b45309", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "07",     active: false, color: "#0369a1", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "08",     active: false, color: "#4f46e5", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "09",     active: false, color: "#475569", title: { fr: "", en: "" }, desc: { fr: "", en: "" } },
  { id: "10",     active: false, color: "#dc2626", title: { fr: "", en: "" }, desc: { fr: "", en: "" } }
];

(function () {
  // Icône commune : une invite de commande Python (>>>).
  var ICON = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8 7 12 3 16"/><polyline points="9 8 13 12 9 16"/><polyline points="15 8 19 12 15 16"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bi(o) { return '<span data-l="fr">' + esc(o.fr) + '</span><span data-l="en">' + esc(o.en) + "</span>"; }
  function name(m) { return "Module " + m.id.replace("-bis", " bis"); }
  var active = MODULES.filter(function (m) { return m.active; });

  // Accueil : une carte par module actif.
  var grid = document.getElementById("modules-grid");
  if (grid) {
    grid.innerHTML = active.map(function (m) {
      return '<a class="card" style="--c:' + m.color + '" href="modules/module-' + m.id + '.html">' +
        '<div class="ic">' + ICON + '</div><div class="lbl">Python ' + name(m) + "</div>" +
        "<h3>" + bi(m.title) + "</h3><p>" + bi(m.desc) + "</p>" +
        '<div class="go">' + bi({ fr: "Lire →", en: "Read more →" }) + "</div></a>";
    }).join("");
    document.querySelectorAll(".n-active").forEach(function (e) { e.textContent = active.length; });
  }

  // Page de module : liens précédent / suivant parmi les modules actifs.
  var pn = document.getElementById("pn");
  if (pn) {
    var i = active.map(function (m) { return m.id; }).indexOf(pn.getAttribute("data-module"));
    var prev = active[i - 1], next = active[i + 1];
    var left = prev
      ? '<a href="module-' + prev.id + '.html"><small>' + bi({ fr: "← Module précédent", en: "← Previous module" }) + "</small>" + name(prev) + "</a>"
      : '<a href="../index.html#modules"><small>' + bi({ fr: "← Retour", en: "← Back" }) + "</small>" + bi({ fr: "Accueil", en: "Home" }) + "</a>";
    var right = next
      ? '<a class="r" href="module-' + next.id + '.html"><small>' + bi({ fr: "Module suivant →", en: "Next module →" }) + "</small>" + name(next) + "</a>"
      : '<a class="r" href="../index.html#modules"><small>' + bi({ fr: "Retour →", en: "Back →" }) + "</small>" + bi({ fr: "Accueil", en: "Home" }) + "</a>";
    pn.innerHTML = left + right;
  }
})();
