/**
 * Being Ambitious — Main interactions
 */

(function () {
  'use strict';

  function init() {
  const navbar = document.getElementById('navbar');

  // Navbar scroll effect (mobile menu handled solely in chrome.js)
  function handleScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Animated counters
  function animateCounter(el) {
    const rawTarget = el.dataset.count;
    const isFloat = rawTarget.includes('.');
    const target = isFloat ? parseFloat(rawTarget) : parseInt(rawTarget, 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1200; // ~1.2 seconds (premium and smooth)
    const start = performance.now();

    // Set initial text to 0 to avoid flashing the final value
    el.textContent = prefix + (isFloat ? (0.0).toFixed(1) : (0).toLocaleString('en-IN')) + suffix;

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Premium cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = eased * target;
      
      let displayValue;
      if (isFloat) {
        displayValue = value.toFixed(1);
      } else {
        displayValue = Math.floor(value).toLocaleString('en-IN');
      }
      
      el.textContent = prefix + displayValue + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = prefix + (isFloat ? target.toFixed(1) : target.toLocaleString('en-IN')) + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = 'true';
          animateCounter(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => {
    counterObserver.observe(el);
  });

  // Insights filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const insightCards = document.querySelectorAll('[data-category]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      insightCards.forEach((card) => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Floating CTA placeholder modal (optional)
  const floatingCta = document.getElementById('floating-cta');
  const bookModal = document.getElementById('book-modal');

  function openBookModal() {
    if (!bookModal) return;
    bookModal.classList.remove('hidden');
    bookModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  if (floatingCta && bookModal) {
    floatingCta.addEventListener('click', (e) => {
      const href = floatingCta.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        openBookModal();
      }
    });
  }

  document.querySelectorAll('a.btn-primary[href="#"], a.btn-secondary[href="#"]').forEach((btn) => {
    const text = btn.textContent || '';
    if (/book/i.test(text) && bookModal) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openBookModal();
      });
    }
  });

  const closeModal = document.getElementById('close-modal');
  if (closeModal && bookModal) {
    closeModal.addEventListener('click', () => {
      bookModal.classList.add('hidden');
      bookModal.classList.remove('flex');
      document.body.style.overflow = '';
    });
    bookModal.addEventListener('click', (e) => {
      if (e.target === bookModal) {
        bookModal.classList.add('hidden');
        bookModal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    });
  }

  // Homepage testimonials carousel
  const testimonialsTrack = document.getElementById('testimonials-track');
  const testimonialPrev = document.getElementById('testimonial-prev');
  const testimonialNext = document.getElementById('testimonial-next');
  const testimonialDots = document.querySelectorAll('.testimonial-dot');

  if (testimonialsTrack && testimonialDots.length) {
    let currentSlide = 0;
    const totalSlides = testimonialDots.length;

    function goToSlide(index) {
      currentSlide = (index + totalSlides) % totalSlides;
      testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    if (testimonialPrev) {
      testimonialPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
    }
    if (testimonialNext) {
      testimonialNext.addEventListener('click', () => goToSlide(currentSlide + 1));
    }
    testimonialDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.index, 10);
        if (!Number.isNaN(idx)) goToSlide(idx);
      });
    });

    let autoplay = setInterval(() => goToSlide(currentSlide + 1), 7000);
    const carouselEl = document.getElementById('testimonials-carousel');
    if (carouselEl) {
      carouselEl.addEventListener('mouseenter', () => clearInterval(autoplay));
      carouselEl.addEventListener('mouseleave', () => {
        autoplay = setInterval(() => goToSlide(currentSlide + 1), 7000);
      });
    }
  }

  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const navSticky = document.getElementById('services-nav-sticky');
        const offset = target.classList.contains('service-block')
          ? (navSticky ? navSticky.offsetHeight + 88 : 160)
          : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Services page — sticky nav + active section highlight
  const servicesNav = document.querySelector('.services-jump-nav');
  const serviceBlocks = document.querySelectorAll('.service-block[id]');
  if (servicesNav && serviceBlocks.length) {
    const navLinks = servicesNav.querySelectorAll('a[data-service-nav]');
    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );
    serviceBlocks.forEach((block) => observer.observe(block));
  }

  // Horizontal carousels — drag, wheel, and arrow navigation
  document.querySelectorAll('.proof-carousel').forEach((carousel) => {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let isDragging = false;

    carousel.addEventListener('mousedown', (e) => {
      isDown = true;
      isDragging = false;
      carousel.style.scrollSnapType = 'none'; // Temporarily disable snapping during drag
      carousel.classList.add('is-dragging');
      startX = e.pageX - carousel.offsetLeft;
      scrollLeft = carousel.scrollLeft;
    });

    const stopDragging = () => {
      isDown = false;
      carousel.classList.remove('is-dragging');
      carousel.style.scrollSnapType = ''; // Restore snap-align
    };

    carousel.addEventListener('mouseleave', stopDragging);
    carousel.addEventListener('mouseup', stopDragging);

    carousel.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      isDragging = true;
      const x = e.pageX - carousel.offsetLeft;
      carousel.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });

    carousel.addEventListener('click', (e) => {
      if (isDragging) {
        e.preventDefault(); // Block clicks if dragging
      }
    });

    // Horizontal scroll with mouse wheel
    carousel.addEventListener('wheel', (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        carousel.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    // Left and right navigation arrows
    const container = carousel.closest('.carousel-container');
    if (container) {
      const leftBtn = container.querySelector('.carousel-arrow--left');
      const rightBtn = container.querySelector('.carousel-arrow--right');

      if (leftBtn) {
        leftBtn.addEventListener('click', () => {
          const scrollAmount = carousel.clientWidth * 0.75;
          carousel.scrollTo({
            left: carousel.scrollLeft - scrollAmount,
            behavior: 'smooth'
          });
        });
      }

      if (rightBtn) {
        rightBtn.addEventListener('click', () => {
          const scrollAmount = carousel.clientWidth * 0.75;
          carousel.scrollTo({
            left: carousel.scrollLeft + scrollAmount,
            behavior: 'smooth'
          });
        });
      }
    }
  });

  // Hero slideshow banner switcher
  const heroSlides = document.querySelectorAll('.hero-slide-item');
  if (heroSlides.length > 1) {
    let currentHeroSlide = 0;
    setInterval(() => {
      if (heroSlides[currentHeroSlide]) {
        heroSlides[currentHeroSlide].classList.remove('opacity-100');
        heroSlides[currentHeroSlide].classList.add('opacity-0');
      }
      currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
      if (heroSlides[currentHeroSlide]) {
        heroSlides[currentHeroSlide].classList.remove('opacity-0');
        heroSlides[currentHeroSlide].classList.add('opacity-100');
      }
    }, 4000);
  }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
