/* Accessible accordion for FAQ */
(function () {
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function (item, i) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    var id = 'faq-' + i;
    item.classList.remove('is-open');
    btn.setAttribute('aria-controls', id);
    btn.setAttribute('aria-expanded', 'false');
    panel.id = id;
    panel.setAttribute('role', 'region');
    btn.addEventListener('click', function () {
      var open = !item.classList.contains('is-open');
      items.forEach(function (o) { o.classList.remove('is-open'); o.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
})();
