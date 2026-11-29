// Mobile menu show/hide, plus the dropdowns (e.g. Industries).
(function () {
  var btn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", function () {
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });

  function setOpen(li, open) {
    li.classList.toggle("is-open", open);
    var t = li.querySelector(".nav-drop-toggle");
    if (t) t.setAttribute("aria-expanded", String(open));
  }

  function closeAll(except) {
    nav.querySelectorAll(".has-sub.is-open").forEach(function (li) {
      // Keep the dropdown that contains the one being opened.
      if (except && li.contains(except)) return;
      setOpen(li, false);
    });
  }

  nav.querySelectorAll(".nav-drop-toggle").forEach(function (toggle) {
    toggle.addEventListener("click", function () {
      var li = toggle.closest(".has-sub");
      var open = !li.classList.contains("is-open");
      closeAll(li);
      setOpen(li, open);
    });
  });

  document.addEventListener("click", function (e) {
    if (!nav.contains(e.target)) closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });
})();
