/* =========================================================
   MAIN
   Orchestrates the full experience:
   login -> loading (5s) -> birthday page -> auto gift (10s)
========================================================= */
(function(){
  const loginScreen = document.getElementById('login-screen');
  const loadingScreen = document.getElementById('loading-screen');
  const birthdayPage = document.getElementById('birthday-page');
  const musicControl = document.getElementById('music-control');

  const loginHearts = document.getElementById('login-hearts');
  const loginParticles = document.getElementById('login-particles');
  const loadingHearts = document.getElementById('loading-hearts');
  const loadingSparkles = document.getElementById('loading-sparkles');

  const progressFill = document.getElementById('progress-bar-fill');
  const progressPercent = document.getElementById('progress-percent');
  const progressRing = document.getElementById('loader-progress-ring');
  const welcomeMessage = document.getElementById('welcome-message');

  const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

  let ambientLoopIds = [];

  /* ---------------- Ambient loops (login screen) ---------------- */
  function startLoginAmbience(){
    if (!window.Particles) return;
    ambientLoopIds.push(window.Particles.loopSpawn(loginHearts, window.Particles.spawnHeart, 1400));
    ambientLoopIds.push(window.Particles.loopSpawn(loginParticles, window.Particles.spawnGoldParticle, 500, 2));
  }

  function stopLoginAmbience(){
    ambientLoopIds.forEach(id => id && clearInterval(id));
    ambientLoopIds = [];
  }

  /* ---------------- Loading sequence (exactly 5s) ---------------- */
  function runLoadingSequence(){
    const DURATION = 5000;
    const start = performance.now();

    if (window.Particles){
      window.Particles.loopSpawn(loadingHearts, window.Particles.spawnHeart, 900);
      window.Particles.loopSpawn(loadingSparkles, window.Particles.spawnSparkle, 300, 2);
    }

    function frame(now){
      const elapsed = now - start;
      const progress = Math.min(elapsed / DURATION, 1);
      const pct = Math.round(progress * 100);

      if (progressFill) progressFill.style.width = pct + '%';
      if (progressPercent) progressPercent.textContent = pct + '%';
      if (progressRing){
        progressRing.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
      }

      if (progress >= 1){
        if (welcomeMessage) welcomeMessage.classList.remove('hidden');
        setTimeout(() => transitionToBirthdayPage(), 900);
        return;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- Screen transitions ---------------- */
  function transitionToLoading(){
    stopLoginAmbience();
    loginScreen.classList.add('fade-out');
    setTimeout(() => {
      loginScreen.classList.add('hidden');
      loadingScreen.classList.remove('hidden');
      requestAnimationFrame(() => loadingScreen.classList.add('fade-in'));
      runLoadingSequence();
    }, 900);
  }

  function transitionToBirthdayPage(){
    loadingScreen.classList.add('fade-out');
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      birthdayPage.classList.remove('hidden');
      requestAnimationFrame(() => birthdayPage.classList.add('fade-in'));
      startBirthdayExperience();
    }, 900);
  }

  window.onLoginSuccess = transitionToLoading;

  /* ---------------- Birthday page experience ---------------- */
  function startBirthdayExperience(){
    // Music
    if (window.Music) window.Music.fadeIn(3500);
    if (musicControl) musicControl.classList.remove('hidden');

    // Typing letter
    if (window.TypingAnimation){
      setTimeout(() => window.TypingAnimation.start('typing-text'), 600);
    }

    // Ambient decorative loops
    if (window.Particles){
      const fireflies = document.getElementById('fireflies');
      const hearts = document.getElementById('floating-hearts-layer');
      const balloons = document.getElementById('floating-balloons-layer');
      const flowers = document.getElementById('falling-flowers-layer');
      const gold = document.getElementById('golden-particles-layer');
      const butterflies = document.getElementById('butterflies-layer');

      window.Particles.loopSpawn(fireflies, window.Particles.spawnFirefly, 700);
      window.Particles.loopSpawn(hearts, window.Particles.spawnHeart, 1600);
      window.Particles.loopSpawn(balloons, window.Particles.spawnBalloon, 3200);
      window.Particles.loopSpawn(flowers, window.Particles.spawnFlower, 1100);
      window.Particles.loopSpawn(gold, window.Particles.spawnGoldParticle, 450, 2);
      window.Particles.loopSpawn(butterflies, window.Particles.spawnButterfly, 4200);
    }

    // Automatic fireworks every few seconds
    if (window.Fireworks) window.Fireworks.startAuto(6000);

    // Automatic gift opening at EXACTLY 10 seconds after page load
    setTimeout(() => {
      if (window.GiftSequence) window.GiftSequence.play();
    }, 10000);

    // Extra grand fireworks finale once the final section is reached
    observeFinalSection();
  }

  function observeFinalSection(){
    const finalSection = document.querySelector('.final-section');
    if (!finalSection || !('IntersectionObserver' in window)) return;
    let fired = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !fired){
          fired = true;
          if (window.Fireworks) window.Fireworks.grandFinale();
          if (window.Confetti) window.Confetti.rain({ duration: 4500 });
        }
      });
    }, { threshold: 0.5 });
    observer.observe(finalSection);
  }

  /* ---------------- Init ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    startLoginAmbience();
  });
})();
