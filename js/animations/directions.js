/* Expanding direction panels (home). Hover on desktop, tap/keyboard everywhere. */
(function () {
  var wrap = document.querySelector('.dir-panels');
  if (!wrap) return;
  var panels = Array.prototype.slice.call(wrap.querySelectorAll('.dir-panel'));
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var narrow = window.matchMedia('(width < 1140px)');
  var selected = panels[0];

  function activate(p) {
    panels.forEach(function (x) {
      var on = x === p;
      x.classList.toggle('is-active', on);
      x.setAttribute('aria-expanded', String(on));
      x.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
    });
  }
  panels.forEach(function (p, i) {
    p.addEventListener('click', function (e) { if (!e.target.closest('a')) { selected = p; activate(p); } });
    if (canHover) p.addEventListener('mouseenter', function () { if (!narrow.matches) activate(p); });
    p.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { if (e.target === p) { e.preventDefault(); selected = p; activate(p); } }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); var n = panels[(i + 1) % panels.length]; selected = n; activate(n); n.focus(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); var q = panels[(i - 1 + panels.length) % panels.length]; selected = q; activate(q); q.focus(); }
    });
  });
  if (canHover) wrap.addEventListener('mouseleave', function () { if (!narrow.matches) activate(selected); });
  activate(panels[0]);
})();
