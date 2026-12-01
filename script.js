/**
 * Mahakila Bumi Energi — Vanilla JavaScript Interactions
 * Pure ES5/ES6+, zero dependencies, lightweight & modular.
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '6285245181074';
  var THEME_STORAGE_KEY = 'mbe_theme';

  function initLucideIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function initHeaderScrollState() {
    var header = document.getElementById('site-header');
    if (!header) return;

    var onScroll = function () {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initMobileNavigation() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    var closeDrawer = function () {
      drawer.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', 'Buka menu navigasi');
    };

    var openDrawer = function () {
      drawer.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', 'Tutup menu navigasi');
    };

    toggleBtn.addEventListener('click', function () {
      var isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    var drawerLinks = drawer.querySelectorAll('a');
    for (var i = 0; i < drawerLinks.length; i++) {
      drawerLinks[i].addEventListener('click', closeDrawer);
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  function initSmoothScrollAndActiveNav() {
    var navLinks = document.querySelectorAll('.desktop-nav .nav-link, .mobile-nav-link');
    var sections = document.querySelectorAll('main section[id]');

    // Smooth scroll for anchor links
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < anchorLinks.length; i++) {
      anchorLinks[i].addEventListener('click', function (event) {
        var targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;

        var targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();

        var presetService = this.getAttribute('data-preset-service');
        if (presetService) {
          preselectService(presetService);
        }

        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Highlight active section in navbar using IntersectionObserver
    if ('IntersectionObserver' in window && sections.length > 0) {
      var observer = new IntersectionObserver(
        function (entries) {
          for (var j = 0; j < entries.length; j++) {
            if (entries[j].isIntersecting) {
              var activeId = entries[j].target.getAttribute('id');
              for (var k = 0; k < navLinks.length; k++) {
                var href = navLinks[k].getAttribute('href');
                if (href === '#' + activeId) {
                  navLinks[k].classList.add('active');
                } else {
                  navLinks[k].classList.remove('active');
                }
              }
            }
          }
        },
        {
          rootMargin: '-30% 0px -55% 0px',
          threshold: 0
        }
      );

      for (var m = 0; m < sections.length; m++) {
        observer.observe(sections[m]);
      }
    }
  }

  function preselectService(serviceName) {
    var selectService = document.getElementById('select-service');
    if (!selectService) return;

    for (var i = 0; i < selectService.options.length; i++) {
      if (selectService.options[i].value === serviceName) {
        selectService.selectedIndex = i;
        selectService.classList.remove('is-invalid');
        var err = document.getElementById('error-service');
        if (err) err.textContent = '';
        break;
      }
    }
  }

  function initServiceCardActions() {
    var serviceBtns = document.querySelectorAll('[data-select-service]');
    var contactSection = document.getElementById('kontak');
    var nameInput = document.getElementById('input-name');
    var messageInput = document.getElementById('input-message');

    for (var i = 0; i < serviceBtns.length; i++) {
      serviceBtns[i].addEventListener('click', function () {
        var serviceName = this.getAttribute('data-select-service');
        var fuelName = this.getAttribute('data-select-fuel');

        if (serviceName) {
          preselectService(serviceName);
        }

        if (fuelName && messageInput) {
          var currentVal = messageInput.value.trim();
          var prefix = 'Kebutuhan jenis BBM: ';
          if (!currentVal || currentVal.indexOf(prefix) === 0) {
            messageInput.value = prefix + fuelName + ' — ';
            messageInput.classList.remove('is-invalid');
            var msgErr = document.getElementById('error-message');
            if (msgErr) msgErr.textContent = '';
          }
        }

        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        window.setTimeout(function () {
          if (nameInput) nameInput.focus({ preventScroll: true });
        }, 450);
      });
    }
  }

  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (elements.length === 0) return;

    var prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      for (var i = 0; i < elements.length; i++) {
        elements[i].classList.add('is-visible');
      }
      return;
    }

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add('is-visible');
            observer.unobserve(entries[j].target);
          }
        }
      },
      {
        rootMargin: '0px 0px -48px 0px',
        threshold: 0.08
      }
    );

    for (var k = 0; k < elements.length; k++) {
      revealObserver.observe(elements[k]);
    }
  }

  function initFaqAccordion() {
    var accordion = document.getElementById('faq-accordion');
    if (!accordion) return;

    var triggers = accordion.querySelectorAll('.accordion-trigger');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var item = this.closest('.accordion-item');
        if (!item) return;

        var isOpen = item.classList.contains('is-open');

        // Close all items first for clean single-open behavior
        var allItems = accordion.querySelectorAll('.accordion-item');
        for (var j = 0; j < allItems.length; j++) {
          allItems[j].classList.remove('is-open');
          var btn = allItems[j].querySelector('.accordion-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }

        if (!isOpen) {
          item.classList.add('is-open');
          this.setAttribute('aria-expanded', 'true');
        }
      });
    }
  }

  function showToast(message) {
    var toast = document.getElementById('toast-notice');
    var toastText = document.getElementById('toast-message');
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.hidden = false;

    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 2600);
  }

  function initCopyButtons() {
    var copyBtn = document.getElementById('copy-phone-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', function () {
      var value = this.getAttribute('data-copy-value') || '';
      if (!value) return;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(value)
          .then(function () {
            showToast('Nomor telepon berhasil disalin');
          })
          .catch(function () {
            showToast('Nomor telepon: ' + value);
          });
      } else {
        showToast('Nomor telepon: ' + value);
      }
    });
  }

  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    if (!form) return;

    var successBox = document.getElementById('form-success-box');
    var successSummary = document.getElementById('form-success-summary');
    var whatsappForward = document.getElementById('form-whatsapp-forward');
    var resetBtn = document.getElementById('form-reset-btn');

    var fields = {
      name: {
        el: document.getElementById('input-name'),
        err: document.getElementById('error-name'),
        validate: function (val) {
          return val.trim().length >= 2 ? '' : 'Masukkan nama lengkap Anda.';
        }
      },
      company: {
        el: document.getElementById('input-company'),
        err: document.getElementById('error-company'),
        validate: function (val) {
          return val.trim().length >= 2 ? '' : 'Masukkan nama perusahaan.';
        }
      },
      email: {
        el: document.getElementById('input-email'),
        err: document.getElementById('error-email'),
        validate: function (val) {
          var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(val.trim()) ? '' : 'Masukkan alamat email bisnis yang valid.';
        }
      },
      phone: {
        el: document.getElementById('input-phone'),
        err: document.getElementById('error-phone'),
        validate: function (val) {
          var digits = val.replace(/\D/g, '');
          return digits.length >= 8 ? '' : 'Masukkan nomor telepon atau WhatsApp yang valid.';
        }
      },
      industry: {
        el: document.getElementById('select-industry'),
        err: document.getElementById('error-industry'),
        validate: function (val) {
          return val.trim() !== '' ? '' : 'Pilih sektor industri.';
        }
      },
      service: {
        el: document.getElementById('select-service'),
        err: document.getElementById('error-service'),
        validate: function (val) {
          return val.trim() !== '' ? '' : 'Pilih fokus layanan.';
        }
      },
      message: {
        el: document.getElementById('input-message'),
        err: document.getElementById('error-message'),
        validate: function (val) {
          return val.trim().length >= 10
            ? ''
            : 'Mohon cantumkan ringkasan kebutuhan minimal 10 karakter.';
        }
      }
    };

    var clearFieldError = function (key) {
      var f = fields[key];
      if (!f || !f.el || !f.err) return;
      f.el.classList.remove('is-invalid');
      f.err.textContent = '';
    };

    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      if (!f.el) return;
      var eventName = f.el.tagName === 'SELECT' ? 'change' : 'input';
      f.el.addEventListener(eventName, function () {
        clearFieldError(key);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var isValid = true;
      var firstInvalid = null;

      Object.keys(fields).forEach(function (key) {
        var f = fields[key];
        if (!f.el || !f.err) return;
        var errorMessage = f.validate(f.el.value || '');
        if (errorMessage) {
          isValid = false;
          f.el.classList.add('is-invalid');
          f.err.textContent = errorMessage;
          if (!firstInvalid) firstInvalid = f.el;
        } else {
          clearFieldError(key);
        }
      });

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var data = {
        name: fields.name.el.value.trim(),
        company: fields.company.el.value.trim(),
        email: fields.email.el.value.trim(),
        phone: fields.phone.el.value.trim(),
        industry: fields.industry.el.value,
        service: fields.service.el.value,
        message: fields.message.el.value.trim()
      };

      if (successSummary) {
        successSummary.textContent =
          'Terima kasih, ' +
          data.name +
          ' (' +
          data.company +
          '). Ringkasan kebutuhan untuk layanan "' +
          data.service +
          '" pada sektor ' +
          data.industry +
          ' telah disiapkan. Anda dapat langsung mengirimkannya ke tim kami melalui WhatsApp.';
      }

      if (whatsappForward) {
        var waText =
          'Halo Tim Mahakila Bumi Energi,\n\n' +
          'Nama: ' +
          data.name +
          '\n' +
          'Perusahaan: ' +
          data.company +
          '\n' +
          'Email: ' +
          data.email +
          '\n' +
          'Telepon: ' +
          data.phone +
          '\n' +
          'Sektor Industri: ' +
          data.industry +
          '\n' +
          'Fokus Layanan: ' +
          data.service +
          '\n' +
          'Kebutuhan: ' +
          data.message;

        whatsappForward.setAttribute(
          'href',
          'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waText)
        );
      }

      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      showToast('Ringkasan konsultasi berhasil disiapkan');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        Object.keys(fields).forEach(clearFieldError);
        if (successBox) successBox.hidden = true;
        if (fields.name.el) fields.name.el.focus();
      });
    }
  }

  function initImageFallbackHandlers() {
    var images = document.querySelectorAll('.media-img');
    for (var i = 0; i < images.length; i++) {
      images[i].addEventListener('error', function () {
        this.style.display = 'none';
      });
    }
  }

  function initScrollProgress() {
    var progressBar = document.getElementById('scroll-progress-bar');
    if (!progressBar) return;

    var ticking = false;

    var updateProgress = function () {
      var doc = document.documentElement;
      var scrollableHeight = doc.scrollHeight - window.innerHeight;
      var progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;

      progressBar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
      ticking = false;
    };

    var requestUpdate = function () {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    updateProgress();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
  }

  function initCanonicalMetadata() {
    var currentUrl = window.location.origin + window.location.pathname;
    var canonicalLink = document.getElementById('canonical-url');
    var ogUrlMeta = document.getElementById('og-url');

    if (canonicalLink && window.location.protocol.indexOf('http') === 0) {
      canonicalLink.setAttribute('href', currentUrl);
    }
    if (ogUrlMeta && window.location.protocol.indexOf('http') === 0) {
      ogUrlMeta.setAttribute('content', currentUrl);
    }
  }

  function initThemeToggle() {
    var toggleBtn = document.getElementById('theme-toggle');
    var root = document.documentElement;
    if (!toggleBtn) return;

    var syncButtonState = function (isDark) {
      toggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      );
      toggleBtn.setAttribute(
        'title',
        isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'
      );
    };

    var applyTheme = function (isDark) {
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      syncButtonState(isDark);
    };

    syncButtonState(root.classList.contains('dark'));

    toggleBtn.addEventListener('click', function () {
      var nextDark = !root.classList.contains('dark');
      applyTheme(nextDark);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
      } catch (e) {}
    });

    if (window.matchMedia) {
      var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      var onSystemChange = function (event) {
        try {
          if (localStorage.getItem(THEME_STORAGE_KEY)) return;
        } catch (e) {}
        applyTheme(event.matches);
      };

      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', onSystemChange);
      } else if (typeof mediaQuery.addListener === 'function') {
        mediaQuery.addListener(onSystemChange);
      }
    }
  }

  function updateFooterYear() {
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCanonicalMetadata();
    initThemeToggle();
    initLucideIcons();
    initScrollProgress();
    initHeaderScrollState();
    initMobileNavigation();
    initSmoothScrollAndActiveNav();
    initServiceCardActions();
    initScrollReveal();
    initFaqAccordion();
    initCopyButtons();
    initConsultationForm();
    initImageFallbackHandlers();
    updateFooterYear();
  });
})();
