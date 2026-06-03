document.addEventListener('DOMContentLoaded', function () {

  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  const navToggleBtn = document.getElementById('navToggleBtn');
  const dropdownMenu = document.getElementById('dropdownMenu');
  const navClose = document.getElementById('navClose');

  if (navToggleBtn && dropdownMenu && navClose) {
    navToggleBtn.addEventListener('click', function(e) {
      dropdownMenu.classList.add('active');
      e.stopPropagation();
    });
    
    navClose.addEventListener('click', function(e) {
      dropdownMenu.classList.remove('active');
      e.stopPropagation();
    });

    document.addEventListener('click', function(e) {
      if (!dropdownMenu.contains(e.target) && !navToggleBtn.contains(e.target)) {
        dropdownMenu.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  burger.addEventListener('click', function () {
    burger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      burger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  var reveals = document.querySelectorAll('.reveal');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(function (el) {
    observer.observe(el);
  });

  var counters = document.querySelectorAll('.counter');
  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(function (counter) {
    counterObserver.observe(counter);
  });

  function animateCounter(element) {
    var target = parseInt(element.getAttribute('data-target'));
    var duration = 2000;
    var startTime = null;
    var startValue = 0;

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var easedProgress = easeOutQuart(progress);
      var current = Math.floor(startValue + (target - startValue) * easedProgress);
      element.textContent = current;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      var targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  var investorCards = document.querySelectorAll('.investor-card');
  investorCards.forEach(function (card) {
    card.style.transition = 'background-color 0.3s ease';
    card.addEventListener('mouseenter', function () {
      this.style.backgroundColor = '#fafafa';
    });
    card.addEventListener('mouseleave', function () {
      this.style.backgroundColor = '#ffffff';
    });
  });

  var serviceItems = document.querySelectorAll('.service-item__icon');
  serviceItems.forEach(function (icon) {
    icon.addEventListener('mouseenter', function () {
      this.style.transform = 'scale(1.1) rotate(5deg)';
      this.style.transition = 'transform 0.3s ease';
    });
    icon.addEventListener('mouseleave', function () {
      this.style.transform = 'scale(1) rotate(0deg)';
    });
  });

  var addCards = document.querySelectorAll('.add-card');
  addCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-6px)';
      this.style.transition = 'transform 0.4s ease';
    });
    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0)';
    });
  });

  var ctaBtn = document.querySelector('.investors__cta');
  if (ctaBtn) {
    ctaBtn.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-2px)';
      this.style.transition = 'all 0.3s ease';
    });
    ctaBtn.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0)';
    });
  }

  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.form-submit');
      var originalText = btn.innerHTML;
      btn.innerHTML = '✓ SENT SUCCESSFULLY';
      btn.style.background = '#22c55e';
      setTimeout(function () {
        btn.innerHTML = originalText;
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }

  var heroTitle = document.querySelector('.hero__title');
  if (heroTitle) {
    var spans = heroTitle.querySelectorAll('span');
    spans.forEach(function (span, index) {
      span.style.opacity = '0';
      span.style.transform = 'translateY(30px)';
      span.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      span.style.transitionDelay = (0.3 + index * 0.15) + 's';
    });
    setTimeout(function () {
      spans.forEach(function (span) {
        span.style.opacity = '1';
        span.style.transform = 'translateY(0)';
      });
    }, 100);
  }

  window.addEventListener('scroll', function () {
    var scrolled = window.scrollY;
    var heroBg = document.querySelector('.hero__bg');
    if (heroBg) {
      heroBg.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
    }
  });

  // --- Language Switcher Logic ---
  const langBtn = document.getElementById('langBtn');
  const langOverlay = document.getElementById('langOverlay');
  const langOverlayClose = document.getElementById('langOverlayClose');
  const langLinks = document.querySelectorAll('.lang-list a');
  const langCurrent = document.getElementById('langCurrent');
  const footerLangCurrent = document.getElementById('footerLangCurrent');

  // Open overlay
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      langOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  // Close overlay
  if (langOverlayClose) {
    langOverlayClose.addEventListener('click', () => {
      langOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Close on background click
  if (langOverlay) {
    langOverlay.addEventListener('click', (e) => {
      if (e.target === langOverlay) {
        langOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  function updateLanguage(langCode) {
    if (!translations || !translations[langCode]) return;
    const t = translations[langCode];

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        el.innerHTML = t[key];
      }
    });

    // Update placeholder attributes if any (using data-i18n-placeholder)
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key]) {
        el.placeholder = t[key];
      }
    });

    // Update header/footer current lang indicators
    const displayLang = langCode.toUpperCase();
    if (langCurrent) langCurrent.textContent = displayLang;
    if (footerLangCurrent) footerLangCurrent.textContent = displayLang;

    // Update active class in overlay
    langLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-lang') === langCode) {
        link.classList.add('active');
      }
    });

    // Handle RTL
    if (langCode === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.removeAttribute('dir');
    }

    // Save to local storage
    localStorage.setItem('selectedLang', langCode);
  }

  // Handle lang clicks
  langLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const langCode = link.getAttribute('data-lang');
      updateLanguage(langCode);
      langOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Init language
  const savedLang = localStorage.getItem('selectedLang') || 'en';
  updateLanguage(savedLang);

});
