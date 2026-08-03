// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => siteNav.classList.toggle('open'));
  siteNav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => siteNav.classList.remove('open'))
  );
}

// Newsletter form (demo only, no backend)
const newsletterForm = document.getElementById('newsletterForm');
const formNote = document.getElementById('formNote');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = "Thanks for subscribing! (Demo form — not connected to a mailing list.)";
    newsletterForm.reset();
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
