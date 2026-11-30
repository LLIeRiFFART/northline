/* Count-up numbers: <b data-count="4800" data-suffix="+"> */
(function () {
  var els = document.querySelectorAll('[data-count]');
  if (!els.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var compact = window.matchMedia('(width < 468px)');

  function animateCounter(el) {
    return !compact.matches || el.closest('.hero');
  }

  function fmt(el, v) {
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var s = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
    return (el.getAttribute('data-prefix') || '') + s + (el.getAttribute('data-suffix') || '');
  }
  function run(el) {
    var end = parseFloat(el.getAttribute('data-count'));
    var dur = Math.max(1, parseInt(el.getAttribute('data-count-duration'), 10) || 1800);
    var t0 = performance.now();
    el.dataset.countState = 'running';
    function frame(t) {
      var p = Math.min(Math.max((t - t0) / dur, 0), 1);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(el, end * e);
      if (p < 1) requestAnimationFrame(frame);
      else complete(el);
    }
    requestAnimationFrame(frame);
  }
  function complete(el) {
    el.textContent = fmt(el, parseFloat(el.getAttribute('data-count')));
    el.dataset.countState = 'complete';
    var group = el.closest('[data-counter-group]');
    if (group) group.classList.add('is-count-complete');
  }
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(complete); return; }
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return;
      if (animateCounter(x.target)) run(x.target); else complete(x.target);
      io.unobserve(x.target);
    });
  }, { threshold: 0.5 });
  els.forEach(function (el) {
    if (!animateCounter(el)) { complete(el); return; }
    el.textContent = fmt(el, 0);
    el.dataset.countState = 'waiting';
    io.observe(el);
  });
})();
