// The form on /societiq/join/: checks the fields, then sends them to the Societiq API.
(function () {
  var form = document.getElementById('join-form');
  if (!form) return;
  var api = form.dataset.api;
  if (location.hostname === 'localhost') api = api.replace(/^https:\/\/[^/]+/, 'http://localhost:8080');
  var button = form.querySelector('button[type="submit"]');
  var formError = document.getElementById('join-error');
  var fields = Array.prototype.slice.call(form.querySelectorAll('input, select'));

  var MESSAGES = {
    societyName: 'Enter the name of the society.',
    city: 'Enter the city or town.',
    flatCount: 'Enter the number of flats, from 1 to 20,000.',
    contactName: 'Enter your name.',
    contactRole: 'Choose your role.',
    contactEmail: 'Enter an email address, for example name@example.com.',
    contactPhone: 'Enter a 10-digit mobile number.'
  };

  var isValid = function (field) {
    var value = field.value.trim();
    if (!value || !field.validity.valid) return false;
    if (field.name === 'contactEmail') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (field.name === 'contactPhone') return /^(\+?91)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ''));
    return true;
  };
  var show = function (field, wrong) {
    var error = document.getElementById(field.name + '-error');
    error.textContent = wrong ? MESSAGES[field.name] : '';
    error.hidden = !wrong;
    if (wrong) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  };
  var showFormError = function (text) {
    formError.textContent = text;
    formError.hidden = !text;
  };

  fields.forEach(function (field) {
    field.addEventListener('change', function () {
      if (field.hasAttribute('aria-invalid')) show(field, !isValid(field));
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    showFormError('');
    var wrong = fields.filter(function (field) {
      show(field, !isValid(field));
      return !isValid(field);
    });
    if (wrong.length) {
      wrong[0].focus();
      return;
    }
    var body = {};
    fields.forEach(function (field) {
      body[field.name] = field.value.trim();
    });
    body.flatCount = Number(body.flatCount);
    body.contactPhone = body.contactPhone.replace(/[\s-]/g, '').replace(/^\+?91(?=\d{10}$)/, '');
    button.disabled = true;
    button.textContent = 'Sending…';
    fetch(api, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
      .then(function (res) {
        if (res.ok) {
          var done = document.getElementById('join-done');
          form.hidden = true;
          done.hidden = false;
          done.focus();
          return;
        }
        if (res.status === 429) {
          showFormError('Too many forms were sent from your network. Try again in an hour, or email info@himalitech.in.');
          return;
        }
        return res.json().then(function (problem) {
          var named = (problem.fields || []).map(function (f) { return form.elements[f.field]; }).filter(Boolean);
          named.forEach(function (field) { show(field, true); });
          if (named.length) named[0].focus();
          else throw new Error('refused');
        });
      })
      .catch(function () {
        showFormError('We could not send your details. Try again, or email info@himalitech.in.');
      })
      .then(function () {
        button.disabled = false;
        button.textContent = 'Send';
      });
  });
})();
