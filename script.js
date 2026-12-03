const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.textContent = isOpen ? '×' : '☰';
  });
}
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
const form = document.getElementById('contactForm');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('formNote').textContent = 'Thank you! This demo form is not connected to email or a database, so your message has not been sent.';
  form.reset();
});
