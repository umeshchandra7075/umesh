/* =========================================================
   LOGIN
   Validates the username/password, shows the wrong-login
   popup on failure, and kicks off the loading sequence
   (handled in main.js) on success.
========================================================= */
(function(){
  const VALID_USERNAME = 'sushma';
  const VALID_PASSWORD = 'ma bujji thalli';

  const form = document.getElementById('login-form');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const wrongPopup = document.getElementById('wrong-popup');
  const retryBtn = document.getElementById('wrong-retry-btn');
  const unlockBtn = document.querySelector('.unlock-btn');

  if (!form) return;

  function showWrongPopup(){
    wrongPopup.classList.add('show');
    if (unlockBtn) unlockBtn.classList.add('shake');
    setTimeout(() => unlockBtn && unlockBtn.classList.remove('shake'), 500);
  }

  function hideWrongPopup(){
    wrongPopup.classList.remove('show');
    passwordInput.value = '';
    passwordInput.focus();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = (usernameInput.value || '').trim().toLowerCase();
    const p = (passwordInput.value || '').trim().toLowerCase();

    if (u === VALID_USERNAME && p === VALID_PASSWORD){
      if (typeof window.onLoginSuccess === 'function'){
        window.onLoginSuccess();
      }
    } else {
      showWrongPopup();
    }
  });

  if (retryBtn){
    retryBtn.addEventListener('click', hideWrongPopup);
  }

  // Allow closing the popup by clicking the dimmed backdrop
  if (wrongPopup){
    wrongPopup.addEventListener('click', (e) => {
      if (e.target === wrongPopup) hideWrongPopup();
    });
  }
})();
