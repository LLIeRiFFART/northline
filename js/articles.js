/* Journal listing: featured post, filterable grid, and "related" lists */
(function () {
  var A = window.NL.articles, AU = window.NL.authors;
  function card(a) {
    var au = AU[a.author];
    return '<a class="art-card" href="article.html?slug=' + a.slug + '" data-cat="' + a.cat + '">' +
      '<div class="ph' + (a.duo ? ' ph--duo' : '') + '"><img src="' + a.img + '" alt="" loading="lazy"></div>' +
      '<div class="art-meta"><span class="cat">' + a.cat + '</span><span>' + a.read + ' min read</span></div>' +
      '<h3>' + a.title + '</h3><p>' + a.excerpt + '</p>' +
      '<div class="art-meta"><span>' + au.name + '</span><span>·</span><span>' + a.date + '</span></div></a>';
  }
  window.NL.articleCard = card;

  var feat = document.getElementById('featured');
  if (feat) {
    var f = A[0], au = AU[f.author];
    feat.innerHTML = '<a class="feature-art" href="article.html?slug=' + f.slug + '">' +
      '<div class="ph ph--duo" data-reveal><img src="' + f.img + '" alt="Runner’s feet on a treadmill during a gait assessment"></div>' +
      '<div data-reveal><div class="art-meta"><span class="cat">Featured · ' + f.cat + '</span><span>' + f.read + ' min read</span></div>' +
      '<h2 class="h-2">' + f.title + '</h2><p class="lead">' + f.excerpt + '</p>' +
      '<p class="art-meta feature-byline"><span>' + au.name + '</span><span>·</span><span>' + f.date + '</span></p>' +
      '<span class="link-arrow">Read article</span></div></a>';
  }

  var grid = document.getElementById('art-grid');
  if (grid) {
    var cats = ['All'];
    A.slice(1).forEach(function (a) { if (cats.indexOf(a.cat) < 0) cats.push(a.cat); });
    var bar = document.getElementById('art-filter');
    function render(cat, animate) {
      var list = A.slice(1).filter(function (a) { return cat === 'All' || a.cat === cat; });
      grid.innerHTML = list.map(card).join('');
      if (animate) grid.querySelectorAll('.art-card').forEach(function (c, i) { c.style.animation = 'stage-in .7s ' + (i * 70) + 'ms var(--ease-out) both'; });
      if (bar) bar.querySelectorAll('button').forEach(function (b) { var on = b.textContent === cat; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    }
    if (bar) {
      bar.innerHTML = cats.map(function (c) { return '<button class="chip" type="button" aria-pressed="false">' + c + '</button>'; }).join('');
      bar.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { render(b.textContent, true); }); });
    }
    render('All', !window.matchMedia('(width < 468px)').matches);
  }
})();
