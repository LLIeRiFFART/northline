/* Scroll reveal: [data-reveal], [data-stagger] groups, .split headings, meters */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Split headings into masked words */
  function splitEl(el) {
    var i = 0;
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var s = document.createElement('span'); s.textContent = p; s.style.setProperty('--i', i++);
            w.appendChild(s); frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          walk(n);
        }
      });
    }
    el.setAttribute('aria-label', el.textContent.trim().replace(/\s+/g, ' '));
    walk(el);
    el.querySelectorAll('.w').forEach(function (w) { w.setAttribute('aria-hidden', 'true'); });
  }
  document.querySelectorAll('.split').forEach(splitEl);

  /* Stagger groups: children inherit data-reveal and incremental delay */
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    var step = parseInt(group.getAttribute('data-stagger'), 10) || 90;
    var kind = group.getAttribute('data-stagger-kind') || '';
    Array.prototype.slice.call(group.children).forEach(function (child, i) {
      if (!child.hasAttribute('data-reveal')) child.setAttribute('data-reveal', kind);
      child.style.setProperty('--d', i * step);
    });
  });

  var targets = document.querySelectorAll('[data-reveal], .split, .meter');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (t) { t.classList.add('is-in'); });
    return;
  }
  // A zero threshold also works for sections taller than the viewport.
  var sectionIO = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('section-visible');
      observer.unobserve(entry.target);
    });
  });
  document.querySelectorAll('main > .sec:not(.hero)').forEach(function (section) {
    if (section.getBoundingClientRect().top < window.innerHeight) {
      section.classList.add('section-reveal', 'section-visible');
    } else {
      section.classList.add('section-reveal');
      sectionIO.observe(section);
    }
  });

  // One trigger for the entire composition keeps its order even on narrow screens.
  var stage = document.querySelector('.hero-stage');
  if (stage) {
    var stageIO = new IntersectionObserver(function (entries) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      stage.querySelectorAll('[data-reveal="hero"]').forEach(markIn);
      stageIO.disconnect();
    }, { threshold: 0.15 });
    stageIO.observe(stage);
  }
  // Start the gallery's stagger together, before the lower photo reaches the viewport.
  var gallery = document.querySelector('.gallery[data-stagger]');
  if (gallery) {
    var galleryIO = new IntersectionObserver(function (entries) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      gallery.querySelectorAll('[data-reveal]').forEach(markIn);
      galleryIO.disconnect();
    });
    galleryIO.observe(gallery);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { markIn(en.target); io.unobserve(en.target); }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });

  /* After the reveal finishes, drop data-reveal so the element's own transitions (hover, tilt) take over */
  function markIn(el) {
    el.classList.add('is-in');
    if (el.hasAttribute('data-reveal')) {
      var d = parseFloat(el.style.getPropertyValue('--d')) || 0;
      setTimeout(function () { el.removeAttribute('data-reveal'); }, 1900 + d);
    }
  }
  function hasGroupTrigger(t) {
    return t.getAttribute('data-reveal') === 'hero' || (gallery && gallery.contains(t));
  }
  targets.forEach(function (t) { if (!hasGroupTrigger(t)) io.observe(t); });

  /* Safety net: anything already above the fold on load */
  window.addEventListener('load', function () {
    targets.forEach(function (t) {
      if (hasGroupTrigger(t)) return;
      var r = t.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0 && !t.classList.contains('is-in')) markIn(t);
    });
  });
})();
