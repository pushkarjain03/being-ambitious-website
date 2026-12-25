/**
 * Being Ambitious — Site Chrome
 * Single-source header + footer injected into every page.
 */
(function () {
  'use strict';

  const hostname = window.location.hostname;
  const pathname = window.location.pathname;

  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1' || !hostname || window.location.protocol === 'file:';

  const GROWTH_LAB_URL = isLocal ? 'growthlab.html' : 'https://beingambitious.com/growthlab.html';
  const CREATOR_CONNECT_URL = isLocal ? 'creatorconnect.html' : 'https://beingambitious.com/creatorconnect.html';
  const WHATSAPP_URL = 'https://wa.me/919313450242?text=Hi%20Being%20Ambitious%2C%20I%27d%20like%20to%20connect.';
  const LINKEDIN_URL = 'https://www.linkedin.com/company/beingambitious';
  const INSTAGRAM_URL = 'https://www.instagram.com/ba.beingambitious/';
  const SOCIAL_LINK_REL = 'noopener noreferrer';

  const footerLinkedInHTML = `
              <a href="${LINKEDIN_URL}" target="_blank" rel="${SOCIAL_LINK_REL}" class="footer-social-brand" aria-label="Visit Being Ambitious on LinkedIn">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>`;

  const footerInstagramHTML = `
              <a href="${INSTAGRAM_URL}" target="_blank" rel="${SOCIAL_LINK_REL}" class="footer-social-brand" aria-label="Instagram">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>`;

  const isGrowthLab = hostname.includes('growthlab') || 
                      ['growthlab.html', 'd2c-launchpad.html', 'd2c-growth-accelerator.html', 'full-funnel-growth-marketing.html', 'shopify-commerce-mastery.html', 'expert-consultation.html'].some(page => pathname.includes(page));

  const isCreatorConnect = hostname.includes('creatorconnect') || 
                           ['creatorconnect.html', 'browse-creators.html', 'portfolio-honey-banda.html', 'portfolio-mahek-banda.html', 'portfolio-shweta-jain.html'].some(page => pathname.includes(page));

  const currentFile = window.location.pathname.split('/').pop() || 'home.html';

  function active(pages) {
    return pages.includes(currentFile) ? ' active' : '';
  }

  function mobileClass(pages) {
    return pages.includes(currentFile) ? 'text-heading font-bold' : 'text-muted';
  }

  // Define Home URLs
  const growthLabHome = isLocal ? 'growthlab.html' : '/';
  const creatorConnectHome = isLocal ? 'creatorconnect.html' : '/';

  // Base Logos
  const logoHTML = `
    <a href="home.html" class="flex items-center shrink-0 site-logo-link" aria-label="Being Ambitious Home">
      <img src="assets/logos/logo.png" alt="Being Ambitious" class="site-logo-img"
           onerror="this.outerHTML='<span class=\\'font-display font-extrabold text-lg tracking-tight text-heading\\'>Being <span class=\\'text-accent\\'>Ambitious</span></span>'">
    </a>`;

  const growthLabLogoHTML = `
    <a href="${growthLabHome}" class="flex items-center shrink-0 site-logo-link" aria-label="Growth Lab Home">
      <img src="Images/growth labs logo.png" alt="Growth Lab" class="site-logo-img"
           onerror="this.outerHTML='<span class=\\'font-display font-extrabold text-lg tracking-tight text-heading\\'>Growth <span class=\\'text-accent\\'>Lab</span></span>'">
    </a>`;

  const creatorConnectLogoHTML = `
    <a href="${creatorConnectHome}" class="flex items-center shrink-0 site-logo-link" aria-label="Creator Connect Home">
      <img src="assets/logos/creator-connect-logo.jpeg" alt="Creator Connect" class="site-logo-img site-logo-img--creator-connect"
           onerror="this.outerHTML='<span class=\\'font-display font-extrabold text-lg tracking-tight text-heading\\'>Creator <span class=\\'text-accent\\'>Connect</span></span>'">
    </a>`;  let headerHTML = '';
  let footerHTML = '';

  const sharedFooterExtras = `
    <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" id="floating-cta" class="floating-cta flex items-center justify-center text-center no-underline" aria-label="Book a call">
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-[18px] h-[18px]" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
      Book a Call
    </a>

    <div id="book-modal" class="hidden fixed inset-0 z-[200] items-center justify-center bg-black/40 backdrop-blur-sm p-6" role="dialog" aria-modal="true" aria-labelledby="book-modal-title">
      <div class="glass-strong rounded-2xl p-8 max-w-md w-full relative">
        <button type="button" id="close-modal" class="absolute top-4 right-4 text-muted hover:text-heading text-2xl leading-none" aria-label="Close">&times;</button>
        <h3 id="book-modal-title" class="font-display font-bold text-2xl text-heading">Book A Growth Call</h3>
        <p class="text-muted mt-4 text-sm leading-relaxed">Connect with our operator team — or reach us instantly on WhatsApp.</p>
        <div class="flex flex-col gap-3 mt-6">
          <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="whatsapp-btn justify-center w-full">Talk On WhatsApp</a>
          <a href="${LINKEDIN_URL}" target="_blank" rel="${SOCIAL_LINK_REL}" class="btn-secondary w-full text-center text-sm">Connect on LinkedIn</a>
        </div>
      </div>
    </div>`;

  if (isGrowthLab) {
    headerHTML = `
    <header id="navbar" class="fixed top-0 left-0 right-0 z-[100] glass border-b border-subtle transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        ${growthLabLogoHTML}
        <nav class="hidden xl:flex items-center gap-4 xl:gap-5">
          <a href="d2c-launchpad.html" class="nav-link${active(['d2c-launchpad.html'])}">D2C Launchpad</a>
          <a href="d2c-growth-accelerator.html" class="nav-link${active(['d2c-growth-accelerator.html'])}">Growth Accelerator</a>
          <a href="full-funnel-growth-marketing.html" class="nav-link${active(['full-funnel-growth-marketing.html'])}">Full-Funnel Marketing</a>
          <a href="shopify-commerce-mastery.html" class="nav-link${active(['shopify-commerce-mastery.html'])}">Shopify Mastery</a>
          <a href="expert-consultation.html" class="nav-link${active(['expert-consultation.html'])}">Expert Consultation</a>
        </nav>
        <div class="hidden xl:block">
          <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="btn-primary text-sm py-3 px-6 text-center inline-block">Book a Call</a>
        </div>
        <button id="mobile-menu-btn" class="xl:hidden p-2 text-heading" aria-label="Open menu" type="button">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </header>

    <div id="mobile-menu" class="fixed inset-0 z-[150] glass-strong xl:hidden flex-col pt-24 px-6 sm:px-8 overflow-y-auto">
      <button id="mobile-menu-close" class="absolute top-6 right-6 p-2 text-heading" aria-label="Close menu" type="button">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
      <a href="d2c-launchpad.html" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['d2c-launchpad.html'])}">D2C Launchpad</a>
      <a href="d2c-growth-accelerator.html" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['d2c-growth-accelerator.html'])}">Growth Accelerator</a>
      <a href="full-funnel-growth-marketing.html" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['full-funnel-growth-marketing.html'])}">Full-Funnel Marketing</a>
      <a href="shopify-commerce-mastery.html" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['shopify-commerce-mastery.html'])}">Shopify Mastery</a>
      <a href="expert-consultation.html" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['expert-consultation.html'])}">Expert Consultation</a>
      <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="btn-primary mt-6 text-center block">Book a Call</a>
    </div>`;

    footerHTML = `
    <footer class="site-footer site-footer--home pt-16 pb-10">
      <div class="site-footer-inner">
        <div class="footer-grid mb-12">
          <div class="footer-brand-col">
            <a href="${growthLabHome}" class="flex items-center site-logo-link">
              <img src="Images/growth labs logo.png" alt="Growth Lab" class="site-logo-img site-logo-img--footer"
                   onerror="this.outerHTML='<span class=\\'font-display font-extrabold text-lg text-heading\\'>Growth <span class=\\'text-accent\\'>Lab</span></span>'">
            </a>
            <p class="text-muted text-sm mt-4 leading-relaxed max-w-xs">Founder-led implementation programs for entrepreneurs and operators — learn to build and scale your consumer brand.</p>
            <div class="text-muted text-xs mt-6 leading-relaxed max-w-xs">
              <span class="text-heading font-bold block mb-1">📍 Office Address</span>
              BANDA BEING AMBITIOUS LLP<br>
              FF- 229, Happy Hallmark Shoppers, Vesu Abhava Road, Surat, Gujarat, India - 395007<br><br>
              <strong>GSTIN:</strong> 24ABBFB4929R1Z1
            </div>
            <div class="footer-social mt-6">
              ${footerLinkedInHTML}
            </div>
          </div>
          <div>
            <h4 class="font-display font-bold text-heading text-sm uppercase tracking-wider mb-4">Programs</h4>
            <ul class="space-y-2.5">
              <li><a href="d2c-launchpad.html" class="footer-link">D2C Launchpad</a></li>
              <li><a href="d2c-growth-accelerator.html" class="footer-link">Growth Accelerator</a></li>
              <li><a href="full-funnel-growth-marketing.html" class="footer-link">Full-Funnel Marketing</a></li>
              <li><a href="shopify-commerce-mastery.html" class="footer-link">Shopify Mastery</a></li>
              <li><a href="expert-consultation.html" class="footer-link">Expert Consultation</a></li>
            </ul>
          </div>
          <div class="footer-cta-col">
            <h4 class="font-display font-bold text-heading text-sm uppercase tracking-wider mb-4">Book Consultation</h4>
            <div class="footer-cta-buttons">
              <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="btn-primary text-sm w-full text-center block">Book a Call</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom pt-8 border-t border-subtle">
          <p class="text-faint text-sm">© 2026 Growth Lab by Being Ambitious. All rights reserved.</p>
        </div>
      </div>
    </footer>
    ${sharedFooterExtras}`;

  } else if (isCreatorConnect) {
    headerHTML = `
    <header id="navbar" class="fixed top-0 left-0 right-0 z-[100] glass border-b border-subtle transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        ${creatorConnectLogoHTML}
        <nav class="hidden lg:flex items-center gap-7">
          <a href="browse-creators.html" class="nav-link${active(['browse-creators.html'])}">Browse Creators</a>
          <a href="creatorconnect.html" class="nav-link${active(['creatorconnect.html'])}">About Creator Connect</a>
        </nav>
        <div class="hidden lg:block">
          <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="btn-primary text-sm py-3 px-6 text-center inline-block">Book a Call</a>
        </div>
        <button id="mobile-menu-btn" class="lg:hidden p-2 text-heading" aria-label="Open menu" type="button">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </header>

    <div id="mobile-menu" class="fixed inset-0 z-[150] glass-strong lg:hidden flex-col pt-24 px-6 sm:px-8 overflow-y-auto">
      <button id="mobile-menu-close" class="absolute top-6 right-6 p-2 text-heading" aria-label="Close menu" type="button">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
      <a href="browse-creators.html" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['browse-creators.html'])}">Browse Creators</a>
      <a href="creatorconnect.html" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['creatorconnect.html'])}">About Creator Connect</a>
      <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="btn-primary mt-6 text-center block">Book a Call</a>
    </div>`;

    footerHTML = `
    <footer class="site-footer site-footer--home pt-16 pb-10">
      <div class="site-footer-inner">
        <div class="footer-grid mb-12">
          <div class="footer-brand-col">
            <a href="${creatorConnectHome}" class="flex items-center site-logo-link">
              <img src="assets/logos/creator-connect-logo.jpeg" alt="Creator Connect" class="site-logo-img site-logo-img--footer"
                   onerror="this.outerHTML='<span class=\\'font-display font-extrabold text-lg text-heading\\'>Creator <span class=\\'text-accent\\'>Connect</span></span>'">
            </a>
            <p class="text-muted text-sm mt-4 leading-relaxed max-w-xs">Connecting brands with creators driving the culture — powered by Being Ambitious.</p>
            <div class="text-muted text-xs mt-6 leading-relaxed max-w-xs">
              <span class="text-heading font-bold block mb-1">📍 Office Address</span>
              BANDA BEING AMBITIOUS LLP<br>
              FF- 229, Happy Hallmark Shoppers, Vesu Abhava Road, Surat, Gujarat, India - 395007<br><br>
              <strong>GSTIN:</strong> 24ABBFB4929R1Z1
            </div>
            <div class="footer-social mt-6">
              ${footerLinkedInHTML}
            </div>
          </div>
          <div>
            <h4 class="font-display font-bold text-heading text-sm uppercase tracking-wider mb-4">Creators</h4>
            <ul class="space-y-2.5">
              <li><a href="browse-creators.html" class="footer-link">Browse Creators</a></li>
              <li><a href="creatorconnect.html" class="footer-link">About Creator Connect</a></li>
              <li><a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="footer-link">Book a Call</a></li>
            </ul>
          </div>
          <div class="footer-cta-col">
            <h4 class="font-display font-bold text-heading text-sm uppercase tracking-wider mb-4">Collaborate</h4>
            <div class="footer-cta-buttons">
              <a href="https://wa.me/919313450242?text=Hi%20Being%20Ambitious%2C%20I%27d%20like%20to%20apply%20to%20join%20Creator%20Connect." target="_blank" rel="noopener" class="btn-primary text-sm w-full text-center block">Apply As Creator</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom pt-8 border-t border-subtle">
          <p class="text-faint text-sm">© 2026 Creator Connect by Being Ambitious. All rights reserved.</p>
        </div>
       </footer>
    ${sharedFooterExtras}`;

  } else {
    headerHTML = `
    <header id="navbar" class="fixed top-0 left-0 right-0 z-[100] glass border-b border-subtle transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        ${logoHTML}
        <nav class="hidden lg:flex items-center gap-7">
          <a href="home.html"       class="nav-link${active(['home.html', 'index.html'])}">Home</a>
          <a href="about-us.html"   class="nav-link${active(['about-us.html'])}">About Us</a>
          <a href="services.html"   class="nav-link${active(['services.html'])}">Services</a>
          <a href="case-studies.html" class="nav-link${active(['case-studies.html'])}">Case Studies</a>
          <a href="${GROWTH_LAB_URL}" target="_blank" rel="noopener noreferrer" class="nav-link">Growth Lab</a>
          <a href="${CREATOR_CONNECT_URL}" target="_blank" rel="noopener" class="nav-link${active(['creatorconnect.html', 'browse-creators.html'])}">Creator Connect</a>
        </nav>
        <div class="hidden lg:block">
          <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="btn-primary text-sm py-3 px-6 text-center inline-block">Book a Call</a>
        </div>
        <button id="mobile-menu-btn" class="lg:hidden p-2 text-heading" aria-label="Open menu" type="button">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </header>
 
    <div id="mobile-menu" class="fixed inset-0 z-[150] glass-strong lg:hidden flex-col pt-24 px-6 sm:px-8 overflow-y-auto">
      <button id="mobile-menu-close" class="absolute top-6 right-6 p-2 text-heading" aria-label="Close menu" type="button">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
      <a href="home.html"         class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['home.html', 'index.html'])}">Home</a>
      <a href="about-us.html"     class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['about-us.html'])}">About Us</a>
      <a href="services.html"     class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['services.html'])}">Services</a>
      <a href="case-studies.html" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['case-studies.html'])}">Case Studies</a>
      <a href="${GROWTH_LAB_URL}" target="_blank" rel="noopener noreferrer" class="font-display text-xl py-3 border-b border-subtle text-muted hover:text-accent">Growth Lab</a>
      <a href="${CREATOR_CONNECT_URL}" target="_blank" rel="noopener" class="font-display text-xl py-3 border-b border-subtle ${mobileClass(['creatorconnect.html', 'browse-creators.html'])}">Creator Connect</a>
      <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="btn-primary mt-6 text-center block">Book a Call</a>
    </div>`;
 
    footerHTML = `
    <footer class="site-footer site-footer--home pt-16 pb-10">
      <div class="site-footer-inner">
        <div class="footer-grid mb-12">
          <div class="footer-brand-col">
            <a href="home.html" class="flex items-center site-logo-link">
              <img src="assets/logos/logo.png" alt="Being Ambitious" class="site-logo-img site-logo-img--footer"
                   onerror="this.outerHTML='<span class=\\'font-display font-extrabold text-lg text-heading\\'>Being <span class=\\'text-accent\\'>Ambitious</span></span>'">
            </a>
            <p class="text-muted text-sm mt-4 leading-relaxed max-w-xs">Founder-led D2C growth ecosystem — Shopify websites, full funnel marketing, content, creators &amp; operator execution.</p>
            <div class="text-muted text-xs mt-6 leading-relaxed max-w-xs">
              <span class="text-heading font-bold block mb-1">📍 Office Address</span>
              BANDA BEING AMBITIOUS LLP<br>
              FF- 229, Happy Hallmark Shoppers, Vesu Abhava Road, Surat, Gujarat, India - 395007<br><br>
              <strong>GSTIN:</strong> 24ABBFB4929R1Z1
            </div>
            <div class="footer-social mt-6">
              ${footerLinkedInHTML}
              ${footerInstagramHTML}
            </div>
          </div>
          <div>
            <h4 class="font-display font-bold text-heading text-sm uppercase tracking-wider mb-4">Being Ambitious</h4>
            <ul class="space-y-2.5">
              <li><a href="home.html"         class="footer-link">Home</a></li>
              <li><a href="about-us.html"     class="footer-link">About Us</a></li>
              <li><a href="case-studies.html" class="footer-link">Case Studies</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-display font-bold text-heading text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul class="space-y-2.5">
              <li><a href="services.html#shopify"     class="footer-link">Websites</a></li>
              <li><a href="services.html#performance" class="footer-link">Full Funnel Marketing</a></li>
              <li><a href="services.html#influencer"  class="footer-link">Influencer Marketing</a></li>
              <li><a href="services.html#social"      class="footer-link">Social Media</a></li>
              <li><a href="services.html#launch"      class="footer-link">Brand Launch Support</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-display font-bold text-heading text-sm uppercase tracking-wider mb-4">Programs</h4>
            <ul class="space-y-2.5">
              <li><a href="${GROWTH_LAB_URL}" target="_blank" rel="noopener noreferrer" class="footer-link">Growth Lab</a></li>
              <li><a href="${CREATOR_CONNECT_URL}" target="_blank" rel="noopener" class="footer-link">Creator Connect</a></li>
            </ul>
          </div>
          <div class="footer-cta-col">
            <h4 class="font-display font-bold text-heading text-sm uppercase tracking-wider mb-4">Book Consultation</h4>
            <div class="footer-cta-buttons">
              <a href="${WHATSAPP_URL}" target="_blank" rel="noopener" class="btn-primary text-sm w-full text-center block">Book a Call</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom pt-8 border-t border-subtle">
          <p class="text-faint text-sm">© 2026 Being Ambitious — India's D2C growth ecosystem.</p>
        </div>
      </div>
    </footer>
    ${sharedFooterExtras}`;
  }

  function injectHeader() {
    if (document.querySelector(".ba-nav")) return;
    const el = document.getElementById('site-header');
    if (el) el.innerHTML = headerHTML;
    else {
      const div = document.createElement('div');
      div.id = 'site-header';
      div.innerHTML = headerHTML;
      document.body.insertBefore(div, document.body.firstChild);
    }
  }

  function injectFooter() {
    const el = document.getElementById('site-footer');
    if (el) el.innerHTML = footerHTML;
    else {
      const div = document.createElement('div');
      div.id = 'site-footer';
      div.innerHTML = footerHTML;
      document.body.appendChild(div);
    }
  }

  function initInteractions() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
      function handleScroll() {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
      }
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    function openMobileMenu() {
      if (mobileMenu) {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    }
    function closeMobileMenu() {
      if (mobileMenu) {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);
    if (mobileMenu) {
      mobileMenu.querySelectorAll('a').forEach((l) => l.addEventListener('click', closeMobileMenu));
    }

    const bookModal = document.getElementById('book-modal');
    const closeModal = document.getElementById('close-modal');

    function openBookModal() {
      if (!bookModal) return;
      bookModal.classList.remove('hidden');
      bookModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
    function closeBookModal() {
      if (!bookModal) return;
      bookModal.classList.add('hidden');
      bookModal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.js-open-book-modal').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openBookModal();
      });
    });

    if (closeModal && bookModal) {
      closeModal.addEventListener('click', closeBookModal);
      bookModal.addEventListener('click', (e) => {
        if (e.target === bookModal) closeBookModal();
      });
    }

    // Hide floating CTA when footer is visible
    const floatingCta = document.getElementById('floating-cta');
    const footer = document.querySelector('footer.site-footer');
    if (floatingCta && footer) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            floatingCta.classList.add('hidden-by-footer');
          } else {
            floatingCta.classList.remove('hidden-by-footer');
          }
        });
      }, {
        root: null,
        threshold: 0,
        rootMargin: '0px 0px 0px 0px'
      });
      observer.observe(footer);
    }
  }

  function injectFavicon() {
    document.querySelectorAll('link[rel="icon"]').forEach((n) => n.remove());
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = 'favicon.png';
    document.head.appendChild(link);
  }

  
  function updateCohortDates() {
    const now = new Date();
    const day = now.getDate();
    let year = now.getFullYear();
    let monthIndex = now.getMonth();
    
    let prefix = "Starts ";
    if (day >= 4) {
      prefix = "Next Cohort: ";
      monthIndex += 1;
      if (monthIndex > 11) {
        monthIndex = 0;
        year += 1;
      }
    }
    
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    
    const newCohortText = `${prefix}1 ${monthNames[monthIndex]} ${year}`;
    
    document.querySelectorAll("p").forEach(p => {
      const text = p.textContent || "";
      if (
        (text.includes("Starts") || text.includes("Next Cohort")) &&
        (
          (text.includes("Mon") && text.includes("IST")) ||
          (text.includes("Sat") && text.includes("IST"))
        )
      ) {
        const dotIndex = text.indexOf("·");
        if (dotIndex !== -1) {
          const rest = text.substring(dotIndex);
          p.textContent = `${newCohortText} ${rest}`;
        }
      }
    });

    // Update Cohort Start Date in Programme Schedule for pages using a dedicated row
    const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const cohortDate = new Date(year, monthIndex, 1);
    const dayName = weekdayNames[cohortDate.getDay()];
    const dynamicStartDate = `${dayName}, 1 ${monthNames[monthIndex]} ${year}`;

    document.querySelectorAll("span, p").forEach(el => {
      if (el.textContent.trim() === "Cohort Start Date") {
        const parent = el.parentElement;
        if (parent) {
          const valEl = parent.querySelector(".text-accent");
          if (valEl) {
            valEl.textContent = dynamicStartDate;
          }
        }
      }
    });
  }

  function boot() {
    injectFavicon();
    injectHeader();
    injectFooter();
    initInteractions();
    updateCohortDates();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
