/* Hub Leather — lightweight, accessible text rotation over the original video.
 * All slides are static HTML. No slider library, fetch, or video manipulation.
 */
(() => {
  'use strict';
  const root = document.querySelector('.hlp-hero');
  if (!root) return;

  const slides = [...root.querySelectorAll('[data-hero-slide]')];
  const dots = [...root.querySelectorAll('[data-hero-go]')];
  const controls = root.querySelector('[data-hero-controls]');
  const toggle = root.querySelector('[data-hero-toggle]');
  const label = toggle?.querySelector('[data-hero-toggle-label]');
  const content = root.querySelector('.hlp-hero__content');
  const slideRegion = root.querySelector('.hlp-hero__slides');
  if (slides.length < 2 || dots.length !== slides.length || !controls || !toggle || !label || !content) return;

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const interval = Math.min(5000, Math.max(4000, Number(root.dataset.interval) || 4800));
  let active = 0;
  let paused = preference.matches;
  let hovered = false;
  let inView = true;
  let timer;
  let observer;

  const cancel = () => {
    window.clearTimeout(timer);
    timer = undefined;
  };
  const updateControl = () => {
    toggle.disabled = preference.matches;
    toggle.setAttribute('aria-pressed', String(paused || preference.matches));
    toggle.setAttribute('aria-label', preference.matches
      ? 'Automatic slide changes are off with reduced motion'
      : `${paused ? 'Play' : 'Pause'} automatic slide changes`);
    label.textContent = paused || preference.matches ? 'Play' : 'Pause';
    root.dataset.rotation = preference.matches ? 'reduced-motion' : paused ? 'paused' : 'playing';
  };
  const schedule = () => {
    cancel();
    if (paused || hovered || !inView || document.hidden || preference.matches) return;
    timer = window.setTimeout(() => {
      show((active + 1) % slides.length);
      schedule();
    }, interval);
  };
  const show = index => {
    active = (index + slides.length) % slides.length;
    // One state change activates both the heading and description. CSS grid
    // reserves the tallest heading and description rows from all four slides.
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === active);
      slide.setAttribute('aria-hidden', String(i !== active));
    });
    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === active)));
    root.dataset.activeSlide = String(active + 1);
  };
  const select = index => {
    paused = true;
    slideRegion?.setAttribute('aria-live', 'polite');
    show(index);
    updateControl();
    schedule();
  };

  dots.forEach((dot, index) => dot.addEventListener('click', () => select(index)));
  toggle.addEventListener('click', () => {
    if (preference.matches) return;
    paused = !paused;
    if (!paused) slideRegion?.setAttribute('aria-live', 'off');
    // An explicit Play action takes precedence over a temporary mouse hover.
    hovered = false;
    updateControl();
    schedule();
  });
  content.addEventListener('pointerenter', event => {
    if (!finePointer.matches || event.pointerType === 'touch') return;
    hovered = true;
    cancel();
  });
  content.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  });
  root.addEventListener('focusin', event => {
    // Keyboard/manual navigation pauses until the user explicitly presses Play.
    // The toggle itself must not change state before its click handler runs.
    if (event.target === toggle) return;
    paused = true;
    updateControl();
    cancel();
  });
  controls.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : active + (event.key === 'ArrowRight' ? 1 : -1);
    select(index);
    dots[active].focus();
  });
  document.addEventListener('visibilitychange', schedule);
  preference.addEventListener('change', () => {
    // Never resume unexpectedly after an accessibility preference change.
    paused = true;
    updateControl();
    schedule();
  });
  window.addEventListener('pagehide', cancel);
  window.addEventListener('pageshow', schedule);

  if ('IntersectionObserver' in window) {
    try {
      observer = new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
        schedule();
      }, { threshold: 0 });
      observer.observe(root);
    } catch {
      // Text rotation can still use document visibility if observation fails.
    }
  }

  controls.hidden = false;
  show(0);
  updateControl();
  schedule();
})();
