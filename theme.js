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

// Hiring filter buttons. Without scripts the buttons stay hidden and every card shows.
document.addEventListener("DOMContentLoaded", function () {
  var bar = document.querySelector(".filters");
  if (!bar) return;
  var buttons = bar.querySelectorAll("button"), cards = document.querySelectorAll("[data-tags]");
  bar.hidden = false;
  bar.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    var want = button.dataset.filter, shown = 0;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });
    cards.forEach(function (card) {
      card.hidden = want !== "all" && card.dataset.tags.split(" ").indexOf(want) < 0;
      if (!card.hidden) shown++;
    });
    document.getElementById("filter-status").textContent = shown + " positions shown";
  });
});
