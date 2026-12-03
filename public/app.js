/* Neev Guide: demo form popup and menu helpers. No data is sent or stored anywhere. */
(function () {
  var form = document.getElementById("estimate");
  var dlg = document.getElementById("demo");
  if (form && dlg) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (typeof dlg.showModal === "function") { dlg.showModal(); }
      else { window.alert("Demo Only: No Data Saved"); }
      form.reset();
    });
    dlg.querySelectorAll("[data-close]").forEach(function (b) {
      b.addEventListener("click", function () { dlg.close(); });
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) { dlg.close(); } });
  }
  /* close the mobile menu after choosing a link */
  var cb = document.getElementById("mnav");
  if (cb) {
    document.querySelectorAll("nav.main a").forEach(function (a) {
      a.addEventListener("click", function () { cb.checked = false; });
    });
  }
  /* Keep external pages out of the embedded preview, including links added later. */
  document.addEventListener("click", function (e) {
    if (!(e.target instanceof Element)) { return; }
    var link = e.target.closest("a[href]");
    if (!link || link.hasAttribute("download") || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
    var destination;
    try { destination = new URL(link.href, window.location.href); }
    catch (_) { return; }
    if ((destination.protocol !== "http:" && destination.protocol !== "https:") || destination.origin === window.location.origin || link.target.toLowerCase() === "_blank") { return; }
    e.preventDefault();
    window.open(destination.href, "_blank", "noopener,noreferrer");
  });
})();
