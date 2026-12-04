/* ==========================================================================
   Scholarly — Sign Up Script (signup.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('signup-form');
  var nameInput = document.getElementById('signup-name');
  var emailInput = document.getElementById('signup-email');
  var pwInput = document.getElementById('signup-pw');
  var confirmInput = document.getElementById('signup-confirm');
  var toggleBtn = document.getElementById('toggle-signup-pw');

  var errName = document.getElementById('err-signup-name');
  var errEmail = document.getElementById('err-signup-email');
  var errPw = document.getElementById('err-signup-pw');
  var errConfirm = document.getElementById('err-signup-confirm');

  if (toggleBtn && pwInput) {
    toggleBtn.addEventListener('click', function () {
      var show = pwInput.type === 'password';
      pwInput.type = show ? 'text' : 'password';
      toggleBtn.textContent = show ? 'Hide' : 'Show';
    });
  }

  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var inputs = [nameInput, emailInput, pwInput, confirmInput];
    var errs = [errName, errEmail, errPw, errConfirm];
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].classList.remove('has-error');
      errs[i].textContent = '';
    }

    var nameVal = nameInput.value.trim();
    var emailVal = emailInput.value.trim();
    var pwVal = pwInput.value;
    var confirmVal = confirmInput.value;
    var ok = true;

    if (nameVal.length < 2) {
      errName.textContent = 'Enter your full name.';
      nameInput.classList.add('has-error');
      ok = false;
    }
    if (!emailVal || emailVal.indexOf('@') === -1 || emailVal.indexOf('.') === -1) {
      errEmail.textContent = 'Enter a valid email address.';
      emailInput.classList.add('has-error');
      ok = false;
    }
    if (pwVal.length < 6) {
      errPw.textContent = 'Use at least 6 characters.';
      pwInput.classList.add('has-error');
      ok = false;
    }
    if (confirmVal !== pwVal) {
      errConfirm.textContent = 'Passwords do not match.';
      confirmInput.classList.add('has-error');
      ok = false;
    }

    if (!ok) return;

    var profile = Scholarly.getProfile();
    profile.fullName = nameVal;
    profile.email = emailVal;
    profile.isDemoProfile = false;
    Scholarly.saveProfile(profile);
    Scholarly.saveAuth({
      loggedIn: true,
      name: nameVal,
      email: emailVal,
      isDemo: true
    });
    window.location.href = 'profile.html';
  });
});
