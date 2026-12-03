/* Neev Guide article pages: collapse the table of contents on small screens and highlight the current section. */
(function () {
  var toc = document.querySelector("details.toc");
  if (!toc) { return; }
  var desk = window.matchMedia("(min-width: 901px)");
  function sync() { if (desk.matches) { toc.open = true; } else if (!toc.dataset.touched) { toc.open = false; } }
  sync();
  (desk.addEventListener ? desk.addEventListener("change", sync) : desk.addListener(sync));
  var sum = toc.querySelector("summary");
  sum.addEventListener("click", function (e) { if (desk.matches) { e.preventDefault(); } else { toc.dataset.touched = "1"; } });
  var links = [].slice.call(toc.querySelectorAll("a"));
  var heads = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
  if (!("IntersectionObserver" in window)) { return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        links.forEach(function (a) { a.classList.remove("on"); a.removeAttribute("aria-current"); });
        var i = heads.indexOf(en.target);
        if (i > -1) { links[i].classList.add("on"); links[i].setAttribute("aria-current", "true"); }
      }
    });
  }, { rootMargin: "-96px 0px -70% 0px" });
  heads.forEach(function (h) { if (h) { io.observe(h); } });
})();
