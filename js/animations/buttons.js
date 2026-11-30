/* Shared magnetic hover for every button, including controls created after load. */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var states = new WeakMap();
  var moving = new Set();
  var frame = null, lastTime = 0;
  function control(target) {
    var el = target.closest && target.closest('.btn, button, [data-magnetic]');
    return el && !el.disabled && el.getAttribute('aria-disabled') !== 'true' ? el : null;
  }
  function stateFor(el) {
    if (!states.has(el)) states.set(el, { el: el, x: 0, y: 0, targetX: 0, targetY: 0 });
    return states.get(el);
  }
  function animate(time) {
    var dt = lastTime ? Math.min((time - lastTime) / 16.67, 3) : 1;
    lastTime = time;
    var damping = 1 - Math.pow(0.88, dt);
    moving.forEach(function (state) {
      if (!state.el.isConnected) { moving.delete(state); return; }
      state.x += (state.targetX - state.x) * damping;
      state.y += (state.targetY - state.y) * damping;
      if (Math.abs(state.targetX - state.x) < 0.01 && Math.abs(state.targetY - state.y) < 0.01) {
        state.x = state.targetX;
        state.y = state.targetY;
        moving.delete(state);
      }
      state.el.style.setProperty('--magnet-x', state.x.toFixed(3) + 'px');
      state.el.style.setProperty('--magnet-y', state.y.toFixed(3) + 'px');
    });
    if (moving.size) frame = requestAnimationFrame(animate);
    else { frame = null; lastTime = 0; }
  }
  function start(state) {
    moving.add(state);
    if (frame === null) frame = requestAnimationFrame(animate);
  }
  document.addEventListener('pointermove', function (event) {
    var el = control(event.target);
    if (!el || event.pointerType === 'touch') return;
    var state = stateFor(el), rect = el.getBoundingClientRect();
    // Subtract our own offset, so following the cursor cannot create a feedback jerk.
    var x = (event.clientX - rect.left + state.x) / rect.width - 0.5;
    var y = (event.clientY - rect.top + state.y) / rect.height - 0.5;
    state.targetX = Math.max(-1, Math.min(1, x * 2)) * Math.min(8, rect.width * 0.04);
    state.targetY = Math.max(-1, Math.min(1, y * 2)) * Math.min(6, rect.height * 0.1);
    start(state);
  }, { passive: true });
  document.addEventListener('pointerout', function (event) {
    var el = control(event.target);
    if (!el || (event.relatedTarget && el.contains(event.relatedTarget))) return;
    var state = stateFor(el);
    state.targetX = 0;
    state.targetY = 0;
    start(state);
  });
})();
