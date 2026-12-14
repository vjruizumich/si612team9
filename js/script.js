// Puff — Final Case Study site interactions
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const sidebar = document.getElementById('sidebar');

  if (navToggle && sidebar) {
    navToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Close mobile nav after clicking a link
  document.querySelectorAll('.navlink').forEach(link => {
    link.addEventListener('click', () => {
      if (sidebar && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---------- Scroll-spy: highlight active sidebar link ---------- */
  const sections = document.querySelectorAll('.section');
  const navlinks = document.querySelectorAll('.navlink');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`.navlink[href="#${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navlinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  sections.forEach(section => spyObserver.observe(section));

  /* ---------- Reveal-on-scroll animations ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  const revealEls = document.querySelectorAll('.reveal');
  revealEls.forEach((el, i) => {
    // slight stagger for elements that share a row/grid
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
    revealObserver.observe(el);
  });

  // Safety net: if IntersectionObserver is unsupported, slow, or a browser
  // quirk prevents it from firing, never leave content permanently invisible.
  window.setTimeout(() => {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }, 1800);

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.getElementById('scrollProgress');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Back to top button ---------- */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle('visible', window.scrollY > 600);
  }
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Smooth scroll for in-page anchors (fallback for older browsers) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', targetId);
      }
    });
  });

  /* ---------- System Concept feature carousel ---------- */
  const carousel = document.getElementById('featureCarousel');
  const track = document.getElementById('featureTrack');
  const prevBtn = document.getElementById('featurePrev');
  const nextBtn = document.getElementById('featureNext');
  const statusEl = document.getElementById('featureCarouselStatus');

  if (carousel && track && prevBtn && nextBtn) {
    const cards = Array.from(track.children);
    let currentIndex = 0;

    function getVisibleCount() {
      const val = parseInt(getComputedStyle(carousel).getPropertyValue('--visible-cards'), 10);
      return Number.isFinite(val) && val > 0 ? val : 3;
    }

    function updateCarousel() {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, cards.length - visible);
      currentIndex = Math.min(Math.max(0, currentIndex), maxIndex);

      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      const cardWidth = cards[0].getBoundingClientRect().width;
      const offset = currentIndex * (cardWidth + gap);

      track.style.transform = `translateX(-${offset}px)`;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= maxIndex;

      if (statusEl) {
        const start = currentIndex + 1;
        const end = Math.min(currentIndex + visible, cards.length);
        statusEl.textContent = `Showing ${start}–${end} of ${cards.length}`;
      }
    }

    prevBtn.addEventListener('click', () => {
      currentIndex -= 1;
      updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
      currentIndex += 1;
      updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }
});
