/* =========================================================
   FIREWORKS
   Canvas particle fireworks. Exposed as window.Fireworks
   with .launch(), .startAuto(intervalMs), .stopAuto(), .grandFinale()
========================================================= */
(function(){
  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  function resize(){
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#f4c869', '#ff8fb1', '#ff5c8a', '#a06cf5', '#4ecdc4', '#ffe9b8', '#ffffff'];

  let rockets = [];
  let sparks = [];
  let running = false;
  let autoTimer = null;

  function rand(min, max){ return Math.random() * (max - min) + min; }

  function makeRocket(targetX){
    const x = targetX ?? rand(width * 0.15, width * 0.85);
    return {
      x, y: height,
      targetY: rand(height * 0.18, height * 0.45),
      vy: rand(-11, -8.5),
      color: COLORS[Math.floor(rand(0, COLORS.length))],
      trail: []
    };
  }

  function explode(rocket){
    const count = 55 + Math.floor(rand(0, 30));
    const baseColor = rocket.color;
    for (let i = 0; i < count; i++){
      const angle = (Math.PI * 2 * i) / count + rand(-0.05, 0.05);
      const speed = rand(2, 7);
      sparks.push({
        x: rocket.x, y: rocket.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: Math.random() > 0.25 ? baseColor : COLORS[Math.floor(rand(0, COLORS.length))],
        life: 1,
        decay: rand(0.008, 0.018),
        size: rand(1.5, 3)
      });
    }
  }

  function launch(x){
    rockets.push(makeRocket(x));
    if (!running){ running = true; requestAnimationFrame(tick); }
  }

  function grandFinale(){
    for (let i = 0; i < 8; i++){
      setTimeout(() => launch(), i * 180);
    }
  }

  function tick(){
    ctx.clearRect(0, 0, width, height);

    // rockets rising
    rockets.forEach(r => {
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 6) r.trail.shift();
      r.y += r.vy;
      r.vy += 0.02;

      ctx.strokeStyle = r.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      r.trail.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
    });

    const toExplode = rockets.filter(r => r.y <= r.targetY || r.vy >= 0);
    toExplode.forEach(explode);
    rockets = rockets.filter(r => r.y > r.targetY && r.vy < 0);

    // sparks falling
    sparks.forEach(s => {
      s.vy += 0.045; // gravity
      s.vx *= 0.99;
      s.x += s.vx;
      s.y += s.vy;
      s.life -= s.decay;

      ctx.globalAlpha = Math.max(s.life, 0);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    sparks = sparks.filter(s => s.life > 0);

    if (rockets.length > 0 || sparks.length > 0){
      requestAnimationFrame(tick);
    } else {
      running = false;
      ctx.clearRect(0, 0, width, height);
    }
  }

  function startAuto(intervalMs = 4000){
    stopAuto();
    launch();
    autoTimer = setInterval(() => launch(), intervalMs);
  }

  function stopAuto(){
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
  }

  window.Fireworks = { launch, startAuto, stopAuto, grandFinale };
})();
