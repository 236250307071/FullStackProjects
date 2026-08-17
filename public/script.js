const BaseApi = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signup-form');
  const loginForm = document.getElementById('login-form');

  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(signupForm);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
        city: formData.get('city'),
      };

      const res = await fetch(`${BaseApi}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      document.getElementById('signup-msg').textContent = result.message;

      if (res.ok) {
        window.location.href = 'index.html';
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(loginForm);
      const data = {
        email: formData.get('email'),
        password: formData.get('password'),
      };

      const res = await fetch(`${BaseApi}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      const msgDiv = document.getElementById('login-msg');
      msgDiv.textContent = result.message;

      if (res.ok) {
        window.location.href = 'home.html';
      }
    });
  }
});
