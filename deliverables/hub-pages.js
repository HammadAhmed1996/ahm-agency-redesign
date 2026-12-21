/* Progressive enhancements for the seven new main pages only.
 * No network requests, cookies, local storage, form delivery, or dependencies.
 */
(() => {
  'use strict';
  if (!document.body.classList.contains('hp-page')) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pending = new Set();
  let observer;
  const reveal = element => {
    element.classList.remove('is-pending');
    pending.delete(element);
    observer?.unobserve(element);
  };
  const revealAll = () => {
    pending.forEach(element => element.classList.remove('is-pending'));
    pending.clear();
    observer?.disconnect();
  };
  if (!preference.matches && 'IntersectionObserver' in window) {
    try {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target); });
      }, { threshold: 0.04, rootMargin: '0px 0px -18px 0px' });
      const candidates = [...document.querySelectorAll('[data-hp-reveal]')]
        .filter(element => element.getBoundingClientRect().top >= innerHeight);
      candidates.forEach(element => {
        observer.observe(element);
        pending.add(element);
        element.classList.add('hp-reveal', 'is-pending');
      });
      preference.addEventListener('change', () => { if (preference.matches) revealAll(); });
      window.addEventListener('pageshow', event => { if (event.persisted) revealAll(); });
    } catch { revealAll(); }
  }

  // Every product family is visible by default and without JavaScript.
  const filters = document.querySelector('[data-product-filters]');
  if (filters) {
    const cards = [...document.querySelectorAll('[data-family]')];
    const status = document.querySelector('[data-filter-status]');
    filters.addEventListener('click', event => {
      const button = event.target.closest('button[data-filter]');
      if (!button || !filters.contains(button)) return;
      const category = button.dataset.filter;
      let visible = 0;
      cards.forEach(card => {
        card.hidden = category !== 'all' && card.dataset.family !== category;
        if (!card.hidden) { visible += 1; reveal(card); }
      });
      filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      status.textContent = category === 'all'
        ? 'Showing all 6 product families.'
        : `Showing ${visible} ${visible === 1 ? 'product family' : 'product families'} · ${button.textContent.trim()}.`;
    });
    filters.hidden = false;
  }

  // The process rail is a set of ordinary anchors; tracking is optional.
  const processLinks = [...document.querySelectorAll('.hp-process-index a')];
  if (processLinks.length && 'IntersectionObserver' in window) {
    try {
      const visibleStages = new Set();
      const stageObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) visibleStages.add(entry.target);
          else visibleStages.delete(entry.target);
        });
        const current = [...visibleStages].sort((a, b) =>
          Math.abs(a.getBoundingClientRect().top - 28) - Math.abs(b.getBoundingClientRect().top - 28)
        )[0];
        if (!current) return;
        processLinks.forEach(link => {
          if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }, { rootMargin: '-10% 0px -60% 0px', threshold: 0 });
      processLinks.forEach(link => {
        const section = document.querySelector(link.hash);
        if (section) stageObserver.observe(section);
      });
    } catch { /* Native anchor navigation remains available. */ }
  }

  // Draft preparation only. A separate explicit mailto link opens the user's
  // mail application; nothing is submitted or stored by this static website.
  const form = document.querySelector('#hp-inquiry-form');
  if (form) {
    const output = document.querySelector('#email-draft');
    const preview = output.querySelector('[data-draft-preview]');
    const openEmail = output.querySelector('[data-open-email]');
    const status = output.querySelector('[data-draft-status]');
    const copy = output.querySelector('[data-copy-draft]');
    const topic = form.elements.namedItem('interest');
    const interest = new URLSearchParams(location.search).get('interest');
    if ([...topic.options].some(option => option.value === interest)) topic.value = interest;
    let draft = '';
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const value = name => String(form.elements.namedItem(name).value).trim();
      if (value('name').length < 1 || value('message').length < 20) {
        const field = !value('name') ? form.elements.namedItem('name') : form.elements.namedItem('message');
        field.setCustomValidity(field.name === 'message' ? 'Please describe your inquiry in at least 20 characters.' : 'Please enter your name.');
        field.reportValidity();
        return;
      }
      const subject = `Hub Leather inquiry — ${topic.selectedOptions[0].textContent}`;
      const body = [
        'Hello Hub Leather,', '',
        `Name: ${value('name')}`, `Email: ${value('email')}`,
        value('company') ? `Company: ${value('company')}` : '',
        `Topic: ${topic.selectedOptions[0].textContent}`, '',
        value('message'), '', 'Please let me know the appropriate next step.',
        '', `Kind regards,\n${value('name')}`,
      ].filter((line, index, all) => line !== '' || all[index - 1] !== '').join('\n');
      draft = `To: Info@hubleather.com\nSubject: ${subject}\n\n${body}`;
      preview.textContent = draft;
      openEmail.href = `mailto:Info@hubleather.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = 'Review the draft, then send it from your own email application. Nothing has been sent by this website.';
      output.hidden = false;
      output.focus({ preventScroll: true });
      output.scrollIntoView({ behavior: preference.matches ? 'instant' : 'smooth', block: 'start' });
    });
    form.addEventListener('input', event => {
      if ('setCustomValidity' in event.target) event.target.setCustomValidity('');
      output.hidden = true;
      draft = '';
      openEmail.href = 'mailto:Info@hubleather.com';
    });
    copy.addEventListener('click', async () => {
      if (!draft) return;
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(draft);
        status.textContent = 'Draft copied. Paste it into an email to Info@hubleather.com. Nothing has been sent.';
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(preview);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'The draft text is selected. Copy it manually and paste it into your email application. Nothing has been sent.';
      }
    });
    form.hidden = false;
  }
})();
