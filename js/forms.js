/* Demo contact form + newsletter form with client-side validation */
(function () {
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var cf = document.getElementById('contact-form');
  if (cf) {
    var ok = document.getElementById('contact-ok');
    var fields = {
      cname: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name.'; },
      cemail: function (v) { return emailRe.test(v.trim()) ? '' : 'Enter a valid email address.'; },
      csubject: function (v) { return v ? '' : 'Choose a topic.'; },
      cmessage: function (v) { return v.trim().length >= 10 ? '' : 'Please write at least 10 characters.'; }
    };
    var run = function (name) {
      var el = cf.elements[name], f = el.closest('.field'), m = fields[name](el.value);
      f.classList.toggle('has-error', !!m); f.querySelector('.err').textContent = m;
      el.setAttribute('aria-invalid', m ? 'true' : 'false');
      return !m;
    };
    Object.keys(fields).forEach(function (n) {
      cf.elements[n].addEventListener('blur', function () { run(n); });
      cf.elements[n].addEventListener('input', function () { if (cf.elements[n].closest('.field').classList.contains('has-error')) run(n); });
    });
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true, first = null;
      Object.keys(fields).forEach(function (n) { if (!run(n)) { valid = false; first = first || cf.elements[n]; } });
      if (!valid) { first.focus(); return; }
      var name = cf.elements.cname.value.trim().split(/\s+/)[0];
      cf.reset();
      ok.textContent = 'Thank you, ' + name + '. Your message is on its way to our care team — we reply within one business day. (Demo: nothing was sent.)';
      ok.classList.add('is-shown');
    });
  }

  var nf = document.getElementById('news-form');
  if (nf) {
    var msg = nf.querySelector('.msg');
    nf.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = nf.elements.email.value.trim();
      if (!emailRe.test(v)) { msg.textContent = 'Please enter a valid email address.'; msg.classList.add('is-error'); nf.elements.email.focus(); return; }
      msg.classList.remove('is-error'); msg.textContent = 'You are on the list — the next issue lands in your inbox. (Demo)'; nf.reset();
    });
  }
})();
