/* Highlight specialists matching the selected filter. */
(function () {
  var chips = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('.t-card[data-areas]');
  if (!chips.length || !cards.length) return;
  var status = document.getElementById('team-status');

  function apply(key) {
    var n = 0;
    cards.forEach(function (c) {
      var match = key === 'all' || c.getAttribute('data-areas').split(' ').indexOf(key) > -1;
      c.classList.toggle('is-dim', !match);
      c.classList.toggle('is-match', match && key !== 'all');
      if (match) n++;
    });
    chips.forEach(function (b) {
      var on = b.getAttribute('data-filter') === key;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (status) status.textContent = key === 'all' ? 'Showing all specialists.' : n + ' specialist' + (n === 1 ? '' : 's') + ' work with this area.';
  }
  chips.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); }); });
  apply('all');
})();
