// Light / dark / auto switch. Without scripts the page follows the system setting.
(function () {
  var root = document.documentElement;
  function apply(v) {
    if (v === "light" || v === "dark") root.dataset.theme = v; else delete root.dataset.theme;
  }
  var saved = "auto";
  try { saved = localStorage.getItem("theme") || "auto"; } catch (e) {}
  apply(saved);
  document.addEventListener("DOMContentLoaded", function () {
    var box = document.querySelector(".theme"), sel = box.querySelector("select");
    box.hidden = false;
    sel.value = saved;
    sel.addEventListener("change", function () {
      apply(sel.value);
      try { localStorage.setItem("theme", sel.value); } catch (e) {}
    });
  });
})();
