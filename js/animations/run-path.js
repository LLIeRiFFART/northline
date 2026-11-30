/* Return-to-running path: stage switching, progress line and image crossfade */
(function () {
  var root = document.getElementById('run-path');
  if (!root) return;
  var nodes = Array.prototype.slice.call(root.querySelectorAll('.run-node'));
  var stages = Array.prototype.slice.call(root.querySelectorAll('.stage'));
  var imgs = Array.prototype.slice.call(root.querySelectorAll('.run-media img'));
  var tabs = root.querySelector('.run-nodes');
  var badgeB = root.querySelector('.run-badge b');
  var badgeS = root.querySelector('.run-badge span');
  var cur = 0;

  function set(i) {
    cur = (i + nodes.length) % nodes.length;
    nodes.forEach(function (n, k) {
      n.classList.toggle('is-active', k === cur);
      n.classList.toggle('is-done', k < cur);
      n.setAttribute('aria-selected', String(k === cur));
      n.tabIndex = k === cur ? 0 : -1;
    });
    stages.forEach(function (s, k) { s.classList.toggle('is-active', k === cur); });
    imgs.forEach(function (im, k) {
      im.classList.toggle('is-active', k === cur);
      im.setAttribute('aria-hidden', String(k !== cur));
    });
    tabs.style.setProperty('--p', (cur / (nodes.length - 1) * 100) + '%');
    var d = stages[cur].dataset;
    if (badgeB) badgeB.textContent = d.metric || '';
    if (badgeS) badgeS.textContent = d.caption || '';
  }
  nodes.forEach(function (n, i) { n.addEventListener('click', function () { set(i); }); });
  tabs.addEventListener('keydown', function (event) {
    var target = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: nodes.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    set(target);
    nodes[cur].focus();
  });
  set(0);
})();
