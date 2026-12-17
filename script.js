const form = document.getElementById('signup-form');
const email = document.getElementById('email');
const message = document.getElementById('form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!email.checkValidity()) {
    message.textContent = 'Please enter a valid email address.';
    email.focus();
    return;
  }

  message.textContent = 'Thanks! We will be in touch soon.';
  form.reset();
});
