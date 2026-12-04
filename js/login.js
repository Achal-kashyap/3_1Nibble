/* ==========================================================================
   Scholarly — Login Page Script (login.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('login-form');
  var emailInput = document.getElementById('login-email');
  var pwInput = document.getElementById('login-password');
  var errEmail = document.getElementById('login-err-email');
  var errPw = document.getElementById('login-err-pw');
  var toggleBtn = document.getElementById('toggle-login-pw');
  var demoBtn = document.getElementById('fill-demo-login');

  if (toggleBtn && pwInput) {
    toggleBtn.addEventListener('click', function () {
      var isHidden = pwInput.type === 'password';
      pwInput.type = isHidden ? 'text' : 'password';
      toggleBtn.textContent = isHidden ? 'Hide' : 'Show';
      toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });
  }
// by abhishek
  if (demoBtn) {
    demoBtn.addEventListener('click', function () {
      var profile = Scholarly.getProfile();
      Scholarly.saveAuth({
        loggedIn: true,
        name: profile.fullName || 'Aarav Mehta',
        email: profile.email || 'aarav.mehta@student.demo',
        isDemo: true
      });
      window.location.href = 'dashboard.html';
    });
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      errEmail.textContent = '';
      errPw.textContent = '';
      emailInput.classList.remove('has-error');
      pwInput.classList.remove('has-error');

      var emailVal = emailInput.value.trim();
      var pwVal = pwInput.value;
      var ok = true;

      if (!emailVal || emailVal.indexOf('@') === -1 || emailVal.indexOf('.') === -1) {
        errEmail.textContent = 'Enter a valid email address.';
        emailInput.classList.add('has-error');
        ok = false;
      }
      if (pwVal.length < 6) {
        errPw.textContent = 'Password must be at least 6 characters.';
        pwInput.classList.add('has-error');
        ok = false;
      }
      if (!ok) return;

      var profile = Scholarly.getProfile();
      profile.email = emailVal;
      Scholarly.saveProfile(profile);
      Scholarly.saveAuth({
        loggedIn: true,
        name: profile.fullName || emailVal.split('@')[0],
        email: emailVal,
        isDemo: true
      });
      window.location.href = 'dashboard.html';
    });
  }
});
