/* Neev Guide home page: header shrinks on scroll, sections fade up. Content never depends on this script. */
(function () {
  var top = document.querySelector("header.top");
  if (top) {
    var ticking = false;
    var update = function () { top.classList.toggle("is-small", window.scrollY > 16); ticking = false; };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
  var items = document.querySelectorAll(".rv");
  if (!items.length) { return; }
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();
