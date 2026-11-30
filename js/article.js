/* Single article page: renders from ?slug=, sets title, TOC, progress bar, related posts */
(function () {
  var A = window.NL.articles, AU = window.NL.authors;
  var slug = new URLSearchParams(location.search).get('slug');
  var a = A.filter(function (x) { return x.slug === slug; })[0] || A[0];
  var au = AU[a.author];
  var $ = function (id) { return document.getElementById(id); };

  document.title = a.title + ' — Northline Journal';
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', a.excerpt);

  $('a-cat').textContent = a.cat;
  $('a-title').textContent = a.title;
  $('a-excerpt').textContent = a.excerpt;
  $('a-date').textContent = a.date;
  $('a-read').textContent = a.read + ' min read';
  $('a-author').textContent = au.name;
  $('a-author-img').src = au.img;
  $('a-cover').src = a.img;
  $('a-cover-wrap').classList.toggle('ph--duo', !!a.duo);

  var body = '', toc = '';
  a.sections.forEach(function (s, i) {
    var id = 's' + (i + 1);
    toc += '<a href="#' + id + '">' + s.h + '</a>';
    body += '<h2 id="' + id + '">' + s.h + '</h2>' + s.p.map(function (p) { return '<p>' + p + '</p>'; }).join('');
    if (i === 0) body += '<blockquote class="pull">' + a.pull + '</blockquote>';
  });
  body += '<div class="author-box"><img src="' + au.img + '" alt="' + au.name + '"><div><h3 class="h-4">' + au.name + '</h3><p>' + au.role + ' at Northline. This article is general information and not a substitute for individual medical advice.</p></div></div>';
  $('a-body').innerHTML = body;
  $('a-toc').innerHTML = '<h4>In this article</h4>' + toc;

  var related = A.filter(function (x) { return x.slug !== a.slug; }).slice(0, 3);
  $('related').innerHTML = related.map(window.NL.articleCard).join('');

  /* progress bar + toc highlight */
  var bar = $('progress');
  var links = $('a-toc').querySelectorAll('a');
  var heads = Array.prototype.slice.call($('a-body').querySelectorAll('h2'));
  var sec = $('a-section');
  function onScroll() {
    var r = sec.getBoundingClientRect();
    var total = r.height - window.innerHeight * 0.6;
    var p = Math.min(1, Math.max(0, (-r.top + window.innerHeight * 0.2) / total));
    bar.style.transform = 'scaleX(' + p + ')';
    var cur = 0;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < window.innerHeight * 0.4) cur = i; });
    links.forEach(function (l, i) { l.classList.toggle('is-on', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
