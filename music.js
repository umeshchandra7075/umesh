/* =========================================================
   MUSIC
   Handles fade-in autoplay of the background instrumental
   and the floating mute/unmute control.
========================================================= */
(function(){
  const audio = document.getElementById('bg-music');
  const control = document.getElementById('music-control');
  if (!audio) return;

  const TARGET_VOLUME = 0.55;
  audio.volume = 0;
  let muted = false;

  function fadeIn(duration = 3000){
    audio.play().catch(() => {
      // Autoplay might be blocked until user interacts; retry on first click.
      const resume = () => {
        audio.play().then(() => fadeIn(duration)).catch(() => {});
        document.removeEventListener('click', resume);
      };
      document.addEventListener('click', resume, { once: true });
    });

    const steps = 40;
    const stepTime = duration / steps;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      audio.volume = Math.min(TARGET_VOLUME * (i / steps), TARGET_VOLUME);
      if (i >= steps) clearInterval(timer);
    }, stepTime);
  }

  function toggleMute(){
    muted = !muted;
    audio.muted = muted;
    if (control) control.classList.toggle('muted', muted);
  }

  if (control){
    control.addEventListener('click', toggleMute);
    control.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        toggleMute();
      }
    });
  }

  window.Music = { fadeIn, toggleMute };
})();
