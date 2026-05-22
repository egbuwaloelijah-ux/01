const hamburger = document.getElementById('hamburger-menu');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
/* =============================================
   CYBERSHIELD — app.js
   Contact form: validation + submit handler
   ============================================= */

(function () {
  'use strict';

  const form  = document.querySelector('.interactive-form');
  const toast = document.getElementById('form-toast');
  const btn   = form?.querySelector('.submit-btn');

  if (!form) return;

  function showError(input, msg) {
    const group = input.closest('.form-group');
    group.classList.add('has-error');
    input.classList.add('input-error');
    let errEl = group.querySelector('.error-msg');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 'error-msg';
      input.insertAdjacentElement('afterend', errEl);
    }
    errEl.textContent = msg;
  }

  function clearError(input) {
    const group = input.closest('.form-group');
    group.classList.remove('has-error');
    input.classList.remove('input-error');
  }

  function showToast(message, isError = false) {
    if (!toast) return;
    toast.textContent = (isError ? '[ERROR] ' : '[OK] ') + message;
    toast.className = 'show' + (isError ? ' error' : '');
    setTimeout(() => { toast.className = ''; }, 5000);
  }

  function validate() {
    let valid = true;

    const name    = form.querySelector('#name');
    const email   = form.querySelector('#email');
    const message = form.querySelector('#message');

    if (name) {
      clearError(name);
      if (!name.value.trim()) {
        showError(name, 'Name field cannot be empty.');
        valid = false;
      } else if (name.value.trim().length < 2) {
        showError(name, 'Name must be at least 2 characters.');
        valid = false;
      }
    }

    if (email) {
      clearError(email);
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        showError(email, 'Email address is required.');
        valid = false;
      } else if (!emailRx.test(email.value.trim())) {
        showError(email, 'Enter a valid email address.');
        valid = false;
      }
    }

    if (message) {
      clearError(message);
      if (!message.value.trim()) {
        showError(message, 'Message cannot be empty.');
        valid = false;
      } else if (message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters.');
        valid = false;
      }
    }

    return valid;
  }

  // Clear errors live as user types
  form.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => clearError(el));
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!validate()) return;

    btn.classList.add('loading');
    btn.disabled = true;

    try {
      /*
        Replace with your real endpoint, e.g.:
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name:    form.querySelector('#name').value.trim(),
            email:   form.querySelector('#email').value.trim(),
            message: form.querySelector('#message').value.trim(),
          })
        });
        if (!res.ok) throw new Error('Server error');
      */

      // Simulated delay — remove when using a real endpoint
      await new Promise(resolve => setTimeout(resolve, 1200));

      showToast('Message transmitted successfully. We will respond shortly.');
      form.reset();

    } catch (err) {
      showToast('Transmission failed. Please try again later.', true);
      console.error('[CyberShield form]', err);

    } finally {
      btn.classList.remove('loading');
      btn.disabled = false;
    }
  });

})();