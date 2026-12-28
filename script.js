document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initFaqAccordion();
  initScrollReveals();
  initStatsCounter();
});

/* Hamburger Navigation Menu (Tablet & Mobile) */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  const toggleMenu = (open) => {
    const isOpen = typeof open === 'boolean' ? open : !mobileMenu.classList.contains('is-open');
    hamburger.classList.toggle('is-active', isOpen);
    mobileMenu.classList.toggle('is-open', isOpen);
  };

  hamburger.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  document.addEventListener('click', (event) => {
    if (!mobileMenu.classList.contains('is-open')) return;
    if (!mobileMenu.contains(event.target) && !hamburger.contains(event.target)) {
      toggleMenu(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && mobileMenu.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });
}

/* Common Questions Accordion */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');

      items.forEach((other) => {
        if (other !== item) {
          other.classList.remove('is-open');
        }
      });

      item.classList.toggle('is-open', willOpen);
    });
  });
}

/* Scroll Reveal Animations */
function initScrollReveals() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.card-grid').forEach((grid) => {
    grid.querySelectorAll('.reveal').forEach((card, index) => {
      card.style.transitionDelay = `${index * 90}ms`;
    });
  });

  revealEls.forEach((el) => observer.observe(el));
}

/* Staticstics count  */
function initStatsCounter() {
  const statsSection = document.getElementById('stats');
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!statsSection || !counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    counters.forEach((el) => {
      el.textContent = el.dataset.target;
    });
    return;
  }

  let hasAnimated = false;

  const animateCounter = (el, target, duration) => {
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    };

    requestAnimationFrame(step);
  };

  const runCounters = () => {
    if (hasAnimated) return;
    hasAnimated = true;
    counters.forEach((el, idx) => {
      const target = Number(el.dataset.target || 0);
      const duration = target === 1 ? 650 : 1100 + idx * 140;
      animateCounter(el, target, duration);
    });
  };

  if (!('IntersectionObserver' in window)) {
    runCounters();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounters();
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(statsSection);
}

