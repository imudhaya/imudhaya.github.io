// ============================================
// LK INFORMATICS — Shared interactions
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.classList.toggle('open');
    });
  }

  // Crosshair CAD-viewport interaction in hero
  var panel = document.querySelector('.crosshair-panel');
  if (panel) {
    var h = panel.querySelector('.crosshair-h');
    var v = panel.querySelector('.crosshair-v');
    var coords = panel.querySelector('.crosshair-coords');

    function moveCrosshair(x, y) {
      var rect = panel.getBoundingClientRect();
      var relX = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
      var relY = Math.max(0, Math.min(1, (y - rect.top) / rect.height));
      if (h) h.style.top = (relY * 100) + '%';
      if (v) v.style.left = (relX * 100) + '%';
      if (coords) {
        coords.style.top = (relY * 100) + '%';
        coords.style.left = (relX * 100) + '%';
        var mmX = Math.round(relX * 240);
        var mmY = Math.round((1 - relY) * 240);
        coords.textContent = 'X' + mmX + ' Y' + mmY;
      }
    }

    panel.addEventListener('mousemove', function (e) {
      moveCrosshair(e.clientX, e.clientY);
    });

    panel.addEventListener('mouseleave', function () {
      if (h) h.style.top = '62%';
      if (v) v.style.left = '38%';
      if (coords) {
        coords.style.top = '62%';
        coords.style.left = '38%';
        coords.textContent = 'X91 Y91';
      }
    });

    // Initial position
    moveCrosshair(0, 0);
    if (h) h.style.top = '62%';
    if (v) v.style.left = '38%';
    if (coords) {
      coords.style.top = '62%';
      coords.style.left = '38%';
      coords.textContent = 'X91 Y91';
    }
  }

  // Contact form: sends enquiries to Formspree, which emails them to the site owner
  var form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.querySelector('.form-status');
      var btn = form.querySelector('button[type="submit"]');
      function show(msg, ok) {
        if (!status) return;
        status.textContent = msg;
        status.classList.remove('success', 'error');
        status.classList.add('show', ok ? 'success' : 'error');
      }
      if (btn) btn.disabled = true;
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (res.ok) {
          show('Message received. We will get back to you within one business day.', true);
          form.reset();
        } else {
          show('Sorry, the message could not be sent. Please email udhayakrishnan@lkinformatics.com directly.', false);
        }
      }).catch(function () {
        show('Network error. Please try again or email udhayakrishnan@lkinformatics.com directly.', false);
      }).then(function () {
        if (btn) btn.disabled = false;
      });
    });
  }

  // Active nav link highlighting
  var current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });

  // Scroll-reveal for sections
  var revealEls = document.querySelectorAll('.service-card, .process-step, .industry-card, .value-item, .timeline-item, .industry-detail-card');
  if ('IntersectionObserver' in window && revealEls.length) {
    revealEls.forEach(function (el) { el.style.opacity = '0'; el.style.transform = 'translateY(12px)'; el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { observer.observe(el); });
  }
});
