/* Hub Leather — homepage modernization interactions.
 * Progressive enhancement only: content is fully visible without JS, and all
 * animation is disabled under prefers-reduced-motion. No network, no storage. */
(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const supportsIO = 'IntersectionObserver' in window;

  /* ---- Scroll-triggered reveals ---- */
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!reduce.matches && supportsIO && revealEls.length) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('hlp-reveal-pending');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    for (const el of revealEls) {
      el.classList.add('hlp-reveal', 'hlp-reveal-pending');
      io.observe(el);
    }

    const showAll = () => {
      for (const el of revealEls) el.classList.remove('hlp-reveal-pending');
      io.disconnect();
    };
    reduce.addEventListener
      ? reduce.addEventListener('change', () => { if (reduce.matches) showAll(); })
      : reduce.addListener(() => { if (reduce.matches) showAll(); });
    window.addEventListener('pageshow', event => { if (event.persisted) showAll(); });
  }

  /* ---- Subtle parallax on the KOZA feature image ---- */
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!reduce.matches && parallaxEls.length) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      for (const el of parallaxEls) {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.05;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const center = rect.top + rect.height / 2;
        const delta = center - vh / 2;
        const offset = Math.max(-36, Math.min(36, -delta * speed));
        el.style.transform = 'translate3d(0,' + offset.toFixed(2) + 'px,0)';
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }
})();
