/* Pointer interactions: 3D tilt cards, magnetic buttons, hero layered parallax.
   Only enabled for fine pointers (mouse / trackpad) and when motion is allowed. */
(function () {
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduce) return;

  /* 3D tilt */
  document.querySelectorAll('[data-tilt]').forEach(function (el) {
    var max = parseFloat(el.getAttribute('data-tilt')) || 6;
    el.addEventListener('pointerenter', function () { el.classList.add('is-tilting'); });
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', (x * max * 2).toFixed(2) + 'deg');
      el.style.setProperty('--rx', (-y * max * 2).toFixed(2) + 'deg');
    });
    el.addEventListener('pointerleave', function () {
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
    });
  });

  /* Only the two floating labels follow the pointer; photos remain stationary.
     Different directions, ranges and damping keep the labels independent. */
  var stage = document.querySelector('.hero-stage');
  if (stage) {
    var hero = stage.closest('.hero') || stage;
    var floats = [
      { el: stage.querySelector('.hs-card'), rangeX: 16, rangeY: 10, angle: 1.2, damping: 0.075, x: 0, y: 0 },
      { el: stage.querySelector('.hs-tag'), rangeX: -10, rangeY: -18, angle: -2, damping: 0.045, x: 0, y: 0 }
    ].filter(function (item) { return !!item.el; });
    var targetX = 0, targetY = 0, frame = null, lastTime = 0;
    function animate(time) {
      var dt = lastTime ? Math.min((time - lastTime) / 16.67, 3) : 1;
      lastTime = time;
      var moving = false;
      floats.forEach(function (item) {
        var damping = 1 - Math.pow(1 - item.damping, dt);
        item.x += (targetX * item.rangeX - item.x) * damping;
        item.y += (targetY * item.rangeY - item.y) * damping;
        item.el.style.setProperty('--float-x', item.x.toFixed(3) + 'px');
        item.el.style.setProperty('--float-y', item.y.toFixed(3) + 'px');
        item.el.style.setProperty('--float-angle', (item.x / item.rangeX * item.angle).toFixed(3) + 'deg');
        if (Math.abs(targetX * item.rangeX - item.x) > 0.01 || Math.abs(targetY * item.rangeY - item.y) > 0.01) moving = true;
      });
      if (moving) frame = requestAnimationFrame(animate);
      else { frame = null; lastTime = 0; }
    }
    function start() { if (frame === null) frame = requestAnimationFrame(animate); }
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      targetX = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
      targetY = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
      start();
    });
    hero.addEventListener('pointerleave', function () { targetX = 0; targetY = 0; start(); });
  }
})();
