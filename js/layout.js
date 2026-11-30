/* Shared header + footer, injected on every page so navigation stays in one place. */
(function () {
  var ICONS = {
    arrow: '<svg class="arr" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13M11 4l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5 11-11"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/></svg>',
    bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 12h16M7 21v-3M17 21v-3"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r=".6"/><circle cx="16.5" cy="13.5" r=".6"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .6 3.2 2.3 3.5 5.2"/></svg>',
    dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6v12M3 9v6M18 6v12M21 9v6M6 12h12"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
  };
  window.NL = window.NL || {};
  window.NL.icons = ICONS;

  var NAV = [
    ['about.html', 'Clinic', 'about'],
    ['directions.html', 'Programs', 'directions'],
    ['running.html', 'Return to running', 'running'],
    ['team.html', 'Team', 'team'],
    ['articles.html', 'Journal', 'articles'],
    ['contacts.html', 'Contacts', 'contacts']
  ];
  var page = document.body.getAttribute('data-page') || '';
  var activeKey = page === 'article' ? 'articles' : page;

  var mark =
    '<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="11" fill="#3a57f5"/><path d="M11 26V10l14 16V10" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var header =
    '<header class="site-header" id="site-header"><div class="wrap">' +
    '<a class="logo" href="index.html" aria-label="Northline Sports Rehab — home">' + mark + '<span>Northline<small>Sports Rehab</small></span></a>' +
    '<nav class="nav" id="primary-nav" aria-label="Primary">' +
    NAV.map(function (n) {
      return '<a class="nl" href="' + n[0] + '"' + (activeKey === n[2] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
    }).join('') +
    '<a class="btn nav-book" href="index.html#booking">Book first visit' + ICONS.arrow + '</a>' +
    '</nav>' +
    '<div class="header-cta"><a class="header-phone" href="tel:+12125550148">(212) 555-0148</a>' +
    '<a class="btn btn--sm" href="index.html#booking" data-magnetic>Book first visit' + ICONS.arrow + '</a>' +
    '<button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span></button></div>' +
    '</div></header>';

  var footerWord = 'Northline'.split('').map(function (letter) {
    return '<span class="footer-letter"><span>' + letter + '</span></span>';
  }).join('');
  var foundedYear = 2013;
  var currentYear = new Date().getFullYear();
  var copyrightYears = currentYear > foundedYear ? foundedYear + '–' + currentYear : String(foundedYear);
  var privacyLink = '<a href="privacy.html">Privacy policy</a>';
  var creditLink = '<a href="https://artempunin.vercel.app/" target="_blank" rel="noopener noreferrer">Created by Artem Punin</a>';
  var footerLinks = '<nav aria-label="Legal">' + privacyLink + '</nav>' + creditLink;
  var footer =
    '<footer class="site-footer"><div class="wrap">' +
    '<div class="footer-top">' +
    '<div class="footer-brand"><div class="footer-identity"><a class="logo" href="index.html">' + mark + '<span>Northline<small>Sports Rehab</small></span></a>' +
    '<p class="footer-lead">Back to the sport you love — one measured step at a time.</p></div></div>' +
    '<div class="footer-col footer-clinic"><h4>Clinic</h4><ul>' +
    '<li><a href="about.html">About Northline</a></li><li><a href="team.html">Our specialists</a></li><li><a href="articles.html">Journal</a></li><li><a href="contacts.html">Contacts &amp; directions</a></li></ul></div>' +
    '<div class="footer-col footer-programs"><h4>Programs</h4><ul>' +
    '<li><a href="directions.html#knee-hip">Knee &amp; hip</a></li><li><a href="directions.html#ankle-foot">Ankle &amp; foot</a></li><li><a href="directions.html#shoulder-elbow">Shoulder &amp; elbow</a></li><li><a href="directions.html#spine">Spine</a></li><li><a href="running.html">Return to running</a></li></ul></div>' +
    '<div class="footer-col footer-visit"><h4>Visit us</h4><address>218 Mercer Street, Floor 2<br>New York, NY 10012<br><a href="tel:+12125550148">(212) 555-0148</a><br><a href="mailto:care@northlinerehab.com">care@northlinerehab.com</a></address>' +
    '<p style="margin-top:14px">Mon–Fri 7:00–20:00<br>Sat 8:00–16:00 · Sun closed</p></div>' +
    '<div class="footer-cta"><a class="btn" href="index.html#booking">Book first visit' + ICONS.arrow + '</a></div>' +
    '</div>' +
    '<div class="footer-bottom"><span>© ' + copyrightYears + ' Northline Sports Rehabilitation.</span>' +
    footerLinks + '</div>' +
    '</div><div class="footer-word" aria-hidden="true">' + footerWord + '</div></footer>';

  var h = document.getElementById('layout-header');
  var f = document.getElementById('layout-footer');
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  /* Inline icons: <i data-icon="check"></i> */
  document.querySelectorAll('i[data-icon]').forEach(function (el) {
    var svg = ICONS[el.getAttribute('data-icon')];
    if (svg) el.outerHTML = svg;
  });
})();
