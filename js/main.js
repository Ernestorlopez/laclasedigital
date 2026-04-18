/* ============================================
   LA CLASE DIGITAL — Main JavaScript
   Navbar, Animations, Interactions, Theme Toggle
   ============================================ */

// --- Theme: Apply immediately to prevent flash ---
(function() {
  const saved = localStorage.getItem('lcd-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  }
  // If no preference, dark is default (no attribute needed, :root handles it)
})();

document.addEventListener('DOMContentLoaded', () => {

  // --- Theme Toggle ---
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('lcd-theme', next);
    });
  }


  // --- Navbar Scroll Effect ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // --- Mobile Menu Toggle ---
  const toggle = document.querySelector('.navbar__toggle');
  const menu = document.querySelector('.navbar__menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('open');
      document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    menu.querySelectorAll('.navbar__link:not(.navbar__dropdown-trigger)').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Mobile dropdown toggle
    menu.querySelectorAll('.navbar__dropdown').forEach(dropdown => {
      const trigger = dropdown.querySelector('.navbar__dropdown-trigger');
      if (trigger) {
        trigger.addEventListener('click', (e) => {
          if (window.innerWidth <= 1024) {
            e.preventDefault();
            dropdown.classList.toggle('open');
          }
        });
      }
    });
  }

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger');
  if (revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }

  // --- Smooth Scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- FAQ Accordion ---
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-item').forEach(faq => faq.classList.remove('active'));

      // Toggle clicked
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // --- Product Filter Tabs ---
  const tabs = document.querySelectorAll('.tab[data-filter]');
  const filterTargets = document.querySelectorAll('[data-category]');
  if (tabs.length > 0 && filterTargets.length > 0) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;
        filterTargets.forEach(target => {
          if (filter === 'all' || target.dataset.category === filter) {
            target.style.display = '';
            target.style.opacity = '0';
            target.style.transform = 'translateY(10px)';
            requestAnimationFrame(() => {
              target.style.transition = 'all 0.4s ease';
              target.style.opacity = '1';
              target.style.transform = 'translateY(0)';
            });
          } else {
            target.style.display = 'none';
          }
        });
      });
    });
  }

  // --- Counter Animation ---
  const counters = document.querySelectorAll('.stats__number, .hero__stat-number');
  if (counters.length > 0) {
    const animateCounter = (el) => {
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 2000;
      const start = 0;
      const increment = target / (duration / 16);
      let current = start;

      const update = () => {
        current += increment;
        if (current >= target) {
          el.textContent = prefix + target.toLocaleString('es-AR') + suffix;
          return;
        }
        el.textContent = prefix + Math.floor(current).toLocaleString('es-AR') + suffix;
        requestAnimationFrame(update);
      };
      update();
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // --- Lazy Load Images ---
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
      }
    });
  } else {
    // Fallback with IntersectionObserver
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          imgObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imgObserver.observe(img));
  }

  // --- Form Segment Selector (Contact page) ---
  const segmentBtns = document.querySelectorAll('.segment-btn');
  const segmentForms = document.querySelectorAll('.segment-form');
  segmentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      segmentBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const segment = btn.dataset.segment;
      segmentForms.forEach(form => {
        form.style.display = form.dataset.segment === segment ? 'block' : 'none';
      });
    });
  });

});
