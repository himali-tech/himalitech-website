(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var rootEl = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var themeMeta = document.getElementById('theme-color-meta');
  var applyTheme = function (theme, persist) {
    rootEl.setAttribute('data-theme', theme);
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#1f1e1d' : '#fdfcfa');
    }
    if (themeBtn) {
      var isDark = theme === 'dark';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (persist) {
      try {
        localStorage.setItem('himalitech-theme', theme);
      } catch (e) {}
    }
  };

  applyTheme(rootEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = rootEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  var header = document.getElementById('site-header');
  var onScroll = function () {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  var closeNav = function () {
    if (nav && toggle) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  };
  if (toggle && nav) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        closeNav();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });
  }

  document.querySelectorAll('.has-menu').forEach(function (item) {
    var btn = item.querySelector('.nav-menu-btn');
    if (!btn) return;
    var setOpen = function (open) {
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!item.classList.contains('is-open'));
    });
    document.addEventListener('click', function (e) {
      if (!item.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && item.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });
  });

  // Scroll to on-page sections without adding #section to the address bar.
  document.querySelectorAll('a[href^="#"]:not(.skip-link)').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href').slice(1);
      var target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView();
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  var subLinks = document.querySelectorAll('.subnav-links a[href^="#"]');
  if ('IntersectionObserver' in window && subLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = '#' + entry.target.id;
          subLinks.forEach(function (link) {
            var on = link.getAttribute('href') === id;
            link.classList.toggle('is-active', on);
            if (on && link.scrollIntoView && link.parentNode.scrollWidth > link.parentNode.clientWidth) {
              link.parentNode.scrollLeft = link.offsetLeft - 16;
            }
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    subLinks.forEach(function (link) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) spy.observe(target);
    });
  }

  var demoBar = document.getElementById('mobile-demo-bar');
  if (demoBar) {
    var hero = document.querySelector('.hero, .page-hero');
    var ctaBand = document.querySelector('.cta-band');
    var updateBar = function () {
      var pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 500;
      var atCta = ctaBand ? ctaBand.getBoundingClientRect().top < window.innerHeight : false;
      demoBar.classList.toggle('is-visible', pastHero && !atCta);
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();
  }

  var reveals = document.querySelectorAll('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window && reveals.length) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  var copyBtn = document.getElementById('copy-email-btn');
  var statusEl = document.getElementById('copy-status');
  if (copyBtn && statusEl) {
    copyBtn.addEventListener('click', function () {
      var email = 'info@himalitech.in';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.textContent = 'Copied';
          statusEl.textContent = 'Address copied to clipboard.';
          setTimeout(function () {
            copyBtn.textContent = 'Copy Address';
            statusEl.textContent = '';
          }, 2400);
        }).catch(function () {
          statusEl.textContent = 'Email: ' + email;
        });
      } else {
        statusEl.textContent = 'Email: ' + email;
      }
    });
  }
})();
