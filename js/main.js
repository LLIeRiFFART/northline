/* Core behaviour: fixed dark header, mobile menu, page transitions, cursor glow */
(function () {
  var header = document.getElementById('site-header');
  var toggle = document.getElementById('nav-toggle');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var navigation = performance.getEntriesByType('navigation')[0];
  var navigationType = navigation ? navigation.type : 'navigate';
  if ('scrollRestoration' in history) history.scrollRestoration = 'auto';

  /* ---- Mobile menu ---- */
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    updateHeader();
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  var desktop = window.matchMedia('(width >= 1140px)');
  desktop.addEventListener('change', function (event) {
    if (event.matches && document.body.classList.contains('menu-open')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---- Header: one theme, regardless of the section underneath ---- */
  function updateHeader() {
    if (!header) return;
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
  }
  updateHeader();
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(function () { updateHeader(); ticking = false; }); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', updateHeader);
  window.addEventListener('load', updateHeader);

  /* ---- Page transitions (fade out before navigating to another page) ---- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|https?:)/.test(href)) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return; // same-page anchor
    if (reduce) return;
    e.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(function () { location.href = a.href; }, 220);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('is-leaving'); });

  /* ---- Cursor glow on dark sections / footer (fine pointers only) ---- */
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.sec.dark:not([data-static-glow]), [data-cursor-glow], .site-footer');
      if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---- Highlight today's opening hours ---- */
  var today = String(new Date().getDay());
  document.querySelectorAll('.hours tr[data-d]').forEach(function (tr) {
    if (tr.getAttribute('data-d').split(',').indexOf(today) > -1) tr.classList.add('today');
  });

  /* Fresh anchor navigation keeps working, but reload must preserve the reading position. */
  window.addEventListener('load', function () {
    var ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(function () {
      // Let the browser restore this history entry, rather than re-following its old hash.
      if (navigationType === 'reload' || navigationType === 'back_forward' || !location.hash) return;
      var id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
      var target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'instant' });
    });
  });
})();
