/* First-visit steps: highlight the step crossing the middle of the viewport */
(function () {
  var steps = document.querySelectorAll('.step');
  if (!steps.length || !('IntersectionObserver' in window)) { steps.forEach(function (s) { s.classList.add('is-current'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { steps.forEach(function (s) { s.classList.remove('is-current'); }); e.target.classList.add('is-current'); } });
  }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 });
  steps.forEach(function (s) { io.observe(s); });
  steps[0].classList.add('is-current');
})();
