/* Hub Leather: progressive scroll reveals only. No theme/plugin recreation. */
(() => {
  'use strict';

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;

  const selectors = [
    '#main .ct-heading',
    '#main .ct-banner',
    '#main .wpb_single_image',
    '#ct-service-grid .grid-item',
    '#main .ct-counter-single',
    '#ct-fancybox-carousel',
    '#ct-testimonial-carousel',
    '.hlp-products__intro',
    '.hlp-product-card',
  ];
  const pending = new Set();
  let observer;

  const show = element => {
    element.classList.remove('hlp-reveal-pending');
    pending.delete(element);
    observer?.unobserve(element);
    if (!pending.size) observer?.disconnect();
  };
  const showAll = () => {
    for (const element of pending) element.classList.remove('hlp-reveal-pending');
    pending.clear();
    observer?.disconnect();
  };
  const onPreferenceChange = () => {
    if (preference.matches) showAll();
  };

  try {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(entry.target);
      }
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

    // Read positions together before changing any classes. Already-visible
    // content (including restored scroll positions) never flashes/disappears.
    const candidates = [...document.querySelectorAll(selectors.join(','))]
      .filter(element => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && rect.top >= window.innerHeight;
      });

    for (const element of candidates) {
      observer.observe(element);
      pending.add(element);
      element.classList.add('hlp-reveal', 'hlp-reveal-pending');
    }

    if (pending.size) {
      preference.addEventListener('change', onPreferenceChange);
      // Restore all content when returning from the back/forward cache.
      window.addEventListener('pageshow', event => {
        if (event.persisted) showAll();
      });
    } else {
      observer.disconnect();
    }
  } catch {
    // Enhancement failures must never hide the approved page content.
    showAll();
  }
})();
