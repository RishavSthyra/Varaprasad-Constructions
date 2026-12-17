(() => {
  const loadStart = performance.now();
  // Just long enough for the logo to resolve; the slider then takes over.
  const MIN_DISPLAY_MS = 900;
  const FORCE_HIDE_MS = 3500;

  const preloader = document.getElementById('preloader');
  const hero = document.getElementById('hero');
  // Preloader + hero entrance only exist on the homepage -- other pages
  // (About, etc.) don't render this markup at all, so skip entirely
  // instead of throwing on the missing elements.
  if (!preloader || !hero) return;
  let released = false;

  function releaseHero() {
    if (released) return;
    released = true;
    preloader.classList.add('is-hidden');
    hero.classList.add('is-ready');
    setTimeout(() => { preloader.style.display = 'none'; }, 650);
  }

  let readyQueued = false;
  function heroAssetsReady() {
    if (readyQueued) return;
    readyQueued = true;
    const elapsed = performance.now() - loadStart;
    setTimeout(releaseHero, Math.max(0, MIN_DISPLAY_MS - elapsed));
  }

  // Hand off as soon as the first banner is downloaded and decoded --
  // not on window 'load', which also waits for GTM, the fonts and every
  // other image further down the page and kept the first slide stuck
  // behind the preloader for several seconds. (index.html preloads this
  // image.) Falls back to 'load' if the URL can't be read.
  const firstSlide = hero.querySelector('.hero-slide.is-active');
  const bgMatch = firstSlide && /url\(["']?(.+?)["']?\)/.exec(getComputedStyle(firstSlide).backgroundImage);
  if (bgMatch) {
    const img = new Image();
    img.src = bgMatch[1];
    (img.decode ? img.decode() : Promise.reject()).then(heroAssetsReady, () => {
      if (img.complete) heroAssetsReady();
      else img.addEventListener('load', heroAssetsReady);
      img.addEventListener('error', heroAssetsReady);
    });
  } else {
    window.addEventListener('load', heroAssetsReady);
  }

  // Safety net: never let a slow/failed asset keep the preloader up forever.
  setTimeout(releaseHero, FORCE_HIDE_MS);
})();

// The header/menu/footer are rendered by Next.js server components.
// Initialise after hydration; the remaining interaction logic is unchanged.
// Previously injected by js/navvp.js and js/footerv.js,
// which run as plain synchronous scripts earlier in the page (see
// those files) -- so by DOMContentLoaded, everything below (menuBtn,
// menuOverlay, header, footer, etc.) is already in the DOM.
(() => {
  // ---- Shared capability checks ----
  // Computed once and reused by every module below, instead of each one
  // re-running its own typeof/matchMedia check under its own locally-
  // prefixed variable name (this file previously had 8 separate
  // prefers-reduced-motion reads and 5 separate gsap/ScrollTrigger
  // presence checks -- same value, read repeatedly).
  const hasGsap = typeof gsap !== 'undefined';
  const hasScrollTrigger = hasGsap && typeof ScrollTrigger !== 'undefined';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ---- Smooth scroll (Lenis) ----
  // Eases native scroll input (wheel/touch) instead of jumping straight
  // to the raw scroll position.
  if (typeof Lenis !== 'undefined' && hasScrollTrigger && !prefersReducedMotion) {
    const lenis = window.vpLenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5
    });

    // ---- GSAP ticker integration ----
    // Driving Lenis from gsap.ticker (rather than its own internal
    // requestAnimationFrame loop, which it would otherwise start by
    // default) puts it on the exact same per-frame clock as every GSAP
    // tween and ScrollTrigger in this file. Two independent rAF loops
    // that are each individually smooth can still drift a frame or two
    // out of phase with each other -- on a scroll-driven site that
    // shows up as pinned elements/scrubbed tweens visibly lagging half
    // a frame behind the content actually under the cursor. One shared
    // clock removes that source of jitter entirely.
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });

    // GSAP's ticker briefly speeds up ("catches up") after the tab was
    // backgrounded or the thread was blocked, to keep wall-clock timing
    // accurate -- fine for a UI animation, but on a *scroll position*
    // that catch-up reads as the page suddenly jumping/jittering on
    // refocus. Disabling it (0 = off) means a stall just pauses instead
    // of lurching forward to compensate.
    gsap.ticker.lagSmoothing(0);

    // ---- Synchronize ScrollTrigger ----
    // Lenis eases the *actual* window scroll position (no virtual
    // wrapper/content scroller configured above), so ScrollTrigger's
    // default read of window.scrollY is already correct on every native
    // 'scroll' event -- but Lenis's eased motion happens *between*
    // native scroll events too, on ticks the browser never fires
    // 'scroll' for. Telling Lenis to call ScrollTrigger.update() on its
    // own 'scroll' event (which does fire every eased tick) keeps
    // every pin/scrub/toggle reading Lenis's up-to-the-frame position
    // instead of only updating on whatever cadence the browser's native
    // scroll event happens to use.
    lenis.on('scroll', ScrollTrigger.update);

    // ---- Support resize ----
    // Lenis measures the page's scrollable height once, at construction.
    // Content on this page changes height after that point in several
    // ways it can't know about on its own -- images loading, fonts
    // swapping in, ScrollTrigger's own pin-spacers being inserted/
    // resized, or the user simply resizing the window/rotating a tablet.
    // Any of those leaves Lenis's internal bounds stale, which shows up
    // as scrolling that stops short of the real bottom, overshoots past
    // it, or stutters once it hits Lenis's (wrong) idea of the limit.
    // Debounced so a window drag-resize (which fires dozens of events
    // per second) recalculates once after it settles, not on every
    // intermediate pixel.
    let lenisResizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(lenisResizeTimer);
      lenisResizeTimer = setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 200);
    });

    // Belt-and-braces refresh once every asset on the page has finished
    // loading -- covers anything that shifts layout height after Lenis's/
    // ScrollTrigger's initial measurement but before the user has
    // resized anything.
    window.addEventListener('load', () => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
  }

  // menuBtn/menuOverlay come from js/navvp.js's injected markup -- keep
  // guarding every lookup off them anyway (cheap insurance) so that if
  // navvp.js ever fails to find #nav-root or runs out of order, this
  // degrades to "menu doesn't open" instead of throwing and aborting
  // every module below this one in the same init function (footer
  // year, contact form, project tabs, etc. -- this was a real bug once
  // under the old fetch()-based include, when a partial came back
  // truncated from a stale cache and this exact function died here).
  const menuBtn = document.getElementById('menuBtn');
  const menuLabel = menuBtn ? menuBtn.querySelector('.menu-label') : null;
  const menuOverlay = document.getElementById('menuOverlay');
  const menuVisual = menuOverlay ? menuOverlay.querySelector('.menu-visual') : null;
  const menuLinks = menuOverlay ? Array.from(menuOverlay.querySelectorAll('.menu-link')) : [];
  const menuImages = menuOverlay ? Array.from(menuOverlay.querySelectorAll('.menu-visual-image')) : [];

  const fancy = hasGsap && canHover && !prefersReducedMotion;

  let activeIndex = 0;
  let topZ = 2;
  let quickImgX = null;
  let quickImgY = null;

  // Each image is a full-bleed layer, parked just below the visible
  // frame (yPercent: 100). Activating one simply rises it into place,
  // covering whatever was showing before -- a clean bottom-to-top
  // reveal with no fade/blur/scale muddying the motion.
  if (hasGsap && menuImages.length) {
    gsap.set(menuImages, { yPercent: 100, zIndex: 1 });
    gsap.set(menuImages[0], { yPercent: 0, zIndex: 2 });
  } else if (!hasGsap) {
    menuImages.forEach((img, i) => { img.style.opacity = i === 0 ? '1' : '0'; });
  }

  function bindParallax(img) {
    if (!fancy || !img) return;
    quickImgX = gsap.quickTo(img, 'x', { duration: 0.7, ease: 'power3' });
    quickImgY = gsap.quickTo(img, 'y', { duration: 0.7, ease: 'power3' });
  }
  bindParallax(menuImages[0]);

  function activateImage(index) {
    if (index === activeIndex || !menuImages[index]) return;
    const incoming = menuImages[index];
    activeIndex = index;

    if (!hasGsap) {
      menuImages.forEach((img, i) => { img.style.opacity = i === index ? '1' : '0'; });
      return;
    }

    gsap.killTweensOf(incoming);
    topZ += 1;
    incoming.style.zIndex = String(topZ);

    gsap.fromTo(incoming,
      { yPercent: 100, x: 0, y: 0 },
      {
        yPercent: 0,
        duration: prefersReducedMotion ? 0.35 : 0.9,
        ease: prefersReducedMotion ? 'power1.out' : 'expo.out'
      }
    );

    bindParallax(incoming);
  }

  // Mouse-driven parallax on the active image within the visual panel.
  if (fancy && menuVisual) {
    menuVisual.addEventListener('mousemove', (e) => {
      if (!quickImgX || !quickImgY) return;
      const rect = menuVisual.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const maxOffset = 16;
      quickImgX(nx * maxOffset);
      quickImgY(ny * maxOffset);
    });
    menuVisual.addEventListener('mouseleave', () => {
      if (quickImgX) quickImgX(0);
      if (quickImgY) quickImgY(0);
    });
  }

  function setActiveLink(link) {
    menuLinks.forEach(l => l.classList.remove('is-active'));
    link.classList.add('is-active');
    activateImage(Number(link.dataset.index));
  }

  menuLinks.forEach(link => {
    link.addEventListener('mouseenter', () => setActiveLink(link));
    link.addEventListener('focus', () => setActiveLink(link));

    // Magnetic hover: the link nudges toward the cursor, then springs back.
    if (fancy) {
      const quickLinkX = gsap.quickTo(link, 'x', { duration: 0.6, ease: 'power3' });
      const quickLinkY = gsap.quickTo(link, 'y', { duration: 0.6, ease: 'power3' });
      const maxPull = 14;

      link.addEventListener('mousemove', (e) => {
        const rect = link.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        quickLinkX(Math.max(-maxPull, Math.min(maxPull, relX * 0.28)));
        quickLinkY(Math.max(-maxPull, Math.min(maxPull, relY * 0.28)));
      });

      link.addEventListener('mouseleave', () => {
        gsap.to(link, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)', overwrite: true });
      });
    }
  });

  function openMenu() {
    menuOverlay.classList.add('is-open');
    menuOverlay.setAttribute('aria-hidden', 'false');
    menuBtn.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    if (menuLabel) menuLabel.textContent = '';
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    menuOverlay.classList.remove('is-open');
    menuOverlay.setAttribute('aria-hidden', 'true');
    menuBtn.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (menuLabel) menuLabel.textContent = '';
    document.body.classList.remove('menu-open');
  }

  if (menuBtn && menuOverlay) {
    menuBtn.addEventListener('click', () => {
      menuOverlay.classList.contains('is-open') ? closeMenu() : openMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuOverlay.classList.contains('is-open')) closeMenu();
    });

    // A same-page anchor (e.g. "Why Choose Us" while already on the
    // homepage) doesn't load a new page, so close the overlay ourselves.
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (link.hash && link.pathname === window.location.pathname) closeMenu();
      });
    });
  }

  // ---- Hero slider: crossfade + progress-driven autoplay ----
  // Each active slide's progress bar animates for --slide-ms; that bar's
  // animationend advances to the next slide, so the timer and the visible
  // progress can never drift apart. Pausing (hover / hidden tab) just
  // pauses the CSS animation. Homepage only -- other pages share this
  // script, so bail out when the markup isn't there.
  const heroEl = document.getElementById('hero');
  const slider = document.getElementById('heroSlider');
  if (heroEl && slider) {
    const slides = Array.from(slider.querySelectorAll('.hero-slide'));
    const dots = Array.from(document.querySelectorAll('#heroDots .hero-dot'));
    const ui = document.getElementById('heroSliderUi');
    const counter = document.getElementById('heroCurrent');
    const content = heroEl.querySelector('.hero-content');
    const headLines = Array.from(content.querySelectorAll('.hero-headline .line-inner'));
    const tagEl = content.querySelector('.hero-tagline');
    const tagLine = tagEl.querySelector('.line-inner');
    // Per-slide copy: [heading line 1, heading line 2, optional tagline].
    const copy = [
      ['Majestic Homes,', 'Designed For The City’s Best.'],
      ['117 Spacious Villas –', 'One Elevated Community'],
      ['An Exclusive Address.', 'A Boutique Villa Community.', 'Coming Soon']
    ];
    let current = 0;
    let swapTimer = null;

    function setCopy(i) {
      const c = copy[i];
      headLines.forEach((el, k) => { el.textContent = c[k]; });
      tagLine.textContent = c[2] || '';
      tagEl.hidden = !c[2];
    }

    function swapCopy(i) {
      // Slide the old copy out (CSS transition), swap text, then drop the
      // class so the load-in reveal animation replays with the new copy.
      clearTimeout(swapTimer);
      content.classList.add('is-swapping');
      swapTimer = setTimeout(() => {
        setCopy(i);
        void content.offsetWidth;
        content.classList.remove('is-swapping');
      }, 450);
    }

    // Banners whose artwork carries its own copy (data-no-overlay) drop
    // the wash + headline and put the header in its navy state, since
    // they're bright -- see .is-plain-slide / .hero-plain-slide in CSS.
    function syncPlainSlide() {
      const plain = slides[current].hasAttribute('data-no-overlay');
      heroEl.classList.toggle('is-plain-slide', plain);
      document.body.classList.toggle('hero-plain-slide', plain);
    }
    syncPlainSlide();

    function goTo(n) {
      const prevIndex = current;
      current = (n + slides.length) % slides.length;
      if (current !== prevIndex) swapCopy(current);
      slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
      syncPlainSlide();
      dots.forEach((d, i) => {
        d.classList.remove('is-active');
        d.classList.toggle('is-done', i < current);
      });
      // Force a reflow so the progress animation restarts from 0 even
      // when the same dot is re-activated.
      void ui.offsetWidth;
      dots[current].classList.add('is-active');
      if (counter) counter.textContent = String(current + 1).padStart(2, '0');
    }

    dots.forEach((d, i) => {
      d.addEventListener('click', () => goTo(i));
      d.addEventListener('animationend', () => {
        if (d.classList.contains('is-active')) goTo(current + 1);
      });
    });

    const scrollBtn = heroEl.querySelector('.scroll-down');
    const aboutEl = document.getElementById('about');
    if (scrollBtn && aboutEl) {
      scrollBtn.addEventListener('click', () => {
        const top = aboutEl.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    const prev = document.getElementById('heroPrev');
    const next = document.getElementById('heroNext');
    if (prev) prev.addEventListener('click', () => goTo(current - 1));
    if (next) next.addEventListener('click', () => goTo(current + 1));

    const setPaused = (p) => ui.classList.toggle('is-paused', p);
    ui.addEventListener('mouseenter', () => setPaused(true));
    ui.addEventListener('mouseleave', () => setPaused(false));
    document.addEventListener('visibilitychange', () => setPaused(document.hidden));

    // Swipe on touch screens
    let touchX = null;
    heroEl.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    heroEl.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
    }, { passive: true });

    // Hold the first slide's progress until the preloader has handed off.
    if (!heroEl.classList.contains('is-ready')) {
      setPaused(true);
      new MutationObserver((_, obs) => {
        if (heroEl.classList.contains('is-ready')) {
          obs.disconnect();
          setPaused(false);
        }
      }).observe(heroEl, { attributes: true, attributeFilter: ['class'] });
    }
  }

  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAccept = document.getElementById('cookieAccept');

  if (cookieBanner && cookieAccept) {
    if (localStorage.getItem('vp_cookies_accepted') === 'true') {
      cookieBanner.classList.add('hidden');
    }

    cookieAccept.addEventListener('click', () => {
      localStorage.setItem('vp_cookies_accepted', 'true');
      cookieBanner.classList.add('hidden');
    });
  }

  // ---- Header state ----
  // .is-scrolled (blur/glass + compact padding): on as soon as the
  // page has scrolled past a small threshold, regardless of section.
  // .is-light-content (colour tint on top of the blur): only once a
  // light-background section has actually arrived underneath the
  // header. Any page with a dark hero banner (page-banner, not the
  // page-banner-light variant -- see .page-light-header for pages
  // that are light from the very top) followed by a light section
  // opts in by adding .header-light-trigger to that section -- e.g.
  // about.html's #about story section, projects.html's #projectsListing.
  const header = document.querySelector('.site-header');
  const lightContentTrigger = document.querySelector('.header-light-trigger');
  const HEADER_SCROLL_THRESHOLD = 40;
  let headerTicking = false;

  function updateHeaderState() {
    header.classList.toggle('is-scrolled', window.scrollY >= HEADER_SCROLL_THRESHOLD);

    if (lightContentTrigger) {
      const headerHeight = header.getBoundingClientRect().height;
      const lightContentArrived = lightContentTrigger.getBoundingClientRect().top <= headerHeight;
      header.classList.toggle('is-light-content', lightContentArrived);
    }

    headerTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!headerTicking) {
      requestAnimationFrame(updateHeaderState);
      headerTicking = true;
    }
  }, { passive: true });

  updateHeaderState();

  // ---- Villas: heading reveal on scroll ----
  // Falls back to showing it immediately if IntersectionObserver is missing.
  const villasHeading = document.querySelector('.villas-heading');
  if (villasHeading) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          villasHeading.classList.add('is-revealed');
          io.disconnect();
        }
      }, { threshold: 0.4 });
      io.observe(villasHeading);
    } else {
      villasHeading.classList.add('is-revealed');
    }
  }

  // ---- Villas: parallax background ----
  // .villas-bg is oversized and inset (-10% top/bottom, see mainvp.css)
  // specifically so it has room to drift without ever exposing an edge.
  // Scrubbed directly to scroll position (not a timed tween) so the
  // drift always tracks scroll distance/direction exactly, reversing
  // for free when scrolling back up -- the same technique already used
  // for the hero and other background layers in this file.
  const villasBg = document.querySelector('.villas-bg');

  if (villasBg && hasScrollTrigger && !prefersReducedMotion) {
    gsap.fromTo(villasBg,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.villas-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  }

  // ---- About page: image + heading parallax on scroll ----
  // Continuous, scroll-scrubbed drift -- not a one-time reveal, so
  // there's nothing for these elements to get stuck hidden in if a
  // renderer never fires a real scroll event (the exact trap the old
  // reveal-on-scroll approach fell into further up this file). Every
  // element here is fully visible (via .reveal-up's own load-in) with
  // or without this running; this only adds motion on top for real
  // scrolling. Only present on about.html, so every lookup is guarded.
  if (hasScrollTrigger && !prefersReducedMotion) {
    const pageBannerBg = document.querySelector('.page-banner-bg');
    if (pageBannerBg) {
      gsap.fromTo(pageBannerBg,
        { yPercent: -6 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.page-banner',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    const storyImg = document.querySelector('.about-story-media-frame img');
    if (storyImg) {
      gsap.fromTo(storyImg,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-story-media',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    // Headings drift slightly slower than the page scrolls past them --
    // a subtle depth cue rather than a hidden->shown reveal, so it
    // never affects whether the text is readable.
    const parallaxHeadings = Array.from(document.querySelectorAll('.page-banner-title, .section-heading, .mv-text'));
    parallaxHeadings.forEach((heading) => {
      gsap.fromTo(heading,
        { y: 26 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: heading,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    // Gold dividers draw themselves in as they cross into view.
    const dividers = Array.from(document.querySelectorAll('.section-divider'));
    dividers.forEach((divider) => {
      gsap.fromTo(divider,
        { scaleX: 0.35 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: divider,
            start: 'top 92%',
            end: 'top 55%',
            scrub: true
          }
        }
      );
    });

    // ---- About page: Mission & Vision panel ----
    // Watermark drifts + rotates very slowly (pure texture, so however
    // far it gets is fine), the center hairline draws in, the quote
    // marks unfurl, and the icons give a slow, deliberate turn -- all
    // scrubbed continuously, none of it gating whether the quotes
    // themselves are readable.
    const mvWatermark = document.querySelector('.mv-watermark');
    if (mvWatermark) {
      gsap.fromTo(mvWatermark,
        { yPercent: -6, rotate: -4 },
        {
          yPercent: 6,
          rotate: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-mission-vision',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    const mvDivider = document.querySelector('.mv-divider');
    if (mvDivider) {
      gsap.fromTo(mvDivider,
        { scale: 0.4 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.mv-grid',
            start: 'top 80%',
            end: 'top 30%',
            scrub: true
          }
        }
      );
    }

    Array.from(document.querySelectorAll('.mv-quote-mark')).forEach((mark) => {
      gsap.fromTo(mark,
        { scale: 0.7, opacity: 0.25 },
        {
          scale: 1,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: mark,
            start: 'top 90%',
            end: 'top 50%',
            scrub: true
          }
        }
      );
    });

    Array.from(document.querySelectorAll('.mv-icon')).forEach((icon, i) => {
      gsap.fromTo(icon,
        { rotate: i % 2 === 0 ? -14 : 14 },
        {
          rotate: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: icon,
            start: 'top 90%',
            end: 'top 45%',
            scrub: true
          }
        }
      );
    });
  }

  // ---- Projects: heading + image reveal on scroll into view ----
  // Same technique as the hero's mask/slide-up text and tile entrance
  // (.line-mask/.line-inner, .projects-media's own keyframe), just
  // played once when the section nears the viewport instead of on the
  // preloader handoff.
  const projectsSection = document.getElementById('projects');

  if (projectsSection) {
    if (hasScrollTrigger && !prefersReducedMotion) {
      ScrollTrigger.create({
        trigger: projectsSection,
        start: 'top 80%',
        once: true,
        onEnter: () => projectsSection.classList.add('is-revealed')
      });
    } else {
      projectsSection.classList.add('is-revealed');
    }
  }

  // ---- Projects: status tabs push-slide the image ----
  // The incoming image slides in from the right (translateX 100%->0%)
  // while the outgoing one (.is-prev) slides out to the left at the
  // same time -- see mainvp.css for why that pairing never shows a gap
  // or a solid-colour layer between them, just the two photos.
  //
  // On a REPEAT visit to an image that previously exited left, it's
  // resting at translateX(-100%), not the off-screen-right start
  // position -- reactivating it would animate it back across the
  // *visible* centre instead of entering fresh from the right. So its
  // transition is disabled and its position force-reset to 100% first
  // (both off-screen, so the jump is invisible), then re-enabled a
  // frame later before .is-active is added.
  const projectsTabs = document.getElementById('projectsTabs');
  const projectsMedia = document.querySelector('.projects-media');

  if (projectsTabs && projectsMedia) {
    const tabs = Array.from(projectsTabs.querySelectorAll('.projects-tab'));
    const mediaImages = Array.from(projectsMedia.querySelectorAll('.projects-media-img'));
    const initialImg = mediaImages.find((img) => img.classList.contains('is-active')) || mediaImages[0];
    let activeStatus = initialImg && initialImg.dataset.status;

    const activate = (status) => {
      if (!status || status === activeStatus) return;
      const targetImg = mediaImages.find((img) => img.dataset.status === status);
      if (!targetImg) return;

      const outgoingImg = mediaImages.find((img) => img.dataset.status === activeStatus);
      activeStatus = status;
      tabs.forEach((tab) => tab.classList.toggle('is-active', tab.dataset.status === status));

      if (outgoingImg) {
        outgoingImg.classList.remove('is-active');
        outgoingImg.classList.add('is-prev');
      }

      if (targetImg.classList.contains('is-prev')) {
        targetImg.style.transition = 'none';
        targetImg.classList.remove('is-prev');
        void targetImg.offsetWidth;
        targetImg.style.transition = '';
      }

      targetImg.classList.add('is-active');
    };

    tabs.forEach((tab) => {
      tab.addEventListener('mouseenter', () => activate(tab.dataset.status));
      tab.addEventListener('focus', () => activate(tab.dataset.status));
      tab.addEventListener('click', () => activate(tab.dataset.status));
    });
  }

  // ---- Contact: feature strip + form reveal on scroll into view ----
  const contactSection = document.getElementById('contact');

  if (contactSection) {
    if (hasScrollTrigger && !prefersReducedMotion) {
      ScrollTrigger.create({
        trigger: contactSection,
        start: 'top 85%',
        once: true,
        onEnter: () => contactSection.classList.add('is-revealed')
      });
    } else {
      contactSection.classList.add('is-revealed');
    }
  }

  // ---- Contact page: map drift on scroll ----
  // Only present on contact.html -- the iframe is oversized (130% height,
  // see .contact-map-frame iframe) and clipped by the frame's own
  // overflow:hidden, so this just drifts it a few percent as the section
  // scrolls past instead of a static, static-feeling embed.
  const contactMapFrame = document.querySelector('.contact-map-frame iframe');

  if (contactMapFrame && hasGsap && hasScrollTrigger && !prefersReducedMotion) {
    gsap.fromTo(contactMapFrame,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: contactMapFrame,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  }

  // ---- Projects page: stage filter + staggered scroll reveal ----
  // Only present on projects.html. Exactly one stage is on screen at a
  // time -- the active tab is the only label the section carries, so the
  // cards sit directly beneath it. Cards are still wrapped in per-stage
  // <section.projects-group> blocks rather than one flat grid, because
  // that wrapper is what lets a stage holding a single project widen it
  // into the full-width feature card (see .project-card:only-child).
  //
  // Reveal is a CSS transition (not a one-shot keyframe animation like
  // the blog grid), which handles being toggled back and forth
  // repeatedly far more simply than restarting an animation would.
  const projectsGroupsWrap = document.getElementById('projectsGroups');
  const projectsFilterTabs = document.getElementById('projectsFilterTabs');

  if (projectsGroupsWrap && projectsFilterTabs) {
    const groups = Array.from(projectsGroupsWrap.querySelectorAll('.projects-group'));
    const projectCards = Array.from(projectsGroupsWrap.querySelectorAll('.project-card'));
    const filterTabs = Array.from(projectsFilterTabs.querySelectorAll('.projects-filter-tab'));
    const emptyNotice = document.getElementById('projectsEmpty');
    const initialTab = filterTabs.find((tab) => tab.classList.contains('is-active')) || filterTabs[0];
    let activeFilter = initialTab && initialTab.dataset.filter;

    const STAGGER_STEP = 0.09;
    const EXIT_DURATION_MS = 520;

    const cardsFor = (filter) => projectCards.filter((card) => card.dataset.status === filter);

    // Counts come from the DOM rather than the markup so adding or
    // removing a project card never leaves a stale number on a tab.
    filterTabs.forEach((tab) => {
      const countEl = tab.querySelector('.projects-filter-count');
      if (!countEl) return;
      const n = cardsFor(tab.dataset.filter).length;
      countEl.textContent = n ? `(${n})` : '';
    });

    function revealFilter(filter) {
      const matching = cardsFor(filter);
      matching.forEach((card, i) => {
        card.style.setProperty('--card-delay', prefersReducedMotion ? '0s' : `${i * STAGGER_STEP}s`);
      });
      // rAF so the delay above (and the group swap that already ran in
      // showOnlyFilter) are committed before the transition starts --
      // otherwise the very first toggle can render pre-transitioned.
      requestAnimationFrame(() => {
        matching.forEach((card) => card.classList.add('is-visible'));
      });
    }

    function showOnlyFilter(filter) {
      groups.forEach((group) => {
        group.hidden = group.dataset.group !== filter;
      });
      if (emptyNotice) emptyNotice.hidden = cardsFor(filter).length > 0;
    }

    function applyFilter(filter) {
      if (!filter || filter === activeFilter) return;
      if (!filterTabs.some((tab) => tab.dataset.filter === filter)) return;

      filterTabs.forEach((tab) => {
        const on = tab.dataset.filter === filter;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
      });

      cardsFor(activeFilter).forEach((card) => {
        card.style.setProperty('--card-delay', '0s');
        card.classList.remove('is-visible');
      });

      activeFilter = filter;

      if (prefersReducedMotion) {
        showOnlyFilter(filter);
        revealFilter(filter);
        return;
      }

      window.setTimeout(() => {
        showOnlyFilter(filter);
        revealFilter(filter);
      }, EXIT_DURATION_MS);
    }

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
    });

    // Deep links from elsewhere on the site (projects.html#ongoing) open
    // straight onto that stage instead of the full list.
    const hashFilter = window.location.hash.replace('#', '');
    if (hashFilter && filterTabs.some((tab) => tab.dataset.filter === hashFilter)) {
      filterTabs.forEach((tab) => {
        const on = tab.dataset.filter === hashFilter;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
      });
      activeFilter = hashFilter;
    }

    showOnlyFilter(activeFilter);

    const projectsListingSection = document.getElementById('projectsListing');

    if (projectsListingSection && 'IntersectionObserver' in window && !prefersReducedMotion) {
      const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          revealFilter(activeFilter);
        });
      }, { threshold: 0.1 });

      sectionObserver.observe(projectsListingSection);
    } else {
      revealFilter(activeFilter);
    }
  }

  // ---- Blog page: staggered reveal + lazy-loaded second batch ----
  // Only present on blog.html. Every card fades/slides in on its own as
  // it crosses into view; the second batch (.blog-card-lazy, hidden via
  // display:none) stays out of the DOM flow entirely until the sentinel
  // near the bottom of batch one is scrolled close, at which point a
  // brief loader shows before the cards are unhidden and handed to the
  // same reveal observer.
  const blogGrid = document.getElementById('blogGrid');

  if (blogGrid) {
    const allCards = Array.from(blogGrid.querySelectorAll('.blog-card'));
    const lazyCards = allCards.filter((card) => card.classList.contains('blog-card-lazy'));
    const sentinel = document.getElementById('blogSentinel');
    const loader = document.getElementById('blogLoader');

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

      allCards.filter((card) => !card.classList.contains('blog-card-lazy'))
        .forEach((card) => cardObserver.observe(card));

      if (sentinel && lazyCards.length) {
        const batchObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer.unobserve(sentinel);
            if (loader) loader.classList.add('is-active');

            // Simulated network delay -- long enough for the loader to
            // register as "loading" rather than flashing instantly.
            setTimeout(() => {
              if (loader) loader.classList.remove('is-active');
              lazyCards.forEach((card) => {
                card.classList.remove('blog-card-lazy');
                cardObserver.observe(card);
              });

              // Lenis measures the page's scrollable height once, at
              // construction, and has no way to know these newly-
              // unhidden cards just made the page taller -- without
              // this, scrolling caps out short of the real bottom and
              // the last row can never be reached to trigger its own
              // reveal. Piggybacks on the existing debounced resize
              // handler (which calls lenis.resize() + ScrollTrigger's
              // refresh()) instead of reaching into its closure.
              window.dispatchEvent(new Event('resize'));
            }, 650);
          });
        }, { threshold: 0, rootMargin: '0px 0px 200px 0px' });

        batchObserver.observe(sentinel);
      }
    } else {
      // No IntersectionObserver support, or reduced motion: skip the
      // choreography and just show everything.
      allCards.forEach((card) => {
        card.classList.remove('blog-card-lazy');
        card.classList.add('is-visible');
      });
    }
  }

  // ---- Blog post page: render the article named by ?post= ----
  // Only present on blog/post.html. One template page for every journal
  // entry -- blog.html's cards link here as post.html?post=<slug>, and
  // this data object (keyed by that same slug) is the only thing that
  // changes per article. Image paths are written root-relative (as if
  // sitting next to blog.html) since that's how every other asset
  // reference in this codebase is written; this is the one place that
  // needs a '../' in front of it, added below where the src is set.
  const BLOG_POSTS = {
    'designing-for-hyderabads-climate': {
      title: "Designing for Hyderabad's Climate: Passive Cooling in Modern Villas",
      category: 'Design',
      date: '12 Jan 2026',
      image: 'assets/completed.jpeg',
      body: [
        "Hyderabad's heat doesn't arrive gently, and it doesn't leave early -- which is exactly why so much of what makes a Vara Prasad home comfortable happens before a single air conditioner is ever installed.",
        'Orientation comes first. Wherever the plot allows, we angle living spaces away from the harshest west sun and let the prevailing breeze move through, room to room, instead of stopping dead at the first closed door.',
        'Deep overhangs, shaded courtyards and cross-ventilation do the quiet work of keeping interiors several degrees cooler than the street outside -- so the cooling you do run works less, and costs less, for the life of the home.'
      ]
    },
    'inside-our-quality-assurance-process': {
      title: 'Inside Our Quality Assurance Process, From Foundation to Handover',
      category: 'Construction',
      date: '05 Jan 2026',
      image: 'assets/ongoing.jpeg',
      body: [
        'Every Vara Prasad home passes through the same set of checkpoints, regardless of how far along a project is or how small a detail seems -- consistency is the whole point of having a process at all.',
        'It starts underground: soil testing and foundation checks that are documented and signed off before a single wall goes up. From there, structural, electrical and plumbing work is inspected at each stage, not just at the end.',
        'The final walkthrough, before any home is handed over, is done room by room against a written checklist -- so what you see on move-in day is exactly what was promised on paper.'
      ]
    },
    'rise-of-wellness-led-residences': {
      title: 'The Rise of Wellness-Led Residences in Urban India',
      category: 'Lifestyle',
      date: '19 Dec 2025',
      image: 'assets/upcoming.jpeg',
      body: [
        "A decade ago, amenities meant a gym and a clubhouse. Today, buyers are asking about air quality, natural light and how far they'll need to walk to find a quiet green space.",
        'We’ve leaned into that shift deliberately -- green corridors between blocks, courtyards that bring daylight into interior rooms, and common areas designed to be used, not just photographed.',
        'It’s a quieter kind of luxury than what used to define premium housing, but it’s the one residents tell us they notice every single day.'
      ]
    },
    'materials-that-matter': {
      title: 'Materials That Matter: Why We Never Compromise on Quality',
      category: 'Construction',
      date: '10 Dec 2025',
      image: 'assets/contact_bg.jpeg',
      body: [
        'The decisions that matter most in a home are rarely the ones you can see once it’s finished -- structural steel grade, waterproofing membranes, the cement mix itself.',
        'We work with a short list of vetted suppliers rather than the lowest bidder on any given month, because swapping materials mid-project is exactly how quality quietly erodes.',
        'It costs more upfront. It’s also why Vara Prasad homes built years ago are still holding up the way they did on day one.'
      ]
    },
    'walkthrough-of-latest-completed-project': {
      title: 'A Walkthrough of Our Latest Completed Project',
      category: 'Projects',
      date: '02 Dec 2025',
      image: 'assets/villas_bg.webp',
      videos: [
        { title: 'The community', detail: 'A look around Srivari Meadows', duration: '0:56', file: 'community%20final.webm', poster: 'community' },
        { title: 'East-facing villa', detail: 'Explore the east-facing layout', duration: '0:43', file: 'east%20facing%20villa.webm', poster: 'east' },
        { title: 'West-facing villa', detail: 'Explore the west-facing layout', duration: '0:40', file: 'west%20facing%20villa.webm', poster: 'west' },
        { title: 'The model villa', detail: 'Take a closer look inside', duration: '0:58', file: 'model%20villa.webm', poster: 'model' }
      ],
      body: [
        'A home needs to make sense on an ordinary Tuesday: room for everyone, somewhere to take a walk, and space to have friends over. That is a useful way to look at Srivari Meadows, our villa community in Mokila, Hyderabad.',
        'The plan brings together 117 villas across 14 acres, with attention to daylight, ventilation and privacy. Landscaped walking trails and a children’s park extend the space for everyday life beyond the front door.',
        'The east-facing layout offers 4,254 sq.ft. and the west-facing layout 4,264 sq.ft., each on a 300 sq.yd. plot. Both follow a G+2 configuration. The East Premium Villa offers 4,800 sq.ft. on a larger 350 sq.yd. plot. When you visit, take time to compare the three plans and picture how your family would use each floor.',
        'Shared spaces include a swimming pool, gym, yoga studio and indoor games. The specifications cover practical details too: UPVC windows with mosquito mesh, anti-skid tiles in utility areas, rainwater harvesting and a sewage treatment plant.',
        'A floor plan is a good starting point; a visit helps you ask better questions. Explore the layouts on the <a href="https://srivarimeadows.in/">Srivari Meadows website</a>, then get in touch with our team to arrange a viewing.'
      ]
    },
    'questions-before-buying-first-villa': {
      title: '5 Questions to Ask Before Buying Your First Villa',
      category: "Buyer's Guide",
      date: '24 Nov 2025',
      image: 'assets/about_bg.jpeg',
      body: [
        'We walk every first-time buyer through the same short list of questions before they sign anything -- not because the answers are complicated, but because they’re easy to forget to ask.',
        'Is the title clear and the land use approved for residential construction? What’s the realistic build timeline, in writing, not in conversation? What exactly is included in the quoted price, and what counts as an upgrade?',
        'Asking these upfront doesn’t slow a purchase down -- it’s what keeps it from turning into a stressful one six months later.'
      ]
    },
    'sustainable-landscaping': {
      title: 'Sustainable Landscaping: Bringing Nature Into Every Home',
      category: 'Design',
      date: '15 Nov 2025',
      image: 'assets/completed.jpeg',
      body: [
        'Landscaping is usually the last thing decided on a project and the first thing a resident notices every single day, which is why we treat it as part of the architecture, not an afterthought.',
        'Native, drought-tolerant planting means our gardens don’t depend on constant irrigation to survive Hyderabad’s dry months, and rainwater harvesting pits are built into the site plan from day one.',
        'The result is outdoor space that stays green with far less upkeep -- and shaded walkways that actually get used, instead of just admired from a window.'
      ]
    },
    'understanding-rera': {
      title: 'Understanding RERA: What Every Hyderabad Homebuyer Should Know',
      category: 'Market Insights',
      date: '06 Nov 2025',
      image: 'assets/ongoing.jpeg',
      body: [
        'RERA exists to protect buyers, but the protections only help if you know to look for them -- starting with confirming a project’s registration number before you pay anything.',
        'A registered project is legally required to disclose its approved layout, timeline and the specific bank account construction funds must flow through -- details that used to be, at best, a verbal promise.',
        'It’s not a substitute for due diligence, but it’s a floor no legitimate developer should have any trouble standing on -- and we’re happy to walk you through our own registration whenever you’d like.'
      ]
    }
  };

  const blogPostSection = document.getElementById('blogPost');

  if (blogPostSection) {
    const slug = new URLSearchParams(window.location.search).get('post');
    const post = slug ? BLOG_POSTS[slug] : null;

    const titleEl = document.getElementById('postTitle');
    const categoryEl = document.getElementById('postCategory');
    const dateEl = document.getElementById('postDate');
    const imageEl = document.getElementById('postImage');
    const bodyEl = document.getElementById('postBody');

    if (post) {
      document.title = post.title + ' | Vara Prasad Developers';
      if (titleEl) titleEl.textContent = post.title;
      if (categoryEl) categoryEl.textContent = post.category;
      if (dateEl) dateEl.textContent = post.date;
      if (imageEl) {
        imageEl.src = '../' + post.image;
        imageEl.alt = post.title;
      }
      if (bodyEl) {
        bodyEl.innerHTML = post.body.map((paragraph) => `<p>${paragraph}</p>`).join('');
        if (post.videos) {
          const videoUrl = (film) => 'https://cdn.sthyra.com/Srivari-Meadows/' + film.file;
          const posterUrl = (film) => '/assets/srivari-video-posters/' + film.poster + '.webp';
          const firstFilm = post.videos[0];
          const gallery = document.createElement('section');
          gallery.className = 'post-films';
          gallery.setAttribute('aria-labelledby', 'postFilmsTitle');
          gallery.innerHTML = `
            <header class="post-films-heading">
              <div>
                <span class="post-films-eyebrow">The walkthroughs</span>
                <h3 id="postFilmsTitle">Srivari Meadows</h3>
              </div>
              <span class="post-films-count">Four short films</span>
            </header>
            <div class="post-films-list" role="group" aria-label="Choose a walkthrough">
              ${post.videos.map((film, index) => `
                <button class="post-film-choice" type="button" aria-haspopup="dialog" aria-controls="postFilmDialog" aria-label="Watch ${film.title}" data-film="${index}">
                  <span class="post-film-still">
                    <img src="${posterUrl(film)}" alt="" width="640" height="1138" loading="lazy" />
                    <span class="post-film-watch" aria-hidden="true">
                      <svg viewBox="0 0 24 24"><path d="m9 5 11 7-11 7z" fill="currentColor"/></svg>
                      <span>Watch film</span>
                    </span>
                    <span class="post-film-length">${film.duration}</span>
                  </span>
                  <span class="post-film-label">
                    <span class="post-film-number">0${index + 1}</span>
                    <span class="post-film-choice-title">${film.title}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
                  </span>
                </button>`).join('')}
            </div>
            <dialog class="post-film-dialog" id="postFilmDialog" aria-labelledby="postFilmTitle" data-lenis-prevent>
              <header class="post-film-dialog-header">
                <h4 id="postFilmTitle">${firstFilm.title}</h4>
                <button class="post-film-close" type="button" aria-label="Close video" autofocus>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
                </button>
              </header>
              <figure class="post-film-feature">
                <div class="post-film-screen">
                  <video id="postFilmPlayer" controls playsinline preload="none"
                    width="1440" height="2560" poster="${posterUrl(firstFilm)}"
                    data-src="${videoUrl(firstFilm)}" aria-label="${firstFilm.title} — Srivari Meadows walkthrough">
                    Your browser does not support this video player.
                  </video>
                  <button class="post-film-play" type="button" aria-label="Play ${firstFilm.title}">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7z" fill="currentColor"/></svg>
                  </button>
                </div>
                <p class="post-film-error" hidden role="status">This video couldn’t play here.
                  <a href="${videoUrl(firstFilm)}" target="_blank" rel="noopener">Open the video</a>
                </p>
              </figure>
              <nav class="post-film-navigation" aria-label="Browse films">
                <button class="post-film-previous" type="button" aria-label="Previous film">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
                </button>
                <span class="post-film-current" aria-live="polite">01 / 04</span>
                <button class="post-film-next" type="button" aria-label="Next film">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
                </button>
              </nav>
            </dialog>`;
          bodyEl.after(gallery);

          const player = gallery.querySelector('video');
          const playButton = gallery.querySelector('.post-film-play');
          const errorMessage = gallery.querySelector('.post-film-error');
          const choices = [...gallery.querySelectorAll('.post-film-choice')];
          const dialog = gallery.querySelector('dialog');
          let selectedFilm = 0;
          let returnFocus;
          let resumeScroll = false;

          const showVideoError = () => {
            errorMessage.hidden = false;
            playButton.hidden = true;
          };
          playButton.addEventListener('click', () => {
            // Native controls remain available for seeking, sound and fullscreen.
            if (!player.getAttribute('src')) player.src = player.dataset.src;
            player.play().catch((error) => {
              if (error.name !== 'AbortError') showVideoError();
            });
          });
          player.addEventListener('play', () => { playButton.hidden = true; });
          player.addEventListener('ended', () => { playButton.hidden = false; });
          player.addEventListener('error', showVideoError);
          const selectFilm = (index) => {
              selectedFilm = index;
              const film = post.videos[index];
              player.pause();
              player.poster = posterUrl(film);
              player.removeAttribute('src');
              player.dataset.src = videoUrl(film);
              player.setAttribute('aria-label', film.title + ' — Srivari Meadows walkthrough');
              player.load();
              playButton.hidden = false;
              playButton.setAttribute('aria-label', 'Play ' + film.title);
              errorMessage.hidden = true;
              errorMessage.querySelector('a').href = videoUrl(film);
              gallery.querySelector('#postFilmTitle').textContent = film.title;
              gallery.querySelector('.post-film-current').textContent = `0${index + 1} / 04`;
              gallery.querySelector('.post-film-previous').disabled = index === 0;
              gallery.querySelector('.post-film-next').disabled = index === post.videos.length - 1;
          };
          choices.forEach((choice, index) => {
            choice.addEventListener('click', () => {
              selectFilm(index);
              returnFocus = choice;
              resumeScroll = !!window.vpLenis && !window.vpLenis.isStopped;
              window.vpLenis?.stop();
              document.documentElement.classList.add('post-film-is-open');
              dialog.showModal();
            });
          });
          gallery.querySelector('.post-film-previous').addEventListener('click', () => selectFilm(Math.max(0, selectedFilm - 1)));
          gallery.querySelector('.post-film-next').addEventListener('click', () => selectFilm(Math.min(post.videos.length - 1, selectedFilm + 1)));
          gallery.querySelector('.post-film-close').addEventListener('click', () => dialog.close());
          dialog.addEventListener('click', (event) => {
            if (event.target !== dialog) return;
            const bounds = dialog.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
          });
          dialog.addEventListener('close', () => {
            player.pause();
            player.removeAttribute('src');
            player.load();
            document.documentElement.classList.remove('post-film-is-open');
            if (resumeScroll) window.vpLenis?.start();
            returnFocus?.focus({ preventScroll: true });
          });
        }
      }
    } else {
      // No/unrecognised ?post= -- rather than an empty article, send the
      // visitor back to the listing they almost certainly came from.
      window.location.replace('../blog.html');
    }
  }

  // ---- Contact: form submit ----
  // The browser's required/type checks run first. The phone number is
  // then held to the same rule as the enquiry popup and the server.
  // After that the lead goes out through window.vpSubmitLead
  // (js/enquiry.js), and a stored lead lands on the thank-you page.
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const { name, phone, email, message, website } = contactForm.elements;
    const submitBtn = contactForm.querySelector('.contact-submit');
    const submitLabel = submitBtn.querySelector('span');
    const formError = contactForm.querySelector('.enq-form-error');

    phone.addEventListener('input', () => phone.setCustomValidity(''));

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const digits = phone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
      if (!/^[\d\s+()-]+$/.test(phone.value.trim()) || !/^[6-9]\d{9}$/.test(digits)) {
        phone.setCustomValidity('Enter a valid 10-digit mobile number.');
        phone.reportValidity();
        return;
      }
      if (website.value) return; // honeypot: silently drop bots

      submitBtn.disabled = true;
      submitLabel.textContent = 'Sending...';
      formError.hidden = true;

      try {
        await window.vpSubmitLead({
          form: 'contact',
          name: name.value.trim(),
          phone: phone.value.trim(),
          email: email.value.trim(),
          message: message.value.trim(),
          // The browser's `required` check has already made sure the
          // consent box is ticked before this submit handler runs.
          consent: contactForm.elements.consent ? contactForm.elements.consent.checked : false
        });
        window.location.href = 'thank-you.html';
      } catch (error) {
        submitBtn.disabled = false;
        submitLabel.textContent = 'Send Message';
        formError.textContent = error.message;
        formError.hidden = false;
      }
    });
  }

  // ---- Back to top ----
  // Injected by js/footerv.js on every page, so this runs everywhere too:
  // hidden until the page has scrolled down a bit, same rAF-throttled
  // scroll pattern as the header state above.
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    const BACK_TO_TOP_THRESHOLD = 480;
    let backToTopTicking = false;

    function updateBackToTop() {
      backToTop.classList.toggle('is-visible', window.scrollY > BACK_TO_TOP_THRESHOLD);
      backToTopTicking = false;
    }

    window.addEventListener('scroll', () => {
      if (!backToTopTicking) {
        requestAnimationFrame(updateBackToTop);
        backToTopTicking = true;
      }
    }, { passive: true });

    updateBackToTop();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // ---- Footer: current year ----
  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

})();
