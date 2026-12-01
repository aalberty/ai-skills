/* ---------- module: split-pane ---------- */
(function () {
  var ex = document.getElementById('explorer');
  if (!ex) return;
  var nodes = [].slice.call(ex.querySelectorAll('[data-node]'));
  var details = [].slice.call(ex.querySelectorAll('[data-detail]'));

  function show(id) {
    nodes.forEach(function (n) {
      var on = n.getAttribute('data-node') === id;
      n.classList.toggle('sel', on);
      n.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    details.forEach(function (d) { d.classList.toggle('on', d.getAttribute('data-detail') === id); });
  }

  ex.addEventListener('click', function (e) {
    var n = e.target.closest('[data-node]');
    if (n) show(n.getAttribute('data-node'));
  });
  ex.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-node]')) {
      e.preventDefault();
      show(e.target.getAttribute('data-node'));
    }
  });

  // A search match inside a hidden detail card, or on a node label, selects that node first.
  document.addEventListener('doc-hit', function (e) {
    var el = e.target;
    if (!el.closest) return;
    var d = el.closest('[data-detail]'), n = el.closest('[data-node]');
    var id = d ? d.getAttribute('data-detail') : n ? n.getAttribute('data-node') : null;
    if (id) show(id);
  });

  // Splitter: drag with the pointer, or focus it and use the arrow keys.
  var bar = document.getElementById('splitter');
  function setWidth(px) {
    var w = ex.getBoundingClientRect().width;
    ex.style.setProperty('--pane-w', Math.max(240, Math.min(w - 280, px)) + 'px');
  }
  bar.addEventListener('pointerdown', function (e) {
    bar.setPointerCapture(e.pointerId);
    bar.classList.add('drag');
  });
  bar.addEventListener('pointermove', function (e) {
    if (bar.classList.contains('drag')) setWidth(e.clientX - ex.getBoundingClientRect().left);
  });
  bar.addEventListener('pointerup', function () { bar.classList.remove('drag'); });
  bar.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    var cur = ex.firstElementChild.getBoundingClientRect().width;
    setWidth(cur + (e.key === 'ArrowRight' ? 24 : -24));
  });

  if (nodes.length) show(nodes[0].getAttribute('data-node'));
})();
