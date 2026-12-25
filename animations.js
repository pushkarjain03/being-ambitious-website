/**
 * Being Ambitious — GSAP animations
 */

(function () {
  'use strict';

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    document.querySelectorAll('.founder-showcase-card').forEach((card) => {
      card.style.opacity = '1';
      card.style.visibility = 'visible';
    });
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  gsap.registerPlugin(ScrollTrigger);
  if (prefersReducedMotion) { gsap.set(".reveal,.reveal-left,.reveal-right,.founder-showcase-card", {opacity:1,visibility:"visible",x:0,y:0}); return; }

  // Hero entrance
  const heroTitle = document.querySelector('.hero-title');

  if (heroTitle) {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .from('.hero-badge', { opacity: 0, y: 20, duration: 0.6 }, 0)
      .from('.hero-title', { opacity: 0, y: 40, duration: 0.9 }, 0.15)
      .from('.hero-sub', { opacity: 0, y: 24, duration: 0.7 }, 0.35)
      .from('.hero-ctas', { opacity: 0, y: 20, duration: 0.6 }, 0.5)
      .from('.hero-trust-cards .hero-trust-card', {
        opacity: 0,
        y: 16,
        stagger: 0.08,
        duration: 0.5,
      }, 0.58)
      .from('.hero-aside > *', {
        opacity: 0,
        y: 24,
        stagger: 0.1,
        duration: 0.7,
      }, 0.4);
  }

  // Scroll reveals (skip items animated via stagger-cards / founders-list)
  gsap.utils.toArray('.reveal').forEach((el) => {
    if (el.matches('h1,h2,h3,p') || el.closest('.ba-motion-stage,.ba-capabilities,.page-hero,.service-hero,.portfolio-hero')) return;
    if (el.closest('.stagger-cards, .founders-list, .page-hero, .portfolio-hero, .service-hero')) return;
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
    });
  });

  gsap.utils.toArray('.reveal-left').forEach((el) => {
    if (el.matches('h1,h2,h3,p') || el.closest('.ba-motion-stage,.ba-capabilities,.page-hero,.service-hero,.portfolio-hero')) return;
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      x: -40,
      duration: 0.8,
      ease: 'power3.out',
    });
  });

  gsap.utils.toArray('.reveal-right').forEach((el) => {
    if (el.matches('h1,h2,h3,p') || el.closest('.ba-motion-stage,.ba-capabilities,.page-hero,.service-hero,.portfolio-hero')) return;
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      x: 40,
      duration: 0.8,
      ease: 'power3.out',
    });
  });

  // Staggered cards
  gsap.utils.toArray('.stagger-cards, .founders-list').forEach((container) => {
    const cards = container.querySelectorAll(
      '.premium-card, .sector-card, .insight-card, .founder-preview-card, .founder-home-card, .founder-showcase-card, .mentor-card, .engine-card, .industry-card, .performance-card, .service-preview-card, .course-preview-card, .brand-logo-card, .value-card, .ecosystem-pillar, .mission-vision-card, .service-detail-card, .process-step, .services-stat-card'
    );
    if (!cards.length) return;
    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }
    gsap.from(cards, {
      scrollTrigger: {
        trigger: container,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 32,
      stagger: 0.08,
      duration: 0.65,
      ease: 'power3.out',
      clearProps: 'opacity,transform',
    });
  });

  // Chart bars animate on scroll
  gsap.utils.toArray('.chart-bar').forEach((bar) => {
    const spans = bar.querySelectorAll('span');
    spans.forEach((span) => {
      const h = span.style.height || span.dataset.height || '50%';
      span.style.height = '0%';
      gsap.to(span, {
        scrollTrigger: {
          trigger: bar,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        height: h,
        duration: 1,
        ease: 'power2.out',
      });
    });
  });

  // Page hero
  gsap.from('.page-hero-content > :not(h1):not(h2):not(p)', {
    opacity: 0,
    y: 30,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.1,
  });

  // Refresh ScrollTrigger after all page assets load to prevent layout shifts
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
})();
