/**
 * Being Ambitious — Cinematic Scroll Choreography, Staggers & Micro-interactions
 */

(function () {
  'use strict';

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    // Fail-safe to ensure cards are visible without GSAP
    document.querySelectorAll('.founder-showcase-card, .premium-card').forEach((card) => {
      card.style.opacity = '1';
      card.style.visibility = 'visible';
    });
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  gsap.registerPlugin(ScrollTrigger);

  // Helper for mobile checks
  const isMobile = window.innerWidth < 768;

  // 1. PAGE ENTRANCE TRANSITIONS
  window.addEventListener('load', () => {
    // Smooth fade-in of the header navbar
    gsap.from('#navbar, .site-header', {
      opacity: 0,
      y: -25,
      duration: 1.0,
      ease: 'power4.out',
      force3D: true
    });
  });

  // 1.5 BASIC SCROLL REVEALS
  gsap.utils.toArray('.reveal').forEach((el) => {
    if (el.closest('.stagger-cards, .founders-list, .page-hero, .portfolio-hero, .service-hero')) return;
    const tag = el.tagName.toLowerCase();
    if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span'].includes(tag) || el.classList.contains('section-label')) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
        once: true
      },
      opacity: 0,
      y: 20,
      duration: 1.0,
      ease: 'power3.out',
    });
  });

  gsap.utils.toArray('.reveal-left').forEach((el) => {
    const tag = el.tagName.toLowerCase();
    if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span'].includes(tag) || el.classList.contains('section-label')) {
      gsap.set(el, { opacity: 1, x: 0 });
      return;
    }
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
        once: true
      },
      opacity: 0,
      x: -20,
      duration: 1.0,
      ease: 'power3.out',
    });
  });

  gsap.utils.toArray('.reveal-right').forEach((el) => {
    const tag = el.tagName.toLowerCase();
    if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span'].includes(tag) || el.classList.contains('section-label')) {
      gsap.set(el, { opacity: 1, x: 0 });
      return;
    }
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
        once: true
      },
      opacity: 0,
      x: 20,
      duration: 1.0,
      ease: 'power3.out',
    });
  });

  // 2. TEXT SPLIT & STAGGER REVEAL FOR HEADLINES (Character/Word Staggers)
  function splitTextIntoSpans(element) {
    const text = element.textContent.trim();
    element.innerHTML = '';
    const words = text.split(/\s+/);
    
    words.forEach((word, wordIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.style.display = 'inline-block';
      wordSpan.style.whiteSpace = 'nowrap';
      wordSpan.className = 'split-word';
      
      const letters = word.split('');
      letters.forEach((char) => {
        const charSpan = document.createElement('span');
        charSpan.textContent = char;
        charSpan.style.display = 'inline-block';
        charSpan.className = 'split-char';
        wordSpan.appendChild(charSpan);
      });
      
      element.appendChild(wordSpan);
      if (wordIdx < words.length - 1) {
        element.appendChild(document.createTextNode(' '));
      }
    });
  }

  // Target all display titles that don't have complex nested HTML tags
  gsap.utils.toArray('.page-hero h1, section h2').forEach((heading) => {
    if (prefersReducedMotion) return;
    
    // Only split headings that do not contain structural child elements (br, spans, etc.)
    if (heading.children.length === 0) {
      splitTextIntoSpans(heading);
      const chars = heading.querySelectorAll('.split-char');
      
      gsap.fromTo(chars, 
        { 
          opacity: 0, 
          y: 30, 
          rotationX: 30,
          transformPerspective: 600
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          stagger: 0.012,
          duration: 0.8,
          ease: 'power4.out',
          force3D: true,
          scrollTrigger: {
            trigger: heading,
            start: 'top 92%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    } else {
      // Fallback smooth reveal for headings with custom tags
      gsap.from(heading, {
        opacity: 0,
        y: 25,
        duration: 0.9,
        ease: 'power3.out',
        force3D: true,
        scrollTrigger: {
          trigger: heading,
          start: 'top 92%',
          toggleActions: 'play none none none',
          once: true
        }
      });
    }
  });

  // 3. MAGNETIC BUTTON MICRO-INTERACTIONS (Playful rewards)
  if (!isMobile && !prefersReducedMotion) {
    gsap.utils.toArray('.btn-primary, .btn-secondary, .founder-linkedin-pill, .floating-cta, .phase-tab-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(btn, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
      
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1.1, 0.4)',
          overwrite: 'auto'
        });
      });
    });
  }

  // 4. 3D INTERACTIVE TILT ON CARD HOVER (Depth & Tactile Feel)
  if (!isMobile && !prefersReducedMotion) {
    gsap.utils.toArray('.premium-card, .sector-card, .founder-preview-card, .insight-card, .engine-card, .value-card-premium, .mission-vision-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const rX = ((y / rect.height) - 0.5) * -10; // Rotation on X axis
        const rY = ((x / rect.width) - 0.5) * 10;   // Rotation on Y axis
        
        gsap.to(card, {
          rotationX: rX,
          rotationY: rY,
          scale: 1.02,
          z: 10,
          transformPerspective: 800,
          ease: 'power2.out',
          duration: 0.3,
          overwrite: 'auto'
        });
      });
      
      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          z: 0,
          ease: 'power2.out',
          duration: 0.5,
          overwrite: 'auto'
        });
      });
    });
  }

  // 5. ANIMATED BORDERS & SEPARATORS (Draw-in dividers on viewport enter)
  if (!prefersReducedMotion) {
    gsap.utils.toArray('hr, .border-t, .border-b, .border-y').forEach((divider) => {
      gsap.fromTo(divider, 
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.3,
          ease: 'power3.inOut',
          force3D: true,
          scrollTrigger: {
            trigger: divider,
            start: 'top 96%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    });
  }

  // 6. DYNAMIC DRIFT FOR BACKGROUND ORBS (Float & Depth)
  if (!prefersReducedMotion) {
    gsap.utils.toArray('.hero-orb').forEach((orb) => {
      gsap.to(orb, {
        x: 'random(-45, 45)',
        y: 'random(-45, 45)',
        duration: 'random(7, 13)',
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      });
    });
  }

  // 7. CARD-STACK LAYERED SECTIONS REVEAL (Flow section naturally into the next)
  if (!prefersReducedMotion) {
    const sections = gsap.utils.toArray('section:not(.hero-section):not(.page-hero)');
    sections.forEach((sec, idx) => {
      if (idx === sections.length - 1) return;
      const nextSec = sections[idx + 1];
      const shrinkScale = isMobile ? 0.98 : 0.95;
      const moveY = isMobile ? -15 : -35;
      
      gsap.to(sec, {
        scale: shrinkScale,
        opacity: 0.82,
        y: moveY,
        ease: 'none',
        scrollTrigger: {
          trigger: nextSec,
          start: 'top bottom',
          end: 'top top',
          scrub: true
        }
      });
    });
  }

  // 8. DYNAMIC SMOOTH CLIP-PATH REVEALS FOR SECTIONS
  if (!prefersReducedMotion && !isMobile) {
    gsap.utils.toArray('section:not(.hero-section):not(.page-hero)').forEach((sec) => {
      gsap.fromTo(sec, 
        { 
          clipPath: 'inset(3% 5% 3% 5% round 24px)', 
          scale: 0.97
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          scale: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: sec,
            start: 'top bottom',
            end: 'top 25%',
            scrub: 1
          }
        }
      );
    });
  }

  // 9. SOFT IMAGE SCALING AND PARALLAX VERTICAL DRIFT
  if (!prefersReducedMotion) {
    gsap.utils.toArray('.device-mockup, .portfolio-hero-img-container, .home-proof-row img, .proof-carousel img, .service-preview-card img, .founder-showcase-visual img').forEach((media) => {
      const scaleStart = isMobile ? 1.03 : 1.07;
      const driftY = isMobile ? 8 : 15;
      
      gsap.fromTo(media,
        { scale: scaleStart, y: driftY },
        {
          scale: 1,
          y: -driftY,
          ease: 'none',
          scrollTrigger: {
            trigger: media,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8
          }
        }
      );
    });
  }

  // 10. STAGGERED REVEALS FOR CAROUSELS/CONTAINERS
  gsap.utils.toArray('.stagger-cards, .founders-list, .brand-logo-card').forEach((container) => {
    const cards = container.querySelectorAll(
      '.premium-card, .sector-card, .insight-card, .founder-preview-card, .founder-home-card, .founder-showcase-card, .mentor-card, .engine-card, .industry-card, .performance-card, .service-preview-card, .course-preview-card, .brand-logo-card, .value-card-premium, .ecosystem-pillar, .mission-vision-card, .service-detail-card, .process-step, .services-stat-card'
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
        once: true
      },
      opacity: 0,
      y: 20,
      stagger: 0.05,
      duration: 0.5,
      ease: 'power2.out',
      force3D: true
    });
  });

  // 11. D2C LAUNCHPAD PROCESS TIMELINE PROGRESSIVE STEP REVEALS
  gsap.utils.toArray('.process-steps, .process-step').forEach((step) => {
    if (prefersReducedMotion) return;
    gsap.from(step, {
      opacity: 0,
      y: 25,
      scale: 0.98,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: step,
        start: 'top 88%',
        toggleActions: 'play none none none',
        once: true
      }
    });
  });

  // 12. PROGRESSIVE FAQ ACCORDION REVEAL
  gsap.utils.toArray('.faq-list').forEach((list) => {
    const items = list.querySelectorAll('.faq-item');
    if (!items.length) return;
    if (prefersReducedMotion) return;
    gsap.from(items, {
      opacity: 0,
      y: 20,
      rotationX: -6,
      transformPerspective: 1000,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: list,
        start: 'top 85%',
        toggleActions: 'play none none none',
        once: true
      }
    });
  });

  // 13. CHART BARS VIEWPORT SLIDE-IN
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
          once: true
        },
        height: h,
        duration: 1.2,
        ease: 'power2.out'
      });
    });
  });

  // Refresh ScrollTrigger after assets are loaded to handle dynamic viewport height
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
})();
