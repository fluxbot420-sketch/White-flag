// White Flag — small bits of progressive enhancement.
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded',
        links.classList.contains('open') ? 'true' : 'false');
    });
  }

  // Friendly contact-form handler — replace with your real backend.
  const form = document.querySelector('form[data-handler="contact"]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('[data-status]');
      if (status) {
        status.textContent =
          "Thanks — we'll be in touch within one business day. " +
          "For emergencies, call (615) 814-4934.";
        status.style.display = 'block';
      }
      form.reset();
    });
  }
})();
