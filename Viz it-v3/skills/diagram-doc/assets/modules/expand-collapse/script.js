/* ---------- module: expand-collapse ---------- */
(function () {
  var root = document.getElementById('doc');
  function all() { return [].slice.call(root.querySelectorAll('details')); }
  var keyBtn = document.getElementById('key-only');
  if (!root.querySelector('details.key')) keyBtn.remove();
  document.getElementById('expand-all').onclick = function () { all().forEach(function (d) { d.open = true; }); };
  document.getElementById('collapse-all').onclick = function () { all().forEach(function (d) { d.open = false; }); };
  keyBtn.onclick = function () { all().forEach(function (d) { d.open = d.classList.contains('key'); }); };

  // Printing should show everything, then put the sections back.
  var before = null;
  window.addEventListener('beforeprint', function () {
    before = all().map(function (d) { return d.open; });
    all().forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    if (before) all().forEach(function (d, i) { d.open = before[i]; });
    before = null;
  });
})();
