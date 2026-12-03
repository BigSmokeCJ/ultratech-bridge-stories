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
})();
