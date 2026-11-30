/* Two-week demo calendar. Only occupied time ranges are stored, never contact details. */
(function () {
  var form = document.getElementById('book-form');
  if (!form) return;
  var strip = document.getElementById('date-strip');
  var slotsEl = document.getElementById('slots');
  var note = document.getElementById('slot-note');
  var card = document.getElementById('book-card');
  var confirmEl = document.getElementById('confirm');
  var submitBtn = document.getElementById('book-submit');
  var serviceEl = form.elements.service;
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var KEY = 'northline_demo_bookings';
  var SERVICES = {
    initial: { name: 'Initial consultation', duration: 60, price: 145, note: 'In person · one specialist' },
    running: { name: 'Running readiness assessment', duration: 75, price: 210, note: 'In person · gait analysis and readiness testing' },
    followup: { name: 'Follow-up visit', duration: 45, price: 110, note: 'In person · for existing patients' },
    video: { name: 'Video check-in', duration: 30, price: 75, note: 'Video appointment · for existing patients' }
  };
  var AREAS = { knee: 'Knee & hip', foot: 'Ankle & foot', shoulder: 'Shoulder & elbow', spine: 'Spine', running: 'Return to running' };
  var state = { date: null, hour: null, submitting: false };
  var lastBooking = null;
  var sum = {
    date: document.getElementById('sum-date'), time: document.getElementById('sum-time'),
    area: document.getElementById('sum-area'), name: document.getElementById('sum-name')
  };

  function service() { return SERVICES[serviceEl.value] || SERVICES.initial; }
  function clinicNow() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date());
    var values = {};
    parts.forEach(function (p) { if (p.type !== 'literal') values[p.type] = Number(p.value); });
    return { date: new Date(values.year, values.month - 1, values.day), minute: values.hour * 60 + values.minute };
  }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return Math.abs(h); }
  function fmtTime(minutes) {
    var h = Math.floor(minutes / 60), m = minutes % 60;
    return (h % 12 || 12) + ':' + String(m).padStart(2, '0') + (h >= 12 ? ' PM' : ' AM');
  }
  function timeRange(hour, duration) { return fmtTime(hour * 60) + ' – ' + fmtTime(hour * 60 + duration); }
  function longDate(d) { return DOWL[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function booked() {
    try { var list = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(list) ? list : []; }
    catch (e) { return []; }
  }
  function saveBooked(booking) {
    try {
      var list = booked();
      list.push({ date: iso(booking.date), start: booking.hour * 60, duration: booking.duration });
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) { /* The demo still works when browser storage is unavailable. */ }
  }
  function overlaps(d, hour, duration) {
    var day = iso(d), start = hour * 60;
    return booked().some(function (entry) {
      // Keep reservations made by the previous demo calendar compatible.
      if (typeof entry === 'string') {
        var old = entry.split('|');
        entry = { date: old[0], start: Number(old[1]) * 60, duration: 60 };
      }
      return entry && entry.date === day && Number.isFinite(entry.start) && Number.isFinite(entry.duration) &&
        start < entry.start + entry.duration && start + duration > entry.start;
    });
  }
  function hoursFor(d, appointment) {
    var out = [], start = d.getDay() === 6 ? 8 : 7, close = d.getDay() === 6 ? 16 : 20;
    if (d.getDay() === 0) return out;
    for (var h = start; h * 60 + appointment.duration <= close * 60; h++) out.push(h);
    return out;
  }
  function isOpen(d, hour, appointment) {
    var now = clinicNow();
    if (iso(d) < iso(now.date) || (iso(d) === iso(now.date) && hour * 60 <= now.minute + 60)) return false;
    if (hoursFor(d, appointment).indexOf(hour) < 0 || overlaps(d, hour, appointment.duration)) return false;
    return hash(iso(d) + ':' + hour) % 100 >= 46;
  }
  function openCount(d) { return hoursFor(d, service()).filter(function (h) { return isOpen(d, h, service()); }).length; }

  // Show this week and next week, Monday through Sunday, including unavailable days.
  var base = clinicNow().date;
  var monday = new Date(base);
  monday.setDate(base.getDate() - (base.getDay() + 6) % 7);
  var days = [];
  for (var i = 0; i < 14; i++) { var day = new Date(monday); day.setDate(monday.getDate() + i); days.push(day); }
  var lastDay = days[13], differentYears = monday.getFullYear() !== lastDay.getFullYear();
  document.getElementById('calendar-range').textContent = MONL[monday.getMonth()] + ' ' + monday.getDate() +
    (differentYears ? ', ' + monday.getFullYear() : '') + ' – ' + MONL[lastDay.getMonth()] + ' ' + lastDay.getDate() + ', ' + lastDay.getFullYear();

  function renderDates(focusDay) {
    strip.innerHTML = '';
    var firstOpen = false;
    days.forEach(function (d) {
      var n = openCount(d), on = !!(state.date && iso(state.date) === iso(d));
      var past = iso(d) < iso(clinicNow().date);
      var status = past ? 'Past' : d.getDay() === 0 ? 'Closed' : n ? n + ' open' : 'Full';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'date-btn' + (!n ? ' is-full' : '') + (on ? ' is-on' : '');
      b.disabled = !n;
      b.dataset.date = iso(d);
      if (iso(d) === iso(clinicNow().date)) b.setAttribute('aria-current', 'date');
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', longDate(d) + ', ' + status);
      b.tabIndex = on || (!state.date && n && !firstOpen) ? 0 : -1;
      if (n) firstOpen = true;
      b.innerHTML = '<span class="dd">' + d.getDate() + '</span><span class="mm">' + MON[d.getMonth()] + '</span><span class="av">' + status + '</span>';
      b.addEventListener('click', function () {
        if (state.submitting) return;
        state.date = d; state.hour = null;
        renderDates(iso(d)); renderSlots(); updateSummary();
      });
      strip.appendChild(b);
    });
    if (focusDay) {
      var focused = strip.querySelector('[data-date="' + focusDay + '"]');
      if (focused) focused.focus({ preventScroll: true });
    }
  }
  strip.addEventListener('keydown', function (e) {
    var delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!delta) return;
    e.preventDefault();
    var buttons = Array.prototype.slice.call(strip.querySelectorAll('button'));
    var next = buttons.indexOf(e.target) + delta;
    while (next >= 0 && next < buttons.length && buttons[next].disabled) next += delta > 0 ? 1 : -1;
    if (buttons[next]) buttons[next].focus();
  });
  function renderSlots() {
    slotsEl.innerHTML = '';
    note.style.color = '';
    if (!state.date) { note.textContent = 'Choose a date to see available times.'; return; }
    var appointment = service(), hrs = hoursFor(state.date, appointment);
    hrs.forEach(function (h) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'slot' + (state.hour === h ? ' is-on' : '');
      b.textContent = fmtTime(h * 60); b.disabled = !isOpen(state.date, h, appointment);
      b.setAttribute('aria-pressed', String(state.hour === h));
      b.addEventListener('click', function () {
        if (state.submitting) return;
        state.hour = h; renderSlots(); updateSummary();
        var selected = slotsEl.querySelector('.is-on');
        if (selected) selected.focus({ preventScroll: true });
      });
      slotsEl.appendChild(b);
    });
    note.textContent = state.hour !== null ? timeRange(state.hour, appointment.duration) + ' · New York time' :
      openCount(state.date) + ' of ' + hrs.length + ' times open · ' + appointment.duration + '-minute visit';
  }
  function setDD(el, text, empty) { el.textContent = text || empty; el.classList.toggle('empty', !text); }
  function updateSummary() {
    var appointment = service();
    setDD(sum.date, state.date ? longDate(state.date) : '', 'Not selected');
    setDD(sum.time, state.hour !== null ? timeRange(state.hour, appointment.duration) + ' ET' : '', 'Not selected');
    setDD(sum.area, form.elements.area.value, 'Not selected');
    setDD(sum.name, form.elements.fullname.value.trim(), '—');
    document.getElementById('sum-service').textContent = appointment.name + ' · ' + appointment.duration + ' min';
    document.getElementById('sum-price').textContent = '$' + appointment.price;
    document.getElementById('service-note').textContent = appointment.note;
    document.querySelector('.summary .demo').textContent = serviceEl.value === 'video' ?
      'Demo video visit. No payment is collected online.' : 'Pay at the clinic. Free rescheduling up to 24 hours before your visit.';
  }
  function selectService(key, writeURL) {
    serviceEl.value = Object.prototype.hasOwnProperty.call(SERVICES, key) ? key : 'initial';
    if (serviceEl.value === 'running') {
      if (!form.elements.area.value) form.elements.area.value = 'Return to running';
      if (!form.elements.activity.value) form.elements.activity.value = 'Running';
    }
    if (state.date && !openCount(state.date)) { state.date = null; state.hour = null; }
    if (state.hour !== null && !isOpen(state.date, state.hour, service())) state.hour = null;
    if (writeURL) {
      try { var url = new URL(location.href); url.searchParams.set('service', serviceEl.value); history.replaceState(history.state, '', url.href); }
      catch (e) { /* Opening by file:// must remain supported. */ }
    }
    renderDates(); renderSlots(); updateSummary();
  }
  serviceEl.addEventListener('change', function () { selectService(serviceEl.value, true); });
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('[data-book-service]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || state.submitting) return;
    selectService(link.getAttribute('data-book-service'), true);
  });

  var rules = {
    fullname: function (v) { v = v.trim(); if (!v) return 'Please enter your full name.'; return v.length < 2 || !/\p{L}/u.test(v) || /\d/.test(v) ? 'Use letters only, at least 2 characters.' : ''; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email, e.g. name@example.com.'; },
    phone: function (v) { var n = v.replace(/\D/g, '').length; return n >= 10 && n <= 15 ? '' : 'Phone should have 10–15 digits.'; },
    area: function (v) { return v ? '' : 'Select the area that bothers you most.'; },
    activity: function (v) { return v ? '' : 'Tell us which activity you want to return to.'; },
    consent: function () { return form.elements.consent.checked ? '' : 'Please agree so we can contact you about this request.'; }
  };
  function setError(name, msg) {
    var field = form.querySelector('[data-field="' + name + '"]');
    field.classList.toggle('has-error', !!msg); field.querySelector('.err').textContent = msg;
    form.elements[name].setAttribute('aria-invalid', String(!!msg));
  }
  function check(name) { var msg = rules[name](form.elements[name].value); setError(name, msg); return !msg; }
  Object.keys(rules).forEach(function (name) {
    var el = form.elements[name];
    el.addEventListener('blur', function () { if (name !== 'consent') check(name); });
    el.addEventListener('input', function () { if (el.closest('.field').classList.contains('has-error')) check(name); updateSummary(); });
    el.addEventListener('change', function () { if (name === 'consent' || el.tagName === 'SELECT') check(name); updateSummary(); });
  });
  form.elements.phone.addEventListener('input', function () {
    var phone = form.elements.phone, d = phone.value.replace(/\D/g, '');
    if (d.length === 11 && d[0] === '1') d = d.slice(1);
    if (d.length <= 10 && phone.value.charAt(0) !== '+') {
      phone.value = d.length > 6 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : d.length > 3 ? '(' + d.slice(0, 3) + ') ' + d.slice(3) : d;
    }
  });
  function slotError(msg) { note.textContent = msg; note.style.color = '#ff9db3'; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (state.submitting) return;
    var ok = true, first = null;
    if (!state.date || state.hour === null || !isOpen(state.date, state.hour, service())) {
      ok = false; slotError('Please choose an available date and time.'); first = strip;
    }
    Object.keys(rules).forEach(function (name) { if (!check(name)) { ok = false; first = first || form.elements[name]; } });
    if (!ok) {
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (first !== strip) first.focus({ preventScroll: true });
      return;
    }
    var appointment = service();
    var booking = {
      date: new Date(state.date), hour: state.hour, duration: appointment.duration, price: appointment.price,
      service: appointment.name, type: serviceEl.value, fullname: form.elements.fullname.value.trim(),
      email: form.elements.email.value.trim(), area: form.elements.area.value
    };
    state.submitting = true;
    var enabled = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea, button')).filter(function (el) { return !el.disabled; });
    enabled.forEach(function (el) { el.disabled = true; });
    submitBtn.classList.add('is-loading'); submitBtn.setAttribute('aria-busy', 'true');
    setTimeout(function () {
      enabled.forEach(function (el) { el.disabled = false; });
      state.submitting = false; submitBtn.classList.remove('is-loading'); submitBtn.removeAttribute('aria-busy');
      if (!isOpen(booking.date, booking.hour, appointment)) { renderDates(); renderSlots(); slotError('That time is no longer available. Please choose another.'); return; }
      saveBooked(booking); showConfirm(booking);
    }, 700);
  });
  function showConfirm(booking) {
    booking.ref = 'NL-' + (10000 + Math.floor(Math.random() * 89999));
    lastBooking = booking;
    document.getElementById('c-name').textContent = booking.fullname.split(/\s+/)[0];
    document.getElementById('c-ref').textContent = 'Reference ' + booking.ref;
    document.getElementById('c-date').textContent = longDate(booking.date);
    document.getElementById('c-time').textContent = timeRange(booking.hour, booking.duration) + ' ET';
    document.getElementById('c-area').textContent = booking.area;
    document.getElementById('c-email').textContent = booking.email;
    document.getElementById('c-service').textContent = booking.service + ' · ' + booking.duration + ' min';
    document.getElementById('c-price').textContent = '$' + booking.price;
    confirmEl.querySelector('.next li:last-child span').textContent = booking.type === 'video' ?
      'Demo video visit — no meeting link is sent. Choose a quiet space for a real consultation.' :
      '218 Mercer Street, Floor 2 — please arrive 10 minutes early.';
    card.classList.add('is-done'); confirmEl.classList.add('is-shown');
    confirmEl.setAttribute('tabindex', '-1'); confirmEl.focus({ preventScroll: true });
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('summary-box').style.display = 'none';
  }
  document.getElementById('book-again').addEventListener('click', function () {
    var key = serviceEl.value;
    form.reset(); Object.keys(rules).forEach(function (name) { setError(name, ''); });
    state.date = null; state.hour = null;
    card.classList.remove('is-done'); confirmEl.classList.remove('is-shown');
    document.getElementById('summary-box').style.display = '';
    selectService(key, false);
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.getElementById('book-ics').addEventListener('click', function () {
    if (!lastBooking) return;
    function stamp(d, minutes) {
      return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + 'T' +
        String(Math.floor(minutes / 60)).padStart(2, '0') + String(minutes % 60).padStart(2, '0') + '00';
    }
    var b = lastBooking;
    var locationText = b.type === 'video' ? 'Video consultation (demo)' : '218 Mercer Street\\, Floor 2\\, New York\\, NY 10012';
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Northline Sports Rehab//Demo//EN', 'BEGIN:VEVENT',
      'UID:' + b.ref + '@northlinerehab.demo', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''),
      'DTSTART;TZID=America/New_York:' + stamp(b.date, b.hour * 60),
      'DTEND;TZID=America/New_York:' + stamp(b.date, b.hour * 60 + b.duration),
      'SUMMARY:' + b.service + ' — Northline Sports Rehab', 'LOCATION:' + locationText,
      'DESCRIPTION:Portfolio demo ' + b.ref + '. No appointment was sent to a clinic.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    var a = document.createElement('a'); a.href = url; a.download = 'northline-visit.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  var params = new URLSearchParams(location.search);
  if (Object.prototype.hasOwnProperty.call(AREAS, params.get('area'))) form.elements.area.value = AREAS[params.get('area')];
  selectService(params.get('service'), false);
})();
