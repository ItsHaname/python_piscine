// Bouton FR / EN. Chaque texte existe en deux versions : <span data-l="fr"> et <span data-l="en">.
// Le CSS cache celle qui ne correspond pas à <html lang>.
// Même clé "lang" que Born2beroot et Cyberia : même domaine, donc la langue choisie suit d'un site à l'autre.
(function () {
  var root = document.documentElement;
  var titles = { en: document.title, fr: root.getAttribute("data-title-fr") || document.title };
  var lang = null;
  try { lang = localStorage.getItem("lang"); } catch (e) {}
  if (lang !== "fr" && lang !== "en") lang = (navigator.language || "").toLowerCase().indexOf("fr") === 0 ? "fr" : "en";

  function apply() {
    root.lang = lang;
    document.title = titles[lang];
    var btn = document.querySelector(".lang");
    if (btn) {
      btn.textContent = lang === "fr" ? "EN" : "FR";
      btn.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    }
  }
  apply();

  var btn = document.querySelector(".lang");
  if (btn) btn.addEventListener("click", function () {
    lang = lang === "fr" ? "en" : "fr";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    apply();
  });
})();
