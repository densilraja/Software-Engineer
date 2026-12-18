// Light deterrent against casual inspection: blocks right-click and the usual
// DevTools / view-source / save shortcuts. It cannot stop a determined user
// (browser menus, disabling JS, or reading the public repo still work).
(function () {
  document.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    if (k === "f12" ||
        (ctrl && e.shiftKey && (k === "i" || k === "j" || k === "c")) ||
        (e.metaKey && e.altKey && (k === "i" || k === "j" || k === "c" || k === "u")) ||
        (ctrl && (k === "u" || k === "s"))) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
  document.addEventListener("dragstart", function (e) {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });
})();
