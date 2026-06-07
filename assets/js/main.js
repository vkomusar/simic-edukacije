// ============================================================
//  Planet Učenja — minimalni JS
// ============================================================
(function () {
  'use strict';

  // ---- Hamburger izbornik ----
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // zatvori izbornik na klik linka (mobilno)
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Klijentska validacija kontakt forme ----
  var form = document.getElementById('kontaktForma');
  if (form) {
    form.addEventListener('submit', function (ev) {
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (el) {
        var valid = el.type === 'checkbox' ? el.checked : el.value.trim() !== '';
        el.style.borderColor = valid ? '' : '#e87a55';
        if (!valid) ok = false;
      });
      var email = form.querySelector('input[type=email]');
      if (email && email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
        email.style.borderColor = '#e87a55';
        ok = false;
      }
      if (!ok) {
        ev.preventDefault();
        var first = form.querySelector('[style*="rgb(232"]');
        if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
})();
