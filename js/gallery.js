(function () {
  var viewer = document.querySelector('.gallery-viewer');
  if (!viewer || !viewer.showModal) return;

  var photos = Array.from(document.querySelectorAll('.gallery > figure'));
  var image = viewer.querySelector('img');
  var caption = viewer.querySelector('.gallery-position');
  var close = viewer.querySelector('.gallery-close');
  var active = 0;
  var opener;

  function show(index) {
    active = (index + photos.length) % photos.length;
    var photo = photos[active];
    var source = photo.querySelector('img');
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    caption.textContent = photo.querySelector('figcaption').textContent + ' · ' + (active + 1) + ' / ' + photos.length;
  }

  photos.forEach(function (photo, index) {
    var trigger = photo.querySelector('.gallery-open');
    trigger.addEventListener('click', function () {
      opener = trigger;
      show(index);
      viewer.showModal();
    });
    trigger.hidden = false;
  });

  viewer.querySelectorAll('[data-gallery-step]').forEach(function (button) {
    button.addEventListener('click', function () {
      show(active + Number(button.dataset.galleryStep));
    });
  });
  close.addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('close', function () { opener.focus({ preventScroll: true }); });
  viewer.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });

  var touch;
  image.addEventListener('touchstart', function (event) { touch = event.changedTouches[0]; }, { passive: true });
  image.addEventListener('touchend', function (event) {
    if (!touch) return;
    var end = event.changedTouches[0];
    var distance = end.clientX - touch.clientX;
    var vertical = end.clientY - touch.clientY;
    touch = null;
    if (Math.abs(distance) > 45 && Math.abs(distance) > Math.abs(vertical)) {
      show(active + (distance < 0 ? 1 : -1));
    }
  }, { passive: true });
})();
