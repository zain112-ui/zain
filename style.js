// script.js

// Responsive Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.querySelector('nav ul');

menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

// Update Footer Year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact Form Submission Handler
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill in all fields!';
    formStatus.style.color = 'red';
    return;
  }

  formStatus.textContent = `Thanks, ${name}! Your message has been sent.`;
  formStatus.style.color = 'green';
  contactForm.reset();

  setTimeout(() => {
    formStatus.textContent = '';
  }, 3000);
});