/* Hero: rotating activity word + live load-check card */
(function () {
  var rotor = document.querySelector('.rotor');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (rotor) {
    var track = rotor.querySelector('.rotor-track');
    var words = Array.prototype.slice.call(track.children);
    var loopWord = words[0].cloneNode(true);
    loopWord.setAttribute('aria-hidden', 'true');
    track.appendChild(loopWord);
    var idx = 0;
    var lineH = function () { return words[0].getBoundingClientRect().height; };
    var fit = function () { rotor.style.width = Math.ceil(words[idx % words.length].getBoundingClientRect().width + 2) + 'px'; };
    var go = function (i) {
      idx = i;
      track.style.transform = 'translateY(' + (-idx * lineH()) + 'px)';
      fit();
    };
    // The extra first word makes the last-to-first transition one step, not a rewind.
    track.addEventListener('transitionend', function (event) {
      if (event.propertyName !== 'transform' || idx !== words.length) return;
      track.style.transition = 'none';
      go(0);
      track.getBoundingClientRect();
      track.style.transition = '';
    });
    var title = rotor.closest('h1');
    var compact = window.matchMedia('(width < 768px)');
    var measuredWidth = 0;

    function fitTitle() {
      var available = title.clientWidth;
      if (!available) return;
      measuredWidth = available;

      // Fix the longest word in a hidden copy so the live width animation
      // cannot change the measurement during a resize.
      var sample = title.cloneNode(true);
      sample.removeAttribute('id');
      sample.removeAttribute('data-reveal');
      sample.classList.add('hero-title-measure');
      sample.setAttribute('aria-hidden', 'true');
      sample.style.cssText = 'position:absolute; visibility:hidden; margin:0; left:0; width:0; text-align:left; pointer-events:none;';
      var sampleRotor = sample.querySelector('.rotor');
      var prefix = sample.querySelector('.hero-prefix');
      var after = sample.querySelector('.hero-after');
      var outro = sample.querySelector('.hero-outro');
      var injury = sample.querySelector('.hero-injury');
      var box = function (element) { return element.getBoundingClientRect(); };
      var line = function (element) {
        var range = document.createRange();
        range.selectNodeContents(element);
        return range.getBoundingClientRect().width;
      };
      var target = available - (compact.matches ? 8 : 20);
      title.after(sample);
      var size = parseFloat(getComputedStyle(sample).fontSize);
      for (var pass = 0; pass < 4; pass++) {
        sample.style.fontSize = size + 'px';
        var longest = Math.max.apply(null, Array.from(sampleRotor.querySelectorAll('.rotor-track span'), function (word) {
          return box(word).width;
        }));
        sampleRotor.style.width = Math.ceil(longest + 2) + 'px';
        var required = compact.matches
          ? Math.max(box(sampleRotor).right - box(prefix).left, line(outro))
          : Math.max(line(prefix), box(after).right - box(sampleRotor).left, line(injury));
        if (!required || Math.abs(required - target) < 0.5) break;
        size *= target / required;
      }
      sample.remove();
      document.body.style.setProperty('--home-title', size.toFixed(2) + 'px');
      rotor.style.transition = 'none';
      go(idx);
      rotor.getBoundingClientRect();
      rotor.style.transition = '';
    }

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle); else fitTitle();
    compact.addEventListener('change', fitTitle);
    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        if (title.clientWidth !== measuredWidth) fitTitle();
      }).observe(title);
    } else {
      window.addEventListener('resize', fitTitle);
    }
    if (!reduce) setInterval(function () { go(idx + 1); }, 2400);
  }

  var compactSections = window.matchMedia('(width < 468px)');
  document.querySelectorAll('.meter[data-autoplay]').forEach(function (meter) {
    var inHero = Boolean(meter.closest('.hero'));
    var rows = Array.prototype.slice.call(meter.querySelectorAll('.row')).map(function (row, index) {
      var bar = row.querySelector('.bar i');
      var number = row.querySelector('b');
      var text = number.textContent;
      return { bar: bar, number: number, value: parseFloat(text), suffix: text.replace(/[\d.,]/g, ''), width: parseFloat(bar.style.getPropertyValue('--w')), delay: index * 40, duration: 1800 + index * 100 };
    });
    function paint(row, progress) {
      row.bar.style.width = (row.width * progress).toFixed(3) + '%';
      row.number.textContent = Math.round(row.value * progress) + row.suffix;
    }
    if (reduce || !('IntersectionObserver' in window) || (compactSections.matches && !inHero)) {
      rows.forEach(function (row) { paint(row, 1); });
      return;
    }
    var initialProgress = meter.closest('.hs-card') ? 0.22 : 0;
    rows.forEach(function (row) { paint(row, initialProgress); });
    meter.dataset.animation = 'waiting';
    var observer = new IntersectionObserver(function (entries) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      observer.disconnect();
      if (compactSections.matches && !inHero) {
        rows.forEach(function (row) { paint(row, 1); });
        meter.dataset.animation = 'complete';
        return;
      }
      var card = meter.closest('.hs-card, .b-card');
      var delay = card ? parseFloat(getComputedStyle(card).getPropertyValue('--d')) || 0 : 0;
      // Start just before the card fades in, so it appears with metrics already moving.
      setTimeout(function () {
        meter.dataset.animation = 'running';
        var start = performance.now();
        function frame(time) {
          var complete = true;
          rows.forEach(function (row) {
            var progress = Math.min(1, Math.max(0, (time - start - row.delay) / row.duration));
            var eased = 1 - Math.pow(1 - progress, 3);
            paint(row, initialProgress + (1 - initialProgress) * eased);
            if (progress < 1) complete = false;
          });
          if (!complete) requestAnimationFrame(frame);
          else meter.dataset.animation = 'complete';
        }
        requestAnimationFrame(frame);
      }, Math.max(0, delay - 120));
    }, { threshold: 0.3 });
    observer.observe(meter);
  });
})();
