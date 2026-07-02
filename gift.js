/* =========================================================
   GIFT
   Fully automatic gift-opening sequence. Triggered by
   main.js exactly 10 seconds after the birthday page loads.
========================================================= */
(function(){

  function playGiftSequence(){
    const box = document.getElementById('gift-box');
    const lid = document.getElementById('gift-lid');
    const glow = document.getElementById('gift-glow');
    const heartsLayer = document.getElementById('gift-hearts');
    const message = document.getElementById('gift-message');
    if (!box || !lid) return;

    // 1. Shake
    box.classList.add('shaking');

    setTimeout(() => {
      box.classList.remove('shaking');

      // 2. Lid opens + golden light
      lid.classList.add('open');
      if (glow) glow.classList.add('burst');

      // 3. Hearts explode from the box
      if (heartsLayer && window.Particles){
        for (let i = 0; i < 18; i++){
          setTimeout(() => {
            window.Particles.spawnHeart(heartsLayer, {
              left: 30 + Math.random() * 40,
              duration: 3 + Math.random() * 2,
              size: 16 + Math.random() * 14
            });
          }, i * 60);
        }
      }

      // 4. Confetti + sparkles + fireworks
      if (window.Confetti){
        const rect = box.getBoundingClientRect();
        window.Confetti.burst({
          x: rect.left + rect.width / 2,
          y: rect.top,
          count: 160
        });
      }
      if (window.Fireworks){
        window.Fireworks.launch();
        setTimeout(() => window.Fireworks.launch(), 400);
      }

      // 5. Reveal the message
      setTimeout(() => {
        if (message){
          message.classList.remove('hidden');
          message.classList.add('show');
        }
      }, 500);

    }, 600); // shake duration before opening
  }

  window.GiftSequence = { play: playGiftSequence };
})();
