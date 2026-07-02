/* =========================================================
   PARTICLES
   Generic DOM-based particle spawners used across the
   login, loading and birthday screens. Exposed on
   window.Particles so other modules can trigger them.
========================================================= */
(function(){

  function rand(min, max){ return Math.random() * (max - min) + min; }

  function spawn(container, el, lifespanMs){
    if (!container) return;
    container.appendChild(el);
    setTimeout(() => el.remove(), lifespanMs);
  }

  /* ---------- Floating hearts ---------- */
  function spawnHeart(container, opts = {}){
    const heart = document.createElement('span');
    heart.textContent = opts.emoji || ['💗','💖','💕','❤️','🩷'][Math.floor(rand(0,5))];
    heart.style.position = 'absolute';
    heart.style.left = (opts.left ?? rand(0,100)) + '%';
    heart.style.bottom = '-40px';
    heart.style.fontSize = (opts.size ?? rand(14,28)) + 'px';
    heart.style.opacity = '0';
    heart.style.animation = `floatUp ${opts.duration ?? rand(7,13)}s linear forwards`;
    heart.style.animationDelay = (opts.delay ?? 0) + 's';
    heart.style.filter = 'drop-shadow(0 0 6px rgba(255,143,177,.6))';
    spawn(container, heart, ((opts.duration ?? 10) + (opts.delay ?? 0)) * 1000);
  }

  /* ---------- Floating balloons ---------- */
  function spawnBalloon(container, opts = {}){
    const wrap = document.createElement('div');
    wrap.style.position = 'absolute';
    wrap.style.left = (opts.left ?? rand(0,95)) + '%';
    wrap.style.bottom = '-80px';
    wrap.style.animation = `floatUp ${opts.duration ?? rand(14,22)}s linear forwards, balloonSway 3s ease-in-out infinite`;
    wrap.style.animationDelay = (opts.delay ?? 0) + 's, 0s';
    wrap.style.opacity = '0';

    const colors = ['#ff8fb1','#f4c869','#a06cf5','#4ecdc4','#ff5c8a'];
    const color = opts.color || colors[Math.floor(rand(0,colors.length))];
    const size = opts.size ?? rand(28,44);

    wrap.innerHTML = `
      <svg width="${size}" height="${size*1.6}" viewBox="0 0 40 64">
        <ellipse cx="20" cy="22" rx="18" ry="22" fill="${color}" opacity="0.9"/>
        <ellipse cx="14" cy="14" rx="6" ry="8" fill="rgba(255,255,255,.35)"/>
        <polygon points="16,44 24,44 20,52" fill="${color}"/>
        <line x1="20" y1="52" x2="20" y2="64" stroke="rgba(255,255,255,.5)" stroke-width="1"/>
      </svg>`;
    spawn(container, wrap, ((opts.duration ?? 18) + (opts.delay ?? 0)) * 1000);
  }

  /* ---------- Falling flowers ---------- */
  function spawnFlower(container, opts = {}){
    const flower = document.createElement('span');
    flower.textContent = opts.emoji || ['🌸','🌺','🌷','🏵️','💮'][Math.floor(rand(0,5))];
    flower.style.position = 'absolute';
    flower.style.left = (opts.left ?? rand(0,100)) + '%';
    flower.style.top = '-30px';
    flower.style.fontSize = (opts.size ?? rand(14,24)) + 'px';
    flower.style.opacity = '0';
    flower.style.animation = `floatDown ${opts.duration ?? rand(8,14)}s linear forwards`;
    flower.style.animationDelay = (opts.delay ?? 0) + 's';
    spawn(container, flower, ((opts.duration ?? 12) + (opts.delay ?? 0)) * 1000);
  }

  /* ---------- Fireflies ---------- */
  function spawnFirefly(container, opts = {}){
    const fly = document.createElement('span');
    fly.style.position = 'absolute';
    fly.style.left = (opts.left ?? rand(0,100)) + '%';
    fly.style.top = (opts.top ?? rand(40,95)) + '%';
    const size = opts.size ?? rand(3,6);
    fly.style.width = size + 'px';
    fly.style.height = size + 'px';
    fly.style.borderRadius = '50%';
    fly.style.background = '#f4e9a8';
    fly.style.boxShadow = '0 0 8px 3px rgba(244,233,168,.85)';
    fly.style.animation = `fireflyDrift ${opts.duration ?? rand(6,10)}s ease-in-out forwards`;
    fly.style.animationDelay = (opts.delay ?? 0) + 's';
    spawn(container, fly, ((opts.duration ?? 8) + (opts.delay ?? 0)) * 1000);
  }

  /* ---------- Sparkles ---------- */
  function spawnSparkle(container, opts = {}){
    const s = document.createElement('span');
    s.textContent = '✨';
    s.style.position = 'absolute';
    s.style.left = (opts.left ?? rand(0,100)) + '%';
    s.style.top = (opts.top ?? rand(0,100)) + '%';
    s.style.fontSize = (opts.size ?? rand(10,18)) + 'px';
    s.style.animation = `sparkleTwinkle ${opts.duration ?? rand(1.5,3)}s ease-in-out forwards`;
    s.style.animationDelay = (opts.delay ?? 0) + 's';
    spawn(container, s, ((opts.duration ?? 2.5) + (opts.delay ?? 0)) * 1000);
  }

  /* ---------- Golden particles ---------- */
  function spawnGoldParticle(container, opts = {}){
    const g = document.createElement('span');
    g.style.position = 'absolute';
    g.style.left = (opts.left ?? rand(0,100)) + '%';
    g.style.bottom = '-20px';
    const size = opts.size ?? rand(2,5);
    g.style.width = size + 'px';
    g.style.height = size + 'px';
    g.style.borderRadius = '50%';
    g.style.background = 'radial-gradient(circle, #fff6d8, #f4c869)';
    g.style.boxShadow = '0 0 6px 2px rgba(244,200,105,.7)';
    g.style.animation = `floatUp ${opts.duration ?? rand(6,11)}s linear forwards`;
    g.style.animationDelay = (opts.delay ?? 0) + 's';
    spawn(container, g, ((opts.duration ?? 9) + (opts.delay ?? 0)) * 1000);
  }

  /* ---------- Butterflies ---------- */
  function spawnButterfly(container, opts = {}){
    const wrap = document.createElement('div');
    wrap.style.position = 'absolute';
    wrap.style.left = (opts.left ?? rand(0,80)) + '%';
    wrap.style.top = (opts.top ?? rand(20,70)) + '%';
    wrap.style.animation = `butterflyFly ${opts.duration ?? rand(8,14)}s ease-in-out forwards`;
    wrap.style.animationDelay = (opts.delay ?? 0) + 's';

    const color = opts.color || ['#ff8fb1','#f4c869','#a06cf5'][Math.floor(rand(0,3))];
    wrap.innerHTML = `
      <svg width="24" height="20" viewBox="0 0 24 20" style="animation:wingFlap .3s ease-in-out infinite;">
        <path d="M12 10 C6 0, 0 2, 2 8 C4 13, 9 12, 12 10 Z" fill="${color}" opacity=".85"/>
        <path d="M12 10 C18 0, 24 2, 22 8 C20 13, 15 12, 12 10 Z" fill="${color}" opacity=".85"/>
        <rect x="11" y="8" width="2" height="8" rx="1" fill="#3a2a1a"/>
      </svg>`;
    spawn(container, wrap, ((opts.duration ?? 12) + (opts.delay ?? 0)) * 1000);
  }

  /* ---------- Loop helper ---------- */
  function loopSpawn(container, fn, intervalMs, batch = 1){
    if (!container) return null;
    const id = setInterval(() => {
      for (let i = 0; i < batch; i++) fn(container, { delay: rand(0, 0.6) });
    }, intervalMs);
    return id;
  }

  window.Particles = {
    spawnHeart, spawnBalloon, spawnFlower, spawnFirefly,
    spawnSparkle, spawnGoldParticle, spawnButterfly, loopSpawn, rand
  };
})();
